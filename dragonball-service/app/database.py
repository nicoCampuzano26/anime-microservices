import os
from pymongo import MongoClient

MONGO_URL = os.getenv('MONGO_URL', 'mongodb://localhost:27017')
DB_NAME = os.getenv('MONGO_DB', 'dragonball_db')

client = MongoClient(MONGO_URL)
db = client[DB_NAME]
personajes_collection = db['personajes']
