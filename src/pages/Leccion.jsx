import { useParams, Link } from "react-router-dom";
import LeccionesData from "../Data/LeccionesData"; 
import "./Leccion.css";
import { leccionesCompletadas } from "../Data/UsuarioData";
import { useEffect, useState } from "react";

function Leccion() {
  const { id, num } = useParams();
  const moduloId = parseInt(id);
  const numero = parseInt(num);

    // Estado para forzar el re-render
  const [actualizar, setActualizar] = useState(0);

  // Marca la lección como completada al cargar
  useEffect(() => {
    if (!leccionesCompletadas[moduloId]) {
      leccionesCompletadas[moduloId] = [];
    }
    if (!leccionesCompletadas[moduloId].includes(numero)) {
      leccionesCompletadas[moduloId].push(numero);
    }
  }, [moduloId, numero]);

  // Verifica si  la Leccion existe mediante la condicion !modulo
  const modulo = LeccionesData[moduloId];
  if (!modulo) return <p>Módulo no encontrado.</p>;

  // Obtener la lección (los arrays son base 0, por eso restamos 1)
  const leccion = modulo.lecciones[numero];
  if (!leccion) return <p>Lección no encontrada.</p>;

  //Bueno, esto es para medir por asi decirlo la longitud del objeto LeccionesData 
  const totalLecciones = Object.keys(modulo.lecciones).length;

  // Verifica si todas las lecciones están completadas
  const todasLeccionesCompletadas =
    leccionesCompletadas[moduloId] &&
    leccionesCompletadas[moduloId].length === totalLecciones;

  const leccionAnterior =
    numero > 1 ? `/modulo/${moduloId}/leccion/${numero - 1}` : null;
  const leccionSiguiente =
    numero < totalLecciones ? `/modulo/${moduloId}/leccion/${numero + 1}` : null;
  const progreso = (numero / totalLecciones) * 100;

  //Aqui retorna los elementos de los objetos, como titulo, descripcion y asi.
  return (
    <div className="leccion">
      <h2>
        Módulo {moduloId}: {modulo.tituloModulo || "Sin título de módulo"}
      </h2>
      <h3>
        Lección {numero}: {leccion.titulo}
      </h3>

      <div className="progreso-container">
        <div className="progreso-barra" style={{ width: `${progreso}%` }}></div>
      </div>
      <p className="progreso-texto">
        Progreso: Lección {numero} de {totalLecciones}
      </p>

      {leccion.introduccion && (
        <>
          <h3>Introducción:</h3>
          <p>{leccion.introduccion}</p>
        </>
      )}

      {leccion.imagen && (
        <div className="leccion-imagen">
          <img src={leccion.imagen} alt={`Ilustración de ${leccion.titulo}`} />
        </div>
      )}

      {leccion.desarrollo && (
        <>
          <h3>Desarrollo:</h3>
          <p>{leccion.desarrollo}</p>
        </>
      )}

      {leccion.lista && (
        <>
          <ul className="lista-leccion">
            {leccion.lista.map((elemento, index) => (
              <li key={index}>{elemento}</li>
            ))}
          </ul>
        </>
      )}

      {leccion.ejemplo && (
        <>
          <h3>Ejemplo:</h3>
          <p>{leccion.ejemplo}</p>
        </>
      )}

      <div className="nav-lecciones">
        {leccionAnterior && (
          <Link to={leccionAnterior} className="btn">
            ⬅ Anterior
          </Link>
        )}

        {leccionSiguiente && (
          <Link to={leccionSiguiente} className="btn">
            Siguiente ➡
          </Link>
        )}
      </div>

      <Link to={`/modulo/${moduloId}`} className="btn volver">
        Volver al Módulo
      </Link>

      {!leccionSiguiente && (
    <div className="modulo-cta">
      {todasLeccionesCompletadas ? (
        <Link to={`/modulo/${moduloId}/quiz`} className="btn btn-primary">
          Ir al Quiz del Módulo
        </Link>
      ) : (
        <button className="btn btn-primary" disabled>
          Debes completar todas las lecciones para acceder al quiz
        </button>
      )}
    </div>
  )}
    </div>
  );
}

export default Leccion;
