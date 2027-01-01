# Add a program

One small file. You can do it in your browser, and there is nothing to install.

1. Press **Add yours** at the top of the [website](https://credits.flisk.si/). GitHub opens a new file with an example, and asks to make your own copy of the repository: say yes.
2. Change the name of the file. It becomes the id, such as `docs/credits/acme-for-startups.json`.
3. Fill in the fields, then press **Commit changes** and **Create pull request**.

A check reads your file and says what to change if something is wrong. A person looks at each new entry. Do not change `README.md` yourself.

| Field | What to write |
| --- | --- |
| `name` | The name of the program, up to 60 characters |
| `text` | What it gives, up to 140 characters, with a full stop |
| `site` | The provider's own page, without a query |
| `group` | `AI`, `Cloud`, `Perks`, `Open source`, `Ambassador` or `Partner` |
| `provider` | The company that runs it |
| `amount` | The most it gives in US dollars, such as `5000`. `null` when the page names none |
| `ai` | The AI the credits are for, such as `["Claude"]`. You can leave it out |
| `access` | `direct` when you can apply yourself, `investor` or `invite` when you cannot |
| `openSource` | `true` when open-source projects can apply |
| `status` | `open`, `unclear` or `closed` |
| `checked` | The day you read the page, such as `2027-01-01` |

## What we accept

- The provider's own page states the benefit and how to apply.
- "Up to" only when the page says so.
- No affiliate or referral links.

## Change the code

`node --test` and `node kit/build.mjs --check` need no install. `bun kit/site.mjs` makes the website in `dist/`. The decisions are in [docs/adr](docs/adr).
