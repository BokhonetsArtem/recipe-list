import styles from "./Sort.module.scss";

const Sort = ({ setSortType }) => {
  return (
    <div className={styles.sort}>
      <h3 className={styles.title}>Сортировать по:</h3>

      <div className={styles.options}>
        <button
          onClick={() => setSortType("name")}
          type="button"
          className={styles.option}
        >
          Алфавиту
        </button>

        <button
          onClick={() => setSortType("ingredients")}
          type="button"
          className={styles.option}
        >
          Количеству ингредиентов
        </button>
      </div>
    </div>
  );
};

export default Sort;
