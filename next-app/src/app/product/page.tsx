import React from "react";
import ProductCard from "../components/productcard/page";


async function getProducts() {
  try {
    const response = await fetch("https://fakestoreapi.com/products", {
      cache: "no-store",
    });

    const contentType = response.headers.get("content-type");
    if (!response.ok || !contentType?.includes("application/json")) {
      throw new Error("Blocked or non-JSON response");
    }

    return await response.json(); // Convert response to JSON
  } catch (error) {
    console.error("Error fetching products:", error);
    return [
      {
        id: 1,
        title: "Fjallraven - Foldsack No. 1 Backpack",
        image: "https://placehold.co",
      },
      {
        id: 2,
        title: "Mens Casual Premium Slim Fit T-Shirts",
        image: "https://placehold.co",
      },
      {
        id: 3,
        title: "Mens Cotton Jacket",
        image: "https://placehold.co",
      },
    ];
  }
}


export default async function Products() {
  console.log("Products page executed");

 
  const products = await getProducts();

  return (
    <div style={{ maxWidth: "800px", margin: "30px auto", padding: "0 20px" }}>
      <h3 style={{ marginBottom: "16px" }}>Product List</h3>
      <div>
        {products.map((p: any) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  );
}