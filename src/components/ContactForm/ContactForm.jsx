import { Formik, Form, Field, ErrorMessage } from 'formik';
import { nanoid } from 'nanoid';
import * as Yup from 'yup';
import styles from './ContactForm.module.css';
import { useDispatch, useSelector } from 'react-redux';
import { addContact, selectContacts } from '../../redux/contactsSlice';

const ContactSchema = Yup.object().shape({
  name: Yup.string().required('Name is required'),
  number: Yup.string()
    .matches(/^\d{3}-\d{2}-\d{2}$/, 'Format: 123-45-67')
    .required('Number is required'),
});

function ContactForm() {
  const dispatch = useDispatch();
  const contacts = useSelector(selectContacts);

  return (
    <Formik
      initialValues={{ name: '', number: '' }}
      validationSchema={ContactSchema}
      onSubmit={(values, { resetForm }) => {
        if (contacts.some(c => c.name.toLowerCase() === values.name.toLowerCase())) {
          alert(`${values.name} zaten rehberde var!`);
          return;
        }
        const newContact = { id: nanoid(), ...values };
        dispatch(addContact(newContact));
        resetForm();
      }}
    >
      <Form className={styles.form}>
        <label>
          Name
          <Field name="name" className={styles.input} />
          <ErrorMessage name="name" component="div" className={styles.error} />
        </label>

        <label>
          Number
          <Field name="number" className={styles.input} />
          <ErrorMessage name="number" component="div" className={styles.error} />
        </label>

        <button type="submit" className={styles.button}>Add Contact</button>
      </Form>
    </Formik>
  );
}

export default ContactForm;
