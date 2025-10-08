import { Link } from "react-router-dom";
import "./Home.css";
import espacios_confinados from "../assets/espacios_confinados.png"



export default function Home() {
  return (
    <main className="home" role="main">
      <header className="home-header">
        <div className="home-titles">
          <h1>Curso técnico: Seguridad en Espacios Confinados</h1>
          <p className="home-subtitle">
            Capacitación práctica y normativa para identificar riesgos, aplicar controles y ejecutar rescates seguros en espacios confinados.
          </p>
        </div>
      </header>

      <section className="home-intro" aria-labelledby="intro-title">
        <h2 id="intro-title">¿De qué trata este curso?</h2>
        <p>
          Este curso ofrece una formación compacta y técnica sobre trabajo seguro en espacios
          confinados. A través de cinco módulos diseñados para ser claros y aplicables,
          aprenderás a identificar peligros, planificar entradas seguras, usar el equipo adecuado
          y actuar ante emergencias. El contenido combina normativa, buenas prácticas y casos reales.
        </p>

        <div className="home-grid">
          <div className="home-box">
            <h3>Duración estimada</h3>
            <p>Curso corto: ~5 a 8 horas (puedes avanzar a tu ritmo; cada módulo tiene lecciones cortas).</p>
          </div>

          <div className="home-box">
            <h3>Público objetivo</h3>
            <p>Trabajadores de campo, supervisores, brigadistas y personal de seguridad industrial que requieran conocimiento práctico sobre espacios confinados.</p>
          </div>

          <div className="home-box">
            <h3>Requisitos previos</h3>
            <p>No se requieren conocimientos avanzados. Recomendado tener formación básica en seguridad industrial.</p>
          </div>

          <div className="home-box">
            <h3>Criterios de aprobación</h3>
            <ul>
              <li>Completar las 5 lecciones (un conjunto de lecciones por módulo).</li>
              <li>Obtener al menos 70% en la evaluación final del curso.</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="home-objectives" aria-labelledby="obj-title">
        <h2 id="obj-title">Objetivos de aprendizaje</h2>
        <ul>
          <li>Identificar y clasificar espacios confinados y sus riesgos asociados.</li>
          <li>Aplicar procedimientos de trabajo seguro y permisos de entrada.</li>
          <li>Seleccionar y usar correctamente equipos de protección y detección.</li>
          <li>Diseñar y seguir planes básicos de emergencia y rescate.</li>
        </ul>
      </section>

      <div className="home-img-container">
        <img src={espacios_confinados} alt="Espacios confinados" className="home-img" />
      </div>

      <section className="home-cta">
        <Link to="/modulos" className="btn primary">Comenzar el curso</Link>
        <Link to="/examen-final" className="btn outline">Ir al examen final (cuando completes los módulos)</Link>
      </section>
      
    </main>
  );
}
