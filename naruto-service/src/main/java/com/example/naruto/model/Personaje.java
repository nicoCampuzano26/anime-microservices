package com.example.naruto.model;

import jakarta.persistence.*;

@Entity
@Table(name = "personajes")
public class Personaje {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String nombre;

    @Column(columnDefinition = "TEXT")
    private String descripcion;

    @Column(name = "imagen_frente", nullable = false, columnDefinition = "TEXT")
    private String imagenFrente;

    @Column(name = "imagen_espalda", nullable = false, columnDefinition = "TEXT")
    private String imagenEspalda;

    public Personaje() {}

    public Personaje(String nombre, String descripcion, String imagenFrente, String imagenEspalda) {
        this.nombre = nombre;
        this.descripcion = descripcion;
        this.imagenFrente = imagenFrente;
        this.imagenEspalda = imagenEspalda;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getNombre() { return nombre; }
    public void setNombre(String nombre) { this.nombre = nombre; }
    public String getDescripcion() { return descripcion; }
    public void setDescripcion(String descripcion) { this.descripcion = descripcion; }
    public String getImagenFrente() { return imagenFrente; }
    public void setImagenFrente(String imagenFrente) { this.imagenFrente = imagenFrente; }
    public String getImagenEspalda() { return imagenEspalda; }
    public void setImagenEspalda(String imagenEspalda) { this.imagenEspalda = imagenEspalda; }
}
