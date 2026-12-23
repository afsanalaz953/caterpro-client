
import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import {Bars, Bell, Envelope, Gear, House, Magnifier, Person} from "@gravity-ui/icons";
import {Button, Drawer} from "@heroui/react";
// import { role } from "better-auth/plugins";
import Link from "next/link";


export default async function DashboardSidebar() {
const session = await auth.api.getSession({
  headers: await headers()
})
const user = session?.user 
const role = user?.role || 'customer'
// console.log(role, "role")
// console.log(user, "user")

const dashboardItems={
 customer: [
  {icon: House, label: "Overview", link:'/dashboard/customer'},
    {icon: Magnifier, label: "Packages", link:'/dashboard/customer/mypackages'},
    {icon: Bell, label: "My Bookings", link: '/dashboard/customer/mybookings'},
    // {icon: Envelope, label: "Bookings Details", link:`/dashboard/customer/mybookings/${id}`},
    {icon: Person, label: "Profile", link: '/dashboard/customer/profile'},
    // {icon: Gear, label: "Settings"},

 ],
manager: [
  {icon: House, label: "Overview", link:'/dashboard/manager'},
    {icon: Magnifier, label: "My Packages", link:'/dashboard/manager/packages'},
    {icon: Bell, label: "Bookings",link:'/dashboard/manager/bookings' },
    {icon: Bell, label: "Events",link:'/dashboard/manager/events' },
    {icon: Envelope, label: "Payments", link:'/dashboard/manager/payments'},
    {icon: Person, label: "Profile",link:'/dashboard/manager/profile' },
    // {icon: Gear, label: "Settings"},

 ],
 admin:[
  {icon: House, label: "Overview", link:'/dashboard/admin'},
    {icon: Magnifier, label: "All Managers", link:'/dashboard/admin/allmanagers'},
    {icon: Bell, label: "All Customers", link:'/dashboard/admin/allcustomers'},
    {icon: Envelope, label: "All Packages", link:'/dashboard/admin/allpackages'},
    {icon: Person, label: "All Categories", link:'/dashboard/admin/allcategories'},
    {icon: Person, label: "All Bookings", link:'/dashboard/admin/allbookings'},
    {icon: Person, label: "All Transactions", link:'/dashboard/admin/alltransactions'},
    // {icon: Gear, label: "Settings"},

 ],

};

 


const navItems = dashboardItems[role]
console.log(navItems, "navitems")



  // const navItems = [
  //   {icon: House, label: "Home"},
  //   {icon: Magnifier, label: "Search"},
  //   {icon: Bell, label: "Notifications"},
  //   {icon: Envelope, label: "Messages"},
  //   {icon: Person, label: "Profile"},
  //   {icon: Gear, label: "Settings"},
  // ];

  return (
    
    <Drawer>
       
      <Button  className= {'hidden'} variant="secondary">
        <Bars />
        Menu
      </Button>
      <div className="font-bold text-orange-500 text-2xl border-b mt-0 pt-0 ">
         CaterPro
        </div>
      <nav className="flex flex-col gap-1 mt-10 bg-[#4A2B13]">
       
                {navItems.map((item) => (
                  <Link key={item.label} href={item.link} > 
                  <button
                   
                    
                    className="flex items-center gap-3 rounded-xl px-6 py-2.5 text-sm text-white transition-colors hover:bg-[#4A2B13]"
                    type="button"
                  >
                    <item.icon className="size-5 text-muted" />
                    {item.label}
                  </button>
                    </Link>
                ))}
              </nav>
      <Drawer.Backdrop>
        <Drawer.Content placement="left">
          <Drawer.Dialog>
            <Drawer.CloseTrigger />
            <Drawer.Header>
              <Drawer.Heading>Navigation</Drawer.Heading>
            </Drawer.Header>
            <Drawer.Body>
              
            </Drawer.Body>
          </Drawer.Dialog>
        </Drawer.Content>
      </Drawer.Backdrop>
    </Drawer>
  );
}