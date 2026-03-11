import React from 'react';
import { type Cslptag } from '@contentstack/studio-react';
import styles from './styles.module.css';

interface PageRootWithStylesProps {
  src: string;
  $src: Cslptag;
  alt: string;
  $alt: Cslptag;
}

const PageRootWithStyles = (props: PageRootWithStylesProps) => {
  return (
    <section>
      <div className={styles.cs_design_2315_325}>
        <div className={styles.image_container}>
          <img 
            src={props.src} 
            alt={props.alt} 
            className={styles.responsive_image}
            {...props.$src}
            composable-node-id="738111e4-d919-46c7-82cc-3c57f498516e"
          />
        </div>
      </div>
    </section>
  );
};

export default PageRootWithStyles;