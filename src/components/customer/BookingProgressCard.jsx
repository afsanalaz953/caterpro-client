"use client";

import React, { useState } from "react";
import { Card, CardContent, Chip } from "@heroui/react";
import {
  Clock,
  BadgeCheck,
  ChefHat,
  LoaderCircle,
  CheckCheck,
  CreditCard,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Playfair_Display } from "next/font/google";
import { useRouter } from "next/navigation";

const playfair = Playfair_Display({
  subsets: ["latin"],
  display: "swap",
});

const STEPS = [
  { label: "Pending", icon: Clock },
  { label: "Confirmed", icon: BadgeCheck },
  { label: "Preparation", icon: ChefHat },
  { label: "In Progress", icon: LoaderCircle },
  { label: "Completed", icon: CheckCheck },
];

// Stripe amount cents-এ আসে → তাই /100 করা হয়েছে
// (যদি তোমার API থেকে already dollar amount আসে, তাহলে /100 বাদ দাও)
const formatUSD = (value) =>
  `$${Number(value || 0).toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;

const BookingProgressCard = ({
  bookingStatus = "Pending",
  totalPrice = 38250,
  paymentStatus = "Unpaid",
  bookingId,
  managerId,
  cancelLabel = "Cancel request",
  onStatusChange,
  onCreateEvent,
}) => {
  const router = useRouter();

  const [currentStatus, setCurrentStatus] = useState(bookingStatus);

  // ✅ BUG FIX: paymentStatus (আগে payment ছিল → ReferenceError)
  // ✅ BUG FIX: /^unpaid/i guard — "Unpaid"-এ "paid" substring match এড়াতে
  const [isPaid, setIsPaid] = useState(() => {
    const s = String(paymentStatus ?? "").trim();
    if (/^unpaid$/i.test(s)) return false;
    return /^(paid|success|completed?)$/i.test(s);
  });

  const [isLoading, setIsLoading] = useState(false);

  const statusLabel = String(currentStatus ?? "Pending").toLowerCase();
  const activeIndex = Math.max(
    STEPS.findIndex((step) => step.label.toLowerCase() === statusLabel),
    0
  );

  const getNextAction = () => {
    switch (statusLabel) {
      case "pending":
        return {
          label: "Accept Request",
          nextStatus: "Confirmed",
          description: "Catering Manager has accepted the booking request.",
        };
      case "confirmed":
        return {
          label: "Mark as Preparation",
          nextStatus: "Preparation",
          description: "Catering Manager has started preparing for the event.",
        };
      case "preparation":
        return {
          label: "Mark as In Progress",
          nextStatus: "In Progress",
          description: "Catering service is currently being provided.",
        };
      case "in progress":
        return {
          label: "Mark as Completed",
          nextStatus: "Completed",
          description: "Catering service has been successfully delivered.",
        };
      default:
        return null;
    }
  };

  const nextAction = getNextAction();

  const handleAdvanceStatus = async () => {
    if (!nextAction) return;

    try {
      setIsLoading(true);

      const res = await fetch(
        `${process.env.NEXT_PUBLIC_SERVER_URL}/api/manager/bookings/${bookingId}/bookingStatus`,
        {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            bookingStatus: nextAction.nextStatus,
            managerId,
          }),
        }
      );

      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err?.error || `Status update failed (${res.status})`);
      }

      if (nextAction.nextStatus === "Confirmed") {
        if (typeof onCreateEvent === "function") {
          await onCreateEvent({ bookingId, bookingStatus: "Confirmed" });
        } else {
          console.log("Event created for booking:", bookingId);
          // router.push(`/manager/events/create?bookingId=${bookingId}`);
        }
      }

      setCurrentStatus(nextAction.nextStatus);
      if (typeof onStatusChange === "function") {
        onStatusChange(nextAction.nextStatus);
      }
    } catch (error) {
      console.error("Failed to update booking status:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handlePayment = async () => {
    if (statusLabel !== "completed" || isPaid) return;

    try {
      setIsLoading(true);
      // await fetch(`/api/bookings/${bookingId}/pay`, { method: "POST" });
      setIsPaid(true);
    } catch (error) {
      console.error("Payment failed:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCancelRequest = async () => {
    if (statusLabel === "completed") return;

    try {
      setIsLoading(true);
      // await fetch(`/api/bookings/${bookingId}/cancel`, { method: "POST" });
      console.log("Cancel request for", bookingId);
    } catch (error) {
      console.error("Cancel request failed:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const canCancel = statusLabel === "pending" || statusLabel === "confirmed";

  return (
    <Card className="h-fit gap-0 rounded-2xl border border-black/10 bg-white p-0 shadow-sm">
      <CardContent className="p-6 sm:p-7">
        <h2
          className={`text-2xl font-semibold text-[#141B18] ${playfair.className}`}
        >
          Booking progress
        </h2>

        {/* ---- Steps ---- */}
        <ul className="mt-5 flex flex-col gap-3.5">
          {STEPS.map((step, index) => {
            const Icon = step.icon;
            const isActive = index === activeIndex;
            const isDone = index < activeIndex;

            return (
              <li key={step.label} className="flex items-center gap-3">
                <span
                  className={cn(
                    "flex size-6 shrink-0 items-center justify-center rounded-full transition-colors",
                    isActive || isDone
                      ? "bg-[#14432F] text-white"
                      : "bg-black/5 text-black/30"
                  )}
                >
                  <Icon
                    className={cn(
                      "size-3.5",
                      isActive && step.label === "In Progress" && "animate-spin"
                    )}
                  />
                </span>
                <span
                  className={cn(
                    "text-sm",
                    isActive
                      ? "font-semibold text-[#141B18]"
                      : isDone
                        ? "text-[#141B18]"
                        : "text-slate-400"
                  )}
                >
                  {step.label}
                </span>
              </li>
            );
          })}
        </ul>

        {/* ---- Amount ---- */}
        <div className="mt-6 h-px w-full bg-black/10" />
        <div className="mt-4 flex items-center justify-between gap-3">
          <span className="text-sm font-medium text-slate-600">
            Total booking amount
          </span>
          <span className="text-base font-bold text-[#141B18]">
            {formatUSD(totalPrice)}
          </span>
        </div>

        <div className="mt-3">
          <Chip
            color={isPaid ? "success" : "warning"}
            size="sm"
            className={cn(
              "font-bold",
              isPaid
                ? "bg-emerald-100 text-emerald-800"
                : "bg-amber-100 text-amber-800"
            )}
          >
            {isPaid ? "Paid" : "Unpaid"}
          </Chip>
        </div>

        {/* ---- Primary Action / Payment Button ---- */}
        <div className="mt-6">
          {statusLabel === "completed" ? (
            <button
              type="button"
              disabled={isPaid || isLoading}
              onClick={handlePayment}
              className={cn(
                "flex w-full items-center justify-center gap-2 rounded-xl p-4 text-sm font-bold text-white transition-all",
                isPaid
                  ? "cursor-not-allowed bg-emerald-700/60"
                  : "bg-[#14432F] hover:bg-[#0f3324] active:scale-[0.99]"
              )}
            >
              <CreditCard className="size-4" />
              {isPaid
                ? "Payment Completed"
                : isLoading
                  ? "Processing Payment..."
                  : "Proceed to Payment"}
            </button>
          ) : (
            <button
              type="button"
              disabled={isLoading}
              onClick={handleAdvanceStatus}
              className="w-full rounded-xl bg-[#14432F] p-4 text-sm font-bold text-white transition-all hover:bg-[#0f3324] active:scale-[0.99] disabled:opacity-60"
            >
              {isLoading ? "Updating..." : nextAction?.label}
            </button>
          )}
        </div>

        {canCancel && (
          <button
            type="button"
            disabled={isLoading}
            onClick={handleCancelRequest}
            className="mt-3 w-full rounded-xl border border-black/15 bg-white px-4 py-2.5 text-sm font-semibold text-[#141B18] transition-colors hover:bg-black/[0.03] disabled:opacity-60"
          >
            {cancelLabel}
          </button>
        )}

        <p className="mt-3 text-center text-xs text-slate-500">
          {statusLabel === "completed"
            ? "Catering service delivered. You can now complete the payment."
            : "Payment is only available when the event is completed."}
        </p>
      </CardContent>
    </Card>
  );
};

