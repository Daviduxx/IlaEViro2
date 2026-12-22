import { useState } from 'react';
import { supabase } from '../supabaseClient';
import './ResetPassword.scss';

export default function ResetPassword() {

    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleUpdatePassword = async (e) => {
        e.preventDefault();

        setError('');
        setMessage('');

        if (password.length < 8) {
            setError('La password deve contenere almeno 8 caratteri.');
            return;
        }

        if (password !== confirmPassword) {
            setError('Le password non coincidono.');
            return;
        }

        setLoading(true);

        const { error } = await supabase.auth.updateUser({
            password: password
        });

        if (error) {
            setError('Impossibile aggiornare la password. Richiedi un nuovo link di recupero.');
        } else {
            setMessage('Password aggiornata correttamente! Ora puoi effettuare il login.');

            setPassword('');
            setConfirmPassword('');
        }

        setLoading(false);
    };

    return (
        <div className="reset-password">

            <h2>Reimposta la password</h2>

            <form onSubmit={handleUpdatePassword}>

                <input
                    type="password"
                    placeholder="Nuova password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                />

                <input
                    type="password"
                    placeholder="Conferma nuova password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    required
                />

                <button type="submit" disabled={loading}>
                    {loading ? 'Aggiornamento...' : 'Cambia password'}
                </button>

            </form>

            {message && <p className="success">{message}</p>}
            {error && <p className="error">{error}</p>}

        </div>
    );
}