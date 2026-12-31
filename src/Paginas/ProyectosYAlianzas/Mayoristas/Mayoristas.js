import Perfiles from '../../PaginaPrincipal/Componentes/Perfiles/Perfiles';

function Mayoristas(){
    return(
        <>
            <main className="d-flex-column gap-20">
                <div className="block-container">
                    <section className="block-content d-flex-center-center mn-h-350-unset">
                        <div className="h-100 d-flex-columm-left margin-right mx-w-30-then-100">
                            <h1 className="title-outfit color-color-2">Ventas mayoristas</h1>
                            <p className="block-title">Conviértete en distribuidor KAMAS</p>
                            <p className="text margin-bottom-20">Amplía la oferta de tu negocio con camas, colchones y dormitoriosde fabricación nacional. Cuéntanos qué buscas y conoce nuestra propuesta para distribuidores.</p>
                        
                            <div className="d-flex gap-10">
                                <a href="/" className="button-link button-link-2">
                                    <p className="button-link-text">Quiero ser distribuidor</p>
                                </a>

                                <a href="/" className="button-link button-link-10">
                                    <p className="button-link-text">Consultar por WhatsApp</p>
                                </a>
                            </div>
                        </div>

                        <img src="/assets/imagenes/paginas/mayoristas/item-1.png" alt="" className="img-trapecio-bg"/>
                    </section>
                </div>

                <div className="block-container bg-beige-claro">
                    <section className="block-content">
                        <div className="d-grid-4-2 padding-20">
                            <div className="d-flex-center-center">
                                <span class="material-symbols-outlined super-icon">factory</span>
                                <p className="text font-bold">Fabricación propia</p>
                            </div>

                            <div className="d-flex-center-center">
                                <span class="material-symbols-outlined super-icon">workspace_premium</span>
                                <p className="text font-bold">Más de 15 años de experiencia</p>
                            </div>

                            <div className="d-flex-center-center">
                                <span class="material-symbols-outlined super-icon">layers</span>
                                <p className="text font-bold">Variedad de diseños</p>
                            </div>

                            <div className="d-flex-center-center">
                                <span class="material-symbols-outlined super-icon">headset_mic</span>
                                <p className="text font-bold">Atención comercial</p>
                            </div>
                        </div>
                    </section>
                </div>

                <div className="block-container">
                    <section className="block-content">
                        <div className="block-title-container">
                            <p className="block-title">Una propuesta para hacer crecer tu negocio</p>
                        </div>

                        <div className="d-grid-3-2-1fr gap-20">
                            <div className="d-flex-center-center gap-10 padding-20 border-1-component border-r-4">
                                <span class="material-symbols-outlined super-icon">storefront</span>

                                <div className="d-flex-column">
                                    <p className="title-outfit">Tiendas de muebles</p>
                                    <p className="text">Amplía tu oferta de camas y dormitorios</p>
                                </div>
                            </div>

                            <div className="d-flex-center-center gap-10 padding-20 border-1-component border-r-4">
                                <span class="material-symbols-outlined super-icon">storefront</span>

                                <div className="d-flex-column">
                                    <p className="title-outfit">Tiendas de muebles</p>
                                    <p className="text">Amplía tu oferta de camas y dormitorios</p>
                                </div>
                            </div>

                            <div className="d-flex-center-center gap-10 padding-20 border-1-component border-r-4">
                                <span class="material-symbols-outlined super-icon">storefront</span>

                                <div className="d-flex-column">
                                    <p className="title-outfit">Tiendas de muebles</p>
                                    <p className="text">Amplía tu oferta de camas y dormitorios</p>
                                </div>
                            </div>
                        </div>
                    </section>
                </div>

                <div className="block-container">
                    <section className="block-content">
                        <div className="block-title-container">
                            <p className="block-title">Productos para tu catálogo</p>
                        </div>

                        <div className="d-grid-3-2-1fr gap-20">
                            <a href="/productos/camas/" title="Camas y cabeceras | Kamas" className="d-flex-column border-r-4 bg-component border-4-r">
                                <img src="/assets/imagenes/paginas/mayoristas/item-2.png" className="d-flex w-100" alt="" />
                                <div className="d-flex-center-center padding-20">
                                    <p className="text font-bold">Camas y cabeceras</p>
                                </div>
                            </a>

                            <a href="/productos/colchones/" title="Colchones | Kamas" className="d-flex-column border-r-4 bg-component border-4-r">
                                <img src="/assets/imagenes/paginas/mayoristas/item-3.png" className="d-flex w-100" alt="" />
                                <div className="d-flex-center-center padding-20">
                                    <p className="text font-bold">Colchones</p>
                                </div>
                            </a>

                            <a href="/productos/dormitorios/" title="Dormitorios | Kamas" className="d-flex-column border-r-4 bg-component border-4-r">
                                <img src="/assets/imagenes/paginas/mayoristas/item-4.png" className="d-flex w-100" alt="" />
                                <div className="d-flex-center-center padding-20">
                                    <p className="text font-bold">Dormitorios completos</p>
                                </div>
                            </a>
                        </div>
                    </section>
                </div>

                <div className="block-container">
                    <section className="block-content">
                        <div className="d-grid-2-1fr gap-20">
                            <img src="/assets/imagenes/paginas/mayoristas/item-5.png" alt="" className="d-flex w-100" />

                            <div className="d-flex-column gap-20">
                                <p className="block-title">Trabaja directamente con fabricantes</p>

                                <ul className="d-flex-column gap-10">
                                    <li className="d-flex-center-left gap-10">
                                        <span class="material-symbols-outlined super-icon">bed</span>
                                        <p className="title font-bold color-black-2">Diversidad de modelos para tu público</p>
                                    </li>

                                    <li className="d-flex-center-left gap-10">
                                        <span class="material-symbols-outlined super-icon">style</span>
                                        <p className="title font-bold color-black-2">Opciones de medidas, colores y acabados</p>
                                    </li>

                                    <li className="d-flex-center-left gap-10">
                                        <span class="material-symbols-outlined super-icon">handshake</span>
                                        <p className="title font-bold color-black-2">Asesoría para seleccionar tus productos</p>
                                    </li>

                                    <li className="d-flex-center-left gap-10">
                                        <span class="material-symbols-outlined super-icon">assignment</span>
                                        <p className="title font-bold color-black-2">Propuesta comercial según tu requerimiento</p>
                                    </li>
                                </ul>

                                <p className="text">Consulta cantidades, precios y condiciones con nuestro equipo comercial</p>
                            </div>
                        </div>
                    </section>
                </div>

                <Perfiles/>

                <div className='block-container'>
                    <section className='block-content'>
                        <div className='block-title-container'>
                            <p className='block-title'>¿Cómo empezar?</p>
                        </div>

                        <div className='d-grid-3-2-1fr gap-20'>
                            <div className='w-100 d-flex-center-center gap-10'>
                                <span className='big-number'>01</span>
                                <p className='title font-bold color-black-2'>Registra tu negocio</p>
                            </div>

                            <div className='w-100 d-flex-center-center gap-10'>
                                <span className='big-number'>02</span>
                                <p className='title font-bold color-black-2'>Conversemos sobre tus necesidades</p>
                            </div>

                            <div className='w-100 d-flex-center-center gap-10'>
                                <span className='big-number'>03</span>
                                <p className='title font-bold color-black-2'>Recibe una propuesta comercial</p>
                            </div>
                        </div>
                    </section>
                </div>

                <div className='block-container bg-beige-claro padding-20'>
                    <section className='block-content'>
                        <div className='d-grid-2-1fr gap-20'>
                            <div className='d-flex-column gap-20'>
                                <p className='block-title'>Cuéntanos sobre tu negocio</p>

                                <p className='title-outfit'>Déjanos tus datos y un asesor se pondrá en contacto contigo.</p>

                                <div className='d-flex-column-left gap-20'>
                                    <a href='/' title='WhastApp | Kamas' className='button-link button-link-wsp'>
                                        <p className='button-link-text'>Contactar por WhatsApp</p>
                                    </a>
                                    
                                    <a href='tel:+51917013620' title='' className='button-link button-link-10'>
                                        <span className="material-symbols-outlined">call</span>
                                        <p className='button-link-text font-bold'>917 013 610</p>
                                    </a>
                                </div>

                                <div className='d-flex-column'>
                                    <p className='text'>¿Buscas una alianza comercial?</p>
                                    <p className='text'>También queremos conocerte</p>
                                </div>
                            </div>

                            <div className='d-flex-column gap-20 padding-20 bg-white'>
                                <p className='block-title'>Solicita información mayorista</p>

                                <div className='d-flex-center-left gap-20'>
                                    <div className='d-flex-center-center gap-5'>
                                        <input type='radio' />
                                        <p className='text'>Cotizar un proyecto</p>
                                    </div>

                                    <div className='d-flex-center-center gap-5'>
                                        <input type='radio' />
                                        <p className='text'>Proponer una alianza</p>
                                    </div>
                                </div>

                                <div className='d-grid-2 gap-10'>
                                    <div className='d-flex-column'>
                                        <p className='d-flex'>Nombre y apellido</p>
                                        <input type='text' placeholder='Nombre y apellido' className='input-form-comun'></input>
                                    </div>

                                    <div className='d-flex-column'>
                                        <p className='d-flex'>Empresa</p>
                                        <input type='text' placeholder='Empresa' className='input-form-comun'></input>
                                    </div>

                                    <div className='d-flex-column'>
                                        <p className='d-flex'>WhatsApp</p>
                                        <input type='text' placeholder='WhatsApp' className='input-form-comun'></input>
                                    </div>

                                    <div className='d-flex-column'>
                                        <p className='d-flex'>Correo electrónico</p>
                                        <input type='text' placeholder='Correo electrónico' className='input-form-comun'></input>
                                    </div>

                                    <div className='d-flex-column'>
                                        <p className='d-flex'>Tipo de proyecto</p>

                                        <select className='input-form-select'>
                                            <option>Selecciona un opción</option>
                                            <option>Opción 1</option>
                                            <option>Opción 2</option>
                                            <option>Opción 3</option>
                                            <option>Opción 4</option>
                                            <option>Opción 5</option>
                                        </select>
                                    </div>

                                    <div className='d-flex-column'>
                                        <p className='d-flex'>Ciudad</p>
                                        <input type='text' placeholder='Ciudad' className='input-form-comun'></input>
                                    </div>

                                    <div className='d-flex-column d-grid-1-1-full-row'>
                                        <p className='d-flex'>Cuéntanos que necesitas</p>
                                        <textarea className='d-flex w-100 padding-10' placeholder='Productos, cantidades aproximadas y fecha estimada.'></textarea>
                                    </div>

                                    <div className='d-flex-column d-grid-1-1-full-row'>
                                        <p className='text'>Adjuntar planos o referencias (opcional)</p>
                                        <input type='file'></input>
                                    </div>

                                    <div className='d-flex-center-left d-grid-1-1-full-row gap-10'>
                                        <input type='checkbox'></input>

                                        <div className='d-flex gap-5'>
                                            <p className='text'>He leído la</p>
                                            <a href='/' title='Política de privacidad | Kamas' className='text color-color-2 underline'>política de privacidad</a>
                                        </div>
                                    </div>

                                    <div className='d-grid-1-1-full-row'>
                                        <a href='/' title='' className='button-link button-link-2 w-100'>
                                            <p className='button-link-text'>Solicitar información mayorista</p>
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>
                </div>
            </main>
        </>
    )
}

export default Mayoristas;
