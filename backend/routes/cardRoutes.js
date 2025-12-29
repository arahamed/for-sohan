import express from 'express';
import { admin, authenticate } from '../middlewares/authMiddewre.js';
import { addaCard, createCard, deleteCard, getAllCards, updateCard } from '../controllers/cardController.js';


const cardRoutes = express.Router();


cardRoutes.route('/').post(authenticate, admin, createCard).get(getAllCards);
cardRoutes.route('/:id').delete(authenticate, admin, deleteCard).put(authenticate, admin, updateCard);
cardRoutes.route('/add').post(authenticate, addaCard);



export default cardRoutes;