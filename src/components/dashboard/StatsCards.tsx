
"use client";

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Users, 
  UserCheck, 
  CreditCard, 
  Trophy,
  TrendingUp,
  TrendingDown
} from 'lucide-react';

interface StatsCardProps {
  title: string;
  value: string;
  change: string;
  trend: 'up' | 'down';
  icon: string;
}

const iconMap = {
  users: Users,
  'user-check': UserCheck,
  'credit-card': CreditCard,
  trophy: Trophy
};

export function StatsCard({ title, value, change, trend, icon }: StatsCardProps) {
  const Icon = iconMap[icon as keyof typeof iconMap] || Users;
  const TrendIcon = trend === 'up' ? TrendingUp : TrendingDown;
  
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">
          {title}
        </CardTitle>
        <Icon className="h-4 w-4 text-muted-foreground" />
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{value}</div>
        <div className="flex items-center space-x-1 text-xs text-muted-foreground">
          <TrendIcon className={`h-3 w-3 ${trend === 'up' ? 'text-green-500' : 'text-red-500'}`} />
          <Badge 
            variant={trend === 'up' ? 'default' : 'destructive'}
            className="text-xs"
          >
            {change}
          </Badge>
          <span>par rapport au mois dernier</span>
        </div>
      </CardContent>
    </Card>
  );
}

interface StatsCardsProps {
  data: StatsCardProps[];
}

export function StatsCards({ data }: StatsCardsProps) {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {data.map((card, index) => (
        <StatsCard key={index} {...card} />
      ))}
    </div>
  );
}
