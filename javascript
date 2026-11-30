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
  "vote", "votes", "voted", "subscriber", "sub", "like", "likes",
  "heart", "hearts", "contest", "international", "support", "bot contest"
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

const i18nReplies = {
  tl: {
    sent: "Naipadala na sa HandleVault at may automated reply sa baba:",
    errorSend: "May isyu sa pagpapadala. Pwede mo ring i-email ang handlevault.digital@proton.me.",
    offline: "Walang koneksyon ngayon. Pwede mo ring i-email ang handlevault.digital@proton.me.",
    buyerHead: "Salamat sa inquiry mo tungkol sa Web App / Membership (BUYER_LEAD)!",
    voteHead: "Salamat sa subscriber vote at likes mo para sa HandleVault (SUBSCRIBER_VOTE) ❤️✨!",
    cleanHead: "Narito ang mabilis na sagot ng HandleVault Bot tungkol sa Membership:",
    membershipInfo: "Sa HandleVault Membership, makakakuha ka ng member access, web app updates, at gabay sa paggamit. Pwede kang mag-join o mag-checkout sa Gumroad o Ko-fi, o magtanong nang direkta sa WhatsApp o Proton Mail (<code>handlevault.digital@proton.me</code>).",
    voteNote: "Kung nag-vote o nag-like ka para sa international contest ng HandleVault, maraming salamat sa suporta ng ating subscribers 👍❤️!"
  },
  es: {
    sent: "Enviado a HandleVault. Aquí tienes la respuesta automática:",
    errorSend: "Hubo un problema al enviar. También puedes escribir a handlevault.digital@proton.me.",
    offline: "Sin conexión en este momento. También puedes escribir a handlevault.digital@proton.me.",
    buyerHead: "¡Gracias por tu consulta sobre la Web App o Membresía (BUYER_LEAD)!",
    voteHead: "¡Gracias por tu voto de suscriptor y likes para HandleVault (SUBSCRIBER_VOTE) ❤️✨!",
    cleanHead: "Respuesta rápida del bot de HandleVault sobre la Membresía:",
    membershipInfo: "Con la Membresía de HandleVault obtienes acceso para miembros, actualizaciones de web apps y soporte. Puedes unirte en Gumroad o Ko-fi, o contactar por WhatsApp o Proton Mail (<code>handlevault.digital@proton.me</code>).",
    voteNote: "¡Gracias por apoyar a HandleVault con tus votos y likes en el concurso internacional 👍❤️!"
  },
  id: {
    sent: "Terkirim ke HandleVault. Berikut balasan otomatisnya:",
    errorSend: "Terjadi kendala saat mengirim. Kamu juga bisa email ke handlevault.digital@proton.me.",
    offline: "Tidak ada koneksi saat ini. Kamu juga bisa email ke handlevault.digital@proton.me.",
    buyerHead: "Terima kasih atas pertanyaan Web App / Membership kamu (BUYER_LEAD)!",
    voteHead: "Terima kasih atas vote dan like subscriber untuk HandleVault (SUBSCRIBER_VOTE) ❤️✨!",
    cleanHead: "Jawaban cepat bot HandleVault mengenai Membership:",
    membershipInfo: "Membership HandleVault memberikan akses member, pembaruan web app, dan panduan. Kamu bisa mendaftar di Gumroad atau Ko-fi, atau hubungi WhatsApp maupun Proton Mail (<code>handlevault.digital@proton.me</code>).",
    voteNote: "Terima kasih sudah mendukung HandleVault di kontes internasional 👍❤️!"
  },
  ja: {
    sent: "HandleVaultへ送信されました。自動返信はこちらです：",
    errorSend: "送信中に問題が発生しました。handlevault.digital@proton.me へもご連絡いただけます。",
    offline: "現在オフラインです。handlevault.digital@proton.me へもご連絡いただけます。",
    buyerHead: "Webアプリ・メンバーシップのお問い合わせありがとうございます（BUYER_LEAD）！",
    voteHead: "HandleVaultへの投票・いいねありがとうございます（SUBSCRIBER_VOTE）❤️✨！",
    cleanHead: "メンバーシップに関するHandleVaultボットの案内：",
    membershipInfo: "HandleVaultメンバーシップでは、会員向けアクセスやWebアプリのアップデート案内をご利用いただけます。GumroadまたはKo-fi、もしくはWhatsAppやProton Mail（<code>handlevault.digital@proton.me</code>）からご確認ください。",
    voteNote: "国際コンテストでの応援と投票・いいねをありがとうございます 👍❤️！"
  },
  ko: {
    sent: "HandleVault로 전송되었습니다. 자동 안내 답변입니다:",
    errorSend: "전송 중 문제가 발생했습니다. handlevault.digital@proton.me 로도 문의할 수 있습니다.",
    offline: "현재 오프라인 상태입니다. handlevault.digital@proton.me 로도 문의할 수 있습니다.",
    buyerHead: "웹앱·멤버십 문의 감사합니다 (BUYER_LEAD)!",
    voteHead: "HandleVault 구독자 투표와 좋아요 감사합니다 (SUBSCRIBER_VOTE) ❤️✨!",
    cleanHead: "멤버십 관련 HandleVault 봇 안내:",
    membershipInfo: "HandleVault 멤버십을 통해 회원 전용 안내와 웹앱 업데이트 소식을 받아보실 수 있습니다. Gumroad 또는 Ko-fi, WhatsApp, Proton Mail(<code>handlevault.digital@proton.me</code>)을 이용해 주세요.",
    voteNote: "국제 콘테스트에서 구독자 투표와 응원으로 함께해 주셔서 감사합니다 👍❤️!"
  },
  fr: {
    sent: "Envoyé à HandleVault. Voici la réponse automatique :",
    errorSend: "Un problème est survenu lors de l'envoi. Vous pouvez aussi écrire à handlevault.digital@proton.me.",
    offline: "Pas de connexion pour le moment. Vous pouvez aussi écrire à handlevault.digital@proton.me.",
    buyerHead: "Merci pour votre demande sur la Web App ou l'Adhésion (BUYER_LEAD) !",
    voteHead: "Merci pour votre vote d'abonné et vos likes pour HandleVault (SUBSCRIBER_VOTE) ❤️✨ !",
    cleanHead: "Réponse rapide du bot HandleVault concernant l'Adhésion :",
    membershipInfo: "L'adhésion HandleVault donne accès aux avantages membres et aux mises à jour des web apps via Gumroad ou Ko-fi, ou par WhatsApp et Proton Mail (<code>handlevault.digital@proton.me</code>).",
    voteNote: "Merci pour votre soutien et vos votes pour HandleVault au concours international 👍❤️ !"
  },
  de: {
    sent: "An HandleVault gesendet. Hier ist die automatische Antwort:",
    errorSend: "Beim Senden ist ein Problem aufgetreten. Du kannst auch an handlevault.digital@proton.me schreiben.",
    offline: "Derzeit keine Verbindung. Du kannst auch an handlevault.digital@proton.me schreiben.",
    buyerHead: "Vielen Dank für deine Anfrage zu Web-App oder Mitgliedschaft (BUYER_LEAD)!",
    voteHead: "Vielen Dank für deine Subscriber-Stimme und Likes für HandleVault (SUBSCRIBER_VOTE) ❤️✨!",
    cleanHead: "Schnelle Antwort des HandleVault-Bots zur Mitgliedschaft:",
    membershipInfo: "Mit der HandleVault-Mitgliedschaft erhältst du Mitgliederzugang und Web-App-Updates über Gumroad oder Ko-fi sowie per WhatsApp oder Proton Mail (<code>handlevault.digital@proton.me</code>).",
    voteNote: "Danke für deine Unterstützung beim internationalen Contest 👍❤️!"
  },
  pt: {
    sent: "Enviado para a HandleVault. Veja a resposta automática:",
    errorSend: "Ocorreu um problema ao enviar. Você também pode enviar e-mail para handlevault.digital@proton.me.",
    offline: "Sem conexão no momento. Você também pode enviar e-mail para handlevault.digital@proton.me.",
    buyerHead: "Obrigado pela sua consulta sobre Web App ou Assinatura (BUYER_LEAD)!",
    voteHead: "Obrigado pelo voto de assinante e curtidas para a HandleVault (SUBSCRIBER_VOTE) ❤️✨!",
    cleanHead: "Resposta rápida do bot da HandleVault sobre Assinatura:",
    membershipInfo: "A assinatura da HandleVault oferece acesso para membros e novidades de web apps via Gumroad ou Ko-fi, ou pelo WhatsApp e Proton Mail (<code>handlevault.digital@proton.me</code>).",
    voteNote: "Obrigado pelo apoio e votos no concurso internacional 👍❤️!"
  },
  ru: {
    sent: "Отправлено в HandleVault. Вот автоматический ответ:",
    errorSend: "Ошибка при отправке. Вы также можете написать на handlevault.digital@proton.me.",
    offline: "Сейчас нет подключения. Вы также можете написать на handlevault.digital@proton.me.",
    buyerHead: "Спасибо за запрос по Web App или подписке (BUYER_LEAD)!",
    voteHead: "Спасибо за голос подписчика и лайки для HandleVault (SUBSCRIBER_VOTE) ❤️✨!",
    cleanHead: "Быстрый ответ бота HandleVault о подписке:",
    membershipInfo: "Подписка HandleVault открывает доступ для участников и обновления web-приложений через Gumroad или Ko-fi, а также через WhatsApp или Proton Mail (<code>handlevault.digital@proton.me</code>).",
    voteNote: "Спасибо за поддержку и голоса в международном конкурсе 👍❤️!"
  },
  hi: {
    sent: "HandleVault को भेज दिया गया है। यहाँ तुरंत स्वचालित उत्तर है:",
    errorSend: "भेजने में समस्या हुई। आप handlevault.digital@proton.me पर भी ईमेल कर सकते हैं।",
    offline: "अभी कनेक्शन नहीं है। आप handlevault.digital@proton.me पर भी ईमेल कर सकते हैं।",
    buyerHead: "Web App / Membership प्रश्न के लिए धन्यवाद (BUYER_LEAD)!",
    voteHead: "HandleVault के लिए सब्सक्राइबर वोट और लाइक्स के लिए धन्यवाद (SUBSCRIBER_VOTE) ❤️✨!",
    cleanHead: "Membership पर HandleVault बॉट का त्वरित उत्तर:",
    membershipInfo: "HandleVault Membership से आपको मेंबर एक्सेस, वेब ऐप अपडेट और मार्गदर्शन मिलता है। आप Gumroad या Ko-fi पर जुड़ सकते हैं, या WhatsApp व Proton Mail (<code>handlevault.digital@proton.me</code>) पर संपर्क कर सकते हैं।",
    voteNote: "अंतरराष्ट्रीय प्रतियोगिता में वोट और लाइक्स से समर्थन देने के लिए धन्यवाद 👍❤️!"
  },
  ar: {
    sent: "تم الإرسال إلى HandleVault. إليك الرد الفوري التلقائي:",
    errorSend: "حدثت مشكلة أثناء الإرسال. يمكنك أيضًا مراسلة handlevault.digital@proton.me.",
    offline: "لا يوجد اتصال حاليًا. يمكنك أيضًا مراسلة handlevault.digital@proton.me.",
    buyerHead: "شكرًا لاستفسارك حول تطبيق الويب أو العضوية (BUYER_LEAD)!",
    voteHead: "شكرًا لتصويت المشتركين والإعجابات لصالح HandleVault (SUBSCRIBER_VOTE) ❤️✨!",
    cleanHead: "إجابة بوت HandleVault السريعة حول العضوية:",
    membershipInfo: "تمنحك عضوية HandleVault وصول الأعضاء وتحديثات تطبيقات الويب عبر Gumroad أو Ko-fi، أو عبر WhatsApp وProton Mail (<code>handlevault.digital@proton.me</code>).",
    voteNote: "شكرًا لدعمكم وتصويتكم في المسابقة الدولية 👍❤️!"
  },
  en: {
    sent: "Sent to HandleVault. Here is your instant automated reply:",
    errorSend: "There was a problem sending your message. You can also email handlevault.digital@proton.me.",
    offline: "No connection right now. You can also email handlevault.digital@proton.me.",
    buyerHead: "Thanks for your Web App / Membership inquiry (BUYER_LEAD)!",
    voteHead: "Thanks for your subscriber vote and likes for HandleVault (SUBSCRIBER_VOTE) ❤️✨!",
    cleanHead: "Here is the HandleVault Bot's quick answer on Membership:",
    membershipInfo: "HandleVault Membership gives you member access, web app updates, and setup guidance. You can join or check out on Gumroad or Ko-fi, or message via WhatsApp or Proton Mail (<code>handlevault.digital@proton.me</code>).",
    voteNote: "Thank you for supporting HandleVault with subscriber votes and likes in the international contest 👍❤️!"
  }
};

