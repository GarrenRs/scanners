export function isValidUrl(text: string): boolean {
  try {
    const urlPattern = /^(https?:\/\/)?([\da-z.-]+)\.([a-z.]{2,6})([/\w .-]*)*\/?$/i;
    if (urlPattern.test(text)) {
      return true;
    }
    new URL(text);
    return true;
  } catch {
    return false;
  }
}

export function formatBarcodeType(type: string): string {
  const typeMap: Record<string, string> = {
    qr: "QR Code",
    ean13: "EAN-13",
    ean8: "EAN-8",
    upc_a: "UPC-A",
    upc_e: "UPC-E",
    code128: "Code 128",
    code39: "Code 39",
    code93: "Code 93",
    codabar: "Codabar",
    itf14: "ITF-14",
    pdf417: "PDF417",
    aztec: "Aztec",
    datamatrix: "Data Matrix",
    interleaved2of5: "Interleaved 2 of 5",
  };
  
  const formatted = typeMap[type.toLowerCase()];
  if (formatted) {
    return formatted;
  }
  
  return type.replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
}

export function ensureHttps(url: string): string {
  if (!url.startsWith("http://") && !url.startsWith("https://")) {
    return `https://${url}`;
  }
  return url;
}
