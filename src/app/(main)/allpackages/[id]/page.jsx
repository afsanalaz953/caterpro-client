import React from "react";
import Link from "next/link";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  Button,
  Chip,
} from "@heroui/react";
import { ArrowLeft, ArrowRight, Phone, Mail } from "lucide-react";
import { Playfair_Display } from "next/font/google";
import { auth } from '@/lib/auth';
import { headers } from 'next/headers';
import BuyFormCustomer from "@/components/manager/BuyFormCustomer";

const playfair = Playfair_Display({
  subsets: ["latin"],
  display: "swap",
});

const ProductDetailsPage = async ({ params }) => {
  const { id } = await params;

  //  const {token} = await auth.api.getToken({
  //        headers: await headers(),
  //      })
  //       console.log(token, "idToken")
  const res = await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/allpackages/${id}`, {
    cache: "no-store",
    // headers:{
    //       authorization: `Bearer ${token}`
    //    }
  });

  if (!res.ok) {
    throw new Error(`Failed to fetch product: ${res.status}`);
  }
  const singleEquip = await res.json();
  console.log(singleEquip, "single product in idpage");

  const userSession = await auth.api.getSession({
    headers: await headers(),
  });

  const user = userSession?.user;
  const userRole = user?.role;

  const {
    packageName,
    category,
    status,
    packageDescription,
    packageImage,
    pricePerPerson,
    minGuests,
    includedMenu,
    managerName,
    managerEmail,
    managerPhone,
  } = singleEquip;

  const menuItems = Array.isArray(includedMenu) ? includedMenu : [];

  return (
    <div className="min-h-screen bg-slate-100 text-[#1B2320]">
      {/* bg-[#FBF9F4] */}
      <div className="mx-auto w-full max-w-6xl px-4 py-8 lg:py-10">
        {/* ---------- Back button ---------- */}
        <Link
          href="/allpackages"
          className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white px-4 py-2 text-sm font-medium text-[#1B2320] shadow-sm transition-colors hover:bg-black/[0.03]"
        >
          <ArrowLeft className="size-4" />
          Back to packages
        </Link>

        {/* ---------- Hero ---------- */}
        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-[1.1fr_1fr] lg:gap-8">
          {/* Image */}
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-muted lg:aspect-auto lg:min-h-[440px]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={packageImage}
              alt={packageName}
              className="h-full w-full object-cover"
            />
          </div>

          {/* Info card */}
          <Card className="h-fit gap-0 rounded-2xl border border-black/10 bg-white p-0 shadow-sm">
            <CardHeader className="flex-col gap-0 px-6 pt-6 sm:px-7">
              <div className="flex w-full items-center justify-between gap-3">
                <span className="flex items-center gap-3">
                  <span className="h-px w-7 bg-[#A97C50]" />
                  <span className="text-[11px] font-semibold tracking-[0.18em] text-[#A97C50] uppercase">
                    {category}
                  </span>
                </span>
                {status && (
                  <Chip color="success" variant="soft" size="sm">
                    {status}
                  </Chip>
                )}
              </div>

              <CardTitle
                className={`mt-4 text-3xl leading-[1.12] font-semibold text-[#141B18] sm:text-4xl ${playfair.className}`}
              >
                {packageName}
              </CardTitle>

              <CardDescription className="mt-3 text-[15px] leading-relaxed whitespace-pre-line text-slate-600">
                {packageDescription}
              </CardDescription>
            </CardHeader>

            <CardContent className="mt-6 flex-col gap-0 px-6 pb-7 sm:px-7">
              {/* Price */}
              <div className="h-px w-full bg-black/10" />
              <p className="pt-4 text-2xl font-bold text-[#141B18]">
                ${pricePerPerson}
                <span className="ml-1 text-sm font-medium text-slate-500">
                  / person · Minimum {minGuests} guests
                </span>
              </p>

              {/* Manager / contact */}
              <div className="mt-4 h-px w-full bg-black/10" />
              <div className="pt-4">
                <p className="text-[15px] font-semibold text-[#141B18]">
                  {managerName}
                </p>
                <div className="mt-1.5 flex flex-col gap-1 text-sm text-slate-500">
                  {managerEmail && (
                    <span className="flex items-center gap-2">
                      <Mail className="size-3.5 shrink-0" />
                      {managerEmail}
                    </span>
                  )}
                  {managerPhone && (
                    <span className="flex items-center gap-2">
                      <Phone className="size-3.5 shrink-0" />
                      {managerPhone}
                    </span>
                  )}
                </div>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-slate-500">
                No upfront payment. Pay in full after your event is completed.
              </p>

              {/* Book button — functionality to be added later */}
              {/* <Button
                type="button"
                fullWidth
                size="lg"
                className="mt-6 justify-between rounded-xl bg-[#14432F] px-5 text-white hover:bg-[#0F3324]"
              >
                Book This Package
                <ArrowRight className="size-4" />
              </Button> */}
              {/* / */}
              <div>
              {userRole === 'customer' ? (       
  <BuyFormCustomer 
  singleEquip={singleEquip} 
// action={`/dashboard/customer/mybookings/${id}`}
// //  token={token} 
// method="POST"
/>
) : (
              <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-lg text-red-600 text-center">
                ⛔ Only customer can Purchase the Product 
                {userRole === 'owner' && ' You are a owner '}
                {!userRole && ' Please login'}
                            </div>
   )}
 </div>
              {/*  */}
            </CardContent>
          </Card>
        </div>

        {/* ---------- Menu ---------- */}
        <section className="mt-12 lg:mt-16">
          <h2
            className={`text-3xl font-semibold text-[#141B18] ${playfair.className}`}
          >
            What&apos;s on the menu
          </h2>

          {menuItems.length === 0 ? (
            <p className="mt-6 text-sm text-slate-500">
              No menu items added to this package yet.
            </p>
          ) : (
            <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {menuItems.map((item) => (
                <Card
                  key={item.id ?? item.menuName}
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

export default ProductDetailsPage;
