// // // import { useState, useEffect, useRef, useMemo } from 'react';

// // // import { cargarTodosLosProductos } from '../../../../utils/loadProductos';
// // // import { construirRutaProducto, EXTENSIONES_IMAGEN } from '../../../Plantillas/Producto/Producto';

// // // import './SearchBar.css';

// // // // ------------------------------------------------------------
// // // // Helpers
// // // // ------------------------------------------------------------

// // // function normalizeStr(str = '') {
// // //     return String(str)
// // //         .normalize('NFD')
// // //         .replace(/[\u0300-\u036f]/g, '')
// // //         .toLowerCase();
// // // }

// // // // Normaliza para búsqueda: minúsculas, sin acentos, "4plazas" -> "4 plazas", espacios colapsados
// // // function normalizeForSearch(str = '') {
// // //     return normalizeStr(str)
// // //         .replace(/(\d)(plaza)/g, '$1 $2')
// // //         .replace(/\s+/g, ' ')
// // //         .trim();
// // // }

// // // // Genera todas las variantes de extensión para la imagen principal
// // // function buildImageCandidates(fotos) {
// // //     if (!fotos) return { mainImageSrc: '', fallbackSrcs: [] };

// // //     let basePath = String(fotos);
// // //     if (!basePath.endsWith('/')) basePath += '/';

// // //     const candidates = EXTENSIONES_IMAGEN.map((ext) => `${basePath}1.${ext}`);
// // //     return {
// // //         mainImageSrc: candidates[0],
// // //         fallbackSrcs: candidates.slice(1),
// // //     };
// // // }

// // // // ------------------------------------------------------------
// // // // Thumbnail con fallback secuencial de extensiones
// // // // ------------------------------------------------------------

// // // function ProductThumb({ fotos, alt, size }) {
// // //     const { mainImageSrc, fallbackSrcs } = buildImageCandidates(fotos);
// // //     const all = [mainImageSrc, ...fallbackSrcs].filter(Boolean);
// // //     const [idx, setIdx] = useState(0);

// // //     // Si cambia el producto (fotos), reinicia el índice
// // //     useEffect(() => {
// // //         setIdx(0);
// // //     }, [fotos]);

// // //     // Diagnóstico temporal: descomenta si necesitas ver qué rutas se intentan
// // //     // useEffect(() => {
// // //     //     console.log('ProductThumb fotos:', fotos, 'candidates:', all);
// // //     // }, [fotos, all]);

// // //     if (all.length === 0 || idx >= all.length) {
// // //         return (
// // //             <div
// // //                 className="search-thumb-placeholder"
// // //                 style={{ width: size, height: size }}
// // //                 aria-hidden="true"
// // //             />
// // //         );
// // //     }

// // //     return (
// // //         <img
// // //             src={all[idx]}
// // //             alt={alt}
// // //             width={size}
// // //             height={size}
// // //             loading="lazy"
// // //             decoding="async"
// // //             className="search-thumb-img"
// // //             style={{ objectFit: 'cover', width: size, height: size }}
// // //             onError={() => setIdx((i) => i + 1)}
// // //         />
// // //     );
// // // }

// // // // ------------------------------------------------------------
// // // // Componente principal
// // // // ------------------------------------------------------------

// // // function SearchBar() {
// // //     const [productos, setProductos] = useState([]);
// // //     const [searchTerm, setSearchTerm] = useState('');
// // //     const [isSmallScreen, setIsSmallScreen] = useState(window.innerWidth < 600);
// // //     const [productosCargados, setProductosCargados] = useState(false);
// // //     const inputRef = useRef(null);

// // //     // Responsive
// // //     useEffect(() => {
// // //         const handleResize = () => setIsSmallScreen(window.innerWidth < 600);
// // //         window.addEventListener('resize', handleResize);
// // //         return () => window.removeEventListener('resize', handleResize);
// // //     }, []);

// // //     // Atajos de teclado (Ctrl+K / Cmd+K / "/")
// // //     useEffect(() => {
// // //         const handleGlobalKeyDown = (e) => {
// // //             const isCtrlK = (e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k';
// // //             const isSlash = e.key === '/' && !e.ctrlKey && !e.metaKey && !e.altKey;

// // //             if (isCtrlK || isSlash) {
// // //                 e.preventDefault();
// // //                 if (inputRef.current) {
// // //                     inputRef.current.focus();
// // //                     inputRef.current.select();
// // //                 }
// // //             }
// // //         };
// // //         document.addEventListener('keydown', handleGlobalKeyDown);
// // //         return () => document.removeEventListener('keydown', handleGlobalKeyDown);
// // //     }, []);

// // //     // Precarga en idle
// // //     useEffect(() => {
// // //         let cancelado = false;

// // //         const precargar = async () => {
// // //             const todos = await cargarTodosLosProductos();
// // //             if (!cancelado) {
// // //                 setProductos(todos);
// // //                 setProductosCargados(true);
// // //             }
// // //         };

