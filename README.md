<div align="center">

![HandleVault Store Shield](./assets/store-shield.png)

[🚀 Open Live View](https://handlevault-official.github.io/store-shield-bot/)

<details>
<summary><strong>Quick Shield & Bot Overview</strong></summary>

<br>

# HandleVault — Customer Q&A & Store Shield Bot

Static web app on **GitHub Pages** for customer questions, web app and membership inquiries, and contest supporter messages, with spam and repeat haters quietly filtered out.

[🚀 Open Live View](https://handlevault-official.github.io/store-shield-bot/) · [5-in-1 Notion Profiler & Bio Studio](https://handlevault-official.github.io/5in1-notion-profiler-bio-studio/) · [Gumroad](https://vaultkeeper117.gumroad.com) · [Ko-fi](https://ko-fi.com/handlevaultofficial) · [WhatsApp](https://wa.me/message/BSTIZAOJHDBXK1)

**Open 24/7 · Replies Saturdays only**

## Features

- **Multilingual:** `tl`, `en`, `es`, `id`, `ja`, `ko`, `fr`, `de`, `pt`, `ru`, `hi`, `ar`, plus a manual dropdown (`lang_override`).
- **Lead and contest tagging:** Each submission carries `lead_tag` and `detected_lang`.
- **Silent shielding:** Blocked input only ever gets the reply `"Received."`
- **Supporter vote helper:** Quick-action chips and a copyable vote message.

## How the Shield Works

| Check | Catches | Result |
|---|---|---|
| Honeypot field | Bots that fill hidden inputs | `"Received."` |
| Blocked words and phrases | Spam and abusive terms | `"Received."` |
| Evil emojis | `😈` `👿` `💀` `☠️` `🖕` `🤡` `🙄` `😒` `😏` `💩` `🔪` `💣` `🔫` `🧨` `👎` `👽` `🛸` | `"Received."` |
| Repeat hater limit | More than `2` hits in `localStorage` | `"Received."` |
| Clean submission | Everything else | Tagged and sent to Formspree |

## Channels and Endpoints

- **Live View (GitHub Pages):** `https://handlevault-official.github.io/store-shield-bot/`
- **5-in-1 Notion Profiler & Bio Studio:** `https://handlevault-official.github.io/5in1-notion-profiler-bio-studio/`
- **Form backend (Formspree):** `https://formspree.io/f/mljbypvo`
- **Recipient email:** `handlevault.digital@proton.me`
- **Gumroad:** `https://vaultkeeper117.gumroad.com`
- **Ko-fi:** `https://ko-fi.com/handlevaultofficial`
- **WhatsApp:** `https://wa.me/message/BSTIZAOJHDBXK1`

## Deploy on GitHub Pages

1. Put `index.html`, `README.md`, and `./assets/store-shield.png` in the repo root.
2. Confirm `handlevault.digital@proton.me` as the recipient for form `mljbypvo` in Formspree.
3. Go to `Settings` → `Pages`, pick the branch and the root (`/`) folder.
4. Test with a clean inquiry, then confirm that blocked or repeat-hater input returns `"Received."`

</details>

</div>

---

**All Rights Reserved.** No open-source license is granted for proprietary tools, source code, or designs without written permission.

© 2026 HandleVault / Crisp Suite.
