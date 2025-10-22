package com.fedy.employee.repos;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.data.rest.core.annotation.RepositoryRestResource;
import org.springframework.web.bind.annotation.CrossOrigin;

import com.fedy.employee.entities.Departement;
import com.fedy.employee.entities.Employe;

@RepositoryRestResource(path = "rest", excerptProjection = EmployeProjection.class)
@CrossOrigin("http://localhost:4200")
public interface EmployeRepository extends JpaRepository<Employe, Long> {
	List<Employe> findByNomEmploye(String nom);
	List<Employe> findByNomEmployeContains(String nom);

	@Query("select e from Employe e where e.nomEmploye like %:nom and e.salaire > :salaire")
	List<Employe> findByNomSalaire (@Param("nom") String nom,@Param("salaire") Double salaire);

	@Query("select e from Employe e where e.departement = ?1")
	List<Employe> findByDepartement (Departement departement);

	List<Employe> findByDepartementIdDepartement(Long id);

	List<Employe> findByOrderByNomEmployeAsc();

	@Query("select e from Employe e order by e.nomEmploye ASC, e.salaire DESC")
	List<Employe> trierEmployesNomsSalaire ();
}
	              
