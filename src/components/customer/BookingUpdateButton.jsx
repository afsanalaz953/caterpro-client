"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Button,
  Input,
  Label,
  Modal,
  Select,
  ListBox,
  TextField,
} from "@heroui/react";
import { Pencil } from "lucide-react";
import { INSTRUCTION_OPTIONS } from "@/lib/instructions";

// "2027-01-13" / ISO string -> value usable by <input type="date">
const toDateInputValue = (value) => {
  if (!value) return "";
  const raw = String(value);
  if (/^\d{4}-\d{2}-\d{2}/.test(raw)) return raw.slice(0, 10);
  const parsed = new Date(raw);
  if (Number.isNaN(parsed.getTime())) return "";
  return parsed.toISOString().slice(0, 10);
};

const BookingUpdateButton = ({ booking }) => {
  const router = useRouter();
  const _id = booking?._id;

  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // ---- package math (same as BuyFormCustomer) ----
  const pricePerPerson = Number(booking?.pricePerPerson) || 0;
  const minGuests = Math.max(Number(booking?.minGuests) || 1, 1);

  const [guests, setGuests] = useState(
    Math.max(Number(booking?.quantity) || minGuests, minGuests)
  );
  const [eventDate, setEventDate] = useState(
    toDateInputValue(booking?.eventDate)
  );
  const [selected, setSelected] = useState(
    Array.isArray(booking?.instructions) ? booking.instructions : []
  );

  const totalPrice = Number((pricePerPerson * guests).toFixed(2));

  const handleGuestsChange = (value) => {
    const parsed = Number.parseInt(value, 10);
    if (Number.isNaN(parsed)) return;
    setGuests(Math.max(parsed, minGuests));
  };

  const handleOpenChange = (open) => {
    setIsOpen(open);
    if (open) {
      setError("");
      setSuccess("");
    }
  };

  const onSubmit = async (e) => {
    e.preventDefault();

    if (guests < minGuests) {
      setError(`Minimum ${minGuests} guests required.`);
      return;
    }
    if (!_id) {
      setError("Booking id missing.");
      return;
    }

    setError("");
    setIsLoading(true);

    const formData = new FormData(e.currentTarget);

    // Customer-editable booking info only —
    // status / payment stay manager-owned.
    const payload = {
      customerName: formData.get("name") ?? "",
      customerEmail: formData.get("email") ?? "",
      customerPhone: formData.get("phone") ?? "",
      customerLocation: formData.get("location") ?? "",
      eventDate,
      instructions: selected,
      quantity: guests,
      totalPrice,
    };

    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_SERVER_URL}/api/customer/mybookings/${_id}`,
        {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        }
      );

      const data = await res.json();

      if (res.ok) {
        setSuccess("Booking updated successfully.");
        setTimeout(() => {
          setIsOpen(false);
          router.refresh();
        }, 700);
      } else {
        setError(data?.message || "Could not update the booking");
      }
    } catch {
      setError("Try again later");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <Button
        variant="secondary"
        size="sm"
        aria-label="Edit booking"
        className="gap-1.5"
        onPress={() => setIsOpen(true)}
      >
        <Pencil className="size-3.5" />
        Edit
      </Button>

      <Modal isOpen={isOpen} onOpenChange={handleOpenChange}>
        <Modal.Backdrop>
          <Modal.Container placement="auto">
            <Modal.Dialog className="sm:max-w-md">
              <Modal.CloseTrigger />
              <Modal.Header>
                <Modal.Heading>Edit Booking</Modal.Heading>
              </Modal.Header>

              <Modal.Body className="p-6">
                <form onSubmit={onSubmit} className="flex flex-col gap-4">
                  <p className="text-sm text-slate-500">
                    Update your event details for{" "}
                    <b className="text-[#141B18]">{booking?.packageName}</b>.
                    Booking status and payment are managed by your caterer.
                  </p>

                  {/* ---- Customer info ---- */}
                  <TextField isRequired className="w-full" name="name" defaultValue={booking?.customerName ?? ""}>
                    <Label>Customer Name</Label>
                    <Input placeholder="Enter your name" />
                  </TextField>

                  <TextField isRequired type="email" className="w-full" name="email" defaultValue={booking?.customerEmail ?? ""}>
                    <Label>Customer Email</Label>
                    <Input placeholder="Email" />
                  </TextField>

                  <TextField className="w-full" name="phone" type="tel" defaultValue={booking?.customerPhone ?? ""}>
                    <Label>Customer Phone</Label>
                    <Input placeholder="Phone" />
                  </TextField>

                  <TextField className="w-full" name="location" defaultValue={booking?.customerLocation ?? ""}>
                    <Label>Customer Location</Label>
                    <Input placeholder="Location" />
                  </TextField>

                  {/* ---- Event date ---- */}
                  <TextField
                    isRequired
                    className="w-full"
                    value={eventDate}
                    onChange={setEventDate}
                  >
                    <Label>Event date</Label>
                    <Input type="date" />
                  </TextField>

                  {/* ---- Special instructions ---- */}
                  <Select
                    selectionMode="multiple"
                    selectedKeys={selected}
                    onSelectionChange={(keys) =>
                      setSelected(keys === "all" ? [] : Array.from(keys))
                    }
                    placeholder="Select special instructions"
                  >
                    <Label>Special Instructions</Label>

                    <Select.Trigger>
                      <Select.Value />
                      <Select.Indicator />
                    </Select.Trigger>

                    <Select.Popover>
                      <ListBox>
                        {INSTRUCTION_OPTIONS.map((item) => (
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

                  {/* ---- Guests ---- */}
                  <TextField
                    isRequired
                    className="w-40"
                    value={String(guests)}
                    onChange={handleGuestsChange}
                    isInvalid={!!error && guests < minGuests}
                  >
                    <Label>Number of Guests</Label>
                    <Input type="number" min={minGuests} />
                  </TextField>

                  {/* ---- Summary ---- */}
                  <div className="rounded-xl bg-slate-50 p-3 text-sm space-y-1">
                    <p>Package: <b>{booking?.packageName}</b></p>
                    <p>Rate per person: <b>৳{pricePerPerson.toLocaleString("en-US")}</b></p>
                    <p>Minimum guests: <b>{minGuests}</b></p>
                    <p>Guests: <b>{guests}</b></p>
                  </div>

                  <p className="text-lg font-bold text-[#14432F]">
                    New Total: ৳{totalPrice.toLocaleString("en-US")}
                  </p>

                  {error && <p className="text-sm text-red-500">{error}</p>}
                  {success && <p className="text-sm text-emerald-600">{success}</p>}

                  <div className="flex justify-end gap-3">
                    <Button slot="close" variant="secondary">
                      Cancel
                    </Button>
                    <Button
                      type="submit"
                      isDisabled={isLoading || guests < minGuests}
                    >
                      {isLoading ? "Saving..." : "Save changes"}
                    </Button>
                  </div>
                </form>
              </Modal.Body>
            </Modal.Dialog>
          </Modal.Container>
        </Modal.Backdrop>
      </Modal>
    </>
  );
};

export default BookingUpdateButton;
