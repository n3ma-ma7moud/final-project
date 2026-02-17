import { Brand } from '@/Interfaces/productinterface';
import Image from 'next/image';
import React from 'react';

interface BrandsResponse {
  data: Brand[];
}

export default async function BrandsPage() {
  const response = await fetch('https://ecommerce.routemisr.com/api/v1/brands');
  const { data: brands }: BrandsResponse = await response.json();

  return (
    <div className="bg-white min-h-screen py-10 px-4">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-2xl font-bold text-black mb-10 text-left">Brands</h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {brands.map((brand) => (
            <div
              key={brand._id}
              className="bg-white border border-gray-100 rounded-xl p-8 flex flex-col items-center justify-center h-64 hover:shadow-lg transition-shadow duration-300 group cursor-pointer"
            >
              <div className="relative w-full h-32 mb-6">
                <Image
                  src={brand.image}
                  alt={brand.name}
                  fill
                  className="object-contain group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <span className="text-sm font-medium text-gray-600 mt-2">{brand.name}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
