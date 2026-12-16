import { Link, useLocation } from "react-router-dom";
import { useSelector } from "react-redux";

function Header() {
  const location = useLocation();
  const totalCount = useSelector((state) => state.contacts.items.length);

  return (
    <header className="app-header">
      <div className="container header-content">
        <div>
          <Link to="/" className="brand-link">
            <h1>Система управління контактами</h1>
          </Link>
          <p className="subtitle">
            Лабораторна робота №4 • Варіант 10 • React + Redux Toolkit
          </p>
        </div>

        <nav className="nav-links" aria-label="Основна навігація">
          <Link
            to="/"
            className={`nav-link ${location.pathname === "/" ? "active" : ""}`}
          >
            Усі контакти ({totalCount})
          </Link>
          <Link
            to="/contacts/new"
            className={`nav-link ${
              location.pathname === "/contacts/new" ? "active" : ""
            }`}
          >
            + Додати контакт
          </Link>
        </nav>
      </div>
    </header>
  );
}

export default Header;
