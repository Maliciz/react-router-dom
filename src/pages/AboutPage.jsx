import React from 'react';
import PageWrapper from '../components/PageWrapper';

const AboutPage = () => {
  return (
    <PageWrapper>
      <div className="card" style={{ maxWidth: '800px', margin: '4rem auto' }}>
        <h1 style={{ fontSize: '2.5rem', marginBottom: '1.5rem' }}>About Us</h1>
        <p style={{ fontSize: '1.1rem', marginBottom: '1.5rem' }}>
          This is a project for learning react router dom.
        </p>
        <p style={{ fontSize: '1.1rem', marginBottom: '1.5rem' }}>
          I am a student of computer science and engineering and I am learning react router dom.
        </p>
        <h2 style={{ fontSize: '1.8rem', marginTop: '3rem', marginBottom: '1rem' }}>Our Approach</h2>
        <ul style={{ paddingLeft: '1.5rem', color: 'var(--midnight-slate)', lineHeight: '1.8' }}>
          <li>Prioritize aesthetics without sacrificing usability.</li>
          <li>Utilize vanilla CSS for fine-tuned precision and flexibility.</li>
          <li>Embrace dark-mode-first designs to reduce eye strain and look elegant.</li>
        </ul>
      </div>
    </PageWrapper>
  );
};

export default AboutPage;
