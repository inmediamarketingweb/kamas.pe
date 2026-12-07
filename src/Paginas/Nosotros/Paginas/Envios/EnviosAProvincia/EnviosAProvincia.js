// import '../Envios.css';

// import { Helmet } from 'react-helmet';
// import { useState, useEffect, useCallback, useMemo, useRef } from 'react';
// import { useSearchParams } from 'react-router-dom';

// const normalizar = (str = '') => str.toString().normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();

// function EnviosAProvincia() {
//     const [envios, setEnvios] = useState([]);
//     const [loading, setLoading] = useState(true);
//     const [error, setError] = useState(null);
//     const [modalAbierto, setModalAbierto] = useState(false);
//     const [envioActivo, setEnvioActivo] = useState(null);
//     const [indiceMedia, setIndiceMedia] = useState(0);
//     const [anioActivo, setAnioActivo] = useState('todos');
//     const [mostrarResultados, setMostrarResultados] = useState(false);
//     const searchRef = useRef(null);
//     const [searchParams, setSearchParams] = useSearchParams();
//     const busquedaUrl = searchParams.get('busqueda') || '';
//     const [busqueda, setBusqueda] = useState(busquedaUrl);
//     useEffect(() => {
//         setBusqueda(busquedaUrl);
//     }, [busquedaUrl]);

//     const actualizarBusquedaEnUrl = (valor) => {
//         setSearchParams(
//             (prev) => {
//                 const nuevo = new URLSearchParams(prev);
//                 if (valor.trim() === '') {
//                     nuevo.delete('busqueda');
//                 } else {
//                     nuevo.set('busqueda', valor);
//                 }
//                 return nuevo;
//             },
//             { replace: true }
//         );
//     };

//     const handleBusquedaChange = (e) => {
//         const valor = e.target.value;
//         setBusqueda(valor);
//         setMostrarResultados(true);
//         actualizarBusquedaEnUrl(valor);
//     };

//     useEffect(() => {
//         const cargarEnvios = async () => {
//             try {
//                 const res = await fetch('/assets/json/paginas/envios/envios-a-provincia.json');
//                 if (!res.ok) throw new Error(`Error HTTP: ${res.status}`);
//                 const data = await res.json();

//                 const lista = [];
//                 (data.provincia || []).forEach((anioObj) => {
//                     Object.entries(anioObj).forEach(([anio, items]) => {
//                         (items || []).forEach((item) => {
//                             const fotos = (item.fotos || []).map((url) => ({
//                                 tipo: 'imagen',
//                                 src: url,
//                             }));

//                             const esVideo = item.ruta && /\.(mp4|webm|ogg|mov)$/i.test(item.ruta);
//                             const video = esVideo ? [{ tipo: 'video', src: item.ruta }] : [];
//                             const media = [...fotos, ...video];

//                             lista.push({
//                                 ...item,
//                                 anio,
//                                 media,
//                                 portada: media[0]?.src,
//                                 portadaTipo: media[0]?.tipo,
//                             });
//                         });
//                     });
//                 });

//                 setEnvios(lista);
//             } catch (err) {
//                 console.error('Error cargando envíos:', err);
//                 setError(err.message);
//             } finally {
//                 setLoading(false);
//             }
//         };

//         cargarEnvios();
//     }, []);

//     const enviosFiltrados = useMemo(() => {
//         const q = normalizar(busqueda);

//         return envios.filter((envio) => {
//             const coincideAnio =
//                 anioActivo === 'todos' || envio.anio === anioActivo;

//             if (!coincideAnio) return false;
//             if (!q) return true;

//             const distrito = normalizar(envio.distrito);
//             const provincia = normalizar(envio.provincia);
//             const departamento = normalizar(envio.departamento);

//             return (
//                 distrito.includes(q) ||
//                 provincia.includes(q) ||
//                 departamento.includes(q)
//             );
//         });
//     }, [envios, busqueda, anioActivo]);

//     const resultadosDropdown = useMemo(() => {
//         const q = normalizar(busqueda);
//         if (!q) return [];

