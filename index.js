const telegram = require('./telegram.js');
const concursos = require('./concursos.js');

async function main() {
  const concursosData = await concursos.getConcursos();
  await telegram.sendConcursos(process.env.CHANNEL_ID, concursosData);
}

main();
