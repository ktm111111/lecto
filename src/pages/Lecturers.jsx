import { Link, useLocation, useSearchParams } from 'react-router-dom';
import { lecturersData } from '../data/mockData';

const Lecturers = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { search: listSearch } = useLocation();
  const query = searchParams.get('q') ?? '';
  const sortBy = searchParams.get('sort') === 'name' ? 'name' : '';
  const search = query.trim().toLocaleLowerCase('ru').replaceAll('ё', 'е');
  const lecturers = lecturersData.filter(lecturer => {
    const searchableText = [lecturer.name, ...lecturer.subjects.map(({ title }) => title)]
      .join(' ')
      .toLocaleLowerCase('ru')
      .replaceAll('ё', 'е');
    return searchableText.includes(search);
  });

  if (sortBy === 'name') {
    lecturers.sort((first, second) => first.name.localeCompare(second.name, 'ru'));
  }

  function updateFilter(name, value) {
    const nextParams = new URLSearchParams(searchParams);
    if (value) {
      nextParams.set(name, value);
    } else {
      nextParams.delete(name);
    }
    setSearchParams(nextParams, { replace: true });
  }

  return (
    <div className="lecturers-page">
      <h1 className="page-title">Лекторы</h1>
      <div className="lecturers-filters">
        <label>
          Поиск по имени или дисциплине
          <input type="search" value={query} onChange={event => updateFilter('q', event.target.value)} />
        </label>
        <label>
          Сортировка
          <select value={sortBy} onChange={event => updateFilter('sort', event.target.value)}>
            <option value="">По умолчанию</option>
            <option value="name">По фамилии (А–Я)</option>
          </select>
        </label>
      </div>
      {lecturers.length === 0 && <p role="status">Лекторы не найдены.</p>}
      <div className="lecturers-list">
        {lecturers.map(lecturer => {
          
          // Пункт 3 из лабы: Подсчет рендеров
          console.log("Рендер карточки: " + lecturer.name);

          return (
            <Link 
              key={lecturer.id} 
              to={`/lecturers/${lecturer.id}`} 
              state={{ listSearch }}
              className="lecturer-card-horizontal"
              style={{ textDecoration: 'none', color: 'inherit' }} 
            >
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
                  <strong>Стаж:</strong> {lecturer.experience}
                </p>
                <span className="btn-book" style={{ marginTop: 'auto' }}>Подробнее →</span>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
};

export default Lecturers;
