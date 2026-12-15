import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import toast from "react-hot-toast";
import { requestCart } from "@/lib/cart";
import { setCart } from "@/store/slices/cartSlice";

const CartRow = ({ item }) => {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);
  const [isSaving, setIsSaving] = useState(false);
  const lineTotal = item.qty * item.unitPrice;

  const saveItems = async (items) => {
    setIsSaving(true);
    try {
      dispatch(setCart(await requestCart("PUT", { items })));
    } catch (error) {
      console.error("Could not update cart:", error);
      toast.error(error.message || "Could not update your cart.");
    } finally {
      setIsSaving(false);
    }
  };

  const changeQuantity = (delta) => {
    const updatedItems = cartItems.map((cartItem) =>
      cartItem._id === item._id && cartItem.size === item.size
        ? { ...cartItem, qty: Math.max(1, cartItem.qty + delta) }
        : cartItem
    );
    saveItems(updatedItems);
  };

  const removeItem = () =>
    saveItems(
      cartItems.filter(
        (cartItem) =>
          cartItem._id !== item._id || cartItem.size !== item.size
      )
    );

  return (
    <>
      <tr className="hidden border-b border-flour/10 sm:table-row">
        <td className="flex items-center gap-3 px-4 py-4 text-flour md:px-6">
          {item.image && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={item.image}
              alt={item.name}
              className="h-10 w-10 rounded-ticket object-cover"
            />
          )}
          <span className="break-words">{item.name}</span>
        </td>
        <td className="px-4 py-4 text-sm text-flour-dim md:px-6">{item.size}</td>
        <td className="px-4 py-4">
          <div className="flex items-center gap-2">
            <button
              onClick={() => changeQuantity(-1)}
              disabled={isSaving || item.qty <= 1}
              className="stamp h-8 w-8 text-sm text-flour hover:text-tomato disabled:opacity-40"
              aria-label="Decrease quantity"
            >
              −
            </button>
            <span className="w-6 text-center font-mono text-flour">{item.qty}</span>
            <button
              onClick={() => changeQuantity(1)}
              disabled={isSaving}
              className="stamp h-8 w-8 text-sm text-flour hover:text-tomato disabled:opacity-40"
              aria-label="Increase quantity"
            >
              +
            </button>
          </div>
        </td>
        <td className="px-4 py-4 font-mono text-mozzarella md:px-6">₹{lineTotal}</td>
        <td className="px-4 py-4 text-right md:px-6">
          <button
            onClick={removeItem}
            disabled={isSaving}
            className="rounded p-2 text-flour-dim transition-colors hover:text-tomato disabled:opacity-40"
            aria-label="Remove item"
          >
            <span aria-hidden="true">×</span>
          </button>
        </td>
      </tr>

      <tr className="border-b border-flour/10 last:border-b-0 sm:hidden">
        <td colSpan={5} className="p-3">
          <div className="flex min-w-0 gap-3">
            {item.image && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={item.image}
                alt={item.name}
                className="h-16 w-16 shrink-0 rounded-ticket object-cover"
              />
            )}
            <div className="min-w-0 flex-1">
              <div className="flex items-start justify-between gap-2">
                <h2 className="break-words text-sm font-semibold leading-5 text-flour">
                  {item.name}
                </h2>
                <button
                  onClick={removeItem}
                  disabled={isSaving}
                  className="shrink-0 rounded px-2 py-1 text-xs text-flour-dim hover:text-tomato disabled:opacity-40"
                  aria-label={`Remove ${item.name}`}
                >
                  Remove
                </button>
              </div>
              <p className="mt-1 text-xs text-flour-dim">
                {item.size} · ₹{item.unitPrice} each
              </p>
              <div className="mt-3 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => changeQuantity(-1)}
                    disabled={isSaving || item.qty <= 1}
                    className="stamp h-9 w-9 text-sm text-flour hover:text-tomato disabled:opacity-40"
                    aria-label="Decrease quantity"
                  >
                    −
                  </button>
                  <span className="w-6 text-center font-mono text-flour">{item.qty}</span>
                  <button
                    onClick={() => changeQuantity(1)}
                    disabled={isSaving}
                    className="stamp h-9 w-9 text-sm text-flour hover:text-tomato disabled:opacity-40"
                    aria-label="Increase quantity"
                  >
                    +
                  </button>
                </div>
                <span className="shrink-0 font-mono font-semibold text-mozzarella">
                  ₹{lineTotal}
                </span>
              </div>
            </div>
          </div>
        </td>
      </tr>
    </>
  );
};

export default CartRow;