const HATER_STORAGE_KEY = "hv_shield_hater_hits";
const MAX_HATER_HITS = 2;

const shieldForm = document.getElementById("shieldForm");
const submitBtn = shieldForm ? shieldForm.querySelector(".submit-btn") : null;
const messageInput = document.getElementById("message");
const langOverrideSelect = document.getElementById("lang_override");
const statusMsg = document.getElementById("statusMsg");
const autoReplyBox = document.getElementById("autoReplyBox");
const leadTagInput = document.getElementById("lead_tag");
const detectedLangInput = document.getElementById("detected_lang");
const copyVoteBtn = document.getElementById("copyVoteBtn");
const voteSampleText = document.getElementById("voteSampleText");
const copyFeedback = document.getElementById("copyFeedback");

let isSubmitting = false;
let memoryHaterHits = 0;

function getHaterHits() {
  try {
    return Number(localStorage.getItem(HATER_STORAGE_KEY) || String(memoryHaterHits));
  } catch (err) {
    return memoryHaterHits;
  }
}

function recordHaterHit() {
  const nextHits = getHaterHits() + 1;
  memoryHaterHits = nextHits;
  try {
    localStorage.setItem(HATER_STORAGE_KEY, String(nextHits));
  } catch (err) {
    // Fallback to memoryHaterHits when storage is unavailable
  }
  return nextHits;
}

