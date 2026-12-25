
import {
  Button,
  Table,
} from "@heroui/react";
// import { div } from "framer-motion/client";
import CustomerCancelButton from '@/components/customer/CustomerCancelButton';
import BookingUpdateButton from '@/components/customer/BookingUpdateButton';
import Link from "next/link";
// import OrderStatusBadge from '@/components/customer/OrderStatusBadge';
// // import BuyerAcceptButton from '@/components/dashboard/BuyerAcceptButton';
// import BuyerPendingButton from '@/components/dashboard/BuyerPendingButton';




const BookingTable = ({bookings}) => {
// const date = new Date(bookedData.createdAt);
// const formattedDate = date.toLocaleDateString
// console.log(formattedDate, "date");


  return (
    <div>
{/* ✅ Empty state check – put it here */}
      {!bookings || bookings.length === 0 ? (
        <div className="text-center m-6 p-10 bg-gray-100 rounded-lg shadow">
          <p className="text-gray-600 text-lg"> No bookings available yet.</p>
          <p className="text-gray-500">Click “Buy Product” to get started.</p>
        </div>
      ) : 

       ( <div className='shadow-lg'>

 <Table className='lg:w-min-700 bg-[#FFC000] my-10 md:`w-[760px]` '>

 

<Table.ScrollContainer>
    <Table.Content aria-label="Team members" className='p-4'>
      <Table.Header className='bg-[#142A5E] rounded'>
        {/* <Table.Column className= "font-bold text-lg">Photo</Table.Column> */}
        <Table.Column className= "font-bold text-lg">Booking Package</Table.Column>
        <Table.Column className= "font-bold text-lg"  isRowHeader>Caterer</Table.Column>
        <Table.Column className= "font-bold text-lg">Event Date</Table.Column>
        <Table.Column className= "font-bold text-lg">Guests</Table.Column>
        {/* <Table.Column className= "font-bold text-lg">Total</Table.Column>

        <Table.Column className= "font-bold text-lg">Price</Table.Column>
        <Table.Column className= "font-bold text-lg">Quantity</Table.Column> */}
        <Table.Column className= "font-bold text-lg">Total Price</Table.Column>
        {/* <Table.Column>booking Id</Table.Column> */}
        <Table.Column className= "font-bold text-lg" >Booking Status  </Table.Column>
        <Table.Column className= "font-bold text-lg" >Payment  </Table.Column>
        {/* <Table.Column className= "font-bold text-lg" >Order Date  </Table.Column> */}
        <Table.Column className= "font-bold text-lg" >Action </Table.Column>
      </Table.Header>
      <Table.Body>
         {bookings && bookings.map((orderedData) => ( 
       
          <Table.Row key={orderedData?._id}>
            {/* <Table.Cell>
              <Image
                src={orderedData.image}
                alt={orderedData.title}
                width={50}
                height={50}
                className="rounded-full object-cover"
              />
    
            </Table.Cell> */}
            {/* Columns:
Equipment Name
Rental Start Date
Rental End Date
Booking Date
Total Amount
Payment Status
Booking Status
 */}
            <Table.Cell>{orderedData.packageName}</Table.Cell>
            <Table.Cell>{orderedData.managerName}</Table.Cell>
            {/* <Table.Cell>{bookedData._id}</Table.Cell> */}
            <Table.Cell>{orderedData.eventDate}</Table.Cell> 
            <Table.Cell>{orderedData.quantity}</Table.Cell> 
            {/* <Table.Cell>{orderedData.metadata?.rentalStartDate}</Table.Cell> 
            <Table.Cell>$ {orderedData.price}</Table.Cell>
            <Table.Cell className="" > {orderedData.metadata?.quantity}</Table.Cell>  */}
            <Table.Cell className="" > {orderedData.totalPrice}</Table.Cell> 
           
            {/* <Table.Cell className="text-green-500" >  <OrderStatusBadge orderId={orderedData._id}
    currentStatus={orderedData.status}  /> </Table.Cell>  */}
             <Table.Cell className="" > {orderedData.bookingStatus}</Table.Cell> 
             <Table.Cell className="" > {orderedData.paymentStatus}</Table.Cell> 
             {/* <Table.Cell className="" > {new Date(orderedData.createdAt).toLocaleDateString('en-GB')}</Table.Cell>  */}
           {/* <Table.Cell className='flex gap-2'> <BuyerAcceptButton orderId={orderedData._id} orderStatus={orderedData.orderStatus} />  
           < CancelledButton id={orderedData._id} />
            </Table.Cell>  */}
            <Table.Cell className='flex gap-2'>  
          <Link href={`/dashboard/customer/mybookings/${orderedData._id}`}> <Button className='rounded-2xl p-4'>
          View
          </Button> 
          </Link>
          <BookingUpdateButton booking={orderedData} />
           <CustomerCancelButton id={orderedData._id}  />
            </Table.Cell> 
           
            {/* <Table.Cell className="" > {Success || Cancelled}</Table.Cell> */}
            {/* <Table.Cell> <Button bookingId = {bookedData._id} /> </Table.Cell> */}
            {/* <Table.Cell> <CancelledButton bookingId = {bookedData._id} status={bookedData.tutorStatus}  /> </Table.Cell> */}
          </Table.Row>
        ))}
      </Table.Body>
    </Table.Content>
  </Table.ScrollContainer>


</Table>
 
 </div>)
}


    </div>
    
  );
};

export default BookingTable;