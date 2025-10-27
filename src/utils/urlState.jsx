// src/utils/urlState.js

// Parse URL query into usable data
export const getStateFromUrl = () => {
  const params = new URLSearchParams(window.location.search);
  const search = params.get("search") || "";
  const filter = params.get("filter") ? params.get("filter").split(",") : [];
  return { search, filter };
};

// Write Redux state into URL
export const updateUrl = (filters, searchTerm) => {
  const params = new URLSearchParams();
  const activeFilters = Object.keys(filters).filter((key) => filters[key]);
  if (activeFilters.length) params.set("filter", activeFilters.join(","));
  if (searchTerm) params.set("search", searchTerm);
  const query = params.toString();
  const newUrl = query ? `?${query}` : "";
  window.history.replaceState(null, "", newUrl);
};
