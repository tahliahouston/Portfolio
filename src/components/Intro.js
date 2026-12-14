import React from 'react';
import "../styles/Intro.css";
import FadeInSection from "./FadeInSection";

const Intro = () => {
  return (
    <div id="intro" className="intro-container">
      <div className="intro-copy">
        <h1 className="intro-text">hi, <span>tahlia</span> here.<i>|</i></h1>
        <FadeInSection>
          <div className="intro-subtitle">Full-stack developer building useful, human software.</div>
          <div className="intro-desc">
            Based in Durban, South Africa, I turn complex ideas into thoughtful
            web and mobile experiences—currently building business applications
            and integrations at RNR.
          </div>
          <div className="intro-actions">
            <a className="primary-action" href="mailto:tahlia.houston27@gmail.com">Let's talk <span>↗</span></a>
            <a className="text-action" href="https://github.com/tahliahouston" target="_blank" rel="noreferrer">GitHub</a>
            <a className="text-action" href="https://www.linkedin.com/in/tahlia-houston" target="_blank" rel="noreferrer">LinkedIn</a>
          </div>
        </FadeInSection>
      </div>
      <div className="hero-art" aria-hidden="true">
        <div className="orbit orbit-one"><span /></div>
        <div className="orbit orbit-two"><span /></div>
        <div className="code-card">
          <div className="code-card-top"><i /><i /><i /></div>
          <code><b>const</b> developer = {'{'}<br />&nbsp;&nbsp;curious: <em>true</em>,<br />&nbsp;&nbsp;impact: <span>"real"</span>,<br />&nbsp;&nbsp;coffee: <span>"always"</span><br />{'}'};</code>
        </div>
        <div className="floating-tag tag-one">React</div>
        <div className="floating-tag tag-two">C#</div>
        <div className="floating-tag tag-three">TypeScript</div>
      </div>
    </div>
  );
};

export default Intro;
