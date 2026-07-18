import React from 'react';
import { Link } from 'react-router-dom';
import styles from '../styles/Home.module.css';

export default function Home() {
  return (
    <div className={styles['home-page']}>
      <section className={styles.hero}>
        <div className={styles['hero-content']}>
          <h1>California Beauty</h1>
          <p>Естественная красота, вдохновленная солнцем и океаном</p>
          <Link to="/catalog" className={styles['btn-primary']}>В каталог</Link>
        </div>
      </section>

      <section className="container">
        <div className={styles.philosophy}>
          <h2>Наша философия</h2>
          <p>Мы создаем чистую косметику для тех, кто ценит свободу, легкость и природное сияние. Все продукты бренда California производятся из экологичных ингредиентов и не тестируются на животных.</p>
        </div>
      </section>

      <section className={styles.testimonials}>
        <div className="container">
          <h2>Отзывы наших клиентов</h2>
          <div className={styles['testimonials-grid']}>
            <div className={styles['review-card']}>
              <p>"Сыворотка Sun-Kissed — это любовь с первого применения! Кожа буквально светится изнутри."</p>
              <h4>– Анна К.</h4>
            </div>
            <div className={styles['review-card']}>
              <p>"Очень минималистичный дизайн и потрясающее качество. Палетка румян превзошла все ожидания."</p>
              <h4>– Мария Т.</h4>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}