"use client";
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import toast from "react-hot-toast";
import { useAuth } from "@/hooks/useAuth";
import { requestCart } from "@/lib/cart";
import { clearCart, setCart } from "@/store/slices/cartSlice";

export default function CartSync() {
  const dispatch = useDispatch();
  const { isAuthenticated } = useAuth();

  useEffect(() => {
    let active = true;
    if (!isAuthenticated) {
      dispatch(clearCart());
      return () => {
        active = false;
      };
    }

    requestCart()
      .then((items) => {
        if (active) dispatch(setCart(items));
      })
      .catch((error) => {
        console.error("Could not sync cart:", error);
        if (active) toast.error(error.message || "Could not load your cart.");
      });

    return () => {
      active = false;
    };
  }, [dispatch, isAuthenticated]);

  return null;
}
