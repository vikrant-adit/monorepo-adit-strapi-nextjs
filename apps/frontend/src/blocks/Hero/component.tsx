// blocks/TypedHero/component.tsx
import React from 'react';
import TypedHero, { TypedHeroProps } from './component.client';

/**
 * Wrapper accepts either `block` or direct props (builder may pass either).
 * Normalize to props object and render the client component.
 */
export default function TypedHeroWrapper(incoming: any) {
  const props: TypedHeroProps = incoming?.props ?? incoming?.block?.props ?? incoming ?? {};
  // Ensure arrays are arrays
  if (props.lines && !Array.isArray(props.lines)) {
    try {
      props.lines = JSON.parse(String(props.lines));
    } catch {
      props.lines = String(props.lines).split('\n').filter(Boolean);
    }
  }
  return <TypedHero {...props} />;
}