//         const filtrados = envios.filter((envio) => {
//             const coincideAnio = anioActivo === 'todos' || envio.anio === anioActivo;
//             if (!coincideAnio) return false;

//             return (
//                 normalizar(envio.distrito).includes(q) ||
//                 normalizar(envio.provincia).includes(q) ||
//                 normalizar(envio.departamento).includes(q)
//             );
//         });

//         const unicos = new Map();
//         filtrados.forEach((envio) => {
//             const key = `${envio.departamento}|${envio.provincia}|${envio.distrito}`;
//             if (!unicos.has(key)) {
//                 unicos.set(key, envio);
//             }
//         });

//         return Array.from(unicos.values());
//     }, [envios, busqueda, anioActivo]);

//     useEffect(() => {
//         const onDocClick = (e) => {
//             if (searchRef.current && !searchRef.current.contains(e.target)) {
//                 setMostrarResultados(false);
//             }
//         };
//         document.addEventListener('mousedown', onDocClick);
//         return () => document.removeEventListener('mousedown', onDocClick);
//     }, []);

//     const abrirModal = (envio) => {
//         if (!envio.media?.length) return;
//         setEnvioActivo(envio);
//         setIndiceMedia(0);
//         setModalAbierto(true);
//         setMostrarResultados(false);
//         document.body.style.overflow = 'hidden';
//     };

//     const cerrarModal = useCallback(() => {
//         setModalAbierto(false);
//         setEnvioActivo(null);
//         setIndiceMedia(0);
//         document.body.style.overflow = '';
//     }, []);

//     const siguiente = useCallback(() => {
//         if (!envioActivo?.media?.length) return;
//         setIndiceMedia((i) => (i + 1) % envioActivo.media.length);
//     }, [envioActivo]);

//     const anterior = useCallback(() => {
//         if (!envioActivo?.media?.length) return;
//         setIndiceMedia(
//             (i) => (i - 1 + envioActivo.media.length) % envioActivo.media.length
//         );
//     }, [envioActivo]);

//     useEffect(() => {
//         if (!modalAbierto) return;
//         const onKey = (e) => {
//             if (e.key === 'Escape') cerrarModal();
//             if (e.key === 'ArrowRight') siguiente();
//             if (e.key === 'ArrowLeft') anterior();
//         };
//         window.addEventListener('keydown', onKey);
//         return () => window.removeEventListener('keydown', onKey);
//     }, [modalAbierto, cerrarModal, siguiente, anterior]);

//     return (
//         <>
//             <Helmet>
//                 <title>Envíos a provincia | Kamas</title>
//             </Helmet>

//             <main className='d-flex-column gap-20'>
//                 <div className='block-container'>
//                     <section className='block-content'>
//                         <div className='d-flex-center-between env-prov-search-bar-container'>
//                             <div className='env-prov-search-bar' ref={searchRef}>
//                                 <input
//                                     type='text'
//                                     placeholder='Buscar por distrito, provincia o departamento'
//                                     value={busqueda}
//                                     onChange={handleBusquedaChange}
//                                     onFocus={() => setMostrarResultados(true)}
//                                 />

//                                 <button
//                                     type='button'
//                                     className='button-link button-link-2'
//                                     onClick={() => setMostrarResultados(true)}
//                                 >
//                                     <span className="material-symbols-outlined">search</span>
//                                 </button>

//                                 {/* Resultados del dropdown (AGRUPADOS) */}
//                                 {mostrarResultados && busqueda.trim() !== '' && (
//                                     <ul className='env-prov-search-bar-results'>
//                                         {resultadosDropdown.length === 0 && (
//                                             <li className='d-flex-column'>
//                                                 <p className='text italic'>
//                                                     No se encontraron resultados
//                                                 </p>
//                                             </li>
//                                         )}

