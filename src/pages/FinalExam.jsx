import { Link } from "react-router-dom";
import FinalExamData from "../Data/FinalExamData";
import "./FinalExam.css";
import { useState } from "react";
import { puntajefinal, respuestasfinal } from "../Data/UsuarioData";
import Modal from "react-modal";

function FinalExam() {
  const preguntas = FinalExamData;

  // estado para abrir el modal
  const [finalizado, setFinalizado] = useState(false);
  const [resultado, setResultado] = useState(false);

  // Estado apra manejar las respuestas del usuario
  const [respuestas, setRespuestas] = useState(
    Array(preguntas.length).fill(null)
  );

  // Manejo del cambio de opcion
  const handleOpcionChange = (preguntaIndex, opcionIndex) => {
    const nuevasRespuestas = [...respuestas];
    nuevasRespuestas[preguntaIndex] = opcionIndex;
    setRespuestas(nuevasRespuestas);
  };

  // Guardar las respuestas en UsuarioData
    const handleTerminarFinal = () => {
    respuestasfinal.lista = respuestas;
    puntajefinal.valor = puntaje; // Guarda el puntaje acumulado
    setFinalizado(true);
    setResultado(true);
  };

  const puntaje = finalizado
    ? respuestas.reduce(
        (acc, resp, idx) =>
          resp === FinalExamData[idx]?.correcta ? acc + 0.2 : acc,
        0
      )
    : 0;

  const aprobado = puntaje >= 3
  ? "¡Aprobó el curso 🎉!"
  : "No aprobó el curso, ¡Mejor suerte la próxima! 🍀";

  return (
    <div className="final-exam-container">
      <h2 className="exam-title">Evaluación Final del Curso</h2>
      <p className="exam-subtitle">
        Responde todas las preguntas antes de finalizar.  
        Evalúa tu comprensión de los cinco módulos del curso.
      </p>

      {/* Esta parte mapea el objeto que almacena las preguntas y va mostrando tanto la pregunta
      como las opciones disponibles en dicho objeto mediante el indice de cada uno :) */}
      <div className="exam-questions">
        {FinalExamData.map((pregunta, index) => (
          <div key={index} className="exam-question-card">
            <h3 className="exam-question">
              {index + 1}. {pregunta.pregunta}
            </h3>
            <ul className="exam-options">
              {pregunta.opciones.map((opcion, i) => (
                <li key={i} className="exam-option">
                  <label>
                    <input type="radio" 
                    name={`pregunta-${index}`} 
                    value={i} 
                    checked={respuestas[index]===i}
                    onChange={() => handleOpcionChange(index, i)}
                    disabled={finalizado}
                    />
                    {opcion}
                  </label>
                </li>
              ))}
            </ul>
            {finalizado && (
              <div className="respuesta-correcta">
                <div>
                  <strong className="respuesta">Tu respuesta:</strong>{" "}
                  {respuestas[index] !== null 
                    ? (pregunta.opciones[respuestas[index]])
                    : (<em>No respondida</em>
                    )}
                </div>
                <div>
                  <strong className="respuesta">Respuesta correcta:</strong> {pregunta.opciones[pregunta.correcta]}
                </div>
                {respuestas[index] === pregunta.correcta ? (
                  <span style={{ color: "green" }}>✔ Correcto</span>
                ) : (
                  <span style={{ color: "red" }}>✘ Incorrecto</span>
                )}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Mostrar puntaje si finalizado */}
      {resultado && (
        <div style={{ margin: "2rem 0", fontWeight: "bold", fontSize: "1.2rem", textAlign: "center" }}>
         <span style={{color:"black"}}>Puntaje total: </span>{puntajefinal.valor}
         <div style={{marginTop:"1rem"}}>
          {aprobado}
         </div>
        </div>
      )}

      <div className="exam-actions">
        <button className="btn btn-finish" onClick={handleTerminarFinal} disabled={finalizado}>Finalizar Examen</button>
        <Link to="/" className="btn btn-secondary">Volver al Inicio</Link>
      </div>
    </div>
  );
}

export default FinalExam;

