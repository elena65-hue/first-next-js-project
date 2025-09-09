"use client";
import React from 'react';
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const packages = [
  {
    id: 1,
    title: "Balloon Tour",
    location: "Hot Air Balloon",
    rating: 4.2,
    price: "$50.0",
    image: "/traveling-with-off-road-car.jpg",
  },
  {
    id: 2,
    title: "Ottoman Cave Suites",
    location: "Professional Point | Night",
    rating: 4.8,
    price: "$132.8",
    image: "/cittyscape-pas-de-la-casa-encamp-andorra.jpg",
  },
  {
    id: 3,
    title: "Horse Riding",
    location: "Horse Riding | 2h",
    rating: 4.7,
    price: "$80.0",
    image: "/sunrise-deogyusan-mountains-covered-with-snow-winter-south-korea.jpg",
  },
  {
    id: 4,
    title: "Horse Riding",
    location: "Horse Riding | 2h",
    rating: 4.7,
    price: "$80.0",
    image: "/sunrise-deogyusan-mountains-covered-with-snow-winter-south-korea.jpg",
  },
  {
    id: 5,
    title: "Ottoman Cave Suites",
    location: "Professional Point | Night",
    rating: 4.8,
    price: "$132.8",
    image: "/cittyscape-pas-de-la-casa-encamp-andorra.jpg",
  },
];

function StarRating({ rating }) {
  const fullStars = Math.floor(rating);
  const halfStar = rating - fullStars >= 0.5;
  const emptyStars = 5 - fullStars - (halfStar ? 1 : 0);

  return (
    <div className="flex items-center space-x-1 text-yellow-400">
      {[...Array(fullStars)].map((_, i) => (
        <svg key={`full-${i}`} className="w-4 h-4 fill-current" viewBox="0 0 20 20">
          <path d="M10 15l-5.878 3.09 1.123-6.545L.49 6.91l6.561-.955L10 0l2.949 5.955 6.561.955-4.755 4.635 1.123 6.545z"/>
        </svg>
      ))}
      {halfStar && (
        <svg className="w-4 h-4 fill-current" viewBox="0 0 20 20">
          <defs>
            <linearGradient id="half-grad">
              <stop offset="50%" stopColor="currentColor" />
              <stop offset="50%" stopColor="transparent" />
            </linearGradient>
          </defs>
          <path fill="url(#half-grad)" d="M10 15l-5.878 3.09 1.123-6.545L.49 6.91l6.561-.955L10 0l2.949 5.955 6.561.955-4.755 4.635 1.123 6.545z"/>
        </svg>
      )}
      {[...Array(emptyStars)].map((_, i) => (
        <svg key={`empty-${i}`} className="w-4 h-4 fill-gray-300" viewBox="0 0 20 20">
          <path d="M10 15l-5.878 3.09 1.123-6.545L.49 6.91l6.561-.955L10 0l2.949 5.955 6.561.955-4.755 4.635 1.123 6.545z"/>
        </svg>
      ))}
    </div>
  );
}

export default function About() {
  return (
    <section className="mx-auto px-6 md:px-20 py-10">
      <div className="flex flex-col md:flex-row items-center gap-8">
        {/* Left side image */}
        <div className="md:w-1/2">
          <img
            src="/sun-rise.jpg"
            alt="Hot Air Balloons"
            className="rounded-lg shadow-lg w-full object-cover max-h-[800px]"
          />
        </div>

        {/* Right side content */}
        <div className="md:w-1/2 flex flex-col">
          <h2 className="text-3xl font-extrabold mb-4 uppercase tracking-wide">
            Explore Cappadocia with us
          </h2>
          <p className="text-gray-700 mb-8">
            We are an online based travel company allowing us to keep our prices
            competitive. We will take care of the booking process for you from
            start to finish.
          </p>

          {/* Packages slider using Swiper */}
          <Swiper
            modules={[Navigation, Pagination, Autoplay]}
            spaceBetween={20}
            slidesPerView={1}
            navigation
            pagination={{ clickable: true }}
            autoplay={{ delay: 3000 }}
            breakpoints={{
              640: { slidesPerView: 1 },
              768: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
            className="w-full"
          >
            {packages.map((pkg) => (
              <SwiperSlide key={pkg.id}>
                <div className="bg-white rounded-lg shadow-md p-4">
                  <img
                    src={pkg.image}
                    alt={pkg.title}
                    className="rounded-md mb-3 h-32 w-full object-cover"
                  />
                  <h3 className="font-semibold text-lg">{pkg.title}</h3>
                  <p className="text-sm text-gray-500">{pkg.location}</p>
                  <StarRating rating={pkg.rating} />
                  <p className="mt-2 font-bold">{pkg.price}</p>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
}
