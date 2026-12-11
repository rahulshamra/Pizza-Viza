export async function requestCart(method = "GET", body) {
  const token = window.localStorage.getItem("token");
  if (!token) {
    throw new Error("Log in to access your cart.");
  }

  const response = await fetch("/api/cart", {
    method,
    headers: {
      Authorization: `Bearer ${token}`,
      ...(body ? { "Content-Type": "application/json" } : {}),
    },
    ...(body ? { body: JSON.stringify(body) } : {}),
  });
  const result = await response.json();
  if (!response.ok || !result.success) {
    throw new Error(result.message || "Cart request failed.");
  }
  return result.items;
}
