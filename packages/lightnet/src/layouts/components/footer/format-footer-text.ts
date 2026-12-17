export const formatFooterText = (
  text: string,
  currentYear = new Date().getFullYear(),
) => {
  return text.replaceAll("{{year}}", String(currentYear))
}
