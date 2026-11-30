<script>
  const evilEmojis = [
    "😈",
    "👿",
    "💀",
    "☠️",
    "🖕",
    "🤡",
    "🙄",
    "😒",
    "😏",
    "💩",
    "🔪",
    "💣",
    "🔫",
    "🧨"
  ];

  const buyerKeywords = [
    "order",
    "buy",
    "price",
    "magkano",
    "available",
    "stock",
    "pa-order",
    "pabili",
    "shipping",
    "delivery"
  ];

  const buyerEmojis = [
    "🛍️",
    "🛒",
    "📦",
    "💳",
    "💰",
    "💵",
    "💸",
    "🏷️",
    "🚚",
    "😊",
    "🙂",
    "😁",
    "👍",
    "🙏",
    "❤️",
    "💖",
    "✨",
    "🌟",
    "✅",
    "💬"
  ];

  const blockedPatterns = [
    ...evilEmojis,
    "http://",
    "https://",
    "www.",
    "ransomware",
    "keylogger",
    "bruteforce",
    "brute force",
    "sql injection",
    "mang-hahack",
    "manghahack",
    "pangha-hack",
    "phishing",
    "malware",
    "trojan",
    "spyware",
    "exploit",
    "hacking",
    "hacked",
    "na-hack",
    "ihahack",
    "ihack",
    "hacker",
    "ddos",
    "bypass",
    "defaced",
    "hack",
    "gripuhan kita",
    "gripuhan",
    "sasaktan kita",
    "bubugbugin",
    "susugurin",
    "babarilin",
    "sasaksakin",
    "papatayin",
    "lagot ka",
    "humanda ka",
    "terrorist",
    "terorista",
    "pasasabugin",
    "bomba",
    "bomb",
    "drugs",
    "droga",
    "shabu",
    "marijuana",
    "weed",
    "kush",
    "adik",
    "nananabog",
    "death",
    "die",
    "kill",
    "mamatay",
    "patayin",
    "hubad na picture",
    "hubad na video",
    "nakahubad",
    "hubad",
    "nudes",
    "nude",
    "sex",
    "xxx",
    "porn",
    "bold",
    "libog",
    "kantot",
    "jakol",
    "disease",
    "virus",
    "infection",
    "sakit",
    "nakakahawa",
    "covid",
    "cancer",
    "mental bullying",
    "bullying",
    "nag iinsult",
    "nag-iinsult",
    "nangiinsulto",
    "insulting video",
    "insulting picture",
    "insulting photo",
    "mata na pula",
    "pula ang mata",
    "namumula ang mata",
    "mukhang sabog",
    "sabog",
    "utak ipis",
    "utak biya",
    "utak talangka",
    "utak lamok",
    "utak munggo",
    "walang utak",
    "makitid ang utak",
    "kipot ng utak",
    "wala kang mararating",
    "walang mararating",
    "walang utang na loob",
    "walang kwenta",
    "walang silbi",
    "walang alam",
    "walang hiya",
    "walanghiya",
    "walang modo",
    "talunan",
    "loser",
    "basura",
    "d basura",
    "di basura",
    "hindi basura",
    "parang basura",
    "basurang",
    "haha basura",
    "lol basura",
    "pangit",
    "ang pangit",
    "panget",
    "ang panget",
    "d pangit",
    "di pangit",
    "hindi pangit",
    "haha pangit",
    "haha panget",
    "lol pangit",
    "lol panget",
    "chaka",
    "shonget",
    "nakakadiri",
    "kadiri",
    "mas maganda ako",
    "mas maganda",
    "mas angat",
    "mas mayaman",
    "mas sikat",
    "mas magaling",
    "kabit",
    "nanay mo",
    "mama mo",
    "ina mo",
    "pinsan mo",
    "pamilya mo",
    "angkan mo",
    "ampaw",
    "hampas lupa",
    "traydor",
    "sinungaling",
    "manloloko",
    "papansin",
    "inggit",
    "inggitera",
    "inggitero",
    "mayabang",
    "ambisyosa",
    "ambisyoso",
    "pabida",
    "pa-victim",
    "sira ulo",
    "baliw",
    "loko",
    "pahingi naman",
    "pahingi",
    "pengeng",
    "penge",
    "pashare",
    "paambon",
    "hingi",
    "palibre kami",
    "palibre",
    "pa-libre",
    "libre naman",
    "libre mo",
    "may pera ka na",
    "may pera ka",
    "gcash mo",
    "pa-gcash",
    "send gcash",
    "pasa load",
    "paload",
    "pautang",
    "bobo",
    "tanga",
    "gago",
    "puta",
    "ulol",
    "kupal",
    "buwisit",
    "leche",
    "punyeta",
    "scam",
    "fake",
    "free money"
  ];

  const form = document.getElementById("shieldForm");
  const statusMsg = document.getElementById("statusMsg");

  function classifyCleanMessage(rawText, lowerText) {
    const hasBuyerWord = buyerKeywords.some((term) => lowerText.includes(term));
    const hasBuyerEmoji = buyerEmojis.some((emoji) => rawText.includes(emoji));
    return (hasBuyerWord || hasBuyerEmoji) ? "BUYER_LEAD" : "GENERAL_CLEAN";
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const honeypot = document.getElementById("company_website").value.trim();
    const rawText = document.getElementById("message").value.trim();
    const lowerText = rawText.toLowerCase();

    const hasBlocked = blockedPatterns.some((term) => {
      if (evilEmojis.includes(term)) {
        return rawText.includes(term);
      }
      return lowerText.includes(term);
    });

    if (honeypot !== "" || hasBlocked || rawText.length < 3) {
      form.reset();
      statusMsg.textContent = "Received.";
      return;
    }

    const leadTag = classifyCleanMessage(rawText, lowerText);
    const formattedMessage = `[${leadTag}] ${rawText}`;
    const encoded = encodeURIComponent(formattedMessage);

    statusMsg.textContent =
      leadTag === "BUYER_LEAD"
        ? "Buyer inquiry verified. Opening WhatsApp..."
        : "Clean inquiry ready. Opening WhatsApp...";

    window.open(`https://wa.me/message/BSTIZAOJHDBXK1?text=${encoded}`, "_blank", "noopener");
    form.reset();
  });
</script>
