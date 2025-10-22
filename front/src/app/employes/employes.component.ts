import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Employe } from '../model/employe.model';
import { EmployeService } from '../services/employe.service';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-employes',
  standalone: true,
  imports: [CommonModule,RouterLink],
  templateUrl: './employes.component.html',
  styleUrl: './employes.component.css'
})
export class EmployesComponent implements OnInit  {
  employes! : Employe[]; //un tableau d'Employe
  constructor(private employeService : EmployeService) {  }

  ngOnInit() {
    this.chargerEmployes();
  }

  chargerEmployes(){
    this.employeService.listeEmployes().subscribe(emps => {
      console.log(emps);
      this.employes = emps._embedded.employes;
    }); 
  }

  supprimerEmploye(e: Employe) {
    let conf = confirm("Etes-vous sûr ?");
    if (conf)
      this.employeService.supprimerEmploye(e.idEmploye).subscribe(() => {
        console.log("employé supprimé");
        this.chargerEmployes();
      });
  }
}