export default BookingProgressCard;





// "use client";

// import React, { useState } from "react";
// import { Card, CardContent, Chip } from "@heroui/react";
// import {
//   Clock,
//   BadgeCheck,
//   ChefHat,
//   LoaderCircle,
//   CheckCheck,
//   CreditCard,
// } from "lucide-react";
// import { cn } from "@/lib/utils";
// import { Playfair_Display } from "next/font/google";
// import { useRouter } from "next/navigation"; // Event page এ navigate করার জন্য

// const playfair = Playfair_Display({
//   subsets: ["latin"],
//   display: "swap",
// });

// const STEPS = [
//   { label: "Pending", icon: Clock },
//   { label: "Confirmed", icon: BadgeCheck },
//   { label: "Preparation", icon: ChefHat },
//   { label: "In Progress", icon: LoaderCircle },
//   { label: "Completed", icon: CheckCheck },
// ];

// const formatBDT = (value) =>
//   `$${Number(value || 0).toLocaleString("en-US")}`;

// const BookingProgressCard = ({
//   bookingStatus = "Pending",
//   totalPrice = 38250,
//   paymentStatus = "Unpaid",
//   bookingId,
//   cancelLabel = "Cancel request",
//   onStatusChange,
//   onCreateEvent,
// }) => {
//   const router = useRouter();

