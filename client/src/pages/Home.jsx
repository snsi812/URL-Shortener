import React from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Home = () => {
  const { user } = useAuth();

  return (
    <div className="mx-auto flex max-w-3xl flex-col items-center px-4 py-24 text-center">
      <h1 className="text-4xl font-bold sm:text-5xl">
        Shorten links. <span className="text-brand-600">Track everything.</span>
      </h1>
      <p className="mt-4 max-w-xl text-gray-600 dark:text-gray-400">
        Snip turns long, unwieldy URLs into clean short links — and shows you exactly
        how many times each one gets clicked.
      </p>
      <Link
        to={user ? "/create" : "/register"}
        className="mt-8 rounded-md bg-brand-600 px-6 py-3 font-medium text-white hover:bg-brand-700"
      >
        {user ? "Create a short link" : "Get started free"}
      </Link>
    </div>
  );
};

export default Home;
