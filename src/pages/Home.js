import React from "react";
import PageWrapper from "../PageWrapper";
import { Link } from "react-router-dom";

export default function Home() {
  const texts = ["Web Developer", "MERN Stack Learner", "Tech Creator"];
  const text = texts[Math.floor(Math.random() * texts.length)];

  return (
    <PageWrapper title="Welcome">
     

      <nav className="menu">
        
      </nav>
    </PageWrapper>
  );
}
