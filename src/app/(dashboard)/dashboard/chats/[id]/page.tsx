import ChatBoxClient from "@/components/chats/ChatBoxClient";
import { api } from "@/lib/api";
import { apiRoutes } from "@/lib/route";
import { IAPIResponse, IHasActiveAppointment, IIsUserBlockedOrMe, IMessage } from "@/types";
import { cookies } from "next/headers";
import { notFound } from "next/navigation";

type Props = {
  params: Promise<{
    id: string;
  }>;
};

export default async function ChatPage({ params }: Props) {
  const { id } = await params;
  if (!id) return notFound();

  const token = (await cookies()).get("accessToken")?.value ?? "";

  let messages: IMessage[] = [];
  let isUserBlockedOrMe: IIsUserBlockedOrMe = {
    isBlocked: false,
    isBlockedMe: false,
  };

  let hasMyActiveAppointment: IHasActiveAppointment = {
    have_active: false,
    approach: null,
    appointment_id: null,
    id: "",
  };

  const [messagesResult, blockResult, hasMyActiveAppointmentResult] = await Promise.allSettled([
    api.get<IAPIResponse<IMessage[]>>(
      `${apiRoutes.message.getAllMessagesBetweenUsers}/${id}`,
      {
        headers: { Authorization: `Bearer ${token}` },
        params: { limit: 300 },
      },
    ),
    api.get<IAPIResponse<IIsUserBlockedOrMe>>(
      `${apiRoutes.users.isUserBlockedOrMe}/${id}`,
      {
        headers: { Authorization: `Bearer ${token}` },
      },
    ),
    api.get<IAPIResponse<IHasActiveAppointment>>(
      `${apiRoutes.appointment.isHaveActiveAppointments}?approach=chat`,
      {
        headers: { Authorization: `Bearer ${token}` },
      },
    )
  ]);

  if (messagesResult.status === "fulfilled") {
    messages = messagesResult.value.data?.data ?? [];
  }

  if (blockResult.status === "fulfilled") {
    isUserBlockedOrMe = blockResult.value.data?.data ?? isUserBlockedOrMe;
  }

  if (hasMyActiveAppointmentResult.status === "fulfilled") {
    hasMyActiveAppointment = hasMyActiveAppointmentResult.value.data?.data ?? hasMyActiveAppointment;
  }

  return (
    <ChatBoxClient
      initialMessages={messages.reverse()}
      receiverId={id}
      isUserBlockedOrMe={isUserBlockedOrMe}
      hasMyActiveAppointment={hasMyActiveAppointment}
    />
  );
}
