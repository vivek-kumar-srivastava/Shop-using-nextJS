'use client'
import Link from "next/link";


export default function Home() {
 
  return (
    <div className=" items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20 font-[family-name:var(--font-geist-sans)]">
    
     <h1 className="text-9xl m-3">
      Welcome To ShopLift
     </h1>
     <h2 className=" m-7 text-5xl">Click Below To See products</h2>
     <center>
 <Link className="text-2xl border-2 rounded-2xl p-3 border-white" href="/items">Products</Link>
     </center>
    

    </div>
  );
}
