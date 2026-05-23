from .database import personajes_collection

BASE = 'http://localhost:5173/images/dragonball'
DATA = [
    ('Goku', 'Saiyajin protagonista de Dragon Ball.', 'goku'),
    ('Vegeta', 'Principe de los Saiyajin.', 'vegeta'),
    ('Gohan', 'Hijo de Goku.', 'gohan'),
    ('Piccolo', 'Guerrero namekiano.', 'piccolo'),
    ('Trunks', 'Hijo de Vegeta y Bulma.', 'trunks'),
    ('Freezer', 'Villano intergalactico.', 'freezer'),
    ('Cell', 'Androide bioorganico.', 'cell'),
    ('Majin Buu', 'Ser magico de gran poder.', 'buu'),
    ('Krillin', 'Artista marcial y amigo de Goku.', 'krillin'),
    ('Bulma', 'Cientifica brillante.', 'bulma'),
]

def seed():
    if personajes_collection.count_documents({}) > 0:
        print('Dragon Ball data already exists')
        return
    docs = []
    for nombre, descripcion, slug in DATA:
        docs.append({
            'nombre': nombre,
            'descripcion': descripcion,
            'imagen_frente': f'{BASE}/{slug}-frente.svg',
            'imagen_espalda': f'{BASE}/{slug}-espalda.svg'
        })
    personajes_collection.insert_many(docs)
    print('Dragon Ball seed inserted')

if __name__ == '__main__':
    seed()
