import parse from "./parse";

test('парсит строку с пробелом после запятой', () => {
  const result = parse('51.50851, -0.12572');
  expect(result).toEqual(['51.50851', '-0.12572']);
});

test('парсит строку без пробела после запятой', () => {
  const result = parse('51.50851,-0.12572');
  expect(result).toEqual(['51.50851', '-0.12572']);
});

test('парсит строку с квадратными скобками', () => {
  const result = parse('[51.50851, -0.12572]');
  expect(result).toEqual(['51.50851', '-0.12572']);
});

test('выбрасывает ошибку при неверном формате - нет запятой', () => {
  expect(() => parse('51.50851 -0.12572')).toThrow('Invalid format');
});

test('выбрасывает ошибку при неверном формате - одно число', () => {
  expect(() => parse('51.50851')).toThrow('Invalid format');
});

test('выбрасывает ошибку при неверном формате - три числа', () => {
  expect(() => parse('51.50851, -0.12572, 10')).toThrow('Invalid format');
});

test('выбрасывает ошибку при неверном формате - буквы вместо чисел', () => {
  expect(() => parse('51.50851, abc')).toThrow('Invalid format');
});

test('выбрасывает ошибку при пустой строке', () => {
  expect(() => parse('')).toThrow('Invalid format');
});

test('выбрасывает ошибку при не закрытой скобке', () => {
  expect(() => parse('[51.50851, -0.12572')).toThrow('Invalid format');
});

test('выбрасывает ошибку при не открытой скобке', () => {
  expect(() => parse('51.50851, -0.12572]')).toThrow('Invalid format');
});
