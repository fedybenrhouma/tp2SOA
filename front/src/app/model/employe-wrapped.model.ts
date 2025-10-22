import { Employe } from './employe.model';

export class EmployeWrapped {
    _embedded!: { employes: Employe[] };
}