import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Departement } from '../model/departement.model';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-update-departement',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './update-departement.component.html',
  styles: ``
})
export class UpdateDepartementComponent implements OnInit {

  @Input()
  departement! : Departement;

  @Output() 
  departementUpdated = new EventEmitter<Departement>();

  @Input()
  ajout!:boolean;

  ngOnInit(): void {
    console.log("ngOnInit du composant UpdateDepartement ", this.departement);
  }

  saveDepartement(){
    this.departementUpdated.emit(this.departement);
  }
}