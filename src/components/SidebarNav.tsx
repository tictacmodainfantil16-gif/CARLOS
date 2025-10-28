"use client";

import { Link, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Car, Users, FileText, Settings, Home } from "lucide-react";

export const dashboardNavItems = [
  {
    title: "Dashboard",
    href: "/",
    icon: Home,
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
    title: "Contratos",
    href: "/contracts",
    icon: FileText,
  },
  {
    title: "Configurações",
    href: "/settings",
    icon: Settings,
  },
];

interface SidebarNavProps extends React.HTMLAttributes<HTMLElement> {
  items: {
    href: string;
    title: string;
    icon: React.ElementType;
  }[];
}

export function SidebarNav({ className, items, ...props }: SidebarNavProps) {
  const location = useLocation();

  return (
    <nav
      className={cn(
        "flex space-x-2 lg:flex-col lg:space-x-0 lg:space-y-1 p-4",
        className
      )}
      {...props}
    >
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
    </nav>
  );
}