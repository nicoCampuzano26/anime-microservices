import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './style.css';

const SERVICES = {
  pokemon: {
    title: 'Pokemon',
    url: import.meta.env.VITE_POKEMON_API || 'http://localhost:3001/api/pokemon'
  },
  naruto: {
    title: 'Naruto',
    url: import.meta.env.VITE_NARUTO_API || 'http://localhost:3002/api/naruto'
  },
  dragonball: {
    title: 'Dragon Ball',
    url: import.meta.env.VITE_DRAGONBALL_API || 'http://localhost:3003/api/dragonball'
  }
};

function normalizeCharacter(character) {
  return {
    id: character.id,
    nombre: character.nombre,
    descripcion: character.descripcion,
    imagen_frente: character.imagen_frente || character.imagenFrente,
    imagen_espalda: character.imagen_espalda || character.imagenEspalda
  };
}

function App() {
  const [anime, setAnime] = useState('pokemon');
  const [characters, setCharacters] = useState([]);
  const [selected, setSelected] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    async function loadCharacters() {
      setLoading(true);
      setError('');
      setSelected(null);
      try {
        const response = await fetch(SERVICES[anime].url);
        if (!response.ok) throw new Error('No se pudo cargar el microservicio');
        const data = await response.json();
        setCharacters(data.map(normalizeCharacter));
      } catch (err) {
        setError('No se pudieron cargar los personajes. Verifica que Docker Compose este ejecutandose.');
        setCharacters([]);
      } finally {
        setLoading(false);
      }
    }
    loadCharacters();
  }, [anime]);

  return (
    <main className="page">
      <section className="hero">
        <span className="badge">Microservicios + Docker + Swagger</span>
        <h1>Selector de personajes de anime</h1>
        <p>Selecciona una serie, elige un personaje y mira su imagen de frente y de espalda.</p>
      </section>

      <section className="tabs">
        {Object.entries(SERVICES).map(([key, service]) => (
          <button key={key} className={anime === key ? 'active' : ''} onClick={() => setAnime(key)}>
            {service.title}
          </button>
        ))}
      </section>

      {loading && <p className="message">Cargando personajes...</p>}
      {error && <p className="error">{error}</p>}

      <section className="layout">
        <div className="grid">
          {characters.map((character) => (
            <button className="card" key={character.id} onClick={() => setSelected(character)}>
              <img src={character.imagen_frente} alt={character.nombre} />
              <strong>{character.nombre}</strong>
              <span>Ver personaje</span>
            </button>
          ))}
        </div>

        <aside className="detail">
          {selected ? (
            <>
              <h2>{selected.nombre}</h2>
              <p>{selected.descripcion}</p>
              <div className="images">
                <figure>
                  <img src={selected.imagen_frente} alt={`${selected.nombre} frente`} />
                  <figcaption>Frente</figcaption>
                </figure>
                <figure>
                  <img src={selected.imagen_espalda} alt={`${selected.nombre} espalda`} />
                  <figcaption>Espalda</figcaption>
                </figure>
              </div>
            </>
          ) : (
            <div className="empty">
              <h2>Selecciona un personaje</h2>
              <p>Aqui apareceran las imagenes de frente y de espalda.</p>
            </div>
          )}
        </aside>
      </section>
    </main>
  );
}

createRoot(document.getElementById('root')).render(<App />);
