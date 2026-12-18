import { BrowserRouter, Routes, Route } from 'react-router-dom';
import ValhallaLanding from './pages/ValhallaLanding';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<ValhallaLanding />} />
        {/* Ejemplo de otras rutas que ya tengas */}
        {/* <Route path="/demo" element={<Home />} /> */}
      </Routes>
    </BrowserRouter>
  );
}
