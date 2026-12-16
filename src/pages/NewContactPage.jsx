import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import ContactForm from "../components/ContactForm";

function NewContactPage() {
  const navigate = useNavigate();
  const { status, error } = useSelector((state) => state.contacts);

  return (
    <section className="panel">
      <h2>Новий контакт</h2>
      <p className="muted-text">
        Заповніть форму нижче. Дані буде надіслано на REST API (POST /contacts)
        та збережено в Redux Store.
      </p>

      {status === "failed" && error && (
        <div className="status-bar status-error" role="alert">
          Помилка збереження: {error}
        </div>
      )}

      <ContactForm
        submitLabel="Додати контакт"
        onSuccess={() => navigate("/")}
        onCancel={() => navigate("/")}
      />
    </section>
  );
}

export default NewContactPage;
