import React from 'react';
import { auth } from '@/lib/auth';
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { Playfair_Display } from "next/font/google";
import BookingRequestsBoard from "@/components/manager/BookingRequestsBoard";

const playfair = Playfair_Display({
    subsets: ["latin"],
    display: "swap",
});


const ManagerBookingPage = async() => {
    const session = await auth.api.getSession({
         headers: await headers(), // you need to pass the headers object.
     });
     const user = session?.user;
     
    
      if (!user) {
        redirect('/signin');
      }
    const managerId = user?.id;

    //  const buyerId = userId;
    
    //  const buyerEmail = user?.email;
     
    console.log(session, managerId, "manager session")
    
    //  const tokenObj = await auth.api.getToken({
    //        headers: await headers()
    //      })
    // console.log(tokenObj, "buyerOrderBookingToken")
    
     let bookings = [];
    
     try{
    const res = await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/api/manager/bookings/${managerId}`, {
      cache: 'no-store',
    
    //   headers:{
    //     Authorization: `Bearer ${tokenObj?.token}`
    //      }    
    });
       if (!res.ok) {
          console.error('❌ Order fetch failed:', res.status);
        } else {
     bookings = await res.json();
      }
      } catch (error) {
        console.error('❌ Order fetch error:', error instanceof Error ? error.message : error);
      }
     console.log(bookings, "manager bookings Data")
    
    return (
        <div className="min-h-screen bg-[#F7F4EE] text-[#1B2320]">
            <div className="mx-auto w-full max-w-6xl px-4 py-8 lg:py-10">
                {/* ---------- Page heading ---------- */}
                <span className="flex items-center gap-3">
                    <span className="h-px w-7 bg-[#A97C50]" />
                    <span className="text-[11px] font-semibold tracking-[0.18em] text-[#A97C50] uppercase">
                        Catering Manager Dashboard
                    </span>
                </span>

                <h1 className={`mt-3 text-3xl font-semibold text-[#141B18] sm:text-4xl ${playfair.className}`}>
                    Booking Requests
                </h1>
                <p className="mt-2 text-sm text-slate-500">
                    Review event details and follow booking progress.
                </p>

                {/* ---------- Filters + table ---------- */}
                <BookingRequestsBoard bookings={bookings} />
            </div>
        </div>
    );
};

export default ManagerBookingPage;