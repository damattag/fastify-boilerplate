export function validateCpf(input: string): boolean {
  const cpf = input.replace(/\D/g, '');

  if (cpf.length !== 11) return false;

  if (/^(\d)\1{10}$/.test(cpf)) return false;

  const digits = cpf.split('').map(Number);

  let sum1 = 0;
  for (let i = 0; i < 9; i++) {
    sum1 += digits[i] * (10 - i);
  }

  let d1 = 11 - (sum1 % 11);
  if (d1 >= 10) d1 = 0;
  if (digits[9] !== d1) return false;

  let sum2 = 0;
  for (let i = 0; i < 10; i++) {
    sum2 += digits[i] * (11 - i);
  }

  let d2 = 11 - (sum2 % 11);
  if (d2 >= 10) d2 = 0;
  if (digits[10] !== d2) return false;

  return true;
}

export function validateCnpj(input: string): boolean {
  if (typeof input !== 'string') return false;

  const cnpj = input.replace(/\D/g, '');

  if (cnpj.length !== 14) return false;

  if (/^(\d)\1{13}$/.test(cnpj)) return false;

  const digits = cnpj.split('').map(Number);

  const weights1 = [5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2];
  let sum1 = 0;
  for (let i = 0; i < 12; i++) {
    sum1 += digits[i] * weights1[i];
  }

  let d1 = sum1 % 11;
  d1 = d1 < 2 ? 0 : 11 - d1;
  if (digits[12] !== d1) return false;

  const weights2 = [6, 5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2];
  let sum2 = 0;
  for (let i = 0; i < 13; i++) {
    sum2 += digits[i] * weights2[i];
  }

  let d2 = sum2 % 11;
  d2 = d2 < 2 ? 0 : 11 - d2;
  if (digits[13] !== d2) return false;

  return true;
}