function textContainsTerm(rawText, lowerText, term) {
  return rawText.includes(term) || lowerText.includes(term.toLowerCase());
}

function isRepeatHaterInput(rawText, lowerText) {
  const hasThumbsDown = rawText.includes("👎");
  const hasDownvoteWord = repeatHaterTerms.some((term) => textContainsTerm(rawText, lowerText, term));
  return hasThumbsDown || hasDownvoteWord;
}

function detectLanguage(rawText, lowerText) {
  const selectedLang = langOverrideSelect ? langOverrideSelect.value : "auto";
  if (selectedLang && selectedLang !== "auto") return selectedLang;

  if (/[\u3040-\u30ff]/.test(rawText)) return "ja";
  if (/[\uac00-\ud7af]/.test(rawText)) return "ko";
  if (/[\u0400-\u04ff]/.test(rawText)) return "ru";
  if (/[\u0900-\u097f]/.test(rawText)) return "hi";
  if (/[\u0600-\u06ff]/.test(rawText)) return "ar";

  const tlWords = ["magkano", "paano", "sumali", "salamat", "tanong", "pa-order", "pabili", "ano", "po", "naman", "gusto", "bayad"];
  if (tlWords.some((w) => lowerText.includes(w))) return "tl";

  const esWords = ["membresía", "membresia", "precio", "comprar", "cómo", "como", "hola", "gracias", "suscriptor"];
  if (esWords.some((w) => lowerText.includes(w))) return "es";

  const idWords = ["bagaimana", "harga", "beli", "daftar", "halo", "terima kasih", "kontes"];
  if (idWords.some((w) => lowerText.includes(w))) return "id";

  const frWords = ["adhésion", "adhesion", "prix", "acheter", "comment", "bonjour", "merci", "abonné"];
  if (frWords.some((w) => lowerText.includes(w))) return "fr";

  const deWords = ["mitgliedschaft", "preis", "kaufen", "wie", "hallo", "danke", "abonnent"];
  if (deWords.some((w) => lowerText.includes(w))) return "de";

  const ptWords = ["assinatura", "preço", "preco", "comprar", "como", "olá", "ola", "obrigado", "obrigada"];
  if (ptWords.some((w) => lowerText.includes(w))) return "pt";

  return "en";
}

