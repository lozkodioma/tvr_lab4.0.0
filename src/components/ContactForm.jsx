import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { CONTACT_GROUPS } from "../data/contactGroups";
import { validateContact } from "../utils/validation";
import { addContact, updateContact } from "../features/contacts/contactsSlice";

const EMPTY_FORM = {
  name: "",
  phone: "",
  email: "",
  group: "Родина",
  notes: ""
};

function ContactForm({ initialData, onSuccess, onCancel, submitLabel }) {
  const dispatch = useDispatch();
  const isSubmitting = useSelector(
    (state) => state.contacts.status === "loading"
  );

  const [formData, setFormData] = useState(
    initialData
      ? {
          name: initialData.name || "",
          phone: initialData.phone || "",
          email: initialData.email || "",
          group: initialData.group || "Родина",
          notes: initialData.notes || ""
        }
      : EMPTY_FORM
  );
  const [errors, setErrors] = useState({});

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));

    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: ""
      }));
    }
  }

  async function handleSubmit(event) {
    event.preventDefault();

    const validationErrors = validateContact(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const cleanedData = {
      name: formData.name.trim(),
      phone: formData.phone.trim(),
      email: formData.email.trim(),
      group: formData.group,
      notes: formData.notes.trim()
    };

    try {
      if (initialData) {
        await dispatch(
          updateContact({ id: initialData.id, data: cleanedData })
        ).unwrap();
      } else {
        await dispatch(addContact(cleanedData)).unwrap();
      }

      if (onSuccess) {
        onSuccess();
      }
    } catch {
      // Помилку вже збережено в Redux state (contacts.error) через rejected
    }
  }

  return (
    <form className="form-grid" onSubmit={handleSubmit} noValidate>
      <div className="field">
        <label htmlFor="contact-name">Ім&apos;я *</label>
        <input
          id="contact-name"
          name="name"
          type="text"
          placeholder="Наприклад, Олександр Коваленко"
          value={formData.name}
          onChange={handleChange}
          className={errors.name ? "input-error" : ""}
        />
        {errors.name && <span className="field-error">{errors.name}</span>}
      </div>

      <div className="field">
        <label htmlFor="contact-phone">Номер телефону *</label>
        <input
          id="contact-phone"
          name="phone"
          type="tel"
          placeholder="+380501234567 або 0501234567"
          value={formData.phone}
          onChange={handleChange}
          className={errors.phone ? "input-error" : ""}
        />
        {errors.phone && <span className="field-error">{errors.phone}</span>}
      </div>

      <div className="field">
        <label htmlFor="contact-email">Email</label>
        <input
          id="contact-email"
          name="email"
          type="email"
          placeholder="example@mail.com"
          value={formData.email}
          onChange={handleChange}
          className={errors.email ? "input-error" : ""}
        />
        {errors.email && <span className="field-error">{errors.email}</span>}
      </div>

      <div className="field">
        <label htmlFor="contact-group">Категорія</label>
        <select
          id="contact-group"
          name="group"
          value={formData.group}
          onChange={handleChange}
        >
          {CONTACT_GROUPS.map((group) => (
            <option key={group} value={group}>
              {group}
            </option>
          ))}
        </select>
      </div>

      <div className="field">
        <label htmlFor="contact-notes">Нотатки</label>
        <textarea
          id="contact-notes"
          name="notes"
          placeholder="Короткий коментар про контакт"
          value={formData.notes}
          onChange={handleChange}
        />
      </div>

      <div className="actions-row">
        <button type="submit" className="btn-primary" disabled={isSubmitting}>
          {isSubmitting ? "Збереження..." : submitLabel}
        </button>
        {onCancel && (
          <button
            type="button"
            className="btn-secondary"
            onClick={onCancel}
            disabled={isSubmitting}
          >
            Скасувати
          </button>
        )}
      </div>
    </form>
  );
}

export default ContactForm;
