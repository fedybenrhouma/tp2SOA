import { Injectable } from '@angular/core';
import { Employe } from '../model/employe.model';
import { Departement } from '../model/departement.model';
import { DepartementWrapped } from '../model/departement-wrapped.model';
import { EmployeWrapped } from '../model/employe-wrapped.model';
import { Observable } from 'rxjs';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { AuthService } from './auth.service';

const httpOptions = {
  headers: new HttpHeaders( {'Content-Type': 'application/json'} )
};

@Injectable({
  providedIn: 'root'
})
export class EmployeService {
  employes! : Employe[];
  employe! : Employe;
  departements! : Departement[];

  apiURL: string = 'http://localhost:8080/departements/rest';
  apiURLDep: string = 'http://localhost:8080/departements/deps';

  constructor(private http: HttpClient,
              private authService: AuthService) { }

  listeDepartements(): Observable<DepartementWrapped> {
    let jwt = this.authService.getToken();
    jwt = "Bearer "+jwt;
    let httpHeaders = new HttpHeaders({"Authorization":jwt})
    return this.http.get<DepartementWrapped>(this.apiURLDep, {headers:httpHeaders});
  }

  listeEmployes(): Observable<EmployeWrapped> {
    let jwt = this.authService.getToken();
    jwt = "Bearer "+jwt;
    let httpHeaders = new HttpHeaders({"Authorization":jwt})
    return this.http.get<EmployeWrapped>(this.apiURL, {headers:httpHeaders});
  }

  ajouterEmploye(emp: Employe): Observable<Employe> {
    let jwt = this.authService.getToken();
    jwt = "Bearer "+jwt;
    let httpHeaders = new HttpHeaders({"Authorization":jwt})
    return this.http.post<Employe>(this.apiURL, emp, {headers:httpHeaders});
  }

  supprimerEmploye(id: number) {
    let jwt = this.authService.getToken();
    jwt = "Bearer "+jwt;
    let httpHeaders = new HttpHeaders({"Authorization":jwt})
    const url = `${this.apiURL}/${id}`;
    return this.http.delete(url, {headers:httpHeaders});
  }

  consulterEmploye(id: number): Observable<Employe> {
    let jwt = this.authService.getToken();
    jwt = "Bearer "+jwt;
    let httpHeaders = new HttpHeaders({"Authorization":jwt})
    const url = `${this.apiURL}/${id}`;
    return this.http.get<Employe>(url, {headers:httpHeaders});
  }

  updateEmploye(emp: Employe): Observable<Employe> {
    let jwt = this.authService.getToken();
    jwt = "Bearer "+jwt;
    let httpHeaders = new HttpHeaders({"Authorization":jwt})
    return this.http.put<Employe>(this.apiURL, emp, {headers:httpHeaders});
  }



  consulterDepartement(id: number): Observable<Departement> {
    let jwt = this.authService.getToken();
    jwt = "Bearer "+jwt;
    let httpHeaders = new HttpHeaders({"Authorization":jwt})
    const url = `${this.apiURLDep}/${id}`;
    return this.http.get<Departement>(url, {headers:httpHeaders});
  }

  rechercherParDepartement(idDep: number): Observable<any> {
    let jwt = this.authService.getToken();
    jwt = "Bearer "+jwt;
    let httpHeaders = new HttpHeaders({"Authorization":jwt})
    const url = `${this.apiURL}/search/findByDepartementIdDepartement?id=${idDep}&projection=employeProj`;
    return this.http.get<any>(url, {headers:httpHeaders});
  }

  rechercherParNom(nom: string): Observable<Employe[]> {
    let jwt = this.authService.getToken();
    jwt = "Bearer "+jwt;
    let httpHeaders = new HttpHeaders({"Authorization":jwt})
    const url = `${this.apiURL}/employesByName/${nom}`;
    return this.http.get<Employe[]>(url, {headers:httpHeaders});
  }

  ajouterDepartement(dep: Departement): Observable<Departement> {
    let jwt = this.authService.getToken();
    jwt = "Bearer "+jwt;
    let httpHeaders = new HttpHeaders({"Authorization":jwt})
    return this.http.post<Departement>(this.apiURLDep, dep, {headers:httpHeaders});
  }
}