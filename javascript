const evilEmojis = [
  "😈", "👿", "💀", "☠️", "🖕", "🤡", "🙄", "😒", "😏", "💩", "🔪", "💣", "🔫", "🧨", "👎", "👽", "🛸"
];

const repeatHaterTerms = [
  "thumbs down", "thumb down", "downvote", "down vote", "dislike",
  "paulit ulit", "paulit-ulit"
];

const globalHaterTerms = [
  // Mars / Alien troll tags
  "martian hater", "alien troll", "mars troll", "mars hater",

  // Spanish
  "idiota", "estupido", "estúpido", "basura", "mierda", "asco",
  "imbecil", "imbécil", "amenaza", "matar", "hackear", "gratis",

  // Indonesian / Malay
  "bodoh", "tolol", "goblok", "sampah", "jelek", "ancaman", "bunuh", "minta",

  // Japanese
  "ばか", "バカ", "あほ", "アホ", "くそ", "クソ", "死ね", "きもい", "ハッキング",

  // Korean
  "바보", "멍청이", "쓰레기", "꺼져", "죽어", "해킹",

  // French
  "idiot", "nul", "merde", "menace", "pirater", "gratuit",

  // German
  "dumm", "scheisse", "scheiße", "drohung", "hacken", "kostenlos",

  // Portuguese
  "burro", "lixo", "ameaça", "hackear", "grátis",

  // Russian
  "идиот", "тупой", "мусор", "угроза", "взлом", "бесплатно",

  // Hindi
  "bewakoof", "bakwas", "kamina", "dhamki", "muft",

  // Arabic
  "غبي", "تافه", "تهديد", "اختراق", "مجانا"
];

const buyerKeywords = [
  "order", "buy", "price", "magkano", "available", "stock",
  "pa-order", "pabili", "shipping", "delivery", "membership", "member", "app", "web app"
];

const contestKeywords = [
  "vote", "votes", "like", "likes", "heart", "hearts", "contest", "support", "bot contest"
];

const buyerEmojis = [
  "🛍️", "🛒", "📦", "💳", "💰", "💵", "💸", "🏷️", "🚚",
  "😊", "🙂", "😁", "👍", "🙏", "❤️", "💖", "✨", "🌟", "✅", "💬"
];

const blockedPatterns = [
  ...evilEmojis,
  ...repeatHaterTerms,
  ...globalHaterTerms,
  "http://", "https://", "www.",
  "ransomware", "keylogger", "bruteforce", "brute force", "sql injection",
  "mang-hahack", "manghahack", "pangha-hack", "phishing", "malware", "trojan",
  "spyware", "exploit", "hacking", "hacked", "na-hack", "ihahack", "ihack",
  "hacker", "ddos", "bypass", "defaced", "hack",
  "gripuhan kita", "gripuhan", "sasaktan kita", "bubugbugin", "susugurin",
  "babarilin", "sasaksakin", "papatayin", "lagot ka", "humanda ka",
  "terrorist", "terorista", "pasasabugin", "bomba", "bomb",
  "drugs", "droga", "shabu", "marijuana", "weed", "kush", "adik", "nananabog",
  "death", "die", "kill", "mamatay", "patayin",
  "hubad na picture", "hubad na video", "nakahubad", "hubad", "nudes", "nude",
  "sex", "xxx", "porn", "bold", "libog", "kantot", "jakol",
  "disease", "virus", "infection", "sakit", "nakakahawa", "covid", "cancer",
  "mental bullying", "bullying", "nag iinsult", "nag-iinsult", "nangiinsulto",
  "insulting video", "insulting picture", "insulting photo",
  "mata na pula", "pula ang mata", "namumula ang mata", "mukhang sabog", "sabog",
  "utak ipis", "utak biya", "utak talangka", "utak lamok", "utak munggo",
  "walang utak", "makitid ang utak", "kipot ng utak",
  "wala kang mararating", "walang mararating", "walang utang na loob",
  "walang kwenta", "walang silbi", "walang alam", "walang hiya", "walanghiya",
  "walang modo", "talunan", "loser", "basura", "d basura", "di basura",
  "hindi basura", "parang basura", "basurang", "haha basura", "lol basura",
  "pangit", "ang pangit", "panget", "ang panget", "d pangit", "di pangit",
  "hindi pangit", "haha pangit", "haha panget", "lol pangit", "lol panget",
  "chaka", "shonget", "nakakadiri", "kadiri",
  "mas maganda ako", "mas maganda", "mas angat", "mas mayaman", "mas sikat", "mas magaling",
  "kabit", "nanay mo", "mama mo", "ina mo", "pinsan mo", "pamilya mo", "angkan mo",
  "ampaw", "hampas lupa", "traydor", "sinungaling", "manloloko", "papansin",
  "inggit", "inggitera", "inggitero", "mayabang", "ambisyosa", "ambisyoso",
  "pabida", "pa-victim", "sira ulo", "baliw", "loko",
  "pahingi naman", "pahingi", "pengeng", "penge", "pashare", "paambon", "hingi",
  "palibre kami", "palibre", "pa-libre", "libre naman", "libre mo",
  "may pera ka na", "may pera ka", "gcash mo", "pa-gcash", "send gcash",
  "pasa load", "paload", "pautang",
  "bobo", "tanga", "gago", "puta", "ulol", "kupal", "buwisit", "leche", "punyeta",
  "scam", "fake", "free money"
];

