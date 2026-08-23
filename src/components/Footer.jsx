import { Link } from 'react-router-dom';
import { FiMail, FiMapPin, FiPhone } from 'react-icons/fi';
import { FaFacebook, FaTwitter, FaInstagram, FaYoutube } from 'react-icons/fa';
import './Footer.css';

export default function Footer() {
    return (
        <footer className="footer" style={{ padding: '20px 0', borderTop: '1px solid var(--border-color)' }}>
            <div className="container" style={{ display: 'flex', justifyContent: 'center' }}>
                <Link to="/" className="footer__logo">
                    <span>🛍️</span> Shop<span className="footer__logo-accent">Vibe</span>
                </Link>
            </div>
        </footer>
    );
}
