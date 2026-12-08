import { useRef } from "react";
import emailjs from "@emailjs/browser";

const ContactForm = () => {
  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs.sendForm(
      "Nandu@20", // Replace with your EmailJS Service ID
      "Nandu@20", // Replace with your EmailJS Template ID
      form.current,
      "cJQutQHcKSwoqZ4pQ" // Replace with your EmailJS Public Key
    )
    .then(
      (result) => {
        console.log("Email sent successfully:", result.text);
        alert("Message sent!");
      },
      (error) => {
        console.log("Email failed to send:", error.text);
        alert("Failed to send message.");
      }
    );

    e.target.reset(); // Clear the form after submission
  };

  return (
    <form ref={form} onSubmit={sendEmail}>
      <label>Name:</label>
      <input type="text" name="user_name" required />

      <label>Email:</label>
      <input type="email" name="user_email" required />

      <label>Message:</label>
      <textarea name="message" required />

      <button type="submit">Send</button>
    </form>
  );
};

export default ContactForm;