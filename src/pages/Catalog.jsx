import React, { useState } from 'react';
import { products } from '../data/products';
import { Link } from 'react-router-dom';
import styles from '../styles/Catalog.module.css';

export default function Catalog() {
  const [filter, setFilter] = useState('all');

  const filteredProducts = filter === 'all' 
    ? products 
    : products.filter(p => p.category === filter);

  return (
    <div className="container">
      <div className={styles['catalog-page']}>
        <h2>Каталог продукции</h2>
        
        <div className={styles.filters}>
          <button className={filter === 'all' ? styles.active : ''} onClick={() => setFilter('all')}>Все</button>
          <button className={filter === 'skincare' ? styles.active : ''} onClick={() => setFilter('skincare')}>Уход за кожей</button>
          <button className={filter === 'makeup' ? styles.active : ''} onClick={() => setFilter('makeup')}>Макияж</button>
        </div>

        <div className={styles['product-grid']}>
          {filteredProducts.map(product => (
            <div key={product.id} className={styles['product-card']}>
              <img src={product.image} alt={product.name} />
              <h3>{product.name}</h3>
              <p>{product.price} </p>
              <Link to={`/product/${product.id}`} className={styles['btn-view']}>Подробнее</Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}