import type { BookingQuery } from "@/types/hotel";

export function formatCurrency(amount: number, currency = "ARS"): string {
  try {
    return new Intl.NumberFormat("es-AR", {
      style: "currency",
      currency,
      maximumFractionDigits: 0,
    }).format(amount);
  } catch {
    return `${currency} ${amount.toLocaleString("es-AR")}`;
  }
}

export function formatDateAR(isoDate: string): string {
  if (!isoDate) return "";
  const [year, month, day] = isoDate.split("-");
  if (!year || !month || !day) return isoDate;
  return `${day}/${month}/${year}`;
}

export function buildWhatsAppUrl(
  whatsappNumber: string,
  options?: {
    roomName?: string;
    booking?: BookingQuery;
    customMessage?: string;
  }
): string {
  const cleanNumber = whatsappNumber.replace(/\D/g, "");
  let message = "Hola, me gustaría consultar disponibilidad en Hotel 3 Reyes.";

  if (options?.customMessage) {
    message = options.customMessage;
  } else if (options?.roomName && options?.booking?.checkIn && options?.booking?.checkOut) {
    message = `Hola, quiero consultar disponibilidad para *${options.roomName}* del ${formatDateAR(
      options.booking.checkIn
    )} al ${formatDateAR(options.booking.checkOut)} para ${options.booking.guests} ${
      options.booking.guests === 1 ? "huésped" : "huéspedes"
    }.`;
  } else if (options?.roomName) {
    message = `Hola, me interesa consultar disponibilidad y tarifa para la habitación *${options.roomName}* en Hotel 3 Reyes.`;
  } else if (options?.booking?.checkIn && options?.booking?.checkOut) {
    message = `Hola, quiero consultar disponibilidad en Hotel 3 Reyes del ${formatDateAR(
      options.booking.checkIn
    )} al ${formatDateAR(options.booking.checkOut)} para ${options.booking.guests} ${
      options.booking.guests === 1 ? "huésped" : "huéspedes"
    }.`;
  }

  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)+/g, "");
}
