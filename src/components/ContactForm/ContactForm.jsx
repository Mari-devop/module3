import { Formik, Form, Field, ErrorMessage } from 'formik'
import * as Yup from 'yup'
import styles from './ContactForm.module.css'

const contactSchema = Yup.object({
  name: Yup.string()
    .required("Ім'я обов'язкове")
    .min(3, 'Мінімум 3 символи')
    .max(50, 'Максимум 50 символів'),
  number: Yup.string()
    .required("Номер обов'язковий")
    .min(3, 'Мінімум 3 символи')
    .max(50, 'Максимум 50 символів'),
})

function ContactForm({ onSubmit, contacts }) {
  const handleSubmit = (values, { resetForm }) => {
    const name = values.name.trim()
    const number = values.number.trim()
    const exists = contacts.some(
      (c) => c.name.toLowerCase() === name.toLowerCase()
    )
    if (exists) {
      resetForm()
      return alert(`${name} вже є в контактах.`)
    }
    onSubmit(name, number)
    resetForm()
  }

  return (
    <Formik
      initialValues={{ name: '', number: '' }}
      validationSchema={contactSchema}
      onSubmit={handleSubmit}
    >
      {({ errors, touched }) => (
        <Form className={styles.form}>
          <div className={styles.fieldGroup}>
            <label className={styles.label} htmlFor="name">
              Name
            </label>
            <Field
              id="name"
              name="name"
              type="text"
              className={`${styles.input} ${errors.name && touched.name ? styles.inputError : ''}`}
              placeholder="e.g. John Doe"
            />
            <ErrorMessage
              name="name"
              component="span"
              className={styles.error}
            />
          </div>
          <div className={styles.fieldGroup}>
            <label className={styles.label} htmlFor="number">
              Number
            </label>
            <Field
              id="number"
              name="number"
              type="tel"
              className={`${styles.input} ${errors.number && touched.number ? styles.inputError : ''}`}
              placeholder="e.g. 459-12-56"
            />
            <ErrorMessage
              name="number"
              component="span"
              className={styles.error}
            />
          </div>
          <button type="submit" className={styles.submitBtn}>
            Add contact
          </button>
        </Form>
      )}
    </Formik>
  )
}

export default ContactForm
