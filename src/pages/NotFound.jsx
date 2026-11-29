import { Link } from "react-router-dom";
import "../styles/NotFound.scss";

function NotFound() {
    return (
        <main className="error-page">
            <div className="error-content">
                <p className="error-subtitle">
                    ATTENZIONE
                </p>

                <h1>404</h1>

                <h2>Scena non trovata</h2>

                <p>
                    Sembra che questa scena sia stata
                    tagliata dal montaggio.
                </p>

                <Link to="/" className="error-button">
                    Torna alla home
                </Link>
            </div>
        </main>
    );
}

export default NotFound;
