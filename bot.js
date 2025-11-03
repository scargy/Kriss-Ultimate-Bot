import { getDiscordClient } from './discord-auth.js';
import { registerCommands, handleCommand } from './commands.js';

async function startBot() {
  try {
    console.log('Starting Discord bot...');
    
    const { client, token } = getDiscordClient();
    
    client.once('ready', async () => {
      console.log(`Logged in as ${client.user.tag}`);
      
      const guilds = client.guilds.cache;
      console.log(`Bot is in ${guilds.size} guild(s)`);
      
      for (const [guildId, guild] of guilds) {
        console.log(`Registering commands for guild: ${guild.name} (${guildId})`);
        await registerCommands(client, guildId);
      }
      
      console.log('Bot is ready to receive commands!');
    });

    client.on('interactionCreate', async interaction => {
      try {
        await handleCommand(interaction);
      } catch (error) {
        console.error('Error handling command:', error);
        if (!interaction.replied && !interaction.deferred) {
          await interaction.reply({ content: 'An error occurred while processing your command.', ephemeral: true });
        }
      }
    });

    client.on('error', error => {
      console.error('Discord client error:', error);
    });

    await client.login(token);
    console.log('Bot logged in successfully!');

  } catch (error) {
    console.error('Failed to start bot:', error);
    process.exit(1);
  }
}

startBot();
