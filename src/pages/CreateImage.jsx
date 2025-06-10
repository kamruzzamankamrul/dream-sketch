import ImagePresets from "../components/CreateImage/ImagePresets";
import SearchInput from "../components/CreateImage/SearchInput";
import Suggestion from "../components/CreateImage/Suggestion";
import Welcome from "../components/CreateImage/Welcome";

export default function CreateImg() {
  return (
    <>
      <main className="relative z-10">
        <Welcome />
        <SearchInput />
        <Suggestion />
        <ImagePresets />
      </main>
    </>
  );
}
