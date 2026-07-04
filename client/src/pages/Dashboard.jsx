import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import api from "../services/api";
import UrlTable from "../components/UrlTable";

const Dashboard = () => {
  const [urls, setUrls] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchUrls = async () => {
    try {
      const { data } = await api.get("/urls");
      setUrls(data);
    } catch (error) {
      toast.error("Failed to load URLs");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUrls();
  }, []);

  const handleDelete = async (id) => {
    const previous = urls;
    setUrls(urls.filter((u) => u._id !== id)); // optimistic update, no page refresh
    try {
      await api.delete(`/urls/${id}`);
      toast.success("URL deleted");
    } catch (error) {
      setUrls(previous); // roll back on failure
      toast.error("Failed to delete URL");
    }
  };

  const totalClicks = urls.reduce((sum, u) => sum + u.clicks, 0);
  const latest = urls[0]?.shortCode || "—";

  if (loading) {
    return <div className="px-4 py-16 text-center text-gray-500">Loading dashboard...</div>;
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <div className="mb-8 flex items-center justify-between">
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <Link
          to="/create"
          className="rounded-md bg-brand-600 px-4 py-2 text-sm font-medium text-white hover:bg-brand-700"
        >
          + Create URL
        </Link>
      </div>

      <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <StatCard label="Total URLs" value={urls.length} />
        <StatCard label="Total Clicks" value={totalClicks} />
        <StatCard label="Latest URL" value={latest} />
      </div>

      <UrlTable urls={urls} onDelete={handleDelete} />
    </div>
  );
};

const StatCard = ({ label, value }) => (
  <div className="rounded-lg border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-gray-900">
    <p className="text-sm text-gray-500">{label}</p>
    <p className="mt-1 text-2xl font-bold">{value}</p>
  </div>
);

export default Dashboard;
