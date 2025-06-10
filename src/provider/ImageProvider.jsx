import React, {  useState } from "react";
import { ImageContext } from "../context";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const ImageProvider = ({ children }) => {
  const [settings, setSettings] = useState({
    model: "flux",
    width: 1024,
    height: 1024,
    seed: "",
    nologo: true,
  });

  const [imageUrl, setImageUrl] = useState([]);
  const [loading, setLoading] = useState(false);
  const [downloadedImages, setDownloadedImages] = useState([]);
  const [currentBatchId, setCurrentBatchId] = useState(0);

  const fetchWithTimeout = (url, options = {}, timeout = 15000) => {
    return new Promise((resolve, reject) => {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => {
        controller.abort();
        reject(new Error("Request timed out"));
      }, timeout);

      fetch(url, {
        ...options,
        signal: controller.signal,
      })
        .then((response) => {
          clearTimeout(timeoutId);
          resolve(response);
        })
        .catch((error) => {
          clearTimeout(timeoutId);
          reject(error);
        });
    });
  };
  const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

  const fetchImage = async (prompt, params = {}) => {
    const batchId = Date.now();
    setCurrentBatchId(batchId);
    setLoading(true);

    // Initialize all images in batch with 'waiting' status
    setImageUrl((prev) => [
      ...prev,
      ...Array.from({ length: 9 }).map((_, index) => ({
        batchId,
        index,
        status: "waiting",
        url: null,
        error: null,
      })),
    ]);

    try {
      for (let index = 0; index < 9; index++) {
        // Set current image to 'loading'
        setImageUrl((prev) =>
          prev.map((img) =>
            img.batchId === batchId && img.index === index
              ? { ...img, status: "loading" }
              : img
          )
        );

        try {
          const imageParams = {
            ...params,
            seed: params.seed
              ? `${params.seed}-${index}`
              : `${Date.now()}-${index}`,
          };

          const queryParams = new URLSearchParams(imageParams);
          const encodedPrompt = encodeURIComponent(prompt);
          const url = `https://image.pollinations.ai/prompt/${encodedPrompt}?${queryParams.toString()}`;

          const response = await fetchWithTimeout(url);

          if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
          }

          const imageBlob = await response.blob();
          const imageUrl = URL.createObjectURL(imageBlob);

          // Update to success
          setImageUrl((prev) =>
            prev.map((img) =>
              img.batchId === batchId && img.index === index
                ? { ...img, url: imageUrl, status: "loaded" }
                : img
            )
          );
        } catch (error) {
          // Update to error
          setImageUrl((prev) =>
            prev.map((img) =>
              img.batchId === batchId && img.index === index
                ? {
                    ...img,
                    status: "error",
                    error: error.message.includes("timed out")
                      ? "Image loading timed out"
                      : "Unable to load image",
                  }
                : img
            )
          );
        }

        if (index < 8) await delay(500);
      }
    } catch (error) {
      console.error(error);
      toast.error("Something went wrong while generating images.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <ImageContext.Provider
      value={{
        settings,
        setSettings,
        imageUrl,
        fetchImage,
        loading,
        downloadedImages,
        setDownloadedImages,
        currentBatchId,
      }}
    >
      {children}
    </ImageContext.Provider>
  );
};

export default ImageProvider;


