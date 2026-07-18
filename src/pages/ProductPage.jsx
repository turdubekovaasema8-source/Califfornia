import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';
import styles from '../styles/ProductPage.module.css';

export default function ProductPage() {
  const { id } = useParams();
  const { addToCart } = useCart();
  const product = products.find(p => p.id === parseInt(id));

  if (!product) return <div className="container">Товар не найден</div>;

  return (
    <div className="container">
      <div className={styles['product-page']}>
        <div className={styles['product-image']}>
          <img src={product.image} alt={product.name} />
        </div>
        <div className={styles['product-details']}>
          <Link to="/catalog" className={styles['back-link']}>← Назад в каталог</Link>
          <h1>{product.name}</h1>
          {/* <p className={styles.price}>{product.price} </p> */}
          <p className={styles.description}>{product.description}</p>
          <button onClick={() => addToCart(product)} className={styles['btn-add']}>Добавить в корзину</button>
        </div>
      </div>
    </div>
  );
}