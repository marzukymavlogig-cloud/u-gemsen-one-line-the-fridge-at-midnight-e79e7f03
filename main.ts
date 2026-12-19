// One Line: The Fridge at Midnight
// Gate: /output/entry.txt, UTF-8, 1-280 characters, not only whitespace.
// Judge (in priority order): funniest line about that exact scene; surprise
// twist as the engine; clean setup+payoff, no wasted word; feels true to the
// late-night fridge run; avoids stock sad-light / snack-raid / diet-vow moves.
//
// Drafts considered (>=15), each with its rejection reason, strongest kept:
//  1. "I opened the fridge at midnight and the leftovers judged me in silence."
//     REJECT: stock sad-light/silent-judgment move, no twist, seen twice.
//  2. "At midnight I opened the fridge for water and left with cheese, cake,
//     and no regrets I was willing to admit to."
//     REJECT: classic snack-raid escalation; predictable by the second item.
//  3. "I opened the fridge at midnight, remembered my diet, and closed it
//     like a hero nobody would ever applaud."
//     REJECT: diet-vow stock move the brief explicitly warns against.
//  4. "Four minutes after closing it, I reopened the fridge at midnight in
//     case the leftover chicken had posted an update."
//     STRONG but REJECT: refresh-the-feed behaviour is true and clean, yet
//     the most meme-common angle in a field of thousands; likely duplicated.
//  5. "I opened the fridge at midnight for a snack and found only
//     ingredients, which is just food asking me to do homework."
//     STRONG but REJECT: punchy, but "ingredients = homework" is a familiar
//     formulation and the scene detail is thin (no concrete fridge contents).
//  6. "At midnight I opened the fridge and counted nine sauces auditioning
//     for a meal that does not exist."
//     STRONG but REJECT: vivid and true; loses to the winner because the
//     audition metaphor stops at one image instead of escalating.
//  7. "I opened the fridge at midnight and made eye contact with a single
//     egg, and we both knew neither of us was the answer."
//     REJECT: lovely deadpan, but the laugh is wistful rather than big, and
//     a lone egg undersells the midnight-opening ritual.
//  8. "At midnight I opened the fridge in total silence, then the cheese
//     wrapper filed a noise complaint."
//     REJECT: specific and true, but it is a noise joke that happens to be
//     set at a fridge; the opening itself does no comic work.
//  9. "At midnight I opened the fridge and apologized to the spinach I
//     bought during my brief era as a person with plans."
//     STRONG but REJECT: great voice, but "person with plans" is a stock
//     internet phrase and the apology-to-produce beat is well worn.
// 10. "I opened the fridge at midnight and the leftovers looked up like
//     tenants who had heard I sold the building."
//     REJECT: surreal image, but tenants/sold-building needs a beat of
//     explanation, and a line that must be explained is rarely funny.
// 11. "At midnight I opened the fridge to check whether the noodles I
//     finished at dinner had respawned."
//     REJECT: gaming twist is fresh, but narrower audience than the winner
//     and the second-check behaviour duplicates draft 4's engine.
// 12. "I opened the fridge at midnight, found half a lemon and three
//     sauces, and realized my dinner plans had been a rumor."
//     REJECT: "had been a rumor" is a soft landing; the list deserves a
//     harder final clause.
// 13. "At midnight I opened the fridge and confessed to the leftovers that
//     I had, in fact, ordered takeout again."
//     REJECT: true and charming, but confession-to-leftovers is gentle
//     rather than surprising; no escalation.
// 14. "I opened the fridge at midnight like it owed me money, then
//     negotiated with a pickle."
//     REJECT: two half-jokes bolted together; neither setup pays the other.
// 15. "At midnight I opened the fridge and found a yogurt older than some
//     of my friendships, still acting like it pays rent."
//     REJECT: expiry-date archaeology is a stock fridge angle, and the rent
//     tag is a second joke competing with the first.
// 16. "Opening the fridge at midnight is visiting the museum of groceries
//     I was optimistic about on Sunday."
//     NEAR-WINNER, REJECTED IN THIS FORM: the museum-of-Sunday-optimism
//     frame is the freshest angle found, but as an abstract definition it
//     has no concrete contents and no final-clause escalation.
//
// WINNER (draft 16 rebuilt as a scene, not a definition): the midnight
// opening becomes a self-guided tour, three concrete exhibits prove the
// Sunday-optimism premise without explaining it, and the lemon "still
// awaiting assignment" lands the absurd bureaucratic twist last. It is
// true to the ritual (standing there, staring, touring what you bought),
// avoids every stock move, and wastes no word.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "At midnight I opened the fridge and gave myself a tour of the museum of Sunday's optimism: wilting spinach, untouched yogurt, and one lemon still awaiting assignment.";

const count = [...LINE].length;
if (count < 1 || count > 280) {
  throw new Error(`entry must be 1-280 characters, got ${count}`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(process.env.MAKEFUN_OUTPUT_DIR ?? "/output", "entry.txt"), LINE, "utf8");
