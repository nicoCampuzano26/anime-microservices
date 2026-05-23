# Anime Microservices

Proyecto demostrativo con 3 microservicios, 3 bases de datos, frontend, Docker, Swagger y SonarQube.

## Tecnologias

| Serie | Backend | Base de datos | Puerto | Swagger |
|---|---|---|---|---|
| Pokemon | Node.js + Express | MySQL | 3001 | http://localhost:3001/api-docs |
| Naruto | Java + Spring Boot | PostgreSQL | 3002 | http://localhost:3002/swagger-ui.html |
| Dragon Ball | Python + FastAPI | MongoDB | 3003 | http://localhost:3003/docs |
| Frontend | React + Vite | Consume APIs | 5173 | http://localhost:5173 |
| SonarQube | Docker | - | 9000 | http://localhost:9000 |

## Requisitos

- Docker Desktop instalado y abierto
- Git opcional
- Navegador web

## Ejecutar localmente

Desde la carpeta raiz del proyecto:

```bash
docker compose up --build
```

Luego abrir:

```txt
Frontend: http://localhost:5173
Pokemon API: http://localhost:3001/api/pokemon
Naruto API: http://localhost:3002/api/naruto
Dragon Ball API: http://localhost:3003/api/dragonball
SonarQube: http://localhost:9000
```

Usuario inicial de SonarQube:

```txt
usuario: admin
password: admin
```

SonarQube normalmente pedira cambiar la contraseña al primer ingreso.

## Probar endpoints

### Pokemon

```bash
curl http://localhost:3001/api/pokemon
```

### Naruto

```bash
curl http://localhost:3002/api/naruto
```

### Dragon Ball

```bash
curl http://localhost:3003/api/dragonball
```

## Ejecutar analisis en SonarQube

1. Entrar a `http://localhost:9000`.
2. Crear un proyecto manual para cada carpeta:
   - `pokemon-service`
   - `naruto-service`
   - `dragonball-service`
   - `anime-frontend`
3. Generar el token desde SonarQube.
4. Instalar sonar-scanner en tu computador o ejecutarlo localmente.
5. Entrar a cada carpeta y ejecutar un comando similar:

```bash
sonar-scanner -Dsonar.host.url=http://localhost:9000 -Dsonar.token=TU_TOKEN
```

Cada carpeta ya tiene su archivo `sonar-project.properties`.

## Despliegue en nube sugerido

- Frontend: Vercel o Netlify
- Node.js Pokemon: Render o Railway
- Java Naruto: Render o Railway
- Python Dragon Ball: Render o Railway
- MySQL: Railway, Aiven o Clever Cloud
- PostgreSQL: Neon, Supabase, Render o Railway
- MongoDB: MongoDB Atlas

Cuando despliegues, cambia las variables de entorno del frontend:

```txt
VITE_POKEMON_API=https://tu-pokemon-service/api/pokemon
VITE_NARUTO_API=https://tu-naruto-service/api/naruto
VITE_DRAGONBALL_API=https://tu-dragonball-service/api/dragonball
```

Tambien debes cambiar las URLs de imagenes locales de Naruto y Dragon Ball si el frontend queda en una URL diferente.

## Estructura

```txt
anime-microservices/
├── pokemon-service/
├── naruto-service/
├── dragonball-service/
├── frontend/
├── docker-compose.yml
└── README.md
```

## Nota sobre imagenes

Pokemon usa sprites publicos de PokeAPI.
Naruto y Dragon Ball usan imagenes SVG locales de demostracion para representar frente y espalda de cada personaje.
