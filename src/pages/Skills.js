import React from "react";
import PageWrapper from "../PageWrapper";


export default function Skills() {
  return (
    <PageWrapper title="Skills & Interested">
      <header className="header">
        <h2>MY SKILLS</h2>

      </header>

      <section className="skill-container">
        <div className="skill-card"><h2>Web Development</h2></div>
        <div className="skill-card"><h2>Mobile Development</h2></div>
        <div className="skill-card"><h2>Java Programming</h2></div>
        <div className="skill-card"><h2>Python</h2></div>
        <div className="skill-card"><h2>SQL</h2></div>
      </section>
    </PageWrapper>
  );
}
