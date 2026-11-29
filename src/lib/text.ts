// Service names are stored in sentence case ("Grading & runoff"). Used inside a
// sentence they lose the leading capital, unless they start with a proper noun.
const PROPER_START = /^(French|Root Re-Router)\b/;
export const midSentence = (name: string) => (PROPER_START.test(name) ? name : name.charAt(0).toLowerCase() + name.slice(1));
