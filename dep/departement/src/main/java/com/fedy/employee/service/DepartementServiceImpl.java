package com.fedy.employee.service;

import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import com.fedy.employee.entities.Departement;
import com.fedy.employee.repos.DepartementRepository;

@Service
public class DepartementServiceImpl implements DepartementService {
    @Autowired
    DepartementRepository departementRepository;

    @Override
    public Departement saveDepartement(Departement d) {
        return departementRepository.save(d);
    }

    @Override
    public Departement updateDepartement(Departement d) {
        return departementRepository.save(d);
    }

    @Override
    public void deleteDepartement(Departement d) {
        departementRepository.delete(d);
    }

    @Override
    public void deleteDepartementById(Long id) {
        departementRepository.deleteById(id);
    }

    @Override
    public Departement getDepartement(Long id) {
        return departementRepository.findById(id).get();
    }

    @Override
    public List<Departement> getAllDepartements() {
        return departementRepository.findAll();
    }
}