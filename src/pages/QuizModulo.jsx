import { useParams, Link } from "react-router-dom";
import QuizData from "../Data/QuizData";
import { respuestasUsuario } from "../Data/UsuarioData";
import { useState } from "react";
import { leccionesCompletadas } from "../Data/UsuarioData";
import "./QuizModulo.css";
import Modal from "react-modal";

function QuizModulo() {
  const { id } = useParams();
  const moduloId = parseInt(id);

  const preguntas = QuizData[moduloId] || [];

  // Estado para manejar las respuestas del usuario
  const [respuestas, setRespuestas] = useState(
    Array(preguntas.length).fill(null)
  );

  const [modalabierto, setModalAbierto] = useState(false);

  // Manejo del cambio de opcion
  const handleOpcionChange = (preguntaIndex, opcionIndex) => {
    const nuevasRespuestas = [...respuestas];
    nuevasRespuestas[preguntaIndex] = opcionIndex;
    setRespuestas(nuevasRespuestas);
  };

  // Guardar las respuestas en UsuarioData
  const handleTerminarQuiz = () => {
    respuestasUsuario[moduloId] = respuestas;
    setModalAbierto(true);
  };

  //funcion para cerrar el modal
  const cerrarModal = () => {
    setModalAbierto(false);
  };

  // limpiar las respuestas
  const limpiarRespuestas = () => {
    setRespuestas(Array(preguntas.length).fill(null));
    respuestasUsuario[moduloId] = [];
  };

  const todasLeccionesCompletadas =
  leccionesCompletadas[moduloId] &&
  leccionesCompletadas[moduloId].length === preguntas.length;

  //Calcula el puntaje total del quiz (0.5 por cada respuesta correcta)
  const puntaje = modalabierto
    ? respuestas.reduce(
        (acc, resp, idx) =>
          resp === preguntas[idx]?.correcta ? acc + 0.5 : acc,
        0
      )
    : 0;

  return (
    <div className="quiz-modulo">
      <h2>Quiz del Módulo {moduloId}</h2>

      {/* Mapea pregutas para irlas renderizando mediante su indice */}
      <div className="preguntas-todas">
        {preguntas.map((p, i) => (
          <div key={i} className="pregunta-card">
            <h3>
              {i + 1}. {p.pregunta}
            </h3>
            <ul className="opciones-list">
              {p.opciones.map((opcion, j) => (
                <li key={j} className="exam-options">
                  <label>
                    <input
                      type="radio"
                      name={`pregunta-${i}`}
                      value={j}
                      checked={respuestas[i] === j}
                      onChange={() => handleOpcionChange(i, j)}
                      disabled={modalabierto}
                    />
                    {opcion}
                  </label>
                </li>
              ))}
            </ul>
            
            {/* Mostrar la respuesta correcta y la del usuario si terminó el quiz */}
            {modalabierto && (
              <div className="respuesta-correcta">
                <div>
                  <strong>Tu respuesta:</strong>{" "}
                  {respuestas[i] !== null ? (
                    p.opciones[respuestas[i]]
                  ) : (
                    <em>No respondida</em>
                  )}
                </div>
                <div>
                  <strong>Respuesta Correcta:</strong> {p.opciones[p.correcta]}
                </div>
                {respuestas[i] === p.correcta ? (
                  <span style={{ color: "green" }}>✔ Correcto</span>
                ) : (
                  <span style={{ color: "red" }}>✘ Incorrecto</span>
                )}
              </div>
            )}
          </div>
        ))}
      </div>

      {modalabierto && (
        <div
          style={{
            margin: "2rem 0",
            fontWeight: "bold",
            fontSize: "1.2rem",
            textAlign: "center",
          }}
        >
          <span style={{color:"black"}}>Puntaje total:</span> {puntaje} 
        </div>
      )}

      <div className="quiz-cta">
        <button
          className="btn btn-primary terminar-quiz"
          onClick={handleTerminarQuiz}
          disabled={!todasLeccionesCompletadas}
        >
          Terminar Quiz
        </button>
        <Link to={`/modulo/${moduloId}`} className="btn btn-outline volver">
          Volver al Módulo
        </Link>
      </div>
    </div>
  );
}

export default QuizModulo;
