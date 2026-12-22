let cachePromise = null;

const fetchJSON = async (url) => {
    const res = await fetch(url);
    if (!res.ok) {
        throw new Error(`HTTP ${res.status} en ${url}`);
    }
    const contentType = res.headers.get('content-type') || '';
    if (!contentType.includes('application/json')) {
        throw new Error(`Respuesta no-JSON en ${url} (content-type: ${contentType})`);
    }
    return res.json();
};

const recolectar = async (url, depth = 0) => {
    if (depth > 5) {
        return [];
    }

    let data;
    try {
        data = await fetchJSON(url);
    } catch (err) {
        console.error(`❌ Error cargando ${url}:`, err.message);
        return [];
    }

    if (Array.isArray(data.productos)) {
        return data.productos;
    }

    if (Array.isArray(data.files)) {
        const resultados = await Promise.allSettled(
            data.files.map((hijo) => recolectar(hijo, depth + 1))
        );
        return resultados
            .filter((r) => r.status === 'fulfilled')
            .flatMap((r) => r.value);
    }
    return [];
};

export const cargarTodosLosProductos = () => {
    if (!cachePromise) {
        cachePromise = recolectar('/assets/json/manifest.json')
            .then((productos) => {
                return productos;
            })
            .catch((err) => {
                cachePromise = null;
                return [];
            });
    }
    return cachePromise;
};

export const resetProductosCache = () => {
    cachePromise = null;
};
