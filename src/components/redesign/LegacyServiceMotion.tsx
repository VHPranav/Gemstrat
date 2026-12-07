'use client';

import dynamic from 'next/dynamic';

// These scenes are only needed by the original service template. Keep them
// behind a client boundary so Digital Products pages do not load their CSS or JS.
export const LegacyServiceHero = dynamic(() => import('./ServiceTemplate').then((module) => module.ServiceHero));
export const LegacyServiceTemplate = dynamic(() => import('./ServiceTemplate'));
