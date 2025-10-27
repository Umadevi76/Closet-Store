// src/components/SearchBar.jsx
import React from "react";
import { useDispatch } from "react-redux";
import { setSearchTerm } from "../redux/contentSlice";

const SearchBar = () => {
  const dispatch = useDispatch();

  return (
    <input
      type="text"
      placeholder="Search by title or user name..."
      onChange={(e) => dispatch(setSearchTerm(e.target.value))}
      style={{ padding: "8px", margin: "10px", width: "60%" }}
    />
  );
};

export default SearchBar;
