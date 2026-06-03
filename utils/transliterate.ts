const latToCyrMap: Record<string, string> = {
  'a': 'а', 'A': 'А',
  'b': 'б', 'B': 'Б',
  'v': 'в', 'V': 'В',
  'g': 'г', 'G': 'Г',
  'd': 'д', 'D': 'Д',
  'đ': 'ђ', 'Đ': 'Ђ',
  'e': 'е', 'E': 'Е',
  'ž': 'ж', 'Ž': 'Ж',
  'z': 'з', 'Z': 'З',
  'i': 'и', 'I': 'И',
  'j': 'ј', 'J': 'Ј',
  'k': 'к', 'K': 'К',
  'l': 'л', 'L': 'Л',
  'm': 'м', 'M': 'М',
  'n': 'н', 'N': 'Н',
  'o': 'о', 'O': 'О',
  'p': 'п', 'P': 'П',
  'r': 'р', 'R': 'Р',
  's': 'с', 'S': 'С',
  't': 'т', 'T': 'Т',
  'ć': 'ћ', 'Ć': 'Ћ',
  'u': 'у', 'U': 'У',
  'f': 'ф', 'F': 'Ф',
  'h': 'х', 'H': 'Х',
  'c': 'ц', 'C': 'Ц',
  'č': 'ч', 'Č': 'Ч',
  'š': 'ш', 'Š': 'Ш'
};

export function toCyrillic(text: string): string {
  if (!text) return '';
  let result = text;

  // Replace digraphs first (ordering by complexity to avoid partial matches)
  result = result.replace(/dž/g, 'џ')
                 .replace(/Dž/g, 'Џ')
                 .replace(/DŽ/g, 'Џ')
                 .replace(/lj/g, 'љ')
                 .replace(/Lj/g, 'Љ')
                 .replace(/LJ/g, 'Љ')
                 .replace(/nj/g, 'њ')
                 .replace(/Nj/g, 'Њ')
                 .replace(/NJ/g, 'Њ');

  // Replace single characters
  return result.split('').map(char => {
    return latToCyrMap[char] !== undefined ? latToCyrMap[char] : char;
  }).join('');
}
