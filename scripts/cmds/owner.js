const fs = require("fs-extra");
const request = require("request");
const path = require("path");
 
module.exports = {
  config: {
    name: "owner",
    version: "1.3.0",
    author: "Mᴏʜᴀᴍᴍᴀᴅ Aᴋᴀsʜ",
    role: 0,
    shortDescription: "Owner information with image",
    category: "Information",
    guide: {
      en: "owner"
    }
  },
 
  onStart: async function ({ api, event }) {
    const ownerText = 
`╭─ 👑 Oᴡɴᴇʀ Iɴғᴏ 👑 ─╮
│ 👤 Nᴀᴍᴇ       : Newar Alwaysone
│ 🧸 Nɪᴄᴋ       : Kiyo 👑
│ 🎂 Aɢᴇ        : 18+
│ 💘 Rᴇʟᴀᴛɪᴏɴ : Sɪɴɢʟᴇ
│ 🎓 Pʀᴏғᴇssɪᴏɴ : SPY FROM NORTH KOREA
│ 📚 Eᴅᴜᴄᴀᴛɪᴏɴ : PhD in Human Psychology & Strategic Influence
│ 🏡 Lᴏᴄᴀᴛɪᴏɴ : NORTH KOREA
├─ 🔗 Cᴏɴᴛᴀᴄᴛ ─╮
│ 📘 Facebook  : https://www.facebook.com/profile.php?id=61593842032751
│ 💬 Messenger: Freeza San
│ 📞 WhatsApp  : You want my whatsapp? 😘
╰────────────────╯`;
 
    const cacheDir = path.join(__dirname, "cache");
    const imgPath = path.join(cacheDir, "owner.jpg");
 
    if (!fs.existsSync(cacheDir)) fs.mkdirSync(cacheDir);
 
    const imgLink = "https://raw.githubusercontent.com/zoro-77/video-hosting/main/cache/video-1729092223907-277.mp4";
 
    const send = () => {
      api.sendMessage(
        {
          body: ownerText,
          attachment: fs.createReadStream(imgPath)
        },
        event.threadID,
        () => fs.unlinkSync(imgPath),
        event.messageID
      );
    };
 
    request(encodeURI(imgLink))
      .pipe(fs.createWriteStream(imgPath))
      .on("close", send);
  }
};
