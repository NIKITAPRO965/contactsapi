import ContactItem from "../ContactItem/ContactItem";
import styles from "./ContactList.module.css";
import { useSelector } from "react-redux";

function ContactList() {
  const contacts = useSelector(state=>state.contacts.items)
  console.log(contacts);
  

  return (
    <ul className={styles.list}>
      {contacts.map((contact) => (
        <ContactItem key={contact.id} contact={contact} />
      ))}
    </ul>
  );
}

export default ContactList;