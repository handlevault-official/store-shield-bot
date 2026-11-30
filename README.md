<div align="center">

![HandleVault Store Shield](./assets/store-shield.png)

<details>
<summary><strong>Quick Shield &amp; Bot Overview</strong></summary>

<br>

- [x] Customer inquiry form sent through Formspree (`https://formspree.io/f/mljbypvo`)
- [x] 12-language auto-detection with a manual override (`lang_override`)
- [x] Lead tags: `BUYER_LEAD`, `SUBSCRIBER_VOTE`, `GENERAL_CLEAN`
- [x] Silent shield: honeypot, blocked words, evil emojis, repeat-hater limit (`localStorage` max `2` hits)
- [x] Supporter vote helper and FAQ accordion
- [x] Free hosting on GitHub Pages, no backend

**Limits:** The shield runs in the browser, so clearing browser data resets the repeat-hater count. Replies are handled by hand on Saturdays.

</details>

# HandleVault — Customer Q&A & Store Shield Bot

Static web app on **GitHub Pages** for customer questions, web app and membership inquiries, and contest supporter messages, with spam and repeat haters quietly filtered out.

[Gumroad](https://vaultkeeper117.gumroad.com) · [Ko-fi](https://ko-fi.com/handlevaultofficial) · [WhatsApp](https://wa.me/message/BSTIZAOJHDBXK1)

**Open 24/7 · Replies Saturdays only**

</div>

## MVP & Limits

- [x] Customer inquiry form sent through Formspree
- [x] 12-language auto-detection with a manual override
- [x] Lead tags: `BUYER_LEAD`, `SUBSCRIBER_VOTE`, `GENERAL_CLEAN`
- [x] Silent shield: honeypot, blocked words, evil emojis, repeat-hater limit
- [x] Supporter vote helper and FAQ accordion
- [x] Free hosting on GitHub Pages, no backend

**Limits:** The shield runs in the browser, so clearing browser data resets the repeat-hater count. Replies are handled by hand on Saturdays.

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

---

**All Rights Reserved.** No open-source license is granted for proprietary tools, source code, or designs without written permission.

© 2026 HandleVault / Crisp Suite.
