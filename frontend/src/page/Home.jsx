import FlipCard from '../components/FlidCard';
import { useGetCardsQuery } from '../redux/api/cardApiSlice.js';

const Home = () => {
  const { data: cards, isLoading, error } = useGetCardsQuery();

  if (isLoading) {
    return (
      <div className='min-h-screen flex items-center justify-center bg-gray-600 text-white'>
        Loading...
      </div>
    );
  }

  if (error) {
    return (
      <div className='min-h-screen flex items-center justify-center bg-gray-600 text-red-400'>
        Failed to load cards
      </div>
    );
  }

  return (
    <div className='min-h-screen bg-gray-600 p-6'>
      <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 place-items-center'>
        {cards?.map((card) => (
          <FlipCard
            key={card._id}
            frontText={card.letter}
            sound={card.sound}
            meaning={card.meaning}
            imgUrl={card.imageUrl}
            description={card.description}
          />
        ))}
      </div>
    </div>
  );
};

export default Home;
