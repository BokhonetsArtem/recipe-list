import { configureStore } from "@reduxjs/toolkit";
import recipeSlice from "../features/recipes/recipeSlice";

const preloadedState = {
  recipeSlice: {
    recipes: [
      {
        id: 1,
        name: "Паста Карбонара",
        ingredients: ["Макароны", "Яйца", "Пармезан", "Бекон"],
        steps: ["Варим макароны", "Готовим соус", "Смешиваем"],
        favorite: false,
      },
      {
        id: 2,
        name: "Куриный суп",
        ingredients: ["Курица", "Лапша", "Морковь", "Лук", "Картофель"],
        steps: [
          "Варим курицу",
          "Варим картофель",
          "Обжариваем лук с морковью",
          "Добавляем пережарку в суп",
          "Добавляем лапшу",
        ],
        favorite: false,
      },
      {
        id: 3,
        name: "Жаренная картошка",
        ingredients: ["Картофель", "Лук"],
        steps: ["Жарим картофель", "Добавляем лук"],
        favorite: false,
      },
    ],
    favorites: [],
  },
};

export const store = configureStore({
  reducer: { recipeSlice },
  preloadedState,
});
