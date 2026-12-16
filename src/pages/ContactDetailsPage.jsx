import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { fetchContacts } from "../features/contacts/contactsSlice";
import ContactDetails from "../components/ContactDetails";

function ContactDetailsPage() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { items, status, error } = useSelector((state) => state.contacts);

  useEffect(() => {
    if (status === "idle") {
      dispatch(fetchContacts());
    }
  }, [status, dispatch]);

  const contact = items.find((item) => item.id === id);

  if (status === "loading" && !contact) {
    return (
      <div className="status-bar status-loading" role="status">
        Завантаження контакту із сервера...
      </div>
    );
  }

  if (status === "failed" && !contact) {
    return (
      <section className="panel empty-state">
        <h2>Помилка завантаження</h2>
        <p>{error}</p>
        <div className="actions-row" style={{ justifyContent: "center" }}>
          <button
            type="button"
            className="btn-primary"
            onClick={() => dispatch(fetchContacts())}
          >
            Повторити запит
          </button>
          <Link to="/" className="btn-secondary">
            ← Повернутися до списку
          </Link>
        </div>
      </section>
    );
  }

  if (!contact) {
    return (
      <section className="panel empty-state">
        <h2>Контакт не знайдено</h2>
        <p>Запис із ідентифікатором «{id}» відсутній або був видалений.</p>
        <div className="actions-row" style={{ justifyContent: "center" }}>
          <Link to="/" className="btn-primary">
            ← Повернутися до списку
          </Link>
        </div>
      </section>
    );
  }

  return (
    <>
      {status === "failed" && error && (
        <div className="status-bar status-error" role="alert">
          Помилка операції: {error}
        </div>
      )}
      <ContactDetails key={contact.id} contact={contact} />
    </>
  );
}

export default ContactDetailsPage;
