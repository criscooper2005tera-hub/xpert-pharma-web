// Tiempo de vida de la caché: 24 horas (en milisegundos)
const CACHE_TTL_MS = 24 * 60 * 60 * 1000;

interface CacheItem<T> {
    data: T;
    timestamp: number;
}

/**
 * Realiza una petición fetch estándar pero guarda el resultado en localStorage.
 * Si ya existe una entrada guardada de hace menos de 24 horas, la devuelve instantáneamente.
 * 
 * @param url La URL de la petición (se usa como clave en el caché local)
 * @param isText Si la respuesta esperada es texto plano o un archivo HTML, en vez de un JSON.
 * @param options Opciones adicionales para el fetch nativo.
 */
export async function fetchWithCache<T>(url: string, isText = false, options?: RequestInit): Promise<T> {
    const cacheKey = `xp_cache_${url}`;

    // 1. Intentar recuperar desde el almacenamiento local
    try {
        const cachedString = localStorage.getItem(cacheKey);
        if (cachedString) {
            const cachedItem: CacheItem<T> = JSON.parse(cachedString);

            // Verificar si la caché ha caducado (más antigua que 24h)
            const now = Date.now();
            if (now - cachedItem.timestamp < CACHE_TTL_MS) {
                // Console.log útil para debuggear, puedes comentarlo en producción
                // console.log(`[CACHE HIT] Sirviendo instantáneamente desde local: ${url}`);
                return cachedItem.data;
            } else {
                // Caché caducada, la borramos
                localStorage.removeItem(cacheKey);
            }
        }
    } catch (e) {
        console.warn('Error accediendo al localStorage', e);
    }

    // 2. Si no hay caché válido, hacer la petición real
    // console.log(`[CACHE MISS] Realizando petición de red real: ${url}`);
    const response = await fetch(url, options);

    if (!response.ok) {
        throw new Error(`HTTP Error: ${response.status} en ${url}`);
    }

    // Procesar la respuesta como JSON o Text
    const responseData = isText ? await response.text() as unknown as T : await response.json() as T;

    // 3. Guardar la respuesta en localStorage para futuras visitas
    try {
        const cacheItem: CacheItem<T> = {
            data: responseData,
            timestamp: Date.now()
        };
        localStorage.setItem(cacheKey, JSON.stringify(cacheItem));
    } catch (e) {
        // Puede fallar si localStorage esta lleno, lo ignoramos para que no rompa la UI
        console.warn('No se pudo guardar la respuesta en localStorage (probablemente lleno)', e);
    }

    return responseData;
}
