"use client";

import { ICourseContent } from "@/types";
import { CirclePlay, FileText, Lightbulb } from "lucide-react";
import React from "react";
import ContentModal from "./ContentModal";
import { cn, formatSeconds } from "@/lib/utils";
import { useAuth } from "@/components/providers/authContext";

type Props = {
  contents: ICourseContent[];
};
function Contents({ contents }: Props) {
  const { auth } = useAuth();
  const [selectedContent, setSelectedContent] =
    React.useState<ICourseContent | null>(null);
  return (
    <div>
      {contents?.map((content, i) => (
        <div
          onClick={() => auth?.isAuthenticated && setSelectedContent(content)}
          key={i}
          className={cn(
            "flex items-center gap-3 py-5",
            auth.isAuthenticated ? "cursor-pointer" : "cursor-default"
          )}
        >
          <span
            className={cn(
              "text-base",
              auth?.isAuthenticated ? "" : "opacity-50"
            )}
          >
            {content.type === "video" && <CirclePlay />}
            {content.type === "text" && <FileText />}
            {content?.type === "quiz" && <Lightbulb />}
          </span>
          <div>
            <h3
              className={cn(
                "text-lg capitalize",
                auth?.isAuthenticated ? "" : "opacity-50"
              )}
            >
              {content?.title}
            </h3>
            <p
              className={cn(
                "text-sm capitalize",
                auth?.isAuthenticated ? "" : "opacity-50"
              )}
            >
              {content?.type}
              {content?.type === "video" &&
                ` - ${formatSeconds(content?.duration)}`}
              {content?.type === "quiz" && ` - ${content?.quizzes?.length}`}
            </p>
          </div>
        </div>
      ))}
      <ContentModal
        content={selectedContent}
        onClose={() => setSelectedContent(null)}
      />
    </div>
  );
}

export default Contents;
