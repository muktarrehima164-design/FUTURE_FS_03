import PageHeader from '../components/common/PageHeader.jsx';
import ContactForm from '../components/contact/ContactForm.jsx';
import ContactInfo from '../components/contact/ContactInfo.jsx';
import MapEmbed from '../components/contact/MapEmbed.jsx';

function Contact() {
  return (
    <>
      <PageHeader
        title="Contact Us"
        subtitle="We’d love to hear from you. Call, message, or visit Teqwa in Kemissie."
      />

      <section className="section-padding">
        <div className="container">
          <div className="row g-4">
            <div className="col-lg-7">
              <ContactForm />
            </div>
            <div className="col-lg-5">
              <div className="d-grid gap-3">
                <ContactInfo />
                <MapEmbed />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Contact;
