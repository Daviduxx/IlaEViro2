import '../styles/CambioPassword.scss'
import { useState } from "react";
import { supabase } from "../utils/supabase";
import { Link } from 'react-router-dom';

function CambioPassword() {

    const [password, setPassword] = useState("");
    const [confermaPassword, setConfermaPassword] = useState("");

    const [mostraPassword, setMostraPassword] = useState(false);
    const [errore, setErrore] = useState("");
    const [successo, setSuccesso] = useState("");
    const [loading, setLoading] = useState(false);

    const cambiaPassword = async (e) => {
        e.preventDefault();

        setErrore("");
        setSuccesso("");

        if (password.length < 8) {
            setErrore("La password deve contenere almeno 8 caratteri.");
            return;
        }

        if (password !== confermaPassword) {
            setErrore("Le password non coincidono.");
            return;
        }

        setLoading(true);

        const { error } = await supabase.auth.updateUser({
            password: password
        });

        if (error) {
            setErrore(error.message);
        } else {
            setSuccesso("Password aggiornata correttamente!");
            setPassword("");
            setConfermaPassword("");
        }

        setLoading(false);
    };

    return (
        <section className="cambio-password">

            <h3>Cambia la Password</h3>

            <form onSubmit={cambiaPassword}>

                <label htmlFor="nuova-password">
                    Nuova password
                </label>

                <input
                    id="nuova-password"
                    type={mostraPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                />

                <label htmlFor="conferma-password">
                    Conferma nuova password
                </label>

                <input
                    id="conferma-password"
                    type={mostraPassword ? "text" : "password"}
                    value={confermaPassword}
                    onChange={(e) => setConfermaPassword(e.target.value)}
                    required
                />

                <label>
                    <input
                        type="checkbox"
                        checked={mostraPassword}
                        onChange={(e) => setMostraPassword(e.target.checked)}
                    />
                    Mostra password
                </label>

                {errore && <p className="error">{errore}</p>}

                {successo && <p className="success">{successo}</p>}

                {
                    successo.length > 0 && successo != null ? (
                        <Link to="/admin">
                            <button>
                                Torna alla Admin Page
                            </button>
                        </Link>
                    ) : (
                        <button type="submit" disabled={loading}>
                            {loading ? "Aggiornamento..." : "Aggiorna password"}
                        </button>
                    )
                }

            </form>

            <div className="password-policy">

                <p className="policy-title">
                    La password deve contenere:
                </p>

                <ul>
                    <li>Almeno 8 caratteri</li>
                    <li>Almeno una lettera maiuscola (A-Z)</li>
                    <li>Almeno una lettera minuscola (a-z)</li>
                    <li>Almeno un numero (0-9)</li>
                    <li>Almeno un carattere speciale (!, @, #, $, ecc.)</li>
                </ul>

            </div>

        </section>
    );
}

export default CambioPassword;
