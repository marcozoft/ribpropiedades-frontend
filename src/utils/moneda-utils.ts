/**
 * Convierte el valor de `moneda` que envía el backend en la etiqueta que se muestra en el front.
 *
 * El backend envía "U$S" para dólares y "$" para pesos argentinos.
 * Para dólares se mantiene la etiqueta histórica del sitio, "U$D".
 */
export const formatMoneda = (moneda?: string | null): string => {
   const valor = (moneda ?? '').trim().toUpperCase();

   if (['U$S', 'U$D', 'USD', 'US$'].includes(valor)) return 'U$D';
   if (['$', 'ARS', 'AR$'].includes(valor)) return '$';

   // Sin dato: se conserva el comportamiento anterior (dólares)
   if (valor === '') return 'U$D';

   return moneda!.trim();
}
