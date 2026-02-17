import { Category } from '@/Interfaces/productinterface';
import Image from 'next/image';
import React from 'react';

interface CategoriesResponse {
  data: Category[];
}

export default async function CategoriesPage() {
  const response = await fetch('https://ecommerce.routemisr.com/api/v1/categories');
  const { data: categories }: CategoriesResponse = await response.json();

  return (
    <div className="bg-white min-h-screen py-10 px-4">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-black mb-12 uppercase tracking-widest text-center">Categories</h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {categories.map((category) => (
            <div
              key={category._id}
              className="relative aspect-[3/4] rounded-2xl overflow-hidden group border border-gray-100 cursor-pointer shadow-sm hover:shadow-xl transition-all duration-500"
            >
              {/* Background Image */}
              <Image
                src={category.image}
                alt={category.name}
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-700"
              />
              
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500" />

              {/* Content */}
              <div className="absolute inset-x-0 bottom-0 p-8 flex flex-col items-center justify-end text-center">
                <h3 className="text-white text-xl font-bold uppercase tracking-widest mb-2 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  {category.name}
                </h3>
                <div className="h-1 w-0 bg-[#B43C36] group-hover:w-16 transition-all duration-500 rounded-full" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
