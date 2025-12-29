import React, { useState } from 'react';
import {
  useGetCardsQuery,
  useCreateCardMutation,
  useUpdateCardMutation,
  useDeleteCardMutation,
} from '../../redux/api/cardApiSlice.js';
import FlipCard from '../../components/FlidCard.jsx';

const Dashboard = () => {
  const { data: cards = [], isLoading, isError } = useGetCardsQuery();
  const [createCard] = useCreateCardMutation();
  const [updateCard] = useUpdateCardMutation();
  const [deleteCard] = useDeleteCardMutation();

  const [newCard, setNewCard] = useState({
    letter: '',
    sound: '',
    meaning: '',
    imageUrl: '',
    description: '',
  });

  const handleChange = (e) => {
    setNewCard({ ...newCard, [e.target.name]: e.target.value });
  };

  const handleCreate = async () => {
    try {
      await createCard(newCard).unwrap();
      setNewCard({
        letter: '',
        sound: '',
        meaning: '',
        imageUrl: '',
        description: '',
      });
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this card?')) {
      try {
        await deleteCard(id).unwrap();
      } catch (err) {
        console.error(err);
      }
    }
  };

  return (
    <div className='max-w-7xl mx-auto p-4'>
      <h1 className='text-3xl font-bold mb-4'>Dashboard - Manage Cards</h1>

      {/* Create New Card */}
      <div className='mb-8 p-4 border rounded-lg bg-gray-100'>
        <h2 className='text-xl font-semibold mb-2'>Create New Card</h2>
        <input
          type='text'
          name='letter'
          value={newCard.letter}
          onChange={handleChange}
          placeholder='Letter'
          className='border p-2 rounded mb-2 w-full'
        />
        <input
          type='text'
          name='sound'
          value={newCard.sound}
          onChange={handleChange}
          placeholder='Sound'
          className='border p-2 rounded mb-2 w-full'
        />
        <input
          type='text'
          name='meaning'
          value={newCard.meaning}
          onChange={handleChange}
          placeholder='Meaning'
          className='border p-2 rounded mb-2 w-full'
        />
        <input
          type='text'
          name='imageUrl'
          value={newCard.imageUrl}
          onChange={handleChange}
          placeholder='Image URL'
          className='border p-2 rounded mb-2 w-full'
        />
        <textarea
          name='description'
          value={newCard.description}
          onChange={handleChange}
          placeholder='Description'
          className='border p-2 rounded mb-2 w-full'
        />
        <button
          onClick={handleCreate}
          className='bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition'
        >
          Create Card
        </button>
      </div>

      {/* Cards List */}
      {isLoading && <p>Loading cards...</p>}
      {isError && <p>Error loading cards.</p>}
      <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6'>
        {cards.map((card) => (
          <div key={card._id} className='relative'>
            <FlipCard
              frontText={card.letter}
              sound={card.sound}
              imgUrl={card.imageUrl}
              description={card.description}
            />
            <button
              onClick={() => handleDelete(card._id)}
              className='absolute top-2 right-2 bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600'
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;
