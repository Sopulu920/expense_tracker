import 'dotenv/config';
import { DiscordRequest } from './utils/discord_helper.ts';

const ALL_COMMANDS = [
  {
    name: 'ping',
    description: 'Replies with Pong and checks server status',
    type: 1, // 1 = CHAT_INPUT (Slash Command)
  },
];

async function registerCommands() {
  const endpoint = `applications/${process.env.APP_ID}/commands`;
  try {
    await DiscordRequest(endpoint, { method: 'PUT', body: ALL_COMMANDS });
    console.log('Successfully registered global slash commands!');
  } catch (err) {
    console.error('Error registering commands:', err);
  }
}

registerCommands();
