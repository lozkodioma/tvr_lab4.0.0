import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { deleteContact } from "../features/contacts/contactsSlice";
import ContactForm from "./ContactForm";

const GROUP_BADGE_CLASS = {
  Родина: "badge-family",
  Робота: "badge-work",
  Друзі: "badge-friends"
};

function ContactDetails({ contact }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const isLoading = useSelector((state) => state.contacts.status === "loading");
  const [isEditing, setIsEditing] = useState(false);

  const badgeClass = GROUP_BADGE_CLASS[contact.group] || "badge-work";

  async function handleDelete() {
    const confirmed = window.confirm(
      `Ви дійсно хочете видалити контакт «${contact.name}»?`
    );
    if (!confirmed) {
      return;
    }

    try {
      await dispatch(deleteContact(contact.id)).unwrap();
      navigate("/");
    } catch {
      // Помилку вже збережено в Redux state (contacts.error)
    }
  }

  return (
    <section className="panel">
      <div className="contact-card-header">
        <h2>{isEditing ? "Редагування контакту" : contact.name}</h2>
        <span className={`group-badge ${badgeClass}`}>{contact.group}</span>
      </div>

      {isEditing ? (
        <ContactForm
          initialData={contact}
          submitLabel="Зберегти зміни"
          onSuccess={() => setIsEditing(false)}
          onCancel={() => setIsEditing(false)}
        />
      ) : (
        <>
          <div className="details-list">
            <div className="details-row">
              <span className="details-label">ID запису</span>
              <span className="details-value">{contact.id}</span>
            </div>

            <div className="details-row">
              <span className="details-label">Номер телефону</span>
              <span className="details-value">{contact.phone}</span>
            </div>

            <div className="details-row">
              <span className="details-label">Email</span>
              <span className="details-value">
                {contact.email || "Не вказано"}
              </span>
            </div>

            <div className="details-row">
              <span className="details-label">Категорія</span>
              <span className="details-value">{contact.group}</span>
            </div>

            <div className="details-row">
              <span className="details-label">Нотатки</span>
              <span className="details-value">
                {contact.notes || "Нотаток немає"}
              </span>
            </div>
          </div>

          <div className="actions-row">
            <button
              type="button"
              className="btn-primary"
              onClick={() => setIsEditing(true)}
              disabled={isLoading}
            >
              Редагувати
            </button>
            <button
              type="button"
              className="btn-danger"
              onClick={handleDelete}
              disabled={isLoading}
            >
              Видалити
            </button>
            <Link to="/" className="btn-secondary">
              ← До списку контактів
            </Link>
          </div>
        </>
      )}
    </section>
  );
}

export default ContactDetails;
