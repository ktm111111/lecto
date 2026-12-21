import { Link, useLocation, useParams, useNavigate } from 'react-router-dom';
import { lecturersData } from '../data/mockData';

const LecturerDetail = () => {
  const { id } = useParams(); // Получаем ID из URL
  const navigate = useNavigate(); // Для кнопки "Назад"
  const { state } = useLocation();
  
  // Ищем нужного лектора
  const lecturer = lecturersData.find(l => String(l.id) === id);

  // Если такого нет — показываем заглушку
  if (!lecturer) {
    return (
      <div>
        <h1 className="page-title">Лектор не найден</h1>
        <button className="btn-book" onClick={() => navigate('/lecturers')}>← Назад к списку</button>
      </div>
    );
  }

  return (
    <div className="lecturers-page">
      {/* Кнопка Назад по заданию из лабы */}
      <button 
        className="btn-book" 
        style={{ marginBottom: '30px' }} 
        onClick={() => navigate({ pathname: '/lecturers', search: state?.listSearch })}
      >
        ← Назад к списку
      </button>

      <div className="lecturer-card-horizontal">
        <div className="lecturer-photo-wrapper">
          {lecturer.photo ? (
            <img src={lecturer.photo} alt={lecturer.name} className="lecturer-photo" />
          ) : (
            <div className="photo-placeholder">
              <span>место для фото<br/>преподавателя</span>
            </div>
          )}
          <div className="photo-underline"></div>
        </div>

        <div className="lecturer-info">
          <h2 className="lecturer-name">{lecturer.name}</h2>
          <p className="lecturer-details">
            <strong>Образование:</strong> {lecturer.education}<br/>
            <strong>Стаж:</strong> {lecturer.experience}<br/>
            <strong>Учёная степень:</strong> {lecturer.degree}
          </p>

          <div className="subjects-list">
            <h4>Преподаваемые дисциплины:</h4>
            {lecturer.subjects.map((subj, idx) => (
              <div key={idx} className="subject-item">
                <p className="subject-title">{subj.title}</p>
                <ul className="topics-list">
                  {subj.topics.map((topic, tIdx) => (
                    <li key={tIdx}>{topic}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="custom-block">
            <h4>Тарифы:</h4>
            <ul>
              {lecturer.tariffs.map((tariff, idx) => (
                <li key={idx}>{tariff}</li>
              ))}
            </ul>
            <Link to="booking" state={state} className="btn-book">Записаться на занятие</Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LecturerDetail;
