"use client";

import { useState } from "react";
import Link from "next/link";
import { useToast } from "@/lib/toast";

interface MetricCardProps {
  title: string;
  value: string | number;
  subtitle: string;
  icon: string;
  colorClass: string;
  linkHref: string;
  linkLabel: string;
}

function MetricCard({
  title,
  value,
  subtitle,
  icon,
  colorClass,
  linkHref,
  linkLabel,
}: MetricCardProps) {
  return (
    <div className="bg-white border border-[#E5E5E5] rounded-none p-6 flex flex-col justify-between hover:border-[#0A0A0A] transition-all duration-300 group">
      <div className="flex justify-between items-start">
        <div className="space-y-1">
          <span className="font-label text-[10px] uppercase tracking-[0.2em] text-[#888888]">
            {title}
          </span>
          <h3 className="font-headline text-3xl font-black text-[#0A0A0A]">
            {value}
          </h3>
        </div>
        <div className={`p-2.5 ${colorClass} text-[#0A0A0A] flex items-center justify-center`}>
          <span className="material-symbols-outlined text-[20px]">{icon}</span>
        </div>
      </div>
      <div className="mt-4 pt-4 border-t border-[#FAFAFA] flex items-center justify-between text-xs">
        <span className="text-[#666666] font-body">{subtitle}</span>
        <Link
          href={linkHref}
          className="font-label text-[9px] uppercase tracking-wider font-bold text-[#0A0A0A] hover:underline flex items-center gap-1 group-hover:translate-x-0.5 transition-transform"
        >
          {linkLabel}
          <span className="material-symbols-outlined text-[12px]">arrow_forward</span>
        </Link>
      </div>
    </div>
  );
}

interface Inquiry {
  id: number;
  itemName: string;
  contactName: string;
  budget: number | null;
  status: string;
  createdAt: string;
}

interface Consignment {
  id: number;
  productName: string;
  brand: string;
  askingPrice: number | null;
  status: string;
}

interface LowStockVariant {
  id: number;
  sizeEu: string;
  stock: number;
  productName: string;
  brandName: string;
}

interface DashboardClientProps {
  metrics: {
    totalProducts: number;
    totalBrands: number;
    totalInquiries: number;
    totalBookings: number;
    totalConsignments: number;
    totalOrders: number;
    totalRevenue: number;
  };
  recentInquiries: Inquiry[];
  recentConsignments: Consignment[];
  lowStockVariants: LowStockVariant[];
}

