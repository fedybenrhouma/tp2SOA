package com.fedy.employee.service;

import java.util.List;
import com.fedy.employee.entities.Departement;

public interface DepartementService {
    Departement saveDepartement(Departement d);
    Departement updateDepartement(Departement d);
    void deleteDepartement(Departement d);
    void deleteDepartementById(Long id);
    Departement getDepartement(Long id);
    List<Departement> getAllDepartements();
}