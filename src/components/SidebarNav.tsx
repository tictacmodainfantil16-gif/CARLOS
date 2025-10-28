"use client";

import { Link, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";
import { Car, Users, FileText, Settings } from "lucide-react";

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
        <Link
          key={item.href}
          to={item.href}
          className={cn(
            buttonVariants({ variant: "ghost" }),
            location.pathname === item.href
              ? "bg-muted hover:bg-muted"
              : "hover:bg-transparent hover:underline",
            "justify-start"
          )}
        >
          <item.icon className="mr-2 h-4 w-4" />
          {item.title}
        </Link>
      ))}
    </nav>
  );
}

export const dashboardNavItems = [
  {
    title: "Dashboard",
    href: "/",
    icon: Settings, // Usando Settings como um ícone genérico para o dashboard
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
];