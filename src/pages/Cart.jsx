import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import styles from '../styles/Cart.module.css';

export default function Cart() {
  const { cart, removeFromCart, clearCart } = useCart();
  const [formData, setFormData] = useState({ name: '', phone: '', address: '' });
  const [isOrdered, setIsOrdered] = useState(false);

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (cart.length === 0) return alert('Ваша корзина пуста');
    setIsOrdered(true);
    clearCart();
  };

  if (isOrdered) {
    return (
      <div className="container">
        <div className={styles['status-page']}>
          <h2>Спасибо за ваш заказ!</h2>
          <p>Наш менеджер свяжется с вами в ближайшее время.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <div className={styles['cart-page']}>
        <h2>Ваша корзина</h2>
        {cart.length === 0 ? (
          <p>Корзина пуста</p>
        ) : (
          <div className={styles['cart-content']}>
            <div className={styles['cart-items']}>
              {cart.map(item => (
                <div key={item.id} className={styles['cart-item']}>
                  <img src={item.image} alt={item.name} />
                  <div>
                    <h4>{item.name}</h4>
                    <p>{item.quantity} шт. x {item.price} ₽</p>
                  </div>
                  <button onClick={() => removeFromCart(item.id)}>Удалить</button>
                </div>
              ))}
              <h3 className={styles.total}>Итого: {total} ₽</h3>
            </div>
            
            <form onSubmit={handleSubmit} className={styles['checkout-form']}>
              <h3>Оформление заказа</h3>
              <input 
                type="text" 
                placeholder="Имя" 
                required 
                value={formData.name} 
                onChange={e => setFormData({...formData, name: e.target.value})} 
              />
              <input 
                type="tel" 
                placeholder="Телефон" 
                required 
                value={formData.phone} 
                onChange={e => setFormData({...formData, phone: e.target.value})} 
              />
              <input 
                type="text" 
                placeholder="Адрес доставки" 
                required 
                value={formData.address} 
                onChange={e => setFormData({...formData, address: e.target.value})} 
              />
              <button type="submit" className={styles['btn-submit']}>Подтвердить заказ</button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}