import { Injectable } from '@angular/core';
import { Approvisionnement } from './approvisionnement.model';

@Injectable({
  providedIn: 'root'
})
export class ApprovisionnementService {
  private approvisionnements: Approvisionnement[] = [];

  getAll() {
    return this.approvisionnements;
  }

  add(appro: Approvisionnement) {
    appro.id = this.approvisionnements.length + 1;
    appro.statut = 'Reçu';
    this.approvisionnements.push(appro);
  }
}
