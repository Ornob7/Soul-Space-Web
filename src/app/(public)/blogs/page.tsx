import { grotesk } from "@/components/fonts/fonts";
import Image from "next/image";
import { Dot } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import BottomBanner from "@/components/BottomBanner";
import { api } from "@/lib/api";
import { apiRoutes } from "@/lib/route";
import { IAPIResponse, IBlog } from "@/types";
import Blogs from "@/components/blog/Blogs";
import { getImagePath } from "@/lib/getImagePath";
import parser from "html-react-parser";
import { format } from "date-fns";
import Link from "next/link";
import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Mental Health Blogs | Soul Space",
  description:
    "Read practical mental health articles, expert insights, and wellbeing resources for individuals and teams.",
  path: "/blogs",
});

export const dynamic = "force-dynamic";
export const fetchCache = "force-no-store";

const BlogsPage = async () => {
  // ✅ default fallback data
  let blogData: IAPIResponse<IBlog[]> = {
    data: [],
    meta: { total: 0, limit: 20, page: 1 },
    success: false,
    message: "",
  };

  let blogs: IBlog[] = [];
  let firstBlog: IBlog | undefined;

  try {
    const { data } = await api.get<IAPIResponse<IBlog[]>>(
      apiRoutes.blog.getAllPublishedBlog,
    );

    blogData = data ?? blogData;
    blogs = blogData?.data ?? [];
    firstBlog = blogs[0];
  } catch {
    blogs = [];
  }

  return (
    <>
      <section className="bg-white pt-16">
        {/* blogs header with card */}
        <div className="container section-space">
          <h1
            className={`${grotesk.className} text-[#01292D] text-4xl sm:text-5xl lg:text-6xl font-semibold`}
          >
            Blogs
          </h1>
          <p className="text-lg text-[#01292D] font-normal mt-6">
            A library of resources to help you or your team with any mental
            health problem
          </p>

          {/* featured first blog */}
          {firstBlog && (
            <Link
              href={`/blogs/${firstBlog.id}`}
              className="flex flex-col md:flex-row w-full rounded-lg shadow-md overflow-x-hidden mt-15"
            >
              {/* image */}
              <div className="w-full md:w-1/2 aspect-[4/3] relative">
                {firstBlog.thumbnail && (
                  <Image
                    fill
                    className="w-full h-full object-cover"
                    src={getImagePath(firstBlog.thumbnail)}
                    alt={firstBlog.title || "Blog thumbnail"}
                  />
                )}
              </div>

              {/* texts */}
              <div className="w-full md:w-1/2 p-3 md:p-10 flex flex-col justify-between text-[#01292D]">
                <div className="space-y-2">
                  {firstBlog.category?.title && (
                    <p className="text-[#34C759] text-sm font-semibold">
                      {firstBlog.category.title}
                    </p>
                  )}
                  <h1 className="text-2xl lg:text-3xl xl:text-[34px] font-semibold">
                    {firstBlog.title}
                  </h1>
                  <p className="text-base font-normal line-clamp-3">
                    {parser(firstBlog.content ?? "")}
                  </p>
                </div>

                {/* author */}
                <div className="flex items-center gap-4 mt-6">
                  <Avatar className="size-10">
                    {firstBlog.author?.avatar ? (
                      <AvatarImage
                        className="object-cover"
                        src={getImagePath(firstBlog.author.avatar)}
                      />
                    ) : (
                      <AvatarFallback>
                        {firstBlog.author?.first_name?.[0]?.toUpperCase() || ""}
                        {firstBlog.author?.last_name?.[0]?.toUpperCase() || ""}
                      </AvatarFallback>
                    )}
                  </Avatar>

                  <div className="flex flex-col text-black">
                    <h2 className="text-[#01292D] text-sm font-semibold">
                      {firstBlog.author?.first_name}{" "}
                      {firstBlog.author?.last_name}
                    </h2>
                    <div className="flex items-center gap-2">
                      {firstBlog.createdAt && (
                        <p className="text-[#01292D] text-sm font-normal">
                          {format(new Date(firstBlog.createdAt), "dd MMM yyyy")}
                        </p>
                      )}
                      <Dot />
                      {firstBlog.read_min && (
                        <p className="text-[#01292D] text-sm font-normal">
                          {firstBlog.read_min} min read
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          )}
        </div>

        {/* blogs list */}
        <div className="container">
          {blogs.length === 0 ? (
            <p className="text-lg text-[#01292D] font-normal pb-32">
              There are no published blogs
            </p>
          ) : (
            <Blogs initialData={blogData} />
          )}
        </div>
      </section>
      <BottomBanner firstColor="bg-white" />
    </>
  );
};

export default BlogsPage;
