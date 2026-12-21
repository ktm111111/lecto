import React from 'react';
import { Link } from 'react-router-dom';

const NotFound = () => {
  return (
    <div style={{ textAlign: 'center', padding: '80px 20px' }}>
      <h1 style={{ fontSize: '5rem', margin: 0, color: '#9ca3af' }}>404</h1>
      <h2 className="page-title">Страница не найдена</h2>
      <p className="about-text" style={{ marginBottom: '30px' }}>
        Возможно, она была удалена или вы ввели неверный адрес.
      </p>
      <Link to="/" className="btn-link">Вернуться на главную</Link>
    </div>
  );
};

export default NotFound;