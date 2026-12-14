import './Bottom.css';

import useScrollDirection from '../../../../hooks/useScrollDirection';

function Bottom(){
    const { scrollY } = useScrollDirection();
    const ocultarPrecioRegular = scrollY > 0;

    return(
        <div className={`header-bottom-container ${ ocultarPrecioRegular ? "scroll-oculta" : "" }`}>
            <section className='header-bottom'>
                <p className='d-flex-center-center text-center visible-on-desktop-no-mobile'><a href='/productos/dormitorios/?tamaño=king' title='Hasta -30% de descuento en todo dormitorios king 🛌' className='color-white'>Hasta -30% de descuento en todo dormitorios king 🛌</a></p>

                <ul className='d-flex-center-center gap-10'>
                    <li>
                        <a href="/nosotros/" title='Acerca de nosotros | Kamas'>
                            <h2>Acerca de nosotros</h2>
                        </a>
                    </li>
                    <li>
                        <p className="color-white">|</p>
                    </li>
                    <li>
                        <a href="/contacto/" title='Contacto | Kamas'>
                            <h2>Contáctanos</h2>
                        </a>
                    </li>
                    <li>
                        <p className="color-white">|</p>
                    </li>
                    <li>
                        <a href="/proyectos-y-alianzas/" title='Proyectos y alianzas | Kamas'>
                            <h2>Proyectos y alianzas</h2>
                        </a>
                    </li>
                </ul>
            </section>
        </div>
    )
}

export default Bottom;
