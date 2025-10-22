package com.fedy.employee.restcontrollers;

import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import com.fedy.employee.entities.Departement;
import com.fedy.employee.service.DepartementService;

@RestController
@RequestMapping("/api/deps")
@CrossOrigin
public class DepartementRESTController {
    @Autowired
    DepartementService departementService;

    @GetMapping
    public List<Departement> getAllDepartements() {
        return departementService.getAllDepartements();
    }

    @GetMapping("/{id}")
    public Departement getDepartementById(@PathVariable("id") Long id) {
        return departementService.getDepartement(id);
    }

    @PostMapping
    public Departement createDepartement(@RequestBody Departement departement) {
        return departementService.saveDepartement(departement);
    }

    @PutMapping
    public Departement updateDepartement(@RequestBody Departement departement) {
        return departementService.updateDepartement(departement);
    }

    @DeleteMapping("/{id}")
    public void deleteDepartement(@PathVariable("id") Long id) {
        departementService.deleteDepartementById(id);
    }
}