const ALPHABET_SIZE = 26;
const FIRST_CODE = 'a'.charCodeAt(0);

/**
 * Finds the first character that occurs in the string exactly once.
 * Time O(n), extra space O(1).
 *
 * @param {string} s string of lowercase English letters
 * @return {number} index of that character, or -1 if there is none
 */
function firstUniqChar(s) {
  const counts = new Array(ALPHABET_SIZE).fill(0);

  for (let index = 0; index < s.length; index += 1) {
    counts[s.charCodeAt(index) - FIRST_CODE] += 1;
  }

  for (let index = 0; index < s.length; index += 1) {
    if (counts[s.charCodeAt(index) - FIRST_CODE] === 1) {
      return index;
    }
  }

  return -1;
}

module.exports = firstUniqChar;