//                                         {resultadosDropdown.slice(0, 10).map((envio, idx) => (
//                                             <li
//                                                 key={`${envio.departamento}-${envio.provincia}-${envio.distrito}-${idx}`}
//                                                 className='d-flex-column cursor-pointer'
//                                                 onClick={() => abrirModal(envio)}
//                                                 role='button'
//                                                 tabIndex={0}
//                                                 onKeyDown={(e) =>
//                                                     e.key === 'Enter' && abrirModal(envio)
//                                                 }
//                                             >
//                                                 <p className='text font-bold'>{envio.distrito}</p>
//                                                 <div className='d-flex-center-left gap-5'>
//                                                     <p className='text italic'>{envio.departamento},</p>
//                                                     <p className='text italic'>{envio.provincia}</p>
//                                                 </div>
//                                             </li>
//                                         ))}
//                                     </ul>
//                                 )}
//                             </div>

//                             <ul className='env-prov-filters margin-left'>
//                                 {['todos', '2024', '2025', '2026'].map((anio) => (
//                                     <li key={anio}>
//                                         <button type='button' className={`env-prov-filter-button env-prov-filter-button-1 ${ anioActivo === anio ? 'active' : '' }`} onClick={() => setAnioActivo(anio)} >
//                                             <p className='env-prov-filter-button-text'>{anio === 'todos' ? 'Todos' : anio}</p>
//                                         </button>
//                                     </li>
//                                 ))}
//                             </ul>
//                         </div>
//                     </section>
//                 </div>

//                 <div className="block-container">
//                     <section className="block-content">
//                         {loading && <p className="text">Cargando envíos...</p>}

//                         {error && (
//                             <p className="text color-color-2">No se pudieron cargar los envíos: {error}</p>
//                         )}

//                         {!loading && !error && enviosFiltrados.length === 0 && (
//                             <p className="text">No hay envíos disponibles.</p>
//                         )}

//                         <div className="envios-items">
//                             {enviosFiltrados.map((envio, idx) => (
//                                 <div key={envio.id || `${envio.distrito}-${envio.anio}-${idx}`} className={`envios-item envios-item-${idx + 1}`} onClick={() => abrirModal(envio)} role="button" tabIndex={0} onKeyDown={(e) => e.key === 'Enter' && abrirModal(envio) } >
//                                     {envio.portada ? (
//                                         envio.portadaTipo === 'video' ? (
//                                             <video src={envio.portada} muted playsInline className="envios-item-portada" />
//                                         ) : (
//                                             <img src={envio.portada} alt={`Envío a ${envio.distrito}`} />
//                                         )
//                                     ) : (
//                                         <div className="envios-item-sin-media" />
//                                     )}

//                                     <div className="d-flex-column d-flex-center-center">
//                                         <p className="text">{envio.departamento} - {envio.provincia}</p>
//                                         <p className="title-outfit">{envio.distrito}</p>
//                                     </div>
//                                 </div>
//                             ))}
//                         </div>
//                     </section>
//                 </div>
//             </main>

//             <div className={`envios-tag-layer ${ modalAbierto && envioActivo ? 'active' : '' }`} onClick={() => modalAbierto && cerrarModal()} ></div>

//             {modalAbierto && envioActivo && (
//                 <div className="envios-tag-modal-container" onClick={cerrarModal}>
//                     <div className="envios-tag-modal-inner d-flex-column gap-10" onClick={(e) => e.stopPropagation()} >
//                         <div className="d-flex-center-between">
//                             <div className="d-flex-center-left gap-10">
//                                 <span className="material-symbols-outlined color-color-1">location_on</span>

//                                 <div className="d-flex-column">
//                                     <p className="title color-color-1">{envioActivo.distrito}</p>
//                                     <div className="d-flex-center-left gap-5">
//                                         <p className="text">{envioActivo.departamento},</p>
//                                         <p className="text">{envioActivo.provincia}</p>
//                                     </div>
//                                 </div>
//                             </div>

//                             <span className="material-symbols-outlined color-color-2 cursor-pointer"
//                                 onClick={cerrarModal}
//                                 role="button"
//                                 tabIndex={0}
//                                 onKeyDown={(e) => e.key === 'Enter' && cerrarModal()}
//                             >close</span>
//                         </div>

