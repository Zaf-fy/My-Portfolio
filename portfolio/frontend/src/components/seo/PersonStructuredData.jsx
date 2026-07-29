import React from 'react';
import { Helmet } from 'react-helmet-async';

export const PersonStructuredData = ({ profile }) => {
  if (!profile) return null;

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: profile.name || 'Mushraf Mohamed',
    jobTitle: 'Full-Stack Software Developer',
    description: profile.shortBio || 'Full-Stack Developer building modern React and Node.js applications.',
    url: window.location.origin,
    sameAs: [
      profile.socialLinks?.github,
      profile.socialLinks?.linkedin,
      profile.socialLinks?.twitter
    ].filter(Boolean)
  };

  return (
    <Helmet>
      <script type="application/ld+json">{JSON.stringify(schema)}</script>
    </Helmet>
  );
};
