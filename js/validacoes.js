export const valorValido = (valor) => {
  const numero = parseFloat(valor);
  return !isNaN(numero) && numero > 0;
};