// // //         if ('requestIdleCallback' in window) {
// // //             const id = window.requestIdleCallback(precargar);
// // //             return () => {
// // //                 cancelado = true;
// // //                 window.cancelIdleCallback(id);
// // //             };
// // //         }

// // //         const id = setTimeout(precargar, 200);
// // //         return () => {
// // //             cancelado = true;
// // //             clearTimeout(id);
// // //         };
// // //     }, []);

// // //     const handleSearchChange = (e) => {
// // //         setSearchTerm(e.target.value);
// // //     };

// // //     // --------------------------------------------------------
// // //     // Filtrado por relevancia (memoizado)
// // //     // --------------------------------------------------------
// // //     const filteredProductos = useMemo(() => {
// // //         if (searchTerm.trim() === '') return [];

// // //         const normalizedSearchTerm = normalizeForSearch(searchTerm);
// // //         const searchTermWithoutSpaces = normalizedSearchTerm.replace(/\s/g, '');

// // //         // 1) Coincidencia exacta por SKU
// // //         const exactSkuMatch = productos.find(
// // //             (p) => normalizeStr(p.sku).replace(/\s/g, '') === searchTermWithoutSpaces
// // //         );
// // //         if (exactSkuMatch) return [exactSkuMatch];

// // //         // 2) Extraer "X plazas" / "X plaza" como token compuesto
// // //         const plazaMatches = normalizedSearchTerm.match(/\d+\s*plazas?/g) || [];
// // //         const plazasTokens = plazaMatches.map((m) => {
// // //             const num = m.match(/\d+/)[0];
// // //             return `${num} plaza${num === '1' ? '' : 's'}`;
// // //         });

// // //         // Quitar esos fragmentos del término para tokenizar el resto
// // //         let resto = normalizedSearchTerm;
// // //         plazaMatches.forEach((m) => {
// // //             resto = resto.replace(m, ' ');
// // //         });

// // //         const tokens = resto.split(' ').filter(Boolean);
// // //         const allTokens = [...tokens, ...plazasTokens];

// // //         if (allTokens.length === 0) return [];

// // //         // 3) Filtrar y puntuar relevancia
// // //         const scored = productos
// // //             .map((producto) => {
// // //                 const nombreNorm = normalizeForSearch(producto.nombre);
// // //                 const categoriaNorm = normalizeForSearch(producto.categoria);
// // //                 const subNorm = normalizeForSearch(
// // //                     producto.subcategoria ?? producto.subCategoria
// // //                 );
// // //                 const skuNorm = normalizeForSearch(producto.sku);

// // //                 const combined = `${nombreNorm} ${categoriaNorm} ${subNorm} ${skuNorm}`;

// // //                 // Todos los tokens deben aparecer en el campo combinado
// // //                 const matchesAll = allTokens.every((token) => combined.includes(token));
// // //                 if (!matchesAll) return null;

// // //                 let score = 0;

// // //                 // Bonus fuerte si el nombre contiene todos los tokens
// // //                 if (allTokens.every((token) => nombreNorm.includes(token))) score += 100;

// // //                 // Bonus si el nombre contiene "X plazas"
// // //                 plazasTokens.forEach((pt) => {
// // //                     if (nombreNorm.includes(pt)) score += 50;
// // //                 });

// // //                 // Bonus si el nombre contiene "dormitorio"
// // //                 if (nombreNorm.includes('dormitorio')) score += 20;

// // //                 // Bonus máximo si el nombre contiene la frase original completa
// // //                 if (nombreNorm.includes(normalizedSearchTerm)) score += 200;

// // //                 return { producto, score };
// // //             })
// // //             .filter(Boolean);

// // //         // 4) Ordenar por score descendente
// // //         scored.sort((a, b) => b.score - a.score);

// // //         return scored.map((s) => s.producto);
// // //     }, [productos, searchTerm]);

// // //     // --------------------------------------------------------
// // //     // Enter / Escape
// // //     // --------------------------------------------------------
// // //     const handleKeyDown = (e) => {
// // //         if (e.key === 'Enter') {
// // //             e.preventDefault();
// // //             if (!searchTerm.trim()) return;
// // //             if (filteredProductos.length === 1) {
// // //                 window.location.href = construirRutaProducto(filteredProductos[0]);
// // //             } else if (filteredProductos.length > 1) {
// // //                 window.location.href = `/busqueda?query=${encodeURIComponent(searchTerm)}`;
// // //             }
// // //         } else if (e.key === 'Escape') {
// // //             setSearchTerm('');
// // //         }
// // //     };

// // //     const thumbSize = isSmallScreen ? 80 : 60;

