export const sanitizeSingleLineText = (text: string) =>
  text.replace(/[\r\n]+/g, " ").trim();