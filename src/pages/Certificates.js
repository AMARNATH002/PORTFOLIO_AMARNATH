import { useState } from "react";
import PageWrapper from "../PageWrapper";

export default function Certificates() {
  const [selectedCertificate, setSelectedCertificate] = useState(null);

  const certificates = [
    {
      id: 1,
      name: "GitHub Foundations",
      image: "/Github Foundations.png"
    },
    {
      id: 2,
      name: "MongoDB Associate Developer",
      image: "/Mongo DB certificate.png"
    },
    {
      id: 3,
      name: "Oracle APEX Developer",
      image: "/Oracle certificate.png"
    }
  ];

  const openCertificate = (certificate) => {
    setSelectedCertificate(certificate);
  };

  const closeCertificate = () => {
    setSelectedCertificate(null);
  };

  return (
    <PageWrapper>
      <header className="header">
        <h2>COMPLETED CERTIFICATES</h2>
      </header>

      <section className="content">
        <div className="simple-certificates">
          {certificates.map((cert) => (
            <div key={cert.id} className="simple-cert-card" onClick={() => openCertificate(cert)}>
              <h3>{cert.name}</h3>
              <button className="simple-view-btn">View Certificate</button>
            </div>
          ))}
        </div>
      </section>

      {/* Simple Certificate Modal */}
      {selectedCertificate && (
        <>
          <div className="simple-overlay" onClick={closeCertificate}></div>
          <div className="simple-modal">
            <div className="simple-modal-header">
              <h3>{selectedCertificate.name}</h3>
              <button className="simple-close" onClick={closeCertificate}>×</button>
            </div>
            <div className="simple-modal-content">
              <img 
                src={selectedCertificate.image} 
                alt={selectedCertificate.name}
                className="simple-cert-image"
              />
            </div>
          </div>
        </>
      )}
    </PageWrapper>
  );
}