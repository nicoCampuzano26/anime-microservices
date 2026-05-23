# Guia rapida para entregar

## 1. Abre Docker Desktop

Verifica que Docker Desktop este ejecutandose.

## 2. Descomprime el proyecto

Descomprime `anime-microservices.zip`.

## 3. Entra a la carpeta

```bash
cd anime-microservices
```

## 4. Ejecuta todo

```bash
docker compose up --build
```

## 5. Toma capturas

Capturas recomendadas:

1. Docker Desktop mostrando los contenedores activos.
2. Frontend: `http://localhost:5173`.
3. Seleccion de Pokemon con imagen frente y espalda.
4. Seleccion de Naruto con imagen frente y espalda.
5. Seleccion de Dragon Ball con imagen frente y espalda.
6. Swagger Pokemon: `http://localhost:3001/api-docs`.
7. Swagger Naruto: `http://localhost:3002/swagger-ui.html`.
8. Swagger Dragon Ball: `http://localhost:3003/docs`.
9. SonarQube: `http://localhost:9000`.
10. Resultado de analisis de SonarQube por cada microservicio.

## 6. Que debes subir o entregar

Entrega:

- Carpeta comprimida `.zip` del proyecto.
- Capturas de pantalla.
- README.md.
- Links de nube si el profesor exige despliegue real.

## 7. Para apagar el proyecto

```bash
docker compose down
```

Si quieres borrar tambien las bases de datos locales:

```bash
docker compose down -v
```
