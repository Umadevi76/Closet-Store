// src/components/ContentGrid.jsx
import React, { useEffect, useRef, useState } from "react";
import { useSelector } from "react-redux";
import ContentCard from "./ContentCard";

const ITEMS_PER_LOAD = 20; // Load 20 items at a time

const ContentGrid = () => {
  const { filteredItems, status } = useSelector((state) => state.content);
  const [visibleCount, setVisibleCount] = useState(ITEMS_PER_LOAD);
  const loaderRef = useRef(null);

  useEffect(() => {
    // Reset visible items whenever filters/search change
    setVisibleCount(ITEMS_PER_LOAD);
  }, [filteredItems]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const target = entries[0];
        if (target.isIntersecting) {
          setVisibleCount((prev) => prev + ITEMS_PER_LOAD);
        }
      },
      { threshold: 1.0 }
    );

    if (loaderRef.current) observer.observe(loaderRef.current);
    return () => observer.disconnect();
  }, []);

  if (status === "loading") return <p>Loading contents...</p>;
  if (!filteredItems.length) return <p>No items found.</p>;

  return (
    <>
      <div className="grid">
        {filteredItems.slice(0, visibleCount).map((item) => (
          <ContentCard key={item.id} item={item} />
        ))}
      </div>
      {visibleCount < filteredItems.length && (
        <div ref={loaderRef} style={{ margin: "20px", color: "#888" }}>
          Loading more items...
        </div>
      )}
    </>
  );
};

export default ContentGrid;
