/** Replace line breaks with spaces and collapse whitespace. */
export const removeLineBreaks = (text: string): string => {
  return text.replace(/(\r\n|\n|\r)/gm, ' ').replace(/\s+/g, ' ');
};
