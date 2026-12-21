import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Partners from './pages/Partners';
import Lecturers from './pages/Lecturers';
import LecturerDetail from './pages/LecturerDetail';
import Booking from './pages/Booking';
import NotFound from './pages/NotFound';
import './App.css';

function App() {
  return (
    <div className="app">
      {/* Navbar больше не принимает setCurrentPage */}
      <Navbar />
      <main className="page-container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/partners" element={<Partners />} />
          <Route path="/lecturers" element={<Lecturers />} />
          <Route path="/lecturers/:id" element={<LecturerDetail />} />
          <Route path="/lecturers/:id/booking" element={<Booking />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;
