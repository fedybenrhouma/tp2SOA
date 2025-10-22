import { Component, OnInit } from '@angular/core';
import { Employe } from '../model/employe.model';
import { Departement } from '../model/departement.model';
import { EmployeService } from '../services/employe.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-recherche-par-departement',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './recherche-par-departement.component.html',
  styles: ``
})
export class RechercheParDepartementComponent implements OnInit {

  employes: Employe[] = [];
  IdDepartement: any;
  departements! : Departement[];

  constructor(private employeService: EmployeService) { }

  ngOnInit(): void {
    this.employeService.listeDepartements().
      subscribe(deps => {
        console.log('Raw departments response:', deps);
        let rawDepartements = deps._embedded.departements;
        
        // Extract ID from _links.self.href for each department
        this.departements = rawDepartements.map((dep: any) => {
          // Extract ID from URL like "http://localhost:8080/departements/deps/1"
          const id = dep._links?.self?.href?.split('/').pop();
          return {
            idDepartement: id ? parseInt(id) : 0,
            nomDepartement: dep.nomDepartement,
            localisation: dep.localisation
          };
        });
        
        console.log('Processed departments array:', this.departements);
        if (this.departements && this.departements.length > 0) {
          console.log('First processed department:', this.departements[0]);
        }
      });
  }

  onChange() {
    console.log('Selected department ID (raw):', this.IdDepartement, typeof this.IdDepartement);
    const depId = this.IdDepartement ? Number(this.IdDepartement) : null;
    console.log('Converted department ID:', depId);
    
    if (depId && !isNaN(depId) && depId > 0) {
      console.log('Fetching employees for department:', depId);
      this.employeService.rechercherParDepartement(depId).
        subscribe({
          next: (emps: any) => {
            console.log('Response from API:', emps);
            // Check if response is wrapped
            if (emps._embedded && emps._embedded.employes) {
              this.employes = emps._embedded.employes;
            } else if (Array.isArray(emps)) {
              this.employes = emps;
            } else {
              this.employes = [];
            }
            console.log('Employees loaded:', this.employes);
          },
          error: (err) => {
            console.error('Error loading employees:', err);
            this.employes = [];
          }
        });
    } else {
      console.log('No valid department selected, clearing employees');
      this.employes = [];
    }
  }
}