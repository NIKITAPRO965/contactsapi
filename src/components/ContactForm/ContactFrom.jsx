import { useState } from "react";
import styles from "./ContactForm.module.css";
import { useDispatch } from "react-redux";
import { addContacts } from "../../redux/contactSlice";

function ContactForm() {
  const [name, setName] = useState("");
  const [number, setNumber] = useState("");
  const dispatch = useDispatch()

  const handleSubmit = (e) => {
    e.preventDefault();

    const newContact = {
      name: name.trim(),
      number: number.trim(),
    }
    dispatch(addContacts(newContact))

    setName("");
    setNumber("");
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <h2 className={styles.title}>Add contact</h2>

      <input
        className={styles.input}
        onChange={(e) => setName(e.target.value)}
        value={name}
        type="text"
        placeholder="Name"
      />

      <input
        className={styles.input}
        onChange={(e) => setNumber(e.target.value)}
        value={number}
        type="tel"
        placeholder="Number"
      />

      <button className={styles.button} type="submit">
        Add contact
      </button>
    </form>
  );
}

export default ContactForm;