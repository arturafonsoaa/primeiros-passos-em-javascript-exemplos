const duracao = 3725;
const sobraDasHoras = duracao % 3600;
const horas = (duracao - sobraDasHoras) / 3600;
const segundos = sobraDasHoras % 60;
const minutos = (sobraDasHoras - segundos) / 60;
console.log(`${duracao} segundos =`,
  `${horas} h, ${minutos} min e ${segundos} s`);
