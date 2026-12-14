import React from 'react';
import { Image } from 'react-native';

const images = {
  heart: require('../../assets/illustrations/heart.png'),
  medicine: require('../../assets/illustrations/medicine.png'),
  records: require('../../assets/illustrations/records.png')
};

export type IllustrationName = keyof typeof images;

export function HealthIllustration({ name, width }: { name: IllustrationName; width: number }) {
  return <Image aria-hidden accessible={false} source={images[name]} resizeMode="contain"
    style={{ width, height: width * 0.75 }} />;
}
