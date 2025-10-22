package com.fedy.employee.repos;

import java.util.Date;
import org.springframework.data.rest.core.config.Projection;
import com.fedy.employee.entities.Departement;
import com.fedy.employee.entities.Employe;

@Projection(name = "employeProj", types = { Employe.class })
public interface EmployeProjection {
    Long getIdEmploye();
    String getNomEmploye();
    Double getSalaire();
    Date getDateEmbauche();
    Departement getDepartement();
}
