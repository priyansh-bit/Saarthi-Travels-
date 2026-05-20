import { BrowserRouter as Router, Routes, Route } from 'react-router';
import Home from './pages/Home';
import Admin from './pages/Admin';
import CarDetails from './pages/CarDetails';
import ChatBot from './components/shared/ChatBot';

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="/car/:id" element={<CarDetails />} />
      </Routes>
      <ChatBot />
    </Router>
  );
}
