"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { Search, ChevronDown, X } from "lucide-react";

const BOOKINGSTATUS_OPTIONS = [
  "All statuses",
  "Pending",
  "Confirmed",
  "Preparation",
  "In Progress",
  "Completed",
];

const PAYMENT_OPTIONS = ["All payments", "Paid", "Unpaid"];

const BOOKINGSTATUS_STYLES = {
  Pending: "bg-amber-100 text-amber-700",
  Confirmed: "bg-sky-100 text-sky-700",
  Preparation: "bg-blue-100 text-blue-700",
  "In Progress": "bg-indigo-100 text-indigo-700",
  Completed: "bg-emerald-100 text-emerald-700",
  Cancelled: "bg-red-100 text-red-700",
};

const PAYMENT_STYLES = {
  Paid: "bg-emerald-100 text-emerald-700",
  Unpaid: "bg-amber-100 text-amber-700",
};

const formatUSD = (value) =>
  `$${Number(value || 0).toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;

const formatDate = (value) => {
  if (!value) return "—";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return String(value);
  return date.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

const bookingRef = (id) => `CP-${String(id ?? "").slice(-4).toUpperCase()}`;

const inputClass =
  "w-full rounded-lg border border-black/15 bg-white px-3.5 py-2.5 text-sm text-[#141B18] placeholder:text-slate-400 focus:border-[#14432F] focus:outline-none";

const selectClass = `${inputClass} appearance-none pr-10`;

const FilterLabel = ({ children }) => (
  <span className="mb-1.5 block text-sm font-semibold text-[#141B18]">
    {children}
  </span>
);

const BookingRequestsBoard = ({ bookings }) => {
  const [search, setSearch] = useState("");
  const [bookingStatus, setBookingStatus] = useState("All statuses");
  const [paymentStatus, setPaymentStatus] = useState("All payments");
  const [eventDate, setEventDate] = useState("");

  const hasFilters =
    search.trim() !== "" ||
    bookingStatus !== "All statuses" ||
    paymentStatus !== "All payments" ||
    eventDate !== "";

  const clearFilters = () => {
    setSearch("");
    setBookingStatus("All statuses");
    setPaymentStatus("All payments");
    setEventDate("");
  };

  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase();

    return (bookings ?? []).filter((booking) => {
      // ---- search: package, customer, or id ----
      if (query) {
        const haystack = [
          booking?.packageName,
          booking?.customerName,
          booking?._id,
          bookingRef(booking?._id),
        ]
          .filter(Boolean)
          .join(" ")
          .toLowerCase();

        if (!haystack.includes(query)) return false;
      }

      // ---- booking status ----
      if (
        bookingStatus !== "All statuses" &&
        booking?.bookingStatus !== bookingStatus
      ) {
        return false;
      }

      // ---- payment status ----
      if (paymentStatus !== "All payments") {
        const isPaid = /paid|success|complete/i.test(
          String(booking?.paymentStatus ?? "")
        );
        const bookingIsPaid = isPaid ? "Paid" : "Unpaid";
        if (bookingIsPaid !== paymentStatus) return false;
      }

      // ---- event date ----
      if (eventDate) {
        const raw = String(booking?.eventDate ?? "");
        const normalized = /^\d{4}-\d{2}-\d{2}/.test(raw)
          ? raw.slice(0, 10)
          : (() => {
              const parsed = new Date(raw);
              return Number.isNaN(parsed.getTime())
                ? ""
                : parsed.toISOString().slice(0, 10);
            })();
        if (normalized !== eventDate) return false;
      }

      return true;
    });
  }, [bookings, search, bookingStatus, paymentStatus, eventDate]);

  return (
    <div className="mt-8">
      {/* ---------- Filters ---------- */}
      <div className="rounded-2xl border border-black/10 bg-white p-5 shadow-sm sm:p-6">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {/* Search */}
          <div>
            <FilterLabel>Search bookings</FilterLabel>
            <div className="relative">
              <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Package, customer, or ID"
                className={`${inputClass} pl-9`}
              />
            </div>
          </div>

          {/* Booking status */}
          <div>
            <FilterLabel>Booking status</FilterLabel>
            <div className="relative">
              <select
                value={bookingStatus}
                onChange={(e) => setBookingStatus(e.target.value)}
                className={selectClass}
              >
                {BOOKINGSTATUS_OPTIONS.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
              <ChevronDown className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-slate-500" />
            </div>
          </div>

          {/* Payment status */}
          <div>
            <FilterLabel>Payment status</FilterLabel>
            <div className="relative">
              <select
                value={paymentStatus}
                onChange={(e) => setPaymentStatus(e.target.value)}
                className={selectClass}
              >
                {PAYMENT_OPTIONS.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
              <ChevronDown className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-slate-500" />
            </div>
          </div>

          {/* Event date */}
          <div>
            <FilterLabel>Event date</FilterLabel>
            <input
              type="date"
              value={eventDate}
              onChange={(e) => setEventDate(e.target.value)}
              className={inputClass}
            />
          </div>

          {/* Clear filters */}
          <div className="md:col-span-2 md:flex md:items-end">
            <button
              type="button"
              onClick={clearFilters}
              disabled={!hasFilters}
              className="flex w-full items-center justify-center gap-2 rounded-lg border border-black/15 bg-white px-4 py-2.5 text-sm font-semibold text-[#141B18] transition-colors hover:bg-black/[0.03] disabled:cursor-not-allowed disabled:opacity-50"
            >
              <X className="size-4" />
              Clear filters
            </button>
          </div>
        </div>
      </div>

      {/* ---------- Results table ---------- */}
      <div className="mt-6 overflow-hidden rounded-2xl border border-black/10 bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[860px] border-collapse text-left">
            <thead>
              <tr className="bg-[#F4F1EA] text-sm text-[#141B18]">
                <th className="px-5 py-3.5 font-semibold">Booking</th>
                <th className="px-5 py-3.5 font-semibold">Customer</th>
                <th className="px-5 py-3.5 font-semibold">Event date</th>
                <th className="px-5 py-3.5 font-semibold">Guests</th>
                <th className="px-5 py-3.5 font-semibold">Total</th>
                <th className="px-5 py-3.5 font-semibold">Booking status</th>
                <th className="px-5 py-3.5 font-semibold">Payment</th>
                <th className="px-5 py-3.5 font-semibold">Action</th>
              </tr>
            </thead>

            <tbody>
              {filtered.length === 0 && (
                <tr>
                  <td
                    colSpan={8}
                    className="px-5 py-12 text-center text-sm text-slate-500"
                  >
                    No bookings match your filters.
                  </td>
                </tr>
              )}

              {filtered.map((booking) => {
                const statusLabel = booking?.bookingStatus ?? "Pending";
                const isPaid = /paid|success|complete/i.test(
                  String(booking?.paymentStatus ?? "")
                );
                const paymentLabel = isPaid ? "Paid" : "Unpaid";

                return (
                  <tr
                    key={booking?._id}
                    className="border-t border-black/[0.07] text-sm text-[#141B18] hover:bg-black/[0.015]"
                  >
                    {/* Booking */}
                    <td className="px-5 py-4">
                      <p className="font-semibold">{booking?.packageName}</p>
                      <p className="mt-0.5 text-xs text-slate-500">
                        {bookingRef(booking?._id)}
                      </p>
                    </td>

                    {/* Customer */}
                    <td className="px-5 py-4">
                      {booking?.customerName || "—"}
                    </td>

                    {/* Event date + location */}
                    <td className="px-5 py-4">
                      <p>{formatDate(booking?.eventDate)}</p>
                      <p className="mt-0.5 text-xs text-slate-500">
                        {booking?.customerLocation || "—"}
                      </p>
                    </td>

                    {/* Guests */}
                    <td className="px-5 py-4">{booking?.quantity ?? "—"}</td>

                    {/* Total */}
                    <td className="px-5 py-4 font-semibold">
                      {formatUSD(booking?.totalPrice)}
                    </td>

                    {/* Booking status */}
                    <td className="px-5 py-4">
                      <span
                        className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${
                          BOOKINGSTATUS_STYLES[statusLabel] ??
                          "bg-slate-100 text-slate-600"
                        }`}
                      >
                        {statusLabel}
                      </span>
                    </td>

                    {/* Payment */}
                    <td className="px-5 py-4">
                      <span
                        className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${
                          PAYMENT_STYLES[paymentLabel] ??
                          "bg-slate-100 text-slate-600"
                        }`}
                      >
                        {paymentLabel}
                      </span>
                    </td>

                    {/* Action */}
                    <td className="px-5 py-4">
                      <Link
                        href={`/dashboard/manager/bookings/${booking?._id}`}
                        className="inline-flex items-center rounded-lg border border-black/15 bg-white px-4 py-1.5 text-sm font-medium text-[#141B18] transition-colors hover:bg-black/[0.03]"
                      >
                        View
                      </Link>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default BookingRequestsBoard;





// "use client";

// import React, { useMemo, useState } from "react";
// import Link from "next/link";
// import { Search, ChevronDown, CalendarDays, X } from "lucide-react";

// const BOOKINGSTATUS_OPTIONS = [
//   "All statuses",
//   "Pending",
//   "Confirmed",
//   "Preparation",
//   "In Progress",
//   "Completed",
// ];

// const PAYMENT_OPTIONS = ["All payments", "Paid", "Unpaid"];

// const BOOKINGSTATUS_STYLES = {
//   Pending: "bg-amber-100 text-amber-700",
//   Confirmed: "bg-sky-100 text-sky-700",
//   Preparation: "bg-blue-100 text-blue-700",
//   "In Progress": "bg-indigo-100 text-indigo-700",
//   Completed: "bg-emerald-100 text-emerald-700",
//   Cancelled: "bg-red-100 text-red-700",
// };

// const PAYMENT_STYLES = {
//   Paid: "bg-emerald-100 text-emerald-700",
//   Unpaid: "bg-amber-100 text-amber-700",
// };

// const formatBDT = (value) => `৳${Number(value || 0).toLocaleString("en-US")}`;

// const formatDate = (value) => {
//   if (!value) return "—";
//   const date = new Date(value);
//   if (Number.isNaN(date.getTime())) return String(value);
//   return date.toLocaleDateString("en-GB", {
//     day: "2-digit",
//     month: "short",
//     year: "numeric",
//   });
// };

// const bookingRef = (id) => `CP-${String(id ?? "").slice(-4).toUpperCase()}`;

// const inputClass =
//   "w-full rounded-lg border border-black/15 bg-white px-3.5 py-2.5 text-sm text-[#141B18] placeholder:text-slate-400 focus:border-[#14432F] focus:outline-none";

// const selectClass = `${inputClass} appearance-none pr-10`;

// const FilterLabel = ({ children }) => (
//   <span className="mb-1.5 block text-sm font-semibold text-[#141B18]">
//     {children}
//   </span>
// );

// const BookingRequestsBoard = ({ bookings }) => {
//   const [search, setSearch] = useState("");
//   const [status, setStatus] = useState("All statuses");
//   const [payment, setPayment] = useState("All payments");
//   const [eventDate, setEventDate] = useState("");

//   const hasFilters =
//     search.trim() !== "" ||
//     bookingStatus !== "All statuses" ||
//     paymentStatus !== "All payments" ||
//     eventDate !== "";

//   const clearFilters = () => {
//     setSearch("");
//     setStatus("All statuses");
//     setPayment("All payments");
//     setEventDate("");
//   };

//   const filtered = useMemo(() => {
//     const query = search.trim().toLowerCase();

//     return (bookings ?? []).filter((booking) => {
//       // ---- search: package, customer, or id ----
//       if (query) {
//         const haystack = [
//           booking?.packageName,
//           booking?.customerName,
//           booking?._id,
//           bookingRef(booking?._id),
//         ]
//           .filter(Boolean)
//           .join(" ")
//           .toLowerCase();

//         if (!haystack.includes(query)) return false;
//       }

//       // ---- booking status ----
//       if (bookingStatus !== "All statuses" && booking?.bookingStatus !== bookingStatus) {
//         return false;
//       }

//       // ---- payment status ----
//       if (paymentStatus !== "All payments") {
//         const isPaid = /paid|success|complete/i.test(String(booking?.paymentStatus ?? ""));
//         const bookingIsPaid = isPaid ? "Paid" : "Unpaid";
//         if (bookingIsPaid !== payment) return false;
//       }

//       // ---- event date ----
//       if (eventDate) {
//         const raw = String(booking?.eventDate ?? "");
//         const normalized = /^\d{4}-\d{2}-\d{2}/.test(raw)
//           ? raw.slice(0, 10)
//           : (() => {
//               const parsed = new Date(raw);
//               return Number.isNaN(parsed.getTime())
//                 ? ""
//                 : parsed.toISOString().slice(0, 10);
//             })();
//         if (normalized !== eventDate) return false;
//       }

//       return true;
//     });
//   }, [bookings, search, bookingStatus, paymentStatus, eventDate]);

//   return (
//     <div className="mt-8">
//       {/* ---------- Filters ---------- */}
//       <div className="rounded-2xl border border-black/10 bg-white p-5 shadow-sm sm:p-6">
//         <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
//           {/* Search */}
//           <div>
//             <FilterLabel>Search bookings</FilterLabel>
//             <div className="relative">
//               <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-slate-400" />
//               <input
//                 type="text"
//                 value={search}
//                 onChange={(e) => setSearch(e.target.value)}
//                 placeholder="Package, customer, or ID"
//                 className={`${inputClass} pl-9`}
//               />
//             </div>
//           </div>

//           {/* Booking status */}
//           <div>
//             <FilterLabel>Booking status</FilterLabel>
//             <div className="relative">
//               <select
//                 value={bookingStatus}
//                 onChange={(e) => setStatus(e.target.value)}
//                 className={selectClass}
//               >
//                 {STATUS_OPTIONS.map((option) => (
//                   <option key={option} value={option}>
//                     {option}
//                   </option>
//                 ))}
//               </select>
//               <ChevronDown className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-slate-500" />
//             </div>
//           </div>

//           {/* Payment status */}
//           <div>
//             <FilterLabel>Payment status</FilterLabel>
//             <div className="relative">
//               <select
//                 value={paymentStatus}
//                 onChange={(e) => setPayment(e.target.value)}
//                 className={selectClass}
//               >
//                 {PAYMENT_OPTIONS.map((option) => (
//                   <option key={option} value={option}>
//                     {option}
//                   </option>
//                 ))}
//               </select>
//               <ChevronDown className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-slate-500" />
//             </div>
//           </div>

//           {/* Event date */}
//           <div>
//             <FilterLabel>Event date</FilterLabel>
//             <input
//               type="date"
//               value={eventDate}
//               onChange={(e) => setEventDate(e.target.value)}
//               className={inputClass}
//             />
//           </div>

//           {/* Clear filters */}
//           <div className="md:col-span-2 md:flex md:items-end">
//             <button
//               type="button"
//               onClick={clearFilters}
//               disabled={!hasFilters}
//               className="flex w-full items-center justify-center gap-2 rounded-lg border border-black/15 bg-white px-4 py-2.5 text-sm font-semibold text-[#141B18] transition-colors hover:bg-black/[0.03] disabled:cursor-not-allowed disabled:opacity-50"
//             >
//               <X className="size-4" />
//               Clear filters
//             </button>
//           </div>
//         </div>
//       </div>

//       {/* ---------- Results table ---------- */}
//       <div className="mt-6 overflow-hidden rounded-2xl border border-black/10 bg-white shadow-sm">
//         <div className="overflow-x-auto">
//           <table className="w-full min-w-[860px] border-collapse text-left">
//             <thead>
//               <tr className="bg-[#F4F1EA] text-sm text-[#141B18]">
//                 <th className="px-5 py-3.5 font-semibold">Booking</th>
//                 <th className="px-5 py-3.5 font-semibold">Customer</th>
//                 <th className="px-5 py-3.5 font-semibold">Event date</th>
//                 <th className="px-5 py-3.5 font-semibold">Guests</th>
//                 <th className="px-5 py-3.5 font-semibold">Total</th>
//                 <th className="px-5 py-3.5 font-semibold">Booking status</th>
//                 <th className="px-5 py-3.5 font-semibold">Payment</th>
//                 <th className="px-5 py-3.5 font-semibold">Action</th>
//               </tr>
//             </thead>

//             <tbody>
//               {filtered.length === 0 && (
//                 <tr>
//                   <td colSpan={8} className="px-5 py-12 text-center text-sm text-slate-500">
//                     No bookings match your filters.
//                   </td>
//                 </tr>
//               )}

//               {filtered.map((booking) => {
//                 const statusLabel = booking?.bookingstatus ?? "Pending";
//                 const isPaid = /paid|success|complete/i.test(
//                   String(booking?.paymentStatus ?? "")
//                 );
//                 const paymentLabel = isPaid ? "Paid" : "Unpaid";

//                 return (
//                   <tr
//                     key={booking?._id}
//                     className="border-t border-black/[0.07] text-sm text-[#141B18] hover:bg-black/[0.015]"
//                   >
//                     {/* Booking */}
//                     <td className="px-5 py-4">
//                       <p className="font-semibold">{booking?.packageName}</p>
//                       <p className="mt-0.5 text-xs text-slate-500">
//                         {bookingRef(booking?._id)}
//                       </p>
//                     </td>

//                     {/* Customer */}
//                     <td className="px-5 py-4">{booking?.customerName || "—"}</td>

//                     {/* Event date + location */}
//                     <td className="px-5 py-4">
//                       <p>{formatDate(booking?.eventDate)}</p>
//                       <p className="mt-0.5 text-xs text-slate-500">
//                         {booking?.customerLocation || "—"}
//                       </p>
//                     </td>

//                     {/* Guests */}
//                     <td className="px-5 py-4">{booking?.quantity ?? "—"}</td>

//                     {/* Total */}
//                     <td className="px-5 py-4 font-semibold">
//                       {formatBDT(booking?.totalPrice)}
//                     </td>

//                     {/* Booking status */}
//                     <td className="px-5 py-4">
//                       <span
//                         className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${
//                           STATUS_STYLES[statusLabel] ?? "bg-slate-100 text-slate-600"
//                         }`}
//                       >
//                         {statusLabel}
//                       </span>
//                     </td>

//                     {/* Payment */}
//                     <td className="px-5 py-4">
//                       <span
//                         className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${
//                           PAYMENT_STYLES[paymentLabel] ?? "bg-slate-100 text-slate-600"
//                         }`}
//                       >
//                         {paymentLabel}
//                       </span>
//                     </td>

//                     {/* Action */}
//                     <td className="px-5 py-4">
//                       <Link
//                         href={`/dashboard/manager/bookings/${booking?._id}`}
//                         className="inline-flex items-center rounded-lg border border-black/15 bg-white px-4 py-1.5 text-sm font-medium text-[#141B18] transition-colors hover:bg-black/[0.03]"
//                       >
//                         View
//                       </Link>
//                     </td>
//                   </tr>
//                 );
//               })}
//             </tbody>
//           </table>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default BookingRequestsBoard;
