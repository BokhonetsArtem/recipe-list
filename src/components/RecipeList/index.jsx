import RecipeItem from "../RecipeItem";
import Sort from "../Sort";
import Form from "../Form";
import { useSelector } from "react-redux";
import { useState } from "react";

const RecipeList = () => {
  const [sortType, setSortType] = useState("");
  const recipes = useSelector((state) => state.recipeSlice.recipes);

  const sortedRecipes = [...recipes];

  if (sortType === "name") {
    sortedRecipes.sort((a, b) => a.name.localeCompare(b.name));
  }
  if (sortType === "ingredients") {
    sortedRecipes.sort((a, b) => a.ingredients.length - b.ingredients.length);
  }
  return (
    <div>
      <h1 style={{ textAlign: "center" }}>СПИСОК РЕЦЕПТОВ</h1>
      <Form />
      <Sort setSortType={setSortType} />
      <ul>
        {sortedRecipes.map((recipe) => {
          return <RecipeItem key={recipe.id} recipe={recipe} />;
        })}
      </ul>
    </div>
  );
};

export default RecipeList;
