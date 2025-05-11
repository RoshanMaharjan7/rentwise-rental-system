"use client";
import Image from "next/image";

import React from "react";

const properties = [
  {
    id: 1,
    title: "Modern Apartment in Downtown",
    location: "Townplan, Lubhu, Lalitpur, Nepal",
    beds: 2,
    baths: 1,
    size: "850ft²",
    price: "$1800/mo",
    rating: 4.5,
    reviews: 684,
  },
  {
    id: 2,
    title: "Modern Apartment in Downtown",
    location: "Townplan, Lubhu, Lalitpur, Nepal",
    beds: 2,
    baths: 1,
    size: "850ft²",
    price: "$1800/mo",
    rating: 4.5,
    reviews: 684,
  },
  {
    id: 3,
    title: "Modern Apartment in Downtown",
    location: "Townplan, Lubhu, Lalitpur, Nepal",
    beds: 2,
    baths: 1,
    size: "850ft²",
    price: "$1800/mo",
    rating: 4.5,
    reviews: 684,
  },
  {
    id: 4,
    title: "Modern Apartment in Downtown",
    location: "Townplan, Lubhu, Lalitpur, Nepal",
    beds: 2,
    baths: 1,
    size: "850ft²",
    price: "$1800/mo",
    rating: 4.5,
    reviews: 684,
  },
  {
    id: 5,
    title: "Modern Apartment in Downtown",
    location: "Townplan, Lubhu, Lalitpur, Nepal",
    beds: 2,
    baths: 1,
    size: "850ft²",
    price: "$1800/mo",
    rating: 4.5,
    reviews: 684,
  },
  {
    id: 6,
    title: "Modern Apartment in Downtown",
    location: "Townplan, Lubhu, Lalitpur, Nepal",
    beds: 2,
    baths: 1,
    size: "850ft²",
    price: "$1800/mo",
    rating: 4.5,
    reviews: 684,
  },
];

const TopChoiceSection = () => {
  return (
    <section className="py-12 bg-gray-100 font-poppins">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-3xl font-semibold text-gray-800 mb-6">
          Top Choices
        </h2>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-20 max-w-6xl mx-auto">
        {properties.map((property) => (
          <div key={property.id} className="bg-white shadow-lg rounded-lg p-5">
            <div className="bg-gray-200 h-40 flex items-center justify-center rounded-lg">
              <img
                src="/placeholder-image.png"
                alt="Property"
                className="w-16 h-16 opacity-50"
              />
            </div>
            <div className="mt-5">
              <div className="flex items-center justify-between">
                <span className="text-xs bg-[#D7EAF4] text-[#457B9D] px-2 py-1 rounded">
                  Apartment
                </span>
                <div className="flex items-center space-x-3">
                  <span className="text-yellow-500 text-sm">
                    ⭐ {property.rating} ({property.reviews})
                  </span>
                  <span className="font-bold text-gray-800 text-lg">
                    {property.price}
                  </span>
                </div>
              </div>
              <h3 className="font-semibold text-gray-900 mt-2 text-lg">
                {property.title}
              </h3>
              <p className="text-sm text-gray-600 flex items-center gap-2">
                <Image
                  src="https://icons.veryicon.com/png/o/miscellaneous/commonly-used-icon-1/location-113.png"
                  alt="Location"
                  width={16}
                  height={16}
                />{" "}
                {property.location}
              </p>
              <div className="flex justify-start text-sm text-gray-600 mt-3 gap-5">
                <span className="flex items-center gap-2">
                  🛏 {property.beds} Beds
                </span>
                <span className="flex items-center gap-2">
                  🛁 {property.baths} Bath
                </span>
                <span className="flex items-center gap-2">
                  📏 {property.size}
                </span>
              </div>
              <button className="w-full mt-5 bg-[#457B9D] text-white py-2 rounded hover:bg-[#365f7d]">
                View Details
              </button>
            </div>
          </div>
        ))}
      </div>
      <div className="text-center mt-10">
        <button className="px-6 py-2 text-[#457B9D] border border-[#457B9D] rounded-full hover:bg-[#457B9D] hover:text-white flex items-center mx-auto">
          🔍 View all Properties
        </button>
      </div>
    </section>
  );
};

export default TopChoiceSection;
