import { Component, OnInit } from '@angular/core';
import { Employe } from '../model/employe.model';
import { ActivatedRoute, Router } from '@angular/router';
import { EmployeService } from '../services/employe.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Departement } from '../model/departement.model';

@Component({
  selector: 'app-update-employe',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './update-employe.component.html',
  styles: ``,
})
export class UpdateEmployeComponent implements OnInit {
  currentEmploye = new Employe();
  departements!: Departement[];
  updatedDepId!: number;

  constructor(
    private activatedRoute: ActivatedRoute,
    private router: Router,
    private employeService: EmployeService
  ) {}

  ngOnInit(): void {
    this.employeService.listeDepartements().
      subscribe(deps => {
        console.log(deps);
        this.departements = deps._embedded.departements;
      });

    this.employeService.consulterEmploye(this.activatedRoute.snapshot.params['id']).
      subscribe(emp => { 
        this.currentEmploye = emp; 
        this.updatedDepId = this.currentEmploye.departement.idDepartement;
      });
  }

  updateEmploye() {
    this.currentEmploye.departement = this.departements.find(
      (dep) => dep.idDepartement == this.updatedDepId
    )!;
    this.employeService.updateEmploye(this.currentEmploye).subscribe((emp) => {
      this.router.navigate(['employes']);
    });
  }
}