"use client";
import { useState } from "react";
export function Search({
  items,
  mr,
  children,
}: {
  items: { category: string; text: string }[];
  mr: boolean;
  children: React.ReactNode[];
}) {
  const [q, search] = useState(""),
    [category, choose] = useState("");
  const results = children.filter(
    (_, i) =>
      (!category || items[i].category === category) &&
      items[i].text.toLowerCase().includes(q.trim().toLowerCase()),
  );
  const label = mr ? "लेख शोधा" : "Search articles";
  return (
    <>
      <div className="search" role="search">
        <input
          type="search"
          aria-label={label}
          placeholder={label}
          value={q}
          onChange={(e) => search(e.target.value)}
        />
        <select
          aria-label={mr ? "वर्ग" : "Category"}
          value={category}
          onChange={(e) => choose(e.target.value)}
        >
          <option value="">{mr ? "सर्व वर्ग" : "All categories"}</option>
          {Array.from(new Set(items.map((x) => x.category))).map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
        <button
          className="btn"
          onClick={() => {
            search("");
            choose("");
          }}
        >
          {mr ? "रीसेट" : "Reset"}
        </button>
      </div>
      <div className="two" aria-live="polite">
        {results.length ? (
          results
        ) : (
          <p>{mr ? "लेख सापडले नाहीत." : "No articles found."}</p>
        )}
      </div>
    </>
  );
}
