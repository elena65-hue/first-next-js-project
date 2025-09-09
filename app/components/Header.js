"use client";

import React, { useState } from 'react';
import Link from 'next/link';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
<header className="sticky top-0 z-50 bg-[var(--color-primary)] text-[var(--color-text)] p-4">
        <div className="container mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-bold">My App</h1>
          
          {/* Hamburger menu for mobile */}
          <button
            className="md:hidden text-[var(--color-text)]"
            onClick={() => setIsOpen(!isOpen)}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
          
          {/* Desktop navigation */}
          <nav className="hidden md:flex space-x-4">
             <li className="list-none"><Link className="text-white hover:text-[var(--color-accent)]"  href="#">Home</Link></li>
             <li className="list-none"><Link className="text-white hover:text-[var(--color-accent)]"  href="#">About</Link></li>
             <li className="list-none"><Link className="text-white hover:text-[var(--color-accent)]"  href="#">Contact</Link></li>
          </nav>
        </div>
        
        {/* Mobile navigation */}
        {isOpen && (
          <nav className="md:hidden mt-4">
            <ul className="space-y-2">
               <li className="list-none"><Link className="text-white hover:text-[var(--color-accent)]"  href="#">Home</Link></li>
               <li className="list-none"><Link className="text-white hover:text-[var(--color-accent)]"  href="#">About</Link></li>
               <li className="list-none"><Link className="text-white hover:text-[var(--color-accent)]"  href="#">Contact</Link></li>
            </ul>
          </nav>
        )}
      </header>
      
</>
  );
}
