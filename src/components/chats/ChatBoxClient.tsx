"use client";
import EmojiPicker, { EmojiClickData } from "emoji-picker-react";

import { useEffect, useRef, useState } from "react";
import {
  IMessage,
  MessageStatus,
  UserType,
  UserStatus,
  IAPIResponse,
  IChatList,
  IIsUserBlockedOrMe,
  IHasActiveAppointment,
} from "@/types";
import { Paperclip, Plus, Send, Smile } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { useSocket } from "@/hooks/use-socket";
import { useAuth } from "@/components/providers/authContext";
import { cn } from "@/lib/utils";
import { getImagePath } from "@/lib/getImagePath";
import { Badge } from "../ui/badge";
import { api } from "@/lib/api";
import { apiRoutes } from "@/lib/route";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import SingleMessage from "./SingleMessage";
import toast from "react-hot-toast";
import { useQueryClient } from "@tanstack/react-query";
import BlockStatusBanner from "./BlockStatusBanner";

type Props = {
  initialMessages: IMessage[];
  receiverId: string;
  isUserBlockedOrMe: IIsUserBlockedOrMe;
  hasMyActiveAppointment: IHasActiveAppointment;
};

export default function ChatBoxClient({
  initialMessages,
  receiverId,
  isUserBlockedOrMe,
  hasMyActiveAppointment,
}: Props) {
  const queryParams = useSearchParams()?.get("receiver");
  const [text, setText] = useState<string>("");
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [file, setFile] = useState<File | null>(null);
  const [showEmojiPicker, setShowEmojiPicker] = useState<boolean>(false);
  const [messages, setMessages] = useState<IMessage[]>(initialMessages);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const queryClient = useQueryClient();
  const [receiver, setReceiver] = useState(() => {
    const initial =
      initialMessages?.find((msg) => msg.receiver.id === receiverId)
        ?.receiver ?? null;
    if (!initial && queryParams) {
      try {
        return JSON.parse(decodeURIComponent(queryParams));
      } catch {
        return null;
      }
    }
    return initial;
  });

  const {
    auth: { user },
  } = useAuth();

  const { isBlocked, isBlockedMe } = isUserBlockedOrMe;

  const socket = useSocket(user?.id || "");
  // Helper: create IMessage
  const createMessage = (
    content: string,
    mediaUrl?: string,
    type = "text",
  ): IMessage => ({
    id: crypto.randomUUID(),
    content,
    mediaUrl: mediaUrl || null,
    mediaType: type,
    status: MessageStatus.SENDING,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    sender: {
      id: user?.id || "",
      email: user?.email || "",
      user_type: (user?.user_type as UserType) || UserType.CLIENT,
      status: (user?.status as UserStatus) || UserStatus.APPROVED,
      is_online: true,
      profile: {
        id: user?.profile.id || "",
        name: user?.profile.name || "",
        avatar: user?.profile.avatar || "",
      },
    },
    receiver: {
      id: "",
      email: "",
      user_type:
        (user?.user_type as UserType) === "client"
          ? UserType.PSYCHOLOGIST
          : UserType.CLIENT,
      status: UserStatus.APPROVED,
      is_online: false,
      profile: {
        id: "",
        name: "",
        avatar: "",
      },
    },
  });

  // Listen for incoming messages
  useEffect(() => {
    if (!socket) return;

    socket.on("newMessage", (msg: IMessage) => {
      setMessages((prev) => [...prev, msg]);
    });
    socket.on(
      "messageStatus",
      (msg: {
        messageId: string;
        status: MessageStatus;
        error: string;
        tempId: string;
      }) => {
        if (msg.error) {
          toast.error(msg.error || "Something went wrong");
        }

        setMessages((prev) =>
          prev.map((m) =>
            m.id === msg.messageId || m.id === msg.tempId
              ? {
                  ...m,
                  status: msg.status,
                }
              : m,
          ),
        );
      },
    );

    socket.on("userOnline", (data) => {
      setReceiver((prev: any) => ({ ...prev, is_online: data?.isOnline }));
    });

    socket.on("userOffline", (data) => {
      setReceiver((prev: any) => ({ ...prev, is_online: data?.isOnline }));
    });

    return () => {
      socket.off("newMessage");
      socket.off("messageStatus");
      socket.off("userOnline");
      socket.off("userOffline");
    };
  }, [socket]);

  useEffect(() => {
    if (!socket || !user?.id) return;
    socket.emit("chatOpened", {
      userId: user.id,
      chattingWith: receiverId,
    });

    return () => {
      socket.emit("chatClosed", { userId: user.id });
    };
  }, [socket, user?.id, receiverId, messages]);

  const sendMessage = async (): Promise<void> => {
    if (isBlocked || isBlockedMe) {
      toast.error("You cannot send messages in this conversation");
      return;
    }
    if (!socket) return;

    const hasText = Boolean(text.trim());
    const hasFile = Boolean(file);

    if (!hasText && !hasFile) return;

    let optimisticMessage: any;
    let uploadedMediaUrl: string | null = null;

    try {
      // 1️⃣ Create optimistic message (preview first)
      if (hasFile && file) {
        const previewUrl = URL.createObjectURL(file);
        optimisticMessage = createMessage(text, previewUrl, "media");
      } else {
        optimisticMessage = createMessage(text);
      }

      setMessages((prev) => [...prev, optimisticMessage]);
      queryClient.setQueryData(
        [apiRoutes.message.myChatList, undefined],
        (old: any) => {
          if (!old || !old.pages?.length) return old;

          const now = new Date().toISOString();
          let chatFound = false;

          const updatedPages = old.pages.map((page: any, pageIndex: number) => {
            let updatedData = page.data.map((chat: IChatList) => {
              if (chat.id === receiverId || chat.email === receiver?.email) {
                chatFound = true;
                return {
                  ...chat,
                  lastMessage: optimisticMessage.content
                    ? optimisticMessage.content
                    : "📷 Photo",
                  lastMessageAt: now,
                  messageType: optimisticMessage.mediaType ?? "text",
                  unreadCount: 0,
                };
              }
              return chat;
            });

            // Move updated chat to TOP (only first page)
            if (pageIndex === 0 && chatFound) {
              const updatedChat = updatedData.find(
                (c: IChatList) =>
                  c.id === receiverId || c.email === receiver?.email,
              );

              updatedData = [
                updatedChat!,
                ...updatedData.filter(
                  (c: IChatList) =>
                    c.id !== receiverId && c.email !== receiver?.email,
                ),
              ];
            }

            return { ...page, data: updatedData };
          });

          // 🆕 Create new chat if not exists
          if (!chatFound) {
            const newChat: IChatList = {
              id: receiverId,
              name: receiver?.profile?.name || "Unknown",
              avatar: receiver?.profile?.avatar || null,
              email: receiver?.email || "",
              lastMessage: optimisticMessage.content
                ? optimisticMessage.content
                : "📷 Photo",
              lastMessageAt: now,
              messageType: optimisticMessage.mediaType ?? "text",
              isOnline: false,
              lastSeen: now,
              unreadCount: 0,
              isBlocked: false,
              isBlockedMe: false,
              hasMyActiveAppointment: {
                have_active: false,
                appointment_id: null,
                id: "",
                approach: null,
              },
            };

            updatedPages[0] = {
              ...updatedPages[0],
              data: [newChat, ...updatedPages[0].data],
            };
          }

          return {
            ...old,
            pages: updatedPages,
          };
        },
      );

      // 2️⃣ Upload media (if exists)
      if (hasFile && file) {
        const formData = new FormData();
        formData.append("media", file);

        const response = await api.post<IAPIResponse<{ url: string }[]>>(
          apiRoutes.message.uploadMedia,
          formData,
          {
            headers: { "Content-Type": "multipart/form-data" },
          },
        );

        uploadedMediaUrl = response.data?.data?.[0].url || null;
      }

      // 3️⃣ Emit socket event
      socket.emit("sendMessage", {
        senderId: user?.id ?? "",
        receiverId,
        content: text,
        mediaUrl: uploadedMediaUrl,
        mediaType: optimisticMessage.mediaType,
        tempId: optimisticMessage.id,
      });
      if (messages.length === 0) {
        queryClient.invalidateQueries({
          queryKey: [apiRoutes.message.myChatList],
          exact: false,
        });
      }
      // 4️⃣ Reset input states
      setText("");
      setFile(null);
      setShowEmojiPicker(false);
    } catch (error: any) {
      console.error("Failed to send message:", error);
      // Optional: mark optimistic message as failed
      setMessages((prev) =>
        prev.map((msg) =>
          msg.id === optimisticMessage?.id
            ? { ...msg, status: MessageStatus.FAILED }
            : msg,
        ),
      );
    }
  };

  const addEmoji = (emoji: EmojiClickData) => {
    setText((prev) => prev + emoji.emoji);
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };
  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  return (
    <div className="flex flex-col h-full">
      {/* Chat Header */}
      <div className="flex items-center justify-between p-4 h-[70px] border-b bg-gray-100">
        <div className="flex items-center ">
          <Avatar className="mr-3">
            <AvatarImage
              className="object-cover"
              src={getImagePath(receiver?.profile?.avatar || "")}
            />
            <AvatarFallback className="uppercase">
              {receiver?.profile?.name
                .split(" ")
                .map((n: string) => n[0])
                .join("")}
            </AvatarFallback>
          </Avatar>
          <div>
            <h5 className="font-semibold capitalize">
              {receiver?.profile?.name}
            </h5>
            <Badge
              variant={receiver?.is_online ? "default" : "destructive"}
              className={cn(
                "text-[11px] text-white rounded-2xl",
                receiver?.is_online
                  ? "bg-[#2BB673]/10 text-[#2BB673]"
                  : "bg-red-500/10 text-red-500",
              )}
            >
              {receiver?.is_online ? "Online" : "Offline"}
            </Badge>
          </div>
        </div>
        <button
          className="cursor-pointer "
          onClick={async () => {
            const endPoint = !isBlocked
              ? apiRoutes.users.blockedUser
              : apiRoutes.users.unblockedUser;
            try {
              await api.post(endPoint, {
                blockedId: receiverId,
              });
              toast.success("User" + isBlocked ? "unblocked" : "blocked");
              window.location.reload();
            } catch {
              toast.error(`Failed to ${isBlocked ? "unblock" : "block"} user`);
            }
          }}
        >
          {isBlocked ? "Unblock" : "Block"}
        </button>
      </div>

      {/* Messages */}
      {messages?.length > 0 ? (
        <div className="flex-1 p-6 overflow-y-auto h-[calc(100vh-215px)]">
          {messages.map((msg) => {
            const isOwnMessage = msg.sender.id === user?.id;
            return (
              <SingleMessage
                key={msg.id}
                msg={msg}
                isOwnMessage={isOwnMessage}
                setMessages={setMessages}
                isLastMessage={messages.length <= 1}
              />
            );
          })}
          <BlockStatusBanner
            isUserBlockedOrMe={isUserBlockedOrMe}
            receiverId={receiverId}
          />
          <div ref={messagesEndRef} />
        </div>
      ) : (
        <div className="flex-1 flex items-center justify-center text-gray-400">
          Start a conversation
        </div>
      )}

      {/* Input */}
      {!isBlocked && !isBlockedMe && hasMyActiveAppointment?.have_active && (
        <div className="p-4 border-t">
          {file !== null && (
            <Image
              src={URL.createObjectURL(file)}
              width={80}
              height={50}
              alt="Preview"
              className="object-cover mb-2"
            />
          )}
          <div className="flex items-center gap-3">
            <button className="p-2 rounded-full hover:bg-gray-200">
              <Plus size={20} />
            </button>
            <input
              type="text"
              value={text}
              onChange={(e) => setText(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  sendMessage();
                }
              }}
              placeholder="Type your message"
              className="flex-1 py-2 px-4 rounded-full focus:outline-none border"
            />
            <div className="relative">
              <button
                onClick={() => setShowEmojiPicker(!showEmojiPicker)}
                className="p-2 text-gray-500 hover:text-gray-700 cursor-pointer"
              >
                <Smile size={20} />
              </button>

              <EmojiPicker
                style={{ position: "absolute", bottom: "120%", right: "0" }}
                onEmojiClick={addEmoji}
                open={showEmojiPicker}
              />
            </div>
            <button className="p-2 text-gray-500 hover:text-gray-700 cursor-pointer">
              <input
                onChange={(e) => setFile(e.target.files![0])}
                type="file"
                hidden
                accept="image/*"
                ref={fileInputRef}
              />
              <Paperclip
                onClick={() => fileInputRef.current?.click()}
                size={20}
              />
            </button>
            <button
              onClick={sendMessage}
              className="p-2 bg-[#2BB673] text-white rounded-full hover:bg-green-600"
            >
              <Send size={18} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
