import React from 'react';
import PageWrapper from '../components/PageWrapper';
import { Link } from 'react-router-dom';

const NotFoundPage = () => {
  return (
    <PageWrapper>
      <div className="card" style={{ textAlign: 'center', margin: 'auto', padding: '4rem 2rem', maxWidth: '600px' }}>
        <h1 style={{ fontSize: '6rem', color: 'var(--midnight-acc)', margin: '0', lineHeight: '1' }}>404</h1>
        <h2 style={{ fontSize: '2rem', marginBottom: '1rem' }}>Page Not Found</h2>
        <p style={{ marginBottom: '2rem', fontSize: '1.2rem' }}>
          Looks like you've wandered off into the void. The page you are looking for doesn't exist.
        </p>
        <Link to="/" className="btn-primary">
          Back to Home
        </Link>
      </div>
    </PageWrapper>
  );
};

export default NotFoundPage;
