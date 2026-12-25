
"use client";
import { useRouter } from 'next/navigation';
import React, { useState } from "react";
import { Button, Input, Label, Modal, Surface, TextField, DatePicker,
   Calendar,DateField, Select, ListBox
 } from "@heroui/react";
 import { Calendar as CalendarIcon } from "lucide-react";
import { parseDate } from "@internationalized/date";
import { authClient } from "@/lib/auth-client";
import Link from "next/link";


import { INSTRUCTION_OPTIONS as instructions } from "@/lib/instructions";


export default function BuyFormCustomer({ singleEquip, action, method = "post" }) {
  const [isOpen, setIsOpen] = useState(false);
  const [selected, setSelected] = useState([]);
  const router = useRouter();

  const { data: session } = authClient.useSession();
  const user = session?.user;

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  // ---- Package info (DB theke) ----
  const pricePerPerson = Number(singleEquip.pricePerPerson) || 0; // '120' -> 120
  const minGuests      = Math.max(Number(singleEquip.minGuests) || 1, 1); // '100' -> 100

  // Guest count: minimum = minGuests
  const [guests, setGuests] = useState(minGuests);

  // ✅ Calculation: price per person × number of guests
  const totalPrice = Number((pricePerPerson * guests).toFixed(2));

  const defaultName  = user?.name  ?? "";
  const defaultEmail = user?.email ?? "";

  const handleGuestsChange = (value) => {
    const parsed = Number.parseInt(value, 10);
    if (Number.isNaN(parsed)) return;
    setGuests(Math.max(parsed, minGuests));
  };

  const handleBuying = (e) => {
    if (guests < minGuests) {
      e.preventDefault();
      setError(`Minimum ${minGuests} guests required.`);
      return;
    }
    setError("");
    setIsLoading(true);
  };

   const onSubmit = async (e) => {
    e.preventDefault();
   
    // if (!_id) {
    //   toast.error("Product id missing");
    //   return;
    // }
   
   const formData = new FormData(e.currentTarget);
   
   const payload = {
      // package info
      packageId:    singleEquip._id || singleEquip.id,
      packageName:  singleEquip.packageName ?? "",
      category:     singleEquip.category ?? "",
      pricePerPerson,
      minGuests,
      quantity:  guests,    
     
      totalPrice,

      // manager snapshot
      managerId:    singleEquip.managerId ?? "",
      managerName:  singleEquip.managerName ?? "",
      managerEmail: singleEquip.managerEmail ?? "",
      managerPhone: singleEquip.managerPhone ?? "",

      // customer info — visible fields
      customerName:         formData.get("name") ?? "",
      customerEmail:        formData.get("email") ?? "",
      customerPhone:        formData.get("phone") ?? "",
      customerLocation:     formData.get("location") ?? "",

      // date & instructions
      eventDate:    formData.get("eventDate") ?? "",
      instructions: selected,
      userId: session?.user?.id,
      bookingStatus: 'Pending',
      paymentStatus: 'Unpaid'
      

      // ❗ customerId ইচ্ছাকৃতভাবে নেই — server token/session থেকে নিবে
      // ❗ status ইচ্ছাকৃতভাবে নেই — server "pending" সেট করবে
    };

const res = await fetch(
        `${process.env.NEXT_PUBLIC_SERVER_URL}/api/customer/mybookings`,
        {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify(payload),
        }
      );

      if (!res.ok) throw new Error(`HTTP ${res.status}`);

    //   await res.json();
const data = await res.json()
console.log( 'data after post',data);

// ✅ 새 booking এর _id নিন এবং সরাসরি [id] page এ যান
const newId = data._id || data.insertedId;

if (newId) {
  router.push(`/dashboard/customer/mybookings/${newId}`);
} else {
  console.warn("No _id in response, going to list");
  router.push('/dashboard/customer/mybookings');
}
    
//  window.location.reload();
//  toast.success("Product updated successfully ✅", {
//         autoClose: 1000,
//         position: "bottom-left",
//       });
    //   router.refresh();
   


}
   
  return (
    <div>
      <Button className="w-full bg-[#14432F] text-white mt-6" onPress={() => setIsOpen(true)}>
        Book Package
      </Button>

      <Modal isOpen={isOpen} onOpenChange={setIsOpen}>
        <Modal.Backdrop>
          <Modal.Container placement="auto">
            <Modal.Dialog className="sm:max-w-md">
              <Modal.CloseTrigger />
              <Modal.Header>
                <Modal.Heading className="">Book Package</Modal.Heading>
              </Modal.Header>

              <Modal.Body className="p-6">
                <Surface variant="default">
                  <form
                   
                    onSubmit={onSubmit}
                    className="flex flex-col gap-4"
                  >
                    {/* ---- Hidden ---- */}
                    <input type="hidden" name="productId"      value={singleEquip._id} />
                    <input type="hidden" name="packageName"    value={singleEquip.packageName ?? ""} />
                    <input type="hidden" name="pricePerPerson" value={pricePerPerson} />
                    <input type="hidden" name="minGuests"      value={minGuests} />
                    <input type="hidden" name="category"       value={singleEquip.category ?? ""} />
                    <input type="hidden" name="quantity"       value={guests} />
                    <input type="hidden" name="totalPrice"     value={totalPrice} />

                    <input type="hidden" name="managerId"      value={singleEquip.managerId ?? ""} />
                    <input type="hidden" name="managerName"    value={singleEquip.managerName ?? ""} />
                    <input type="hidden" name="managerEmail"   value={singleEquip.managerEmail ?? ""} />
                    <input type="hidden" name="managerPhone"   value={singleEquip.managerPhone ?? ""} />

                    {/* ---- Visible ---- */}
                    <TextField isRequired className="w-full" name="name" defaultValue={defaultName}>
                      <Label>Customer Name</Label>
                      <Input placeholder="Enter your name" />
                    </TextField>

                    <TextField isRequired type="email" className="w-full" name="email" defaultValue={defaultEmail}>
                      <Label>Customer Email</Label>
                      <Input placeholder="Email" />
                    </TextField>

                    <TextField className="w-full" name="phone" type="tel">
                      <Label>Customer Phone</Label>
                      <Input placeholder="Phone" />
                    </TextField>

                    <TextField className="w-full" name="location">
                      <Label>Customer Location</Label>
                      <Input placeholder="Location" />
                    </TextField>
                    {/* event date */}
 <DatePicker
    isRequired
    name="eventDate"
    className="w-full"
  
  >
    <Label>Event date</Label>

    <DateField.Group fullWidth className="flex items-center rounded-lg border border-default-200 bg-white px-3 py-2">
      <DateField.Input className="flex-1 text-sm">
        {(segment) => <DateField.Segment segment={segment} />}
      </DateField.Input>

      <DateField.Suffix>
        <DatePicker.Trigger className="ml-2 flex items-center justify-center text-foreground">
          <CalendarIcon className="h-4 w-4" />
        </DatePicker.Trigger>
      </DateField.Suffix>
    </DateField.Group>

    <DatePicker.Popover className="rounded-lg border bg-white p-2 shadow-lg">
      <Calendar aria-label="Event date">
        <Calendar.Header className="flex items-center justify-between pb-2">
          <Calendar.YearPickerTrigger>
            <Calendar.YearPickerTriggerHeading />
            <Calendar.YearPickerTriggerIndicator />
          </Calendar.YearPickerTrigger>
          <Calendar.NavButton slot="previous" />
          <Calendar.NavButton slot="next" />
        </Calendar.Header>

        <Calendar.Grid>
          <Calendar.GridHeader>
            {(day) => <Calendar.HeaderCell>{day}</Calendar.HeaderCell>}
          </Calendar.GridHeader>
          <Calendar.GridBody>
            {(date) => <Calendar.Cell date={date} />}
          </Calendar.GridBody>
        </Calendar.Grid>
      </Calendar>
    </DatePicker.Popover>
  </DatePicker>
  {/* special instruction */}
  <Select
      selectionMode="multiple"
      value={selected}
      onChange={setSelected}
      placeholder="Select special instructions"
    >
      <Label>Special Instructions</Label>

      <Select.Trigger>
        <Select.Value />
        <Select.Indicator />
      </Select.Trigger>

      <Select.Popover>
        <ListBox>
          {instructions.map((item) => (
            <ListBox.Item
              key={item.id}
              id={item.id}
              textValue={item.label}
            >
              {item.label}
              <ListBox.ItemIndicator />
            </ListBox.Item>
          ))}
        </ListBox>
      </Select.Popover>
    </Select>
                    {/* Guest / Quantity */}
                    <TextField
                      isRequired
                      className="w-40"
                      value={String(guests)}
                      onChange={handleGuestsChange}
                      isInvalid={!!error}
                    >
                      <Label>Number of Guests</Label>
                      <Input type="number" min={minGuests} />
                    </TextField>

                    {/* Summary */}
                    <div className="rounded-xl bg-slate-50 p-3 text-sm space-y-1">
                      <p>Package: <b>{singleEquip.packageName}</b></p>
                      <p>Rate per person: <b>${pricePerPerson}</b></p>
                      <p>Minimum guests: <b>{minGuests}</b></p>
                      <p>Guests: <b>{guests}</b></p>
                    </div>

                    <p className="text-lg font-bold text-blue-600">
                      Total Amount: ${totalPrice}
                    </p>

                    {error && <p className="text-sm text-red-500">{error}</p>}

                    <div className="flex gap-12">
                      <Button slot="close" variant="secondary">Cancel</Button>
               
                     <Button
                        type="submit"
                        isDisabled={isLoading || guests < minGuests}
                      >
                        {isLoading ? "Booking Order..." : "Book Package"}
                      </Button>
                      
                 
                    
                 
                     
                        
                   
                    </div>
                  </form>
                </Surface>
              </Modal.Body>
            </Modal.Dialog>
          </Modal.Container>
        </Modal.Backdrop>
      </Modal>
    </div>
  );
}