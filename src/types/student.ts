
export interface Etudiant {
  id: string;
  matricule: string;
  nom: string;
  prenom: string;
  email: string;
  telephone: string;
  filiere: string;
  niveau: string;
  dateInscription: string;
  statut: 'Actif' | 'Inactif' | 'Diplômé';
  photo?: string;
  adresse?: string;
  dateNaissance?: string;
  lieuNaissance?: string;
  nationalite?: string;
  sexe?: 'M' | 'F';
  createdAt: string;
  updatedAt: string;
}

export interface Cours {
  id: string;
  code: string;
  nom: string;
  description?: string;
  credits: number;
  semestre: string;
  filiere: string;
  niveau: string;
  enseignantId: string;
  heuresTotal: number;
  createdAt: string;
  updatedAt: string;
}

export interface Enseignant {
  id: string;
  nom: string;
  prenom: string;
  email: string;
  telephone: string;
  specialite: string;
  grade: string;
  departement: string;
  statut: 'Actif' | 'Inactif';
  dateEmbauche: string;
  createdAt: string;
  updatedAt: string;
}

export interface Note {
  id: string;
  etudiantId: string;
  coursId: string;
  typeEvaluation: 'Contrôle Continu' | 'Examen Partiel' | 'Examen Final' | 'Projet' | 'TP';
  note: number;
  coefficient: number;
  semestre: string;
  anneeAcademique: string;
  dateEvaluation: string;
  commentaire?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Inscription {
  id: string;
  etudiantId: string;
  anneeAcademique: string;
  semestre: string;
  filiere: string;
  niveau: string;
  dateInscription: string;
  statut: 'En cours' | 'Validée' | 'Annulée';
  fraisInscription: number;
  createdAt: string;
  updatedAt: string;
}

export interface Paiement {
  id: string;
  etudiantId: string;
  inscriptionId: string;
  montant: number;
  typePaiement: 'Inscription' | 'Scolarité' | 'Examen' | 'Certificat' | 'Autre';
  methodePaiement: 'Espèces' | 'Chèque' | 'Virement' | 'Carte bancaire' | 'Mobile Money';
  statut: 'Payé' | 'Non payé' | 'Partiel' | 'Remboursé';
  datePaiement?: string;
  dateEcheance: string;
  reference: string;
  commentaire?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Notification {
  id: string;
  titre: string;
  message: string;
  type: 'Paiement' | 'Examen' | 'Résultat' | 'Inscription' | 'Général';
  priorite: 'Basse' | 'Normale' | 'Haute' | 'Urgente';
  destinataires: string[]; // IDs des étudiants concernés
  dateCreation: string;
  dateExpiration?: string;
  statut: 'Active' | 'Expirée' | 'Archivée';
  lue: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Diplome {
  id: string;
  etudiantId: string;
  typeDiplome: 'Licence' | 'Master' | 'Doctorat' | 'Certificat' | 'Attestation';
  filiere: string;
  niveau: string;
  anneeObtention: string;
  mention?: 'Passable' | 'Assez Bien' | 'Bien' | 'Très Bien' | 'Excellent';
  moyenneGenerale: number;
  numeroSerie: string;
  dateDelivrance: string;
  statut: 'En cours' | 'Délivré' | 'Annulé';
  createdAt: string;
  updatedAt: string;
}

// Types pour les statistiques
export interface StatistiquesEtudiants {
  totalEtudiants: number;
  etudiantsActifs: number;
  etudiantsInactifs: number;
  etudiantsDiplomes: number;
  repartitionParFiliere: { [filiere: string]: number };
  repartitionParNiveau: { [niveau: string]: number };
  repartitionParSexe: { [sexe: string]: number };
}

export interface StatistiquesPaiements {
  totalPaiements: number;
  montantTotal: number;
  paiementsEnAttente: number;
  montantEnAttente: number;
  tauxRecouvrement: number;
  repartitionParType: { [type: string]: number };
}

export interface StatistiquesAcademiques {
  totalCours: number;
  moyenneGenerale: number;
  tauxReussite: number;
  repartitionNotes: { [tranche: string]: number };
  evolutionResultats: { [periode: string]: number };
}

// Types pour les filtres et recherches
export interface FiltreEtudiant {
  filiere?: string;
  niveau?: string;
  statut?: string;
  anneeInscription?: string;
  recherche?: string;
}

export interface FiltrePaiement {
  statut?: string;
  typePaiement?: string;
  dateDebut?: string;
  dateFin?: string;
  etudiantId?: string;
}

export interface FiltreNote {
  coursId?: string;
  semestre?: string;
  anneeAcademique?: string;
  typeEvaluation?: string;
  etudiantId?: string;
}
