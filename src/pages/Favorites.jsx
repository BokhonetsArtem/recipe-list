import { useSelector } from "react-redux";
import RecipeItem from "../components/RecipeItem";

const Favorites = () => {
  const favorites = useSelector((state) => state.recipeSlice.favorites);

  return (
    <div>
      {favorites.map((recipe) => {
        return (
          <RecipeItem key={recipe.id} recipe={recipe} isFavoriteList={true} />
        );
      })}
    </div>
  );
};

export default Favorites;
