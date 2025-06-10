import { useContext, useState, useEffect, useRef } from "react";
import { ImageContext } from "../../context";
import { MdOutlineSettingsVoice } from "react-icons/md";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function SearchInput() {
  const { settings, fetchImage, loading } = useContext(ImageContext);
  const [prompt, setPrompt] = useState("");
  const [listening, setListening] = useState(false);
  const [language, setLanguage] = useState("en-US");
  const recognitionRef = useRef(null);

  useEffect(() => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      toast.warn("Speech Recognition is not supported in this browser.");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = language;
    recognition.interimResults = false;
    recognition.continuous = false;

    recognition.onstart = () => {
      setListening(true);
    };

    recognition.onresult = (event) => {
      const transcript = Array.from(event.results)
        .map((r) => r[0].transcript)
        .join(" ")
        .trim();
      setPrompt(transcript);

      setTimeout(() => {
        handleSubmit(transcript);
      }, 100);
    };

    recognition.onend = () => {
      setListening(false);
    };

    recognition.onerror = (e) => {
      toast.error(`Speech recognition error: ${e.error || "Unknown error"}`);
      setListening(false);
    };

    recognitionRef.current = recognition;
  }, [language, settings]);

  const toggleListening = () => {
    if (!recognitionRef.current) return;
    if (listening) {
      recognitionRef.current.stop();
    } else {
      recognitionRef.current.lang = language;
      recognitionRef.current.start();
    }
  };

  const handleSubmit = (overridePrompt) => {
    const finalPrompt = (overridePrompt ?? prompt).trim();
    if (!finalPrompt || loading) return;
    fetchImage(finalPrompt, settings);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      handleSubmit();
    }
  };

  return (
    <div className="relative mb-8 rounded-full overflow-visible border border-zinc-700 bg-zinc-900/10 backdrop-blur-sm">
      <div className="flex items-center">
        {/* Search Icon */}
        <div className="pl-5 pr-2">
          <svg
            className="w-5 h-5 text-zinc-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
        </div>

        {/* Input Field */}
        <input
          type="text"
          placeholder="Create with Prompts"
          className="outline-none w-full py-4 px-2 bg-transparent text-white placeholder-zinc-400 text-lg"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          onKeyDown={handleKeyDown}
          disabled={loading}
        />

        {/* Voice Input Button */}
        <div className="relative group ml-2 mr-2">
          <button
            onClick={toggleListening}
            className={`text-white text-sm transition-colors ${
              listening
                ? "bg-red-500 p-1 rounded-full "
                : "bg-zinc-800 px-2 py-1 rounded hover:bg-zinc-700"
            }`}
            disabled={loading}
          >
            <div className="flex items-center gap-1">
              <MdOutlineSettingsVoice
                className={`${
                  listening
                    ? "text-lg text-green-100"
                    : "text-lg text-fuchsia-400"
                }`}
              />
              {!listening && (
                <div className="text-white whitespace-nowrap">Voice Prompt</div>
              )}
            </div>
          </button>

          {/* Tooltip */}
          <div
            className="absolute left-1/2 -translate-x-1/2 -top-8 
               bg-zinc-800 text-white text-xs px-2 py-1 rounded 
               shadow-md opacity-0 group-hover:opacity-100 
               transition-opacity duration-200 pointer-events-none 
               z-50 whitespace-nowrap"
          >
            {listening ? "Stop Voice Input" : "Start Voice Input"}
          </div>
        </div>

        {/* Visual waveform */}
        {listening && (
          <div className="flex gap-0.5 items-end h-5 mr-2">
            {[...Array(5)].map((_, i) => (
              <div
                key={i}
                className="w-1 bg-green-400 animate-pulse"
                style={{ height: `${10 + Math.random() * 20}px` }}
              />
            ))}
          </div>
        )}

        {/* Language Selector */}
        <select
          className="ml-2 mr-4 bg-zinc-800 text-white text-sm rounded px-2 py-1"
          value={language}
          onChange={(e) => setLanguage(e.target.value)}
        >
          <option value="en-US">EN</option>
          <option value="bn-BD">বাংলা</option>
          <option value="hi-IN">हिन्दी</option>
          <option value="es-ES">ES</option>
          <option value="fr-FR">FR</option>
          <option value="de-DE">DE</option>
        </select>

        {/* Submit Button */}
        <button
          onClick={() => handleSubmit()}
          className={`p-4 mr-1 rounded-full transition-colors ${
            loading
              ? "bg-zinc-700 cursor-not-allowed"
              : "bg-zinc-800 hover:bg-zinc-700"
          }`}
          disabled={loading || !prompt.trim()}
        >
          {loading ? (
            <div className="w-6 h-6 border-t-2 border-white rounded-full animate-spin" />
          ) : (
            <svg
              className="w-6 h-6 text-white transform rotate-90"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" />
            </svg>
          )}
        </button>
      </div>
    </div>
  );
}


