import "./App.css";
import Page from "./Page";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { ImageProvider } from "./provider";


function App() {
  return (
    <>
    <ImageProvider>
      <Page />
      <ToastContainer theme="colored" />
      </ImageProvider>
    </>
  );
}

export default App;
