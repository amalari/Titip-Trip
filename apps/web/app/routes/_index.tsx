import React from 'react';
import type { MetaFunction } from "react-router";
import { Button } from "@titiptrip/ui";
import { useTrips } from "@titiptrip/shared";

export const meta: MetaFunction = () => {
  return [
    { title: "TitipTrip - AI-Powered Jastip & Open Trip Platform" },
    { name: "description", content: "Request Jastip goods or plan Open Trips with AI-powered matching." },
  ];
};

export default function Index() {
  const { data: trips, isLoading, isError } = useTrips();

  return (
    <div className="flex flex-col min-h-screen">
      {/* Navbar */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-2xl font-display font-black tracking-tight text-teal-600">
              Titip<span className="text-coral-500">Trip</span>
            </span>
            <span className="bg-teal-50 text-teal-700 text-xs px-2.5 py-1 rounded-eight font-bold uppercase tracking-wider">
              AI Powered
            </span>
          </div>

          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
            <a href="#jastip" className="hover:text-teal-600 transition-colors">Jastip Deals</a>
            <a href="#trips" className="hover:text-teal-600 transition-colors">Open Trips</a>
            <a href="/escrow" className="text-teal-600 font-bold hover:underline transition-colors flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-teal-500 animate-ping"></span> Escrow Chat Room
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <button className="text-sm font-semibold text-slate-600 hover:text-slate-900 px-3 py-2">
              Log in
            </button>
            <a href="/escrow">
              <Button label="Go to Escrow Chat" variant="primary" />
            </a>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Hero Section */}
        <section className="text-center py-16 bg-gradient-to-br from-teal-50/60 via-indigo-50/20 to-rose-50/20 rounded-sixteen p-8 sm:p-12 mb-12 shadow-sm border border-teal-100/30">
          <h1 className="text-4xl sm:text-6xl font-display font-black tracking-tight text-slate-900 max-w-3xl mx-auto leading-tight sm:leading-none">
            Travel the World, <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-600 to-trust-500">
              Earn while you travel
            </span>
          </h1>
          <p className="mt-6 text-lg sm:text-xl text-slate-600 max-w-2xl mx-auto">
            Connect shoppers needing products from overseas with travelers heading there anyway. Zero hassle escrow payments & AI smart trip matching.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
            <a href="/escrow">
              <Button label="Open AI Escrow Demo" variant="primary" />
            </a>
            <Button label="Register a Trip" variant="secondary" />
          </div>
        </section>

        {/* Trips Showcase */}
        <section className="py-8">
          <h2 className="text-2xl font-bold text-slate-900 mb-6">Upcoming Trips & Open Jastip</h2>
          
          {isLoading && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2].map((i) => (
                <div key={i} className="animate-pulse bg-white border border-slate-200 rounded-2xl p-6 h-48"></div>
              ))}
            </div>
          )}

          {isError && (
            <div className="text-red-500 p-4 border border-red-200 rounded-xl bg-red-50 text-center font-medium">
              Failed to fetch active trips. Showing local fallback mock trips instead.
            </div>
          )}

          {!isLoading && trips && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {trips.map((trip) => (
                <div key={trip.id} className="bg-white border border-slate-200 rounded-2xl p-6 hover:shadow-md transition-shadow flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="bg-emerald-50 text-emerald-700 text-xs px-2.5 py-1 rounded-full font-bold uppercase tracking-wide">
                        {trip.jastipFee > 0 ? "Jastip Travel" : "Open Trip"}
                      </span>
                      <span className="text-slate-500 text-xs font-medium">
                        {new Date(trip.departureDate).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-slate-900 mb-2">{trip.destination}</h3>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
                    <div>
                      <p className="text-xs text-slate-500 font-medium">Jastip Commision fee</p>
                      <p className="text-lg font-black text-slate-900">${trip.jastipFee.toFixed(2)}</p>
                    </div>
                    <Button label="Offer Deal" variant="secondary" className="px-4 py-2 text-xs" />
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-12 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6 border-b border-slate-800 pb-8">
          <div>
            <span className="text-2xl font-black tracking-tight text-white">
              Titip<span className="text-coral-500">Trip</span>
            </span>
            <p className="mt-2 text-xs text-slate-500">© 2026 TitipTrip. All rights reserved.</p>
          </div>
          <div className="flex gap-6 text-sm">
            <a href="#about" className="hover:text-white transition-colors">About Us</a>
            <a href="#privacy" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#terms" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
