import styles from "./RecipeItem.module.scss";
import { useDispatch } from "react-redux";
import {
  toggleFavorites,
  deleteRecipe,
} from "../../features/recipes/recipeSlice";

const RecipeItem = ({ recipe, isFavoriteList }) => {
  const dispatch = useDispatch();

  return (
    <li className={styles.recipeItem}>
      <h2>{recipe.name}</h2>
      <h3>Ингредиенты</h3>
      <ul>
        {recipe.ingredients.map((ing) => {
          return <li key={ing}>{ing}</li>;
        })}
      </ul>
      <h3>Шаги приготовления</h3>
      <ul>
        {recipe.steps.map((step) => {
          return <li key={step}>{step}</li>;
        })}
      </ul>
      <button
        onClick={() => {
          dispatch(toggleFavorites(recipe));
        }}
      >
        {recipe.favorite
          ? "Удалить рецепт из любимых"
          : "Добавить рецепт в любимые"}
      </button>
      {!isFavoriteList && (
        <button onClick={() => dispatch(deleteRecipe(recipe))}>
          Удалить рецепт
        </button>
      )}
    </li>
  );
};

export default RecipeItem;
