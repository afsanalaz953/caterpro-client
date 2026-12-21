"use client"

// import Logo from "@/components/shared/Logo";

import ThemeToggle from "@/components/shared/ThemeToggle"
import DropDownHover from "@/components/home/DropDownHover"
import Link from "next/link";
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { authClient } from "@/lib/auth-client";
import React, { useState, useEffect } from 'react';



const DashboardNavbar = () => {
const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);


// const { data: session,  isPending } = authClient.useSession();
 const { data: session } = authClient.useSession();
console.log (session, "session")

const user = session?.user;
const role = session?.user?.role;
console.log (user, "user");

// const handleSignOut = async () => {
//     await authClient.signOut();
// };

    const pathname = usePathname();
    console.log (pathname, "pathname");
   

    const isActive = (href) =>{
       return href === pathname;
    };

    



    return (
        <nav className='flex justify-between container mx-auto p-2 gap-20 bg-[#4A2B13] '>
            <div className='m-6'>  
                <Link href="/" className="flex items-center gap-3">
              <Image
                src="/assets/caterpro.jpg"
                alt="caterpro logo"
                width={50}
                height={50}
                className="rounded-full object-cover bg-[#4A2B13]"
              />
              <div>
                <p className="text-3xl font-bold tracking-widest text-orange-500  hover:text-white">CaterPro</p>
                {/* <p className="font-bold text-2xl leading-none">CaterPro</p> */}
                <p className="text-[#68848B] text-sm">Catering Service Hub</p>
              </div>
            </Link>

            </div>
            {/* linkpage */}
            <div className='flex gap-2  items-center'>
               <ul className='flex gap-4 text-orange-600 font-bold'>
                                   <li className=''><Link href={"/"} className={`${isActive ("/") ? "  border-b-4 border-b-orange-600": "" }`}  >Home</Link></li>
                                   <li><Link href={"/allpackages"} className={`${isActive ("/allpackages") ? " border-b-4 border-b-green-600" : ""}`} >Catering Packages</Link></li>
              </ul>
               </div>
               {/* user part */}
               <div className='rounded-full flex gap-2 '> 
         <DropDownHover />
         <div className='flex flex-col '>

         </div>

         <div className='m-6'>
            <ThemeToggle />
         </div>  
      </div>
            
                  {/* there was the extra div */}
                    {/* login part */}
                        
                    
        </nav>
    );
};

export default DashboardNavbar;




// "use client"

// import Logo from "@/components/shared/Logo";
// import {Button} from "@heroui/react";
// import ThemeToggle from "@/components/shared/ThemeToggle"
// import DropDownHover from "@/components/home/DropDownHover"
// import Link from "next/link";
// import { usePathname } from 'next/navigation';
// import { authClient } from "@/lib/auth-client";
// import React, { useState, useEffect } from 'react';



// const DashboardNavbar = () => {
// const [mounted, setMounted] = useState(false);
//   useEffect(() => {
//     setMounted(true);
//   }, []);


// // const { data: session,  isPending } = authClient.useSession();
//  const { data: session } = authClient.useSession();
// console.log (session, "session")

// const user = session?.user;
// const role = session?.user?.role;
// console.log (user, "user");

// // const handleSignOut = async () => {
// //     await authClient.signOut();
// // };

//     const pathname = usePathname();
//     console.log (pathname, "pathname");
   

//     const isActive = (href) =>{
//        return href === pathname;
//     };

    



//     return (
//         <nav className='flex justify-between container mx-auto p-2 gap-20 bg-[#0F172B] '>
//             <div className='m-6'>  <Logo /> logo </div>
//             {/* linkpage */}
//             <div className='flex gap-2  items-center'>
//                <ul className='flex gap-4 text-orange-600 font-bold'>
//                                    <li className=''><Link href={"/"} className={`${isActive ("/") ? "  border-b-4 border-b-orange-600": "" }`}  >Home</Link></li>
//                                    <li><Link href={"/packages"} className={`${isActive ("/packages") ? " border-b-4 border-b-green-600" : ""}`} >Packages</Link></li>
//               </ul>
//                </div>
//                {/* user part */}
//                <div className='rounded-full flex gap-2 '> 
//          <DropDownHober />
//          <div className='flex flex-col '>
// <h2 className='text-orange-600'>{mounted ? user?.name : ''} 
//    {/* {mounted ? user?.name : ''} */}
//    </h2> 
//          <span className= {`font-bold ${role === "customer" ? "text-orange-400" : 
//         role === "manager" ? "text-orange-400" : "text-orange-600"}`}>   {mounted ? role : ''} 
//         {/* {mounted ? role : ''} */}
//          </span>
//          </div>

//          <div className='m-6'>
//             <ThemeToggle />
//          </div>  
//       </div>
            
//                   {/* there was the extra div */}
//                     {/* login part */}
                        
                    
//         </nav>
//     );
// };

// export default DashboardNavbar;