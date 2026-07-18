import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import styles from '../styles/Header.module.css';

export default function Header() {
  const { cart } = useCart();
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <header className={styles['main-header']}>
      <div className="container header-wrap-global"> 
        <Link to="/" className={styles.logo}>CALIFORNIA</Link>
        <nav>
          <Link to="/">Главная</Link>
          <Link to="/catalog">Каталог</Link>
          <Link to="/cart" className={styles['cart-link']}>Корзина ({cartCount})</Link>
        </nav>
      </div>
    </header>
  );
}