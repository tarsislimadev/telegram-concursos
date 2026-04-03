const { telegram: { token } } = require('./config.js');

const LINE_BREAKS = '\n\n';

module.exports = {
  sendConcursos: async (chat_id, concursosData = []) => {
    const message_title = 'CONCURSOS ABERTOS';
    const message_text = concursosData.map(c => `${c.name} - ${c.date} - ${c.url}`).join(LINE_BREAKS);
    return await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: chat_id,
        text: [message_title, message_text].join(LINE_BREAKS),
        parse_mode: 'Markdown',
      }),
    })
      .then(res => res.json())
      .catch(err => console.error('Error sending message:', err));
  },
}
