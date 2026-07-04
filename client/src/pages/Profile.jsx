import React, { useEffect, useState } from "react";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";

const Profile = () => {
  const { user } = useAuth();
  const [urlCount, setUrlCount] = useState(null);

  useEffect(() => {
    const fetchCount = async () => {
      try {
        const { data } = await api.get("/urls");
        setUrlCount(data.length);
      } catch {
        setUrlCount("—");
      }
    };
    fetchCount();
  }, []);

  return (
    <div className="mx-auto max-w-md px-4 py-16">
      <h1 className="mb-6 text-2xl font-bold">Profile</h1>
      <div className="space-y-4 rounded-lg border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-900">
        <Field label="Name" value={user?.name} />
        <Field label="Email" value={user?.email} />
        <Field label="Total URLs Created" value={urlCount ?? "Loading..."} />
      </div>
    </div>
  );
};

const Field = ({ label, value }) => (
  <div>
    <p className="text-xs uppercase text-gray-500">{label}</p>
    <p className="text-base font-medium">{value}</p>
  </div>
);

export default Profile;
