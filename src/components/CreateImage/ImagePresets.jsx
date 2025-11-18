import React, { useContext, useState, useEffect } from "react";
import { ImageContext } from "../../context";
import { ImSpinner9 } from "react-icons/im";
import { GrGallery } from "react-icons/gr";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { HiOutlineQueueList } from "react-icons/hi2";

function Lightbox({ img, onClose }) {
  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-90 flex items-center justify-center z-50"
      onClick={onClose}
    >
      <img src={img} alt="Zoomed" className="max-w-[90%] max-h-[90%] rounded" />
    </div>
  );
}

export default function ImagePresets() {
  const { imageUrl, loading, setDownloadedImages, currentBatchId } =
    useContext(ImageContext);
  const [lightboxImg, setLightboxImg] = useState(null);
  const [loadedImages, setLoadedImages] = useState([]);

  const handleImageLoad = (batchId, index) => {
    setLoadedImages((prev) => [...prev, `${batchId}-${index}`]);
  };

  const handleDownload = (img, batchId, index) => {
    const a = document.createElement("a");
    a.href = img;
    a.download = `image-${batchId}-${index}.jpg`;
    a.click();
    setDownloadedImages((prev) => {
      if (prev.includes(img)) return prev;
      return [...prev, img];
    });
    toast.success("Image downloaded!", { position: "bottom-right" });
  };

  const handleCopy = (img) => {
    navigator.clipboard.writeText(img);
    toast.info("Image URL copied!", { position: "bottom-right" });
  };

  useEffect(() => {
    if (!loading && imageUrl.length > 0) {
      const hasNewImages = imageUrl.some(
        (img) => img.batchId === currentBatchId && img.status === "loaded"
      );

      if (hasNewImages) {
        toast.info("Images loaded successfully!", { position: "bottom-right" });
      }
    }
  }, [loading, imageUrl, currentBatchId]);

  return (
    <div>
      {lightboxImg && (
        <Lightbox img={lightboxImg} onClose={() => setLightboxImg(null)} />
      )}
      <div className="flex items-center mb-4 gap-2">
        <GrGallery className="text-red-400 " />

        <h3 className="text-zinc-200 font-bold text-lg">Generated Images</h3>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-4">
        {imageUrl.map((imgData) => {
          // Show waiting state
          if (imgData.status === "waiting") {
            return (
              <div
                key={`${imgData.batchId}-${imgData.index}`}
                className="bg-zinc-800 rounded-xl h-48 flex flex-col justify-center items-center border border-zinc-700/50"
              >
                <div className="w-8 h-8 mb-2 flex items-center justify-center">
                  <div className="w-3 h-3 bg-zinc-500 rounded-full animate-pulse"></div>
                </div>
                <div>
                  <HiOutlineQueueList />
                </div>
                <div className="text-zinc-400 text-sm">
                  {" "}
                  Waiting to start...
                </div>
              </div>
            );
          }

          // Show loading state
          if (imgData.status === "loading") {
            return (
              <div
                key={`${imgData.batchId}-${imgData.index}`}
                className="bg-zinc-800 rounded-xl h-48 flex flex-col justify-center items-center border border-zinc-700/50"
              >
                <div>
                  <ImSpinner9 className="animate-spin text-pink-600 text-2xl" />
                </div>
                <div className="mt-3 mb-2 flex items-center justify-center">
                  <div>Creating your masterpiece...</div>
                </div>

                <div className="text-zinc-400 text-sm">
                  {" "}
                  This usually takes 10-15 seconds
                </div>
              </div>
            );
          }

          // Show error state
          if (imgData.status === "error") {
            return (
              <div
                key={`${imgData.batchId}-${imgData.index}`}
                className="image-card rounded-xl overflow-hidden relative border border-red-900/50"
              >
                <div className="bg-zinc-800 relative h-48 flex items-center justify-center">
                  <div className="text-center p-4">
                    <div className="text-2xl mb-1">⚠️</div>
                    <p className="text-sm text-zinc-400">{imgData.error}</p>
                  </div>
                </div>
              </div>
            );
          }

          // Show loaded image
          return (
            <div
              key={`${imgData.batchId}-${imgData.index}`}
              className="image-card rounded-xl overflow-hidden relative group border border-green-900/30"
            >
              {/* Status badge */}
              {/* <div className="absolute top-2 right-2 bg-green-500/80 text-white text-xs px-2 py-1 rounded z-10">
                Loaded
              </div> */}

              {/* Download button */}
              <div
                onClick={() =>
                  handleDownload(imgData.url, imgData.batchId, imgData.index)
                }
                className="absolute bottom-2 right-2 p-1 hover:text-white cursor-pointer z-10"
                title="Download"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinejoin="round"
                  className="lucide lucide-image-down-icon lucide-image-down text-zinc-200 hover:text-white"
                >
                  <path d="M10.3 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10l-3.1-3.1a2 2 0 0 0-2.814.014L6 21" />
                  <path d="m14 19 3 3v-5.5" />
                  <path d="m17 22 3-3" />
                  <circle cx="9" cy="9" r="2" />
                </svg>
              </div>

              {/* Copy URL button */}
              <button
                onClick={() => handleCopy(imgData.url)}
                className="absolute bottom-2 left-2 text-xs bg-black/60 text-white px-2 py-1 rounded hover:bg-black/80 z-10"
              >
                Copy URL
              </button>

              {/* Image with fade-in and zoom on hover */}
              <img
                src={imgData.url}
                alt="Generated content"
                className={`w-full h-48 object-cover transition-all duration-700 transform group-hover:scale-105 ${
                  loadedImages.includes(`${imgData.batchId}-${imgData.index}`)
                    ? "opacity-100"
                    : "opacity-0"
                }`}
                onLoad={() => handleImageLoad(imgData.batchId, imgData.index)}
                onClick={() => setLightboxImg(imgData.url)}
                style={{ cursor: "zoom-in" }}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}
