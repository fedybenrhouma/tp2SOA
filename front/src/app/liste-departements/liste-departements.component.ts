import { Component, OnInit } from '@angular/core';
import { Departement } from '../model/departement.model';
import { EmployeService } from '../services/employe.service';
import { CommonModule } from '@angular/common';
import { UpdateDepartementComponent } from '../update-departement/update-departement.component';

@Component({
  selector: 'app-liste-departements',
  standalone: true,
  imports: [CommonModule, UpdateDepartementComponent],
  templateUrl: './liste-departements.component.html',
  styles: ``
})
export class ListeDepartementsComponent implements OnInit {
  departements! : Departement[];
  updatedDep: Departement = {"idDepartement":0, "nomDepartement":"", "localisation":""};
  
  ajout:boolean=true;

  constructor(private employeService : EmployeService) { }

  ngOnInit(): void {
    this.chargerDepartements();
  }

  departementUpdated(dep:Departement){
    console.log("Departement updated event", dep);
    this.employeService.ajouterDepartement(dep).
      subscribe( ()=> this.chargerDepartements());
  }
  
  chargerDepartements(){
    this.employeService.listeDepartements().
      subscribe(deps => {
        this.departements = deps._embedded.departements;
        console.log(deps);
      });
  }

  updateDep(dep: Departement) {
    this.updatedDep = dep;
    this.ajout = false;
  }
}