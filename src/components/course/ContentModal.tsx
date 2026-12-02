"use client";

import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import ReactPlayer from "react-player";
import parser from "html-react-parser";
import { ICourseContent } from "@/types";
import QuizContainer from "./QuizContainer";
interface ContentModalProps {
  content: ICourseContent | null;
  onClose: () => void;
}

export default function ContentModal({ content, onClose }: ContentModalProps) {
  if (!content) {
    return null;
  }
  return (
    <Dialog open={!!content} onOpenChange={() => onClose()}>
      <DialogContent
        onInteractOutside={(e) => e.preventDefault()}
        className="md:max-w-5xl !p-0"
      >
        <DialogTitle className="sr-only text-lg font-semibold mb-4">
          {content?.title}
        </DialogTitle>

        {content.type === "video" && (
          <div className="w-full aspect-video rounded-lg overflow-hidden">
            <ReactPlayer
              src={content?.video ?? ""}
              controls
              width="100%"
              height="100%"
            />
          </div>
        )}

        {content.type === "text" && (
          <div className="page p-5">{parser(content?.text_content ?? "")}</div>
        )}

        {content.type === "quiz" && (
          <div className="p-5">
            <QuizContainer
              contentId={content?.id ?? ""}
              quizzes={content?.quizzes ?? []}
            />
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
