// src/utils/buscarProductos.js
// Lógica de búsqueda ÚNICA, usada por SearchBar y por la página /busqueda.
// Filtra SOLO por nombre (palabras completas) y SKU.

export function normalizeStr(str = '') {
    return String(str ?? '')
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLowerCase();
}

// Minúsculas, sin acentos, sin signos, "4plazas" -> "4 plazas", espacios colapsados
export function normalizeForSearch(str = '') {
    return normalizeStr(str)
        .replace(/(\d)(plaza)/g, '$1 $2')
        .replace(/[^a-z0-9\s]/g, ' ')
        .replace(/\s+/g, ' ')
        .trim();
}

// SKU compacto: solo letras y números
function compactSku(sku = '') {
    return normalizeStr(sku).replace(/[^a-z0-9]/g, '');
}

// ¿La palabra del nombre coincide con el token? (admite singular/plural)
function palabraCoincide(word, token, permitirPrefijo) {
    if (word === token) return true;
    if (word === token + 's' || word === token + 'es') return true;
    if (token === word + 's' || token === word + 'es') return true;
    if (permitirPrefijo && token.length >= 2 && word.startsWith(token)) return true;
    return false;
}

/**
 * @param {Array} productos
 * @param {string} query
 * @param {{ prefixUltimo?: boolean }} opciones
 *   prefixUltimo: si es true, la ÚLTIMA palabra escrita puede coincidir por prefijo
 *   (útil para autocompletar mientras se escribe: "dormit" -> "dormitorio").
 */
export function buscarProductos(productos, query, { prefixUltimo = false } = {}) {
    if (!Array.isArray(productos) || !query || !query.trim()) return [];

    const normalizedQuery = normalizeForSearch(query);
    if (!normalizedQuery) return [];

    const queryCompacta = normalizedQuery.replace(/\s/g, '');

    // 1) Coincidencia exacta por SKU
    const exactSku = productos.filter((p) => compactSku(p.sku) === queryCompacta && queryCompacta);
    if (exactSku.length > 0) return exactSku;

    // 2) Tokens: "X plazas" como token compuesto
    const plazaMatches = normalizedQuery.match(/\d+\s*plazas?/g) || [];
    const plazasTokens = plazaMatches.map((m) => {
        const num = m.match(/\d+/)[0];
        return `${num} plaza${num === '1' ? '' : 's'}`;
    });

    let resto = normalizedQuery;
    plazaMatches.forEach((m) => {
        resto = resto.replace(m, ' ');
    });

    const ultimaPalabra = normalizedQuery.split(' ').pop();
    const tokens = resto
        .split(' ')
        .filter(Boolean)
        .map((text) => ({
            text,
            prefix: prefixUltimo && text === ultimaPalabra,
        }));

    if (tokens.length === 0 && plazasTokens.length === 0) return [];

    // 3) Filtrar y puntuar
    const scored = [];

    for (const producto of productos) {
        const nombreNorm = normalizeForSearch(producto.nombre || '');
        const words = nombreNorm.split(' ').filter(Boolean);
        const nombreConEspacios = ` ${nombreNorm} `;
        const skuCompacto = compactSku(producto.sku);

        const tokenEnNombre = (t) => words.some((w) => palabraCoincide(w, t.text, t.prefix));
        const tokenEnSku = (t) =>
            skuCompacto !== '' &&
            (skuCompacto === t.text ||
                // fragmentos de SKU: solo si parecen código (llevan dígitos)
                (t.text.length >= 3 && /\d/.test(t.text) && skuCompacto.includes(t.text)));

        const plazasOk = plazasTokens.every((pt) => nombreConEspacios.includes(` ${pt} `));
        if (!plazasOk) continue;

        const tokensOk = tokens.every((t) => tokenEnNombre(t) || tokenEnSku(t));
        if (!tokensOk) continue;

        let score = 0;

        // Frase completa en el nombre
        if (nombreConEspacios.includes(` ${normalizedQuery} `)) score += 200;

        // Todos los tokens en el nombre (no solo en el SKU)
        if (tokens.every(tokenEnNombre)) score += 100;

        // "X plazas" en el nombre
        score += plazasTokens.length * 50;

        // Preferir dormitorios
        if (words.includes('dormitorio') || words.includes('dormitorios')) score += 20;

        scored.push({ producto, score });
    }

    scored.sort((a, b) => b.score - a.score);
    return scored.map((s) => s.producto);
}
