"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Globe } from "lucide-react";

export default function NotFoundPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 p-6 text-center">
      <Globe className="w-24 h-24 text-[#2BB673] mb-6 animate-bounce" />
      <h1 className="text-6xl font-bold text-gray-800 mb-4">404</h1>
      <h2 className="text-2xl font-semibold text-gray-700 mb-2">
        Oops! Page Not Found
      </h2>
      <p className="text-gray-500 max-w-md mb-6">
        The page you’re looking for doesn’t exist, has been removed, or you just
        typed an incorrect URL. Don’t worry, you can navigate back to safety.
      </p>
      <div className="flex gap-4">
        <Link href="/dashboard">
          <Button variant="default">Go to Dashboard</Button>
        </Link>
        <Link href="/support">
          <Button variant="outline">Contact Support</Button>
        </Link>
      </div>
    </div>
  );
}