//                         <div className="envios-tag-banner-container">
//                             {envioActivo.media[indiceMedia].tipo === 'video' ? (
//                                 <video src={envioActivo.media[indiceMedia].src} className="envios-tag-modal-banner" controls autoPlay playsInline />
//                             ) : (
//                                 <img src={envioActivo.media[indiceMedia].src} className="envios-tag-modal-banner" alt={`${envioActivo.distrito} - ${indiceMedia + 1}`} />
//                             )}

//                             {envioActivo.media.length > 1 && (
//                                 <>
//                                     <span className="material-symbols-outlined envios-tag-modal-button envios-tag-modal-button-1"
//                                         onClick={anterior}
//                                         role="button"
//                                         tabIndex={0}
//                                         onKeyDown={(e) => e.key === 'Enter' && anterior()}
//                                     >chevron_left</span>
//                                     <span className="material-symbols-outlined envios-tag-modal-button envios-tag-modal-button-2"
//                                         onClick={siguiente}
//                                         role="button"
//                                         tabIndex={0}
//                                         onKeyDown={(e) => e.key === 'Enter' && siguiente()}
//                                     >chevron_right</span>
//                                 </>
//                             )}
//                         </div>

//                         <div className="envios-tag-modal-list">
//                             {envioActivo.media.map((m, i) => (
//                                 <div
//                                     key={i}
//                                     className={`d-flex ${i === indiceMedia ? 'active' : ''}`}
//                                     onClick={() => setIndiceMedia(i)}
//                                     role="button"
//                                     tabIndex={0}
//                                     onKeyDown={(e) => e.key === 'Enter' && setIndiceMedia(i)}
//                                 >
//                                     {m.tipo === 'video' ? (
//                                         <div className="envios-thumb-video">
//                                             <video src={m.src} muted playsInline />
//                                             <span className="material-symbols-outlined envios-thumb-play">play_circle</span>
//                                         </div>
//                                     ) : (
//                                         <img src={m.src} alt={`Miniatura ${i + 1}`} />
//                                     )}
//                                 </div>
//                             ))}
//                         </div>
//                     </div>
//                 </div>
//             )}
//         </>
//     );
// }

// export default EnviosAProvincia;

import '../Envios.css';

