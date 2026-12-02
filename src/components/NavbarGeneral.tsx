"use client";

import logo from "../../public/logo.svg";
import Image from "next/image";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "./ui/navigation-menu";
import Link from "next/link";
import { buttonVariants } from "./ui/button";
import {
  LayoutDashboard,
  LogOut,
  Menu,
  User,
  X,
  ChevronDown,
} from "lucide-react";
import { Separator } from "./ui/separator";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Tooltip, TooltipContent, TooltipTrigger } from "./ui/tooltip";
import { useAuth } from "@/components/providers/authContext";
import { useEffect, useState, useRef } from "react";
import { getImagePath } from "@/lib/getImagePath";

const navLinks = [
  {
    name: "Home",
    href: "/",
  },
  {
    name: "Services",
    href: "/services",
  },
  {
    name: "About",
    href: "/about",
  },
  {
    name: "Experts",
    href: "/experts",
  },
  {
    name: "For Business",
    href: "/business",
  },
  {
    name: "Resources",
    href: "#",
    children: [
      {
        name: "Blog",
        href: "/blogs",
      },
      {
        name: "Courses",
        href: "/courses",
      },
      {
        name: "Test & Games",
        href: "/testAndGames",
      },
    ],
  },
];

const NavbarGeneral = () => {
  const { auth, logout } = useAuth();
  const [mounted, setMounted] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [expandedGroup, setExpandedGroup] = useState<string | null>(null);
  const drawerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Close drawer on outside click
  useEffect(() => {
    if (!mobileOpen) return;
    const handleClick = (e: MouseEvent) => {
      if (drawerRef.current && !drawerRef.current.contains(e.target as Node)) {
        setMobileOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, [mobileOpen]);

  // Prevent body scroll when drawer is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  if (!mounted) return null;

  return (
    <>
      {/* ── Navbar bar ── */}
      <div className="sticky top-6 z-50 px-4">
        <div className="container flex items-center justify-between h-18 px-4 rounded-full bg-[rgba(0,20,22,0.8)] border border-white/20 backdrop-blur-md">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link href="/">
              <Image
                className="w-[140px] h-[34px] sm:w-[160px] sm:h-[40px] md:w-[180px] md:h-[44px]"
                src={logo}
                alt="logo"
              />
            </Link>
          </div>

          {/* Desktop Nav — driven by navLinks */}
          <div className="hidden lg:flex justify-center items-center text-white">
            <NavigationMenu viewport={false}>
              <NavigationMenuList className="gap-1">
                {navLinks.map((link) =>
                  link.children ? (
                    <NavigationMenuItem key={link.name}>
                      <NavigationMenuTrigger className="bg-transparent px-3 py-2 text-sm font-medium text-white/80 hover:text-white hover:bg-transparent data-[state=open]:bg-transparent transition-colors">
                        {link.name}
                      </NavigationMenuTrigger>
                      <NavigationMenuContent className="bg-[#023439]! border border-white/10 rounded-xl overflow-hidden">
                        <ul className="grid w-[180px] py-2 text-white">
                          <li>
                            {link.children.map((child) => (
                              <NavigationMenuLink key={child.name} asChild>
                                <Link
                                  className="block px-4 py-2.5 text-sm text-white/80 hover:bg-white/10 hover:text-white transition-colors"
                                  href={child.href}
                                >
                                  {child.name}
                                </Link>
                              </NavigationMenuLink>
                            ))}
                          </li>
                        </ul>
                      </NavigationMenuContent>
                    </NavigationMenuItem>
                  ) : (
                    <NavigationMenuItem key={link.name}>
                      <NavigationMenuLink asChild>
                        <Link
                          href={link.href}
                          className="px-3 py-2 text-sm font-medium text-white/80 hover:text-primary transition-colors"
                        >
                          {link.name}
                        </Link>
                      </NavigationMenuLink>
                    </NavigationMenuItem>
                  ),
                )}
              </NavigationMenuList>
            </NavigationMenu>
          </div>

          {/* Right Side: Auth + Mobile Hamburger */}
          <div className="flex items-center gap-2">
            {auth.isAuthenticated ? (
              <div className="flex items-center gap-2">
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Link
                      href="/dashboard"
                      className="hidden md:flex items-center justify-center w-9 h-9 rounded-full bg-[#2BB673] text-white hover:bg-[#24a063] transition-colors"
                    >
                      <LayoutDashboard className="w-4 h-4" />
                    </Link>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>Dashboard analytics</p>
                  </TooltipContent>
                </Tooltip>

                <DropdownMenu>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <DropdownMenuTrigger asChild>
                        <Avatar className="w-9 h-9 cursor-pointer ring-2 ring-white/20 hover:ring-white/40 transition-all">
                          <AvatarImage
                            className="object-cover"
                            src={getImagePath(
                              auth?.user?.profile?.avatar ?? "",
                            )}
                            alt={auth?.user?.profile?.name ?? ""}
                          />
                          <AvatarFallback className="bg-[#2BB673] text-white text-xs font-semibold">
                            {auth?.user?.profile?.name?.charAt(0)}
                            {auth?.user?.profile?.name?.charAt(1)}
                          </AvatarFallback>
                        </Avatar>
                      </DropdownMenuTrigger>
                    </TooltipTrigger>
                    <TooltipContent>
                      <p>Your Profile</p>
                    </TooltipContent>
                  </Tooltip>

                  <DropdownMenuContent align="end" className="w-48">
                    <DropdownMenuLabel>
                      {auth.user?.profile?.name || "My Account"}
                    </DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem asChild className="cursor-pointer">
                      <Link href="/dashboard/profile">
                        <User className="h-4 w-4 mr-2" />
                        Profile
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      asChild
                      className="cursor-pointer md:hidden"
                    >
                      <Link href="/dashboard">
                        <LayoutDashboard className="h-4 w-4 mr-2" />
                        Dashboard
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem
                      variant="destructive"
                      className="cursor-pointer"
                      onClick={logout}
                    >
                      <LogOut className="h-4 w-4 mr-2" />
                      Logout
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            ) : (
              <div className="hidden md:flex items-center gap-2">
                <Link
                  href="/login"
                  className={buttonVariants({
                    variant: "ghost",
                    className:
                      "rounded-full! bg-white/10 hover:text-white hover:bg-white/20 text-white text-sm font-semibold h-9 border border-white/10 px-5 xl:px-7",
                  })}
                  onClick={() => setMobileOpen(false)}
                >
                  Log in
                </Link>
                <Link
                  href="/register"
                  className={buttonVariants({
                    variant: "default",
                    className:
                      "rounded-full! bg-[#2BB673]! hover:bg-[#24a063]! text-white text-sm font-semibold h-9 shadow-[inset_0_-2px_1px_0_rgba(0,0,0,0.2)] px-5 xl:px-7",
                  })}
                  onClick={() => setMobileOpen(false)}
                >
                  Start today
                </Link>
              </div>
            )}

            {/* Mobile hamburger — toggles slide-in drawer */}
            <button
              className="lg:hidden flex items-center justify-center w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
            >
              {mobileOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* ── Mobile backdrop ── */}
      <div
        className={`lg:hidden fixed inset-0 z-40 bg-black/50 backdrop-blur-sm transition-opacity duration-300 ${
          mobileOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      />

      {/* ── Mobile Drawer — slides in from the LEFT ── */}
      <div
        ref={drawerRef}
        className={`lg:hidden fixed top-0 left-0 z-50 h-full w-[280px] bg-[rgba(0,20,22,0.97)] border-r border-white/10 backdrop-blur-xl transform transition-transform duration-300 ease-in-out ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Drawer header */}
        <div className="flex items-center justify-between px-5 pt-6 pb-4 border-b border-white/10">
          <Link href="/" onClick={() => setMobileOpen(false)}>
            <Image className="w-[130px] h-[32px]" src={logo} alt="logo" />
          </Link>
          <button
            className="flex items-center justify-center w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
            onClick={() => setMobileOpen(false)}
            aria-label="Close menu"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Drawer nav — driven by navLinks */}
        <nav className="px-3 py-4 overflow-y-auto h-[calc(100%-80px)]">
          <ul className="space-y-0.5">
            {navLinks.map((link) =>
              link.children ? (
                <li key={link.name}>
                  {/* Accordion toggle for groups */}
                  <button
                    className="w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm text-white/80 hover:text-white hover:bg-white/8 transition-colors"
                    onClick={() =>
                      setExpandedGroup((prev) =>
                        prev === link.name ? null : link.name,
                      )
                    }
                  >
                    <span className="font-medium">{link.name}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-white/40 transition-transform duration-200 ${
                        expandedGroup === link.name ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {/* Collapsible children */}
                  <div
                    className={`overflow-hidden transition-all duration-200 ${
                      expandedGroup === link.name
                        ? "max-h-96 opacity-100"
                        : "max-h-0 opacity-0"
                    }`}
                  >
                    <ul className="ml-3 mt-0.5 pl-3 border-l border-white/10 space-y-0.5">
                      {link.children.map((child) => (
                        <li key={child.name}>
                          <Link
                            href={child.href}
                            className="block px-3 py-2 rounded-lg text-sm text-white/70 hover:text-white hover:bg-white/8 transition-colors"
                            onClick={() => setMobileOpen(false)}
                          >
                            {child.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>
              ) : (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="block px-3 py-2.5 rounded-lg text-sm font-medium text-white/80 hover:text-white hover:bg-white/8 transition-colors"
                    onClick={() => setMobileOpen(false)}
                  >
                    {link.name}
                  </Link>
                </li>
              ),
            )}
          </ul>

          {/* Auth section at the bottom of drawer */}
          {!auth.isAuthenticated && (
            <>
              <Separator className="my-4 bg-white/10" />
              <div className="space-y-2 px-1">
                <Link
                  href="/login"
                  className={buttonVariants({
                    variant: "ghost",
                    className:
                      "w-full rounded-full! bg-white/10 hover:text-white hover:bg-white/20 text-white text-sm font-semibold h-10 border border-white/10",
                  })}
                  onClick={() => setMobileOpen(false)}
                >
                  Log in
                </Link>
                <Link
                  href="/register"
                  className={buttonVariants({
                    variant: "default",
                    className:
                      "w-full rounded-full! bg-[#2BB673]! hover:bg-[#24a063]! text-white text-sm font-semibold h-10",
                  })}
                  onClick={() => setMobileOpen(false)}
                >
                  Start today →
                </Link>
              </div>
            </>
          )}

          {auth.isAuthenticated && (
            <>
              <Separator className="my-4 bg-white/10" />
              <ul className="space-y-0.5">
                <li>
                  <Link
                    href="/dashboard"
                    className="flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm font-medium text-white/80 hover:text-white hover:bg-white/8 transition-colors"
                    onClick={() => setMobileOpen(false)}
                  >
                    <LayoutDashboard className="w-4 h-4" />
                    Dashboard
                  </Link>
                </li>
                <li>
                  <Link
                    href="/dashboard/profile"
                    className="flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm font-medium text-white/80 hover:text-white hover:bg-white/8 transition-colors"
                    onClick={() => setMobileOpen(false)}
                  >
                    <User className="w-4 h-4" />
                    Profile
                  </Link>
                </li>
                <li>
                  <button
                    className="w-full flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm font-medium text-red-400 hover:text-red-300 hover:bg-white/8 transition-colors"
                    onClick={() => {
                      logout();
                      setMobileOpen(false);
                    }}
                  >
                    <LogOut className="w-4 h-4" />
                    Logout
                  </button>
                </li>
              </ul>
            </>
          )}
        </nav>
      </div>
    </>
  );
};

export default NavbarGeneral;
