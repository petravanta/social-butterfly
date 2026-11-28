# Social Butterfly

Get better with people. Social Butterfly asks what trips you up socially, then gives you tips and real-world challenges for exactly that. It scores your personality on both the Big Five and HEXACO models, helps you gauge how new people roll, and keeps a private notebook of everyone you meet so you remember names, details and follow-ups.

## Try it

**[Open Social Butterfly → petravanta.github.io/social-butterfly](https://petravanta.github.io/social-butterfly/)** (once published)

1. **Rate what trips you up.** Twelve quick statements (forgetting names, small talk, social anxiety, reading cues…) set your focus areas.
2. **Today** shows one tip and one challenge matched to you, plus follow-ups due this week. Mark tips *Helpful*, *Tried it* or *Not for me* and the mix adapts.
3. **Just met someone** saves a name, how to say it, where you met and one detail in seconds, and reminds you to follow up.
4. **People** is your notebook: facts, a memory hook for the name, follow-ups, and a log of chats. Tick what you noticed in each chat and **How they roll** builds trait estimates on both models.
5. **Practice** lists real-world challenges by difficulty, with a log of what you've done.
6. **Understand** has the personality quiz and an explorer of every Big Five and HEXACO factor, with how to connect with people high or low on each.

## Personality models

- **Big Five** is the most researched model and the baseline. Its quiz items are the public-domain [Mini-IPIP](https://ipip.ori.org/) (Donnellan et al., 2006).
- **HEXACO** adds Honesty-Humility and reshapes Agreeableness and Emotionality. Its items in this prototype were written for the app and are **not validated**. Before relying on the scores, swap them for public-domain IPIP HEXACO-style items, after checking their licence. The official HEXACO-PI-R is free for non-commercial research only, so it isn't used.
- **No MBTI.** It forces continuous traits into 16 types and has poor retest reliability.

## Your data

Everything stays in your browser, with optional sync to `petravanta/Social Butterfly/Social Butterfly data.json` in your own Google Drive. In *Me*, **Export backup** downloads a copy, **Save a copy to Google Drive** puts a dated `Social Butterfly export YYYY-MM-DD.json` in the same Drive folder (no sync needed), and **Import backup** merges a copy back in. Notes about people are never shared or sent anywhere else.

## Extending the app

| Dataset | File | Schema | What it controls |
| --- | --- | --- | --- |
| Pain points | `data/pain-points.json` | `data/schema/pain-points.schema.json` | The self-assessment and focus areas everything is matched to |
| Tips | `data/tips.json` | `data/schema/tips.schema.json` | Tips on Today, tagged by pain point |
| Challenges | `data/challenges.json` | `data/schema/challenges.schema.json` | Real-world missions in Practice and on Today |
| Traits | `data/traits.json` | `data/schema/traits.schema.json` | Big Five and HEXACO factors in Understand |
| Quiz items | `data/personality-items.json` | `data/schema/personality-items.schema.json` | The personality quiz |
| Cues | `data/cues.json` | `data/schema/cues.schema.json` | What you can tick after a chat, and how it nudges trait estimates |

See [CONTRIBUTING.md](CONTRIBUTING.md) to add an entry. `node scripts/check-data.js` checks ids and references.

## License

MIT, see [LICENSE](LICENSE). Third-party material is listed in [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
