"use client";

import { getImagePath } from "@/lib/getImagePath";
import { IBlog } from "@/types";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import { grotesk, inter } from "../fonts/fonts";
import parser from "html-react-parser";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { format } from "date-fns";
import { Dot } from "lucide-react";

type Props = {
  blog: IBlog;
};
function Blog({ blog }: Props) {
  return (
    <Link href={`/blogs/${blog?.id}`}>
      <div className="rounded-2xl border border-gray-200 shadow-xl flex flex-col h-full">
        <div className="w-full h-[200px] md:h-[255px] rounded-t-2xl relative">
          <Image
            fill
            className="object-cover rounded-t-2xl"
            src={getImagePath(blog?.thumbnail ?? "")}
            alt={`Thumbnail of ${blog?.title}`}
          />
        </div>

        <div className="flex flex-col flex-grow p-4 md:p-8 gap-14">
          {/* bottom texts */}
          <div className="flex-1">
            <p className="text-[#6155F5] text-sm font-normal">
              {blog?.category?.title}
            </p>
            <h3
              className={`${grotesk.className} text-[#01292D] text-2xl font-medium mt-2`}
            >
              {blog?.title}
            </h3>
            <p
              className={`${inter.className} text-[#01292D] line-clamp-3 text-base font-light mt-2`}
            >
              {parser(blog?.content ?? "")}
            </p>
          </div>
          {/* Avatar */}
          <div className="flex items-center gap-4 ">
            <Avatar className="size-10">
              <AvatarImage
                className="object-cover"
                src={getImagePath(blog?.author?.avatar ?? "")}
              />
              <AvatarFallback>
                {blog?.author?.first_name?.charAt(0)?.toLocaleUpperCase()}{" "}
                {blog?.author?.last_name?.charAt(0)?.toLocaleUpperCase()}
              </AvatarFallback>
            </Avatar>
            <div className="flex flex-col text-black">
              <h2 className="text-[#01292D] text-sm font-semibold">
                {blog?.author?.first_name} {blog?.author?.last_name}
              </h2>
              <div className="flex justify-center items-center">
                <p className="text-[#01292D] text-xs sm:text-sm font-normal">
                  {format(new Date(blog?.createdAt), "dd MMM yyyy")}
                </p>
                <div className="flex justify-center items-center">
                  <Dot />
                  <p className="text-[#01292D] text-xs sm:text-sm font-normal">
                    {blog?.read_min} min read
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}

export default Blog;
