const inr = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

/** 57900 -> "₹57,900", 123456 -> "₹1,23,456" */
export function formatINR(amount: number): string {
  return inr.format(Math.round(amount));
}

/** "AC cabin" stays as is, "Sun deck" -> "sun deck", "Motor yacht" -> "motor yacht" */
export function lowerFirst(text: string): string {
  if (text.length > 1 && text[1] === text[1].toUpperCase() && text[1] !== text[1].toLowerCase()) {
    return text;
  }
  return text.charAt(0).toLowerCase() + text.slice(1);
}

export function whatsappLink(number: string, message?: string): string {
  const base = `https://wa.me/${number}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}
