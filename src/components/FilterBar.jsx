// src/components/FilterBar.jsx
import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { setFilter, resetFilters } from "../redux/contentSlice";

const FilterBar = () => {
  const dispatch = useDispatch();
  const filters = useSelector((state) => state.content.filters);

  return (
    <div className="filter-bar">
      {Object.keys(filters).map((option) => (
        <label key={option}>
          <input
            type="checkbox"
            checked={filters[option]}
            onChange={() => dispatch(setFilter(option))}
          />
          {option}
        </label>
      ))}
      <button onClick={() => dispatch(resetFilters())}>Reset</button>
    </div>
  );
};

export default FilterBar;
