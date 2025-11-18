import logoImg from "../assets/logo.png";
import { FcOldTimeCamera } from "react-icons/fc";
import { ImDownload } from "react-icons/im";
export default function Header({ route, setRoute }) {
  const handleRouteChange = (e, selectedRoute) => {
    e.preventDefault();
    setRoute(selectedRoute);
  };

  return (
    <>
    
      <header className="flex items-center mb-12 justify-between">
        <div className="flex items-center">
          <img
            src={logoImg}
            alt="logo"
            className="h-14 hover:scale-130 transition-transform duration-500 hover:cursor-pointer "
          />
          <h1 className="ml-1 font-bold">DreamSketch </h1>
        </div>

        <ul className="ml-4 text-sm text-zinc-400 flex gap-8">
          <a
            href="x"
            className={` hover:scale-105  duration-500 cursor-pointer transition-all ${
              route === "create"
                ? "hover:text-zinc-200 font-medium text-zinc-200 "
                : "hover:text-zinc-200 "
            }`}
            onClick={(e) => handleRouteChange(e, "create")}
          >
            <div className="flex items-center gap-1 ">
              <FcOldTimeCamera className="text-lg" />
              Create Image
            </div>
          </a>

          <a
            href="#"
            className={`cursor-pointer hover:scale-105 duration-500 transition-all ${
              route === "download"
                ? "hover:text-zinc-200 font-medium text-zinc-200 "
                : "hover:text-zinc-200 "
            }`}
            onClick={(e) => handleRouteChange(e, "download")}
          >
            <div className="flex items-center gap-1">
              <ImDownload className="text-[#8361af]" />
              Downloaded
            </div>
          </a>
        </ul>
      </header>
    </>
  );
}
