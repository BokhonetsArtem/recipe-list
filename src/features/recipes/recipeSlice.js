import { createSlice } from "@reduxjs/toolkit";
import { resetApp } from "../../store/action";

const initialState = {
  recipes: [],
  favorites: [],
};

export const recipeSlice = createSlice({
  name: "recipe",
  initialState,
  reducers: {
    addRecipe(state, action) {
      state.recipes.push(action.payload);
    },
    deleteRecipe(state, action) {
      state.recipes = state.recipes.filter(
        (recipe) => recipe.id !== action.payload.id
      );
    },
    toggleFavorites(state, action) {
      const id = action.payload.id;

      const recipeInState = state.recipes.find((recipe) => recipe.id === id);
      if (!recipeInState) return;

      recipeInState.favorite = !recipeInState.favorite;

      const index = state.favorites.findIndex((fav) => fav.id === id);
      if (index === -1) state.favorites.push(recipeInState);
      if (index !== -1) state.favorites.splice(index, 1);
    },
  },
  extraReducers: (buider) => {
    buider.addCase(resetApp, () => initialState);
  },
});

export const { addRecipe, deleteRecipe, toggleFavorites } = recipeSlice.actions;

export default recipeSlice.reducer;
