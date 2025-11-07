export interface Article {
  nom: string;
  quantite: number;
  prixUnitaire: number;
  montant: number;
}

export interface Approvisionnement {
  id?: number;
  date: string;
  fournisseur: string;
  reference: string;
  observations?: string;
  articles: Article[];
  montantTotal: number;
  statut?: string;
}
