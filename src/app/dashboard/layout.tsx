
"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import Link from "next/link";
import { useAuth } from "@/components/auth-provider";
import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  SidebarInset,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { UserNav } from "@/components/user-nav";
import {
  LayoutDashboard,
  Users,
  Settings,
  History,
  Bell,
  Wallet,
  Building,
  Building2,
  Lightbulb,
  User,
} from "lucide-react";

function Logo() {
  return (
    <img
      src="https://e42art.com/wp-content/uploads/2022/02/e42art-logo.svg"
      alt="Logo"
      className="h-10"
      onError={(e) => {
        const target = e.target as HTMLImageElement;
        target.onerror = null;
        target.src = "https://placehold.co/150x50/e50023/white?text=Logo";
      }}
    />
  );
}

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user, loading } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (!loading && !user) {
      router.push("/login");
    }
  }, [user, loading, router]);

  const navItems = [
    { href: "/dashboard", icon: LayoutDashboard, label: "Dashboard" },
    { href: "/dashboard/brands/active", icon: Building, label: "Aktif Markalar" },
    {
      href: "/dashboard/brands/passive",
      icon: Building2,
      label: "Pasif Markalar",
    },
    { href: "/dashboard/cari", icon: Wallet, label: "Cari Hesap" },
    { href: "/dashboard/reminders", icon: Bell, label: "Hatırlatıcılar" },
    { href: "/dashboard/history", icon: History, label: "Geçmiş Kayıtlar" },
    { href: "/dashboard/suggestions", icon: Lightbulb, label: "Geliştirme Önerileri" },
    { href: "/dashboard/profile", icon: User, label: "Profil" },
    { href: "/dashboard/settings", icon: Settings, label: "Ayarlar" },
  ];

  const pageTitles: { [key: string]: string } = {
    "/dashboard": "Dashboard",
    "/dashboard/brands/active": "Aktif Markalar",
    "/dashboard/brands/passive": "Pasif Markalar",
    "/dashboard/cari": "Cari Hesap",
    "/dashboard/reminders": "Hatırlatıcılar",
    "/dashboard/history": "Geçmiş Kayıtlar",
    "/dashboard/suggestions": "Geliştirme Önerileri",
    "/dashboard/profile": "Profil",
    "/dashboard/settings": "Ayarlar",
  };

  const getPageTitle = () => {
    // For dynamic routes like /dashboard/brands/[id], find the base path
    const basePath = Object.keys(pageTitles).find(p => pathname.startsWith(p) && p !== '/dashboard') || '/dashboard';
    return pageTitles[pathname] || pageTitles[basePath] || "Dashboard";
  };
  
  if (loading || !user) {
    return (
      <div className="flex h-screen items-center justify-center">
        <p>Yükleniyor...</p>
      </div>
    );
  }

  return (
    <SidebarProvider>
      <Sidebar variant="sidebar" collapsible="icon">
        <SidebarHeader>
          <div className="flex h-20 items-center justify-center border-b">
            <Logo />
          </div>
        </SidebarHeader>
        <SidebarContent>
          <SidebarMenu>
            {navItems.map((item) => (
              <SidebarMenuItem key={item.label}>
                <SidebarMenuButton
                  asChild
                  isActive={pathname.startsWith(item.href)}
                  tooltip={item.label}
                  variant="default"
                  className="font-semibold"
                >
                  <Link href={item.href}>
                    <item.icon className="h-6 w-6" />
                    <span>{item.label}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarContent>
        <SidebarFooter>
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>
        <header className="flex h-20 items-center justify-between border-b bg-sidebar px-4 md:justify-end">
           <div className="flex items-center gap-4 md:hidden">
            <SidebarTrigger />
            <h1 className="text-lg font-bold">{getPageTitle()}</h1>
          </div>
          <div className="flex items-center justify-end gap-4">
            <UserNav />
          </div>
        </header>
        <main className="flex-1 overflow-y-auto bg-slate-50 p-4 sm:p-6 lg:p-8">
          {children}
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
