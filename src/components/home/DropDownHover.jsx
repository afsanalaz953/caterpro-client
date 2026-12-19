"use client";

import {
  CreditCardIcon,
  LogOutIcon,
  
  UserIcon,
} from "lucide-react";

// import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import Link from "next/link";

const DEFAULT_AVATAR = "/default-avatar.png"; // public folder এ একটা রাখুন

const DropDownHover = () => {
  const { data: session } = authClient.useSession();
  const user = session?.user;
  const userRole = session?.user?.role;
  console.log(userRole, 'users role')
  console.log(session, 'session')
  const router = useRouter();

  const handleLogout = async () => {
    await authClient.signOut();
    router.push("/signin");
  };

  return (
    <DropdownMenu>
      {/* 👇 Trigger এ Avatar বসানো হলো */}
      <DropdownMenuTrigger
        render={
          <button
            type="button"
            className="rounded-full flex flex-col  justify-center items-center  w-20 h-20 border-transparent hover: transition focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
          >
            <Image
              src={user?.image || DEFAULT_AVATAR}
               alt={user?.name || "User"}
              width={40}
              height={40}
              className="w-10 h-10 rounded-full object-cover text-[#FFC000]"
            />
            <span className="text-[#FFC000] ">{user?.role}</span>
          </button>
        }
      />

      <DropdownMenuContent align="end" className="w-48">
        <DropdownMenuItem>
          <Link href={`/dashboard/${userRole}/profile`} className="flex gap-2 items-center">
           <UserIcon />
           <span>Profile</span> 
           </Link>
        </DropdownMenuItem>
        {/* <DropdownMenuItem>
        <Link href='/manage' className="flex gap-2 items-center ">
          <SettingsIcon /> 
          <span>Manage </span> 
        </Link>
        </DropdownMenuItem> */}
        <DropdownMenuItem>
      <Link href={`/dashboard/${userRole}`} className="flex gap-2 items-center ">
         <CreditCardIcon />
          <span> Dashboard</span>
          </Link>
        </DropdownMenuItem>
         {/* <DropdownMenuItem>
      <Link href='/profile' className="flex gap-2 items-center ">
        <UserIcon />
          <span> Profile</span>
          </Link>
        </DropdownMenuItem> */}
        <DropdownMenuSeparator />
        <DropdownMenuItem variant="destructive" onClick={handleLogout}>
          <LogOutIcon /> Log out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default DropDownHover;








// "use client"
// import React from 'react';
// import Link from "next/link"
// import { usePathname } from 'next/navigation';
// import Image from "next/image"
// import { authClient } from "@/lib/auth-client"
// import { role } from "better-auth/plugins";


// const DropDownHover = () => {
//     const { data: session,  isPending } = authClient.useSession();
//     console.log (session, "session")
    
//     const user = session?.user;
//    const role = user?.role || 'customer'
//  console.log (user, role, "user");

//      const pathname = usePathname();
//         console.log (pathname, "pathname");
    
//         const isActive = (href) =>{
//            return href === pathname;
//         };
//     return (
//         <div className="dropdown dropdown-hover">
//   <div tabIndex={0} role="button" className="m-1">
//      {/* <Image src={user?.image || userAvatar  } */}
//      <Image src={user?.image || "https://via.placeholder.com/50?text=User"} 
//             // referrerPolicy='no-referrer'
//           alt=" author"
//           width={50}
//           height={50} 
//           />
//     </div>
//   <ul tabIndex="-1" className="dropdown-content menu bg-base-100 rounded-box z-2 w-25 shadow-sm">
//     {/* <li className='text-blue-800 font-bold'><Link href={`/dashboard/${role}`} className={isActive(`/dashboard/${role}`)  ? " border-b-4 border-b-green-600" : ""}`} >Profile</Link></li> */}
//     <li className='text-blue-800 font-bold'>
//   <Link 
//     href={`/dashboard/${role}`} 
//     className={isActive(`/dashboard/${role}`) ? " border-b-4 border-b-green-600" : ""}
//   >
//     Dashboard
//   </Link>
// </li>
//     <li> 
//                     <button className='btn btn-primary text-sm' 
//                     onClick={async () => {
//                       await authClient.signOut();
//                        window.location.href = "/signin";
//                     }} >
//                        Log Out</button>
//                        </li>
//   </ul>
// </div>
//     );
// };

// export default DropDownHover;