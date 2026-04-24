import React from "react";
import Hero from "./Hero";
import LeftSection from "./LeftSection";
import RightSection from "./RightSection";
import Universe from "./Universe"; // Sirf ek hi import kafi hai

function ProductPage() {
  return (
    <>
      <Hero />
      <LeftSection
        imageUrl="media/images/kite.png" // Path fix kiya
        productName="Kite"
        productDescription="Our ultra-fast flagship trading platform..."
        // ... baki props
      />
      <RightSection
        imageUrl="media/images/console.png" // Path fix kiya
        productName="Console"
        productDescription="The central dashboard..."
        // ... baki props
      />
      {/* ... baki components */}
      <Universe />
    </>
  );
}

export default ProductPage;