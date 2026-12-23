"use client";

import React from "react";
import { Card, CardContent, Chip } from "@heroui/react";
import {
  Clock,
  BadgeCheck,
  ChefHat,
  LoaderCircle,
  CheckCheck,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Playfair_Display } from "next/font/google";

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

const formatBDT = (value) =>
  `৳${Number(value || 0).toLocaleString("en-US")}`;

const BookingProgressCard = ({ status, totalPrice, payment, bookingId }) => {
  const statusLabel = String(status ?? "Pending").toLowerCase();
  const activeIndex = Math.max(
    STEPS.findIndex((step) => step.label.toLowerCase() === statusLabel),
    0
  );

  const isPaid = /paid|success|complete/i.test(String(payment ?? ""));

  return (
    <Card className="h-fit gap-0 rounded-2xl border border-black/10 bg-white p-0 shadow-sm">
      <CardContent className="p-6 sm:p-7">
        <h2 className={`text-2xl font-semibold text-[#141B18] ${playfair.className}`}>
          Booking progress
        </h2>

        {/* ---- Steps (managed by manager — logic to be added later) ---- */}
        <ul className="mt-5 flex flex-col gap-3.5">
          {STEPS.map((step, index) => {
            const Icon = step.icon;
            const isActive = index === activeIndex;
            const isDone = index < activeIndex;

            return (
              <li key={step.label} className="flex items-center gap-3">
                <span
                  className={cn(
                    "flex size-6 shrink-0 items-center justify-center rounded-full",
                    isActive || isDone
                      ? "bg-[#14432F] text-white"
                      : "bg-black/5 text-black/30"
                  )}
                >
                  <Icon className="size-3.5" />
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
            {formatBDT(totalPrice)}
          </span>
        </div>

        <div className="mt-3">
          <Chip
            color={isPaid ? "success" : "warning"}
            // variant="soft"
            size="sm"
            className="bg-pink-200 font-bold"
          >
            {isPaid ? "Paid" : "Unpaid"}
          </Chip>
        </div>

        {/* ---- Cancel request (functionality to be added later) ---- */}
        <button
          type="button"
          // TODO: wire this to the cancel-request API once the manager flow is ready
          onClick={() => console.log("cancel request for", bookingId)}
          className="mt-5 w-full rounded-xl border border-black/15 bg-white px-4 py-2.5 text-sm font-semibold text-[#141B18] transition-colors hover:bg-black/[0.03]"
        >
          Cancel request
        </button>

        <p className="mt-3 text-center text-xs text-slate-500">
          Payment is only available when the event is completed.
        </p>
      </CardContent>
    </Card>
  );
};

export default BookingProgressCard;
