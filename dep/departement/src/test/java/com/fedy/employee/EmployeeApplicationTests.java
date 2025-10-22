package com.fedy.employee;

import java.util.Date;
import java.util.List;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;

import com.fedy.employee.entities.Departement;
import com.fedy.employee.entities.Employe;
import com.fedy.employee.repos.EmployeRepository;

@SpringBootTest
class EmployeeApplicationTests {

	@Test
	void contextLoads() {
	}
	
	@Autowired
	private EmployeRepository employeRepository;

	@Test
	public void testCreateEmployee() {
		Employe emp = new Employe("John Doe", 50000.0, new Date());
		employeRepository.save(emp);
	}	
	
	@Test
	public void testFindEmployee() {
		Employe e = employeRepository.findById(1L).get();		  
		System.out.println(e);
	}

	@Test
	public void testUpdateEmployee() {
		Employe e = employeRepository.findById(1L).get();
		e.setSalaire(55000.0);
		employeRepository.save(e);
	}
		
	@Test
	public void testDeleteEmployee() {
		employeRepository.deleteById(1L);
	}
	   
	@Test
	public void testListAllEmployees() {
		List<Employe> emps = employeRepository.findAll();	 
		for (Employe e : emps) {
			System.out.println(e);
		}	 
	}
	
	@Test
	public void testFindByNomEmploye() {
		List<Employe> emps = employeRepository.findByNomEmploye("John Doe");
		for (Employe e : emps) {
			System.out.println(e);
		}
	}
	
	@Test
	public void testFindByNomEmployeContains() {
		List<Employe> emps = employeRepository.findByNomEmployeContains("John");
		for (Employe e : emps) {
			System.out.println(e);
		} 
	}
	
	@Test
	public void testFindByNomSalaire() {
		List<Employe> emps = employeRepository.findByNomSalaire("John Doe", 50000.0);
		for (Employe e : emps) {
			System.out.println(e);
		}
	}
	
	@Test
	public void testFindByDepartement() {
		Departement dept = new Departement();
		dept.setIdDepartement(1L);			
		List<Employe> emps = employeRepository.findByDepartement(dept);
		for (Employe e : emps) {
			System.out.println(e);
		}
	}
	
	@Test
	public void testFindByDepartementIdDepartement() {			
		List<Employe> emps = employeRepository.findByDepartementIdDepartement(1L);
		for (Employe e : emps) {
			System.out.println(e);
		}
	}
	
	@Test
	public void testFindByOrderByNomEmployeAsc() {
		List<Employe> emps = employeRepository.findByOrderByNomEmployeAsc();	 
		for (Employe e : emps) {
			System.out.println(e);
		}
	}
	
	@Test
	public void testTrierEmployesNomsSalaire() {
		List<Employe> emps = employeRepository.trierEmployesNomsSalaire();	 
		for (Employe e : emps) {
			System.out.println(e);
		}
	}
}