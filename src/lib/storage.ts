
import { 
  Etudiant, 
  Cours, 
  Enseignant, 
  Note, 
  Inscription, 
  Paiement, 
  Notification, 
  Diplome 
} from '@/types/student';

// Clés de stockage localStorage
const STORAGE_KEYS = {
  ETUDIANTS: 'isep_etudiants',
  COURS: 'isep_cours',
  ENSEIGNANTS: 'isep_enseignants',
  NOTES: 'isep_notes',
  INSCRIPTIONS: 'isep_inscriptions',
  PAIEMENTS: 'isep_paiements',
  NOTIFICATIONS: 'isep_notifications',
  DIPLOMES: 'isep_diplomes',
  SETTINGS: 'isep_settings'
} as const;

// Utilitaires de base pour localStorage
export class LocalStorageManager {
  static get<T>(key: string): T[] {
    if (typeof window === 'undefined') return [];
    try {
      const data = localStorage.getItem(key);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error(`Erreur lors de la lecture de ${key}:`, error);
      return [];
    }
  }

  static set<T>(key: string, data: T[]): void {
    if (typeof window === 'undefined') return;
    try {
      localStorage.setItem(key, JSON.stringify(data));
    } catch (error) {
      console.error(`Erreur lors de l'écriture de ${key}:`, error);
    }
  }

  static add<T extends { id: string }>(key: string, item: T): T {
    const items = this.get<T>(key);
    const newItem = {
      ...item,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    items.push(newItem);
    this.set(key, items);
    return newItem;
  }

  static update<T extends { id: string }>(key: string, id: string, updates: Partial<T>): T | null {
    const items = this.get<T>(key);
    const index = items.findIndex(item => item.id === id);
    if (index === -1) return null;

    const updatedItem = {
      ...items[index],
      ...updates,
      updatedAt: new Date().toISOString()
    };
    items[index] = updatedItem;
    this.set(key, items);
    return updatedItem;
  }

  static delete<T extends { id: string }>(key: string, id: string): boolean {
    const items = this.get<T>(key);
    const filteredItems = items.filter(item => item.id !== id);
    if (filteredItems.length === items.length) return false;
    this.set(key, filteredItems);
    return true;
  }

  static findById<T extends { id: string }>(key: string, id: string): T | null {
    const items = this.get<T>(key);
    return items.find(item => item.id === id) || null;
  }

  static generateId(): string {
    return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
  }
}

// Gestionnaires spécialisés pour chaque entité
export class EtudiantStorage {
  static getAll(): Etudiant[] {
    return LocalStorageManager.get<Etudiant>(STORAGE_KEYS.ETUDIANTS);
  }

  static getById(id: string): Etudiant | null {
    return LocalStorageManager.findById<Etudiant>(STORAGE_KEYS.ETUDIANTS, id);
  }

