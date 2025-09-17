
"use client";

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { ThemeToggle } from '@/components/ThemeToggle';
import {
  Users,
  GraduationCap,
  BookOpen,
  UserCheck,
  CreditCard,
  Bell,
  BarChart3,
  FileText,
  Settings,
  Menu,
  X,
  Home,
  Award
} from 'lucide-react';

interface SidebarProps {
  className?: string;
}

const menuItems = [
  {
    title: 'Tableau de Bord',
    href: '/',
    icon: Home,
    description: 'Vue d\'ensemble du système'
  },
  {
    title: 'Gestion des Étudiants',
    href: '/etudiants',
    icon: Users,
    description: 'Gérer les profils étudiants'
  },
  {
    title: 'Suivi Académique',
    href: '/academique',
    icon: GraduationCap,
    description: 'Notes et parcours académiques'
  },
  {
    title: 'Gestion des Cours',
    href: '/cours',
    icon: BookOpen,
    description: 'Catalogue des cours'
  },
  {
    title: 'Enseignants',
    href: '/enseignants',
    icon: UserCheck,
    description: 'Gestion du corps enseignant'
  },
  {
    title: 'Inscriptions',
    href: '/inscriptions',
    icon: FileText,
    description: 'Gestion des inscriptions'
  },
  {
    title: 'Paiements',
    href: '/paiements',
    icon: CreditCard,
    description: 'Suivi des paiements'
  },
  {
    title: 'Diplômes',
    href: '/diplomes',
    icon: Award,
    description: 'Gestion des diplômes'
  },
  {
    title: 'Notifications',
    href: '/notifications',
    icon: Bell,
    description: 'Centre de notifications'
  },
  {
    title: 'Statistiques',
    href: '/statistiques',
    icon: BarChart3,
    description: 'Rapports et analyses'
  }
];

export function Sidebar({ className }: SidebarProps) {
  const pathname = usePathname();
  const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    <div className={cn(
      "flex flex-col h-screen bg-card border-r transition-all duration-300",
      isCollapsed ? "w-16" : "w-64",
      className
    )}>
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b">
        {!isCollapsed && (
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <GraduationCap className="w-5 h-5 text-primary-foreground" />
            </div>
            <div>
              <h2 className="text-lg font-semibold">ISEP</h2>
              <p className="text-xs text-muted-foreground">Gestion Étudiants</p>
            </div>
          </div>
        )}
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="h-8 w-8"
        >
          {isCollapsed ? <Menu className="h-4 w-4" /> : <X className="h-4 w-4" />}
        </Button>
      </div>

      {/* Navigation */}
      <ScrollArea className="flex-1 px-3 py-4">
        <nav className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            
            return (
              <Link key={item.href} href={item.href}>
                <Button
                  variant={isActive ? "secondary" : "ghost"}
                  className={cn(
                    "w-full justify-start h-10 px-3",
                    isCollapsed && "px-2 justify-center",
                    isActive && "bg-primary/10 text-primary hover:bg-primary/20"
                  )}
                >
                  <Icon className={cn("h-4 w-4", !isCollapsed && "mr-3")} />
                  {!isCollapsed && (
                    <div className="flex flex-col items-start">
                      <span className="text-sm font-medium">{item.title}</span>
                      <span className="text-xs text-muted-foreground">
                        {item.description}
                      </span>
                    </div>
                  )}
                </Button>
              </Link>
            );
          })}
        </nav>
      </ScrollArea>

      {/* Footer */}
      <div className="p-4 border-t">
        <div className={cn(
          "flex items-center justify-between",
          isCollapsed && "justify-center"
        )}>
          <ThemeToggle />
          {!isCollapsed && (
            <Button variant="ghost" size="icon">
              <Settings className="h-4 w-4" />
            </Button>
          )}
        </div>
        {!isCollapsed && (
          <div className="mt-3 text-center">
            <p className="text-xs text-muted-foreground">
              Version 1.0.0
            </p>
            <p className="text-xs text-muted-foreground">
              © 2024 ISEP
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
