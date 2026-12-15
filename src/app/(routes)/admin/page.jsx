"use client";
import React, { useState, useEffect } from "react";
import ListingsTab from "@/components/ListingTab/page";
import RatingsTab from "@/components/RatingTab/page";
import NewListingForm from "@/components/newlistingform/page";
import { getClientCookie } from "@/lib/cookies/cookies";

const AdminDashboard = () => {
  const [activeTab,   setActiveTab]   = useState("listings");
  const [showNewForm, setShowNewForm] = useState(false);
  const [listings,    setListings]    = useState([]);
  const [payments,    setPayments]    = useState([]);
  const [loading,     setLoading]     = useState(true);

  useEffect(() => {
    const token = getClientCookie("adminToken");

  const fetchAll = async () => {
  try {
    const headers = { Authorization: `Bearer ${token}` };
    const listRes = await fetch("/api/admin/listings", { headers });
    const listData = await listRes.json();
    if (listData.success) setListings(listData.Listings ?? []);
  } catch (err) {
    console.error("Failed to fetch:", err);
  } finally {
    setLoading(false);
  }
};
    fetchAll();
  }, []);

  const handleListingSaved = (newListing) => {
    setListings(prev => [newListing, ...prev]);
    setShowNewForm(false);
    setActiveTab("listings");
  };
const handleDeleteListing = async (id) => {
  const res = await fetch(`/api/listings/${id}`, { method: "DELETE" });
  if (!res.ok) throw new Error("Delete failed");
  setListings(prev => prev.filter(l => l._id !== id)); // update UI state
};

  const NAV = [
    { key: "listings", label: "Listings", icon: "🍕" },
    { key: "payments", label: "Payments", icon: "₹"  },
    { key: "ratings",  label: "Ratings",  icon: "★"  },
  ];

  const PAGE_SUB = {
    listings: "Manage product listings across all restaurants",
    payments: "Track all transactions and payouts",
    ratings:  "Monitor product & restaurant ratings",
  };

  return (
    <div className="flex min-h-full flex-col bg-char selection:bg-tomato md:flex-row">

      {/* Sidebar */}
      <aside className="flex w-full shrink-0 flex-col border-b border-flour/10 bg-char-deep md:w-48 md:border-b-0 md:border-r">
        <div className="flex items-center gap-3 border-b border-flour/10 px-3 py-3 md:block md:px-4 md:py-5">
          <div className="mb-0 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-dashed border-tomato/50 bg-tomato/5 text-lg font-bold text-tomato md:mb-2 md:h-12 md:w-12">PV</div>
          <div>
            <p className="text-sm font-bold uppercase tracking-widest text-flour">PizaViza</p>
            <p className="mt-0.5 text-xs tracking-wider text-flour-dim">Admin Panel</p>
          </div>
        </div>
        <nav className="flex gap-2 overflow-x-auto px-2 py-2 md:flex-1 md:flex-col md:gap-0 md:px-0 md:py-3">
          {NAV.map(({ key, label, icon }) => (
            <button
              key={key}
              onClick={() => { setActiveTab(key); setShowNewForm(false); }}
              className={`flex min-h-11 shrink-0 items-center gap-2.5 rounded-ticket border border-transparent px-3 py-2.5 text-sm font-medium transition-all md:w-full md:rounded-none md:border-l-2 md:px-4 md:text-xs ${
                activeTab === key
                  ? "border-tomato/30 bg-tomato/10 text-flour md:border-tomato md:bg-tomato/8"
                  : "text-flour-dim hover:bg-flour/[0.03] hover:text-flour"
              }`}
            >
              <span className="w-4 text-center">{icon}</span>{label}
            </button>
          ))}
        </nav>
      </aside>

      {/* Main */}
      <div className="flex min-w-0 flex-1 flex-col">

        {/* Topbar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-flour/10 bg-char-deep px-3 py-3 sm:px-5 sm:py-4 md:px-6">
          <div>
            <h1 className="text-base font-semibold capitalize text-flour sm:text-lg">{activeTab}</h1>
            <p className="mt-0.5 text-xs leading-5 text-flour-dim sm:text-sm">{PAGE_SUB[activeTab]}</p>
          </div>
          <button
            onClick={() => { setActiveTab("listings"); setShowNewForm(true); }}
            className="min-h-11 shrink-0 rounded-ticket bg-tomato px-3.5 py-2 text-xs font-semibold text-flour transition-all hover:opacity-90 active:scale-[0.98] sm:text-sm"
          >
            + New Listing
          </button>
        </div>

        {/* Content */}
        <div className="min-w-0 flex-1 overflow-y-auto p-3 sm:p-4 md:p-6">
          {loading ? (
            <div className="flex items-center justify-center h-40">
              <div className="w-5 h-5 border-2 border-flour/20 border-t-tomato rounded-full animate-spin" />
            </div>
          ) : (
            <>
              {activeTab === "listings" && !showNewForm && (
                <ListingsTab listings={listings} onNew={() => setShowNewForm(true)} onDelete={handleDeleteListing} />
              )}
              {activeTab === "listings" && showNewForm && (
                <NewListingForm onSave={handleListingSaved} 
                onCancel={() => setShowNewForm(false)} />
              )}
           
              {activeTab === "ratings"  && <RatingsTab  listings={listings} />}
            </>
          )}
        </div>

      </div>
    </div>
  );
};

export default AdminDashboard;