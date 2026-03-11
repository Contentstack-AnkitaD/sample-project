import React from 'react';
import { type Cslptag } from '@contentstack/studio-react';
import styles from './styles.module.css';
import ProductCard from '../ProductCard/ProductCard';

interface ProductData {
  badgeText: string;
  $badgeText: Cslptag;
  productTitle: string;
  $productTitle: Cslptag;
  productColor: string;
  $productColor: Cslptag;
  colorOptions: Array<{
    colorClass: string;
  }>;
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

interface SamsungMockupProps {
  products: ProductData[];
}

const SamsungMockup = (props: SamsungMockupProps) => {
  return (
    <section className={styles.csDesign23153}>
      <div className={styles.rootContainer}>
        <div className={styles.productsGrid}>
          {props.products.map((product, index) => (
            <ProductCard
              key={index}
              badgeText={product.badgeText}
              $badgeText={product.$badgeText}
              productTitle={product.productTitle}
              $productTitle={product.$productTitle}
              productColor={product.productColor}
              $productColor={product.$productColor}
              colorOptions={product.colorOptions}
              storageText={product.storageText}
              $storageText={product.$storageText}
              price={product.price}
              $price={product.$price}
              mrp={product.mrp}
              $mrp={product.$mrp}
              buyButtonLabel={product.buyButtonLabel}
              $buyButtonLabel={product.$buyButtonLabel}
              buyButtonLink={product.buyButtonLink}
              learnMoreLabel={product.learnMoreLabel}
              $learnMoreLabel={product.$learnMoreLabel}
              learnMoreLink={product.learnMoreLink}
              phoneWrapperClass={product.phoneWrapperClass}
              phoneScreenClass={product.phoneScreenClass}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default SamsungMockup;