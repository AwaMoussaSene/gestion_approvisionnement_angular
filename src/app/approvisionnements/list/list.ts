import { Component, OnInit } from '@angular/core';
import { Approvisionnement } from '../approvisionnement.model';
import { ApprovisionnementService } from '../approvisionnement';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-approvisionnement-list',
  templateUrl: './list.html',
  standalone: true,
  imports: [CommonModule]
})
export class ApprovisionnementListComponent implements OnInit {
  approvisionnements: Approvisionnement[] = [];

  constructor(private approService: ApprovisionnementService) {}

  ngOnInit(): void {
    this.approvisionnements = this.approService.getAll();
  }
}
