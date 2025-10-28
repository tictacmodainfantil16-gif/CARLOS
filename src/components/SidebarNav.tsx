"use client";

import * as React from "react";
import { Link, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Car, Users, FileText, DollarSign, Wrench, BarChart, MapPin } from "lucide-react";

interface SidebarNavItem {
  title: string;
  href: string;
  icon: React.ElementType;
}

interface SidebarNavProps extends React.HTMLAttributes<HTMLDivElement> {
  items: SidebarNavItem[];
}

export function SidebarNav({ items, className, ...props }: SidebarNavProps) {
  const location = useLocation();

  return (
    <ScrollArea className={cn("h-full", className)} {...props}>
      <div className="flex flex-col space-y-1 p-4">
        {items.map((item) => (
          <Button
            key={item.href}
            asChild
            variant={location.pathname === item.href ? "secondary" : "ghost"}
            className="justify-start"
          >
            <Link to={item.href}>
              <item.icon className="mr-2 h-4 w-4" />
              {item.title}
            </Link>
          </Button>
        ))}
      </div>
    </ScrollArea>
  );
}

export const dashboardNavItems: SidebarNavItem[] = [
  {
    title: "Dashboard",
    href: "/",
    icon: BarChart,
  },
  {
    title: "Veículos",
    href: "/vehicles",
    icon: Car,
  },
  {
    title: "Condutores/Proprietários",
    href: "/drivers-owners",
    icon: Users,
  },
  {
    title: "Contratos/Locações",
    href: "/contracts",
    icon: FileText,
  },
  {
    title: "Multas/Manutenções",
    href: "/fines-maintenance",
    icon: Wrench,
  },
  {
    title: "Financeiro",
    href: "/finance",
    icon: DollarSign,
  },
  {
    title: "Rastreamento",
    href: "/tracking",
    icon: MapPin,
  },
];