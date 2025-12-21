import { Outlet } from "react-router-dom";
import Nav from "./components/Nav/Nav";
import { useDispatch } from "react-redux";
import { resetApp } from "./store/action";

const Layout = () => {
  const dispatch = useDispatch();
  return (
    <div>
      <h1 style={{ textAlign: "center" }}>СПИСОК РЕЦЕПТОВ</h1>
      <Nav />
      <main>
        <Outlet />
      </main>
      <button
        onClick={() => dispatch(resetApp())}
        style={{
          padding: "10px 20px",
          fontSize: "16px",
          fontWeight: "bold",
          color: "#fff",
          backgroundColor: "#ff4d4f",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer",
          transition: "background-color 0.3s",
        }}
      >
        Сбросить все
      </button>
    </div>
  );
};

export default Layout;
