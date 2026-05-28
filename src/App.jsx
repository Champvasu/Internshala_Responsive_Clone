import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar/Navbar.jsx';
import SearchPage from './pages/SearchPage.jsx';

export default function App() {
  return (
    <div className="min-h-screen bg-[#f5f7fa] flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<SearchPage />} />
          <Route path="/internships" element={<SearchPage />} />
          <Route path="/internships/*" element={<SearchPage />} />
        </Routes>
      </main>
    </div>
  );
}
