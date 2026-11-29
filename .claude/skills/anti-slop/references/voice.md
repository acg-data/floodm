# The house voice, in pairs

Every "before" below was live on floodmitigators.com in November 2026. Every "after" is what replaced it. Read a few before writing, and come back when a sentence feels off but you cannot say why.

## The standard

This is the French drain page (`src/data/services.ts`). It is the voice to match.

> Houston’s heavy clay soil takes in water slowly, and much of the city is close to flat. After a hard rain, water that can’t soak in and can’t run off just sits: in the lawn, in the side yard, in the flowerbeds and against the slab. A day later it’s still there, and the grass in that spot never quite recovers.
>
> A French drain gives that water a path. It’s a sloped trench lined with filter fabric, filled with washed gravel and bedded around a perforated pipe.

What it does:

- Names physical things: clay, slab, trench, fabric, gravel, pipe.
- Follows the water from where it is to where it goes.
- Uses short sentences with one idea each. The verbs carry them: sits, soaks, gives, drops, flows.
- Talks to "you" about "your yard" and says "we" for the crew.
- Uses a number only when it is real ("0.623 gallons per square foot per inch of rain").
- Has headings that say something: "What’s happening under the grass." "From the first look to the last shovel."

## Say what happens to the water

| Before | After |
| --- | --- |
| Give the control room to move through its operating cycle. | The float turns the pump on and off, and it needs room to rise and fall. |
| Distinguish sediment restriction from damage to the crossing. | Sediment can be cleaned out. A crushed or shifted pipe has to be replaced. |
| Connect the downspout to a suitable discharge route instead of leaving the water at the wall. | Connect the downspout to a buried line that carries the water away from the wall. |
| Manage the source, surface flow and discharge point together so water is not released onto vulnerable soil. | Deal with where the water comes from, how it crosses the yard and where it empties, so it does not pour onto bare soil. |
| Reliable protection when heavy rain has nowhere to drain. | Pumps water out when the yard sits too low to drain on its own. |

The first "before" is the one to remember. It read fine to a spellchecker, said nothing, and was then machine-translated into Spanish as an instruction to let "the control room" advance through its cycle. Vague English does not survive translation.

## Use the plain noun

| Before | After |
| --- | --- |
| Private work cannot assume permission to modify shared infrastructure. | Changes to shared drainage need the owner’s permission first. |
| A proposed outlet, driveway crossing or work in a right-of-way needs the appropriate local review. | A new outlet, a driveway crossing or any work in the right-of-way needs the city’s review. |
| Your proposal identifies the work area, materials, access, finish restoration and responsibilities for any specialist work. | Your estimate lists the work area, the materials, how we get equipment in and what we put back when we finish. |
| No obligation. Scope and pricing are confirmed before work starts. | No obligation. We confirm the work and the price with you before anything starts. |

If you are about to write "the receiving infrastructure", ask what it is on this lot. It is a ditch, a pipe or the street. Write that.

## State the limit once, plainly

| Before | After |
| --- | --- |
| That requirement is established before construction; we do not promise that every wall is a permit-free landscape feature. | We settle that before construction starts. |
| Turf restoration is a defined part of the proposal; it does not imply replacement of every area of the property. | Your estimate says which areas get new turf, so you know what is covered. |
| A visible outlet alone does not establish that water has a continuous path to it. | An outlet you can see only helps if water has a clear path to reach it. |
| Houston 311 can receive public-drainage reports; it is not a substitute for evaluating a private pipe. | Houston 311 takes reports about public drainage. A pipe on your own lot still has to be checked on site. |

The limits that matter stay, in ordinary words: "Yard drainage handles the water that falls on and runs across your lot. It won’t hold back Buffalo Bayou, or any bayou, creek or street that’s overtopped."

## Talk to the homeowner, not the auditor

| Before | After |
| --- | --- |
| Coverage confirmed by Flood Mitigators; local planning notes reviewed November 27, 2026. This page describes service from our Houston business and does not represent an office in Tanglewood. | We serve Tanglewood from our Houston location. Local notes last reviewed November 27, 2026. |
| Our Houston team serves the Greater Houston service area. These are service visits from one business, with one central contact; a neighborhood page does not represent an additional office. | We serve Greater Houston from one Houston location, with one team and one number to call. |
| Advertising tags stay disabled on the preview website and when this site detects a Global Privacy Control or Do Not Track signal. | The tags stay off when your browser sends a Global Privacy Control or Do Not Track signal. |
| This guide walks through the zones you’ll see on a FEMA flood map… | Below are the zones you’ll see on a FEMA flood map… |

The honest fact survives in each case (one location, no local office, tags can be turned off). What goes is the sentence about the page.

## Do not imply a record you do not have

| Before | After |
| --- | --- |
| Services Bellaire homeowners ask us about. | Drainage services for Bellaire homes. |
| Questions from Bellaire homeowners. | Bellaire drainage questions. |
| Neighborhoods where we often recommend it. | Available across Greater Houston, including these areas. |
| 64 questions Houston homeowners ask us — about onsite assessments… | 64 answers about onsite assessments… |
| On the lot, we often find yards that now drain toward the house… | A rebuilt lot can leave the yard draining toward the house… |

These were generated for 35 areas at once. Nobody had a list of what Bellaire homeowners ask. If the owner supplies real questions from real jobs, use them and say where they came from.

## Sentence shapes to rewrite

| Before | After |
| --- | --- |
| Your lot, your grade, your outlet — not a generic checklist. | Designed for your lot, your grade and your outlet. |
| No sign-up, no sales pitch — just what we’d tell a neighbor. | …written the way we’d explain it to a neighbor. No sign-up needed. |
| If an engineer recommends better drainage as part of the solution, that’s where we come in… | If an engineer recommends better drainage as part of the repair, we can build it from their recommendations. |
| Water that can’t soak in and can’t run off just sits — in the lawn, the beds and against the foundation. | Water that can’t soak in and can’t run off just sits in the lawn, in the beds and against the foundation. |

A contrast with something nobody proposed ("not a generic checklist"), a run of three, a dash before the payoff: each is fine once in a book and tiring on every page of a website.

## Make templates produce sentences

A template that lower-cases a name or glues two phrases together will be wrong on some page. These were live:

| What the template built | The fix |
| --- | --- |
| Request your yard & french drains estimate. | The service name moved to a label above the heading ("Yard & French drains · Greater Houston"). The heading is now "Request your free estimate." on every page. |
| Request your drainage assessment estimate. (35 area pages) | Same fix. |
| Why root Re-Router matters here. | `midSentence()` in `src/lib/text.ts` keeps proper nouns capitalized. Use it whenever a service name goes inside a sentence. |
| …and in Katy, Barker Reservoir (nearby) matters. | The label written for a tag ("Barker Reservoir (nearby)") is stripped to the plain name before it goes in a sentence. |
| French drain or catch basin? Start with a clear plan. (the same second line on 39 guides) | The guide title stands alone as the heading. |

When you add an interpolation, build the site and read the result on the longest name, the shortest name and a name with "&" or a hyphen in it.

## Cut the shared paragraph

Each of the 39 short guides carried about 170 words that were identical on every one, under the headings "Turn the observation into a defined scope" and "Check the appropriate official resource". They now end with three short lines: what to tell us, the related service by name, and a reminder to call 811 before digging. The guides got shorter and better. When the same advice appears on every page, it belongs on one page that the others link to.
