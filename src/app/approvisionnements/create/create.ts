
import { Component } from '@angular/core';
import { ApprovisionnementService } from '../approvisionnement';
import { Approvisionnement, Article } from '../approvisionnement.model';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-approvisionnement-create',
  templateUrl: './create.html',
  standalone: true,
  imports: [CommonModule, FormsModule]
})
export class ApprovisionnementCreateComponent {
  appro: Approvisionnement = {
    date: '',
    fournisseur: '',
    reference: '',
    observations: '',
    articles: [],
    montantTotal: 0
  };

  article: Article = { nom: '', quantite: 0, prixUnitaire: 0, montant: 0 };

  constructor(private approService: ApprovisionnementService, private router: Router) {}

  ajouterArticle() {
    this.article.montant = this.article.quantite * this.article.prixUnitaire;
    this.appro.articles.push({ ...this.article });
    this.appro.montantTotal += this.article.montant;
    this.article = { nom: '', quantite: 0, prixUnitaire: 0, montant: 0 };
  }

  enregistrer() {
    this.approService.add(this.appro);
    this.router.navigate(['/approvisionnements']);
  }
}

