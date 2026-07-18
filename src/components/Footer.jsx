import React from 'react';
import styles from '../styles/Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles['main-footer']}>
      <div className="container footer-wrap-global">
        <div>
          <h3>CALIFORNIA BEAUTY</h3>
          <p>Создано с любовью к природе.</p>
        </div>
        <div>
          <h4>Контакты</h4>
          <p>Email: hello@californiabeauty.com</p>
          <p>Тел: 8 (800) 555-35-35</p>
        </div>
        <div>
          <h4>Мы в соцсетях</h4>
          <p>@california_beauty</p>
        </div>
      </div>
    </footer>
  );
}