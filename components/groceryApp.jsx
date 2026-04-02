"use client";

import { useState } from "react";
import { useGroceryStore } from "@/hooks/groceryStore";
import Toolbar    from "./toolbar";
import ItemList   from "./itemList";
import CartPanel  from "./cartPanel";

export default function GroceryApp() {
  const {
    items, selected, cartItems, subtotal, autoDiscPercoupon,
    historyLength, toggleSelect, addItem, deleteItem, undo, hydrated,
  } = useGroceryStore();

  const [search,    setSearch]    = useState("");
  const [catFilter, setCatFilter] = useState("all");
  const [sortBy,    setSortBy]    = useState("default");

  // Apply search + filter + sort to the item list
  let displayed = [...items];
  if (search)
    displayed = displayed.filter((i) =>
      i.name.toLowerCase().includes(search.toLowerCase())
    );
  if (catFilter !== "all")
    displayed = displayed.filter((i) => i.category === catFilter);
  if (sortBy === "price-asc")  displayed.sort((a, b) => a.price - b.price);
  if (sortBy === "price-desc") displayed.sort((a, b) => b.price - a.price);
  if (sortBy === "name-asc")   displayed.sort((a, b) => a.name.localeCompare(b.name));

  if (!hydrated) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p className="text-sm text-gray-400 animate-pulse">Loading your market…</p>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">

      {/* Header */}
      <header className="mb-7">
        <div className="flex items-end justify-between flex-wrap gap-3">
          <div>
            <h1 className="text-3xl font-semibold tracking-tight text-gray-1000">
              🛒 Grocery Market
            </h1>
            <p className="text-sm text-gray-500 mt-0.5">
              Select items, apply discounts, and track your cart
            </p>
          </div>
          <div className="flex gap-2">
            {historyLength > 0 && (
              <button
                onClick={undo}
                className="flex items-center gap-1.5 h-9 px-4 text-sm border border-gray-200 rounded-lg
                           bg-white hover:bg-gray-50 transition-colors text-gray-700"
              >
                <span>↩</span> Undo
                <span className="text-[11px] bg-gray-100 text-gray-500 px-1.5 rounded-full ml-0.5">
                  {historyLength}
                </span>
              </button>
            )}
            {/* <button
              onClick={resetAll}
              className="h-9 px-4 text-sm border border-gray-200 rounded-lg bg-white
                         hover:bg-red-50 hover:border-red-200 hover:text-red-500 transition-colors text-gray-500"
            >
              Reset all
            </button> */}
          </div>
        </div>
      </header>

      {/* Toolbar */}
      <div className="mb-4">
        <Toolbar
          search={search}   setSearch={setSearch}
          catFilter={catFilter} setCatFilter={setCatFilter}
          sortBy={sortBy}   setSortBy={setSortBy}
        />
      </div>

      {/* Main grid */}
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_310px] gap-5 items-start">
        <ItemList
          items={displayed}
          selected={selected}
          onToggle={toggleSelect}
          onDelete={deleteItem}
          onAdd={addItem}
        />
        <CartPanel
          cartItems={cartItems}
          subtotal={subtotal}
          autoDiscPercoupon={autoDiscPercoupon}
        />
      </div>
    </div>
  );
}
