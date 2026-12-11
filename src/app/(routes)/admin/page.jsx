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
    <div className="flex h-full min-h-0 bg-char selection:bg-tomato ">

      {/* Sidebar */}
      <aside className=" w-48 flex-shrink-0 border-r border-flour/10 bg-char-deep flex flex-col  ">
        <div className="px-4 py-5 border-b border-flour/10">
          <div className="w-12 h-12 rounded-full border-2 border-dashed border-tomato/50 flex items-center justify-center text-[20px] font-bold text-tomato bg-tomato/5 mb-2">PV</div>
          <p className="text-[14px] font-bold tracking-widest uppercase text-flour">PizaViza</p>
          <p className="text-[12px] text-flour-dim tracking-wider mt-0.5">Admin Panel</p>
        </div>
        <nav className="flex-1 py-3">
          {NAV.map(({ key, label, icon }) => (
            <button
              key={key}
              onClick={() => { setActiveTab(key); setShowNewForm(false); }}
              className={`w-full flex items-center gap-2.5 px-4 py-2.5 text-xs font-medium border-l-2 transition-all ${
                activeTab === key
                  ? "border-tomato text-flour bg-tomato/8"
                  : "border-transparent text-flour-dim hover:text-flour hover:bg-flour/[0.03]"
              }`}
            >
              <span className="w-4 text-center">{icon}</span>{label}
            </button>
          ))}
        </nav>
      </aside>

      {/* Main */}
      <div className="flex-1 flex flex-col min-w-0">

        {/* Topbar */}
        <div className="px-6 py-4 border-b border-flour/10 bg-char-deep flex items-center justify-between">
          <div>
            <h1 className="text-sm font-semibold text-flour capitalize">{activeTab}</h1>
            <p className="text-[11px] text-flour-dim mt-0.5">{PAGE_SUB[activeTab]}</p>
          </div>
          <button
            onClick={() => { setActiveTab("listings"); setShowNewForm(true); }}
            className="px-3.5 py-2 bg-tomato text-flour text-xs font-semibold rounded-ticket hover:opacity-90 active:scale-[0.98] transition-all"
          >
            + New Listing
          </button>
        </div>

        {/* Content */}
        <div className="min-h-0 flex-1 overflow-y-auto p-6">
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