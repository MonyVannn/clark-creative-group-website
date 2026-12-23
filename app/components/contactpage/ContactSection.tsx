import ContactCard from "./ContactCard";
import ContactForm from "./ContactForm";
import "./contact.css";

/** Contact, below the page's headline: the card to take with you, and one form. */
export default function ContactSection() {
  return (
    <section className="ct2" aria-label="Contact">
      <div className="ct-cols">
        <ContactCard />
        <ContactForm />
      </div>
    </section>
  );
}
