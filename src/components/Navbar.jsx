import { useState } from 'react';
import { useAuth } from '../context/Authcontext.jsx';
import { Link, useLocation } from 'react-router-dom';
import '../styles/Navbar.scss';

function Navbar() {

    const { session, logout } = useAuth();
    const [menuOpen, setMenuOpen] = useState(false);

    const closeMenu = () => setMenuOpen(false);

    const location = useLocation()

    return (
        <nav className="navbar">

            <Link to="/" className="navbar-logo" onClick={closeMenu}>
                <img src="/logo.png" alt="Logo IlaViro" className="logo" />
            </Link>

            {
                session && (
                    <button
                        className={`hamburger ${menuOpen ? 'active' : ''}`}
                        onClick={() => setMenuOpen(!menuOpen)}
                        aria-label={menuOpen ? "Chiudi menu" : "Apri menu"}
                        aria-expanded={menuOpen}
                    >
                        <span></span>
                        <span></span>
                        <span></span>
                    </button>
                )
            }

            <div className={`buttonContainer ${menuOpen ? 'open' : ''}`}>

                {session && (
                    <>
                        {location.pathname !== '/' && (
                            <p className="admin-email">
                                {session?.user?.email}
                            </p>
                        )}

                        {location.pathname !== '/admin' && (
                            <Link to="/admin" onClick={closeMenu}>
                                <button className="nav-button">
                                    Admin
                                </button>
                            </Link>
                        )}

                        {location.pathname === '/admin' && (
                            <Link to="/cambiapassword">
                                <button
                                    className="nav-button"
                                    onClick={() => {
                                        closeMenu();
                                    }}
                                >
                                    Cambia Password
                                </button>
                            </Link>
                        )}

                        <button
                            className="nav-button"
                            onClick={() => {
                                closeMenu();
                                logout();
                            }}
                        >
                            Logout
                        </button>
                    </>
                )}

            </div>

        </nav>
    );
}

export default Navbar;