export default function DashboardClient({
  metrics,
  recentInquiries,
  recentConsignments,
  lowStockVariants,
}: DashboardClientProps) {
  const { showToast } = useToast();
  const [maintenanceMode, setMaintenanceMode] = useState(false);

  const toggleMaintenance = () => {
    setMaintenanceMode(!maintenanceMode);
    showToast(
      `Storefront maintenance mode ${!maintenanceMode ? "enabled" : "disabled"}`,
      "info"
    );
  };

  return (
    <div className="p-4 sm:p-6 md:p-8 space-y-8 bg-[#F9F9F9] min-h-screen">
      {/* Header bar */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-[#E5E5E5] pb-6">
        <div>
          <span className="font-label text-[10px] uppercase tracking-[0.25em] text-[#888888] font-bold">
            OVERVIEW
          </span>
          <h1 className="font-display text-4xl sm:text-5xl font-black uppercase tracking-tight text-[#0A0A0A] leading-none mt-1">
            CONTROL CENTER
          </h1>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={toggleMaintenance}
            className={`px-5 py-2.5 font-label text-[10px] uppercase tracking-wider font-bold transition-all flex items-center gap-2 ${
              maintenanceMode
                ? "bg-red-500 text-white hover:bg-red-600"
                : "bg-white border border-[#E5E5E5] hover:border-[#0A0A0A] text-[#0A0A0A]"
            }`}
          >
            <span className="material-symbols-outlined text-[16px]">
              {maintenanceMode ? "gavel" : "build"}
            </span>
            {maintenanceMode ? "MAINTENANCE ACTIVE" : "MAINTENANCE MODE"}
          </button>
          
          <button
            onClick={() => showToast("Database synchronization initiated...", "success")}
            className="bg-[#c8ff00] hover:bg-[#b5e600] text-[#0A0A0A] px-5 py-2.5 font-label text-[10px] uppercase tracking-wider font-black transition-all flex items-center gap-2"
          >
            <span className="material-symbols-outlined text-[16px]">sync</span>
            SYNC DB
          </button>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <MetricCard
          title="CATALOG PRODUCTS"
          value={metrics.totalProducts}
          subtitle={`${metrics.totalBrands} brands actively listed`}
          icon="inventory_2"
          colorClass="bg-[#c8ff00]"
          linkHref="/products"
          linkLabel="ALL PRODUCTS"
        />
        <MetricCard
          title="ACTIVE INQUIRIES"
          value={metrics.totalInquiries}
          subtitle="Requests from store shoppers"
          icon="mail"
          colorClass="bg-[#F0F0F0]"
          linkHref="/inquiries"
          linkLabel="VIEW INQUIRIES"
        />
        <MetricCard
          title="CLEANING BOOKINGS"
          value={metrics.totalBookings}
          subtitle="Shoe restore & wash requests"
          icon="wash"
          colorClass="bg-[#F0F0F0]"
          linkHref="/bookings"
          linkLabel="MANAGE BOOKINGS"
        />
        <MetricCard
          title="CONSIGNMENTS"
          value={metrics.totalConsignments}
          subtitle="Submitted resale submissions"
          icon="sell"
          colorClass="bg-[#F0F0F0]"
          linkHref="/consignments"
          linkLabel="REVIEW SUBMISSIONS"
        />
      </div>

      {/* Analytics & Mini Graph */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Sales Activities Summary */}
        <div className="bg-white border border-[#E5E5E5] p-6 lg:col-span-2 space-y-6 flex flex-col justify-between">
          <div className="flex justify-between items-center">
            <div className="space-y-1">
              <span className="font-label text-[10px] uppercase tracking-[0.2em] text-[#888888]">
                INQUIRY & ENGAGEMENT METRICS
              </span>
              <h2 className="font-display text-xl font-bold uppercase tracking-tight text-[#0A0A0A]">
                STORE ACTIVITY HISTORY
              </h2>
            </div>
            <select className="border border-[#E5E5E5] text-[10px] font-label uppercase px-2 py-1 font-semibold focus:outline-none">
              <option>LAST 7 DAYS</option>
              <option>LAST 30 DAYS</option>
            </select>
          </div>

          {/* SVG Custom Premium Vector Line Chart */}
          <div className="w-full h-48 relative pt-2">
            <svg className="w-full h-full" viewBox="0 0 600 200" preserveAspectRatio="none">
              {/* Grid Lines */}
              <line x1="0" y1="50" x2="600" y2="50" stroke="#F5F5F5" strokeWidth="1" />
              <line x1="0" y1="100" x2="600" y2="100" stroke="#F5F5F5" strokeWidth="1" />
              <line x1="0" y1="150" x2="600" y2="150" stroke="#F5F5F5" strokeWidth="1" />
              
              {/* Fill Gradient area */}
              <defs>
                <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#c8ff00" stopOpacity="0.3" />
                  <stop offset="100%" stopColor="#c8ff00" stopOpacity="0.0" />
                </linearGradient>
              </defs>
              <path
                d="M 0 170 Q 100 130 150 140 T 300 70 T 450 100 T 600 50 L 600 200 L 0 200 Z"
                fill="url(#chartGradient)"
              />
              
              {/* Main Line path */}
              <path
                d="M 0 170 Q 100 130 150 140 T 300 70 T 450 100 T 600 50"
                fill="none"
                stroke="#c8ff00"
                strokeWidth="3.5"
                strokeLinecap="round"
              />

              {/* Decorative data circles */}
              <circle cx="150" cy="140" r="5" fill="#0A0A0A" stroke="#c8ff00" strokeWidth="2" />
              <circle cx="300" cy="70" r="5" fill="#0A0A0A" stroke="#c8ff00" strokeWidth="2" />
              <circle cx="600" cy="50" r="5" fill="#0A0A0A" stroke="#c8ff00" strokeWidth="2" />
            </svg>
            <div className="absolute top-2 left-2 bg-[#0A0A0A] text-white text-[9px] font-mono px-2 py-1 tracking-wider uppercase">
              +42% Inquiries This Week
            </div>
          </div>

          <div className="flex justify-between items-center text-[10px] font-mono font-bold text-[#888888]">
            <span>MON</span>
            <span>TUE</span>
            <span>WED</span>
            <span>THU</span>
            <span>FRI</span>
            <span>SAT</span>
            <span>SUN</span>
          </div>
        </div>

        {/* Quick actions panel */}
        <div className="bg-white border border-[#E5E5E5] p-6 space-y-6 flex flex-col justify-between">
          <div className="space-y-1">
            <span className="font-label text-[10px] uppercase tracking-[0.2em] text-[#888888]">
              QUICK COMMANDS
            </span>
            <h2 className="font-display text-xl font-bold uppercase tracking-tight text-[#0A0A0A]">
              ADMIN ACTIONS
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-3">
            <Link
              href="/products/new"
              className="bg-[#0A0A0A] hover:bg-[#222222] text-white text-center py-3 font-label text-[10px] uppercase tracking-[0.2em] font-bold transition-all flex items-center justify-center gap-2"
            >
              <span className="material-symbols-outlined text-[16px]">add_circle</span>
              ADD NEW PRODUCT
            </Link>

            <button
              onClick={() => showToast("Redirecting to Brand Wizard...", "info")}
              className="border border-[#E5E5E5] hover:border-[#0A0A0A] text-[#0A0A0A] bg-white text-center py-3 font-label text-[10px] uppercase tracking-[0.2em] font-semibold transition-all flex items-center justify-center gap-2"
            >
              <span className="material-symbols-outlined text-[16px]">branding_watermark</span>
              CREATE NEW BRAND
            </button>

            <button
              onClick={() => showToast("Order management not configured.", "warning")}
              className="border border-[#E5E5E5] hover:border-[#0A0A0A] text-[#0A0A0A] bg-white text-center py-3 font-label text-[10px] uppercase tracking-[0.2em] font-semibold transition-all flex items-center justify-center gap-2"
            >
              <span className="material-symbols-outlined text-[16px]">local_shipping</span>
              VIEW ACTIVE ORDERS
            </button>

            <button
              onClick={() => showToast("Drop scheduler tool opened.", "info")}
              className="border border-[#E5E5E5] hover:border-[#0A0A0A] text-[#0A0A0A] bg-white text-center py-3 font-label text-[10px] uppercase tracking-[0.2em] font-semibold transition-all flex items-center justify-center gap-2"
            >
              <span className="material-symbols-outlined text-[16px]">schedule</span>
              SCHEDULE DROP
            </button>
          </div>
        </div>
      </div>

      {/* Tables activity row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Inquiries */}
        <div className="bg-white border border-[#E5E5E5] p-6 space-y-4">
          <div className="flex justify-between items-center">
            <h2 className="font-display text-lg font-bold uppercase tracking-tight text-[#0A0A0A]">
              RECENT SHOE INQUIRIES
            </h2>
            <Link
              href="/inquiries"
              className="font-label text-[9px] uppercase tracking-wider text-[#888888] hover:text-black font-bold flex items-center gap-0.5"
            >
              ALL INQUIRIES
              <span className="material-symbols-outlined text-[12px]">chevron_right</span>
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-[#E5E5E5] text-[#888888] font-label text-[9px] uppercase tracking-wider">
                  <th className="pb-3 font-bold">CLIENT</th>
                  <th className="pb-3 font-bold">REQUESTED SNEAKER</th>
                  <th className="pb-3 font-bold">BUDGET</th>
                  <th className="pb-3 font-bold">STATUS</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F5F5F5] font-body text-[#0A0A0A]">
                {recentInquiries.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="py-6 text-center text-gray-400">
                      No shoe inquiries submitted yet.
                    </td>
                  </tr>
                ) : (
                  recentInquiries.map((inq) => (
                    <tr key={inq.id} className="hover:bg-[#FAFAFA] transition-colors">
                      <td className="py-3 font-semibold">{inq.contactName}</td>
                      <td className="py-3 font-mono">{inq.itemName}</td>
                      <td className="py-3 font-mono">
                        {inq.budget ? `${inq.budget.toString()} JOD` : "—"}
                      </td>
                      <td className="py-3">
                        <span
                          className={`px-2 py-0.5 font-label text-[8px] tracking-widest font-black uppercase ${
                            inq.status === "new"
                              ? "bg-[#c8ff00] text-[#0A0A0A]"
                              : "bg-[#FAFAFA] border border-[#CCCCCC] text-[#555555]"
                          }`}
                        >
                          {inq.status}
                        </span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Low Stock Alerts */}
        <div className="bg-white border border-[#E5E5E5] p-6 space-y-4">
          <div className="flex justify-between items-center">
            <h2 className="font-display text-lg font-bold uppercase tracking-tight text-[#0A0A0A]">
              LOW STOCK ALERTS
            </h2>
            <Link
              href="/inventory"
              className="font-label text-[9px] uppercase tracking-wider text-[#888888] hover:text-black font-bold flex items-center gap-0.5"
            >
              INVENTORY LIST
              <span className="material-symbols-outlined text-[12px]">chevron_right</span>
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-[#E5E5E5] text-[#888888] font-label text-[9px] uppercase tracking-wider">
                  <th className="pb-3 font-bold">SNEAKER MODEL</th>
                  <th className="pb-3 font-bold">BRAND</th>
                  <th className="pb-3 font-bold">SIZE</th>
                  <th className="pb-3 font-bold">STOCK</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F5F5F5] font-body text-[#0A0A0A]">
                {lowStockVariants.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="py-6 text-center text-[#888888]">
                      All sizes have healthy inventory levels.
                    </td>
                  </tr>
                ) : (
                  lowStockVariants.map((item) => (
                    <tr key={item.id} className="hover:bg-[#FAFAFA] transition-colors">
                      <td className="py-3 font-semibold">{item.productName}</td>
                      <td className="py-3 font-label text-[10px] tracking-wider text-[#666666]">
                        {item.brandName}
                      </td>
                      <td className="py-3 font-mono font-bold">{item.sizeEu}</td>
                      <td className="py-3">
                        <span
                          className={`font-mono font-bold px-2 py-0.5 ${
                            item.stock === 0
                              ? "bg-red-100 text-red-700"
                              : "bg-orange-100 text-orange-700"
                          }`}
                        >
                          {item.stock} LEFT
                        </span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
