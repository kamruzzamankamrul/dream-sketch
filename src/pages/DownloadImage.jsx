import React from "react";
import Welcome from "../components/DownLoadImage/Welcome";
import ImagePresets from "../components/DownLoadImage/ImagePresets";

export default function DownloadImg() {
  return (
    <>
      <main className="relative z-10">
        <Welcome />
        <ImagePresets />
      </main>
    </>
  );
}