if (copyVoteBtn && voteSampleText) {
  copyVoteBtn.addEventListener("click", async () => {
    const textToCopy = voteSampleText.textContent.trim();
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(textToCopy);
      } else {
        const tempArea = document.createElement("textarea");
        tempArea.value = textToCopy;
        document.body.appendChild(tempArea);
        tempArea.select();
        document.execCommand("copy");
        document.body.removeChild(tempArea);
      }
      if (messageInput) messageInput.value = textToCopy;
      if (copyFeedback) copyFeedback.textContent = "Copied & loaded into message box!";
    } catch (err) {
      if (messageInput) messageInput.value = textToCopy;
      if (copyFeedback) copyFeedback.textContent = "Loaded into message box!";
    }
  });
}

document.querySelectorAll(".chip").forEach((btn) => {
  btn.addEventListener("click", () => {
    if (!messageInput) return;
    messageInput.value = btn.dataset.text || "";
    messageInput.focus();
  });
});

document.querySelectorAll(".emoji-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    if (!messageInput) return;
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
  if (hasContestWord || hasGoodEmoji) return "SUBSCRIBER_VOTE";
  return "GENERAL_CLEAN";
}

function renderInstantReply(tag, lang) {
  if (!autoReplyBox) return;
  const copy = i18nReplies[lang] || i18nReplies.en;
  let heading = copy.cleanHead;
  if (tag === "BUYER_LEAD") {
    heading = copy.buyerHead;
  } else if (tag === "SUBSCRIBER_VOTE") {
    heading = copy.voteHead;
  }

  autoReplyBox.innerHTML = `
    <p><strong>${heading}</strong></p>
    <p>${copy.membershipInfo}</p>
    ${tag === "SUBSCRIBER_VOTE" ? `<p>${copy.voteNote}</p>` : ""}
    <p>
      <a href="https://vaultkeeper117.gumroad.com" target="_blank" rel="noopener noreferrer">Gumroad Store</a> |
      <a href="https://ko-fi.com/handlevaultofficial" target="_blank" rel="noopener noreferrer">Ko-fi Page</a> |
      <a href="https://wa.me/message/BSTIZAOJHDBXK1" target="_blank" rel="noopener noreferrer">WhatsApp Chat</a>
    </p>
  `;
}

