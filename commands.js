import { REST, Routes, SlashCommandBuilder } from 'discord.js';
import { aliasStorage } from './alias-storage.js';

export const commands = [
  new SlashCommandBuilder()
    .setName('multi')
    .setDescription('Display all aliases for all members'),
  
  new SlashCommandBuilder()
    .setName('find')
    .setDescription('Find which member an alias belongs to')
    .addStringOption(option =>
      option.setName('name')
        .setDescription('The alias to search for')
        .setRequired(true)),
  
  new SlashCommandBuilder()
    .setName('add')
    .setDescription('Add aliases to a member')
    .addSubcommand(subcommand =>
      subcommand
        .setName('multi')
        .setDescription('Add one or more aliases to a member')
        .addStringOption(option =>
          option.setName('names')
            .setDescription('Alias names (separate multiple with commas: alias1, alias2, alias3)')
            .setRequired(true))
        .addStringOption(option =>
          option.setName('member')
            .setDescription('The member name')
            .setRequired(true))),
  
  new SlashCommandBuilder()
    .setName('remove')
    .setDescription('Remove aliases from a member')
    .addSubcommand(subcommand =>
      subcommand
        .setName('multi')
        .setDescription('Remove one or more aliases from a member')
        .addStringOption(option =>
          option.setName('names')
            .setDescription('Alias names to remove (separate multiple with commas: alias1, alias2, alias3)')
            .setRequired(true))
        .addStringOption(option =>
          option.setName('member')
            .setDescription('The member name')
            .setRequired(true)))
].map(command => command.toJSON());

export async function registerCommands(client, guildId) {
  const rest = new REST({ version: '10' }).setToken(client.token);
  
  try {
    console.log('Started refreshing application (/) commands.');

    await rest.put(
      Routes.applicationGuildCommands(client.user.id, guildId),
      { body: commands }
    );

    console.log('Successfully reloaded application (/) commands.');
  } catch (error) {
    console.error('Error registering commands:', error);
  }
}

export async function handleCommand(interaction) {
  if (!interaction.isChatInputCommand()) return;

  const { commandName } = interaction;

  if (commandName === 'multi') {
    const allAliases = aliasStorage.getAllAliases();
    
    if (allAliases.length === 0) {
      await interaction.reply('No aliases found in the system.');
      return;
    }

    let response = '**All Member Aliases:**\n\n';
    for (const [member, aliases] of allAliases) {
      response += `**${member}:** ${aliases.join(', ')}\n`;
    }

    await interaction.reply(response);
  } 
  else if (commandName === 'find') {
    const aliasName = interaction.options.getString('name');
    const result = aliasStorage.findMember(aliasName);

    if (result) {
      const otherAliases = result.aliases.filter(a => a !== aliasName.toLowerCase());
      let response = `**${aliasName}** belongs to **${result.member}**`;
      
      if (otherAliases.length > 0) {
        response += `\n\nOther aliases: ${otherAliases.join(', ')}`;
      }
      
      await interaction.reply(response);
    } else {
      await interaction.reply(`No member found with the alias **${aliasName}**.`);
    }
  }
  else if (commandName === 'add') {
    const subcommand = interaction.options.getSubcommand();
    
    if (subcommand === 'multi') {
      const aliasNames = interaction.options.getString('names');
      const memberName = interaction.options.getString('member');
      
      const aliases = aliasNames.split(',').map(alias => alias.trim()).filter(alias => alias.length > 0);
      
      if (aliases.length === 0) {
        await interaction.reply('⚠️ Please provide at least one alias name.');
        return;
      }
      
      const added = [];
      const skipped = [];
      
      for (const alias of aliases) {
        if (aliasStorage.addAlias(memberName, alias)) {
          added.push(alias);
        } else {
          skipped.push(alias);
        }
      }
      
      let response = '';
      if (added.length > 0) {
        response += `✅ Successfully added ${added.length} alias${added.length > 1 ? 'es' : ''} to **${memberName}**: ${added.join(', ')}`;
      }
      if (skipped.length > 0) {
        if (response) response += '\n\n';
        response += `⚠️ Skipped ${skipped.length} (already exists): ${skipped.join(', ')}`;
      }
      
      await interaction.reply(response);
    }
  }
  else if (commandName === 'remove') {
    const subcommand = interaction.options.getSubcommand();
    
    if (subcommand === 'multi') {
      const aliasNames = interaction.options.getString('names');
      const memberName = interaction.options.getString('member');
      
      const aliases = aliasNames.split(',').map(alias => alias.trim()).filter(alias => alias.length > 0);
      
      if (aliases.length === 0) {
        await interaction.reply('⚠️ Please provide at least one alias name.');
        return;
      }
      
      const removed = [];
      const notFound = [];
      
      for (const alias of aliases) {
        if (aliasStorage.removeAlias(memberName, alias)) {
          removed.push(alias);
        } else {
          notFound.push(alias);
        }
      }
      
      let response = '';
      if (removed.length > 0) {
        response += `✅ Successfully removed ${removed.length} alias${removed.length > 1 ? 'es' : ''} from **${memberName}**: ${removed.join(', ')}`;
      }
      if (notFound.length > 0) {
        if (response) response += '\n\n';
        response += `⚠️ Could not find ${notFound.length} alias${notFound.length > 1 ? 'es' : ''}: ${notFound.join(', ')}`;
      }
      
      await interaction.reply(response);
    }
  }
}
