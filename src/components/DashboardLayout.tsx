"use client";

import * as React from "react";
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/components/ui/resizable";
import { Separator } from "@/components/ui/separator";
import { SidebarNav, dashboardNavItems } from "./SidebarNav";
import { MadeWithDyad } from "./made-with-dyad";

interface DashboardLayoutProps {
  children: React.ReactNode;
}

export function DashboardLayout({ children }: DashboardLayoutProps) {
  return (
    <div className="flex h-screen w-full">
      <ResizablePanelGroup direction="horizontal">
        <ResizablePanel defaultSize={20} minSize={15} maxSize={25}>
          <div className="flex h-full flex-col">
            <div className="flex h-16 items-center px-4">
              <h1 className="text-xl font-bold">AutoGest Pro</h1>
            </div>
            <Separator />
            <SidebarNav items={dashboardNavItems} className="flex-1" />
            <Separator />
            <MadeWithDyad />
          </div>
        </ResizablePanel>
        <ResizableHandle withHandle />
        <ResizablePanel defaultSize={80}>
          <div className="flex h-full flex-col">
            <div className="flex h-16 items-center px-6">
              {/* Header content can go here, e.g., user menu, notifications */}
              <h2 className="text-2xl font-semibold">Dashboard</h2>
            </div>
            <Separator />
            <ScrollArea className="flex-1 p-6">
              {children}
            </ScrollArea>
          </div>
        </ResizablePanel>
      </ResizablePanelGroup>
    </div>
  );
}