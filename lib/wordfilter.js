// Starter list. Add your own words, including Sinhala and Tamil words written in English letters.
const BLOCKED = [
    "fuck", "shit", "bitch", "porn", "horny", "slut", "whore", "cunt", "pussy", "asshole", "bastard",
    "dickhead", "nigger", "nigga", "faggot", "retard", "rape", "rapist", "nude", "nudes", "xxx", "blowjob", "cumshot",
  ];
  const re = new RegExp(`\\b(${BLOCKED.join("|")})(s|es|ed|ing|er|ers|y)?\\b`, "i");
  const LEET = { "@": "a", "4": "a", "0": "o", "1": "i", "!": "i", "3": "e", "$": "s", "5": "s", "7": "t" };
  
  export function findBlockedWord(text) {
    const plain = String(text).toLowerCase();
    const leet = plain.replace(/[@4013!$57]/g, (c) => LEET[c]);
    return (plain.match(re) || leet.match(re) || [])[1] || null;
  }
  
  export function findRuleViolation(text) {
    const t = String(text);
    if (/(https?:\/\/|www\.)\S+/i.test(t) || /\b[a-z0-9-]+\.(com|net|org|io|lk|xyz|ru|cn|info|biz|shop)\b/i.test(t)) return "Contains a link";
    if (/[\w.+-]+@[\w-]+\.[\w.]+/.test(t)) return "Contains an email address";
    if (/(\+?\d[\s-]?){9,}/.test(t)) return "Contains a phone number";
    return null;
  }