import { useState, useEffect } from 'react';
import Card from './components/Card';
import CardForm from './components/CardForm';
import axios from 'axios';

export default function App() {
  const [tarjetas, setTarjetas] = useState([]);
  const [popupData, setPopupData] = useState(null);

    console.log("test")
    
  useEffect(() => {
    axios
      .get('http://localhost:3001/tarjetas')
      .then((response) => setTarjetas(response.data))
      .catch((error) => console.error('Error al obtener las tarjetas:', error));
  }, []);

  // Publicar nueva tarjeta
  const handlePublish = (data) => {
    const nuevaTarjeta = {
      id: Date.now(),
      titulo: data.title,
      descripcion: data.description,
      imagen: data.imagen || '',
    };
    setTarjetas([nuevaTarjeta, ...tarjetas]);
  };

  // Eliminar tarjeta
  const handleDelete = (id) => {
    setTarjetas(tarjetas.filter(t => t.id !== id));
  };

  return (
    <div className="relative">
      <div className="max-w-4xl mx-auto py-10">
        <h1 className="text-2xl font-bold mb-6">Galería de Tarjetas</h1>
        <CardForm onPublish={handlePublish} />
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {tarjetas.map((tarjeta) => (
            <div key={tarjeta.id} style={{ position: 'relative' }}>
              <Card {...tarjeta} onClick={() => setPopupData(tarjeta)} />
              <button onClick={() => handleDelete(tarjeta.id)} style={{ position: 'absolute', top: 8, right: 8, background: '#e53e3e', color: '#fff', border: 'none', borderRadius: '4px', padding: '0.3rem 0.7rem', cursor: 'pointer' }}>Eliminar</button>
            </div>
          ))}
        </div>
      </div>



      {popupData && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-md relative mx-auto transition-all duration-300 transform scale-100 opacity-100 animate-fade-in">
            <h2 className="text-xl font-bold mb-4">{popupData.titulo}</h2>
            {popupData.imagen && (
              <img
                src={popupData.imagen}
                alt={popupData.titulo}
                className="w-full h-48 object-cover mb-4"
              />
            )}
            <p className="text-gray-600">{popupData.descripcion}</p>
            <button
              className="absolute top-2 right-3 text-gray-500 font-bold hover:text-black"
              onClick={() => setPopupData(null)}
            >
              &times;
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
