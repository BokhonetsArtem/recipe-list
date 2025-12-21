import { NavLink } from "react-router-dom";

const Nav = () => (
  <nav
    style={{
      display: "flex",
      justifyContent: "center",
      margin: "20px 0",
    }}
  >
    <ul
      style={{
        display: "flex",
        listStyle: "none",
        padding: 0,
        margin: 0,
        gap: "30px", // расстояние между пунктами
        fontSize: "20px", // увеличенный размер шрифта
      }}
    >
      <li>
        <NavLink
          to="/"
          end
          style={({ isActive }) => ({
            fontWeight: isActive ? "bold" : "normal",
            color: isActive ? "blue" : "black",
            textDecoration: "none",
          })}
        >
          Рецепты
        </NavLink>
      </li>
      <li>
        <NavLink
          to="/favorites"
          style={({ isActive }) => ({
            fontWeight: isActive ? "bold" : "normal",
            color: isActive ? "blue" : "black",
            textDecoration: "none",
          })}
        >
          Избранное
        </NavLink>
      </li>
    </ul>
  </nav>
);

export default Nav;