import { Helmet } from 'react-helmet';
import { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { useSearchParams } from 'react-router-dom';

const normalizar = (str = '') => str.toString().normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();

function EnviosAProvincia() {
    const [envios, setEnvios] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [modalAbierto, setModalAbierto] = useState(false);
    const [envioActivo, setEnvioActivo] = useState(null);
    const [indiceMedia, setIndiceMedia] = useState(0);
    const [anioActivo, setAnioActivo] = useState('todos');
    const [mostrarResultados, setMostrarResultados] = useState(false);
    const searchRef = useRef(null);
    const [searchParams, setSearchParams] = useSearchParams();
    const busquedaUrl = searchParams.get('busqueda') || '';
    const [busqueda, setBusqueda] = useState(busquedaUrl);
    useEffect(() => {
        setBusqueda(busquedaUrl);
    }, [busquedaUrl]);

    // ---- Paginación "Ver más" (48 items por carga) ----
    const ITEMS_POR_PAGINA = 48;
    const [itemsVisibles, setItemsVisibles] = useState(ITEMS_POR_PAGINA);

    // Resetear la paginación cuando cambia la búsqueda o el año activo
    useEffect(() => {
        setItemsVisibles(ITEMS_POR_PAGINA);
    }, [busqueda, anioActivo]);

    const actualizarBusquedaEnUrl = (valor) => {
        setSearchParams(
            (prev) => {
                const nuevo = new URLSearchParams(prev);
                if (valor.trim() === '') {
                    nuevo.delete('busqueda');
                } else {
                    nuevo.set('busqueda', valor);
                }
                return nuevo;
            },
            { replace: true }
        );
    };

    const handleBusquedaChange = (e) => {
        const valor = e.target.value;
        setBusqueda(valor);
        setMostrarResultados(true);
        actualizarBusquedaEnUrl(valor);
    };

    useEffect(() => {
        const cargarEnvios = async () => {
            try {
                const res = await fetch('/assets/json/paginas/envios/envios-a-provincia.json');
                if (!res.ok) throw new Error(`Error HTTP: ${res.status}`);
                const data = await res.json();

                const lista = [];
                (data.provincia || []).forEach((anioObj) => {
                    Object.entries(anioObj).forEach(([anio, items]) => {
                        (items || []).forEach((item) => {
                            const fotos = (item.fotos || []).map((url) => ({
                                tipo: 'imagen',
                                src: url,
                            }));

                            const esVideo = item.ruta && /\.(mp4|webm|ogg|mov)$/i.test(item.ruta);
                            const video = esVideo ? [{ tipo: 'video', src: item.ruta }] : [];
                            const media = [...fotos, ...video];

                            lista.push({
                                ...item,
                                anio,
                                media,
                                portada: media[0]?.src,
                                portadaTipo: media[0]?.tipo,
                            });
                        });
                    });
                });

                setEnvios(lista);
            } catch (err) {
                console.error('Error cargando envíos:', err);
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        cargarEnvios();
    }, []);

    const enviosFiltrados = useMemo(() => {
        const q = normalizar(busqueda);

        return envios.filter((envio) => {
            const coincideAnio =
                anioActivo === 'todos' || envio.anio === anioActivo;

            if (!coincideAnio) return false;
            if (!q) return true;

            const distrito = normalizar(envio.distrito);
            const provincia = normalizar(envio.provincia);
            const departamento = normalizar(envio.departamento);

            return (
                distrito.includes(q) ||
                provincia.includes(q) ||
                departamento.includes(q)
            );
        });
    }, [envios, busqueda, anioActivo]);

    // Items visibles en el grid (paginados)
    const enviosVisibles = useMemo(
        () => enviosFiltrados.slice(0, itemsVisibles),
        [enviosFiltrados, itemsVisibles]
    );

    // ¿Hay más items por mostrar?
    const hayMas = itemsVisibles < enviosFiltrados.length;

    const resultadosDropdown = useMemo(() => {
        const q = normalizar(busqueda);
        if (!q) return [];

        const filtrados = envios.filter((envio) => {
            const coincideAnio = anioActivo === 'todos' || envio.anio === anioActivo;
            if (!coincideAnio) return false;

            return (
                normalizar(envio.distrito).includes(q) ||
                normalizar(envio.provincia).includes(q) ||
                normalizar(envio.departamento).includes(q)
            );
        });

        const unicos = new Map();
        filtrados.forEach((envio) => {
            const key = `${envio.departamento}|${envio.provincia}|${envio.distrito}`;
            if (!unicos.has(key)) {
                unicos.set(key, envio);
            }
        });

        return Array.from(unicos.values());
    }, [envios, busqueda, anioActivo]);

    useEffect(() => {
        const onDocClick = (e) => {
            if (searchRef.current && !searchRef.current.contains(e.target)) {
                setMostrarResultados(false);
            }
        };
        document.addEventListener('mousedown', onDocClick);
        return () => document.removeEventListener('mousedown', onDocClick);
    }, []);

    const abrirModal = (envio) => {
        if (!envio.media?.length) return;
        setEnvioActivo(envio);
        setIndiceMedia(0);
        setModalAbierto(true);
        setMostrarResultados(false);
        document.body.style.overflow = 'hidden';
    };

    const cerrarModal = useCallback(() => {
        setModalAbierto(false);
        setEnvioActivo(null);
        setIndiceMedia(0);
        document.body.style.overflow = '';
    }, []);

    const siguiente = useCallback(() => {
        if (!envioActivo?.media?.length) return;
        setIndiceMedia((i) => (i + 1) % envioActivo.media.length);
    }, [envioActivo]);

    const anterior = useCallback(() => {
        if (!envioActivo?.media?.length) return;
        setIndiceMedia(
            (i) => (i - 1 + envioActivo.media.length) % envioActivo.media.length
        );
    }, [envioActivo]);

    useEffect(() => {
        if (!modalAbierto) return;
        const onKey = (e) => {
            if (e.key === 'Escape') cerrarModal();
            if (e.key === 'ArrowRight') siguiente();
            if (e.key === 'ArrowLeft') anterior();
        };
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, [modalAbierto, cerrarModal, siguiente, anterior]);

    return (
        <>
            <Helmet>
                <title>Envíos a provincia | Kamas</title>
            </Helmet>

            <main className='d-flex-column gap-20'>
                <div className='block-container'>
                    <section className='block-content'>
                        <div className='d-flex-center-between env-prov-search-bar-container'>
                            <div className='env-prov-search-bar' ref={searchRef}>
                                <input
                                    type='text'
                                    placeholder='Buscar por distrito, provincia o departamento'
                                    value={busqueda}
                                    onChange={handleBusquedaChange}
                                    onFocus={() => setMostrarResultados(true)}
                                />

                                <button
                                    type='button'
                                    className='button-link button-link-2'
                                    onClick={() => setMostrarResultados(true)}
                                >
                                    <span className="material-symbols-outlined">search</span>
                                </button>

                                {/* Resultados del dropdown (AGRUPADOS) */}
                                {mostrarResultados && busqueda.trim() !== '' && (
                                    <ul className='env-prov-search-bar-results'>
                                        {resultadosDropdown.length === 0 && (
                                            <li className='d-flex-column'>
                                                <p className='text italic'>
                                                    No se encontraron resultados
                                                </p>
                                            </li>
                                        )}

                                        {resultadosDropdown.slice(0, 10).map((envio, idx) => (
                                            <li
                                                key={`${envio.departamento}-${envio.provincia}-${envio.distrito}-${idx}`}
                                                className='d-flex-column cursor-pointer'
                                                onClick={() => abrirModal(envio)}
                                                role='button'
                                                tabIndex={0}
                                                onKeyDown={(e) =>
                                                    e.key === 'Enter' && abrirModal(envio)
                                                }
                                            >
                                                <p className='text font-bold'>{envio.distrito}</p>
                                                <div className='d-flex-center-left gap-5'>
                                                    <p className='text italic'>{envio.departamento},</p>
                                                    <p className='text italic'>{envio.provincia}</p>
                                                </div>
                                            </li>
                                        ))}
                                    </ul>
                                )}
                            </div>

                            <ul className='env-prov-filters margin-left'>
                                {['todos', '2024', '2025', '2026'].map((anio) => (
                                    <li key={anio}>
                                        <button type='button' className={`env-prov-filter-button env-prov-filter-button-1 ${ anioActivo === anio ? 'active' : '' }`} onClick={() => setAnioActivo(anio)} >
                                            <p className='env-prov-filter-button-text'>{anio === 'todos' ? 'Todos' : anio}</p>
                                        </button>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </section>
                </div>

                <div className="block-container">
                    <section className="block-content">
                        {loading && <p className="text">Cargando envíos...</p>}

                        {error && (
                            <p className="text color-color-2">No se pudieron cargar los envíos: {error}</p>
                        )}

                        {!loading && !error && enviosFiltrados.length === 0 && (
                            <p className="text">No hay envíos disponibles.</p>
                        )}

                        <div className="envios-items">
                            {enviosVisibles.map((envio, idx) => (
                                <div key={envio.id || `${envio.distrito}-${envio.anio}-${idx}`} className={`envios-item envios-item-${idx + 1}`} onClick={() => abrirModal(envio)} role="button" tabIndex={0} onKeyDown={(e) => e.key === 'Enter' && abrirModal(envio) } >
                                    {envio.portada ? (
                                        envio.portadaTipo === 'video' ? (
                                            <video src={envio.portada} muted playsInline className="envios-item-portada" />
                                        ) : (
                                            <img src={envio.portada} alt={`Envío a ${envio.distrito}`} />
                                        )
                                    ) : (
                                        <div className="envios-item-sin-media" />
                                    )}

                                    <div className="d-flex-column d-flex-center-center">
                                        <p className="text">{envio.departamento} - {envio.provincia}</p>
                                        <p className="title-outfit">{envio.distrito}</p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Botón Ver más */}
                        {hayMas && (
                            <div className="d-flex-center-center" style={{ marginTop: '20px' }}>
                                <button
                                    type="button"
                                    className="button-link button-link-1"
                                    onClick={() => setItemsVisibles((prev) => prev + ITEMS_POR_PAGINA)}
                                >
                                    Ver más
                                </button>
                            </div>
                        )}
                    </section>
                </div>
            </main>

            <div className={`envios-tag-layer ${ modalAbierto && envioActivo ? 'active' : '' }`} onClick={() => modalAbierto && cerrarModal()} ></div>

            {modalAbierto && envioActivo && (
                <div className="envios-tag-modal-container" onClick={cerrarModal}>
                    <div className="envios-tag-modal-inner d-flex-column gap-10" onClick={(e) => e.stopPropagation()} >
                        <div className="d-flex-center-between">
                            <div className="d-flex-center-left gap-10">
                                <span className="material-symbols-outlined color-color-1">location_on</span>

                                <div className="d-flex-column">
                                    <p className="title color-color-1">{envioActivo.distrito}</p>
                                    <div className="d-flex-center-left gap-5">
                                        <p className="text">{envioActivo.departamento},</p>
                                        <p className="text">{envioActivo.provincia}</p>
                                    </div>
                                </div>
                            </div>

                            <span className="material-symbols-outlined color-color-2 cursor-pointer"
                                onClick={cerrarModal}
                                role="button"
                                tabIndex={0}
                                onKeyDown={(e) => e.key === 'Enter' && cerrarModal()}
                            >close</span>
                        </div>

                        <div className="envios-tag-banner-container">
                            {envioActivo.media[indiceMedia].tipo === 'video' ? (
                                <video src={envioActivo.media[indiceMedia].src} className="envios-tag-modal-banner" controls autoPlay playsInline />
                            ) : (
                                <img src={envioActivo.media[indiceMedia].src} className="envios-tag-modal-banner" alt={`${envioActivo.distrito} - ${indiceMedia + 1}`} />
                            )}

                            {envioActivo.media.length > 1 && (
                                <>
                                    <span className="material-symbols-outlined envios-tag-modal-button envios-tag-modal-button-1"
                                        onClick={anterior}
                                        role="button"
                                        tabIndex={0}
                                        onKeyDown={(e) => e.key === 'Enter' && anterior()}
                                    >chevron_left</span>
                                    <span className="material-symbols-outlined envios-tag-modal-button envios-tag-modal-button-2"
                                        onClick={siguiente}
                                        role="button"
                                        tabIndex={0}
                                        onKeyDown={(e) => e.key === 'Enter' && siguiente()}
                                    >chevron_right</span>
                                </>
                            )}
                        </div>

                        <div className="envios-tag-modal-list">
                            {envioActivo.media.map((m, i) => (
                                <div
                                    key={i}
                                    className={`d-flex ${i === indiceMedia ? 'active' : ''}`}
                                    onClick={() => setIndiceMedia(i)}
                                    role="button"
                                    tabIndex={0}
                                    onKeyDown={(e) => e.key === 'Enter' && setIndiceMedia(i)}
                                >
                                    {m.tipo === 'video' ? (
                                        <div className="envios-thumb-video">
                                            <video src={m.src} muted playsInline />
                                            <span className="material-symbols-outlined envios-thumb-play">play_circle</span>
                                        </div>
                                    ) : (
                                        <img src={m.src} alt={`Miniatura ${i + 1}`} />
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}

export default EnviosAProvincia;