// // //     return (
// // //         <>
// // //             <div className={`search-bar-container ${searchTerm.trim() !== '' ? 'active' : ''}`}>
// // //                 <div className="search-bar">
// // //                     <input
// // //                         ref={inputRef}
// // //                         type="text"
// // //                         placeholder="Buscar en kamas.pe / Ctrl+K"
// // //                         value={searchTerm}
// // //                         onChange={handleSearchChange}
// // //                         onKeyDown={handleKeyDown}
// // //                     />
// // //                     <span className="material-symbols-outlined">search</span>
// // //                 </div>

// // //                 <div
// // //                     className={`search-bar-items-container ${
// // //                         searchTerm.trim() !== '' ? 'active' : ''
// // //                     }`}
// // //                 >
// // //                     <ul className="search-bar-items">
// // //                         {!productosCargados && searchTerm.trim() !== '' ? (
// // //                             <li>Cargando productos...</li>
// // //                         ) : filteredProductos.length > 0 ? (
// // //                             filteredProductos.map((producto) => {
// // //                                 const ruta = construirRutaProducto(producto);

// // //                                 return (
// // //                                     <li key={producto.sku}>
// // //                                         <a href={ruta} title={producto.nombre}>
// // //                                             <p className="text">{producto.nombre}</p>
// // //                                             <ProductThumb
// // //                                                 fotos={producto.fotos}
// // //                                                 alt={producto.nombre}
// // //                                                 size={thumbSize}
// // //                                             />
// // //                                         </a>
// // //                                     </li>
// // //                                 );
// // //                             })
// // //                         ) : (
// // //                             <li>No se encontraron productos.</li>
// // //                         )}
// // //                     </ul>
// // //                 </div>
// // //             </div>

// // //             <div
// // //                 className={`search-bar-layer ${searchTerm.trim() !== '' ? 'active' : ''}`}
// // //                 onClick={() => setSearchTerm('')}
// // //             ></div>
// // //         </>
// // //     );
// // // }

// // // export default SearchBar;

// // import { useState, useEffect, useRef, useMemo } from 'react';

// // import { cargarTodosLosProductos } from '../../../../utils/loadProductos';
// // import { construirRutaProducto, EXTENSIONES_IMAGEN } from '../../../Plantillas/Producto/Producto';

// // import './SearchBar.css';

// // // ------------------------------------------------------------
// // // Helpers
// // // ------------------------------------------------------------

// // function normalizeStr(str = '') {
// //     return String(str)
// //         .normalize('NFD')
// //         .replace(/[\u0300-\u036f]/g, '')
// //         .toLowerCase();
// // }

// // // Normaliza para búsqueda: minúsculas, sin acentos, "4plazas" -> "4 plazas", espacios colapsados
// // function normalizeForSearch(str = '') {
// //     return normalizeStr(str)
// //         .replace(/(\d)(plaza)/g, '$1 $2')
// //         .replace(/\s+/g, ' ')
// //         .trim();
// // }

// // // Genera todas las variantes de extensión para la imagen principal
// // function buildImageCandidates(fotos) {
// //     if (!fotos) return { mainImageSrc: '', fallbackSrcs: [] };

// //     let basePath = String(fotos);
// //     if (!basePath.endsWith('/')) basePath += '/';

// //     const candidates = EXTENSIONES_IMAGEN.map((ext) => `${basePath}1.${ext}`);
// //     return {
// //         mainImageSrc: candidates[0],
// //         fallbackSrcs: candidates.slice(1),
// //     };
// // }

// // // ------------------------------------------------------------
// // // Thumbnail con fallback secuencial de extensiones
// // // ------------------------------------------------------------

// // function ProductThumb({ fotos, alt, size }) {
// //     const { mainImageSrc, fallbackSrcs } = buildImageCandidates(fotos);
// //     const all = [mainImageSrc, ...fallbackSrcs].filter(Boolean);
// //     const [idx, setIdx] = useState(0);

// //     useEffect(() => {
// //         setIdx(0);
// //     }, [fotos]);

// //     if (all.length === 0 || idx >= all.length) {
// //         return (
// //             <div
// //                 className="search-thumb-placeholder"
// //                 style={{ width: size, height: size }}
// //                 aria-hidden="true"
// //             />
// //         );
// //     }

// //     return (
// //         <img
// //             src={all[idx]}
// //             alt={alt}
// //             width={size}
// //             height={size}
// //             loading="lazy"
// //             decoding="async"
// //             className="search-thumb-img"
// //             style={{ objectFit: 'cover', width: size, height: size }}
// //             onError={() => setIdx((i) => i + 1)}
// //         />
// //     );
// // }

// // // ------------------------------------------------------------
// // // Componente principal
// // // ------------------------------------------------------------

// // function SearchBar() {
// //     const [productos, setProductos] = useState([]);
// //     const [searchTerm, setSearchTerm] = useState('');
// //     const [isSmallScreen, setIsSmallScreen] = useState(window.innerWidth < 600);
// //     const [productosCargados, setProductosCargados] = useState(false);
// //     const inputRef = useRef(null);

