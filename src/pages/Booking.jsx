import { useEffect, useState } from 'react';
import { Link, useLocation, useParams } from 'react-router-dom';
import { lecturersData } from '../data/mockData';

function BookingForm({ lecturer }) {
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState('');

  function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const fields = new FormData(form);
    const application = {
      lecturerId: lecturer.id,
      name: fields.get('name').trim(),
      email: fields.get('email').trim(),
      subject: fields.get('subject'),
      comment: fields.get('comment').trim(),
      createdAt: new Date().toISOString(),
    };

    if (!application.name) {
      setError('Введите имя.');
      form.elements.namedItem('name').focus();
      return;
    }

    try {
      const id = crypto.getRandomValues(new Uint32Array(4)).join('-');
      localStorage.setItem(`lecto:booking:${id}`, JSON.stringify(application));
    } catch {
      setError('Не удалось сохранить заявку в браузере. Попробуйте ещё раз.');
      return;
    }

    setError('');
    setSaved(true);
  }

  return (
    <>
      <div role="status">
        {saved && <p>Заявка на занятие сохранена в этом браузере.</p>}
      </div>
      {!saved && (
        <form className="booking-form" onSubmit={handleSubmit} aria-describedby="booking-storage-note">
          <p id="booking-storage-note">Заявка сохраняется в этом браузере без отправки лектору.</p>
          <label>
            Имя и фамилия
            <input name="name" autoComplete="name" maxLength={100} required />
          </label>
          <label>
            Электронная почта
            <input name="email" type="email" autoComplete="email" maxLength={254} required />
          </label>
          <label>
            Дисциплина
            <select name="subject" defaultValue="" required>
              <option value="" disabled>Выберите дисциплину</option>
              {lecturer.subjects.map(({ title }) => (
                <option key={title} value={title}>{title}</option>
              ))}
            </select>
          </label>
          <label>
            Комментарий (необязательно)
            <textarea name="comment" rows={4} maxLength={1000} />
          </label>
          {error && <p role="alert">{error}</p>}
          <button type="submit" className="btn-book">Сохранить заявку</button>
        </form>
      )}
    </>
  );
}

export default function Booking() {
  const { id } = useParams();
  const { state } = useLocation();
  const lecturer = lecturersData.find(item => String(item.id) === id);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!lecturer) {
    return (
      <>
        <h1 className="page-title">Лектор не найден</h1>
        <Link to="/lecturers" className="btn-book">← Назад к списку</Link>
      </>
    );
  }

  return (
    <section className="booking-page">
      <Link to={`/lecturers/${lecturer.id}`} state={state} className="btn-book">← К карточке лектора</Link>
      <h1 className="page-title">Запись на занятие</h1>
      <div className="booking-card">
        <h2 className="section-title">{lecturer.name}</h2>
        <BookingForm key={lecturer.id} lecturer={lecturer} />
      </div>
    </section>
  );
}
