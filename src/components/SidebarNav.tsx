"use client";

import { Link, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";
import { Car, Users, Home, FileText } from "lucide-react"; // Importando ícones

export const dashboardNavItems = [
  {
    title: "Dashboard",
    href: "/",
    icon: <Home className="mr-2 h-4 w-4" />,
  },
  {
    title: "Veículos",
    href: "/vehicles",
    icon: <Car className="mr-2 h-4 w-4" />,
  },
  {
    title: "Condutores/Proprietários",
    href: "/drivers-owners",
    icon: <Users className="mr-2 h-4 w-4" />,
  },
  {
    title: "Contratos",
    href: "/contracts",
    icon: <FileText className="mr-2 h-4 w-4" />,
  },
];

interface SidebarNavProps extends React.HTMLAttributes<HTMLElement> {
  items: {
    href: string;
    title: string;
    icon: React.ReactNode;
  }[];
}

export function SidebarNav({ className, items, ...props }: SidebarNavProps) {
  const location = useLocation();

  return (
    <nav
      className={cn(
        "flex space-x-2 lg:flex-col lg:space-x-0 lg:space-y-1",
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
          {item.icon}
          {item.title}
        </Link>
      ))}
    </nav>
  );
}