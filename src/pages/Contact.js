import React, { useState } from "react";
import PageWrapper from "../PageWrapper";

export default function Contact() {
  const [popupSrc, setPopupSrc] = useState(null);

  const showPopup = (src) => setPopupSrc(src);
  const closePopup = () => setPopupSrc(null);

  return (
    <PageWrapper title="Education Qualification">
      <header className="header">
        <h2>Amarnath M</h2>
        
      </header>

      <section className="content">
        <table>
          <thead>
            <tr>
              <th>Sno</th>
              <th>Class</th>
              <th>Marks Scores</th>
              <th>School Name</th>
              <th>Certificate</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>1</td>
              <td>X</td>
              <td>Pass</td>
              <td>Government Higher Secondary School - Kammapuram</td>
              <td><button onClick={() => showPopup("/sslc.jpg")}>View Certificate</button></td>
            </tr>
            <tr>
              <td>2</td>
              <td>XII</td>
              <td>85.5%</td>
              <td>Government Model School - Cuddalore</td>
              <td><button onClick={() => showPopup("/hsc.jpg")}>View Certificate</button></td>
            </tr>
          </tbody>
        </table>

        <table>
          <thead>
            <tr>
              <th>Sno</th>
              <th>Department</th>
              <th>CGPA</th>
              <th>College Name</th>
              <th>Certificate</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>1</td>
              <td>Information Technology</td>
              <td>Maintain 7.4</td>
              <td>Kongu Engineering College - Perundurai</td>
              <td>Currently Studying</td>
            </tr>
          </tbody>
        </table>
      </section>

      {popupSrc && (
        <>
          <div className="overlay" style={{display: "block"}} onClick={closePopup}></div>
          <div className="popup" style={{display: "block", padding: 12, background: "#fff", position: "fixed", left: "50%", top: "50%", transform: "translate(-50%,-50%)", zIndex: 2000, borderRadius: 8}}>
            <img id="popup-image" src={popupSrc} alt="Certificate" style={{maxWidth: "80vw", maxHeight: "70vh"}} />
            <div style={{textAlign: "right", marginTop: 8}}>
              <button className="close-btn" onClick={closePopup}>Close</button>
            </div>
          </div>
        </>
      )}
    </PageWrapper>
  );
}
