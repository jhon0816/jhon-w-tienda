import { WHATSAPP_NUMBER } from '../data/brand';

export function formatCOP(value) {
  return new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);
}

export function buildWhatsAppCheckoutUrl(cart, cartTotalStr) {
  const itemsText = cart
    .map((item, index) => {
      const sizeText = item.product.category === 'Accesorios' ? 'Unica' : item.size;
      return `${index + 1}. ${item.product.name} (Talla: ${sizeText}) x${item.quantity} - ${item.product.priceStr}`;
    })
    .join('\n');

  const message = `Hola Jwayner Studios, quiero realizar este pedido:

DETALLE DEL PEDIDO:
${itemsText}

TOTAL: ${cartTotalStr} COP
ENVIO: Gratis en Cali, Colombia
PAGO: Contra entrega / Transferencia bancaria

Por favor indiquenme los pasos para completar mis datos de envio.`;

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