// //     // Responsive
// //     useEffect(() => {
// //         const handleResize = () => setIsSmallScreen(window.innerWidth < 600);
// //         window.addEventListener('resize', handleResize);
// //         return () => window.removeEventListener('resize', handleResize);
// //     }, []);

// //     // Atajos de teclado (Ctrl+K / Cmd+K / "/")
// //     useEffect(() => {
// //         const handleGlobalKeyDown = (e) => {
// //             const isCtrlK = (e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k';
// //             const isSlash = e.key === '/' && !e.ctrlKey && !e.metaKey && !e.altKey;

// //             if (isCtrlK || isSlash) {
// //                 e.preventDefault();
// //                 if (inputRef.current) {
// //                     inputRef.current.focus();
// //                     inputRef.current.select();
// //                 }
// //             }
// //         };
// //         document.addEventListener('keydown', handleGlobalKeyDown);
// //         return () => document.removeEventListener('keydown', handleGlobalKeyDown);
// //     }, []);

// //     // Precarga en idle
// //     useEffect(() => {
// //         let cancelado = false;

// //         const precargar = async () => {
// //             const todos = await cargarTodosLosProductos();
// //             if (!cancelado) {
// //                 setProductos(todos);
// //                 setProductosCargados(true);
// //             }
// //         };

// //         if ('requestIdleCallback' in window) {
// //             const id = window.requestIdleCallback(precargar);
// //             return () => {
// //                 cancelado = true;
// //                 window.cancelIdleCallback(id);
// //             };
// //         }

// //         const id = setTimeout(precargar, 200);
// //         return () => {
// //             cancelado = true;
// //             clearTimeout(id);
// //         };
// //     }, []);

// //     const handleSearchChange = (e) => {
// //         setSearchTerm(e.target.value);
// //     };

// //     // --------------------------------------------------------
// //     // Filtrado estricto: SOLO nombre y SKU
// //     // --------------------------------------------------------
// //     const filteredProductos = useMemo(() => {
// //         if (searchTerm.trim() === '') return [];

// //         const normalizedSearchTerm = normalizeForSearch(searchTerm);
// //         const searchTermWithoutSpaces = normalizedSearchTerm.replace(/\s/g, '');

// //         // 1) Coincidencia exacta por SKU
// //         const exactSkuMatch = productos.find(
// //             (p) => normalizeStr(p.sku).replace(/\s/g, '') === searchTermWithoutSpaces
// //         );
// //         if (exactSkuMatch) return [exactSkuMatch];

// //         // 2) Extraer "X plazas" / "X plaza" como token compuesto
// //         const plazaMatches = normalizedSearchTerm.match(/\d+\s*plazas?/g) || [];
// //         const plazasTokens = plazaMatches.map((m) => {
// //             const num = m.match(/\d+/)[0];
// //             return `${num} plaza${num === '1' ? '' : 's'}`;
// //         });

// //         let resto = normalizedSearchTerm;
// //         plazaMatches.forEach((m) => {
// //             resto = resto.replace(m, ' ');
// //         });

// //         const tokens = resto.split(' ').filter(Boolean);
// //         const allTokens = [...tokens, ...plazasTokens];

// //         if (allTokens.length === 0) return [];

// //         // 3) Filtrar SOLO por nombre y SKU
// //         const scored = productos
// //             .map((producto) => {
// //                 const nombreNorm = normalizeForSearch(producto.nombre);
// //                 const skuNorm = normalizeForSearch(producto.sku);

// //                 const searchable = `${nombreNorm} ${skuNorm}`;

// //                 const matchesAll = allTokens.every((token) => searchable.includes(token));
// //                 if (!matchesAll) return null;

// //                 let score = 0;

// //                 // Bonus máximo si el nombre contiene la frase original completa
// //                 if (nombreNorm.includes(normalizedSearchTerm)) score += 200;

// //                 // Bonus fuerte si el nombre contiene todos los tokens
// //                 if (allTokens.every((token) => nombreNorm.includes(token))) score += 100;

// //                 // Bonus si el nombre contiene "X plazas"
// //                 plazasTokens.forEach((pt) => {
// //                     if (nombreNorm.includes(pt)) score += 50;
// //                 });

// //                 // Bonus si el nombre contiene "dormitorio"
// //                 if (nombreNorm.includes('dormitorio')) score += 20;

// //                 return { producto, score };
// //             })
// //             .filter(Boolean);

// //         // 4) Ordenar por score descendente
// //         scored.sort((a, b) => b.score - a.score);

// //         return scored.map((s) => s.producto);
// //     }, [productos, searchTerm]);

