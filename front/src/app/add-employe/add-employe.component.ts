import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Employe } from '../model/employe.model';
import { EmployeService } from '../services/employe.service';
import { Departement } from '../model/departement.model';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-add-employe',
  standalone: true,
  imports: [CommonModule,FormsModule],
  templateUrl: './add-employe.component.html'
})
export class AddEmployeComponent implements OnInit {

  newEmploye = new Employe();
  message! : string;
  departements! : Departement[];
  newIdDep! : number;
  newDepartement! : Departement;

  constructor(private employeService: EmployeService,
              private router :Router
   ) {}

   ngOnInit(): void {
    this.employeService.listeDepartements().
          subscribe(deps => {
            console.log('Departments response:', deps);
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
            
            console.log('Processed departments:', this.departements);
          });
  }

  addEmploye(){
    // For Spring Data REST, we need to send the department as a URI reference
    const employeToSave: any = {
      nomEmploye: this.newEmploye.nomEmploye,
      salaire: this.newEmploye.salaire,
      dateEmbauche: this.newEmploye.dateEmbauche,
      departement: `http://localhost:8080/departements/deps/${this.newIdDep}`
    };
    
    console.log('Saving employee:', employeToSave);
    
    this.employeService.ajouterEmploye(employeToSave)
                      .subscribe(emp => {
                          console.log('Employee saved:', emp);
                          this.router.navigate(['employes']);
                      });
  }
}