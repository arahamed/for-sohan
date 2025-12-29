import asyncHandler from '../middlewares/asyncHandler.js';
import Card from '../models/cardModel.js';
import User from '../models/userModel.js';

// @desc    Create a new card
// @route   POST /api/cards
// @access  Private
const createCard = asyncHandler(async (req, res) => {
  const { letter, meaning, imageUrl, description, sound } = req.body;


  // validation
  if (!letter || !meaning || !imageUrl || !description || !sound) {
    res.status(400);
    throw new Error('Please fill all fields');
  }

  const letterexists = await Card.findOne({ letter });
  if (letterexists) {
    res.status(400);
    throw new Error('the word is already exists');
  }

  // create card
  const card = await Card.create({
    letter,
    sound,
    meaning,
    imageUrl,
    description,
    user: req.user._id, // comes from auth middleware
  });

  res.status(201).json(card);
});

const getAllCards = asyncHandler(async (req, res) => {
  const cards = await Card.find({});
  res.json(cards);
});

const deleteCard = asyncHandler(async (req, res) => {
  const card = await Card.findById(req.params.id);

  if (card) {
    await Card.deleteOne({ _id: card._id });
    res.json({ message: 'Card removed' });
  } else {
    res.status(404);
    throw new Error('Card not found');
  }
});
const updateCard = asyncHandler(async (req, res) => {
  const { letter, meaning, imageUrl, description ,sound} = req.body;

  const card = await Card.findById(req.params.id);

  if (card) {
    card.letter = letter || card.letter;
    card.sound = sound || card.sound;
    card.meaning = meaning || card.meaning;
    card.imageUrl = imageUrl || card.imageUrl;
    card.description = description || card.description;

    const updatedCard = await card.save();
    res.json(updatedCard);
  } else {
    res.status(404);
    throw new Error('Card not found');
  }
});

const addaCard = asyncHandler(async (req, res) => {
  const cardId = req.body;

  if (!cardId) {
    throw new Error('Please fill all the inputs.');
  }
  const card = await Card.findById(cardId);

  if (!card) {
    res.status(404);
    throw new Error('Card not found');
  }

  await User.findByIdAndUpdate(req.user._id, {
    $push: { cards: card._id },
  });

  res.status(201).json({ message: 'Card added to your list' });
});

export { createCard , getAllCards, deleteCard , addaCard ,updateCard};