// //     // --------------------------------------------------------
// //     // Enter / Escape
// //     // --------------------------------------------------------
// //     const handleKeyDown = (e) => {
// //         if (e.key === 'Enter') {
// //             e.preventDefault();
// //             if (!searchTerm.trim()) return;
// //             if (filteredProductos.length === 1) {
// //                 window.location.href = construirRutaProducto(filteredProductos[0]);
// //             } else if (filteredProductos.length > 1) {
// //                 window.location.href = `/busqueda?query=${encodeURIComponent(searchTerm)}`;
// //             }
// //         } else if (e.key === 'Escape') {
// //             setSearchTerm('');
// //         }
// //     };

// //     const thumbSize = isSmallScreen ? 80 : 60;

// //     return (
// //         <>
// //             <div className={`search-bar-container ${searchTerm.trim() !== '' ? 'active' : ''}`}>
// //                 <div className="search-bar">
// //                     <input
// //                         ref={inputRef}
// //                         type="text"
// //                         placeholder="Buscar en kamas.pe / Ctrl+K"
// //                         value={searchTerm}
// //                         onChange={handleSearchChange}
// //                         onKeyDown={handleKeyDown}
// //                     />
// //                     <span className="material-symbols-outlined">search</span>
// //                 </div>

// //                 <div
// //                     className={`search-bar-items-container ${
// //                         searchTerm.trim() !== '' ? 'active' : ''
// //                     }`}
// //                 >
// //                     <ul className="search-bar-items">
// //                         {!productosCargados && searchTerm.trim() !== '' ? (
// //                             <li>Cargando productos...</li>
// //                         ) : filteredProductos.length > 0 ? (
// //                             filteredProductos.map((producto) => {
// //                                 const ruta = construirRutaProducto(producto);

// //                                 return (
// //                                     <li key={producto.sku}>
// //                                         <a href={ruta} title={producto.nombre}>
// //                                             <p className="text">{producto.nombre}</p>
// //                                             <ProductThumb
// //                                                 fotos={producto.fotos}
// //                                                 alt={producto.nombre}
// //                                                 size={thumbSize}
// //                                             />
// //                                         </a>
// //                                     </li>
// //                                 );
// //                             })
// //                         ) : (
// //                             <li>No se encontraron productos.</li>
// //                         )}
// //                     </ul>
// //                 </div>
// //             </div>

// //             <div
// //                 className={`search-bar-layer ${searchTerm.trim() !== '' ? 'active' : ''}`}
// //                 onClick={() => setSearchTerm('')}
// //             ></div>
// //         </>
// //     );
// // }

// // export default SearchBar;

// import { useState, useEffect, useRef, useMemo } from 'react';

// import { cargarTodosLosProductos } from '../../../../utils/loadProductos';
// import { construirRutaProducto, EXTENSIONES_IMAGEN } from '../../../Plantillas/Producto/Producto';

// import './SearchBar.css';

// // ------------------------------------------------------------
// // Helpers
// // ------------------------------------------------------------

// function normalizeStr(str = '') {
//     return String(str ?? '')
//         .normalize('NFD')
//         .replace(/[\u0300-\u036f]/g, '')
//         .toLowerCase();
// }

// // Normaliza para búsqueda: minúsculas, sin acentos, "4plazas" -> "4 plazas", espacios colapsados
// function normalizeForSearch(str = '') {
//     return normalizeStr(str)
//         .replace(/(\d)(plaza)/g, '$1 $2')
//         .replace(/\s+/g, ' ')
//         .trim();
// }

// // Un token coincide en el nombre solo si es el INICIO de una palabra
// function matchesInName(nombreNorm, token) {
//     return (' ' + nombreNorm).includes(' ' + token);
// }

// // Genera todas las variantes de extensión para la imagen principal
// function buildImageCandidates(fotos) {
//     if (!fotos) return { mainImageSrc: '', fallbackSrcs: [] };

//     let basePath = String(fotos);
//     if (!basePath.endsWith('/')) basePath += '/';

//     const candidates = EXTENSIONES_IMAGEN.map((ext) => `${basePath}1.${ext}`);
//     return {
//         mainImageSrc: candidates[0],
//         fallbackSrcs: candidates.slice(1),
//     };
// }

// // ------------------------------------------------------------
// // Thumbnail con fallback secuencial de extensiones
// // ------------------------------------------------------------

// function ProductThumb({ fotos, alt, size }) {
//     const { mainImageSrc, fallbackSrcs } = buildImageCandidates(fotos);
//     const all = [mainImageSrc, ...fallbackSrcs].filter(Boolean);
//     const [idx, setIdx] = useState(0);

//     useEffect(() => {
//         setIdx(0);
//     }, [fotos]);

//     if (all.length === 0 || idx >= all.length) {
//         return (
//             <div
//                 className="search-thumb-placeholder"
//                 style={{ width: size, height: size }}
//                 aria-hidden="true"
//             />
//         );
//     }