const HATER_STORAGE_KEY = "hv_shield_hater_hits";
const MAX_HATER_HITS = 2;

const shieldForm = document.getElementById("shieldForm");
const messageInput = document.getElementById("message");
const statusMsg = document.getElementById("statusMsg");
const autoReplyBox = document.getElementById("autoReplyBox");
const leadTagInput = document.getElementById("lead_tag");

function getHaterHits() {
  return Number(localStorage.getItem(HATER_STORAGE_KEY) || "0");
}

function recordHaterHit() {
  const nextHits = getHaterHits() + 1;
  localStorage.setItem(HATER_STORAGE_KEY, String(nextHits));
  return nextHits;
}

function isRepeatHaterInput(rawText, lowerText) {
  const hasThumbsDown = rawText.includes("👎");
  const hasDownvoteWord = repeatHaterTerms.some((term) => lowerText.includes(term));
  return hasThumbsDown || hasDownvoteWord;
}

document.querySelectorAll(".chip").forEach((btn) => {
  btn.addEventListener("click", () => {
    messageInput.value = btn.dataset.text || "";
    messageInput.focus();
  });
});

document.querySelectorAll(".emoji-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const emoji = btn.dataset.emoji || "";
    messageInput.value = `${messageInput.value} ${emoji}`.trim();
    messageInput.focus();
  });
});

function classifyMessage(rawText, lowerText) {
  const hasBuyerWord = buyerKeywords.some((term) => lowerText.includes(term));
  const hasContestWord = contestKeywords.some((term) => lowerText.includes(term));
  const hasGoodEmoji = buyerEmojis.some((emoji) => rawText.includes(emoji));

  if (hasBuyerWord) return "BUYER_LEAD";
  if (hasContestWord || hasGoodEmoji) return "CONTEST_SUPPORTER";
  return "GENERAL_CLEAN";
}

function renderInstantReply(tag) {
  let heading = "Salamat sa tanong mo!";
  if (tag === "BUYER_LEAD") {
    heading = "Salamat sa inquiry mo (BUYER_LEAD)!";
  } else if (tag === "CONTEST_SUPPORTER") {
    heading = "Salamat sa suporta, likes, at hearts (CONTEST_SUPPORTER) ❤️✨!";
  }

  autoReplyBox.innerHTML = `
    <p><strong>${heading}</strong></p>
    <p>Para sa Web Apps at Membership ng HandleVault, pwede ka mag-checkout o mag-subscribe sa Gumroad o Ko-fi, o mag-message nang direkta sa WhatsApp / Proton Mail (<code>handlevault.digital@proton.me</code>).</p>
    <p>Kung sumusuporta ka sa likes, hearts, o votes ng HandleVault, salamat sa malinis at positibong suporta 👍❤️!</p>
    <p>
      <a href="https://gumroad.com/" target="_blank" rel="noopener">Gumroad Store</a> |
      <a href="https://ko-fi.com/" target="_blank" rel="noopener">Ko-fi Page</a> |
      <a href="https://wa.me/message/BSTIZAOJHDBXK1" target="_blank" rel="noopener">WhatsApp Chat</a>
    </p>
  `;
}

shieldForm.addEventListener("submit", async function (e) {
  e.preventDefault();

  const honeypot = document.getElementById("company_website").value.trim();
  const buyerEmail = document.getElementById("buyer_email").value.trim();
  const rawText = messageInput.value.trim();
  const lowerText = rawText.toLowerCase();

  const haterSignal = isRepeatHaterInput(rawText, lowerText);
  const currentHits = haterSignal ? recordHaterHit() : getHaterHits();

  const hasBlocked = blockedPatterns.some((term) => {
    if (evilEmojis.includes(term)) {
      return rawText.includes(term);
    }
    return lowerText.includes(term);
  });

  if (honeypot !== "" || hasBlocked || rawText.length < 3 || !buyerEmail || currentHits > MAX_HATER_HITS) {
    shieldForm.reset();
    autoReplyBox.innerHTML = "";
    statusMsg.textContent = "Received.";
    return;
  }

  const tag = classifyMessage(rawText, lowerText);
  leadTagInput.value = tag;

  try {
    const response = await fetch(shieldForm.action, {
      method: "POST",
      headers: { "Accept": "application/json" },
      body: new FormData(shieldForm)
    });

    if (response.ok) {
      statusMsg.textContent = "Naipadala na sa HandleVault at may automated reply sa baba:";
      renderInstantReply(tag);
      shieldForm.reset();
    } else {
      statusMsg.textContent = "May isyu sa pagpapadala. Pwede mo ring i-email ang handlevault.digital@proton.me.";
    }
  } catch (err) {
    statusMsg.textContent = "Walang koneksyon ngayon. Pwede mo ring i-email ang handlevault.digital@proton.me.";
  }
});
