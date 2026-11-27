"use client";
import React, { useState } from "react";

/**
 * A component representing a single product card.
 * @param {object} props - The properties passed to the component.
 * @param {object} props.product - The product data to display in the card.
 * @returns A JSX element representing the product card.
 */
export default function ProductCard(props: any) {
  // Extract the product data from props
  const prod = props.product;

  // State to keep track of the selected product
  const [selectedProduct, setSelectedProduct] = useState<any>({});

  /**
   * Handles the selection of a product.
   * Logs the selected product to the console and updates the state.
   */
  const selectProd = () => {
    console.log("Selecting prod:", prod);
    setSelectedProduct(prod);
  };

  return (
    <div
      onClick={selectProd}
      style={{
        border:
          selectedProduct.id === prod.id
            ? "2px solid #d97706"
            : "1px solid #ddd",
        padding: "12px",
        marginBottom: "10px",
        borderRadius: "8px",
        cursor: "pointer",
        backgroundColor: "#fff",
        display: "flex",
        alignItems: "center",
        gap: "14px",
      }}
    >
      {/* Display the product image */}
      <img src={prod.image} width={50} alt={prod.title} />

      {/* Display the product title */}
      <span>{prod.title}</span>
    </div>
  );
}