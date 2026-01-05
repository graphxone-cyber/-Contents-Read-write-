export function priceUploadCents(sec: number) {
  return sec <= 30 ? 500 : 500 + Math.ceil((sec - 30) / 5) * 100;
}
export function priceDownloadCents(sec: number, isPremium: boolean) {
  return isPremium ? 0 : 2 * priceUploadCents(sec);
}
