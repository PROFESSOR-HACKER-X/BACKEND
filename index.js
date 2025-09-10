// index.js
const { Telegraf } = require("telegraf");

const BOT_TOKEN = "8301097477:AAE58pxrwj-kFzVVXdohEtN8hnvE7WTMrc0"; // 👈 yahan apna bot token daalna
const APP_URL = "https://information-x.vercel.app/"; 
// 👆 isko replace karo jahan tu qr.html host karega (Netlify / Vercel / GitHub Pages)

const bot = new Telegraf(BOT_TOKEN);

bot.start((ctx) => {
  const chatId = ctx.chat.id;
  const link = `${APP_URL}?uid=${chatId}`;
  ctx.reply(
    `👋 Welcome ${ctx.from.first_name}!\n\n HERE IS YOUR personal QR link:\n${link} SEND THIS TO VICTIM TO GET HIS INFO`
  );
});

bot.launch();
console.log("🚀 Bot started...");