//   // Local state for dynamic status & payment tracking
//   const [currentStatus, setCurrentStatus] = useState(bookingStatus);
//   const [isPaid, setIsPaid] = useState(() =>
//     /paid|success|complete/i.test(String(payment ?? ""))
//   );
//   const [isLoading, setIsLoading] = useState(false);

//   const statusLabel = String(currentStatus ?? "Pending").toLowerCase();
//   const activeIndex = Math.max(
//     STEPS.findIndex((step) => step.label.toLowerCase() === statusLabel),
//     0
//   );

//   // Status অনুযায়ী পরবর্তী ধাপ ও বাটনের লেবেল নির্ধারণ
//   const getNextAction = () => {
//     switch (statusLabel) {
//       case "pending":
//         return {
//           label: "Accept Request",
//           nextStatus: "Confirmed",
//           description: "Catering Manager has accepted the booking request.",
//         };
//       case "confirmed":
//         return {
//           label: "Mark as Preparation",
//           nextStatus: "Preparation",
//           description: "Catering Manager has started preparing for the event.",
//         };
//       case "preparation":
//         return {
//           label: "Mark as In Progress",
//           nextStatus: "In Progress",
//           description: "Catering service is currently being provided.",
//         };
//       case "in progress":
//         return {
//           label: "Mark as Completed",
//           nextStatus: "Completed",
//           description: "Catering service has been successfully delivered.",
//         };
//       default:
//         return null;
//     }
//   };

//   const nextAction = getNextAction();

//   // স্টেটাস আপডেট করার মেইন হ্যান্ডলার
//   const handleAdvanceStatus = async () => {
//     if (!nextAction) return;

//     try {
//       setIsLoading(true);

//       // TODO: এখানে আপনার ব্যাকএন্ড API কল বসবে, যেমন:
//       await fetch(`/api/manager/bookings/${bookingId}/status`, {
//         method: "PATCH",
//          headers: { "Content-Type": "application/json" }, 
//         body: JSON.stringify({ status: nextAction.nextStatus }),
//       });

//       // Pending -> Confirmed হলে নতুন Event তৈরি / Event পেজে রিডাইরেক্ট
//       if (nextAction.nextStatus === "Confirmed") {
//         if (typeof onCreateEvent === "function") {
//           await onCreateEvent({ bookingId, status: "Confirmed" });
//         } else {
//           // আপনার Event creation page এর রুট এখানে দিবেন
//           console.log("Event created for booking:", bookingId);
//           // router.push(`/manager/events/create?bookingId=${bookingId}`);
//         }
//       }

//       setCurrentStatus(nextAction.nextStatus);
//       if (typeof onStatusChange === "function") {
//         onStatusChange(nextAction.nextStatus);
//       }
//     } catch (error) {
//       console.error("Failed to update booking status:", error);
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   // Completed অবস্থায় Payment হ্যান্ডলার
//   const handlePayment = async () => {
//     if (statusLabel !== "completed" || isPaid) return;

//     try {
//       setIsLoading(true);

//       // TODO: Payment API integration এখানে হবে
//       // await fetch(`/api/bookings/${bookingId}/pay`, { method: "POST" });

//       setIsPaid(true);
//     } catch (error) {
//       console.error("Payment failed:", error);
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   // Cancel Request হ্যান্ডলার
//   const handleCancelRequest = async () => {
//     if (statusLabel === "completed") return;

//     try {
//       setIsLoading(true);
//       // TODO: Cancel API কল এখানে হবে
//       // await fetch(`/api/bookings/${bookingId}/cancel`, { method: "POST" });

