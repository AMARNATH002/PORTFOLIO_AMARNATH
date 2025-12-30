import PageWrapper from "../PageWrapper";

export default function ContactMe() {
  return (
    <PageWrapper>
      <header className="header">
        <h2>CONTACT ME</h2>
      </header>

      <section className="content">
        <div className="simple-contact">
          <div className="contact-info">
            <div className="contact-item">
              <strong>Phone:</strong> 6381472487
            </div>
            <div className="contact-item">
              <strong>Email:</strong> amarnathmurugan1@gmail.com
            </div>
            <div className="contact-item">
              <strong>LinkedIn:</strong> 
              <a href="https://www.linkedin.com/in/amarnathit002/" target="_blank" rel="noreferrer">
                linkedin.com/in/amarnathit002
              </a>
            </div>
          </div>
        </div>
      </section>
    </PageWrapper>
  );
}