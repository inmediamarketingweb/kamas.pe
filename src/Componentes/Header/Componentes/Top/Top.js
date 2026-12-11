import './Top.css';

function Top(){
    return(
        <div className='header-top-container'>
            <section className='header-top d-flex-center-between'>
                <ul className='header-top-left d-flex-center-left gap-10'>
                    <li className='header-atention'>
                        <p>Atención de lunes a sábados de 08:00 am a 08:00 pm</p>
                        <p>Atención de L-V de 08:00 am a 08:00 pm</p>
                    </li>
                    <li className='header-atention'>
                        <p>|</p>
                    </li>
                    <li className='d-flex-center-center gap-5'>
                        <p className='header-atention header-atention-t'>Atención al cliente</p>

                        <ul className='d-flex-center-left gap-5'>
                            <li>
                                <a href='tel: +51917013610' title="Llamar | Kamas" className='d-flex-center-center gap-5'>
                                    <img src="/assets/imagenes/iconos/telefono-gris.svg" alt="Teléfono | Kamas" />
                                    <h2>917013610</h2>
                                </a>
                            </li>
                        </ul>
                    </li>
                    <li className='header-atention'>
                        <p>|</p>
                    </li>
                    <li className='header-atention'>
                        <a href='https://wa.link/abc0r5' target='_blank' rel="noopener noreferrer" title="WhatsApp | Kamas" className='d-flex-center-center gap-5'>
                            <img src="https://kamas.pe/assets/imagenes/iconos/whatsapp-gris.svg" alt="WhatsApp | Kamas" />
                            <h2>WhatsApp</h2>
                        </a>
                    </li>
                </ul>

                <div className='margin-left location d-flex-center-center gap-10'>
                    <p>Lima, Lima - Perú</p>
                    <span></span>
                </div>
            </section>
        </div>
    )
}

export default Top;
