package com.example.naruto.controller;

import com.example.naruto.model.Personaje;
import com.example.naruto.repository.PersonajeRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/naruto")
public class PersonajeController {
    private final PersonajeRepository repository;

    public PersonajeController(PersonajeRepository repository) {
        this.repository = repository;
    }

    @GetMapping
    public List<Personaje> listar() {
        return repository.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Personaje> obtenerPorId(@PathVariable Long id) {
        return repository.findById(id).map(ResponseEntity::ok).orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public ResponseEntity<Personaje> crear(@RequestBody Personaje personaje) {
        return ResponseEntity.status(201).body(repository.save(personaje));
    }

    @PutMapping("/{id}")
    public ResponseEntity<Personaje> actualizar(@PathVariable Long id, @RequestBody Personaje datos) {
        return repository.findById(id).map(personaje -> {
            personaje.setNombre(datos.getNombre());
            personaje.setDescripcion(datos.getDescripcion());
            personaje.setImagenFrente(datos.getImagenFrente());
            personaje.setImagenEspalda(datos.getImagenEspalda());
            return ResponseEntity.ok(repository.save(personaje));
        }).orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> eliminar(@PathVariable Long id) {
        if (!repository.existsById(id)) return ResponseEntity.notFound().build();
        repository.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}
