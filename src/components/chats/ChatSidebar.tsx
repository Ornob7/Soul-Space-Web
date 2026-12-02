"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { IAPIResponse, IChatList } from "@/types";
import { useLoadMore } from "@/lib/reactQuery";
import { apiRoutes } from "@/lib/route";
import ChatListSkeleton from "./ChatListSkeleton";
import { getImagePath } from "@/lib/getImagePath";
import { format } from "date-fns";
import { Button } from "../ui/button";
import Link from "next/link";

interface Props {
  initialData: IAPIResponse<IChatList[]>;
}

export default function ChatSidebar({ initialData }: Props) {
  const {
    data,
    isLoading,
    isFetching,
    hasNextPage,
    fetchNextPage,
    isFetchingNextPage,
  } = useLoadMore<IChatList[]>(apiRoutes.message.myChatList, undefined, [
    {
      data: initialData?.data,
      meta: initialData?.meta,
    },
  ]);

  if (isLoading || isFetching) {
    return (
      <aside className="w-72 border-r">
        <div className="p-4 border-b font-semibold">Chats</div>
        <div className="border h-[100vh-300px] overflow-y-auto">
          <ChatListSkeleton />
        </div>
      </aside>
    );
  }

  const chatLists = data?.pages?.flatMap((page) => page?.data ?? []) ?? [];

  return (
    <aside className="w-72 border-r h-full">
      <div className="p-4 border-b font-semibold">Chats</div>

      <div className="border-b h-[calc(100vh-130px)] overflow-y-auto">
        {chatLists.map((c) => {
          return (
            <Link
              key={c.id}
              href={`/dashboard/chats/${c.id}`}
              className="p-3 hover:bg-gray-100 block border-b"
            >
              <div className="flex gap-3 items-center">
                <Avatar>
                  <AvatarImage
                    className="object-cover"
                    src={getImagePath(c?.avatar ?? "")}
                  />
                  <AvatarFallback>
                    {c.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </AvatarFallback>
                </Avatar>

                <div className="flex-1">
                  <div className="w-full flex items-center justify-between">
                    <p className="font-medium truncate capitalize">{c.name}</p>
                    <span className="text-xs text-gray-400">
                      {format(new Date(c.lastMessageAt), "p")}
                    </span>
                  </div>
                  <p className="text-xs flex items-center justify-between truncate">
                    <span className="text-gray-500">{c.lastMessage}</span>
                    {c?.unreadCount > 0 && (
                      <span className="text-[#2BB673]">{c?.unreadCount}</span>
                    )}
                  </p>
                </div>
              </div>
            </Link>
          );
        })}
        {isFetchingNextPage && <ChatListSkeleton />}
      </div>
      <div className="mt-3">
        {hasNextPage && (
          <Button
            onClick={() => fetchNextPage()}
            disabled={isFetchingNextPage}
            className="text-xs py-2 h-max w-full"
            variant={"outline"}
          >
            See More
          </Button>
        )}
      </div>
    </aside>
  );
}
