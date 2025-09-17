
"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { 
  EtudiantStorage, 
  PaiementStorage, 
  InscriptionStorage, 
  NotificationStorage 
} from '@/lib/storage';
import { useEffect, useState } from 'react';
import { formatDistanceToNow } from 'date-fns';
import { fr } from 'date-fns/locale';

interface ActivityItem {
  id: string;
  type: 'inscription' | 'paiement' | 'notification';
  title: string;
  description: string;
  time: string;
  status?: string;
}

export function RecentActivity() {
  const [activities, setActivities] = useState<ActivityItem[]>([]);

  useEffect(() => {
    const loadActivities = () => {
      const recentActivities: ActivityItem[] = [];

      // Récentes inscriptions
      const inscriptions = InscriptionStorage.getAll()
        .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
        .slice(0, 3);

      inscriptions.forEach(inscription => {
        const etudiant = EtudiantStorage.getById(inscription.etudiantId);
        if (etudiant) {
          recentActivities.push({
            id: inscription.id,
            type: 'inscription',
            title: 'Nouvelle inscription',
            description: `${etudiant.prenom} ${etudiant.nom} - ${inscription.filiere}`,
            time: formatDistanceToNow(new Date(inscription.createdAt), { 
              addSuffix: true, 
              locale: fr 
            }),
            status: inscription.statut
          });
        }
      });

      // Récents paiements
      const paiements = PaiementStorage.getAll()
        .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
        .slice(0, 3);

      paiements.forEach(paiement => {
        const etudiant = EtudiantStorage.getById(paiement.etudiantId);
        if (etudiant) {
          recentActivities.push({
            id: paiement.id,
            type: 'paiement',
            title: 'Paiement reçu',
            description: `${etudiant.prenom} ${etudiant.nom} - ${paiement.montant.toLocaleString()} FCFA`,
            time: formatDistanceToNow(new Date(paiement.createdAt), { 
              addSuffix: true, 
              locale: fr 
            }),
            status: paiement.statut
          });
        }
      });

      // Récentes notifications
      const notifications = NotificationStorage.getAll()
        .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
        .slice(0, 2);

      notifications.forEach(notification => {
        recentActivities.push({
          id: notification.id,
          type: 'notification',
          title: notification.titre,
          description: notification.message.substring(0, 60) + '...',
          time: formatDistanceToNow(new Date(notification.createdAt), { 
            addSuffix: true, 
            locale: fr 
          }),
          status: notification.priorite
        });
      });

      // Trier par date et prendre les 8 plus récents
      const sortedActivities = recentActivities
        .sort((a, b) => {
          // Convertir le temps relatif en timestamp pour le tri
          const timeA = new Date().getTime() - parseRelativeTime(a.time);
          const timeB = new Date().getTime() - parseRelativeTime(b.time);
          return timeB - timeA;
        })
        .slice(0, 8);

      setActivities(sortedActivities);
    };

    loadActivities();
  }, []);

  const parseRelativeTime = (relativeTime: string): number => {
    // Fonction simple pour convertir le temps relatif en millisecondes
    // Cette fonction est approximative pour le tri
    if (relativeTime.includes('minute')) return 60000;
    if (relativeTime.includes('heure')) return 3600000;
    if (relativeTime.includes('jour')) return 86400000;
    return 0;
  };

  const getStatusColor = (type: string, status?: string) => {
    if (type === 'paiement') {
      switch (status) {
        case 'Payé': return 'default';
        case 'Non payé': return 'destructive';
        case 'Partiel': return 'secondary';
        default: return 'outline';
      }
    }
    if (type === 'inscription') {
      switch (status) {
        case 'Validée': return 'default';
        case 'En cours': return 'secondary';
        case 'Annulée': return 'destructive';
        default: return 'outline';
      }
    }
    if (type === 'notification') {
      switch (status) {
        case 'Urgente': return 'destructive';
        case 'Haute': return 'secondary';
        default: return 'outline';
      }
    }
    return 'outline';
  };

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'inscription': return 'I';
      case 'paiement': return 'P';
      case 'notification': return 'N';
      default: return 'A';
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Activité Récente</CardTitle>
        <CardDescription>
          Dernières actions effectuées dans le système
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {activities.length === 0 ? (
            <p className="text-center text-muted-foreground py-4">
              Aucune activité récente
            </p>
          ) : (
            activities.map((activity) => (
              <div key={activity.id} className="flex items-start space-x-3">
                <Avatar className="h-8 w-8">
                  <AvatarFallback className="text-xs">
                    {getActivityIcon(activity.type)}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1 space-y-1">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-medium">{activity.title}</p>
                    <span className="text-xs text-muted-foreground">
                      {activity.time}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {activity.description}
                  </p>
                  {activity.status && (
                    <Badge 
                      variant={getStatusColor(activity.type, activity.status)}
                      className="text-xs"
                    >
                      {activity.status}
                    </Badge>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      </CardContent>
    </Card>
  );
}
