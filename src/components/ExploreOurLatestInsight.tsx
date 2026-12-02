"use client";

import { Dot } from "lucide-react";
import React from "react";
import { motion } from "framer-motion";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { grotesk, inter } from "./fonts/fonts";
import Image from "next/image";
import parser from "html-react-parser";
import { useFetch } from "@/lib/reactQuery";
import { apiRoutes } from "@/lib/route";
import { IAPIResponse, IBlog } from "@/types";
import BlogCardSkeleton from "./blog/BlogCardSkeleton";
import { getImagePath } from "@/lib/getImagePath";
import { format } from "date-fns";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { buttonVariants } from "./ui/button";
import { cn } from "@/lib/utils";

const ExploreOurLatestInsight = () => {
  const router = useRouter();
  const { data, isLoading } = useFetch<IAPIResponse<IBlog[]>>(
    apiRoutes.blog.getAllPublishedBlog,
    {
      limit: 3,
    },
  );

  const blogs = data?.data ?? [];
  return (
    <div className="bg-gradient-to-b from-white to-[#F3F6F8]">
      <motion.div
        className="container section-space space-y-10"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <div className="text-center max-3xl mx-auto space-y-6">
          {/* Badge */}
          <motion.p
            className="bg-[#CCEDEE99] text-[#245E94] py-1 px-3 w-max mx-auto font-medium rounded-full"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.6,
              delay: 0.1,
              ease: [0.34, 1.56, 0.64, 1],
            }}
          >
            Blog
          </motion.p>

          {/* Title */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.8,
              delay: 0.2,
              ease: [0.43, 0.13, 0.23, 0.96],
            }}
            className={`${grotesk.className} text-[#01292D] text-4xl sm:text-5xl lg:text-6xl`}
          >
            Explore Our Latest Insights
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.6,
              delay: 0.3,
              ease: [0.25, 0.1, 0.25, 1],
            }}
            className={`${inter.className} text-[#01292D] text-base font-normal`}
          >
            Discover tips for better mental health and well-being.
          </motion.p>
        </div>

        {/* Cards Section */}
        <motion.div
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: {
                staggerChildren: 0.15,
                delayChildren: 0.4,
              },
            },
          }}
        >
          {isLoading ? (
            <>
              {[1, 2, 3].map((_, index) => (
                <BlogCardSkeleton key={index} />
              ))}
            </>
          ) : (
            <>
              {blogs?.map((blog: IBlog) => {
                return (
                  <motion.div
                    onClick={() => router.push(`/blogs/${blog?.id}`)}
                    key={blog?.id}
                    variants={{
                      hidden: { opacity: 0, y: 40 },
                      visible: {
                        opacity: 1,
                        y: 0,
                        transition: {
                          duration: 0.6,
                          ease: [0.43, 0.13, 0.23, 0.96],
                        },
                      },
                    }}
                    whileHover={{
                      y: -8,
                      transition: { duration: 0.3 },
                    }}
                    className="cursor-pointer rounded-2xl border border-gray-200 shadow-xl flex flex-col h-full"
                  >
                    <motion.div
                      initial={{ scale: 1.1, opacity: 0.8 }}
                      whileInView={{ scale: 1, opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8 }}
                      className="w-full h-[200px] md:h-[255px] rounded-t-2xl relative"
                    >
                      <Image
                        fill
                        className="object-cover rounded-t-2xl"
                        src={getImagePath(blog?.thumbnail ?? "")}
                        alt={blog?.title}
                        priority
                      />
                    </motion.div>

                    <div className="flex flex-col flex-grow p-8 gap-14">
                      {/* Content */}
                      <div className="flex-1">
                        <motion.p
                          initial={{ opacity: 0 }}
                          whileInView={{ opacity: 1 }}
                          viewport={{ once: true }}
                          transition={{ delay: 0.5 }}
                          className="text-[#0088FF] text-sm font-normal"
                        >
                          {blog?.category?.title}
                        </motion.p>

                        <motion.h3
                          initial={{ opacity: 0, y: 10 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: 0.6 }}
                          className={`${grotesk.className} text-[#01292D] text-2xl font-medium`}
                        >
                          {blog?.title}
                        </motion.h3>

                        <motion.p
                          initial={{ opacity: 0 }}
                          whileInView={{ opacity: 1 }}
                          viewport={{ once: true }}
                          transition={{ delay: 0.7 }}
                          className={`${inter.className} text-[#01292D] text-base line-clamp-3 font-light mt-2`}
                        >
                          {parser(blog?.content ?? "")}
                        </motion.p>
                      </div>

                      {/* Avatar */}
                      <div className="flex items-center gap-4">
                        <motion.div
                          initial={{ opacity: 0, scale: 0.8 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          viewport={{ once: true }}
                          transition={{
                            delay: 0.8,
                            type: "spring",
                            stiffness: 200,
                          }}
                        >
                          <Avatar className="size-10">
                            <AvatarImage
                              className="object-cover"
                              src={getImagePath(blog?.author?.avatar ?? "")}
                            />
                            <AvatarFallback>
                              {blog?.author?.first_name
                                ?.charAt(0)
                                ?.toLocaleUpperCase()}{" "}
                              {blog?.author?.last_name
                                ?.charAt(0)
                                ?.toLocaleUpperCase()}
                            </AvatarFallback>
                          </Avatar>
                        </motion.div>

                        <motion.div
                          className="flex flex-col text-black"
                          initial={{ opacity: 0, x: -10 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: 0.9 }}
                        >
                          <h2 className="text-[#01292D] text-sm font-semibold">
                            {blog?.author?.first_name} {blog?.author?.last_name}
                          </h2>
                          <div className="flex justify-center items-center">
                            <p className="text-[#01292D] text-sm font-normal">
                              {format(new Date(blog?.createdAt), "dd MMM yyyy")}
                            </p>
                            <div className="flex justify-center items-center">
                              <Dot />
                              <p className="text-[#01292D] text-sm font-normal">
                                {blog?.read_min} min read
                              </p>
                            </div>
                          </div>
                        </motion.div>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </>
          )}
        </motion.div>

        {(data?.meta?.total ?? 0) > 3 && (
          <div className="flex justify-center items-center">
            <Link
              href="/blogs"
              className={cn(
                buttonVariants({
                  variant: "default",
                  size: "lg",
                }),
                "rounded-full bg-white text-primary hover:bg-white! shadow-[inset_0_-2px_1px_0_rgba(0,0,0,0.2)]",
              )}
            >
              View All
            </Link>
          </div>
        )}
      </motion.div>
    </div>
  );
};

export default ExploreOurLatestInsight;
