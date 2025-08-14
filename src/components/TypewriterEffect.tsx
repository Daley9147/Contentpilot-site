'use client';

import { TypeAnimation } from 'react-type-animation';

export function TypewriterEffect() {
  return (
    <TypeAnimation
      sequence={[
        'Your AI Co-Pilot for Social Media Content',
        1000, // wait 1s before replacing
        'Generate Engaging Content in Minutes',
        1000,
        'Automate Your Social Media Strategy',
        1000,
      ]}
      wrapper="span"
      repeat={Infinity}
    />
  );
}
