"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  ArrowRight,
  BadgeCheck,
  Boxes,
  CircleDollarSign,
  ImageOff,
  MapPin,
  Wrench,
} from "lucide-react";
import { cn } from "@/lib/utils"; // ✅ FIXED: ছিল "cn"

// import WishlistButton from "@/components/customer/WishlistButton";



const conditionStyles = {
  excellent: "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400",
  // "like new": "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400",
  good: "bg-sky-500/15 text-sky-600 dark:text-sky-400",
  better: "bg-sky-500/15 text-sky-600 dark:text-sky-400",
  // refurbished: "bg-amber-500/15 text-amber-600 dark:text-amber-400",
};

const statusStyles= {
  Approved: "bg-green-400 text-white",
  Pending: "bg-red-500/90 text-white",
  Rejected: "bg-destructive/90 text-white",
};

const PackageCard = ({ catpackage }) => {
  const [imageFailed, setImageFailed] = useState(false);

  const {
    _id,
    packageName,
    packageImage,
    category,
    packageDescription,
   pricePerPerson,
  minGuests,
  menuItems,
    menuName,
 foodCategory,
    menuDescription,
    status
   
  } = catpackage;
  console.log(catpackage, 'equipment for rental tyupe')

//   const name = equipmentName ?? title ?? "Untitled equipment";
  const imageUrl = packageImage ?? packageImage;
//   const rate = rentalPrice ?? price;
//   const conditionKey = (condition ?? "").toLowerCase();
//   const hasImage = Boolean(imageUrl) && !imageFailed;
  const isAvailable =
    (status ?? "").trim().toLowerCase() === "approved";

  return (
    <motion.div
      whileHover={{ y: -8 }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      className="h-full"
    >
      <Card className="group h-full gap-0 overflow-hidden py-0 ring-1 ring-foreground/10 transition-shadow duration-300 hover:shadow-2xl dark:ring-foreground/10">
        {/* ---------- Image ---------- */}
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-muted">
          {imageUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={imageUrl}
              alt={packageName}
              onError={() => setImageFailed(true)}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center gap-2 text-muted-foreground">
              <ImageOff className="size-8" />
              <span className="text-xs">No image available</span>
            </div>
          )}

          {category && (
            <span className="absolute top-3 left-3 rounded-full bg-[#FFC000] px-2.5 py-1 text-xs font-medium text-foreground backdrop-blur">
              {category}
            </span>
          )}

          {status && (
            <span
              className={cn(
                "absolute top-3 right-3 inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium backdrop-blur",
               isAvailable
                  ? "bg-green-400 font-bold"
                  : "bg-amber-500/90 text-white"
              )}
            >
              <BadgeCheck className="size-3" />
              {status}
            </span>
          )}

          {/* <span className="absolute bottom-3 right-3 z-10 rounded-full bg-red-600">
            <WishlistButton equipmentData={equipment} />
          </span> */}
        </div>

        {/* ---------- Body ---------- */}
        <CardHeader className="px-4 pt-4 space-y-4">
          <div className="flex items-start justify-between gap-3">
            <CardTitle className="line-clamp-1 text-base font-semibold">
              {packageName}
            </CardTitle>
          
            {pricePerPerson != null && (
              <span className="flex shrink-0 flex gap-6 items-end rounded-lg bg-[#FFC000] px-2 py-1">
                <span className="flex items-center gap-1 font-bold">
                 
                  /person  {pricePerPerson} 
                   <CircleDollarSign className="size-3.5" />
                </span>
                {minGuests && (
                  <span className="bg-yellow-300 leading-tight text-black font-bold">
                    min. guest  {minGuests}
                  </span>
                 
                )}
                
              </span>
            )}
          </div>
          <CardDescription className="line-clamp-2">
            {packageDescription}
          </CardDescription>
        </CardHeader>

        

        {/* ---------- Footer ---------- */}
        <CardFooter className="mt-auto border-t bg-muted/40 px-4 py-3">
          <Button
            render={<Link href={`/allpackages/${_id}`} />}
            variant="outline"
            className="w-full justify-between text-black font-bold text-lg bg-[#FFC000] hover:text-white hover:bg-blue-950"
          >
            View details
            <ArrowRight className="transition-transform duration-300 group-hover/card:translate-x-1" />
          </Button>
        </CardFooter>
      </Card>
    </motion.div>
  );
};

export default PackageCard;





