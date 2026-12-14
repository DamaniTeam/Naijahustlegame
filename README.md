# Naija Hustle (with Life Chapters merge and social chats)

A 3D life game set in Nigeria. Everything runs in the browser; there is no
backend and no payments. Saves stay in the player's browser.

## Files
- `index.html` — the whole game (3D world, characters, activities, exams, Life Chapters story, Career hub).
- `social.js` — people you meet: profiles, relationships, on-screen conversations,
  restaurant dates and inviting friends home to eat. `index.html` loads it with
  `<script src="social.js"></script>`, so keep both files in the same folder.
- `lang.js` — the language choice (Pidgin, English or a mix) picked on the first screen.
- `bank.js` — the Bank: accounts, deposits, withdrawals, the ATM, loans, penalties and repayment.
- `humans.glb` — the 3D people (four body types, faces with blinking and smiling, hair and clothes). Made from MakeHuman's free CC0 assets.
- `.replit` — tells Replit how to serve the folder.

Keep all six files in the same folder; `index.html` loads `lang.js`, `social.js`, `bank.js` and `humans.glb`.
Because the page loads `humans.glb` from the server, open it through Replit's Run/Webview (not by double-clicking the file).

## Put it on Replit
1. Create a new Repl (any template is fine; "HTML, CSS, JS" is simplest).
2. Delete the starter files, then drag `index.html`, `humans.glb`, `lang.js`, `social.js`, `bank.js` and `.replit` into the Files panel.
   (If you're replacing the old Life Chapters Repl, replace its `index.html` and add the other five files.)
3. Press **Run**. The game opens in the Webview. Open it in a new tab on your phone to play full screen.

Needs internet the first time (Three.js loads from cdnjs/jsDelivr) and a WebGL browser.
Old "Life Chapters" saves use a different save slot and don't carry over.

## How the social system works (social.js)
- Tap anyone walking in town, or a person inside a building (not staff), to see their profile:
  profession, likes, dislikes, family, health and hunger. Unknown facts show "? ask them"
  until you ask in conversation.
- **Talk**: your character walks over, the other person stops, you face each other, and the lines
  appear in speech bubbles. Pick what to say from the chips at the bottom.
- Relationship points (0-100): Stranger 0-14, Acquaintance 15-44, Friend 45-74, Close friend 75+.
  Talking about their favourite topic helps a lot; their pet hate hurts. Strangers get tired after
  a few exchanges; friends talk longer.
- **Restaurant date**: anyone can be invited (strangers often say no). Go to the Restaurant before
  the end of the next day, tap them at their table, and have dinner together.
- **Invite home to eat**: friends only, and only when their hunger is 50 or more. Go home, tap your
  guest, and serve food from your fridge. They sit at your table and eat.
- Each exchange takes effect when the other person answers, so cancelling mid-line changes nothing.
- Townspeople also stop and gist with each other, friends wave at you, and your character talks
  while studying, cooking and eating.

To add your own lines, edit the arrays at the top of `social.js` (NAMES, PROFS, TOPICS, LIKE, HATE,
JOKES, AMBL) and the `...Ex` functions under "exchanges".

## Typing your own answers
When someone asks you a question (for example "Why you wan know wetin I dey do?"), a text box
appears. Type anything, such as "I dey find work", or tap a suggested answer. The game reads
keywords in English and Pidgin (work, school, curious, fine, tired, mind your business…) and the
person reacts. Rude answers end the chat and cost friendship. To add keywords, edit `IN` in
`social.js`; to change their answers, edit `reply()`.

## Language
Choose Pidgin, English or Mix of both when you create your player, or switch later in My life.
Conversations are written in both languages. For the rest of the game, `lang.js` swaps common
Pidgin messages into English (and common English ones into Pidgin). Buttons stay in English.

## Bank and loans (bank.js)
- The Bank is on the bottom row, at the right end. Open 8am to 4pm.
- Teller: open an account (₦2,000 first deposit), deposit, withdraw, repay a loan, check balance.
- ATM: withdraw from your account.
- Loan officer: borrow ₦50,000 (anyone with an account), ₦100,000 (needs a job or a business) or
  ₦250,000 (needs a promotion, a remote job or a level 2 shop). Flat 10% interest, due in 7 days.
  The money goes into your account.
- Repay at the teller, or anytime on the laptop at your home desk (bank app). Payment uses your
  cash first, then your account balance.
- Late? Every morning the loan is overdue, a 5% penalty (at least ₦1,000) is added and the bank
  debits whatever is in your account. Rep drops and Stress rises; after 3 late days a recovery
  officer calls your Mama. Paying on time raises your credit score; being late lowers it, and a very
  low score blocks new loans.
