"use client";

import React from "react";
import { FaHiking, FaCar, FaBus, FaHotel, FaPaperPlane } from "react-icons/fa";

const services = [
  {
    id: 1,
    title: "Paragliding",
    icon: <FaPaperPlane size={24} className="text-[var(--color-primary)]" />,
    image: "/para.jpg",
    description: "Experience the thrill of flying with our paragliding service.",
  },
  {
    id: 2,
    title: "Tracking",
    icon: <FaHiking size={24} className="text-[var(--color-primary)]" />,
    image: "/traking.jpg",
    description: "Explore scenic trails with our guided tracking tours.",
  },
  {
    id: 3,
    title: "Car Booking",
    icon: <FaCar size={24} className="text-[var(--color-primary)]" />,
    image: "/texi.jpg",
    description: "Convenient car booking service for your travel needs.",
  },
  {
    id: 4,
    title: "Bus Booking",
    icon: <FaBus size={24} className="text-[var(--color-primary)]" />,
    image: "/volvo.jpg",
    description: "Affordable and reliable bus booking options.",
  },
  {
    id: 5,
    title: "Hotel Booking",
    icon: <FaHotel size={24} className="text-[var(--color-primary)]" />,
    image: "/hotel.jpg",
    description: "Find and book the best hotels at great prices.",
  },
];

export default function Services() {
  return (
    <section className="max-w-5xlw  mx-auto px-6 md:px-20 py-10">
     <div className="container mx-auto  ">
      <h2 className="text-3xl font-extrabold mb-6">Our Services</h2>
      <div className="flex justify-between gap-6">
        {services.map(({ id, title, icon, description, image }) => (
          <div key={id} className="flex flex-col items-center text-center max-w-xs">
            <div className="relative w-50 h-58 p-4 rounded-[119px/140px] overflow-hidden bg-gray-100 flex flex-col justify-center items-center">
              <div className="absolute bottom-4 bg-white rounded-full p-3 shadow-lg">
                {icon}
              </div>
              <img
                src={image}
                alt={title}
                className="w-122 h-115 object-fill  rounded-[121px/140px]"
              />
            </div>
            <h3 className="mt-4 font-semibold text-lg">{title}</h3>
            <p className="text-gray-600 text-sm mt-1">{description}</p>
          </div>
        ))}
      </div>
      </div>
    </section>
  );
}
