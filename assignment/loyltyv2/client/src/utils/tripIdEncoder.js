/**
 * Trip ID Encoder/Decoder
 * Encodes UUIDs to shorter base64url strings for cleaner URLs
 */

/**
 * Encode a UUID to a shorter base64url string
 * @param {string} tripId - UUID string
 * @returns {string} Encoded trip ID
 */
export function encodeTripId(tripId) {
  if (!tripId) return '';
  
  try {
    // Remove dashes from UUID and convert to base64url
    const uuidWithoutDashes = tripId.replace(/-/g, '');
    // Convert hex to bytes
    const bytes = [];
    for (let i = 0; i < uuidWithoutDashes.length; i += 2) {
      bytes.push(parseInt(uuidWithoutDashes.substring(i, i + 2), 16));
    }
    // Convert to base64url (URL-safe base64)
    const base64 = btoa(String.fromCharCode(...bytes))
      .replace(/\+/g, '-')
      .replace(/\//g, '_')
      .replace(/=/g, '');
    return base64;
  } catch (error) {
    console.error('Error encoding trip ID:', error);
    return tripId; // Return original if encoding fails
  }
}

/**
 * Decode a base64url string back to UUID
 * @param {string} encodedId - Encoded trip ID
 * @returns {string} Decoded UUID
 */
export function decodeTripId(encodedId) {
  if (!encodedId) return '';
  
  try {
    // Convert base64url back to base64
    let base64 = encodedId
      .replace(/-/g, '+')
      .replace(/_/g, '/');
    
    // Add padding if needed
    while (base64.length % 4) {
      base64 += '=';
    }
    
    // Decode base64 to bytes
    const binaryString = atob(base64);
    const bytes = [];
    for (let i = 0; i < binaryString.length; i++) {
      bytes.push(binaryString.charCodeAt(i));
    }
    
    // Convert bytes to hex
    let hex = '';
    for (let i = 0; i < bytes.length; i++) {
      const hexByte = bytes[i].toString(16).padStart(2, '0');
      hex += hexByte;
    }
    
    // Format as UUID
    return `${hex.substring(0, 8)}-${hex.substring(8, 12)}-${hex.substring(12, 16)}-${hex.substring(16, 20)}-${hex.substring(20, 32)}`;
  } catch (error) {
    console.error('Error decoding trip ID:', error);
    // If decoding fails, assume it's already a UUID and return as-is
    return encodedId;
  }
}

