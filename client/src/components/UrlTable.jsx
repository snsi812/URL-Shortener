import React, { useState } from "react";
import toast from "react-hot-toast";

const UrlTable = ({ urls, onDelete }) => {
  const [copiedId, setCopiedId] = useState(null);

  const handleCopy = async (id, shortUrl) => {
    try {
      await navigator.clipboard.writeText(shortUrl);
      setCopiedId(id);
      toast.success("Copied!");
      setTimeout(() => setCopiedId(null), 1500);
    } catch {
      // Fallback for browsers/contexts without clipboard API permission
      const textarea = document.createElement("textarea");
      textarea.value = shortUrl;
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand("copy");
        toast.success("Copied!");
      } catch {
        toast.error("Could not copy — please copy manually");
      }
      document.body.removeChild(textarea);
    }
  };

  if (urls.length === 0) {
    return (
      <div className="rounded-lg border border-dashed border-gray-300 p-8 text-center text-gray-500 dark:border-gray-700">
        No URLs yet. Create your first short link!
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-lg border border-gray-200 dark:border-gray-800">
      <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-800">
        <thead className="bg-gray-50 dark:bg-gray-800">
          <tr>
            <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-gray-500">Original URL</th>
            <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-gray-500">Short URL</th>
            <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-gray-500">Clicks</th>
            <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-gray-500">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200 bg-white dark:divide-gray-800 dark:bg-gray-900">
          {urls.map((url) => (
            <tr key={url._id}>
              <td className="max-w-xs truncate px-4 py-3 text-sm">
                <a href={url.originalUrl} target="_blank" rel="noreferrer" className="hover:underline">
                  {url.originalUrl}
                </a>
              </td>
              <td className="px-4 py-3 text-sm text-brand-600">
                <a href={url.shortUrl} target="_blank" rel="noreferrer">
                  {url.shortUrl.replace(/^https?:\/\//, "")}
                </a>
              </td>
              <td className="px-4 py-3 text-sm font-medium">{url.clicks}</td>
              <td className="px-4 py-3 text-sm">
                <div className="flex gap-2">
                  <button
                    onClick={() => handleCopy(url._id, url.shortUrl)}
                    className="rounded-md bg-gray-100 px-2.5 py-1 text-xs font-medium hover:bg-gray-200 dark:bg-gray-800 dark:hover:bg-gray-700"
                  >
                    {copiedId === url._id ? "Copied!" : "Copy"}
                  </button>
                  <button
                    onClick={() => onDelete(url._id)}
                    className="rounded-md bg-red-50 px-2.5 py-1 text-xs font-medium text-red-600 hover:bg-red-100 dark:bg-red-950 dark:hover:bg-red-900"
                  >
                    Delete
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default UrlTable;
