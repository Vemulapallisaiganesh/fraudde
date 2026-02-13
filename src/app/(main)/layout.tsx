'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Sidebar, SidebarHeader, SidebarMenu, SidebarMenuItem, SidebarMenuButton, SidebarInset, SidebarProvider, SidebarFooter } from '@/components/ui/sidebar';
import { Logo } from '@/components/icons';
import { LayoutDashboard, Settings, ListCollapse } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full bg-muted/40">
        <Sidebar>
          <div className="flex flex-col h-full">
            <SidebarHeader>
              <div className="flex items-center gap-2 p-2 justify-center lg:justify-start">
                <Logo className="w-8 h-8 text-primary" />
                <h1 className="text-xl font-semibold hidden lg:block">FraudFence</h1>
              </div>
            </SidebarHeader>
            <SidebarMenu className="flex-1 px-4">
              <SidebarMenuItem>
                <SidebarMenuButton asChild isActive={pathname.startsWith('/dashboard')}>
                  <Link href="/dashboard">
                    <LayoutDashboard />
                    <span className="hidden lg:inline">Dashboard</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton asChild isActive={pathname.startsWith('/transactions')}>
                  <Link href="/transactions">
                    <ListCollapse />
                    <span className="hidden lg:inline">Transactions</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton asChild isActive={pathname.startsWith('/settings')}>
                  <Link href="/settings">
                    <Settings />
                    <span className="hidden lg:inline">Settings</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
            <SidebarFooter className="p-4 mt-auto">
              <div className="flex items-center gap-3">
                <Avatar className="h-10 w-10">
                  <AvatarImage src="https://picsum.photos/seed/123/40/40" alt="@shadcn" />
                  <AvatarFallback>JD</AvatarFallback>
                </Avatar>
                <div className="hidden lg:block">
                  <p className="font-semibold text-sm">Jane Doe</p>
                  <p className="text-xs text-muted-foreground">Analyst</p>
                </div>
              </div>
            </SidebarFooter>
          </div>
        </Sidebar>
        <SidebarInset>
          {children}
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
}
