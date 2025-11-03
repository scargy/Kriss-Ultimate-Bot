# Discord Alias Bot

## Overview
A Discord bot that manages member aliases with slash commands. Users can view all aliases, find which member an alias belongs to, and add new aliases to members.

## Features
- `/multi` - Display all aliases for all members
- `/find [name]` - Find which member an alias belongs to and show their other aliases
- `/add multi [names] to [member]` - Add one or more aliases to a member (separate multiple aliases with commas)
- `/remove multi [names] from [member]` - Remove one or more aliases from a member (separate multiple aliases with commas)

## Project Structure
- `bot.js` - Main bot entry point, handles client initialization and event listeners
- `discord-auth.js` - Discord authentication using bot token from environment
- `commands.js` - Slash command definitions and handlers
- `alias-storage.js` - In-memory storage system for member aliases

## Technology Stack
- Node.js 20
- discord.js 14.24.2
- Discord Bot Token for authentication (stored in DISCORD_BOT_TOKEN secret)

## Recent Changes
- 2025-11-03: Initial project setup with all core features implemented
- Created in-memory alias storage with sample data (John, Sarah, Mike)
- Implemented all four slash commands (/multi, /find, /add, /remove)
- Configured bot authentication using DISCORD_BOT_TOKEN environment variable
- Bot successfully running and ready to receive commands
- Updated /add multi command to support adding multiple aliases at once (comma-separated)
- Added /remove multi command to support removing multiple aliases at once (comma-separated)

## Architecture
The bot uses ES modules (type: "module") and is organized into separate concerns:
- Authentication is handled via DISCORD_BOT_TOKEN environment variable
- Command registration happens automatically when the bot joins a guild
- Alias data is stored in-memory using a Map structure
- Sample data is pre-loaded for testing (John, Sarah, Mike with their aliases)
- Commands are easily extensible by adding new entries to the commands array

## Setup Instructions
1. Create a Discord application at https://discord.com/developers/applications
2. Add a bot to your application and copy the bot token
3. Add the token to Replit Secrets as DISCORD_BOT_TOKEN
4. Enable "MESSAGE CONTENT INTENT" in the Bot settings
5. Generate an invite URL with "bot" and "applications.commands" scopes
6. Invite the bot to your Discord server
7. Commands will be automatically registered when the bot starts

## Running the Bot
The bot starts automatically via the configured workflow and registers slash commands with any Discord servers it joins. The workflow can be managed from the Replit interface.
