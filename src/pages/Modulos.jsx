import { Link } from "react-router-dom";
import "./Modulos.css";

function Modulos() {
  
  return (
    <main className="modulos-container">
      <section className="home-modulos" aria-labelledby="modulos-title">
        <h2 id="modulos-title">Estructura del curso (5 módulos)</h2>
        <p>
          Cada módulo aborda una temática esencial para comprender y aplicar los
          principios de seguridad en espacios confinados. Selecciona un módulo
          para explorar sus lecciones.
        </p>

        <div className="modulos-lista" role="list">
          
          <article role="listitem" className="modulo-card">
            <h3>Módulo 1: Introducción a los Espacios Confinados</h3>
            <p>
              Definición, características, ejemplos reales y normativa básica.
              <br />
              <strong>Lecciones:</strong> ¿Qué es un espacio confinado?, Normas
              y reglamentos, Casos reales.
            </p>
            <Link to="/modulo/1" className="btn small">
              Ver módulo
            </Link>
          </article>

          
          <article role="listitem" className="modulo-card">
            <h3>Módulo 2: Identificación de Riesgos y Peligros</h3>
            <p>
              Riesgos atmosféricos, físicos y equipos de detección.
              <br />
              <strong>Lecciones:</strong> Riesgos atmosféricos, Riesgos físicos,
              Herramientas de detección.
            </p>
            <Link to="/modulo/2" className="btn small">
              Ver módulo
            </Link>
          </article>

          
          <article role="listitem" className="modulo-card">
            <h3>Módulo 3: Procedimientos de Trabajo Seguro</h3>
            <p>
              Permisos, roles y controles operativos (ventilación y
              señalización).
              <br />
              <strong>Lecciones:</strong> Permisos, Roles, Ventilación y
              señalización.
            </p>
            <Link to="/modulo/3" className="btn small">
              Ver módulo
            </Link>
          </article>

          
          <article role="listitem" className="modulo-card">
            <h3>Módulo 4: Equipos de Protección y Herramientas</h3>
            <p>
              EPP, detectores y sistemas de rescate.
              <br />
              <strong>Lecciones:</strong> EPP, Detectores de gases, Sistemas de
              rescate.
            </p>
            <Link to="/modulo/4" className="btn small">
              Ver módulo
            </Link>
          </article>

          
          <article role="listitem" className="modulo-card">
            <h3>Módulo 5: Plan de Emergencia y Rescate</h3>
            <p>
              Protocolos de emergencia, rescate básico y coordinación con
              brigadas.
              <br />
              <strong>Lecciones:</strong> Actuación en emergencias, Rescate,
              Coordinación.
            </p>
            <Link to="/modulo/5" className="btn small">
              Ver módulo
            </Link>
          </article>
        </div>
      </section>
    </main>
  );
}

export default Modulos;
