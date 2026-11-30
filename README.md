<div align="center">

![HandleVault Store Shield](./assets/store-shield.png)

# HandleVault — Customer Q&A & Store Shield Bot

Static web app on **GitHub Pages** for customer questions, web app and membership inquiries, and contest supporter messages, with spam and repeat haters quietly filtered out.

[Gumroad](https://vaultkeeper117.gumroad.com) · [Ko-fi](https://ko-fi.com/handlevaultofficial) · [WhatsApp](https://wa.me/message/BSTIZAOJHDBXK1)

**Open 24/7 · Replies Saturdays only**

<br>

- [x] Customer inquiry form sent through Formspree
- [x] 12-language auto-detection with a manual override
- [x] Lead tags: `BUYER_LEAD`, `SUBSCRIBER_VOTE`, `GENERAL_CLEAN`
- [x] Silent shield: honeypot, blocked words, evil emojis, repeat-hater limit
- [x] Supporter vote helper and FAQ accordion
- [x] Free hosting on GitHub Pages, no backend

**Limits:** the shield runs in the browser, so clearing browser data resets the repeat-hater count. Replies are handled by hand on Saturdays.

</details>

# HandleVault — Customer Q&A & Store Shield Bot

Static web app on **GitHub Pages** for customer questions, web app and membership inquiries, and contest supporter messages, with spam and repeat haters quietly filtered out.

[Gumroad](https://vaultkeeper117.gumroad.com) · [Ko-fi](https://ko-fi.com/handlevaultofficial) · [WhatsApp](https://wa.me/message/BSTIZAOJHDBXK1)

**Open 24/7 · Replies Saturdays only**

</div>

<details>
<summary><strong>Features</strong></summary>

<br>

- **Multilingual:** `tl`, `en`, `es`, `id`, `ja`, `ko`, `fr`, `de`, `pt`, `ru`, `hi`, `ar`, plus a manual dropdown (`lang_override`).
- **Lead and contest tagging:** each submission carries `lead_tag` and `detected_lang`.
- **Silent shielding:** blocked input only ever gets the reply `"Received."`
- **Supporter vote helper:** quick-action chips and a copyable vote message.

</details>

<details>
<summary><strong>How the shield works</strong></summary>

<br>

| Check | Catches | Result |
|---|---|---|
| Honeypot field | Bots that fill hidden inputs | `"Received."` |
| Blocked words and phrases | Spam and abusive terms | `"Received."` |
| Evil emojis | `😈` `👿` `💀` `☠️` `🖕` `🤡` `🙄` `😒` `😏` `💩` `🔪` `💣` `🔫` `🧨` `👎` `👽` `🛸` | `"Received."` |
| Repeat hater limit | More than `2` hits in `localStorage` | `"Received."` |
| Clean submission | Everything else | Tagged and sent to Formspree |

</details>

<details>
<summary><strong>Channels and endpoints</strong></summary>

<br>

- **Form backend (Formspree):** `https://formspree.io/f/mljbypvo`
- **Recipient email:** `handlevault.digital@proton.me`
- **Gumroad:** `https://vaultkeeper117.gumroad.com`
- **Ko-fi:** `https://ko-fi.com/handlevaultofficial`
- **WhatsApp:** `https://wa.me/message/BSTIZAOJHDBXK1`

</details>

<details>
<summary><strong>Deploy on GitHub Pages</strong></summary>

<br>

1. Put `index.html`, `README.md`, and `./assets/store-shield.mp4` in the repo root.
2. Confirm `handlevault.digital@proton.me` as the recipient for form `mljbypvo` in Formspree.
3. Go to `Settings` → `Pages`, pick the branch and the root (`/`) folder.
4. Test with a clean inquiry, then confirm that blocked or repeat-hater input returns `"Received."`

</details>

---

**All Rights Reserved.** No open-source license is granted for proprietary tools, source code, or designs without written permission.

© 2026 HandleVault / Crisp Suite.
