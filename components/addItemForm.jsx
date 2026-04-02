"use client";

import { useState } from "react";
import { CATEGORIES } from "@/library/groceryData";
import { toast } from "sonner";

export default function AddItemForm({ onAdd }) {
  const [name,  setName]  = useState("");
  const [price, setPrice] = useState("");
  const [category,   setCategory]   = useState("other");
  const [error, setError] = useState("");

  const handleAdd = () => {
    const trimmed = name.trim();
    const parsed  = parseFloat(price);

    if (!trimmed) { setError("Item name is required."); return; }
    if (isNaN(parsed) || parsed <= 0) { setError("Enter a valid price > 0."); return; }

    onAdd({ name: trimmed, price: parsed, category: category });
    setName(""); setPrice(""); setCategory("other"); setError("");
    toast.success("Item added successfully")
  };

  return (
    <div className="border-t border-gray-100 p-3 bg-gray-50/60">
      <p className="text-xs font-medium text-gray-600 mb-2">Add new item</p>
      <div className="flex flex-wrap gap-2 items-center">
        <input
          type="text"
          placeholder="Item name"
          value={name}
          onChange={(e) => { setName(e.target.value); setError(""); }}
          onKeyDown={(e) => e.key === "Enter" && handleAdd()}
          className="flex-1 min-w-[120px] h-8 px-3 text-sm text-black border border-gray-400 rounded-lg bg-white
                     focus:outline-none focus:ring-2 focus:ring-forest-700/30 focus:border-forest-700"
        />
        <input
          type="number"
          placeholder="Price"
          min="0"
          step="0.01"
          value={price}
          onChange={(e) => { setPrice(e.target.value); setError(""); }}
          onKeyDown={(e) => e.key === "Enter" && handleAdd()}
          className="w-24 h-8 px-3 text-sm text-black border border-gray-400 rounded-lg bg-white
                     focus:outline-none focus:ring-2 focus:ring-forest-500/30 focus:border-forest-500"
        />
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="h-8 px-2 text-sm border border-gray-400 rounded-lg bg-white
                     focus:outline-none focus:ring-2 focus:ring-forest-700/30 cursor-pointer text-gray-700"
        >
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>{c.charAt(0).toUpperCase() + c.slice(1)}</option>
          ))}
        </select>
        <button
          onClick={handleAdd}
          className="h-8 px-4 text-sm font-medium bg-[#2d6a4f] text-white rounded-lg
                     hover:bg-[#1b4332] active:scale-95 transition-all"
        >
          + Add
        </button>
      </div>
      {error && <p className="text-xs text-red-500 mt-1.5">{error}</p>}
    </div>
  );
}
