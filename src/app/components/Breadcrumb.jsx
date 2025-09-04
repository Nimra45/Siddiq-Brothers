// components/Breadcrumb.jsx
"use client";
import React from "react";
import { usePathname } from "next/navigation";
import './Breadcrumb.css';

export default function Breadcrumb() {
  const pathname = usePathname(); // e.g., "/school/army-public-college"
  
  // Split path and capitalize words
  const pathSegments = pathname.split("/").filter(Boolean); // removes empty strings
  const pathNames = ["Home", ...pathSegments.map(seg => seg.replace(/-/g, " ").replace(/\b\w/g, c => c.toUpperCase()))];

  return (
    <nav className="breadcrumb-container">
      {pathNames.map((item, index) => (
        <span key={index} className="breadcrumb-item">
          {item}
          {index < pathNames.length - 1 && " > "}
        </span>
      ))}
    </nav>
  );
}
