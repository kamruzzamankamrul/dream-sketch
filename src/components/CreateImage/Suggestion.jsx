import React, { useContext, useEffect, useState } from "react";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { ImageContext } from "../../context";

export default function Suggestion() {
  const { settings, setSettings } = useContext(ImageContext);

  const [selectedOption, setSelectedOption] = useState("flux");
  const [models, setModels] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  const handleAspectRatio = (w, h) => {
    setSettings({ ...settings, width: w, height: h });
  };

  useEffect(() => {
    const fetchModels = async () => {
      try {
        const response = await fetch("https://image.pollinations.ai/models");
        if (!response.ok) {
          throw new Error(response.status);
        }

        const data = await response.json();
        setModels(data);
      } catch (err) {
        toast.error(`No models found 😢 (Error ${err.message})`);
        setError(`No models found : (Error ${err.message})`);
      } finally {
        setLoading(false);
      }
    };
    fetchModels();
  }, []);

  const isActiveRatio = (w, h) => settings.width === w && settings.height === h;

  return (
    <div className="border border-zinc-700/70 mb-6 rounded-2xl p-4">
      <div className="flex items-center justify-between mb-4">
        <h4 className="font-medium">Advanced Settings</h4>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {/* Model Selection */}
        <div>
          <label
            htmlFor="model"
            className="block text-sm font-medium text-zinc-500 mb-1"
          >
            Model
          </label>

          <select
            id="model"
            value={selectedOption}
            onChange={(e) => {
              setSelectedOption(e.target.value),
                setSettings({ ...settings, model: e.target.value });
            }}
            className="w-full px-3 py-2 bg-zinc-900/10 border border-zinc-700/70 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
            disabled={loading || !!error}
          >
            {loading ? (
              <option>Loading...</option>
            ) : error ? (
              <option>{error}</option>
            ) : (
              models.map((model) => (
                <option key={model} className="bg-zinc-900" value={model}>
                  {model.charAt(0).toUpperCase() + model.slice(1)}
                </option>
              ))
            )}
          </select>
        </div>

        {/* Seed Input */}
        <div>
          <label
            htmlFor="seed"
            className="block text-sm font-medium text-zinc-500 mb-1"
          >
            Seed (for reproducible results)
          </label>
          <input
            type="number"
            id="seed"
            disabled={true}
            className="w-full bg-zinc-900/10 px-3 py-2 border border-zinc-700/70 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
            placeholder="Random"
          />
        </div>

        {/* Width Input */}
        <div>
          <label
            htmlFor="width"
            className="block text-sm font-medium text-zinc-500 mb-1"
          >
            Width
          </label>
          <input
            type="number"
            id="width"
            value={isNaN(settings.width) ? "" : settings.width}
            className="w-full bg-zinc-900/10 px-3 py-2 border border-zinc-700/70 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
            onChange={(e) =>
              setSettings({ ...settings, width: parseInt(e.target.value) })
            }
          />
        </div>

        {/* Height Input */}
        <div>
          <label
            htmlFor="height"
            className="block text-sm font-medium text-zinc-500 mb-1"
          >
            Height
          </label>
          <input
            type="number"
            id="height"
            value={isNaN(settings.height) ? "" : settings.height}
            className="w-full bg-zinc-900/10 px-3 py-2 border border-zinc-700/70 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
            onChange={(e) =>
              setSettings({ ...settings, height: parseInt(e.target.value) })
            }
          />
        </div>

        {/* Aspect Ratio Presets */}
        <div>
          <label className="block text-sm font-medium text-zinc-500 mb-1">
            Aspect Ratio Presets
          </label>
          <div className="flex flex-wrap gap-2">
            <button
              className={`px-3 py-3 text-xs rounded transition-colors ${
                isActiveRatio(1024, 1024)
                  ? "bg-zinc-800 text-white"
                  : "bg-zinc-900/10 hover:bg-zinc-800"
              }`}
              onClick={() => handleAspectRatio(1024, 1024)}
            >
              1:1
            </button>
            <button
              className={`px-3 py-3 text-xs rounded transition-colors ${
                isActiveRatio(1920, 1080)
                  ? "bg-zinc-800 text-white"
                  : "bg-zinc-900/10 hover:bg-zinc-800"
              }`}
              onClick={() => handleAspectRatio(1920, 1080)}
            >
              16:9
            </button>
            <button
              className={`px-3 py-3 text-xs rounded transition-colors ${
                isActiveRatio(1024, 768)
                  ? "bg-zinc-800 text-white"
                  : "bg-zinc-900/10 hover:bg-zinc-800"
              }`}
              onClick={() => handleAspectRatio(1024, 768)}
            >
              4:3
            </button>
            <button
              className={`px-3 py-3 text-xs rounded transition-colors ${
                isActiveRatio(1200, 800)
                  ? "bg-zinc-800 text-white"
                  : "bg-zinc-900/10 hover:bg-zinc-800"
              }`}
              onClick={() => handleAspectRatio(1200, 800)}
            >
              3:2
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
