import React from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { Card, CardContent, Chip } from "@heroui/react";
import { ArrowLeft, ImageOff } from "lucide-react";
import { Playfair_Display } from "next/font/google";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import BookingProgressCard from "@/components/customer/BookingProgressCard";
import { INSTRUCTION_OPTIONS } from "@/lib/instructions";

const playfair = Playfair_Display({
  subsets: ["latin"],
  display: "swap",
});

const formatBDT = (value) =>
  `৳${Number(value || 0).toLocaleString("en-US")}`;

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

const CustomerBookingDetailsPage = async ({ params }) => {
  const { id } = await params;

  const session = await auth.api.getSession({
    headers: await headers(),
  });
  if (!session?.user) redirect("/signin");

  const res = await fetch(
    `${process.env.NEXT_PUBLIC_SERVER_URL}/api/customer/mybookings/${id}`,
    { cache: "no-store" }
  );

  if (!res.ok) {
    throw new Error(`Failed to fetch booking: ${res.status}`);
  }
  const booking = await res.json();

  // Package extra info (image + included menu) — optional, booking stays usable without it
  let packageData = null;
  if (booking.packageId) {
    try {
      const pkgRes = await fetch(
        `${process.env.NEXT_PUBLIC_SERVER_URL}/allpackages/${booking.packageId}`,
        { cache: "no-store" }
      );
      if (pkgRes.ok) packageData = await pkgRes.json();
    } catch (err) {
      console.error("Package fetch failed:", err?.message);
    }
  }

  const bookingRef = `CP-${String(booking._id ?? id).slice(-4).toUpperCase()}`;
  const bookingStatus = booking.bookingStatus ?? "Pending";
  const menuItems = Array.isArray(packageData?.includedMenu)
    ? packageData.includedMenu
    : [];

  const instructionLabels = Array.isArray(booking.instructions)
    ? booking.instructions.map(
        (inst) =>
          INSTRUCTION_OPTIONS.find((option) => option.id === inst)?.label ?? inst
      )
    : [];

  const details = [
    { label: "Event date", value: formatDate(booking.eventDate) },
    { label: "Location", value: booking.location || "—" },
    { label: "Guests", value: booking.quantity ?? "—" },
    { label: "Price per person", value: formatBDT(booking.pricePerPerson) },
    { label: "Customer", value: booking.name || "—" },
    { label: "Casting manager", value: booking.managerName || "—" },
    { label: "Event type", value: booking.category || "—" },
  ];

  return (
    <div className="min-h-screen bg-[#F7F4EE] text-[#1B2320]">
      <div className="mx-auto w-full max-w-6xl px-4 py-8 lg:py-10">
        {/* ---------- Page heading ---------- */}
        <span className="flex items-center gap-3">
          <span className="h-px w-7 bg-[#A97C50]" />
          <span className="text-[11px] font-semibold tracking-[0.18em] text-[#A97C50] uppercase">
            Customer Dashboard
          </span>
        </span>

        <h1
          className={`mt-3 text-3xl font-semibold text-[#141B18] sm:text-4xl ${playfair.className}`}
        >
          Booking Details
        </h1>
        <p className="mt-2 text-sm text-slate-500">
          Event information and payment status for {bookingRef}.
        </p>

        <Link
          href="/dashboard/customer/mybookings"
          className="mt-5 inline-flex items-center gap-2 rounded-full border border-black/10 bg-white px-4 py-2 text-sm font-medium text-[#1B2320] shadow-sm transition-colors hover:bg-black/[0.03]"
        >
          <ArrowLeft className="size-4" />
          Back to bookings
        </Link>

        {/* ---------- Main grid ---------- */}
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-[1.55fr_1fr] lg:gap-8">
          {/* ---- Left: image + booking info ---- */}
          <div className="overflow-hidden rounded-2xl border border-black/10 bg-white shadow-sm">
            {/* Image */}
            <div className="relative aspect-[16/9] w-full overflow-hidden bg-muted">
              {packageData?.packageImage ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={packageData.packageImage}
                  alt={booking.packageName}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center gap-2 text-muted-foreground">
                  <ImageOff className="size-8" />
                  <span className="text-xs">No image available</span>
                </div>
              )}
            </div>

            {/* Info */}
            <div className="p-6 sm:p-7">
              <div className="flex flex-wrap items-center gap-3">
                <h2
                  className={`text-2xl font-semibold text-[#141B18] sm:text-3xl ${playfair.className}`}
                >
                  {booking.packageName}
                </h2>
                <Chip
                  color={bookingStatus === "Pending" ? "warning" : "success"}
                  // variant="soft"
                  size="sm"
                  className="bg-pink-200 font-bold"
                >
                  {bookingStatus}
                </Chip>
              </div>

              {packageData?.packageDescription && (
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  {packageData.packageDescription}
                </p>
              )}

              {/* Details grid */}
              <div className="mt-6 grid grid-cols-1 gap-x-8 gap-y-5 sm:grid-cols-2">
                {details.map((item) => (
                  <div key={item.label}>
                    <p className="text-[11px] font-semibold tracking-[0.14em] text-[#A97C50] uppercase">
                      {item.label}
                    </p>
                    <p className="mt-1.5 text-sm font-semibold text-[#141B18]">
                      {item.value}
                    </p>
                  </div>
                ))}
              </div>

              {/* Special instructions */}
              <div className="mt-6">
                <p className="text-[11px] font-semibold tracking-[0.14em] text-[#A97C50] uppercase">
                  Special instructions
                </p>
                <p className="mt-1.5 text-sm font-semibold text-[#141B18]">
                  {instructionLabels.length > 0
                    ? instructionLabels.join(", ")
                    : "No special instructions requested."}
                </p>
              </div>
            </div>
          </div>

          {/* ---- Right: booking progress (managed by manager) ---- */}
          <BookingProgressCard
            bookingStatus={bookingStatus}
            totalPrice={booking.totalPrice}
            paymentStatus={booking.paymentStatus}
            bookingId={booking._id ?? id}
            managerId={booking?.managerId}
          />
        </div>

        {/* ---------- Included menu ---------- */}
        <section className="mt-12 lg:mt-16">
          <h2
            className={`text-3xl font-semibold text-[#141B18] ${playfair.className}`}
          >
            Included menu
          </h2>

          {menuItems.length === 0 ? (
            <p className="mt-6 text-sm text-slate-500">
              No menu items added to this package yet.
            </p>
          ) : (
            <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {menuItems.map((item, index) => (
                <Card
                  key={item.id ?? item.menuName ?? index}
                  className="gap-0 rounded-xl border border-black/10 bg-white p-0 shadow-none transition-shadow hover:shadow-md"
                >
                  <CardContent className="p-5">
                    <span className="text-[11px] font-semibold tracking-[0.16em] text-[#A97C50] uppercase">
                      {item.foodCategory}
                    </span>
                    <h3
                      className={`mt-2 text-xl font-semibold text-[#141B18] ${playfair.className}`}
                    >
                      {item.menuName}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-500">
                      {item.menuDescription}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
};

export default CustomerBookingDetailsPage;