//     return (
//         <img
//             key={all[idx]}
//             src={all[idx]}
//             alt={alt}
//             width={size}
//             height={size}
//             loading="lazy"
//             decoding="async"
//             className="search-thumb-img"
//             style={{ objectFit: 'cover', width: size, height: size }}
//             onError={() => setIdx((i) => i + 1)}
//         />
//     );
// }

// // ------------------------------------------------------------
// // Componente principal
// // ------------------------------------------------------------

// function SearchBar() {
//     const [productos, setProductos] = useState([]);
//     const [searchTerm, setSearchTerm] = useState('');
//     const [isSmallScreen, setIsSmallScreen] = useState(window.innerWidth < 600);
//     const [productosCargados, setProductosCargados] = useState(false);
//     const inputRef = useRef(null);

//     // Responsive
//     useEffect(() => {
//         const handleResize = () => setIsSmallScreen(window.innerWidth < 600);
//         window.addEventListener('resize', handleResize);
//         return () => window.removeEventListener('resize', handleResize);
//     }, []);

//     // Atajos de teclado (Ctrl+K / Cmd+K / "/")
//     useEffect(() => {
//         const handleGlobalKeyDown = (e) => {
//             const isCtrlK = (e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k';
//             const isSlash = e.key === '/' && !e.ctrlKey && !e.metaKey && !e.altKey;

//             // No interceptar "/" si el usuario ya está escribiendo en un campo
//             const tag = (e.target?.tagName || '').toLowerCase();
//             const isTyping =
//                 tag === 'input' || tag === 'textarea' || e.target?.isContentEditable;

//             if (isCtrlK || (isSlash && !isTyping)) {
//                 e.preventDefault();
//                 if (inputRef.current) {
//                     inputRef.current.focus();
//                     inputRef.current.select();
//                 }
//             }
//         };
//         document.addEventListener('keydown', handleGlobalKeyDown);
//         return () => document.removeEventListener('keydown', handleGlobalKeyDown);
//     }, []);

//     // Precarga en idle
//     useEffect(() => {
//         let cancelado = false;

//         const precargar = async () => {
//             try {
//                 const todos = await cargarTodosLosProductos();
//                 if (!cancelado) {
//                     setProductos(Array.isArray(todos) ? todos : []);
//                     setProductosCargados(true);
//                 }
//             } catch (error) {
//                 console.error('Error cargando productos:', error);
//                 if (!cancelado) setProductosCargados(true);
//             }
//         };

//         if ('requestIdleCallback' in window) {
//             const id = window.requestIdleCallback(precargar);
//             return () => {
//                 cancelado = true;
//                 window.cancelIdleCallback(id);
//             };
//         }

//         const id = setTimeout(precargar, 200);
//         return () => {
//             cancelado = true;
//             clearTimeout(id);
//         };
//     }, []);

//     const handleSearchChange = (e) => {
//         setSearchTerm(e.target.value);
//     };

//     // --------------------------------------------------------
//     // Filtrado estricto: SOLO nombre (inicio de palabra) y SKU
//     // --------------------------------------------------------
//     const filteredProductos = useMemo(() => {
//         if (searchTerm.trim() === '') return [];

//         const normalizedSearchTerm = normalizeForSearch(searchTerm);
//         const searchTermWithoutSpaces = normalizedSearchTerm.replace(/\s/g, '');

//         // 1) Coincidencia exacta por SKU
//         const exactSkuMatch = productos.find(
//             (p) => normalizeStr(p.sku || '').replace(/\s/g, '') === searchTermWithoutSpaces
//         );
//         if (exactSkuMatch) return [exactSkuMatch];

//         // 2) Extraer "X plazas" / "X plaza" como token compuesto
//         const plazaMatches = normalizedSearchTerm.match(/\d+\s*plazas?/g) || [];
//         const plazasTokens = plazaMatches.map((m) => {
//             const num = m.match(/\d+/)[0];
//             return `${num} plaza${num === '1' ? '' : 's'}`;
//         });

//         let resto = normalizedSearchTerm;
//         plazaMatches.forEach((m) => {
//             resto = resto.replace(m, ' ');
//         });

//         const tokens = resto.split(' ').filter(Boolean);
//         const allTokens = [...tokens, ...plazasTokens];

//         if (allTokens.length === 0) return [];

//         // 3) Cada token debe estar en el NOMBRE (inicio de palabra) o en el SKU
//         const scored = productos
//             .map((producto) => {
//                 const nombreNorm = normalizeForSearch(producto.nombre || '');
//                 const skuNorm = normalizeStr(producto.sku || '').replace(/\s/g, '');

//                 const matchesAll = allTokens.every(
//                     (token) =>
//                         matchesInName(nombreNorm, token) ||
//                         (skuNorm !== '' && skuNorm.includes(token.replace(/\s/g, '')))
//                 );
//                 if (!matchesAll) return null;

//                 let score = 0;

