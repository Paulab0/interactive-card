import React, { useState } from 'react';

const CardForm = ({ onPublish }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [imageUrl, setImageUrl] = useState('');

  const handlePublish = (e) => {
    e.preventDefault();
    if (title && description && imageUrl) {
      onPublish({ title, description, imagen: imageUrl });
      setTitle('');
      setDescription('');
      setImageUrl('');
    }
  };

  return (
    <form
      onSubmit={handlePublish}
      className="bg-white rounded-lg shadow-md p-6 mb-6 flex flex-col sm:flex-row items-center gap-4"
      style={{ maxWidth: '700px', margin: '0 auto' }}
    >
      <input
        type="text"
        placeholder="Título"
        value={title}
        onChange={e => setTitle(e.target.value)}
        required
        className="border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400 w-full sm:w-auto"
      />
      <input
        type="text"
        placeholder="Descripción"
        value={description}
        onChange={e => setDescription(e.target.value)}
        required
        className="border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400 w-full sm:w-auto"
      />
      <input
        type="text"
        placeholder="URL de la imagen"
        value={imageUrl}
        onChange={e => setImageUrl(e.target.value)}
        required
        className="border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400 w-full sm:w-auto"
      />
      <button
        type="submit"
        className="bg-blue-500 text-white px-5 py-2 rounded hover:bg-blue-600 transition-colors font-semibold shadow"
      >
        Publicar
      </button>
    </form>
  );
};

export default CardForm;
