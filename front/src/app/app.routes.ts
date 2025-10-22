import { Routes } from '@angular/router';
import { EmployesComponent } from './employes/employes.component';
import { AddEmployeComponent } from './add-employe/add-employe.component';
import { UpdateEmployeComponent } from './update-employe/update-employe.component';
import { RechercheParDepartementComponent } from './recherche-par-departement/recherche-par-departement.component';
import { RechercheParEmployeComponent } from './recherche-par-employe/recherche-par-employe.component';
import { ListeDepartementsComponent } from './liste-departements/liste-departements.component';

export const routes: Routes = [
    {path: "employes", component : EmployesComponent},
    {path: "add-employe", component : AddEmployeComponent},  
    {path: "updateEmploye/:id", component: UpdateEmployeComponent},
    {path: "rechercheParDepartement", component : RechercheParDepartementComponent},
    {path: "rechercheParEmploye", component : RechercheParEmployeComponent},
    {path: "listeDepartements", component : ListeDepartementsComponent},
    {path: "", redirectTo: "employes", pathMatch: "full"}
];

