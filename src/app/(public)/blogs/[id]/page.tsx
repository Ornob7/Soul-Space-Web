import { grotesk, inter } from "@/components/fonts/fonts";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Dot, Link } from "lucide-react";
import { FaFacebook, FaLinkedin } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import ShareSection from "@/components/ShareSection";
import BottomBanner from "@/components/BottomBanner";
import { apiRoutes } from "@/lib/route";
import { IAPIResponse, IRelatedBlog } from "@/types";
import { api } from "@/lib/api";
import { getImagePath } from "@/lib/getImagePath";
import { format } from "date-fns";
import parse from "html-react-parser";
import Blog from "@/components/blog/Blog";
import type { Metadata } from "next";
import { createPageMetadata, excerpt } from "@/lib/seo";

export const dynamic = "force-dynamic";

interface BlogDetailsProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({
  params,
}: BlogDetailsProps): Promise<Metadata> {
  const { id } = await params;

  if (!id) {
    return createPageMetadata({
      title: "Blog details | Soul Space",
      path: "/blogs",
      noIndex: true,
    });
  }

  try {
    const { data } = await api.get<IAPIResponse<IRelatedBlog>>(
      `${apiRoutes.blog.getAllPublishedBlog}/${id}`,
    );

    const blog = data?.data;

    if (!blog) {
      return createPageMetadata({
        title: "Blog not found | Soul Space",
        path: "/blogs",
        noIndex: true,
      });
    }

    const summary =
      excerpt(blog.content ?? "", 160) ||
      `${blog.title} by ${blog.author?.first_name ?? "Soul Space"}`;

    return {
      ...createPageMetadata({
        title: blog.title,
        description: summary,
        path: `/blogs/${blog.id}`,
        image: blog.thumbnail ? getImagePath(blog.thumbnail) : undefined,
      }),
    };
  } catch {
    return createPageMetadata({
      title: "Blog not found | Soul Space",
      path: "/blogs",
      noIndex: true,
    });
  }
}

export default async function BlogDetails({ params }: BlogDetailsProps) {
  const { id } = await params;

  if (!id) return notFound();

  let blog: IRelatedBlog | null = null;

  try {
    const { data } = await api.get<IAPIResponse<IRelatedBlog>>(
      `${apiRoutes.blog.getAllPublishedBlog}/${id}`,
    );

    blog = data?.data ?? null;

    if (!blog) return notFound();
  } catch {
    return notFound(); // fallback to 404 page
  }

  return (
    <>
      <section className="container section-space text-[#01292D] mt-12">
        {/* Blog Content */}
        <div>
          <div className="w-[84%] md:w-[64%] mx-auto">
            <h1
              className={`${grotesk.className} text-[56px] font-semibold mt-2 leading-tight`}
            >
              {blog?.title}
            </h1>

            {/* Author */}
            <div className="flex justify-between mt-12">
              {/* left side */}
              <div className="flex items-center gap-4">
                <Avatar className="size-12">
                  {blog?.author?.avatar ? (
                    <AvatarImage
                      className="object-cover"
                      src={getImagePath(blog.author.avatar)}
                    />
                  ) : (
                    <AvatarFallback>
                      {blog?.author?.first_name?.[0]?.toUpperCase() || ""}
                      {blog?.author?.last_name?.[0]?.toUpperCase() || ""}
                    </AvatarFallback>
                  )}
                </Avatar>
                <div>
                  <h2 className="text-base font-semibold">
                    {blog?.author?.first_name} {blog?.author?.last_name}
                  </h2>
                  <div className="flex items-center text-sm text-gray-600">
                    {blog?.createdAt && (
                      <p>{format(new Date(blog.createdAt), "dd MMM yyyy")}</p>
                    )}
                    <Dot className="text-gray-500" />
                    <p>6 min read</p>
                  </div>
                </div>
              </div>

              {/* right side */}
              <div className="flex items-center space-x-2">
                <Link size={32} />
                <FaLinkedin size={30} />
                <FaXTwitter size={30} />
                <FaFacebook size={30} />
              </div>
            </div>
          </div>

          {/* Image Header */}
          <div className="w-full mt-15 rounded-2xl overflow-hidden h-[300px] md:h-[400px] xl:h-[600px] relative shadow-md">
            {blog?.thumbnail && (
              <Image
                fill
                src={getImagePath(blog.thumbnail)}
                alt={blog?.title || "Blog thumbnail"}
                className="w-full object-cover"
              />
            )}
          </div>

          {/* Body Text */}
          <div
            className={`${inter.className} font-normal leading-relaxed space-y-6 w-[70%] xl:w-[40%] mx-auto mt-26 text-base`}
          >
            {parse(blog?.content ?? "")}
            <ShareSection tags={blog?.tags} />
          </div>
        </div>

        {/* Explore more */}
        {blog?.relatedBlogs?.length > 0 && (
          <div className="pt-16 sm:pt-20 lg:pt-24">
            <h1
              className={`${grotesk.className} text-4xl sm:text-5xl lg:text-6xl font-semibold`}
            >
              Explore more
            </h1>

            <div className="grid sm:grid-cols-2 gap-8 lg:grid-cols-3">
              {blog.relatedBlogs.map((relatedBlog, index) => (
                <Blog key={index} blog={relatedBlog as any} />
              ))}
            </div>
          </div>
        )}
      </section>
      <BottomBanner firstColor="bg-white" />
    </>
  );
}
