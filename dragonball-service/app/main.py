from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from bson import ObjectId
from .database import personajes_collection

app = FastAPI(title='Dragon Ball Service API', version='1.0.0', description='Microservicio Python + MongoDB para personajes Dragon Ball')

app.add_middleware(
    CORSMiddleware,
    allow_origins=['*'],
    allow_credentials=True,
    allow_methods=['*'],
    allow_headers=['*'],
)

class Personaje(BaseModel):
    nombre: str = Field(..., min_length=1)
    descripcion: str = ''
    imagen_frente: str
    imagen_espalda: str

def serialize_personaje(personaje):
    return {
        'id': str(personaje['_id']),
        'nombre': personaje['nombre'],
        'descripcion': personaje.get('descripcion', ''),
        'imagen_frente': personaje['imagen_frente'],
        'imagen_espalda': personaje['imagen_espalda']
    }

@app.get('/health')
def health():
    return {'status': 'ok', 'service': 'dragonball-service'}

@app.get('/api/dragonball')
def listar_personajes():
    return [serialize_personaje(p) for p in personajes_collection.find()]

@app.get('/api/dragonball/{personaje_id}')
def obtener_personaje(personaje_id: str):
    if not ObjectId.is_valid(personaje_id):
        raise HTTPException(status_code=400, detail='ID invalido')
    personaje = personajes_collection.find_one({'_id': ObjectId(personaje_id)})
    if not personaje:
        raise HTTPException(status_code=404, detail='Personaje no encontrado')
    return serialize_personaje(personaje)

@app.post('/api/dragonball', status_code=201)
def crear_personaje(personaje: Personaje):
    result = personajes_collection.insert_one(personaje.model_dump())
    creado = personajes_collection.find_one({'_id': result.inserted_id})
    return serialize_personaje(creado)

@app.put('/api/dragonball/{personaje_id}')
def actualizar_personaje(personaje_id: str, personaje: Personaje):
    if not ObjectId.is_valid(personaje_id):
        raise HTTPException(status_code=400, detail='ID invalido')
    result = personajes_collection.update_one({'_id': ObjectId(personaje_id)}, {'$set': personaje.model_dump()})
    if result.matched_count == 0:
        raise HTTPException(status_code=404, detail='Personaje no encontrado')
    actualizado = personajes_collection.find_one({'_id': ObjectId(personaje_id)})
    return serialize_personaje(actualizado)

@app.delete('/api/dragonball/{personaje_id}')
def eliminar_personaje(personaje_id: str):
    if not ObjectId.is_valid(personaje_id):
        raise HTTPException(status_code=400, detail='ID invalido')
    result = personajes_collection.delete_one({'_id': ObjectId(personaje_id)})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail='Personaje no encontrado')
    return {'message': 'Personaje eliminado correctamente'}
