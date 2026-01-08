import React from 'react';
import CardsContainer, { CardsContainerProps } from './compoent.client'

export default function CardsContainerWrapper({ block }: { block: { props: CardsContainerProps } }) {
  return <CardsContainer {...block.props} />;
}
