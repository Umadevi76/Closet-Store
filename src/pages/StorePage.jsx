// src/pages/StorePage.jsx
import React, { useEffect } from "react";
import { useDispatch } from "react-redux";
import { getContents } from "../redux/contentSlice";
import FilterBar from "../components/FilterBar";
import SearchBar from "../components/SearchBar";
import ContentGrid from "../components/ContentGrid";

const StorePage = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(getContents());
    const params = new URLSearchParams(window.location.search);
  const filter = params.get("filter") ? params.get("filter").split(",") : [];
  const search = params.get("search") || "";

  // Preload filters from URL
  if (filter.length > 0 || search) {
    filter.forEach((f) => dispatch({ type: "content/setFilter", payload: f }));
    if (search) dispatch({ type: "content/setSearchTerm", payload: search });
  }
  }, [dispatch]);

  return (
    <div className="store-container">
      <h1>CLO-SET CONNECT Store</h1>
      <SearchBar />
      <FilterBar />
      <ContentGrid />
    </div>
  );
};

export default StorePage;
