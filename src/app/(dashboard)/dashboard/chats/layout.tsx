import ChatSidebar from "@/components/chats/ChatSidebar";
import { api } from "@/lib/api";
import { apiRoutes } from "@/lib/route";
import { IAPIResponse, IChatList } from "@/types";
import { cookies } from "next/headers";

export default async function ChatLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  let chatList: IAPIResponse<IChatList[]> = {
    data: [],
    meta: { total: 0, limit: 20, page: 1 },
    success: false,
    message: "",
  };

  try {
    const res = await api.get<IAPIResponse<IChatList[]>>(
      apiRoutes.message.myChatList,
      {
        headers: {
          Authorization: `Bearer ${
            (await cookies()).get("accessToken")?.value ?? ""
          }`,
        },
      },
    );

    chatList = res.data ?? {};
  } catch (error) {
    chatList = {
      data: [],
      meta: { total: 0, limit: 20, page: 1 },
      success: false,
      message: "",
    };
  }

  return (
    <div className="flex h-[calc(100vh-68px)] border-t">
      <ChatSidebar initialData={chatList} />
      <div className="flex-1">{children}</div>
    </div>
  );
}
