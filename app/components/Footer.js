"use client";

import React from 'react';
import Link from 'next/link';
import { FaFacebookF, FaInstagram, FaTwitter } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-[var(--color-primary)] text-[var(--color-text)] py-10 px-4 mt-8">
      <div className="container mx-auto  ">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 py-6 ">
          <div>
            <h3 className="text-xl font-bold mb-2 text-white">My App</h3>
            <p className="text-sm max-w-xs text-white ">A sample Next.js application with global colors A sample Next.js application with global colors.A sample Next.js application with global colors.</p>
          </div>
          <div>
            <h3 className="text-xl font-bold mb-2 text-white">Links</h3>
            <ul className="space-y-1">
            <li className="list-none"><Link className="text-white hover:text-[var(--color-accent)]"  href="#">Home</Link></li>
           <li className="list-none"><Link className="text-white hover:text-[var(--color-accent)]"  href="#">About</Link></li>
           <li className="list-none"><Link className="text-white hover:text-[var(--color-accent)]"  href="#">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-xl font-bold mb-2 text-white">Follow Us</h3>
            <ul className="space-x-2 flex ">
              <li><Link className="text-white  hover:text-[var(--color-accent)]"  href="#"><FaFacebookF size={20} /></Link></li>
              <li><Link className="text-white  hover:text-[var(--color-accent)]"  href="#"><FaInstagram size={20} /></Link></li>
            </ul>
          </div>
        </div>
        <div className="text-center mt-4 pt-7 border-t border-[var(--color-secondary)]">
          <p className="text-sm  text-white">&copy; 2023 My App. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
