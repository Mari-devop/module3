import Contact from '../Contact/Contact'
import styles from './ContactList.module.css'

function ContactList({ contacts, onDeleteContact }) {
  if (contacts.length === 0) {
    return <p className={styles.empty}>No contacts match your search.</p>
  }

  return (
    <ul className={styles.list}>
      {contacts.map((contact) => (
        <Contact
          key={contact.id}
          id={contact.id}
          name={contact.name}
          number={contact.number}
          onDelete={onDeleteContact}
        />
      ))}
    </ul>
  )
}

export default ContactList
