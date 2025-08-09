"use client";
import Image from "next/image";
import Link from "next/link";
import useSWR from "swr";
import { useState, useEffect } from "react";

const fetcher = async () => {
  const res = await fetch("https://fakestoreapi.com/products");
  const data = await res.json();
  return data;
};

const images = [
  "https://ichef.bbci.co.uk/ace/standard/1920/cpsprodpb/7d9e/live/d25872a0-3537-11ef-bdc5-41d7421c2adf.jpg",
  "https://cdn.shopify.com/s/files/1/0622/9206/6563/files/NEW-FROM-IMAGE-SKINCARE.jpg",
  "https://assets.teenvogue.com/photos/608935ccbfd50693032bb974/16:9/w_2560%2Cc_limit/TeenVoguexWisdomKaye_HEADER.jpg",
  "https://lcci.pk/wp-content/uploads/2021/03/With-The-Advent-Of-Summer-Electronics-Products-Became-Expensive.jpg",
];

export default function fetchdata() {
  const { data, error } = useSWR("products", fetcher);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 2000);
    return () => clearInterval(timer);
  }, []);

  const handleadd = (product) => {
    // Add your cart logic here
    console.log("Added to cart:", product);
    // You can implement cart functionality here
  };

  if (error) return "Error found";
  if (!data) return "loading...";

  return (
    <>
      {/* Header on top */}
      <div className="bg-[#1F1F1F] w-full flex justify-between items-center px-6 py-4">
        <h1 className="text-4xl text-white">Products</h1>
        <Link href="/" className="text-[#BB86FC] text-lg hover:underline">
          Home
        </Link>
      </div>

      {/* Carousel */}
      <div className="w-full flex justify-center bg-[#121212] py-6">
        <div className="relative w-[95%] max-w-7xl overflow-hidden rounded-2xl">
          <div className="w-full h-[500px] relative rounded-2xl">
            <Image
              src={images[current]}
              alt={`Slide ${current + 1}`}
              width={1200}
              height={500}
              className="object-cover w-full h-full rounded-2xl transition-all duration-700"
            />
          </div>
        </div>
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 p-5 rounded-2xl bg-[#1E1E1E]">
        {data.map((product) => {
          return (
            <div
              key={product.id}
              className="border border-[#BB86FC] p-4 rounded-lg shadow-md bg-[#2A2A2A] text-white"
            >
              <ol>
                <center>
                  <Image
                    width="150"
                    alt="products"
                    height="120"
                    src={product.image}
                    className="object-contain h-32"
                  />
                </center>
                <br />
                <li className="text-[#BB86FC] font-semibold">{product.title}</li>
                <li>Price: ${product.price}</li>
                <li>Rating: {product.rating.rate}</li>
                <br />
                <div className="flex gap-2 justify-center">
                  <button className="rounded-lg bg-[#03DAC6] text-black hover:bg-cyan-300 p-2">
                    Buy Now
                  </button>
                  <button 
                    className="rounded-lg bg-[#BB86FC] text-white hover:bg-purple-700 p-2"
                    onClick={() => handleadd(product)}
                  >
                    Add To Cart
                  </button>
                </div>
              </ol>
            </div>
          );
        })}
      </div>
    </>
  );
}