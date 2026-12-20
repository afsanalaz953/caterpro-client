import React, { Suspense } from "react";

import CategoryFilter from "@/components/shared/CategoryFilter";
import SearchProducts from "@/components/shared/SearchProducts";
// import SearchBar from "@/components/shared/SearchBar";
import PackageCard from "@/components/allpackages/PackageCard";

const AllCateringPackagesPage = async ({ searchParams }) => {
  const params = (await searchParams) || {};

  const search =
    typeof params.search === "string" ? params.search.trim() : "";
  const category =
    typeof params.category === "string" ? params.category.trim() : "";

  // 🔧 Build query string for /allpackages
  const qs = new URLSearchParams();
  if (search) qs.set("search", search);
  if (category && category !== "all") qs.set("category", category);

  const packagesUrl = `${
    process.env.NEXT_PUBLIC_SERVER_URL
  }/allpackages${qs.toString() ? `?${qs.toString()}` : ""}`;

  // 🔧 Fetch packages
  let allPackages = [];
  try {
    const res = await fetch(packagesUrl, 
        { cache: "no-store" });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    allPackages = Array.isArray(data) ? data : data?.data ?? [];
    console.log(allPackages, 'allPackages')
  } catch (error) {
    console.error("Failed to load packages", error);
  }

  // 🔧 Fetch categories (for filter chips)
  let categories = [];
  try {
    const catRes = await fetch(
      `${process.env.NEXT_PUBLIC_SERVER_URL}/api/categories`,
      { cache: "no-store" }
    );
    if (!catRes.ok) throw new Error(`HTTP ${catRes.status}`);
    const catData = await catRes.json();
    const raw = Array.isArray(catData) ? catData : catData?.data ?? [];

    categories = [
      ...new Map(
        raw
          .map((c) => {
            if (typeof c === "string") return c.trim();
            return (c?.name ?? c?.category ?? "").trim();
          })
          .filter((name) => name.length > 0)
          .map((name) => [name.toLowerCase(), name])
      ).values(),
    ];
  } catch (err) {
    console.error("Failed to load categories", err);
  }

  // 🔧 Heading text
  const count = allPackages.length;
  const heading =
    search && category
      ? `${count} result${count === 1 ? "" : "s"} for "${search}" in ${category}`
      : search
      ? `${count} result${count === 1 ? "" : "s"} for "${search}"`
      : category
      ? `${count} ${category} package${count === 1 ? "" : "s"}`
      : `${count} packages available for rent`;

  const emptyText =
    search || category
      ? `No package found${search ? ` for "${search}"` : ""}${
          category ? ` in ${category}` : ""
        }.`
      : "No packages found.";

  return (
    <section className="container mx-auto bg-[#142A5E] flex flex-col gap-6 px-4 py-10">
      {/* Header */}
      <div className="flex flex-col gap-1">
        <h1 className="text-3xl font-bold text-[#FFC000]">All Packages</h1>
        <p className="text-muted-foreground">{heading}</p>
      </div>

      {/* Filters */}
      <div className="flex gap-4 md:flex-col md:items-center md:justify-between">
        <Suspense fallback={<div className="h-10 w-full md:w-64" />}>
          <CategoryFilter categories={categories} />
        </Suspense>

        <Suspense fallback={<div className="h-10 w-full md:w-64" />}>
          {/* <SearchBar /> */}
          <SearchProducts />
        </Suspense>
      </div>

      {/* Grid / Empty */}
      {allPackages.length === 0 ? (
        <p className="py-10 text-center text-muted-foreground">{emptyText}</p>
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {allPackages.map((catpackage) => (
            <PackageCard key={catpackage._id} catpackage={catpackage} />
          ))}
        </div>
      )}
    </section>
  );
};

export default AllCateringPackagesPage;