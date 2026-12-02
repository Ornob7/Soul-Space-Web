"use client";

import Image from "next/image";
import Link from "next/link";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaYoutube,
} from "react-icons/fa";

import logo from "../../public/footerlogo.png";
import { inter } from "./fonts/fonts";
import { FooterContactInfo } from "@/types";

// ─── Types ────────────────────────────────────────────────────────────────────

interface FooterGeneralProps {
  data: FooterContactInfo;
}

// ─── Helpers ──────────────────────────────────────────────────────────────────

/** Guarantees the number is displayed with a leading `+` prefix. */
function formatPhone(raw: string): string {
  return raw.startsWith("+") ? raw : `+88 ${raw}`;
}

// ─── Static nav config (no reason to rebuild this array on every render) ──────

const EXPLORE_LINKS = [
  { label: "Homepage", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Our Experts", href: "/experts" },
] as const;

const RESOURCE_LINKS = [
  { label: "Courses", href: "/courses" },
  { label: "Blog", href: "/blogs" },
  { label: "Test & Games", href: "/testAndGames" },
] as const;

const LEGAL_LINKS = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms of Service", href: "/terms" },
] as const;

// ─── Component ────────────────────────────────────────────────────────────────

export default function FooterGeneral({ data }: FooterGeneralProps) {
  const phone = formatPhone(data.contactNumber);

  const socialIcons = [
    { id: "facebook", icon: <FaFacebookF />, href: data.facebookLink },
    { id: "instagram", icon: <FaInstagram />, href: data.instagramLink },
    { id: "linkedin", icon: <FaLinkedinIn />, href: data.linkedinLink },
    { id: "youtube", icon: <FaYoutube />, href: data.youtubeLink },
  ] as const;

  return (
    <footer className="py-12 bg-white overflow-hidden relative z-10">
      <div className="container">
        {/* ── Top row ─────────────────────────────────────────────────────── */}
        <div className="flex flex-col lg:flex-row justify-between pb-14 border-b border-black/10 gap-8 lg:gap-0">
          {/* Logo */}
          <div>
            <Image src={logo} alt="Soulspace logo" priority />
          </div>

          {/* Nav columns */}
          <nav
            aria-label="Footer navigation"
            className={`${inter.className} flex flex-wrap gap-8 lg:gap-10 text-[#01292D]`}
          >
            {/* Explore */}
            <div className="flex flex-col">
              <p className="text-base font-semibold">Explore</p>
              <ul className="text-sm font-normal space-y-3 mt-4 list-none p-0">
                {EXPLORE_LINKS.map(({ label, href }) => (
                  <li key={href}>
                    <Link href={href} className="hover:underline">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Resource */}
            <div className="flex flex-col">
              <p className="text-base font-semibold">Resource</p>
              <ul className="text-sm font-normal space-y-3 mt-4 list-none p-0">
                {RESOURCE_LINKS.map(({ label, href }) => (
                  <li key={href}>
                    <Link href={href} className="hover:underline">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div className="flex flex-col">
              <p className="text-base font-semibold">Contact</p>
              <address className="not-italic text-sm font-normal space-y-3 mt-4">
                <p>{phone}</p>
                <p>
                  <a href={`mailto:${data.email}`} className="hover:underline">
                    {data.email}
                  </a>
                </p>
                <p>{data.address}</p>
              </address>
            </div>
          </nav>
        </div>

        {/* ── Bottom row ──────────────────────────────────────────────────── */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 md:gap-0 mt-6">
          {/* Copyright + legal links */}
          <div
            className={`${inter.className} text-[#01292D] flex flex-col md:flex-row items-center text-sm font-normal gap-6`}
          >
            <p>© {new Date().getFullYear()} Soulspace. All rights reserved.</p>
            {LEGAL_LINKS.map(({ label, href }) => (
              <Link
                key={href}
                href={href}
                className="underline hover:no-underline"
              >
                {label}
              </Link>
            ))}
          </div>

          {/* Social icons */}
          <div className="flex gap-4" aria-label="Social media links">
            {socialIcons.map(({ id, icon, href }) => (
              <a
                key={id}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={id.charAt(0).toUpperCase() + id.slice(1)}
                className="w-7 h-7 flex items-center justify-center rounded-full
                           bg-[#2BB673] text-white text-xl
                           shadow-md hover:shadow-lg
                           transition-transform duration-200 hover:scale-105"
              >
                {icon}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
