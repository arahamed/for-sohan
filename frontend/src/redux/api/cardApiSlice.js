import { apiSlice } from './apiSlice.js';
import { CARD_URL } from '../constants.js';

export const cardApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getCards: builder.query({
      query: () => CARD_URL,
      providesTags: ['Cards'],
    }),
    createCard: builder.mutation({
      query: (data) => ({
        url: CARD_URL,
        method: 'POST',
        body: data,
      }),
      invalidatesTags: ['Cards'],
    }),
    updateCard: builder.mutation({
      query: ({ id, ...data }) => ({
        url: `${CARD_URL}/${id}`,
        method: 'PUT',
        body: data,
      }),
      invalidatesTags: ['Cards'],
    }),
    deleteCard: builder.mutation({
      query: (id) => ({
        url: `${CARD_URL}/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Cards'],
    }),
    addCardToUser: builder.mutation({
      query: (data) => ({
        url: `${CARD_URL}/add`,
        method: 'POST',
        body: data,
      }),
    }),
  }),
});

export const {
  useGetCardsQuery,
  useCreateCardMutation,
  useUpdateCardMutation,
  useDeleteCardMutation,
  useAddCardToUserMutation,
} = cardApiSlice;
