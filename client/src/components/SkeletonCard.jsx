import React from "react";
export default function SkeletonCard() {
  return (
    <div className="animate-pulse border rounded p-4">
      <div className="h-5 bg-gray-300 mb-3"></div>
      <div className="h-4 bg-gray-300 mb-2"></div>
      <div className="h-4 bg-gray-300"></div>
    </div>
  );
}
