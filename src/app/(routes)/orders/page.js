"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useAuth } from "@/hooks/useAuth";
import { Calendar, CheckCircle, Clock, Star, X } from "lucide-react";


const OrdersPage = () => {
  const [orders, setOrders] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const { username } = useAuth();
  console.log(username);

  const [submittedKeys, setSubmittedKeys] = useState({});
  const [submitting, setSubmitting] = useState(false);

  // Modal state — holds everything needed to submit a review for one item
  const [reviewModal, setReviewModal] = useState({
    open: false,
    key: null,       // orderIndex-itemIndex
    productId: null, // item._id -> maps to NewListing _id
    itemName: "",
  });
  const [modalStars, setModalStars] = useState(5);
  const [hoverStars, setHoverStars] = useState(0);
  const [modalDescription, setModalDescription] = useState("");

  useEffect(() => {
    async function loadOrders() {
      if (!username) {
        setIsLoading(false);
        return;
      }
      const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "/";
      try {
        const res = await fetch(
          `${baseUrl}api/orders?username=${encodeURIComponent(username)}`
        );
        const result = await res.json();
        setOrders(result.orderData || []);
      } catch (error) {
        console.error("Could not load orders:", error);
        setOrders([]);
      } finally {
        setIsLoading(false);
      }
    }
    loadOrders();
  }, [username]);

  const openReviewModal = (key, productId, itemName) => {
    setReviewModal({ open: true, key, productId, itemName });
    setModalStars(5);
    setHoverStars(0);
    setModalDescription("");
  };

  const closeReviewModal = () => {
    if (submitting) return; // don't allow closing mid-submit
    setReviewModal({ open: false, key: null, productId: null, itemName: "" });
  };

  const handleSubmitReview = async () => {
    const { key, productId } = reviewModal;
    if (!modalDescription.trim() || !productId) return;

    setSubmitting(true);
    try {
       console.log(reviewModal);
      const res = await fetch("/api/rating", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          productId,
          username,
          stars: modalStars,
         review: modalDescription,
        }),
      });

      if (!res.ok) throw new Error("Failed to submit review");

      setSubmittedKeys((prev) => ({ ...prev, [key]: true }));
      setReviewModal({ open: false, key: null, productId: null, itemName: "" });
    } catch (error) {
      console.error("Error submitting review:", error);
    } finally {
      setSubmitting(false);
    }
  };

  // LOADING STATE
  if (isLoading) {
    return (
      <div className="min-h-screen bg-char flex flex-col justify-center items-center text-flour-dim gap-3">
        <Clock className="animate-spin text-tomato" size={24} />
        <p className="font-mono text-xs tracking-widest">Checking the order book…</p>
      </div>
    );
  }

  // EMPTY STATE
  if (orders.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center mt-32 px-4 text-center">
        <h3 className="font-display font-bold text-2xl text-flour tracking-wide mb-4">
          No Order Yet
        </h3>

        <Link
          href="/"
          className="inline-flex items-center gap-2 px-6 py-3 border border-tomato text-tomato font-body text-xs tracking-wider uppercase rounded-ticket hover:bg-tomato hover:text-flour transition-all duration-200"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <line x1="19" y1="12" x2="5" y2="12" />
            <polyline points="12 19 5 12 12 5" />
          </svg>
          Go Back To Menu
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-char pt-[12vh] pb-16 px-4 sm:px-6 lg:px-8 w-full flex flex-col items-center">
      <div className="max-w-4xl w-full flex flex-col gap-8">

        {/* PAGE HEADER */}
        <div className="text-center sm:text-left border-b border-flour/5 pb-5">
          <h1 className="font-display text-3xl tracking-widest text-flour uppercase">
            Your Orders
          </h1>
        </div>

        {/* ORDERS CONTAINER */}
        <div className="flex flex-col gap-6 w-full">
          {orders.map((order, orderIndex) => {
            const dateEntry = order.find((entry) => entry.order_date);
            const displayDate = dateEntry ? dateEntry.order_date : "Recent Order";

            const pizzaItems = order.filter((entry) => !entry.order_date);

            const orderTotal = pizzaItems.reduce((sum, item) => {
              return sum + (item.qty * (item.unitPrice ?? item.price ?? 0));
            }, 0);

            return (
              <div
                key={orderIndex}
                className="w-full bg-char-light border border-flour/5 rounded-ticket overflow-hidden shadow-xl"
              >
                {/* MODERN HEADER WITH DATE */}
                <div className="bg-char-deep px-5 py-3.5 border-b border-flour/5 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2 text-flour">
                    <Calendar size={15} className="text-tomato" />
                    <span className="font-mono text-xs md:text-sm font-bold tracking-wide">
                      Ordered on: {displayDate}
                    </span>
                    <span className="text-flour-dim/20 text-xs hidden sm:inline">|</span>
                    <span className="text-[10px] font-mono text-flour-dim/60 bg-char-deep px-2 py-0.5 rounded border border-flour/5 hidden sm:inline">
                      ID: #PV-{999 + orderIndex}
                    </span>
                  </div>

                  <div className="flex items-center gap-1 text-mozzarella bg-mozzarella/10 border border-mozzarella/20 px-2.5 py-0.5 rounded-full text-[10px] font-bold tracking-wider uppercase">
                    <CheckCircle size={11} />
                    <span>Successful</span>
                  </div>
                </div>

                {/* ITEMS CONTAINER */}
                <div className="p-5 flex flex-col gap-4 w-full">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full">
                    {pizzaItems.map((item, itemIndex) => {
                      const currentPrice = item.unitPrice ?? item.price ?? 0;
                      const itemKey = `${orderIndex}-${itemIndex}`;
                      const hasSubmitted = submittedKeys[itemKey];

                      return (
                        <div
                          key={item._id ? `${item._id}-${itemIndex}` : itemIndex}
                          className="flex flex-col gap-3 p-3 bg-char-deep border border-flour/5 rounded-xl hover:border-flour/10 transition-colors"
                        >
                          {/* ITEM ROW */}
                          <div className="flex items-center gap-4">
                            {item.image && (
                              <div className="relative h-14 w-14 sm:h-16 sm:w-16 shrink-0 rounded-lg overflow-hidden border border-flour/10 bg-char-deep">
                                <img
                                  src={item.image}
                                  alt={item.name}
                                  className="object-cover w-full h-full"
                                />
                              </div>
                            )}

                            <div className="flex flex-col gap-0.5 min-w-0">
                              <h4 className="font-display text-sm md:text-base text-flour truncate">
                                {item.name}
                              </h4>
                              <div className="flex items-center gap-2 font-mono text-xs text-flour-dim/60">
                                <span className="text-tomato uppercase font-bold text-[11px]">{item.size}</span>
                                <span>•</span>
                                <span>Qty: {item.qty}</span>
                              </div>
                              <span className="font-mono text-xs text-mozzarella font-bold mt-1">
                                ₹{item.qty * currentPrice}
                              </span>
                            </div>
                          </div>

                          {/* REVIEW TRIGGER FOR THIS ITEM */}
                          <div className="border-t border-flour/5 pt-3">
                            {hasSubmitted ? (
                              <p className="text-[11px] font-mono text-mozzarella flex items-center gap-1">
                                <CheckCircle size={12} /> Review submitted. Thanks for the feedback!
                              </p>
                            ) : (
                              <button
                                onClick={() => openReviewModal(itemKey, item._id, item.name)}
                                className="w-full px-3 py-2 text-[10px] font-mono tracking-wider uppercase border border-tomato text-tomato rounded-ticket hover:bg-tomato hover:text-flour transition-all duration-200"
                              >
                                Write A Product Review
                              </button>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* CARD SUMMARY BAR */}
                <div className="px-5 py-3.5 bg-char/40 border-t border-flour/5 flex items-center justify-between gap-4">
                  <div className="font-mono text-xs text-flour-dim/80">
                    Total Amount Paid
                  </div>
                  <div className="font-mono text-base md:text-lg font-black text-mozzarella">
                    ₹{orderTotal}
                  </div>
                </div>

              </div>
            );
          })}
        </div>

      </div>

      {/* ================= REVIEW MODAL ================= */}
      {reviewModal.open && (
        <div
          onClick={closeReviewModal}
          className="fixed inset-0 bg-black/70 backdrop-blur-md z-50 flex items-center justify-center px-4 animate-fadeIn"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md bg-char-light border border-flour/10 rounded-ticket shadow-2xl p-6 relative"
          >
            {/* Close button */}
            <button
              onClick={closeReviewModal}
              disabled={submitting}
              className="absolute top-4 right-4 text-flour-dim hover:text-tomato transition-colors disabled:opacity-40"
              aria-label="Close review modal"
            >
              <X size={18} />
            </button>

            <h3 className="font-display text-xl text-flour tracking-wide mb-1">
              Rate Your Item
            </h3>
            <p className="text-xs font-mono text-flour-dim mb-5 truncate">
              {reviewModal.itemName}
            </p>

            {/* Star Picker */}
            <div className="flex items-center justify-center gap-1 mb-5">
              {[1, 2, 3, 4, 5].map((n) => (
                <button
                  key={n}
                  type="button"
                  onClick={() => setModalStars(n)}
                  onMouseEnter={() => setHoverStars(n)}
                  onMouseLeave={() => setHoverStars(0)}
                  className="p-1"
                >
                  <Star
                    size={28}
                    className={
                      n <= (hoverStars || modalStars)
                        ? "fill-mozzarella text-mozzarella"
                        : "fill-transparent text-flour/20"
                    }
                  />
                </button>
              ))}
            </div>

            {/* Review Text */}
            <textarea
              rows="4"
              value={modalDescription}
              onChange={(e) => setModalDescription(e.target.value)}
              placeholder="Share your thoughts on this Item..."
              className="w-full bg-char-deep border border-flour/20 rounded-ticket p-3 text-sm text-flour placeholder-flour-dim/40 focus:outline-none focus:border-tomato focus:ring-1 focus:ring-tomato/30 mb-5"
            />

            <button
              onClick={handleSubmitReview}
              disabled={submitting || !modalDescription.trim()}
              className="w-full px-4 py-2.5 text-xs font-mono tracking-wider uppercase bg-tomato text-flour rounded-ticket hover:bg-tomato/90 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {submitting ? "Submitting..." : "Submit Review"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default OrdersPage;