//                 // Bonus máximo si el nombre contiene la frase original completa
//                 if (nombreNorm.includes(normalizedSearchTerm)) score += 200;

//                 // Bonus fuerte si el nombre contiene todos los tokens
//                 if (allTokens.every((token) => matchesInName(nombreNorm, token))) score += 100;

//                 // Bonus si el nombre contiene "X plazas"
//                 plazasTokens.forEach((pt) => {
//                     if (nombreNorm.includes(pt)) score += 50;
//                 });

//                 // Bonus si el nombre contiene "dormitorio"
//                 if (nombreNorm.includes('dormitorio')) score += 20;

//                 return { producto, score };
//             })
//             .filter(Boolean);

//         // 4) Ordenar por score descendente
//         scored.sort((a, b) => b.score - a.score);

//         return scored.map((s) => s.producto);
//     }, [productos, searchTerm]);

//     // --------------------------------------------------------
//     // Enter / Escape
//     // --------------------------------------------------------
//     const handleKeyDown = (e) => {
//         if (e.key === 'Enter') {
//             e.preventDefault();
//             if (!searchTerm.trim()) return;
//             if (filteredProductos.length === 1) {
//                 window.location.href = construirRutaProducto(filteredProductos[0]);
//             } else if (filteredProductos.length > 1) {
//                 window.location.href = `/busqueda?query=${encodeURIComponent(searchTerm)}`;
//             }
//         } else if (e.key === 'Escape') {
//             setSearchTerm('');
//         }
//     };

//     const thumbSize = isSmallScreen ? 80 : 60;

//     return (
//         <>
//             <div className={`search-bar-container ${searchTerm.trim() !== '' ? 'active' : ''}`}>
//                 <div className="search-bar">
//                     <input
//                         ref={inputRef}
//                         type="text"
//                         placeholder="Buscar en kamas.pe / Ctrl+K"
//                         value={searchTerm}
//                         onChange={handleSearchChange}
//                         onKeyDown={handleKeyDown}
//                     />
//                     <span className="material-symbols-outlined">search</span>
//                 </div>

//                 <div
//                     className={`search-bar-items-container ${
//                         searchTerm.trim() !== '' ? 'active' : ''
//                     }`}
//                 >
//                     <ul className="search-bar-items">
//                         {!productosCargados && searchTerm.trim() !== '' ? (
//                             <li>Cargando productos...</li>
//                         ) : filteredProductos.length > 0 ? (
//                             filteredProductos.map((producto) => {
//                                 const ruta = construirRutaProducto(producto);

//                                 return (
//                                     <li key={producto.sku}>
//                                         <a href={ruta} title={producto.nombre}>
//                                             <p className="text">{producto.nombre}</p>
//                                             <ProductThumb
//                                                 fotos={producto.fotos}
//                                                 alt={producto.nombre}
//                                                 size={thumbSize}
//                                             />
//                                         </a>
//                                     </li>
//                                 );
//                             })
//                         ) : (
//                             <li>No se encontraron productos.</li>
//                         )}
//                     </ul>
//                 </div>
//             </div>

//             <div
//                 className={`search-bar-layer ${searchTerm.trim() !== '' ? 'active' : ''}`}
//                 onClick={() => setSearchTerm('')}
//             ></div>
//         </>
//     );
// }

// export default SearchBar;

import { useState, useEffect, useRef, useMemo } from 'react';

import { cargarTodosLosProductos } from '../../../../utils/loadProductos';
import { buscarProductos } from '../../../../utils/buscarProductos';
import { construirRutaProducto, EXTENSIONES_IMAGEN } from '../../../Plantillas/Producto/Producto';

import './SearchBar.css';

// ------------------------------------------------------------
// Helpers
// ------------------------------------------------------------

// Genera todas las variantes de extensión para la imagen principal
function buildImageCandidates(fotos) {
    if (!fotos) return [];

    let basePath = String(fotos);
    if (!basePath.endsWith('/')) basePath += '/';

    return EXTENSIONES_IMAGEN.map((ext) => `${basePath}1.${ext}`);
}

// ------------------------------------------------------------
// Thumbnail con fallback secuencial de extensiones
// ------------------------------------------------------------

function ProductThumb({ fotos, alt, size }) {
    const all = useMemo(() => buildImageCandidates(fotos), [fotos]);
    const [idx, setIdx] = useState(0);

    useEffect(() => {
        setIdx(0);
    }, [fotos]);

    if (all.length === 0 || idx >= all.length) {
        return (
            <div
                className="search-thumb-placeholder"
                style={{ width: size, height: size }}
                aria-hidden="true"
            />
        );
    }

    return (
        <img
            key={all[idx]}
            src={all[idx]}
            alt={alt}
            width={size}
            height={size}
            loading="lazy"
            decoding="async"
            className="search-thumb-img"
            style={{ objectFit: 'cover', width: size, height: size }}
            onError={() => setIdx((i) => i + 1)}
        />
    );
}

