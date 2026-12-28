// Devolve true se o ano é bissexto.
function ehBissexto(ano) {
  const divisivelPor4 = ano % 4 === 0;
  const divisivelPor100 = ano % 100 === 0;
  const divisivelPor400 = ano % 400 === 0;
  return (divisivelPor4 && !divisivelPor100) || divisivelPor400;
}

// Quantos dias tem um mês, de 1 a 12, num ano.
function contarDiasDoMes(mes, ano) {
  if (mes === 2 && ehBissexto(ano)) {
    return 29;
  } else if (mes === 2) {
    return 28;
  } else if (mes === 4 || mes === 6 || mes === 9 || mes === 11) {
    return 30;
  } else {
    return 31;
  }
}

// Quantos dias tem um ano: a soma dos doze meses.
function contarDiasDoAno(ano) {
  let dias = 0;
  for (let mes = 1; mes <= 12; mes++) {
    dias += contarDiasDoMes(mes, ano);
  }
  return dias;
}
