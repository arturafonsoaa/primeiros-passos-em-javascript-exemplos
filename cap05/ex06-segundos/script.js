// Converte uma duração em segundos para horas, minutos e
// segundos.

const duracao = 3725;

// Horas: o resto da divisão por 3600 é o que não chega a
// formar uma hora; tirando esse resto, a divisão é exata.
const sobraDasHoras = duracao % 3600;
const horas = (duracao - sobraDasHoras) / 3600;

// Minutos e segundos: a mesma ideia, com a sobra das horas
// e 60 no lugar de 3600.
const segundos = sobraDasHoras % 60;
const minutos = (sobraDasHoras - segundos) / 60;

console.log(`${duracao} segundos =`,
  `${horas} h, ${minutos} min e ${segundos} s`);
