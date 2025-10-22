package com.fedy.employee.repos;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.rest.core.annotation.RepositoryRestResource;
import org.springframework.web.bind.annotation.CrossOrigin;
import com.fedy.employee.entities.Departement;

@RepositoryRestResource(path = "deps")
@CrossOrigin("http://localhost:4200")
public interface DepartementRepository extends JpaRepository<Departement, Long> {
}