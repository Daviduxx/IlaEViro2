import { useState } from 'react';
import { supabase } from '../supabaseClient';
import './ForgotPassword.scss';

export default function ForgotPassword() {

    const [email, setEmail] = useState('');
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');

    const handleReset = async (e) => {
        e.preventDefault();

        setLoading(true);
        setMessage('');
        setError('');

        const { error } = await supabase.auth.resetPasswordForEmail(
            email,
            {
                redirectTo: `${window.location.origin}/reset-password`
            }
        );

        if (error) {
            setError('Si è verificato un errore durante l’invio dell’email.');
        } else {
            setMessage(
                'Se l’indirizzo è associato a un account, riceverai un’email con le istruzioni per recuperare la password.'
            );
        }

        setLoading(false);
    };

    return (
        <div className="forgot-password">

            <h2>Password dimenticata?</h2>

            <p>
                Inserisci il tuo indirizzo email.
                Ti invieremo un link per reimpostare la password.
            </p>

            <form onSubmit={handleReset}>

                <input
                    type="email"
                    placeholder="Indirizzo email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />

                <button type="submit" disabled={loading}>
                    {loading ? 'Invio in corso...' : 'Invia link di recupero'}
                </button>

            </form>

            {message && <p className="success">{message}</p>}
            {error && <p className="error">{error}</p>}

        </div>
    );
}