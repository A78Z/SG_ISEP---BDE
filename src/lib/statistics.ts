
import { 
  EtudiantStorage, 
  CoursStorage, 
  NoteStorage, 
  PaiementStorage, 
  InscriptionStorage 
} from '@/lib/storage';
import { 
  StatistiquesEtudiants, 
  StatistiquesPaiements, 
  StatistiquesAcademiques 
} from '@/types/student';

export class StatisticsService {
  static getStatistiquesEtudiants(): StatistiquesEtudiants {
    const etudiants = EtudiantStorage.getAll();
    
    const totalEtudiants = etudiants.length;
    const etudiantsActifs = etudiants.filter(e => e.statut === 'Actif').length;
    const etudiantsInactifs = etudiants.filter(e => e.statut === 'Inactif').length;
    const etudiantsDiplomes = etudiants.filter(e => e.statut === 'Diplômé').length;

    // Répartition par filière
    const repartitionParFiliere: { [filiere: string]: number } = {};
    etudiants.forEach(etudiant => {
      repartitionParFiliere[etudiant.filiere] = (repartitionParFiliere[etudiant.filiere] || 0) + 1;
    });

    // Répartition par niveau
    const repartitionParNiveau: { [niveau: string]: number } = {};
    etudiants.forEach(etudiant => {
      repartitionParNiveau[etudiant.niveau] = (repartitionParNiveau[etudiant.niveau] || 0) + 1;
    });

    // Répartition par sexe
    const repartitionParSexe: { [sexe: string]: number } = {};
    etudiants.forEach(etudiant => {
      if (etudiant.sexe) {
        const sexe = etudiant.sexe === 'M' ? 'Masculin' : 'Féminin';
        repartitionParSexe[sexe] = (repartitionParSexe[sexe] || 0) + 1;
      }
    });

    return {
      totalEtudiants,
      etudiantsActifs,
      etudiantsInactifs,
      etudiantsDiplomes,
      repartitionParFiliere,
      repartitionParNiveau,
      repartitionParSexe
    };
  }

  static getStatistiquesPaiements(): StatistiquesPaiements {
    const paiements = PaiementStorage.getAll();
    
    const totalPaiements = paiements.length;
    const montantTotal = paiements
      .filter(p => p.statut === 'Payé')
      .reduce((sum, p) => sum + p.montant, 0);
    
    const paiementsEnAttente = paiements.filter(p => p.statut === 'Non payé').length;
    const montantEnAttente = paiements
      .filter(p => p.statut === 'Non payé')
      .reduce((sum, p) => sum + p.montant, 0);
    
    const tauxRecouvrement = totalPaiements > 0 
      ? (paiements.filter(p => p.statut === 'Payé').length / totalPaiements) * 100 
      : 0;

    // Répartition par type de paiement
    const repartitionParType: { [type: string]: number } = {};
    paiements.forEach(paiement => {
      repartitionParType[paiement.typePaiement] = (repartitionParType[paiement.typePaiement] || 0) + 1;
    });

    return {
      totalPaiements,
      montantTotal,
      paiementsEnAttente,
      montantEnAttente,
      tauxRecouvrement,
      repartitionParType
    };
  }

  static getStatistiquesAcademiques(): StatistiquesAcademiques {
    const cours = CoursStorage.getAll();
    const notes = NoteStorage.getAll();
    
    const totalCours = cours.length;
    
    // Calcul de la moyenne générale
    const moyenneGenerale = notes.length > 0 
      ? notes.reduce((sum, note) => sum + note.note, 0) / notes.length 
      : 0;
    
    // Calcul du taux de réussite (notes >= 10)
    const notesReussies = notes.filter(note => note.note >= 10).length;
    const tauxReussite = notes.length > 0 ? (notesReussies / notes.length) * 100 : 0;
    
    // Répartition des notes par tranches
    const repartitionNotes: { [tranche: string]: number } = {
      'Excellent (18-20)': notes.filter(n => n.note >= 18).length,
      'Très Bien (16-17)': notes.filter(n => n.note >= 16 && n.note < 18).length,
      'Bien (14-15)': notes.filter(n => n.note >= 14 && n.note < 16).length,
      'Assez Bien (12-13)': notes.filter(n => n.note >= 12 && n.note < 14).length,
      'Passable (10-11)': notes.filter(n => n.note >= 10 && n.note < 12).length,
      'Insuffisant (0-9)': notes.filter(n => n.note < 10).length
    };

    // Évolution des résultats par période (simulée)
    const evolutionResultats: { [periode: string]: number } = {
      'Sept 2024': 14.2,
      'Oct 2024': 14.8,
      'Nov 2024': 15.1,
      'Déc 2024': moyenneGenerale
    };

    return {
      totalCours,
      moyenneGenerale,
      tauxReussite,
      repartitionNotes,
      evolutionResultats
    };
  }

  static getStatistiquesTableauDeBord() {
    const etudiants = this.getStatistiquesEtudiants();
    const paiements = this.getStatistiquesPaiements();
    const academiques = this.getStatistiquesAcademiques();
    const inscriptions = InscriptionStorage.getAll();

    return {
      cardsData: [
        {
          title: 'Total Étudiants',
          value: etudiants.totalEtudiants.toString(),
          change: '+12%',
          trend: 'up' as const,
          icon: 'users'
        },
        {
          title: 'Étudiants Actifs',
          value: etudiants.etudiantsActifs.toString(),
          change: '+5%',
          trend: 'up' as const,
          icon: 'user-check'
        },
        {
          title: 'Paiements en Attente',
          value: paiements.paiementsEnAttente.toString(),
          change: '-8%',
          trend: 'down' as const,
          icon: 'credit-card'
        },
        {
          title: 'Taux de Réussite',
          value: `${academiques.tauxReussite.toFixed(1)}%`,
          change: '+3%',
          trend: 'up' as const,
          icon: 'trophy'
        }
      ],
      chartData: {
        repartitionFiliere: Object.entries(etudiants.repartitionParFiliere).map(([name, value]) => ({
          name,
          value,
          fill: this.getColorForFiliere(name)
        })),
        evolutionPaiements: [
          { mois: 'Sept', montant: 2500000, paiements: 15 },
          { mois: 'Oct', montant: 3200000, paiements: 22 },
          { mois: 'Nov', montant: 2800000, paiements: 18 },
          { mois: 'Déc', montant: paiements.montantTotal, paiements: paiements.totalPaiements }
        ],
        repartitionNotes: Object.entries(academiques.repartitionNotes).map(([name, value]) => ({
          name: name.split(' ')[0],
          value,
          fill: this.getColorForNote(name)
        }))
      }
    };
  }

  private static getColorForFiliere(filiere: string): string {
    const colors: { [key: string]: string } = {
      'Informatique': 'hsl(var(--chart-1))',
      'Génie Civil': 'hsl(var(--chart-2))',
      'Électronique': 'hsl(var(--chart-3))',
      'Mécanique': 'hsl(var(--chart-4))',
      'Télécommunications': 'hsl(var(--chart-5))'
    };
    return colors[filiere] || 'hsl(var(--chart-1))';
  }

  private static getColorForNote(tranche: string): string {
    const colors: { [key: string]: string } = {
      'Excellent': '#22c55e',
      'Très': '#84cc16',
      'Bien': '#eab308',
      'Assez': '#f97316',
      'Passable': '#ef4444',
      'Insuffisant': '#dc2626'
    };
    const key = Object.keys(colors).find(k => tranche.includes(k));
    return colors[key || 'Insuffisant'];
  }
}
