import Stars from "../Stars/page";
import Badge from "../Bage/page";
import StatCard from "../StatCard/page";
import { useState } from "react";
import Image from "next/image";

// rating on each listing is an array: [{ username, stars, review }]
const getAvgRating = (ratingArr) => {
  if (!Array.isArray(ratingArr) || ratingArr.length === 0) return 0;
  const sum = ratingArr.reduce((s, r) => s + (r?.stars || 0), 0);
  return Math.round((sum / ratingArr.length) * 10) / 10;
};

const ListingsTab = ({ listings = [], onNew, onDelete }) => {
  const [lightbox, setLightbox] = useState(null); // { images, index }
  const [deletingId, setDeletingId] = useState(null); // tracks row being deleted (for spinner/disable)

  const validListings = listings.filter(l => l && l.price);
  const avgPrice = validListings.length
    ? Math.round(validListings.reduce((s, l) => s + (l.price?.small || l.price?.medium || 0), 0) / validListings.length)
    : 0;

  const openLightbox = (images, index = 0) => setLightbox({ images, index });
  const closeLightbox = () => setLightbox(null);

  const handleDelete = async (listing) => {
    if (!window.confirm(`Delete "${listing.name}"? This can't be undone.`)) return;
    try {
      setDeletingId(listing._id);
      await onDelete(listing._id); // parent calls the API + updates state
    } catch (err) {
      console.error("Failed to delete listing:", err);
      alert("Failed to delete listing. Please try again.");
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div>
      {/* Lightbox */}
      {lightbox && (
        <div
          className="fixed inset-0 bg-black/80 z-50 flex flex-col items-center justify-center gap-4"
          onClick={closeLightbox}
        >
          <div className="relative" onClick={e => e.stopPropagation()}>
            <button
              onClick={closeLightbox}
              className="absolute -top-8 right-0 text-flour text-xl font-bold hover:opacity-70"
            >
              ✕
            </button>
            <img
              src={lightbox.images[lightbox.index]}
              alt="Product"
              className="max-w-[500px] max-h-[400px] rounded-lg object-contain bg-char"
            />
            {/* Thumbnails row */}
            {lightbox.images.length > 1 && (
              <div className="flex gap-2 mt-3 justify-center flex-wrap">
                {lightbox.images.map((src, i) => (
                  <img
                    key={i}
                    src={src}
                    alt=""
                    onClick={() => setLightbox(prev => ({ ...prev, index: i }))}
                    className={`w-14 h-14 rounded object-cover cursor-pointer border-2 transition-all ${
                      i === lightbox.index ? "border-tomato opacity-100" : "border-transparent opacity-50"
                    }`}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      <div className="mb-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
        <StatCard label="Total Listings" value={listings.length} />
        <StatCard label="Restaurants" value={[...new Set(listings.filter(l => l).map(l => l.restaurantName))].length} accent="tomato" />
        <StatCard label="Avg Price" value={`₹${avgPrice}`} />
      </div>

      <div className="bg-char-light border border-flour/10 rounded-ticket overflow-hidden">
        <div className="px-4 py-3 border-b border-flour/10 flex items-center justify-between">
          <span className="text-sm font-semibold text-flour">All Products</span>
          <button onClick={onNew} className="text-xs px-3 py-1.5 bg-tomato text-flour rounded-ticket font-semibold hover:opacity-90 transition-opacity">
            + New Listing
          </button>
        </div>

        {listings.length === 0 ? (
          <p className="px-4 py-8 text-center text-xs text-flour-dim">No listings yet.</p>
        ) : (
          <>
            <div className="hidden overflow-x-auto sm:block">
              <table className="w-full min-w-[900px] border-collapse">
              <thead>
                <tr className="border-b border-flour/10">
                  {["Image", "Product", "Restaurant", "Category", "Type", "Small", "Medium", "Large", "Rating", "Actions"].map(h => (
                    <th key={h} className="px-3 py-2.5 text-left text-[10px] uppercase tracking-widest text-flour-dim font-medium whitespace-nowrap">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {listings.filter(Boolean).map((l, i) => (
                  <tr key={l._id ?? i} className="border-b border-flour/10 hover:bg-flour/[0.02] transition-colors">
                    {/* Thumbnail — click opens lightbox */}
                    <td className="px-3 py-2">
                      {l.images?.length > 0 ? (
                        <button
                          onClick={() => openLightbox(l.images, 0)}
                          className="w-10 h-10 rounded overflow-hidden block border border-flour/10 hover:border-tomato/50 transition-colors"
                        >
                          <img
                            src={l.images[0]}
                            alt={l.name}
                            className="w-full h-full object-cover"
                          />
                        </button>
                      ) : (
                        <div className="w-10 h-10 rounded bg-flour/5 flex items-center justify-center text-flour-dim text-[10px]">—</div>
                      )}
                    </td>
                    <td className="px-3 py-3 text-sm text-flour font-medium">{l.name}</td>
                    <td className="px-3 py-3">
                      <span className="text-[10px] bg-mozzarella/8 text-mozzarella border border-mozzarella/20 rounded-full px-2 py-0.5">{l.restaurantName}</span>
                    </td>
                    <td className="px-3 py-3 text-xs text-flour-dim">{l.category}</td>
                    <td className="px-3 py-3"><Badge type={l.foodType} /></td>
                    <td className="px-3 py-3 font-mono text-xs text-flour-dim">{l.price?.small  ? `₹${l.price.small}`  : "—"}</td>
                    <td className="px-3 py-3 font-mono text-xs text-flour-dim">{l.price?.medium ? `₹${l.price.medium}` : "—"}</td>
                    <td className="px-3 py-3 font-mono text-xs text-flour">  {l.price?.large  ? `₹${l.price.large}`  : "—"}</td>
                    {/* FIXED: rating is an array of {username, stars, review} — pass the average, not the array */}
                    <td className="px-3 py-3"><Stars value={getAvgRating(l.rating)} /></td>
                    <td className="px-3 py-3">
                      <button
                        onClick={() => handleDelete(l)}
                        disabled={deletingId === l._id}
                        className="text-[11px] px-2.5 py-1 rounded-ticket border border-tomato/40 text-tomato hover:bg-tomato/10 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                      >
                        {deletingId === l._id ? "Deleting…" : "Delete"}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
              </table>
            </div>
            <div className="grid gap-3 p-3 sm:hidden">
              {listings.filter(Boolean).map((listing, index) => (
                <article
                  key={listing._id ?? index}
                  className="rounded-ticket border border-flour/10 bg-char-deep/50 p-3"
                >
                <div className="flex min-w-0 items-start gap-3">
                  {listing.images?.length > 0 && (
                    <button
                      type="button"
                      onClick={() => openLightbox(listing.images, 0)}
                      className="relative h-16 w-16 shrink-0 overflow-hidden rounded-ticket border border-flour/10"
                      aria-label={`View ${listing.name} image`}
                    >
                      <Image
                        fill
                        src={listing.images[0]}
                        alt={listing.name}
                        sizes="64px"
                        className="object-cover"
                      />
                    </button>
                  )}
                  <div className="min-w-0 flex-1">
                    <h3 className="break-words text-sm font-semibold leading-5 text-flour">
                      {listing.name}
                    </h3>
                    <p className="mt-1 break-words text-xs leading-5 text-flour-dim">
                      {listing.restaurantName}
                    </p>
                    <div className="mt-2">
                      <Stars value={getAvgRating(listing.rating)} />
                    </div>
                  </div>
                  <button
                    onClick={() => handleDelete(listing)}
                    disabled={deletingId === listing._id}
                    className="min-h-10 shrink-0 rounded-ticket border border-tomato/40 px-2.5 text-xs text-tomato transition-colors hover:bg-tomato/10 disabled:opacity-40"
                  >
                    {deletingId === listing._id ? "Deleting…" : "Delete"}
                  </button>
                </div>
                <div className="mt-3 grid grid-cols-2 gap-x-3 gap-y-2 border-t border-flour/10 pt-3 text-xs">
                  <p className="break-words text-flour-dim">
                    <span className="text-flour/60">Category: </span>{listing.category}
                  </p>
                  <p className="text-flour-dim">
                    <span className="text-flour/60">Type: </span>{listing.foodType}
                  </p>
                  <p className="col-span-2 break-words font-mono text-flour-dim">
                    {[listing.price?.small, listing.price?.medium, listing.price?.large]
                      .filter((price) => price != null)
                      .map((price) => `₹${price}`)
                      .join(" / ") || "No prices"}
                  </p>
                </div>
                </article>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default ListingsTab;