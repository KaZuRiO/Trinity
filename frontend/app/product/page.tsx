'use client'

import React, { useEffect, useState } from "react";
import { FullTable } from "@/components/tableProduct";
import { getAllProducts } from "@/services/productServices";
import { getAllBrands } from "@/services/brandServices";
import { getAllCategories } from "@/services/categoryServices";
import { ProductType, CategoryType, BrandType } from "@/types";

const columns = [
  { name: "ID", uid: "id", sortable: true },
  { name: "PICTURE", uid: "picture", sortable: true },
  { name: "NAME", uid: "name", sortable: true },
  { name: "PRICE", uid: "price", sortable: true },
  { name: "QUANTITY", uid: "quantityInStock" },
  { name: "CATEGORY", uid: "category" },
  { name: "BRAND", uid: "brand" },
  { name: "BARCODE", uid: "barcode" },
  { name: "ACTIONS", uid: "actions" },
];
const invisibleColumns = [
  "id",
  "name",
  "picture",
  "quantityInStock",
  "price",
  "actions",
];

export default function ProductPage() {
  const [product, setProduct] = useState<ProductType[]>([]);
  const [categories, setCategory] = useState<CategoryType[]>([]);
  const [brand, setBrand] = useState<BrandType[]>([]);

  useEffect(() => {
    async function fetchData() {
      const [resultProducts, resultCategories, resultBrand] = await Promise.all([getAllProducts(), getAllCategories(), getAllBrands()]);
      setProduct(resultProducts);
      setCategory(resultCategories);
      setBrand(resultBrand);
    }
    fetchData();
  }, []);

  return (
    <div>
      <FullTable elementProducts={product} elementCategories={categories} elementBrands={brand} invisibleColumns={invisibleColumns} columns={columns} setProduct={setProduct}/>
    </div>
  );
}
