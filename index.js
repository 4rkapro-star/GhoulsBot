const { Client, GatewayIntentBits } = require('discord.js');
const cron = require('cron');

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent,
    ],
});

// CONFIGURACIÓN (Rellena esto)
const TOKEN = process.env.TOKEN;     
const CANAL_ID = '1462236620152504657';
const PALABRAS_PROHIBIDAS = ['boludo', 'gilipollas', 'pendejo', 'gonorrea', 'hdp', 'maricon', 'nazi', 'puto', 'mierda', 'estupido', 'p4ta', 'perra', 'puta', 'capullo', 'pederasta', 'hijo de puta'];
client.once('ready', () => {
    console.log(`✅ ¡Bot conectado como ${client.user.tag}!`);
});

// MODERACIÓN
client.on('messageCreate', async (message) => {
    if (message.author.bot) return;

    const tieneOfensa = PALABRAS_PROHIBIDAS.some(p => message.content.toLowerCase().includes(p));

    if (tieneOfensa) {
        try {
            await message.delete();
            message.channel.send(`⚠️ ${message.author}, mensaje eliminado por contenido inapropiado.`)
                .then(msg => setTimeout(() => msg.delete(), 5000));
        } catch (err) {
            console.log("No pude borrar el mensaje. Revisa mis permisos.");
        }
    }
});

client.login(TOKEN);