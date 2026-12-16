import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { deleteContact } from "../features/contacts/contactsSlice";

const GROUP_BADGE_CLASS = {
  Родина: "badge-family",
  Робота: "badge-work",
  Друзі: "badge-friends"
};

function ContactCard({ contact }) {
  const dispatch = useDispatch();
  const isLoading = useSelector((state) => state.contacts.status === "loading");
  const badgeClass = GROUP_BADGE_CLASS[contact.group] || "badge-work";

  function handleDelete() {
    const confirmed = window.confirm(
      `Ви дійсно хочете видалити контакт «${contact.name}»?`
    );
    if (confirmed) {
      dispatch(deleteContact(contact.id));
    }
  }

  return (
    <article className="contact-card">
      <div className="contact-card-header">
        <h3>{contact.name}</h3>
        <span className={`group-badge ${badgeClass}`}>{contact.group}</span>
      </div>

      <div className="contact-info">
        <p>Телефон: {contact.phone}</p>
        {contact.email && <p>Email: {contact.email}</p>}
        {contact.notes && <p className="muted-text">{contact.notes}</p>}
      </div>

      <div className="card-actions">
        <Link to={`/contacts/${contact.id}`} className="btn-secondary">
          Деталі / Редагувати
        </Link>
        <button
          type="button"
          className="btn-danger"
          onClick={handleDelete}
          disabled={isLoading}
        >
          Видалити
        </button>
      </div>
    </article>
  );
}

export default ContactCard;
