import { Link, useParams } from "react-router-dom";
import "./ModuloDetalles.css";
import LeccionesData from "../Data/LeccionesData.js";


function ModuloDetalles() {
  const { id } = useParams();
  const moduloId = parseInt(id);


  const modulo = LeccionesData[moduloId];
  if (!modulo) return <p>Módulo no encontrado.</p>;

 
  const lecciones = Object.entries(modulo.lecciones).map(([key, value]) => ({
    id: parseInt(key),
    titulo: value.titulo,
  }));

  return (
    <div className="modulo-detalles">
      <h2>
        Detalles del Módulo {moduloId}: {modulo.tituloModulo}
      </h2>

      <section className="modulo-section">
        <h3>Descripción</h3>
        <p>
          {modulo.descripcion ||
            "Este módulo proporciona la base teórica y práctica necesaria para entender los conceptos fundamentales antes de intervenir en espacios confinados."}
        </p>
      </section>

      <section className="modulo-section">
        <h3>Dirigido a</h3>
        <ul className="modulo-list">
          <li>Trabajadores</li>
          <li>Supervisores</li>
          <li>Contratistas</li>
          <li>Técnicos en seguridad industrial</li>
        </ul>
      </section>

      {/* Problemitas jajaja */}
      {/* {modulo.video && (
        <div className="envolver-video">
          <iframe
            width="560"
            height="315"
            src={modulo.video}
            title={`Video del Módulo ${moduloId}`}
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
        </div>
      )} */}

      {/* Mapea el objeto LeccionesData para renderizar el titulo de cada leccion */}
      <section className="modulo-section">
        <h3>Lecciones</h3>
        <ul className="modulo-lecciones">
          {lecciones.map((leccion) => (
            <li key={leccion.id}>
              <Link
                to={`/modulo/${moduloId}/leccion/${leccion.id}`}
                className="leccion-link"
              >
                {leccion.titulo}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <div className="modulo-cta">
        <Link to={`/modulo/${moduloId}/quiz`} className="btn btn-primary">
          Ir al Quiz del Módulo
        </Link>
      </div>
    </div>
  );
}

export default ModuloDetalles;
