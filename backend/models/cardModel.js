import mongoose from 'mongoose';

const cardSchema = new mongoose.Schema(
  {
    letter: {
      type: String,
      required: true,
      trim: true,
      unique: true,
    },
    sound: {
      type: String,
      required: true,
      trim: true,
    },
    meaning: {
      type: String,
      required: true,
      trim: true,
    },
    imageUrl: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
      trim: true,
    },

    // 🔗 link card to user
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

const Card = mongoose.model('Card', cardSchema);

export default Card;
