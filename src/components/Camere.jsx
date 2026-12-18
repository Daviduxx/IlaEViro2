import { useState, useEffect } from "react";
import { supabase } from '../utils/supabase.jsx'
import '../styles/Rsvp.scss'
import SuccessModal from "./SuccessModal.jsx";

function Camere() {

    const maxCamere = 8;

    const [formData, setFormData] = useState({
        nome: '',
        numeroPersone: 0,
        lettiAggiuntivi: 0,
        messaggio: '',
        email: '',
        numero_telefono: ''
    })

    const [inviato, setInviato] = useState(false)
    const [showSuccess, setShowSuccess] = useState(false);
    const [errorMessage, setErrorMessage] = useState("")
    const [errorCount, setErrorCountMessage] = useState("")
    const [numeroCamere, setNumeroCamere] = useState(0);

    const handleError = (err) => {

        switch (err.code) {
            case '23501':
                return 'Attenzione! Controlla di averli inserito correttamente i campi obbligatori!'
            case '22P02':
                return 'Attenzione! Inserisci un numero valido!'
            case '23514':
                return 'Attenzione! Attenzione! I dati non sono inseriti correttamente';
            default:
                return 'Attenzione! Si è verificato un problema. Verifica che i campi siano inseriti correttamente'
        }
    }

    useEffect(() => {
        const fetchCountCamere = async () => {
            const { data, error } = await supabase
                .rpc('count_camere1');

            if (error) {
                console.error('Errore:', error);
                setErrorCountMessage('Errore nel caricamento del form!');
            } else {
                setNumeroCamere(data);
                setErrorCountMessage('');
            }
        };
        fetchCountCamere();
    }, []);


    const handleChange = (e) => {
        const { name, value } = e.target;

        if (name === 'numero_telefono') {
            const valorePulito = value.replace(/[^0-9+\s]/g, '');

            setFormData(prev => ({
                ...prev,
                [name]: valorePulito
            }));

            return;
        }

        setFormData({
            ...formData,
            [name]: value
        })
    }

    const handleSubmit = async (e) => {
        e.preventDefault();

        const telefonoValido = /^\+?[0-9\s]{6,20}$/.test(
            formData.numero_telefono.trim()
        );

        if (!telefonoValido) {
            setErrorMessage('Inserisci un numero di telefono valido')
            return;
        }

        const { error } = await supabase
            .from('CAMERE')
            .insert({
                nome: formData.nome,
                numero_persone: formData.numeroPersone,
                letti_aggiuntivi: formData.lettiAggiuntivi,
                messaggio: formData.messaggio,
                numero_telefono: formData.numero_telefono,
                email: formData.email
            })

        if (error) {
            console.error(error)
            setErrorMessage(handleError(error))
            setShowSuccess(false);
        } else {
            setInviato(true)

            setFormData({
                nome: '',
                numeroPersone: 0,
                lettiAggiuntivi: 0,
                messaggio: ''
            })
            setShowSuccess(true);
            setErrorMessage("");
        }
    }

    if (errorCount.length > 0) return (
        <div className={`form-error ${errorCount ? 'visible' : ''}`}>
            {errorCount}
        </div>
    )

    if (numeroCamere >= maxCamere) return (
        <div className="camere-esaurite">
            <h2>Camere esaurite!</h2>

            <p>
                Purtroppo tutte le camere a disposizione sono state prenotate.<br></br>
                Sarà comunque possibile soggiornare nelle
                strutture B&B presenti nelle vicinanze.<br></br>
                Per ricevere maggiori informazioni o supporto
                nella ricerca di una sistemazione, potete
                contattare la nostra Wedding Planner:
            </p>

            <a href="tel:+393770965392">
                <strong>Tel. +39 377 096 5392</strong>
            </a>

            <p><br></br>
                Ci scusiamo per il disagio e vi ringraziamo
                per la comprensione!
            </p>
        </div>
    )

    return (

        <section className="rsvp-section">

            {
                !inviato ? (
                    <form className="rsvp-form" onSubmit={handleSubmit}>

                        <img src="/video-player.png" alt="" />

                        <h2>Hai piacere di passare la notte in location?</h2>

                        <div className="prezzi">
                            <p>Ogni camera ha un prezzo di 65€ (colazione inclusa). <br></br>Ogni letto aggiuntivo ha un prezzo di 15€.</p>
                        </div>

                        {/* Nome */}
                        <div className="form-group">
                            <label htmlFor="nome">Nome per la prenotazione*</label>
                            <input
                                type="text"
                                id="nome"
                                name="nome"
                                value={formData.nome}
                                onChange={handleChange}
                                placeholder="Es. Mario Rossi"
                                required
                                maxLength={100}
                                minLength={2}
                            />
                        </div>

                        {/* Numero persone */}
                        <div className="form-group">
                            <label htmlFor="numeroPersone">
                                In quante persone siete?*
                            </label>
                            <input
                                type="number"
                                id="numeroPersone"
                                name="numeroPersone"
                                value={formData.numeroPersone}
                                onChange={handleChange}
                                min="1"
                                max="10"
                                required
                            />
                        </div>

                        {/* Telefono */}
                        <div className="form-group">
                            <label htmlFor="numero_telefono">Numero di telefono (useremo questo dato per la conferma della prenotazione)*</label>
                            <input
                                type="tel"
                                id="numero_telefono"
                                name="numero_telefono"
                                value={formData.numero_telefono}
                                onChange={handleChange}
                                placeholder="Es. +39 333 123 4567"
                                required
                                maxLength={20}
                                pattern="^\+?[0-9\s]{6,20}$"
                            />
                        </div>

                        {/* EMail */}
                        <div className="form-group">
                            <label htmlFor="email">
                                Inserisci la tua e-mail (useremo questo dato per la conferma della prenotazione)*
                            </label>
                            <input
                                type="email"
                                id="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                placeholder="mario.rossi@email.com"
                                required
                            />
                        </div>

                        {/* Numero letti aggiuntivi */}
                        <div className="form-group">
                            <label htmlFor="numeroBambini">
                                Ogni camera ha un letto matrimoniale per due persone. Indica qui se hai bisogno di uno o più letti aggiuntivi.
                            </label>
                            <input
                                type="number"
                                id="lettiAggiuntivi"
                                name="lettiAggiuntivi"
                                value={formData.lettiAggiuntivi}
                                onChange={handleChange}
                                min="0"
                                max="5"
                            />
                        </div>

                        {/* Messaggio */}
                        <div className="form-group">
                            <label htmlFor="messaggio">
                                Desideri lasciarci un messaggio? Hai richieste o esigenze particolari? Scrivi qui!
                            </label>
                            <textarea
                                id="messaggio"
                                name="messaggio"
                                value={formData.messaggio}
                                onChange={handleChange}
                                placeholder="Scrivi qui eventuali comunicazioni..."
                                rows="4"
                                maxLength={500}
                            />
                        </div>

                        <button className="rsvp-submit" type="submit">
                            Invia conferma
                        </button>
                        <div className={`form-error ${errorMessage ? 'visible' : ''}`}>
                            {errorMessage}
                        </div>
                    </form>

                ) : (
                    <div className="success-message" id="feedback">
                        <h2>Grazie!</h2>
                        <p>
                            La tua risposta è stata registrata
                            correttamente.
                        </p>
                        <span>Verrai contattato dalla nostra Wedding Planner per la conferma della prenotazione</span>
                    </div>
                )
            }

            {showSuccess && (
                <SuccessModal
                    onClose={() => setShowSuccess(false)}
                />
            )}
        </section>
    )
}

export default Camere;