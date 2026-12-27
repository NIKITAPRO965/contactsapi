import styles from "./ContactItem.module.css";

function ContactItem({ contact }) {
  return (
    <li className={styles.item}>
      <div className={styles.info}>
        <p className={styles.name}>{contact.name}</p>
        <p className={styles.number}>{contact.number}</p>
      </div>

      <div className={styles.actions}>
        <button className={styles.edit} type="button">
          Edit
        </button>

        <button className={styles.delete} type="button">
          Delete
        </button>
      </div>
    </li>
  );
}

export default ContactItem;