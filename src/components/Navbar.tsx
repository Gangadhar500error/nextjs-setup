"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { Menu, X, Lock, ArrowRight, MessageSquare } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";
// All modals handled globally by ContactFab; navbar only dispatches open events

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  const links = [
    { href: "/lms", label: "LMS" },
    { href: "/admissions", label: "Admissions" },
    { href: "/resources", label: "Resources" },
    { href: "/about", label: "About Us" },
    { href: "/blog", label: "Blog" },
    { href: "/results", label: "Results" },
  ];

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? "border-b border-black/10 bg-white/90 backdrop-blur" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between ">
        {/* Left: Logo */}
        <Link href="/" className="flex items-center gap-3">
          <div className="relative h-14 w-40 md:w-48">
            <Image
              src="/assets/logo-new.png"
              alt="Leads Conqr"
              fill
              priority
              className="object-contain"
            />
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className={`hidden items-center gap-8 text-base font-medium lg:flex transition-colors ${
          scrolled ? "text-zinc-700" : "text-white"
        }`}>
          {links.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className={`transition-colors ${
                pathname === link.href
                  ? "text-orange-500"
                  : scrolled
                  ? "text-zinc-700 hover:text-orange-500"
                  : "text-gray-800 hover:text-orange-500"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Desktop CTA Buttons */}
        <div className="hidden items-center gap-3 lg:flex">
        
          <button
            aria-label="Free Demo"
            onClick={() => window.dispatchEvent(new Event("open-contact-modal"))}
            className="rounded-lg bg-purple-600 px-5 py-2 text-base font-semibold text-white shadow-sm hover:opacity-90 transition-opacity"
          >
            Free Demo
          </button>
          <Link
            href="/signin"
            className="flex items-center gap-2 rounded-md bg-orange-500 px-5 py-2 text-base font-semibold text-white shadow-sm hover:bg-orange-600 transition-colors"
            onClick={(e) => { e.preventDefault(); router.push("/signin"); }}
          >
            <Lock className="h-4 w-4" />
            <span>Signin</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          aria-label="Toggle menu"
          className="inline-flex items-center justify-center rounded-md border border-black/10 p-2 lg:hidden"
          onClick={() => setOpen((prev) => !prev)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Menu Panel */}
      {open && (
        <div className="lg:hidden">
          <div className="mx-auto max-w-6xl px-4 pb-4 sm:px-6">
            <nav className="flex flex-col gap-2 border-t border-black/10 pt-4 text-sm font-medium text-zinc-700">
              {links.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className={`rounded-md px-1 py-2 transition-colors hover:bg-black/5 ${
                    pathname === link.href ? "text-orange-500" : "text-zinc-700 hover:text-orange-500"
                  }`}
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
              <div className="mt-3 flex gap-2">
                <button
                  aria-label="Contact"
                  onClick={() => { window.dispatchEvent(new Event("open-contact-modal")); setOpen(false); }}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-md border border-black/10 px-5 py-2 text-sm font-semibold text-zinc-700 hover:text-orange-500"
                >
                  <MessageSquare className="h-4 w-4" /> Contact
                </button>
                <button
                  className="flex-1 rounded-full bg-purple-600 px-5 py-2 text-center text-sm font-semibold text-white shadow-sm hover:opacity-90 transition-opacity"
                  onClick={() => { window.dispatchEvent(new Event("open-contact-modal")); setOpen(false); }}
                >
                  Free Demo
                </button>
                <Link
                  href="/signin"
                  className="flex flex-1 items-center justify-center gap-2 rounded-md bg-orange-500 px-5 py-2 text-sm font-semibold text-white shadow-sm hover:bg-orange-600 transition-colors"
                  onClick={(e) => { e.preventDefault(); setOpen(false); router.push("/signin"); }}
                >
                  <Lock className="h-4 w-4" />
                  <span>Signin</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </nav>
          </div>
        </div>
      )}
      {/* No modal here - ContactFab owns the single center modal */}
    </header>
  );
}


