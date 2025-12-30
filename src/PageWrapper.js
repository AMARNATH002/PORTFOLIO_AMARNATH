import React from "react";

export default function PageWrapper({ children }) {
  // Simple wrapper — pages can pass a 'title' prop and include content as children.
  return (
    <main className="page-wrapper">
      {/* title removed to avoid duplicate large heading — pages render their own headers */}
      <section>{children}</section>
    </main>
  );
}
