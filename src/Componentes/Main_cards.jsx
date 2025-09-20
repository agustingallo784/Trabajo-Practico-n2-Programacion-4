import './Main_cards.css'
import foto from '../assets/developer.png'

const imagenes = {
    Agustin: foto,
    Nicolas: foto,
    Victor: foto,
    Carlos: foto,
};

  export default function Main_cards ({nombre, puesto, email}) {
    return (

        <div className='card'>
            <img src={imagenes[nombre]} alt={"foto de ${nombre}"} className='card-img' />
        <h2>{nombre}</h2>
        <p>{puesto}</p>
        <a href={'Email: ${email}'}>{email}</a>
        </div>
        
    );
}