import styles from "./Form.module.scss";
import { useRef } from "react";
import { useDispatch } from "react-redux";
import { addRecipe } from "../../features/recipes/recipeSlice";

const inputInfo = [
  { label: "Название рецепта", placeholder: "Каша манная..." },
  {
    label: "Какие в этом блюде ингредиенты?",
    placeholder: "Манка, молоко, масло...",
  },
  {
    label: "Перечислите шаги приготовления:",
    placeholder: "Вскипятить воду, засыпать манку, добавить молоко...",
  },
];

const Form = () => {
  const dispatch = useDispatch();
  const formRef = useRef(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    let name = formRef.current.title.value;
    let ingredients = formRef.current.products.value
      .split(",")
      .map((i) => i.trim());
    let steps = formRef.current.steps.value.split(",").map((i) => i.trim());

    dispatch(
      addRecipe({
        id: Date.now(),
        name,
        ingredients,
        steps,
        favorite: false,
      })
    );
    name = "";
    ingredients = "";
    steps = "";
  };

  return (
    <form ref={formRef} onSubmit={handleSubmit} className={styles.form}>
      <label className={styles.input}>
        <span>{inputInfo[0].label}</span>
        <input
          name="title"
          className={styles.field}
          type="text"
          placeholder={inputInfo[0].placeholder}
        />
      </label>
      <label className={styles.input}>
        <span>{inputInfo[1].label}</span>
        <input
          name="products"
          className={styles.field}
          type="text"
          placeholder={inputInfo[1].placeholder}
        />
      </label>
      <label className={styles.input}>
        <span>{inputInfo[2].label}</span>
        <input
          name="steps"
          className={styles.field}
          type="text"
          placeholder={inputInfo[2].placeholder}
        />
      </label>
      <button className={styles.button} type="submit">
        Добавить рецепт
      </button>
    </form>
  );
};

export default Form;
