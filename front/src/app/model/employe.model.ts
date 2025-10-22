import { Departement } from "./departement.model";

export class Employe {
    idEmploye! : number;
    nomEmploye! : string;
    salaire! : number;
    dateEmbauche! : Date;
    departement! : Departement;
}