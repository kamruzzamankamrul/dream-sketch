import React from "react";
import logoImg from "../assets/logo.svg";

export default function Header({ route, setRoute }) {
  const handleRouteChange = (e, selectedRoute) => {
    e.preventDefault();
    setRoute(selectedRoute);
  };

  return (
    <>
      <header className="flex items-center mb-12 justify-between">
        <div className="flex items-center">
          <img src={logoImg} alt="logo" className="h-10" />
        </div>
        <ul className="ml-4 text-sm text-zinc-400 flex gap-8">
          <a
            href="x"
            className={`cursor-pointer transition-all ${
              route === "create"
                ? "hover:text-zinc-200 font-medium text-zinc-200 "
                : "hover:text-zinc-200 "
            }`}
            onClick={(e) => handleRouteChange(e, "create")}
          >
            Create Image
          </a>
          <a
            href="#"
            className={`cursor-pointer transition-all ${
              route === "download"
                ? "hover:text-zinc-200 font-medium text-zinc-200 "
                : "hover:text-zinc-200 "
            }`}
            onClick={(e) => handleRouteChange(e, "download")}
          >
            Downloaded
          </a>
        </ul>
      </header>
    </>
  );
}
