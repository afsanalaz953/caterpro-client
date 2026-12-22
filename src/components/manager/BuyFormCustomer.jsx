"use client";

import React, { useState } from "react";
import { Button, Input, Label, Modal, Surface, TextField } from "@heroui/react";
import { authClient } from "@/lib/auth-client";

export default function BuyFormCustomer({ singleEquip, action, method = "post" }) {
  const [isOpen, setIsOpen] = useState(false);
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

  return (
    <div>
      <Button className="w-full" onPress={() => setIsOpen(true)}>
        Book Package
      </Button>

      <Modal isOpen={isOpen} onOpenChange={setIsOpen}>
        <Modal.Backdrop>
          <Modal.Container placement="auto">
            <Modal.Dialog className="sm:max-w-md">
              <Modal.CloseTrigger />
              <Modal.Header>
                <Modal.Heading>Book Package</Modal.Heading>
              </Modal.Header>

              <Modal.Body className="p-6">
                <Surface variant="default">
                  <form
                    action={action}
                    method={method}
                    onSubmit={handleBuying}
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
                        {isLoading ? "Creating Order..." : "Buy Package"}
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