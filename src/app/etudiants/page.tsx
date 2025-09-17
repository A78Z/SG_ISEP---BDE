

"use client";

import { useState, useEffect, useCallback } from 'react';
import { MainLayout } from '@/components/layout/MainLayout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { EtudiantStorage } from '@/lib/storage';
import { Etudiant } from '@/types/student';
import { Plus, Search, Filter, Edit, Trash2, Eye, Phone, Mail } from 'lucide-react';
import { toast } from 'sonner';

const filieres = [
  'Informatique',
  'Génie Civil',
  'Électronique',
  'Mécanique',
  'Télécommunications'
];

const niveaux = ['L1', 'L2', 'L3', 'M1', 'M2'];
const statuts = ['Actif', 'Inactif', 'Diplômé'] as const;

type StatutType = typeof statuts[number];

export default function EtudiantsPage() {
  const [etudiants, setEtudiants] = useState<Etudiant[]>([]);
  const [filteredEtudiants, setFilteredEtudiants] = useState<Etudiant[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedFiliere, setSelectedFiliere] = useState<string>('');
  const [selectedNiveau, setSelectedNiveau] = useState<string>('');
  const [selectedStatut, setSelectedStatut] = useState<string>('');
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [selectedEtudiant, setSelectedEtudiant] = useState<Etudiant | null>(null);
  const [formData, setFormData] = useState({
    matricule: '',
    nom: '',
    prenom: '',
    email: '',
    telephone: '',
    filiere: '',
    niveau: '',
    dateInscription: '',
    statut: 'Actif' as StatutType,
    adresse: '',
    dateNaissance: '',
    lieuNaissance: '',
    nationalite: '',
    sexe: undefined as 'M' | 'F' | undefined
  });

  useEffect(() => {
    loadEtudiants();
  }, []);

  const filterEtudiants = useCallback(() => {
    let filtered = etudiants;

    if (searchTerm) {
      filtered = filtered.filter(etudiant =>
        etudiant.nom.toLowerCase().includes(searchTerm.toLowerCase()) ||
        etudiant.prenom.toLowerCase().includes(searchTerm.toLowerCase()) ||
        etudiant.matricule.toLowerCase().includes(searchTerm.toLowerCase()) ||
        etudiant.email.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (selectedFiliere) {
      filtered = filtered.filter(etudiant => etudiant.filiere === selectedFiliere);
    }

    if (selectedNiveau) {
      filtered = filtered.filter(etudiant => etudiant.niveau === selectedNiveau);
    }

    if (selectedStatut) {
      filtered = filtered.filter(etudiant => etudiant.statut === selectedStatut);
    }

    setFilteredEtudiants(filtered);
  }, [etudiants, searchTerm, selectedFiliere, selectedNiveau, selectedStatut]);

  useEffect(() => {
    filterEtudiants();
  }, [filterEtudiants]);

  const loadEtudiants = () => {
    const data = EtudiantStorage.getAll();
    setEtudiants(data);
  };

  const resetForm = () => {
    setFormData({
      matricule: '',
      nom: '',
      prenom: '',
      email: '',
      telephone: '',
      filiere: '',
      niveau: '',
      dateInscription: '',
      statut: 'Actif',
      adresse: '',
      dateNaissance: '',
      lieuNaissance: '',
      nationalite: '',
      sexe: undefined
    });
  };

  const generateMatricule = () => {
    const year = new Date().getFullYear();
    const count = etudiants.length + 1;
    return `ISEP${year}${String(count).padStart(3, '0')}`;
  };

  const handleAdd = () => {
    if (!formData.nom || !formData.prenom || !formData.email || !formData.filiere || !formData.niveau) {
      toast.error('Veuillez remplir tous les champs obligatoires');
      return;
    }

    const matricule = formData.matricule || generateMatricule();
    
    try {
      // Créer l'objet étudiant avec seulement les champs non vides
      const etudiantData: any = {
        matricule,
        nom: formData.nom,
        prenom: formData.prenom,
        email: formData.email,
        telephone: formData.telephone,
        filiere: formData.filiere,
        niveau: formData.niveau,
        dateInscription: formData.dateInscription || new Date().toISOString().split('T')[0],
        statut: formData.statut
      };

      // Ajouter les champs optionnels seulement s'ils ne sont pas vides
      if (formData.adresse?.trim()) {
        etudiantData.adresse = formData.adresse;
      }
      if (formData.dateNaissance?.trim()) {
        etudiantData.dateNaissance = formData.dateNaissance;
      }
      if (formData.lieuNaissance?.trim()) {
        etudiantData.lieuNaissance = formData.lieuNaissance;
      }
      if (formData.nationalite?.trim()) {
        etudiantData.nationalite = formData.nationalite;
      }
      if (formData.sexe) {
        etudiantData.sexe = formData.sexe;
      }
      
      EtudiantStorage.create(etudiantData);
      
      loadEtudiants();
      setIsAddDialogOpen(false);
      resetForm();
      toast.success('Étudiant ajouté avec succès');
    } catch (error) {
      toast.error('Erreur lors de l\'ajout de l\'étudiant');
    }
  };

  const handleEdit = (etudiant: Etudiant) => {
    setSelectedEtudiant(etudiant);
    setFormData({
      matricule: etudiant.matricule,
      nom: etudiant.nom,
      prenom: etudiant.prenom,
      email: etudiant.email,
      telephone: etudiant.telephone,
      filiere: etudiant.filiere,
      niveau: etudiant.niveau,
      dateInscription: etudiant.dateInscription,
      statut: etudiant.statut as StatutType, // Cast explicite pour résoudre l'erreur TypeScript
      adresse: etudiant.adresse || '',
      dateNaissance: etudiant.dateNaissance || '',
      lieuNaissance: etudiant.lieuNaissance || '',
      nationalite: etudiant.nationalite || '',
      sexe: etudiant.sexe || undefined
    });
    setIsEditDialogOpen(true);
  };

  const handleUpdate = () => {
    if (!selectedEtudiant || !formData.nom || !formData.prenom || !formData.email) {
      toast.error('Veuillez remplir tous les champs obligatoires');
      return;
    }

    try {
      // Créer l'objet de mise à jour avec seulement les champs non vides
      const updateData: any = {
        matricule: formData.matricule,
        nom: formData.nom,
        prenom: formData.prenom,
        email: formData.email,
        telephone: formData.telephone,
        filiere: formData.filiere,
        niveau: formData.niveau,
        dateInscription: formData.dateInscription,
        statut: formData.statut
      };

      // Ajouter les champs optionnels seulement s'ils ne sont pas vides
      if (formData.adresse?.trim()) {
        updateData.adresse = formData.adresse;
      }
      if (formData.dateNaissance?.trim()) {
        updateData.dateNaissance = formData.dateNaissance;
      }
      if (formData.lieuNaissance?.trim()) {
        updateData.lieuNaissance = formData.lieuNaissance;
      }
      if (formData.nationalite?.trim()) {
        updateData.nationalite = formData.nationalite;
      }
      if (formData.sexe) {
        updateData.sexe = formData.sexe;
      }

      EtudiantStorage.update(selectedEtudiant.id, updateData);
      loadEtudiants();
      setIsEditDialogOpen(false);
      setSelectedEtudiant(null);
      resetForm();
      toast.success('Étudiant modifié avec succès');
    } catch (error) {
      toast.error('Erreur lors de la modification de l\'étudiant');
    }
  };

  const handleDelete = (etudiant: Etudiant) => {
    if (confirm(`Êtes-vous sûr de vouloir supprimer ${etudiant.prenom} ${etudiant.nom} ?`)) {
      try {
        EtudiantStorage.delete(etudiant.id);
        loadEtudiants();
        toast.success('Étudiant supprimé avec succès');
      } catch (error) {
        toast.error('Erreur lors de la suppression de l\'étudiant');
      }
    }
  };

  const getStatusColor = (statut: string) => {
    switch (statut) {
      case 'Actif': return 'default';
      case 'Inactif': return 'secondary';
      case 'Diplômé': return 'outline';
      default: return 'outline';
    }
  };

  const getInitials = (nom: string, prenom: string) => {
    return `${prenom.charAt(0)}${nom.charAt(0)}`.toUpperCase();
  };

  return (
    <MainLayout 
      title="Gestion des Étudiants" 
      description="Gérer les profils et informations des étudiants"
    >
      <div className="space-y-6">
        {/* En-tête avec statistiques */}
        <div className="grid gap-4 md:grid-cols-4">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Total Étudiants
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{etudiants.length}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Étudiants Actifs
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {etudiants.filter(e => e.statut === 'Actif').length}
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Nouvelles Inscriptions
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {etudiants.filter(e => {
                  const inscriptionDate = new Date(e.dateInscription);
                  const thisMonth = new Date();
                  return inscriptionDate.getMonth() === thisMonth.getMonth() &&
                         inscriptionDate.getFullYear() === thisMonth.getFullYear();
                }).length}
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Diplômés
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {etudiants.filter(e => e.statut === 'Diplômé').length}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Barre d'outils */}
        <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
          <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center flex-1">
            {/* Recherche */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Rechercher un étudiant..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-64 pl-10"
              />
            </div>

            {/* Filtres */}
            <div className="flex gap-2">
              <Select value={selectedFiliere} onValueChange={setSelectedFiliere}>
                <SelectTrigger className="w-40">
                  <SelectValue placeholder="Filière" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="">Toutes les filières</SelectItem>
                  {filieres.map(filiere => (
                    <SelectItem key={filiere} value={filiere}>{filiere}</SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={selectedNiveau} onValueChange={setSelectedNiveau}>
                <SelectTrigger className="w-32">
                  <SelectValue placeholder="Niveau" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="">Tous les niveaux</SelectItem>
                  {niveaux.map(niveau => (
                    <SelectItem key={niveau} value={niveau}>{niveau}</SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={selectedStatut} onValueChange={setSelectedStatut}>
                <SelectTrigger className="w-32">
                  <SelectValue placeholder="Statut" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="">Tous les statuts</SelectItem>
                  {statuts.map(statut => (
                    <SelectItem key={statut} value={statut}>{statut}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Bouton d'ajout */}
          <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
            <DialogTrigger asChild>
              <Button onClick={() => setIsAddDialogOpen(true)}>
                <Plus className="h-4 w-4 mr-2" />
                Nouvel Étudiant
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>Ajouter un Nouvel Étudiant</DialogTitle>
                <DialogDescription>
                  Remplissez les informations de l'étudiant
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="matricule">Matricule</Label>
                    <Input
                      id="matricule"
                      placeholder="Auto-généré si vide"
                      value={formData.matricule}
                      onChange={(e) => setFormData({...formData, matricule: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="dateInscription">Date d'inscription</Label>
                    <Input
                      id="dateInscription"
                      type="date"
                      value={formData.dateInscription}
                      onChange={(e) => setFormData({...formData, dateInscription: e.target.value})}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="nom">Nom *</Label>
                    <Input
                      id="nom"
                      value={formData.nom}
                      onChange={(e) => setFormData({...formData, nom: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="prenom">Prénom *</Label>
                    <Input
                      id="prenom"
                      value={formData.prenom}
                      onChange={(e) => setFormData({...formData, prenom: e.target.value})}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="email">Email *</Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="telephone">Téléphone</Label>
                    <Input
                      id="telephone"
                      value={formData.telephone}
                      onChange={(e) => setFormData({...formData, telephone: e.target.value})}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="filiere">Filière *</Label>
                    <Select value={formData.filiere} onValueChange={(value) => setFormData({...formData, filiere: value})}>
                      <SelectTrigger>
                        <SelectValue placeholder="Choisir une filière" />
                      </SelectTrigger>
                      <SelectContent>
                        {filieres.map(filiere => (
                          <SelectItem key={filiere} value={filiere}>{filiere}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="niveau">Niveau *</Label>
                    <Select value={formData.niveau} onValueChange={(value) => setFormData({...formData, niveau: value})}>
                      <SelectTrigger>
                        <SelectValue placeholder="Choisir un niveau" />
                      </SelectTrigger>
                      <SelectContent>
                        {niveaux.map(niveau => (
                          <SelectItem key={niveau} value={niveau}>{niveau}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="sexe">Sexe</Label>
                    <Select value={formData.sexe || ''} onValueChange={(value: string) => setFormData({...formData, sexe: value === '' ? undefined : value as 'M' | 'F'})}>
                      <SelectTrigger>
                        <SelectValue placeholder="Choisir" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="">Non spécifié</SelectItem>
                        <SelectItem value="M">Masculin</SelectItem>
                        <SelectItem value="F">Féminin</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="dateNaissance">Date de naissance</Label>
                    <Input
                      id="dateNaissance"
                      type="date"
                      value={formData.dateNaissance}
                      onChange={(e) => setFormData({...formData, dateNaissance: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="lieuNaissance">Lieu de naissance</Label>
                    <Input
                      id="lieuNaissance"
                      value={formData.lieuNaissance}
                      onChange={(e) => setFormData({...formData, lieuNaissance: e.target.value})}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="nationalite">Nationalité</Label>
                  <Input
                    id="nationalite"
                    value={formData.nationalite}
                    onChange={(e) => setFormData({...formData, nationalite: e.target.value})}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="adresse">Adresse</Label>
                  <Textarea
                    id="adresse"
                    value={formData.adresse}
                    onChange={(e) => setFormData({...formData, adresse: e.target.value})}
                  />
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
                  Annuler
                </Button>
                <Button onClick={handleAdd}>Ajouter</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>

        {/* Tableau des étudiants */}
        <Card>
          <CardHeader>
            <CardTitle>
              Liste des Étudiants ({filteredEtudiants.length})
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Étudiant</TableHead>
                  <TableHead>Matricule</TableHead>
                  <TableHead>Filière</TableHead>
                  <TableHead>Niveau</TableHead>
                  <TableHead>Contact</TableHead>
                  <TableHead>Statut</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredEtudiants.map((etudiant) => (
                  <TableRow key={etudiant.id}>
                    <TableCell>
                      <div className="flex items-center space-x-3">
                        <Avatar>
                          <AvatarFallback>
                            {getInitials(etudiant.nom, etudiant.prenom)}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <div className="font-medium">
                            {etudiant.prenom} {etudiant.nom}
                          </div>
                          <div className="text-sm text-muted-foreground">
                            {etudiant.email}
                          </div>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="font-mono">
                      {etudiant.matricule}
                    </TableCell>
                    <TableCell>{etudiant.filiere}</TableCell>
                    <TableCell>
                      <Badge variant="outline">{etudiant.niveau}</Badge>
                    </TableCell>
                    <TableCell>
                      <div className="space-y-1">
                        {etudiant.telephone && (
                          <div className="flex items-center text-sm">
                            <Phone className="h-3 w-3 mr-1" />
                            {etudiant.telephone}
                          </div>
                        )}
                        <div className="flex items-center text-sm">
                          <Mail className="h-3 w-3 mr-1" />
                          {etudiant.email}
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant={getStatusColor(etudiant.statut)}>
                        {etudiant.statut}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center space-x-2">
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleEdit(etudiant)}
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleDelete(etudiant)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
            
            {filteredEtudiants.length === 0 && (
              <div className="text-center py-8">
                <p className="text-muted-foreground">
                  Aucun étudiant trouvé avec les critères sélectionnés
                </p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Dialog de modification */}
        <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Modifier l'Étudiant</DialogTitle>
              <DialogDescription>
                Modifiez les informations de l'étudiant
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="edit-matricule">Matricule</Label>
                  <Input
                    id="edit-matricule"
                    value={formData.matricule}
                    onChange={(e) => setFormData({...formData, matricule: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="edit-statut">Statut</Label>
                  <Select value={formData.statut} onValueChange={(value: StatutType) => setFormData({...formData, statut: value})}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {statuts.map(statut => (
                        <SelectItem key={statut} value={statut}>{statut}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="edit-nom">Nom *</Label>
                  <Input
                    id="edit-nom"
                    value={formData.nom}
                    onChange={(e) => setFormData({...formData, nom: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="edit-prenom">Prénom *</Label>
                  <Input
                    id="edit-prenom"
                    value={formData.prenom}
                    onChange={(e) => setFormData({...formData, prenom: e.target.value})}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="edit-email">Email *</Label>
                  <Input
                    id="edit-email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="edit-telephone">Téléphone</Label>
                  <Input
                    id="edit-telephone"
                    value={formData.telephone}
                    onChange={(e) => setFormData({...formData, telephone: e.target.value})}
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="edit-filiere">Filière *</Label>
                  <Select value={formData.filiere} onValueChange={(value) => setFormData({...formData, filiere: value})}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {filieres.map(filiere => (
                        <SelectItem key={filiere} value={filiere}>{filiere}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="edit-niveau">Niveau *</Label>
                  <Select value={formData.niveau} onValueChange={(value) => setFormData({...formData, niveau: value})}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {niveaux.map(niveau => (
                        <SelectItem key={niveau} value={niveau}>{niveau}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="edit-sexe">Sexe</Label>
                  <Select value={formData.sexe || ''} onValueChange={(value: string) => setFormData({...formData, sexe: value === '' ? undefined : value as 'M' | 'F'})}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="">Non spécifié</SelectItem>
                      <SelectItem value="M">Masculin</SelectItem>
                      <SelectItem value="F">Féminin</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="edit-adresse">Adresse</Label>
                <Textarea
                  id="edit-adresse"
                  value={formData.adresse}
                  onChange={(e) => setFormData({...formData, adresse: e.target.value})}
                />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsEditDialogOpen(false)}>
                Annuler
              </Button>
              <Button onClick={handleUpdate}>Modifier</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </MainLayout>
  );
}

