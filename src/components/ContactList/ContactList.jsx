import ContactItem from "../ContactItem/ContactItem";
import styles from "./ContactList.module.css";

function ContactList() {
  const contacts = [
    { id: 1, name: "Nikita", number: "965123456" },
    { id: 2, name: "Alex", number: "123456789" },
    { id: 3, name: "Max", number: "456789123" },
    { id: 4, name: "Daniel", number: "789123456" },
    { id: 5, name: "Artem", number: "321654987" }
  ];

  return (
    <ul className={styles.list}>
      {contacts.map((contact) => (
        <ContactItem key={contact.id} contact={contact} />
      ))}
    </ul>
  );
}

export default ContactList;