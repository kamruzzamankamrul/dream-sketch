import { useState } from "react";
import Glow from "./components/Glow";
import Header from "./components/Header";
import CreateImg from "./pages/CreateImage";
import DownloadImg from "./pages/DownloadImage";

export default function Page() {
  const [route, setRoute] = useState("create");

  return (
    <>
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        <Header setRoute={ setRoute} route={route} />
        <Glow />
        {route === "create" ? <CreateImg /> : <DownloadImg />}
      </div>
    </>
  );
}
