import styles from "./SearchBox.module.css";

function SearchBox() {
  return (
    <div className={styles.searchBox}>
      <h2 className={styles.title}>Search contacts</h2>

      <input
        className={styles.input}
        type="text"
        placeholder="Search..."
      />
    </div>
  );
}

export default SearchBox;