import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Employe } from '../model/employe.model';
import { EmployeService } from '../services/employe.service';
import { SearchFilterPipe } from '../search-filter.pipe';

@Component({
  selector: 'app-recherche-par-employe',
  standalone: true,
  imports: [FormsModule, CommonModule, SearchFilterPipe],
  templateUrl: './recherche-par-employe.component.html',
  styles: ``
})
export class RechercheParEmployeComponent implements OnInit {
  nomEmploye!: string;
  employes!: Employe[];
  allEmployes!: Employe[];
  searchTerm!: string;
  
  constructor(private employeService: EmployeService) { }

  ngOnInit(): void {
    this.employeService.listeEmployes().subscribe((emps) => {
      console.log(emps);
      this.employes = emps._embedded.employes;
    });
  }

  onKeyUp(filterText: string) {
    this.employes = this.allEmployes.filter(item =>
      item.nomEmploye.toLowerCase().includes(filterText));
  }
}