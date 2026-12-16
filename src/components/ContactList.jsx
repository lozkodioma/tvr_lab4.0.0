import { useSelector } from "react-redux";
import { CONTACT_GROUPS } from "../data/contactGroups";
import ContactCard from "./ContactCard";

function ContactList({ searchQuery = "", selectedGroup = "Усі" }) {
  const contacts = useSelector((state) => state.contacts.items);
  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredContacts = contacts.filter((contact) => {
    const matchesGroup =
      selectedGroup === "Усі" || contact.group === selectedGroup;
    const matchesSearch =
      !normalizedQuery ||
      contact.name.toLowerCase().includes(normalizedQuery) ||
      contact.phone.toLowerCase().includes(normalizedQuery);

    return matchesGroup && matchesSearch;
  });

  if (filteredContacts.length === 0) {
    return (
      <section className="panel empty-state">
        <p>Контактів за заданими умовами не знайдено.</p>
      </section>
    );
  }

  return (
    <>
      {CONTACT_GROUPS.map((groupName) => {
        const groupContacts = filteredContacts.filter(
          (contact) => contact.group === groupName
        );

        if (groupContacts.length === 0) {
          return null;
        }

        return (
          <section key={groupName} className="group-section">
            <div className="group-header">
              <h2>{groupName}</h2>
              <span className="group-count">{groupContacts.length}</span>
            </div>

            <div className="contacts-grid">
              {groupContacts.map((contact) => (
                <ContactCard key={contact.id} contact={contact} />
              ))}
            </div>
          </section>
        );
      })}
    </>
  );
}

export default ContactList;
