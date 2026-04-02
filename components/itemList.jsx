"use client";

import { CATEGORY_STYLES } from "@/library/groceryData";
import AddItemForm from "./addItemForm";
import { toast } from "sonner";

function CategoryBadge({ category }) {
  const style = CATEGORY_STYLES[category] ?? CATEGORY_STYLES.other;
  return (
    <span className={`text-[11px] font-medium px-2 py-0.5 rounded-full ${style.bg} ${style.text}`}>
      {category}
    </span>
  );
}

function ItemRow({ item, isSelected, onToggle, onDelete }) {
  return (
    <div
      onClick={() => onToggle(item.id)}
      className={`flex items-center gap-3 px-4 py-3 cursor-pointer transition-colors group
        border-b border-gray-100 last:border-b-0
        ${isSelected ? "bg-[#eaf3de]" : "hover:bg-gray-50"}`}
    >
      {/* Checkbox */}
      <div
        className={`w-5 h-5 rounded-md flex items-center justify-center flex-shrink-0 border-[1.5px] transition-all
          ${isSelected
            ? "bg-[#2d6a4f] border-[#2d6a4f]"
            : "border-gray-300 bg-white"
          }`}
      >
        {isSelected && (
          <svg width="11" height="8" viewBox="0 0 11 8" fill="none">
            <path d="M1 4L4 7L10 1" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        )}
      </div>

      {/* Name */}
      <span className={`flex-1 text-sm ${isSelected ? "font-medium text-[#1b4332]" : "text-gray-800"}`}>
        {item.name}
      </span>

      {/* Category badge */}
      <CategoryBadge category={item.category} />

      {/* Price */}
      <span className="text-sm font-semibold text-gray-700 min-w-[52px] text-right">
        {item.price.toFixed(2)}
      </span>

      {/* Delete */}
      <button
        onClick={(e) => { e.stopPropagation(); onDelete(item.id); }}
        className="w-6 h-6 rounded-full flex items-center justify-center text-gray-400
                   opacity-0 group-hover:opacity-100 hover:bg-red-100 hover:text-red-500
                   transition-all text-base leading-none"
        title="Remove item"
        aria-label={`Remove ${item.name}`}
      >
        ×
      </button>
    </div>
  );
}

export default function ItemList({ items, selected, onToggle, onDelete, onAdd }) {
    // const onDelete = () => {
    //     toast.success("Item removed successfully")
    // }
  return (
    <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-2.5 bg-gray-50 border-b border-gray-100">
        <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
          {items.length} item{items.length !== 1 ? "s" : ""}
        </span>
        {selected.size > 0 && (
          <span className="text-xs font-medium text-[#2d6a4f] bg-[#eaf3de] px-2 py-0.5 rounded-full">
            {selected.size} selected
          </span>
        )}
      </div>

      {/* Item rows */}
      <div className="overflow-y-auto max-h-[460px]">
        {items.length === 0 ? (
          <div className="text-center py-12 text-sm text-gray-400">
            No items match your search.
          </div>
        ) : (
          items.map((item) => (
            <ItemRow
              key={item.id}
              item={item}
              isSelected={selected.has(item.id)}
              onToggle={onToggle}
              onDelete={onDelete}
            />
          ))
        )}
      </div>

      {/* Add form */}
      <AddItemForm onAdd={onAdd} />
    </div>
  );
}
