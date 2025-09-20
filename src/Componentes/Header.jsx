import "../fuentes/DigitalCardsDemo.otf";
import "./Header.css";
import logoUTN from '../assets/logoUTN.ico'

const Header = () => {
    return (
        <header className="header">
            <div className="header-content">
                <img src={logoUTN} alt="Logo UTN-FRT" className="logo"/>
                <h1>Estudiantes de programación - UTN</h1>
                </div>
        </header>
    
    )
}

export default Header 