if (shieldForm) {
  shieldForm.addEventListener("submit", async function (e) {
    e.preventDefault();
    if (isSubmitting) return;

    const honeypotEl = document.getElementById("company_website");
    const buyerEmailEl = document.getElementById("buyer_email");
    const honeypot = honeypotEl ? honeypotEl.value.trim() : "";
    const buyerEmail = buyerEmailEl ? buyerEmailEl.value.trim() : "";
    const rawText = messageInput ? messageInput.value.trim() : "";
    const lowerText = rawText.toLowerCase();

    const haterSignal = isRepeatHaterInput(rawText, lowerText);
    const currentHits = haterSignal ? recordHaterHit() : getHaterHits();

    const hasBlocked = blockedPatterns.some((term) => textContainsTerm(rawText, lowerText, term));

    if (honeypot !== "" || hasBlocked || rawText.length < 3 || !buyerEmail || currentHits > MAX_HATER_HITS) {
      shieldForm.reset();
      if (autoReplyBox) autoReplyBox.innerHTML = "";
      if (statusMsg) statusMsg.textContent = "Received.";
      return;
    }

    const tag = classifyMessage(rawText, lowerText);
    const lang = detectLanguage(rawText, lowerText);
    const copy = i18nReplies[lang] || i18nReplies.en;

    if (leadTagInput) leadTagInput.value = tag;
    if (detectedLangInput) detectedLangInput.value = lang;

    isSubmitting = true;
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = "Sending...";
    }

    try {
      const response = await fetch(shieldForm.action, {
        method: "POST",
        headers: { "Accept": "application/json" },
        body: new FormData(shieldForm)
      });

      if (response.ok) {
        if (statusMsg) statusMsg.textContent = copy.sent;
        renderInstantReply(tag, lang);
        shieldForm.reset();
      } else if (statusMsg) {
        statusMsg.textContent = copy.errorSend;
      }
    } catch (err) {
      if (statusMsg) statusMsg.textContent = copy.offline;
    } finally {
      isSubmitting = false;
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = "Send & Get Instant Reply";
      }
    }
  });
}
