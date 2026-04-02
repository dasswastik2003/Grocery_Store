"use client";

import { useState } from "react";
import { COUPONS, AUTO_DISCOUNTS } from "@/library/groceryData";

export default function CartPanel({ cartItems, subtotal, autoDiscPercoupon }) {
  const [couponInput,   setCouponInput]   = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState(null);
  const [couponMsg,     setCouponMsg]     = useState({ text: "", ok: false });

  const couponDiscPct  = appliedCoupon?.pct ?? 0;
  const totalDiscPct   = Math.min(autoDiscPercoupon + couponDiscPct, 50);
  const discountAmount = subtotal * (totalDiscPct / 100);
  const total          = subtotal - discountAmount;

  const nextThreshold = AUTO_DISCOUNTS.find((t) => subtotal < t.min);

  const applyCoupon = () => {
    const code = couponInput.trim().toUpperCase();
    if (COUPONS[code]) {
      setAppliedCoupon({ code, pct: COUPONS[code] });
      setCouponMsg({ text: `{COUPONS[code]}% off applied!`, ok: true });
    } else {
      setCouponMsg({ text: "Invalid coupon code.", ok: false });
      setAppliedCoupon(null);
    }
  };

  const removeCoupon = () => {
    setAppliedCoupon(null);
    setCouponInput("");
    setCouponMsg({ text: "", ok: false });
  };

  return (
    <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-5 sticky top-5">
      <h2 className="text-base font-semibold text-gray-800 mb-4 flex items-center gap-2">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor"
          strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-[#2d6a4f]">
          <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/>
          <line x1="3" y1="6" x2="21" y2="6"/>
          <path d="M16 10a4 4 0 01-8 0"/>
        </svg>
        Cart
      </h2>

      {cartItems.length === 0 ? (
        <div className="text-center py-8">
          <div className="text-4xl mb-2">🛒</div>
          <p className="text-sm text-gray-400">Select items from the list</p>
        </div>
      ) : (
        <div className="space-y-1 mb-4 max-h-52 overflow-y-auto">
          {cartItems.map((item) => (
            <div key={item.id} className="flex justify-between items-center py-1.5 text-sm border-b border-gray-50 last:border-b-0">
              <span className="text-gray-700 truncate flex-1 pr-2">{item.name}</span>
              <span className="font-medium text-gray-800 flex-shrink-0">{item.price.toFixed(2)}</span>
            </div>
          ))}
        </div>
      )}

      {/* Totals */}
      {cartItems.length > 0 && (
        <>
          <div className="border-t border-gray-100 pt-3 space-y-1.5">
            <div className="flex justify-between text-sm text-gray-500">
              <span>Subtotal</span>
              <span>{subtotal.toFixed(2)}</span>
            </div>

            {autoDiscPercoupon > 0 && (
              <div className="flex justify-between text-sm">
                <span className="text-[#2d6a4f] flex items-center gap-1">
                  Auto discount
                  <span className="text-[10px] bg-[#eaf3de] text-[#1b4332] px-1.5 py-0.5 rounded-full font-semibold">
                    {autoDiscPercoupon}%
                  </span>
                </span>
                <span className="text-[#2d6a4f]">−{(subtotal * autoDiscPercoupon / 100).toFixed(2)}</span>
              </div>
            )}

            {appliedCoupon && (
              <div className="flex justify-between text-sm">
                <span className="text-[#2d6a4f] flex items-center gap-1">
                  {appliedCoupon.code}
                  <span className="text-[10px] bg-[#eaf3de] text-[#1b4332] px-1.5 py-0.5 rounded-full font-semibold">
                    {couponDiscPct}%
                  </span>
                </span>
                <span className="text-[#2d6a4f]">−{(subtotal * couponDiscPct / 100).toFixed(2)}</span>
              </div>
            )}

            <div className="flex justify-between items-center pt-2 border-t border-gray-100">
              <span className="font-semibold text-gray-800">Total</span>
              <span className="font-bold text-lg text-gray-900">{total.toFixed(2)}</span>
            </div>
          </div>

          {/* Next threshold hint */}
          {/* {nextThreshold && (
            <div className="mt-3 text-xs bg-amber-50 text-amber-700 border border-amber-100 rounded-lg px-3 py-2">
              Add <strong>{(nextThreshold.min - subtotal).toFixed(2)}</strong> more for {nextThreshold.pct}% off
            </div>
          )} */}
        </>
      )}

      {/* Coupon section */}
      <div className="mt-4 border-t border-gray-100 pt-4">
        <p className="text-xs font-medium text-gray-500 mb-2">Promo code</p>
        <div className="flex gap-2">
          <input
            type="text"
            placeholder="Enter code"
            value={couponInput}
            disabled={!!appliedCoupon}
            onChange={(e) => setCouponInput(e.target.value.toUpperCase())}
            onKeyDown={(e) => e.key === "Enter" && applyCoupon()}
            className="flex-1 h-9 px-1 text-sm text-black font-mono tracking-wider border border-gray-400 rounded-lg
                       bg-white focus:outline-none focus:ring-2 focus:ring-forest-700/30 focus:border-forest-700
                       disabled:bg-gray-50 disabled:text-gray-400 uppercase"
          />
          {appliedCoupon ? (
            <button
              onClick={removeCoupon}
              className="h-9 px-3 text-sm border border-red-200 text-red-500 rounded-lg hover:bg-red-50 transition-colors"
            >
              Remove
            </button>
          ) : (
            <button
              onClick={applyCoupon}
              className="h-9 px-4 text-sm font-medium bg-[#2d6a4f] text-white rounded-lg
                         hover:bg-[#1b4332] transition-colors"
            >
              Apply
            </button>
          )}
        </div>

        {couponMsg.text && (
          <p className={`text-xs mt-1.5 {couponMsg.ok ? "text-[#2d6a4f]" : "text-red-500"}`}>
            {couponMsg.text}
          </p>
        )}

        <p className="text-[11px] text-gray-500 mt-2">
          Try: SAVE10 · FRESH20 · MARKET5 · WELCOME15
        </p>
      </div>
    </div>
  );
}
