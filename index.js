require('dotenv').config();
const { Client, GatewayIntentBits, SlashCommandBuilder, REST, Routes, EmbedBuilder } = require('discord.js');
const { joinVoiceChannel, createAudioPlayer, createAudioResource, AudioPlayerStatus, getVoiceConnection } = require('@discordjs/voice');
const play = require('play-dl');
const fetch = require('node-fetch');

const client = new Client({ intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildVoiceStates] });
const TOKEN = process.env.TOKEN;
const CLIENT_ID = process.env.CLIENT_ID;

const readers = {
  'العفاسي': 'ar.alafasy',
  'المعيقلي': 'ar.mahermuaiqly',
  'عبدالباسط': 'ar.abdulbasitmurattal',
  'الغامدي': 'ar.saoodshuraym',
  'الدوسري': 'ar.yasseraldosari'
};

const commands = [
  new SlashCommandBuilder().setName('quran').setDescription('Play a surah')
    .addStringOption(o => o.setName('surah').setDescription('Surah number 1 to 114').setRequired(true))
    .addStringOption(o => o.setName('reader').setDescription('Reader name').setRequired(false).addChoices(
      { name: 'Mishary Alafasy', value: 'العفاسي' },
      { name: 'Maher Almuaiqly', value: 'المعيقلي' },
      { name: 'AbdulBasit', value: 'عبدالباسط' },
      { name: 'Saad Alghamdi', value: 'الغامدي' },
      { name: 'Yasser Aldosari', value: 'الدوسري' },
    )),
  new SlashCommandBuilder().setName('radio').setDescription('Quran radio 24h'),
  new SlashCommandBuilder().setName('ayah').setDescription('Random ayah for you'),
  new SlashCommandBuilder().setName('azkar').setDescription('Morning and evening azkar'),
  new SlashCommandBuilder().setName('stop').setDescription('Stop and leave voice channel'),
  new SlashCommandBuilder().setName('help').setDescription('All bot commands'),
].map(c => c.toJSON());

client.once('ready', async () => {
  console.log('Quran bot is online');
 
