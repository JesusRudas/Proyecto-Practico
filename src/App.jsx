import { Routes, Route, BrowserRouter } from "react-router-dom";
import Navbar from "./Components/Navbar";
import Footer from "./Components/Footer";
import Home from "./pages/Home";
import Modulos from "./pages/Modulos";
import ModuloDetalles from "./pages/ModuloDetalles";
import Leccion from "./pages/Leccion";
import QuizModulo from "./pages/QuizModulo";
import FinalExam from "./pages/FinalExam";
import "./App.css";

function App() {
  return (
    <>
      {/* Renderiza los  componentes y paginas mediante rutas de navegación */}
      <Navbar />
      <div className="content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/modulos" element={<Modulos />} />
          <Route path="/modulo/:id" element={<ModuloDetalles />} />
          <Route path="/modulo/:id/leccion/:num" element={<Leccion />} />
          <Route path="/modulo/:id/quiz" element={<QuizModulo />} />
          <Route path="/examen-final" element={<FinalExam />} />
        </Routes>
      </div>
      <Footer/>
    </>
  );
}

export default App;