// ------------------------------------------------------------
// Componente principal
// ------------------------------------------------------------

function SearchBar() {
    const [productos, setProductos] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [isSmallScreen, setIsSmallScreen] = useState(window.innerWidth < 600);
    const [productosCargados, setProductosCargados] = useState(false);
    const inputRef = useRef(null);

    // Responsive
    useEffect(() => {
        const handleResize = () => setIsSmallScreen(window.innerWidth < 600);
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    // Atajos de teclado (Ctrl+K / Cmd+K / "/")
    // Nota: Header renderiza 2 SearchBar (tablet y suelta); solo enfocamos el visible.
    useEffect(() => {
        const handleGlobalKeyDown = (e) => {
            const isCtrlK = (e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k';
            const isSlash = e.key === '/' && !e.ctrlKey && !e.metaKey && !e.altKey;

            const tag = (e.target?.tagName || '').toLowerCase();
            const isTyping =
                tag === 'input' || tag === 'textarea' || e.target?.isContentEditable;

            if (isCtrlK || (isSlash && !isTyping)) {
                const input = inputRef.current;
                // offsetParent === null -> el input está oculto (display:none)
                if (!input || input.offsetParent === null) return;

                e.preventDefault();
                input.focus();
                input.select();
            }
        };
        document.addEventListener('keydown', handleGlobalKeyDown);
        return () => document.removeEventListener('keydown', handleGlobalKeyDown);
    }, []);

    // Precarga en idle
    useEffect(() => {
        let cancelado = false;

        const precargar = async () => {
            try {
                const todos = await cargarTodosLosProductos();
                if (!cancelado) {
                    setProductos(Array.isArray(todos) ? todos : []);
                    setProductosCargados(true);
                }
            } catch (error) {
                console.error('Error cargando productos:', error);
                if (!cancelado) setProductosCargados(true);
            }
        };

        if ('requestIdleCallback' in window) {
            const id = window.requestIdleCallback(precargar);
            return () => {
                cancelado = true;
                window.cancelIdleCallback(id);
            };
        }

        const id = setTimeout(precargar, 200);
        return () => {
            cancelado = true;
            clearTimeout(id);
        };
    }, []);

    const handleSearchChange = (e) => {
        setSearchTerm(e.target.value);
    };

    // Filtrado: misma lógica que la página /busqueda (solo nombre y SKU).
    // Cambia prefixUltimo a true si quieres autocompletar la última palabra
    // mientras se escribe ("dormit" -> "dormitorio").
    const filteredProductos = useMemo(
        () => buscarProductos(productos, searchTerm, { prefixUltimo: false }),
        [productos, searchTerm]
    );

    // Enter / Escape
    const handleKeyDown = (e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            if (!searchTerm.trim()) return;
            if (filteredProductos.length === 1) {
                window.location.href = construirRutaProducto(filteredProductos[0]);
            } else if (filteredProductos.length > 1) {
                window.location.href = `/busqueda?query=${encodeURIComponent(searchTerm)}`;
            }
        } else if (e.key === 'Escape') {
            setSearchTerm('');
        }
    };

    const thumbSize = isSmallScreen ? 80 : 60;
    const hayBusqueda = searchTerm.trim() !== '';

    return (
        <>
            <div className={`search-bar-container ${hayBusqueda ? 'active' : ''}`}>
                <div className="search-bar">
                    <input
                        ref={inputRef}
                        type="text"
                        placeholder="Buscar en kamas.pe / Ctrl+K"
                        value={searchTerm}
                        onChange={handleSearchChange}
                        onKeyDown={handleKeyDown}
                    />
                    <span className="material-symbols-outlined">search</span>
                </div>

                <div className={`search-bar-items-container ${hayBusqueda ? 'active' : ''}`}>
                    <ul className="search-bar-items">
                        {!productosCargados && hayBusqueda ? (
                            <li>Cargando productos...</li>
                        ) : filteredProductos.length > 0 ? (
                            filteredProductos.map((producto, index) => {
                                const ruta = construirRutaProducto(producto);

                                return (
                                    // key única aunque haya SKUs repetidos
                                    <li key={`${producto.sku}-${index}`}>
                                        <a href={ruta} title={producto.nombre}>
                                            <p className="text">{producto.nombre}</p>
                                            <ProductThumb
                                                fotos={producto.fotos}
                                                alt={producto.nombre}
                                                size={thumbSize}
                                            />
                                        </a>
                                    </li>
                                );
                            })
                        ) : (
                            <li>No se encontraron productos.</li>
                        )}
                    </ul>
                </div>
            </div>

            <div
                className={`search-bar-layer ${hayBusqueda ? 'active' : ''}`}
                onClick={() => setSearchTerm('')}
            ></div>
        </>
    );
}

export default SearchBar;
