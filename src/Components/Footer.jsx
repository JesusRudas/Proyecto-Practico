import React from "react";
import "./Footer.css";

export default function Footer() {
    return (
        <footer className="footer">
            <div className="footer-contenido">
                <p>
                    &copy; {new Date().getFullYear()} Curso: <strong>Seguridad en Espacios Confinados </strong>  
                </p>
                <p>
                    Desarrollado como proyecto final de Salud y Seguridad en el Trabajo.
                </p>
                <p className="footer-links">
                    <a href="#">Políticas de privacidad</a> | <a href="#">Términos de uso</a>
                </p>
            </div>
        </footer>
        
    )
};

