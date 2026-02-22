import styles from './Contact.module.css'

function Contact({ id, name, number, onDelete }) {
  return (
    <li className={styles.item}>
      <div className={styles.info}>
        <span className={styles.icon} aria-hidden="true">
          👤
        </span>
        <span className={styles.name}>{name}</span>
      </div>
      <div className={styles.info}>
        <span className={styles.icon} aria-hidden="true">
          📞
        </span>
        <span className={styles.number}>{number}</span>
      </div>
      <button
        type="button"
        className={styles.deleteBtn}
        onClick={() => onDelete(id)}
        aria-label={`Delete ${name}`}
      >
        Delete
      </button>
    </li>
  )
}

export default Contact
