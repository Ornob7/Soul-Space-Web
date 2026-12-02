import type { Metadata } from "next";
import { cookies } from "next/headers";
import { SidebarProvider } from "@/components/ui/sidebar";
import Navbar from "@/components/Navbar";
import DynamicSidebar from "@/components/DynamicSidebar";
import ProtectedRoute from "@/components/providers/ProtectedRoute";
import { noIndexMetadata } from "@/lib/seo";

export const metadata: Metadata = noIndexMetadata;

export default async function AdminLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const cookieStore = await cookies();
  const defaultOpen = cookieStore.get("sidebar_state")?.value === "true";

  return (
    <ProtectedRoute>
      <SidebarProvider defaultOpen={defaultOpen}>
        <div
          className="flex min-h-screen bg-gray-50"
          style={{ minHeight: "100vh", width: "100vw" }}
        >
          <DynamicSidebar />

          <main className="flex-1 flex flex-col min-h-screen">
            <Navbar />
            <div className="flex-1 px-4">{children}</div>
          </main>
        </div>
      </SidebarProvider>
    </ProtectedRoute>
  );
}
