import React, { useState } from "react";
import toast from "react-hot-toast";
import api from "../services/api";

const CreateUrl = () => {
  const [originalUrl, setOriginalUrl] = useState("");
  const [customAlias, setCustomAlias] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setResult(null);
    try {
      const { data } = await api.post("/urls", {
        originalUrl,
        customAlias: customAlias || undefined,
      });
      setResult(data);
      setOriginalUrl("");
      setCustomAlias("");
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to shorten URL");
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(result.shortUrl);
      setCopied(true);
      toast.success("Copied!");
      setTimeout(() => setCopied(false), 1500);
    } catch {
      toast.error("Could not copy — please copy manually");
    }
  };

  return (
    <div className="mx-auto max-w-lg px-4 py-16">
      <h1 className="mb-6 text-2xl font-bold">Create a short URL</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="mb-1 block text-sm font-medium">Long URL</label>
          <input
            type="url"
            required
            placeholder="https://example.com/very/long/path"
            value={originalUrl}
            onChange={(e) => setOriginalUrl(e.target.value)}
            className="w-full rounded-md border border-gray-300 px-3 py-2 dark:border-gray-700 dark:bg-gray-800"
          />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium">
            Custom alias <span className="text-gray-400">(optional)</span>
          </label>
          <input
            type="text"
            placeholder="my-cool-link"
            value={customAlias}
            onChange={(e) => setCustomAlias(e.target.value)}
            className="w-full rounded-md border border-gray-300 px-3 py-2 dark:border-gray-700 dark:bg-gray-800"
          />
        </div>
        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-md bg-brand-600 py-2 font-medium text-white hover:bg-brand-700 disabled:opacity-50"
        >
          {loading ? "Generating..." : "Generate"}
        </button>
      </form>

      {result && (
        <div className="mt-6 rounded-lg border border-gray-200 bg-white p-4 dark:border-gray-800 dark:bg-gray-900">
          <p className="text-xs uppercase text-gray-500">Original URL</p>
          <p className="mb-3 truncate text-sm">{result.originalUrl}</p>
          <p className="text-xs uppercase text-gray-500">Short URL</p>
          <div className="mt-1 flex items-center justify-between gap-2">
            <a href={result.shortUrl} target="_blank" rel="noreferrer" className="truncate text-brand-600">
              {result.shortUrl}
            </a>
            <button
              onClick={handleCopy}
              className="shrink-0 rounded-md bg-gray-100 px-3 py-1.5 text-xs font-medium hover:bg-gray-200 dark:bg-gray-800 dark:hover:bg-gray-700"
            >
              {copied ? "Copied!" : "Copy"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default CreateUrl;
