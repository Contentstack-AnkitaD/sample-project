import React from 'react';
import { type Cslptag } from '@contentstack/studio-react';
import styles from './styles.module.css';

interface CustomComponentFigmaProps {
  text: string;
  $text: Cslptag;
}

const CustomComponentFigma = (props: CustomComponentFigmaProps) => {
  return (
    <section className={styles.sectionContainer}>
      <div className={styles.cs23117} data-figma-root data-figma-id="2311:7">
        <div className={styles.rectangleContainer} data-figma-id="2311:2"></div>
        <p className={styles.textContent} data-figma-id="2311:6" {...props.$text}>
          {props.text}
        </p>
      </div>
    </section>
  );
};

export default CustomComponentFigma;