import { IMessage } from "@/types";
import React from "react";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { getImagePath } from "@/lib/getImagePath";
import Image from "next/image";
import { cn, formatMessageTime } from "@/lib/utils";
import { Button } from "../ui/button";
import { Trash2 } from "lucide-react";
import AlertModal from "../AlertModal";
import { api } from "@/lib/api";
import { apiRoutes } from "@/lib/route";
import toast from "react-hot-toast";

type Props = {
  msg: IMessage;
  isOwnMessage: boolean;
  setMessages: React.Dispatch<React.SetStateAction<IMessage[]>>;
  isLastMessage?: boolean;
};
function SingleMessage({
  isOwnMessage,
  msg,
  setMessages,
  isLastMessage,
}: Props) {
  const [isPending, setIsPending] = React.useState(false);
  const handleDeleteMessage = async (id: string) => {
    setIsPending(true);
    try {
      await api.delete(apiRoutes.message.delete + `/${id}`);
      setMessages((prev) => prev.filter((m) => m.id !== id));
      toast.success("Message deleted");
    } catch (error: any) {
      toast.error(error?.data?.message || "Something went wrong");
    } finally {
      setIsPending(false);
    }
  };
  return (
    <div
      className={`flex mb-4 group ${
        isOwnMessage ? "justify-end mr-2" : "justify-start"
      }`}
    >
      {!isOwnMessage && (
        <Avatar className="mr-3">
          <AvatarImage
            className="object-cover"
            src={getImagePath(msg.sender.profile.avatar ?? "")}
          />
          <AvatarFallback className="uppercase text-sm">
            {msg.sender.profile.name[0]} {msg.sender.profile.name[1]}
          </AvatarFallback>
        </Avatar>
      )}

      <div className="relative">
        <div
          className={`p-3 rounded-2xl max-w-xs text-sm ${
            isOwnMessage
              ? "bg-[#2BB673] text-white rounded-br-none"
              : "bg-white border shadow rounded-bl-none"
          }`}
        >
          {msg?.mediaUrl && (
            <div className="w-[220px] aspect-video relative rounded-xl overflow-hidden mb-1">
              <Image
                src={
                  msg?.mediaUrl?.startsWith("uploads/")
                    ? getImagePath(msg?.mediaUrl)
                    : msg?.mediaUrl
                }
                fill
                alt="Media"
                className="object-cover"
              />
            </div>
          )}
          {msg?.content && <p>{msg?.content}</p>}
          <span
            className={cn(
              "block text-[10px] mt-1",
              isOwnMessage ? "text-white" : "text-gray-400",
            )}
          >
            {formatMessageTime(msg.createdAt)}
          </span>
        </div>
        {isOwnMessage && !isLastMessage && (
          <AlertModal
            onConfirm={(open, setOpen) => {
              if (open) {
                handleDeleteMessage(msg.id);
                setOpen(false);
              }
            }}
            isPending={isPending}
            trigger={
              <Button
                variant="icon"
                size={"icon"}
                className="opacity-0 group-hover:opacity-100 invisible group-hover:visible absolute bottom-3 -right-7 bg-transparent !p-0 hover:bg-transparent text-red-500 hover:text-red-600"
              >
                <Trash2 />
              </Button>
            }
          />
        )}

        {isOwnMessage && (
          <span className="block text-xs text-right capitalize mt-1 text-gray-800">
            {msg.status}
          </span>
        )}
      </div>
    </div>
  );
}

export default SingleMessage;
