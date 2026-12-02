"use client";

import { useState } from "react";
import { Link as LinkIcon } from "lucide-react";
import { FaFacebook, FaLinkedin } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { usePathname } from "next/navigation";

interface ShareSectionProps {
  tags?: string[];
}

export default function ShareSection({ tags = [] }: ShareSectionProps) {
  const pathname = usePathname();
  const fullUrl =
    typeof window !== "undefined" ? window.location.origin + pathname : "";
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(fullUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy link", err);
    }
  };

  const openShareWindow = (url: string) => {
    window.open(url, "_blank", "width=600,height=400");
  };

  return (
    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mt-12 border-t border-gray-200 pt-6">
      {/* Left side - Share buttons */}
      <div>
        <p className="text-[#01292D] font-medium mb-2">Share this post</p>
        <div className="flex gap-4">
          <button
            onClick={handleCopy}
            title="Copy link"
            className="p-2 rounded-full cursor-pointer hover:bg-gray-100 transition"
          >
            <LinkIcon size={20} />
          </button>

          <button
            onClick={() =>
              openShareWindow(
                `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(
                  fullUrl
                )}`
              )
            }
            title="Share on LinkedIn"
            className="p-2 cursor-pointer rounded-full hover:bg-gray-100 transition"
          >
            <FaLinkedin size={20} />
          </button>

          <button
            onClick={() =>
              openShareWindow(
                `https://twitter.com/intent/tweet?url=${encodeURIComponent(
                  fullUrl
                )}`
              )
            }
            title="Share on X (Twitter)"
            className="p-2 rounded-full cursor-pointer hover:bg-gray-100 transition"
          >
            <FaXTwitter size={20} />
          </button>

          <button
            onClick={() =>
              openShareWindow(
                `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
                  fullUrl
                )}`
              )
            }
            title="Share on Facebook"
            className="p-2 rounded-full cursor-pointer hover:bg-gray-100 transition"
          >
            <FaFacebook size={20} />
          </button>
        </div>

        {copied && (
          <p className="text-sm text-green-600 mt-2 animate-fadeIn">
            ✅ Link copied to clipboard!
          </p>
        )}
      </div>

      {/* Right side - Tags */}
      <div className="flex flex-wrap gap-2">
        {tags.map((tag, index) => (
          <span
            key={index}
            className="px-4 py-1 capitalize border-1 border-gray-300 bg-gray-200 text-gray-800 text-sm rounded-full cursor-default"
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
}
