import { ProductsResponse } from '@/Interfaces/productinterface'
import React from 'react'
import Image from "next/image";
import Link from "next/link";

import {
  Card,
} from "@/components/ui/card"
import { Heart, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default async function Products() {
  const response = await fetch('https://ecommerce.routemisr.com/api/v1/products');
  const data: ProductsResponse = await response.json();

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {data.data.map((product) => (
          <div key={product.id} className="h-full">
            <Card className="flex flex-col h-full bg-white border border-gray-100 rounded-[2rem] p-4 shadow-none hover:shadow-md transition-shadow gap-0">
              <Link href={'/products/' + product.id} className="flex-grow flex flex-col gap-3">
                <div className="relative w-full aspect-[4/5] overflow-hidden rounded-2xl bg-gray-50 flex items-center justify-center p-2">
                  <Image
                    src={product.imageCover}
                    alt={product.title}
                    width={500}
                    height={600}
                    className="object-contain w-full h-full mix-blend-multiply transition-transform hover:scale-110 duration-500"
                  />
                </div>

                <div className="flex flex-col gap-1 px-1">
                  <span className="text-[10px] text-gray-400 font-medium tracking-tight">
                    {product.brand.name}
                  </span>
                  <h3 className="text-sm font-bold text-black line-clamp-2 leading-tight min-h-[2.5rem]">
                    {product.title}
                  </h3>
                  <span className="text-[10px] text-gray-400 font-medium italic">
                    {product.category.name}
                  </span>

                  <div className="flex items-center gap-1 mt-1">
                    <div className="flex gap-0.5">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          size={12}
                          className={i < Math.floor(product.ratingsAverage)
                            ? "text-yellow-400 fill-yellow-400"
                            : "text-gray-200 fill-gray-200"}
                        />
                      ))}
                    </div>
                    <span className="text-[10px] text-gray-400 font-medium ml-1">
                      ({product.ratingsQuantity || 0})
                    </span>
                  </div>

                  <p className="text-lg font-bold text-black mt-2">
                    EGP {product.price.toLocaleString()}
                  </p>
                </div>
              </Link>

              <div className="flex items-center gap-2 mt-4 px-0.5 pb-0.5">
                <Button className="flex-grow bg-[#141414] hover:bg-black text-white rounded-xl py-6 flex items-center justify-center gap-2 text-sm font-semibold transition-all shadow-sm active:scale-95">
                  <span className="text-base">🛒</span>
                  Add To Cart
                </Button>
                <button className="p-3.5 border border-gray-100 rounded-xl hover:bg-gray-50 transition-colors group">
                  <Heart size={18} className="text-black group-hover:fill-red-500 group-hover:text-red-500 transition-colors" />
                </button>
              </div>
            </Card>
          </div>
        ))}
      </div>
    </div>
  );
}
