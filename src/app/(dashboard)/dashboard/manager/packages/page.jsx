"use client";

import React, { useState } from "react";
import { authClient } from "@/lib/auth-client";
import {
  TextField,
  Label,
  Input,
  TextArea,
  Select,
  ListBox,
  Button,
  FieldError,
} from "@heroui/react";

export default function CreatePackagePage() {
  // Main package state
  const [packageData, setPackageData] = useState({
    packageName: "",
    packageDescription: "",
    category: "Wedding Catering",
    // visibility: "Published",
    pricePerPerson: "500",
    minGuests: "10",
    packageImage: "",
    // additionalInfo: "",
  });

  // Dynamic menu items state (starts with 1 item)
  const [menuItems, setMenuItems] = useState([
    {
      id: 1,
      menuName: "",
      foodCategory: "Main Course",
      menuDescription: "",
      // imageUrl: "",
    },
  ]);

  // Handle main package field changes
  const handlePackageChange = (field, value) => {
    setPackageData((prev) => ({ ...prev, [field]: value }));
  };

  // Add a new menu item
  const handleAddMenuItem = () => {
    setMenuItems((prev) => [
      ...prev,
      {
        id: Date.now(),
        menuName: "",
        foodCategory: "",
        menuDescription: "",
        // imageUrl: "",
      },
    ]);
  };

  // Remove a menu item by ID
  const handleRemoveMenuItem = (id) => {
    setMenuItems((prev) => prev.filter((item) => item.id !== id));
  };

  // Handle changes inside a specific menu item
  const handleMenuItemChange = (id, field, value) => {
    setMenuItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, [field]: value } : item))
    );
  };

  // Save package handler
  const handleSubmit = async (e) => {
    e.preventDefault();
     const form = e.currentTarget;

    const formData = new FormData(form);
    const formValues = Object.fromEntries(
      formData.entries(),
    ) 
    console.log(formValues, "formvalues");
    

  const { data: session } = await authClient.getSession();
    const userId = session?.user?.id;
    const userName = session?.user?.name;
    const userEmail = session?.user?.email;
    // const userAddress = session?.user?.address;
    const userPhone = session?.user?.phone;

    const payload = {
      ...packageData,
      includedMenu: menuItems,
        status: "Pending",
      managerId: userId,
      managerName: userName,
      managerEmail: userEmail,
      managerPhone: userPhone,
    };
    console.log("Saving Package Data:", payload);
    alert("Package saved! Check browser console for payload.");
 


   const res = await fetch(
      `${process.env.NEXT_PUBLIC_SERVER_URL}/manager/addpackages`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json',
        //    authorization:`Bearer ${tokenData?.token}`
         },
        body: JSON.stringify(payload),
      },
    );
 const productData = await res.json();
    console.log('data after post', productData);
};

  // Shared field wrapper styling
  const fieldWrapperClass =
    "w-full  bg-white border border-gray-300 rounded-lg shadow-none focus-within:border-gray-500";

  const labelClass = "text-xs font-medium text-gray-800 pb-1";

  return (
    <div className="container mx-auto  bg-slate-100 py-8 px-4 ">
      <form
        onSubmit={handleSubmit}
        className="max-w-5xl ml-8 bg-[#f6f4ef] p-6 rounded-2xl border border-gray-200/80 shadow-sm"
      >
        {/* Header */}
        <div className=" mb-6  w-full ">
          <h1 className="text-2xl font-serif font-bold text-gray-900">
            Create package
          </h1>
          {/* <button
            type="button"
            className="w-9 h-9 flex items-center justify-center rounded-lg border border-gray-300 bg-white text-gray-600 hover:bg-gray-100 transition"
            aria-label="Close"
          >
            ✕
          </button> */}
        </div>

        {/* Main Package Fields */}
        <div className="space-y-4">
          {/* Package name */}
          <TextField
            value={packageData.packageName}
            onChange={(val) => handlePackageChange("packageName", val)}
            className="w-full"
          >
            <Label className={labelClass}>Package name</Label>
            <Input className={fieldWrapperClass} />
          </TextField>

          {/* Description */}
          <TextField
            value={packageData.packageDescription}
            onChange={(val) => handlePackageChange("packageDescription", val)}
            className="w-full"
          >
            <Label className={labelClass}>Description</Label>
            <TextArea className={`${fieldWrapperClass} min-h-[72px]`} />
          </TextField>

          {/* Catering Category & Visibility */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Select
              value={packageData.category}
              onChange={(val) => handlePackageChange("category", val)}
              className="w-full"
            >
              <Label className={labelClass}>Catering category</Label>
              <Select.Trigger className={fieldWrapperClass}>
                <Select.Value />
                <Select.Indicator />
              </Select.Trigger>
              <Select.Popover>
                <ListBox>
                  <ListBox.Item id="Wedding Catering" textValue="Wedding Catering">
                    Wedding Catering
                    <ListBox.ItemIndicator />
                  </ListBox.Item>
                  <ListBox.Item id="Corporate Catering" textValue="Corporate Catering">
                    Corporate Catering
                    <ListBox.ItemIndicator />
                  </ListBox.Item>
                  <ListBox.Item id="Birthday Party" textValue="Birthday Party">
                    Birthday Party
                    <ListBox.ItemIndicator />
                  </ListBox.Item>
                  <ListBox.Item id="Family Event" textValue="Family Event">
                    Family Event
                    <ListBox.ItemIndicator />
                  </ListBox.Item>
                </ListBox>
              </Select.Popover>
            </Select>

            {/* <Select
              value={packageData.visibility}
              onChange={(val) => handlePackageChange("visibility", val)}
              className="w-full"
            >
              <Label className={labelClass}>Visibility</Label>
              <Select.Trigger className={fieldWrapperClass}>
                <Select.Value />
                <Select.Indicator />
              </Select.Trigger>
              <Select.Popover>
                <ListBox>
                  <ListBox.Item id="Published" textValue="Published">
                    Published
                    <ListBox.ItemIndicator />
                  </ListBox.Item>
                  <ListBox.Item id="Draft" textValue="Draft">
                    Draft
                    <ListBox.ItemIndicator />
                  </ListBox.Item>
                  <ListBox.Item id="Hidden" textValue="Hidden">
                    Hidden
                    <ListBox.ItemIndicator />
                  </ListBox.Item>
                </ListBox>
              </Select.Popover>
            </Select> */}

          </div>

          {/* Price & Minimum Guests */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* <TextField
              value={packageData.pricePerPerson}
              onChange={(val) => handlePackageChange("pricePerPerson", val)}
              className="w-full"
            >
              <Label className={labelClass}>Price per person ($)</Label>
              <Input className={fieldWrapperClass} />
            </TextField> */}
             <TextField name="pricePerPerson" isRequired>
              <Label>Price per person ($)  </Label>
              <Input
                type="number"
                placeholder="100"
                className="rounded-2xl placeholder:text-slate-400 w-full text-center"
              />
              <FieldError />
            </TextField>
{/* 
            <TextField
              value={packageData.minGuests}
              onChange={(val) => handlePackageChange("minGuests", val)}
              className="w-full"
            >
              <Label className={labelClass}>Minimum guests</Label>
              <Input className={fieldWrapperClass} />
            </TextField> */}
            <TextField name="minGuests" isRequired>
              <Label> Minimum guests </Label>
              <Input
                type="number"
                placeholder="10"
                className="rounded-2xl placeholder:text-slate-400 w-full text-center"
              />
              <FieldError />
            </TextField>

          </div>

          {/* Package image URL */}
          <TextField
            value={packageData.packageImage}
            onChange={(val) => handlePackageChange("packageImage", val)}
            className="w-full"
          >
            <Label className={labelClass}>Package image URL</Label>
            <Input className={fieldWrapperClass} placeholder="https://..." />
          </TextField>

          {/* Additional Information */}
          {/* <TextField
            value={packageData.additionalInfo}
            onChange={(val) => handlePackageChange("additionalInfo", val)}
            className="w-full"
          >
            <Label className={labelClass}>Additional Information</Label>
            <TextArea className={`${fieldWrapperClass} min-h-[72px]`} />
          </TextField> */}
        </div>

        {/* Included Menu Section */}
        <div className="mt-8">
          <h2 className="text-xl font-serif font-bold text-gray-900 mb-4">
            Included menu
          </h2>

          <div className="space-y-4">
            {menuItems.map((item, index) => (
              <fieldset
                key={item.id}
                className="relative border border-gray-300 rounded-xl p-4 pt-5 bg-[#f6f4ef]"
              >
                <legend className="text-xs font-semibold text-gray-800 px-1.5 ml-2">
                  Menu Item {index + 1}
                </legend>

                <div className="space-y-3">
                  {/* Item name */}
                  <TextField
                    value={item.menuName}
                    onChange={(val) =>
                      handleMenuItemChange(item.id, "menuName", val)
                    }
                    className="w-full"
                  >
                    <Label className={labelClass}>Item name</Label>
                    <Input className={fieldWrapperClass} />
                  </TextField>

                  {/* Food category */}
                  <Select
                    value={item.foodCategory}
                    onChange={(val) =>
                      handleMenuItemChange(item.id, "foodCategory", val)
                    }
                    className="w-full"
                  >
                    <Label className={labelClass}>Food category</Label>
                    <Select.Trigger className={fieldWrapperClass}>
                      <Select.Value />
                      <Select.Indicator />
                    </Select.Trigger>
                    <Select.Popover>
                      <ListBox>
                        <ListBox.Item id="Main Course" textValue="Main Course">
                          Main Course
                          <ListBox.ItemIndicator />
                        </ListBox.Item>
                        <ListBox.Item id="Appetizer" textValue="Appetizer">
                          Appetizer
                          <ListBox.ItemIndicator />
                        </ListBox.Item>
                        <ListBox.Item id="Dessert" textValue="Dessert">
                          Dessert
                          <ListBox.ItemIndicator />
                        </ListBox.Item>
                        <ListBox.Item id="Beverage" textValue="Beverage">
                          Beverage
                          <ListBox.ItemIndicator />
                        </ListBox.Item>
                        <ListBox.Item id="Side Dish" textValue="Side Dish">
                          Side Dish
                          <ListBox.ItemIndicator />
                        </ListBox.Item>
                      </ListBox>
                    </Select.Popover>
                  </Select>

                  {/* Short description */}
                  <TextField
                    value={item.menuDescription}
                    onChange={(val) =>
                      handleMenuItemChange(item.id, "menuDescription", val)
                    }
                    className="w-full"
                  >
                    <Label className={labelClass}>Short description</Label>
                    <Input className={fieldWrapperClass} />
                  </TextField>

                  {/* Image URL */}
                  {/* <TextField
                    value={item.imageUrl}
                    onChange={(val) =>
                      handleMenuItemChange(item.id, "imageUrl", val)
                    }
                    className="w-full"
                  >
                    <Label className={labelClass}>Image URL (optional)</Label>
                    <Input className={fieldWrapperClass} />
                  </TextField> */}

                  {/* Remove Button */}
                  <div className="pt-1">
                    <Button
                      type="button"
                      variant="bordered"
                      size="sm"
                      onPress={() => handleRemoveMenuItem(item.id)}
                      className="border-gray-300 bg-white text-gray-800 rounded-lg font-medium text-xs h-9 px-3 w-fit"
                    >
                      Remove Item {index + 1}
                    </Button>
                  </div>
                </div>
              </fieldset>
            ))}
          </div>

          {/* + Add menu item button */}
          <div className="mt-4">
            <Button
              type="button"
              variant="bordered"
              onPress={handleAddMenuItem}
              className="border-gray-300 bg-white text-gray-800 rounded-lg font-medium text-xs h-9 px-3 w-fit"
            >
              + Add menu item
            </Button>
          </div>
        </div>

        {/* Save Package Button */}
        <div className="mt-6">
          <Button
            type="submit"
            className="w-full bg-[#1b362c] hover:bg-[#142920] text-white font-semibold rounded-lg h-11 text-sm"
          >
            Save package
          </Button>
        </div>
      </form>
    </div>
  );
}