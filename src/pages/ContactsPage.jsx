import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { CONTACT_GROUPS } from "../data/contactGroups";
import { fetchContacts } from "../features/contacts/contactsSlice";
import ContactList from "../components/ContactList";

function ContactsPage() {
  const dispatch = useDispatch();
  const { items, status, error } = useSelector((state) => state.contacts);

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedGroup, setSelectedGroup] = useState("Усі");

  useEffect(() => {
    if (status === "idle") {
      dispatch(fetchContacts());
    }
  }, [status, dispatch]);

  return (
    <>
      <section className="panel" aria-label="Пошук та фільтрація контактів">
        <div className="controls-grid">
          <div className="field">
            <label htmlFor="search-input">Пошук за ім&apos;ям або телефоном</label>
            <input
              id="search-input"
              type="text"
              placeholder="Введіть ім'я або номер..."
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
            />
          </div>

          <div className="field">
            <label htmlFor="group-filter">Фільтр за категорією</label>
            <select
              id="group-filter"
              value={selectedGroup}
              onChange={(event) => setSelectedGroup(event.target.value)}
            >
              <option value="Усі">Усі категорії</option>
              {CONTACT_GROUPS.map((group) => (
                <option key={group} value={group}>
                  {group}
                </option>
              ))}
            </select>
          </div>

          <div className="field actions-row">
            <Link to="/contacts/new" className="btn-primary">
              + Додати контакт
            </Link>
            <button
              type="button"
              className="btn-secondary"
              onClick={() => dispatch(fetchContacts())}
              disabled={status === "loading"}
            >
              Оновити
            </button>
          </div>
        </div>
      </section>

      {status === "loading" && (
        <div className="status-bar status-loading" role="status">
          Завантаження даних із REST API (http://localhost:3001/contacts)...
        </div>
      )}

      {status === "failed" && (
        <div className="status-bar status-error" role="alert">
          <div>
            <strong>Помилка запиту:</strong> {error}. Переконайтеся, що запущено{" "}
            <code>npm run api</code> (json-server на порту 3001).
          </div>
          <button
            type="button"
            className="btn-danger"
            onClick={() => dispatch(fetchContacts())}
          >
            Повторити запит
          </button>
        </div>
      )}

      {status !== "loading" && status !== "failed" && (
        <div className="status-bar" role="status">
          Усього контактів у Redux Store: {items.length}
        </div>
      )}

      {status !== "failed" && (
        <ContactList
          searchQuery={searchQuery}
          selectedGroup={selectedGroup}
        />
      )}
    </>
  );
}

export default ContactsPage;
