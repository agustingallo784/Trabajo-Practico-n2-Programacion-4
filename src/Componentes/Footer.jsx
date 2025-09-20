import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <p>© 2025 UTN-FRT | Trabajo práctico n°2</p>
       <div className="social-icons">
    <a href="email: agustin@gmail.com"><i className="fas fa-envelope"></i></a>
    <a href="https://github.com/agustingallo784" target="_blank"><i className="fab fa-github"></i></a>
    <a href="https://wa.me/5493811234567?text=Hola!%20Quiero%20más%20info%20sobre%20el%20proyecto"
  className="whatsapp-float"
  target="_blank"
  rel="noopener noreferrer"
>
  <i className="fab fa-whatsapp"></i>
</a>
  </div>

    </footer>
  );
};

export default Footer;