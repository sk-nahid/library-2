'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-indigo-600 text-white shadow-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo / Brand */}
          <Link href="/" className="text-2xl font-bold">
            📚 MyLibrary
          </Link>

          {/* Desktop Links */}
          <div className="hidden md:flex space-x-6">
            <Link href="/" className="hover:text-gray-200">Home</Link>
            <Link href="/books" className="hover:text-gray-200">Books</Link>
            <Link href="/add-books" className="hover:text-gray-200">Add Books</Link>
            <Link href="/about" className="hover:text-gray-200">About</Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden inline-flex items-center justify-center p-2 rounded-md hover:bg-indigo-500 focus:outline-none"
          >
            <span className="sr-only">Open main menu</span>
            {/* Simple hamburger icon */}
            <svg className="h-6 w-6" stroke="currentColor" fill="none" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu Links */}
      {isOpen && (
        <div className="md:hidden px-2 pb-3 space-y-1">
          <Link href="/" className="block py-2 px-3 rounded hover:bg-indigo-500">Home</Link>
          <Link href="/books" className="block py-2 px-3 rounded hover:bg-indigo-500">Books</Link>
          <Link href="/add-books" className="block py-2 px-3 rounded hover:bg-indigo-500">Add Books</Link>
          <Link href="/about" className="block py-2 px-3 rounded hover:bg-indigo-500">About</Link>
        </div>
      )}
    </nav>
  );
}
