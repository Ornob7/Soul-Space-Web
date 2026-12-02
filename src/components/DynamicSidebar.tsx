"use client";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";
import {
  Home,
  ChartPie,
  ChartNoAxesColumn,
  MessageCircleMore,
  NotepadText,
  TriangleAlert,
  Trash2,
} from "lucide-react";
import Link from "next/link";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { useAuth } from "@/components/providers/authContext";
import { getImagePath } from "@/lib/getImagePath";
import { useState } from "react";
import AlertModal from "./AlertModal";
import { api } from "@/lib/api";
import { apiRoutes } from "@/lib/route";
import { UserStatus } from "@/types";
import toast from "react-hot-toast";

// Menu items.
const items = [
  {
    title: "Home",
    url: "/",
    icon: Home,
  },
  {
    title: "Dashboard",
    url: "/dashboard",
    icon: ChartPie,
  },
  {
    title: "Sessions",
    url: "/dashboard/sessions",
    icon: ChartNoAxesColumn,
  },
  {
    title: "Chat",
    url: "/dashboard/chats",
    icon: MessageCircleMore,
  },
  {
    title: "Courses",
    url: "/dashboard/courses",
    icon: NotepadText,
  },
  {
    title: "Reports",
    url: "/dashboard/reports",
    icon: TriangleAlert,
  },
];

export default function DynamicSidebar() {
  const [isPending, setIsPending] = useState(false);
  const { auth, setAuth } = useAuth();
  const { state } = useSidebar();

  const pathname = usePathname();
  const isActive = (href: string) => pathname === href;

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader className="py-4 overflow-hidden">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton asChild>
              <Link
                href="/dashboard/profile"
                className={cn(
                  "rounded-none ml-3 py-6 bg-white/10 mt-10",
                  state === "collapsed"
                    ? "bg-transparent hover:bg-transparent justify-center ml-0"
                    : "rounded-l-md",
                  isActive("/dashboard/profile") && "bg-[#2BB673] rounded-full",
                )}
              >
                <Avatar>
                  <AvatarImage
                    className="object-cover"
                    src={getImagePath(auth?.user?.profile?.avatar ?? "")}
                  />
                  <AvatarFallback>
                    {auth?.user?.profile?.name
                      .split(" ")
                      .map((name) => name[0])
                      .join("")}
                  </AvatarFallback>
                </Avatar>
                {state === "expanded" && (
                  <span className=" truncate">{auth?.user?.profile?.name}</span>
                )}
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      <SidebarContent className="mt-5">
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu className="text-white/70 space-y-1">
              {items.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild isActive={isActive(`${item.url}`)}>
                    <Link
                      href={item.url}
                      className={
                        isActive(`${item.url}`)
                          ? "bg-sidebar-accent text-sidebar-accent-foreground"
                          : ""
                      }
                    >
                      <item.icon /> <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
              <AlertModal
                onConfirm={async (open, setOpen) => {
                  try {
                    setIsPending(true);
                    await api.post(apiRoutes.auth.userSuspended, {});
                    toast.success("User deleted successfully");
                    setAuth(null);
                  } catch (error: any) {
                    toast.error(error?.data?.message || "Something went wrong");
                  } finally {
                    setIsPending(false);
                    setOpen(!open);
                  }
                }}
                trigger={
                  <SidebarMenuItem>
                    <SidebarMenuButton className="cursor-pointer">
                      <Trash2 /> Delete User
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                }
                isPending={isPending}
              />
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      {/* <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <div
              className={cn(
                "w-11/12 mx-auto bg-white/10 px-5 py-4 rounded-md flex flex-col gap-4.5 ",
                state === "collapsed" ? " hidden" : " flex"
              )}
            >
              <div className="flex justify-evenly">
                <div className="flex flex-col">
                  <p className="text-[10px] font-medium">Health Condition</p>
                  <p className="text-[9px] font-medium">Moderate</p>
                </div>
                <div>
                  <p className="text-[8px] text-[#6ACB9D] font-medium">
                    Checkup
                  </p>
                </div>
              </div>
              <Progress className="w-9/12 mx-auto" value={73} />
            </div>
            <Separator className="bg-white/30 my-5" />
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter> */}
    </Sidebar>
  );
}
