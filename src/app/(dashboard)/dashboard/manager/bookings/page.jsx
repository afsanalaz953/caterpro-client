import React from 'react';
import { auth } from '@/lib/auth';
import { headers } from "next/headers";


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
        <div>
            
        </div>
    );
};

export default ManagerBookingPage;