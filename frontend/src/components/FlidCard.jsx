import React, { useState } from 'react';

const FlipCard = ({
  frontText = '田',
  sound = 'Ta',
  imgUrl = 'https://plus.unsplash.com/premium_photo-1664474619075-644dd191935f?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8aW1hZ2V8ZW58MHx8MHx8fDA%3D',
  meaning = 'field, rice paddy',
  description='A rice paddy is a flooded parcel of arable land used for growing semiaquatic rice. Rice paddies are the typical feature of rice farming in East, South and Southeast Asia. They require a large amount of labor and are often built into terraces on hilly or mountainous terrain to make the most efficient use of water resources and land area.',
}) => {
  const [flipped, setFlipped] = useState(false);

  return (
    <div
      className='
        w-full 
        max-w-[260px] 
        sm:max-w-[280px] 
        md:max-w-[300px]
        aspect-[2/3]
        perspective 
        cursor-pointer
        mx-auto
      '
      onClick={() => setFlipped(!flipped)}
      onKeyDown={(e) => e.key === 'Enter' && setFlipped(!flipped)}
      role='button'
      tabIndex={0}
      aria-pressed={flipped}
    >
      <div
        className={`
          relative w-full h-full 
          transition-transform duration-700 
          transform-style-preserve-3d
          ${flipped ? 'rotate-y-180' : ''}
        `}
      >
        {/* Front */}
        <div
          className='
            absolute inset-0 
            rounded-xl 
            shadow-xl 
            backface-hidden
            flex items-center justify-center 
            p-4
            text-white
            text-center
            text-lg sm:text-xl md:text-2xl
            font-bold
            overflow-hidden
          '
        >
          <div
            className='absolute inset-0'
            style={{
              backgroundImage: `url(${imgUrl})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              filter: 'blur(4px)',
            }}
          ></div>
          <div className='bg-black bg-opacity-50 p-4 rounded-lg backdrop-blur-sm'>
            <h2 className='text-2xl'>{frontText}</h2>
            <hr className='my-2 border-gray-300' />
            <p>{sound}</p>
          </div>
        </div>

        {/* Back */}
        <div
          className='
            absolute inset-0 
            bg-gradient-to-br from-gray-900 to-gray-700
            text-white 
            rounded-xl 
            shadow-xl 
            backface-hidden 
            rotate-y-180
            flex items-center justify-center 
            p-4 sm:p-6
            text-sm sm:text-base md:text-lg
            text-center
          '
        >
          <div className='bk bg-opacity-50 p-4 rounded-lg backdrop-blur-sm'>
            <h2 className='text-2xl'> {meaning}</h2>
            <hr className='my-2 border-gray-300' />
            <p className='max-h-70 overflow-auto text-left'>
              {description}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FlipCard;
