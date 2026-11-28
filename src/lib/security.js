export const SecurityService = {
  sanitizeText(input, maxLength = 80) {
    if (typeof input !== 'string') return '';
    return input
      .replace(/[<>&"'`/]/g, (char) => {
        const map = {
          '<': '&lt;',
          '>': '&gt;',
          '&': '&amp;',
          '"': '&quot;',
          "'": '&#x27;',
          '`': '&#x60;',
          '/': '&#x2F;',
        };
        return map[char] || '';
      })
      .replace(/[\u0000-\u001F\u007F-\u009F]/g, '')
      .trim()
      .slice(0, maxLength);
  },

  validateGuestName(rawName) {
    const cleaned = this.sanitizeText(rawName, 50);
    if (cleaned.length < 2) {
      return { valid: false, error: 'Please enter at least 2 characters for your name.' };
    }
    if (!/^[a-zA-Z0-9\s.\-']+$/.test(rawName.trim())) {
      return { valid: false, error: 'Name contains unsupported special characters.' };
    }
    return { valid: true, value: cleaned };
  },

  validateDate(dateStr) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) return false;
    const parsed = new Date(dateStr);
    return !Number.isNaN(parsed.getTime());
  },

  formatCurrency(amount) {
    const safeNum = Number.isFinite(Number(amount)) ? Number(amount) : 0;
    return `₱${safeNum.toLocaleString('en-PH', {
      minimumFractionDigits: safeNum % 1 === 0 ? 0 : 2,
      maximumFractionDigits: 2,
    })}`;
  },
};

/**
 * ============================================================================
 * 2. DOMAIN DATA & CONSTANTS (src/data/mockDatabase.js)
 * ============================================================================
 */
