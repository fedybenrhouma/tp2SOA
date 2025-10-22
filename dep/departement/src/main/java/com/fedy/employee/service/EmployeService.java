package com.fedy.employee.service;

import java.util.List;

import com.fedy.employee.entities.Departement;
import com.fedy.employee.entities.Employe;

public interface EmployeService {

	Employe saveEmploye(Employe e);
	Employe updateEmploye(Employe e);
	void deleteEmploye(Employe e);
	void deleteEmployeById(Long id);
	Employe getEmploye(Long id);
	List<Employe> getAllEmployes();

	List<Employe> findByNomEmploye(String nom);
	List<Employe> findByNomEmployeContains(String nom);
	List<Employe> findByNomSalaire(String nom, Double salaire);
	List<Employe> findByDepartement(Departement departement);
	List<Employe> findByDepartementIdDepartement(Long id);
	List<Employe> findByOrderByNomEmployeAsc();
	List<Employe> trierEmployesNomsSalaire();

}
