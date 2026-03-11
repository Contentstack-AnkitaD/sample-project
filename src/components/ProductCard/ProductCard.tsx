import React from 'react';
import { type Cslptag } from '@contentstack/studio-react';
import styles from './styles.module.css';

interface ColorOption {
  colorClass: string;
}

interface ProductCardProps {
  badgeText: string;
  $badgeText: Cslptag;
  productTitle: string;
  $productTitle: Cslptag;
  productColor: string;
  $productColor: Cslptag;
  colorOptions: ColorOption[];
  storageText: string;
  $storageText: Cslptag;
  price: string;
  $price: Cslptag;
  mrp: string;
  $mrp: Cslptag;
  buyButtonLabel: string;
  $buyButtonLabel: Cslptag;
  buyButtonLink: string;
  learnMoreLabel: string;
  $learnMoreLabel: Cslptag;
  learnMoreLink: string;
  phoneWrapperClass: string;
  phoneScreenClass: string;
}

const ProductCard = (props: ProductCardProps) => {
  return (
    <div className={styles.productCard}>
      <div className={styles.badgeNew} {...props.$badgeText}>
        {props.badgeText}
      </div>
      
      <div className={styles.phoneImageContainer}>
        <div className={`${styles.phoneImageWrapper} ${styles[props.phoneWrapperClass]}`}>
          <div className={styles.phoneDevice}>
            <div className={`${styles.phoneScreen} ${styles[props.phoneScreenClass]}`}></div>
          </div>
          <div className={styles.phoneCamera}>
            <div className={styles.phoneCameraInner}></div>
          </div>
        </div>
      </div>

      <div className={styles.productTitle} {...props.$productTitle}>
        {props.productTitle}
      </div>

      <div className={styles.productColor} {...props.$productColor}>
        {props.productColor}
      </div>

      <div className={styles.colorOptions}>
        {props.colorOptions.map((option, index) => (
          <div key={index} className={`${styles.colorCircle} ${styles[option.colorClass]}`}></div>
        ))}
      </div>

      <div className={styles.storageOption} {...props.$storageText}>
        {props.storageText}
      </div>

      <div className={styles.productPrice} {...props.$price}>
        {props.price}
      </div>

      <div className={styles.productMrp} {...props.$mrp}>
        {props.mrp}
      </div>

      <button className={styles.buttonBuy} {...props.$buyButtonLabel}>
        {props.buyButtonLabel}
      </button>

      <button className={styles.buttonLearn} {...props.$learnMoreLabel}>
        {props.learnMoreLabel}
      </button>
    </div>
  );
};

export default ProductCard;