  static create(etudiant: Omit<Etudiant, 'id' | 'createdAt' | 'updatedAt'>): Etudiant {
    const newEtudiant: Etudiant = {
      ...etudiant,
      id: LocalStorageManager.generateId(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    return LocalStorageManager.add(STORAGE_KEYS.ETUDIANTS, newEtudiant);
  }

  static update(id: string, updates: Partial<Etudiant>): Etudiant | null {
    return LocalStorageManager.update<Etudiant>(STORAGE_KEYS.ETUDIANTS, id, updates);
  }

  static delete(id: string): boolean {
    return LocalStorageManager.delete<Etudiant>(STORAGE_KEYS.ETUDIANTS, id);
  }

  static search(query: string): Etudiant[] {
    const etudiants = this.getAll();
    const searchTerm = query.toLowerCase();
    return etudiants.filter(etudiant =>
      etudiant.nom.toLowerCase().includes(searchTerm) ||
      etudiant.prenom.toLowerCase().includes(searchTerm) ||
      etudiant.matricule.toLowerCase().includes(searchTerm) ||
      etudiant.email.toLowerCase().includes(searchTerm) ||
      etudiant.filiere.toLowerCase().includes(searchTerm)
    );
  }

  static getByFiliere(filiere: string): Etudiant[] {
    return this.getAll().filter(etudiant => etudiant.filiere === filiere);
  }

  static getByNiveau(niveau: string): Etudiant[] {
    return this.getAll().filter(etudiant => etudiant.niveau === niveau);
  }

  static getByStatut(statut: string): Etudiant[] {
    return this.getAll().filter(etudiant => etudiant.statut === statut);
  }
}

export class CoursStorage {
  static getAll(): Cours[] {
    return LocalStorageManager.get<Cours>(STORAGE_KEYS.COURS);
  }

  static getById(id: string): Cours | null {
    return LocalStorageManager.findById<Cours>(STORAGE_KEYS.COURS, id);
  }

  static create(cours: Omit<Cours, 'id' | 'createdAt' | 'updatedAt'>): Cours {
    const newCours: Cours = {
      ...cours,
      id: LocalStorageManager.generateId(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    return LocalStorageManager.add(STORAGE_KEYS.COURS, newCours);
  }

  static update(id: string, updates: Partial<Cours>): Cours | null {
    return LocalStorageManager.update<Cours>(STORAGE_KEYS.COURS, id, updates);
  }

  static delete(id: string): boolean {
    return LocalStorageManager.delete<Cours>(STORAGE_KEYS.COURS, id);
  }

  static getByEnseignant(enseignantId: string): Cours[] {
    return this.getAll().filter(cours => cours.enseignantId === enseignantId);
  }

  static getByFiliere(filiere: string): Cours[] {
    return this.getAll().filter(cours => cours.filiere === filiere);
  }
}

export class EnseignantStorage {
  static getAll(): Enseignant[] {
    return LocalStorageManager.get<Enseignant>(STORAGE_KEYS.ENSEIGNANTS);
  }

  static getById(id: string): Enseignant | null {
    return LocalStorageManager.findById<Enseignant>(STORAGE_KEYS.ENSEIGNANTS, id);
  }

  static create(enseignant: Omit<Enseignant, 'id' | 'createdAt' | 'updatedAt'>): Enseignant {
    const newEnseignant: Enseignant = {
      ...enseignant,
      id: LocalStorageManager.generateId(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    return LocalStorageManager.add(STORAGE_KEYS.ENSEIGNANTS, newEnseignant);
  }

  static update(id: string, updates: Partial<Enseignant>): Enseignant | null {
    return LocalStorageManager.update<Enseignant>(STORAGE_KEYS.ENSEIGNANTS, id, updates);
  }

  static delete(id: string): boolean {
    return LocalStorageManager.delete<Enseignant>(STORAGE_KEYS.ENSEIGNANTS, id);
  }
}

export class NoteStorage {
  static getAll(): Note[] {
    return LocalStorageManager.get<Note>(STORAGE_KEYS.NOTES);
  }

  static getById(id: string): Note | null {
    return LocalStorageManager.findById<Note>(STORAGE_KEYS.NOTES, id);
  }

  static create(note: Omit<Note, 'id' | 'createdAt' | 'updatedAt'>): Note {
    const newNote: Note = {
      ...note,
      id: LocalStorageManager.generateId(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    return LocalStorageManager.add(STORAGE_KEYS.NOTES, newNote);
  }

  static update(id: string, updates: Partial<Note>): Note | null {
    return LocalStorageManager.update<Note>(STORAGE_KEYS.NOTES, id, updates);
  }

  static delete(id: string): boolean {
    return LocalStorageManager.delete<Note>(STORAGE_KEYS.NOTES, id);
  }

  static getByEtudiant(etudiantId: string): Note[] {
    return this.getAll().filter(note => note.etudiantId === etudiantId);
  }

  static getByCours(coursId: string): Note[] {
    return this.getAll().filter(note => note.coursId === coursId);
  }
}

export class InscriptionStorage {
  static getAll(): Inscription[] {
    return LocalStorageManager.get<Inscription>(STORAGE_KEYS.INSCRIPTIONS);
  }

  static getById(id: string): Inscription | null {
    return LocalStorageManager.findById<Inscription>(STORAGE_KEYS.INSCRIPTIONS, id);
  }

  static create(inscription: Omit<Inscription, 'id' | 'createdAt' | 'updatedAt'>): Inscription {
    const newInscription: Inscription = {
      ...inscription,
      id: LocalStorageManager.generateId(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    return LocalStorageManager.add(STORAGE_KEYS.INSCRIPTIONS, newInscription);
  }

  static update(id: string, updates: Partial<Inscription>): Inscription | null {
    return LocalStorageManager.update<Inscription>(STORAGE_KEYS.INSCRIPTIONS, id, updates);
  }

  static delete(id: string): boolean {
    return LocalStorageManager.delete<Inscription>(STORAGE_KEYS.INSCRIPTIONS, id);
  }

  static getByEtudiant(etudiantId: string): Inscription[] {
    return this.getAll().filter(inscription => inscription.etudiantId === etudiantId);
  }
}

export class PaiementStorage {
  static getAll(): Paiement[] {
    return LocalStorageManager.get<Paiement>(STORAGE_KEYS.PAIEMENTS);
  }

  static getById(id: string): Paiement | null {
    return LocalStorageManager.findById<Paiement>(STORAGE_KEYS.PAIEMENTS, id);
  }

  static create(paiement: Omit<Paiement, 'id' | 'createdAt' | 'updatedAt'>): Paiement {
    const newPaiement: Paiement = {
      ...paiement,
      id: LocalStorageManager.generateId(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    return LocalStorageManager.add(STORAGE_KEYS.PAIEMENTS, newPaiement);
  }

  static update(id: string, updates: Partial<Paiement>): Paiement | null {
    return LocalStorageManager.update<Paiement>(STORAGE_KEYS.PAIEMENTS, id, updates);
  }

  static delete(id: string): boolean {
    return LocalStorageManager.delete<Paiement>(STORAGE_KEYS.PAIEMENTS, id);
  }

  static getByEtudiant(etudiantId: string): Paiement[] {
    return this.getAll().filter(paiement => paiement.etudiantId === etudiantId);
  }

  static getByStatut(statut: string): Paiement[] {
    return this.getAll().filter(paiement => paiement.statut === statut);
  }
}

export class NotificationStorage {
  static getAll(): Notification[] {
    return LocalStorageManager.get<Notification>(STORAGE_KEYS.NOTIFICATIONS);
  }

  static getById(id: string): Notification | null {
    return LocalStorageManager.findById<Notification>(STORAGE_KEYS.NOTIFICATIONS, id);
  }

  static create(notification: Omit<Notification, 'id' | 'createdAt' | 'updatedAt'>): Notification {
    const newNotification: Notification = {
      ...notification,
      id: LocalStorageManager.generateId(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    return LocalStorageManager.add(STORAGE_KEYS.NOTIFICATIONS, newNotification);
  }

  static update(id: string, updates: Partial<Notification>): Notification | null {
    return LocalStorageManager.update<Notification>(STORAGE_KEYS.NOTIFICATIONS, id, updates);
  }

  static delete(id: string): boolean {
    return LocalStorageManager.delete<Notification>(STORAGE_KEYS.NOTIFICATIONS, id);
  }

  static getActive(): Notification[] {
    const now = new Date().toISOString();
    return this.getAll().filter(notification => 
      notification.statut === 'Active' && 
      (!notification.dateExpiration || notification.dateExpiration > now)
    );
  }

  static markAsRead(id: string): boolean {
    const notification = this.update(id, { lue: true });
    return notification !== null;
  }
}

export class DiplomeStorage {
  static getAll(): Diplome[] {
    return LocalStorageManager.get<Diplome>(STORAGE_KEYS.DIPLOMES);
  }

  static getById(id: string): Diplome | null {
    return LocalStorageManager.findById<Diplome>(STORAGE_KEYS.DIPLOMES, id);
  }

  static create(diplome: Omit<Diplome, 'id' | 'createdAt' | 'updatedAt'>): Diplome {
    const newDiplome: Diplome = {
      ...diplome,
      id: LocalStorageManager.generateId(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    return LocalStorageManager.add(STORAGE_KEYS.DIPLOMES, newDiplome);
  }

  static update(id: string, updates: Partial<Diplome>): Diplome | null {
    return LocalStorageManager.update<Diplome>(STORAGE_KEYS.DIPLOMES, id, updates);
  }

  static delete(id: string): boolean {
    return LocalStorageManager.delete<Diplome>(STORAGE_KEYS.DIPLOMES, id);
  }

  static getByEtudiant(etudiantId: string): Diplome[] {
    return this.getAll().filter(diplome => diplome.etudiantId === etudiantId);
  }
}

// Fonction d'initialisation avec des données de démonstration
export const initializeDemoData = () => {
  if (typeof window === 'undefined') return;

  // Vérifier si les données existent déjà
  if (EtudiantStorage.getAll().length > 0) return;

  // Créer des enseignants de démonstration
  const enseignants = [
    {
      nom: 'Dupont',
      prenom: 'Jean',
      email: 'jean.dupont@isep.fr',
      telephone: '+33123456789',
      specialite: 'Informatique',
      grade: 'Professeur',
      departement: 'Informatique et Réseaux',
      statut: 'Actif' as const,
      dateEmbauche: '2015-09-01'
    },
    {
      nom: 'Martin',
      prenom: 'Marie',
      email: 'marie.martin@isep.fr',
      telephone: '+33123456790',
      specialite: 'Mathématiques',
      grade: 'Maître de Conférences',
      departement: 'Sciences Fondamentales',
      statut: 'Actif' as const,
      dateEmbauche: '2018-09-01'
    }
  ];

  const enseignantsCreated = enseignants.map(ens => EnseignantStorage.create(ens));

  // Créer des cours de démonstration
  const cours = [
    {
      code: 'INFO101',
      nom: 'Programmation Java',
      description: 'Introduction à la programmation orientée objet avec Java',
      credits: 6,
      semestre: 'S1',
      filiere: 'Informatique',
      niveau: 'L1',
      enseignantId: enseignantsCreated[0].id,
      heuresTotal: 60
    },
    {
      code: 'MATH101',
      nom: 'Mathématiques Discrètes',
      description: 'Logique, ensembles, relations et fonctions',
      credits: 4,
      semestre: 'S1',
      filiere: 'Informatique',
      niveau: 'L1',
      enseignantId: enseignantsCreated[1].id,
      heuresTotal: 45
    }
  ];

  const coursCreated = cours.map(c => CoursStorage.create(c));

  // Créer des étudiants de démonstration
  const etudiants = [
    {
      matricule: 'ISEP2024001',
      nom: 'Kouassi',
      prenom: 'Aya',
      email: 'aya.kouassi@student.isep.ci',
      telephone: '+2250123456789',
      filiere: 'Informatique',
      niveau: 'L1',
      dateInscription: '2024-09-15',
      statut: 'Actif' as const,
      sexe: 'F' as const,
      dateNaissance: '2005-03-15',
      nationalite: 'Ivoirienne'
    },
    {
      matricule: 'ISEP2024002',
      nom: 'Traoré',
      prenom: 'Moussa',
      email: 'moussa.traore@student.isep.ci',
      telephone: '+2250123456790',
      filiere: 'Informatique',
      niveau: 'L1',
      dateInscription: '2024-09-15',
      statut: 'Actif' as const,
      sexe: 'M' as const,
      dateNaissance: '2004-07-22',
      nationalite: 'Ivoirienne'
    },
    {
      matricule: 'ISEP2024003',
      nom: 'Bamba',
      prenom: 'Fatou',
      email: 'fatou.bamba@student.isep.ci',
      telephone: '+2250123456791',
      filiere: 'Génie Civil',
      niveau: 'L2',
      dateInscription: '2023-09-15',
      statut: 'Actif' as const,
      sexe: 'F' as const,
      dateNaissance: '2003-11-08',
      nationalite: 'Ivoirienne'
    }
  ];

  const etudiantsCreated = etudiants.map(etud => EtudiantStorage.create(etud));

  // Créer des inscriptions
  etudiantsCreated.forEach(etudiant => {
    InscriptionStorage.create({
      etudiantId: etudiant.id,
      anneeAcademique: '2024-2025',
      semestre: 'S1',
      filiere: etudiant.filiere,
      niveau: etudiant.niveau,
      dateInscription: etudiant.dateInscription,
      statut: 'Validée',
      fraisInscription: 500000
    });
  });

  // Créer des paiements
  etudiantsCreated.forEach((etudiant, index) => {
    PaiementStorage.create({
      etudiantId: etudiant.id,
      inscriptionId: InscriptionStorage.getByEtudiant(etudiant.id)[0].id,
      montant: 500000,
      typePaiement: 'Inscription',
      methodePaiement: 'Virement',
      statut: index === 0 ? 'Payé' : 'Non payé',
      datePaiement: index === 0 ? '2024-09-20' : undefined,
      dateEcheance: '2024-10-15',
      reference: `PAY2024${String(index + 1).padStart(3, '0')}`
    });
  });

  // Créer des notes
  etudiantsCreated.slice(0, 2).forEach(etudiant => {
    coursCreated.forEach(cours => {
      NoteStorage.create({
        etudiantId: etudiant.id,
        coursId: cours.id,
        typeEvaluation: 'Contrôle Continu',
        note: Math.floor(Math.random() * 8) + 12, // Notes entre 12 et 20
        coefficient: 1,
        semestre: 'S1',
        anneeAcademique: '2024-2025',
        dateEvaluation: '2024-11-15'
      });
    });
  });

  // Créer des notifications
  NotificationStorage.create({
    titre: 'Rappel de Paiement',
    message: 'Votre paiement de frais d\'inscription arrive à échéance le 15 octobre 2024.',
    type: 'Paiement',
    priorite: 'Haute',
    destinataires: [etudiantsCreated[1].id, etudiantsCreated[2].id],
    dateCreation: new Date().toISOString(),
    dateExpiration: '2024-10-15T23:59:59.000Z',
    statut: 'Active',
    lue: false
  });

  NotificationStorage.create({
    titre: 'Examens Partiels',
    message: 'Les examens partiels du semestre 1 auront lieu du 2 au 6 décembre 2024.',
    type: 'Examen',
    priorite: 'Normale',
    destinataires: etudiantsCreated.map(e => e.id),
    dateCreation: new Date().toISOString(),
    dateExpiration: '2024-12-06T23:59:59.000Z',
    statut: 'Active',
    lue: false
  });

  console.log('Données de démonstration initialisées avec succès !');
};
