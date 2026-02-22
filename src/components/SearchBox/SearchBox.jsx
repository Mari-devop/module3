import styles from './SearchBox.module.css'

function SearchBox({ value, onChange }) {
  return (
    <div className={styles.wrapper}>
      <label className={styles.label} htmlFor="search">
        Find contacts by name
      </label>
      <input
        id="search"
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={styles.input}
        placeholder="Search by name..."
      />
    </div>
  )
}

export default SearchBox
