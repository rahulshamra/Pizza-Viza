"use client";
import Link from "next/link";
import Image from "next/image";
import { useSelector, useDispatch } from "react-redux";
import { clearCart } from "@/store/slices/cartSlice";
import { useAuth } from "@/hooks/useAuth";
import CartRow from "@/components/cart/CartRow";
import toast from "react-hot-toast";
import { useState } from "react";
import { requestCart } from "@/lib/cart";

const CartPage = () => {
  const cartItems = useSelector((state) => state.cart.items);
  const dispatch = useDispatch();
  const { username, isAuthenticated } = useAuth();
  const [paying, setPaying] = useState(false);

  const totalPrice = cartItems.reduce(
    (total, item) => total + item.qty * item.unitPrice, 0
  );

  const loadScript = () =>
    new Promise((resolve) => {
      if (document.getElementById("rzp-script")) return resolve(true);
      const s = document.createElement("script");
      s.id = "rzp-script";
      s.src = "https://checkout.razorpay.com/v1/checkout.js";
      s.onload = () => resolve(true);
      s.onerror = () => resolve(false);
      document.body.appendChild(s);
    });

  const handleCheckout = async () => {
    if (!isAuthenticated) return toast.error("Log in to check out.");
    setPaying(true);

    if (!(await loadScript())) {
      toast.error("Payment failed to load.");
      return setPaying(false);
    }

    const { success, order, keyId, message } = await fetch("/api/orders/payment/create_order", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ amount: totalPrice }),
    }).then((r) => r.json());

    if (!success) {
      toast.error(message || "Could not start payment.");
      return setPaying(false);
    }

    new window.Razorpay({
      key:         keyId,
      amount:      order.amount,
      currency:    "INR",
      name:        "PizaViza",
      description: "Order Payment",
      order_id:    order.id,
      prefill:     { name: username },
      theme:       { color: "#C1440E" },

      handler: async (response) => {
        const { success: ok, paymentId } = await fetch("/api/orders/payment/verify", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(response),
        }).then((r) => r.json());

        if (!ok) {
          toast.error("Payment verification failed.");
          return setPaying(false);
        }

        const { success: saved } = await fetch("/api/orders", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            username,
            orderData:  cartItems,
            orderDate:  new Date().toDateString(),
            paymentId,
            paid: true,
          }),
        }).then((r) => r.json());

        if (saved) {
          toast.success("Order confirmed!");
          dispatch(clearCart());
          try {
            await requestCart("DELETE");
          } catch (error) {
            console.error("Could not clear the saved cart:", error);
            toast.error("Order confirmed, but your saved cart could not be cleared.");
          }
        } else {
          toast.error("Order save failed.");
        }
        setPaying(false);
      },

      modal: { ondismiss: () => { toast("Payment cancelled."); setPaying(false); } },
    }).open();
  };

  const handleClearCart = async () => {
    try {
      await requestCart("DELETE");
      dispatch(clearCart());
    } catch (error) {
      console.error("Could not clear cart:", error);
      toast.error(error.message || "Could not clear your cart.");
    }
  };

  // Upgraded Empty State with a Menu Redirect Option
  if (cartItems.length === 0) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center px-4 py-10 text-center">
        <h3 className="font-display font-bold text-2xl text-flour tracking-wide mb-4">
          Your cart is empty
        </h3>

        <Link 
          href="/" 
          className="inline-flex items-center gap-2 px-6 py-3 border border-tomato text-tomato font-body text-xs tracking-wider uppercase rounded-ticket hover:bg-tomato hover:text-flour transition-all duration-200"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <line x1="19" y1="12" x2="5" y2="12"/>
            <polyline points="12 19 5 12 12 5"/>
          </svg>
          Go Back To Menu
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 sm:px-6 py-8">
      <h1 className="font-display text-2xl tracking-widest text-flour mb-6">Your cart</h1>

      {/* Table Frame with Bigger Sized Columns */}
      <div className="overflow-hidden rounded-ticket border border-flour/10">
        <table className="w-full border-collapse">
          <thead className="hidden sm:table-header-group">
            <tr className="border-b border-flour/10 bg-char-deep/50">
              <th className="w-2/5 px-4 py-4 text-left font-mono text-[11px] uppercase tracking-widest text-flour-dim md:px-6">
                Item
              </th>
              <th className="px-4 py-4 text-left font-mono text-[11px] uppercase tracking-widest text-flour-dim md:px-6">
                Size
              </th>
              <th className="px-4 py-4 text-left font-mono text-[11px] uppercase tracking-widest text-flour-dim md:px-6">
                Qty
              </th>
              <th className="px-4 py-4 text-left font-mono text-[11px] uppercase tracking-widest text-flour-dim md:px-6">
                Price
              </th>
              <th className="px-4 py-4 text-right font-mono text-[11px] uppercase tracking-widest text-flour-dim md:px-6">
                Remove
              </th>
            </tr>
          </thead>
          <tbody>
            {cartItems.map((item) => (
              <CartRow key={`${item._id}-${item.size}`} item={item} />
            ))}
          </tbody>
        </table>
      </div>

      {/* Bottom row — clear cart + summary */}
      <div className="mt-4 flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">

        {/* Clear cart button */}
        <button
          onClick={handleClearCart}
          className="flex min-h-11 items-center justify-center gap-2 self-stretch rounded-ticket border border-flour/10 px-4 py-2 font-body text-xs tracking-wide text-flour-dim transition-all hover:border-tomato/30 hover:text-tomato sm:self-start"
        >
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="3 6 5 6 21 6"/>
            <path d="M19 6l-1 14H6L5 6"/>
            <path d="M10 11v6M14 11v6"/>
            <path d="M9 6V4h6v2"/>
          </svg>
          Clear cart
        </button>

        {/* Order summary */}
        <div className="border border-flour/10 rounded-ticket p-5 bg-char w-full sm:max-w-sm">
          <h2 className="font-display text-base tracking-widest text-flour mb-4">Order summary</h2>

          <div className="flex justify-between font-body text-xs tracking-wide text-flour-dim mb-2">
            <span>Subtotal</span>
            <span className="font-mono">₹{totalPrice}</span>
          </div>
          <div className="flex justify-between font-body text-xs tracking-wide text-flour-dim mb-4">
            <span>Delivery</span>
            <span className="font-mono text-basil">Free</span>
          </div>

          <div className="border-t border-flour/10 pt-4 flex justify-between font-display text-sm tracking-wide text-flour mb-5">
            <span>Total</span>
            <span className="font-mono text-mozzarella">₹{totalPrice}</span>
          </div>

          <button
            onClick={handleCheckout}
            disabled={paying}
            className="w-full py-3 rounded-ticket font-body text-sm tracking-wide font-semibold bg-tomato text-flour hover:bg-tomato-dark disabled:opacity-50 flex items-center justify-center gap-2 transition-all"
          >
            {paying ? (
              <>
                <span className="w-4 h-4 border-2 border-flour/30 border-t-flour rounded-full animate-spin" />
                Processing…
              </>
            ) : (
              <>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                </svg>
                Pay ₹{totalPrice} securely
              </>
            )}
          </button>

          <p className="text-center font-mono text-[10px] text-flour-dim mt-3">
            Secured by Razorpay · UPI · Cards · Netbanking
          </p>
        </div>
      </div>
    </div>
  );
};

export default CartPage;