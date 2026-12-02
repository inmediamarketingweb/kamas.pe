import '../Envios.css';

import { Helmet } from 'react-helmet';
import { useState, useEffect, useCallback } from 'react';

function EnviosAProvincia() {
    const [envios, setEnvios] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [modalAbierto, setModalAbierto] = useState(false);
    const [envioActivo, setEnvioActivo] = useState(null);
    const [indiceMedia, setIndiceMedia] = useState(0);
    useEffect(() => {
        const cargarEnvios = async () => {
            try {
                const res = await fetch('/assets/json/paginas/envios/envios-a-provincia.json');
                if (!res.ok) throw new Error(`Error HTTP: ${res.status}`);
                const data = await res.json();

                const lista = [];
                (data.provincia || []).forEach((anioObj) => {
                    Object.values(anioObj).forEach((items) => {
                        (items || []).forEach((item) => {
                            const fotos = (item.fotos || []).map((url) => ({
                                tipo: 'imagen',
                                src: url,
                            }));

                            const esVideo = item.ruta && /\.(mp4|webm|ogg|mov)$/i.test(item.ruta);
                            const video = esVideo ? [{ tipo: 'video', src: item.ruta }] : [];
                            const media = [...fotos, ...video];

                            lista.push({ ...item, media, portada: media[0]?.src, portadaTipo: media[0]?.tipo, });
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

    const abrirModal = (envio) => {
        if (!envio.media?.length) return;
        setEnvioActivo(envio);
        setIndiceMedia(0);
        setModalAbierto(true);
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

            <main>
                <div className="block-container">
                    <section className="block-content">
                        {loading && <p className="text">Cargando envíos...</p>}

                        {error && (
                            <p className="text color-color-2">No se pudieron cargar los envíos: {error}</p>
                        )}

                        {!loading && !error && envios.length === 0 && (
                            <p className="text">No hay envíos disponibles.</p>
                        )}

                        <div className="envios-items">
                            {envios.map((envio, idx) => ( <div key={envio.id || `${envio.distrito}-${idx}`} className={`envios-item envios-item-${idx + 1}`} onClick={() => abrirModal(envio)} role="button" tabIndex={0} onKeyDown={(e) => e.key === 'Enter' && abrirModal(envio) }>
                                    {envio.portada ? (
                                        envio.portadaTipo === 'video' ? (
                                            <video src={envio.portada} muted playsInline className="envios-item-portada"/>
                                        ) : (
                                            <img src={envio.portada} alt={`Envío a ${envio.distrito}`} />
                                        )
                                    ) : (
                                        <div className="envios-item-sin-media" />
                                    )}

                                    <div className="d-flex-column d-flex-center-center">
                                        <p className="title-outfit">{envio.distrito}</p>
                                        <p className="text">{envio.departamento} - {envio.provincia}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>
                </div>
            </main>

            <div className={`envios-tag-layer ${modalAbierto && envioActivo ? 'active' : ''}`} onClick={() => modalAbierto && cerrarModal()}></div>

            {modalAbierto && envioActivo && (
                <div
                    className="envios-tag-modal-container"
                    onClick={cerrarModal}
                >
                    <div className="envios-tag-modal-inner d-flex-column gap-10" onClick={(e) => e.stopPropagation()}>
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

                            <span className="material-symbols-outlined color-color-2 cursor-pointer" onClick={cerrarModal} role="button" tabIndex={0} onKeyDown={(e) => e.key === 'Enter' && cerrarModal()}>close</span>
                        </div>

                        <div className="envios-tag-banner-container">
                            {envioActivo.media[indiceMedia].tipo === 'video' ? (
                                <video
                                    src={envioActivo.media[indiceMedia].src}
                                    className="envios-tag-modal-banner"
                                    controls
                                    autoPlay
                                    playsInline
                                />
                            ) : (
                                <img
                                    src={envioActivo.media[indiceMedia].src}
                                    className="envios-tag-modal-banner"
                                    alt={`${envioActivo.distrito} - ${indiceMedia + 1}`}
                                />
                            )}

                            {envioActivo.media.length > 1 && (
                                <>
                                    <span
                                        className="material-symbols-outlined envios-tag-modal-button envios-tag-modal-button-1"
                                        onClick={anterior}
                                        role="button"
                                        tabIndex={0}
                                        onKeyDown={(e) =>
                                            e.key === 'Enter' && anterior()
                                        }
                                    >
                                        chevron_left
                                    </span>
                                    <span
                                        className="material-symbols-outlined envios-tag-modal-button envios-tag-modal-button-2"
                                        onClick={siguiente}
                                        role="button"
                                        tabIndex={0}
                                        onKeyDown={(e) =>
                                            e.key === 'Enter' && siguiente()
                                        }
                                    >
                                        chevron_right
                                    </span>
                                </>
                            )}
                        </div>

                        {/* Miniaturas (imágenes y video) */}
                        <div className="envios-tag-modal-list">
                            {envioActivo.media.map((m, i) => (
                                <div
                                    key={i}
                                    className={`d-flex ${i === indiceMedia ? 'active' : ''}`}
                                    onClick={() => setIndiceMedia(i)}
                                    role="button"
                                    tabIndex={0}
                                    onKeyDown={(e) =>
                                        e.key === 'Enter' && setIndiceMedia(i)
                                    }
                                >
                                    {m.tipo === 'video' ? (
                                        <div className="envios-thumb-video">
                                            <video src={m.src} muted playsInline />
                                            <span className="material-symbols-outlined envios-thumb-play">
                                                play_circle
                                            </span>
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