//       console.log("Cancel request for", bookingId);
//     } catch (error) {
//       console.error("Cancel request failed:", error);
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   const canCancel = statusLabel === "pending" || statusLabel === "confirmed";

//   return (
//     <Card className="h-fit gap-0 rounded-2xl border border-black/10 bg-white p-0 shadow-sm">
//       <CardContent className="p-6 sm:p-7">
//         <h2
//           className={`text-2xl font-semibold text-[#141B18] ${playfair.className}`}
//         >
//           Booking progress
//         </h2>

//         {/* ---- Steps ---- */}
//         <ul className="mt-5 flex flex-col gap-3.5">
//           {STEPS.map((step, index) => {
//             const Icon = step.icon;
//             const isActive = index === activeIndex;
//             const isDone = index < activeIndex;

//             return (
//               <li key={step.label} className="flex items-center gap-3">
//                 <span
//                   className={cn(
//                     "flex size-6 shrink-0 items-center justify-center rounded-full transition-colors",
//                     isActive || isDone
//                       ? "bg-[#14432F] text-white"
//                       : "bg-black/5 text-black/30"
//                   )}
//                 >
//                   <Icon
//                     className={cn(
//                       "size-3.5",
//                       isActive && step.label === "In Progress" && "animate-spin"
//                     )}
//                   />
//                 </span>
//                 <span
//                   className={cn(
//                     "text-sm",
//                     isActive
//                       ? "font-semibold text-[#141B18]"
//                       : isDone
//                         ? "text-[#141B18]"
//                         : "text-slate-400"
//                   )}
//                 >
//                   {step.label}
//                 </span>
//               </li>
//             );
//           })}
//         </ul>

//         {/* ---- Amount ---- */}
//         <div className="mt-6 h-px w-full bg-black/10" />
//         <div className="mt-4 flex items-center justify-between gap-3">
//           <span className="text-sm font-medium text-slate-600">
//             Total booking amount
//           </span>
//           <span className="text-base font-bold text-[#141B18]">
//             {formatBDT(totalPrice)}
//           </span>
//         </div>

//         <div className="mt-3">
//           <Chip
//             color={isPaid ? "success" : "warning"}
//             size="sm"
//             className={cn(
//               "font-bold",
//               isPaid
//                 ? "bg-emerald-100 text-emerald-800"
//                 : "bg-amber-100 text-amber-800"
//             )}
//           >
//             {isPaid ? "Paid" : "Unpaid"}
//           </Chip>
//         </div>

//         {/* ---- Primary Workflow Action / Payment Button ---- */}
//         <div className="mt-6">
//           {statusLabel === "completed" ? (
//             <button
//               type="button"
//               disabled={isPaid || isLoading}
//               onClick={handlePayment}
//               className={cn(
//                 "flex w-full items-center justify-center gap-2 rounded-xl p-4 text-sm font-bold text-white transition-all",
//                 isPaid
//                   ? "cursor-not-allowed bg-emerald-700/60"
//                   : "bg-[#14432F] hover:bg-[#0f3324] active:scale-[0.99]"
//               )}
//             >
//               <CreditCard className="size-4" />
//               {isPaid
//                 ? "Payment Completed"
//                 : isLoading
//                   ? "Processing Payment..."
//                   : "Proceed to Payment"}
//             </button>
//           ) : (
//             <button
//               type="button"
//               disabled={isLoading}
//               onClick={handleAdvanceStatus}
//               className="w-full rounded-xl bg-[#14432F] p-4 text-sm font-bold text-white transition-all hover:bg-[#0f3324] active:scale-[0.99] disabled:opacity-60"
//             >
//               {isLoading ? "Updating..." : nextAction?.label}
//             </button>
//           )}
//         </div>

//         {/* ---- Cancel request (only before In Progress/Completed) ---- */}
//         {canCancel && (
//           <button
//             type="button"
//             disabled={isLoading}
//             onClick={handleCancelRequest}
//             className="mt-3 w-full rounded-xl border border-black/15 bg-white px-4 py-2.5 text-sm font-semibold text-[#141B18] transition-colors hover:bg-black/[0.03] disabled:opacity-60"
//           >
//             {cancelLabel}
//           </button>
//         )}

//         <p className="mt-3 text-center text-xs text-slate-500">
//           {statusLabel === "completed"
//             ? "Catering service delivered. You can now complete the payment."
//             : "Payment is only available when the event is completed."}
//         </p>
//       </CardContent>
//     </Card>
//   );
// };

// export default BookingProgressCard;





