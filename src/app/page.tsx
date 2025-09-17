
"use client";

import { useEffect } from 'react';
import { MainLayout } from '@/components/layout/MainLayout';
import { StatsCards } from '@/components/dashboard/StatsCards';
import { ChartsSection } from '@/components/dashboard/ChartsSection';
import { RecentActivity } from '@/components/dashboard/RecentActivity';
import { StatisticsService } from '@/lib/statistics';
import { initializeDemoData } from '@/lib/storage';

export default function DashboardPage() {
  useEffect(() => {
    // Initialiser les données de démonstration au premier chargement
    initializeDemoData();
  }, []);

  const dashboardData = StatisticsService.getStatistiquesTableauDeBord();

  return (
    <MainLayout 
      title="Tableau de Bord" 
      description="Vue d'ensemble du système de gestion des étudiants ISEP"
    >
      <div className="space-y-6">
        {/* Cartes de statistiques */}
        <StatsCards data={dashboardData.cardsData} />

        {/* Graphiques */}
        <ChartsSection data={dashboardData.chartData} />

        {/* Activité récente */}
        <div className="grid gap-6 md:grid-cols-3">
          <div className="md:col-span-2">
            <RecentActivity />
          </div>
          <div className="space-y-4">
            {/* Notifications rapides */}
            <div className="rounded-lg border bg-card p-4">
              <h3 className="font-semibold mb-2">Actions Rapides</h3>
              <div className="space-y-2">
                <button className="w-full text-left p-2 rounded hover:bg-muted text-sm">
                  + Nouvel étudiant
                </button>
                <button className="w-full text-left p-2 rounded hover:bg-muted text-sm">
                  + Enregistrer paiement
                </button>
                <button className="w-full text-left p-2 rounded hover:bg-muted text-sm">
                  + Créer notification
                </button>
                <button className="w-full text-left p-2 rounded hover:bg-muted text-sm">
                  📊 Générer rapport
                </button>
              </div>
            </div>

            {/* Alertes système */}
            <div className="rounded-lg border bg-card p-4">
              <h3 className="font-semibold mb-2">Alertes Système</h3>
              <div className="space-y-2 text-sm">
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                  <span>3 paiements en retard</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                  <span>5 inscriptions en attente</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span>Système opérationnel</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
