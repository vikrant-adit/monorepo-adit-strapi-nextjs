import React from 'react';
import Card, { CardProps } from './component.client';

export default function CardWrapper({ block }: { block: { props: CardProps } }) {
  return <Card {...block.props} />;
}
