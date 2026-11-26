# The prospectus: what it is for, and how the site should work

## 1. What kind of document this is
Read as a whole, the 18 slides follow the order of an offering document. They are not a brochure.

| Offering document section | Slides |
|---|---|
| Background and precedent | 01, 02, 03 |
| Track record | 04, 05, 08 |
| Operating model | 06, 07, 09, 10, 11 |
| Strategy | 12 |
| Governance and controls | 13, 14, 15 |
| Structure | 16 |
| The offer (December 2026 programme) | 17 |
| Purpose | 18 |

It ends with a dated call to action: a proposed December 2026 programme, with founding roles to fill. That means the prospectus is a **recruitment instrument with a deadline**. It is not a description of a company that already exists. The site should be judged on one thing: whether the right people leave knowing their seat and having taken a first step.

## 2. Who must be persuaded, and of what
Each reader has to make a different decision.

- **Sialkot business families and diaspora capital.** Should I be a founding shareholder? They need precedent, discipline and structure (02, 13, 14, 16).
- **Experienced operators and potential directors.** Is this more valuable than building alone? (15, 16, 11)
- **Manufacturers and suppliers.** Should I prepare for the programme, and how is work awarded? (07, 13, 17)
- **Professionals (machinists, photographers, engineers).** Will my standing be recognized and paid? (11, 08, photographers offer)
- **Clients and buyers.** Can they deliver across disciplines? (05, 10)

The same page cannot persuade all five by saying more. It persuades each of them by letting them see their own seat.

## 3. The strongest asset is the precedent
Slide 02 carries the most weight in the whole deck. Sialkot's merchants paid for their own dry port (1984), airport (2001) and airline (2015) when the state did not provide them. Dignitas is the next item in that line: an institution for developing enterprises, built by the same community, for the same reason.

The site shows this rather than stating it. The timeline runs 1984, 2001, 2015, then a fourth slot, **2026 · in formation**, which is left open. Everything after that explains what fills the slot and who fills it.

## 4. The engine underneath
Five slides repeat the same gate from different seats (06, 13, 14, 15, 17): define → qualify → evaluate on merit → authorize → verify. That gate is the product. Products, people, facilities and technology pass through it. Its honesty, which is the "not claimed" fine print on every slide, is what makes it credible to people who have been burned before.

The visitor is shown this by running it. One real undertaking, the lumbar support belt, goes through the gate. The visitor scores suppliers blind, matches the right capital and is allowed to choose **Stop**.

## 5. How this connects to the rest of dignitas.pk
The prospectus describes the institution. The current homepage (clearing house, product passports, events) describes the first systems that institution operates. Slide 10 is where they meet: the passport on the leather bag. In the prospectus, those live pages appear as evidence ("this exists today") and are labelled differently from what is proposed.

## 6. How the site behaves
- **Entry.** The precedent timeline with the open 2026 slot, then one question: "Where would you sit?" The visitor picks Capital, Leadership, Supplier, Professional or Client. The choice can be skipped and changed at any time.
- **Four sections, not 18 tabs.** Why Sialkot · How it decides · What exists today · What you would join. The visitor's seat orders the chapters inside each section and marks the ones most relevant to that seat.
- **Every chapter has one thing to do** that proves its point. These are the interactions from the earlier plan, including the blind supplier scoring, the capital matching, the qualification ladder, the shared-capacity curves and the NFC passport tap.
- **"Claimed / Not claimed"** is a visible toggle on each chapter, written in plain words.
- **The ending is built from what the visitor did.** It summarizes their seat, the chapters they spent time on and the next step for that seat in the December 2026 programme, followed by one button: register interest.

## 7. Decisions only you can make
- Whether "register interest" should save submissions (this uses the existing backend) or just open WhatsApp or email.
- Whether the prospectus becomes the main story of dignitas.pk, or stays a separate document linked from it.
- Which seats are actually open now. For example, slide 16 says "no offer of shares", so the Capital seat may need to be "register to be informed" rather than "invest".

## Technical details
- `registry.ts` entries gain `section`, `seats[]`, `gate?` and `claims {claimed[], notClaimed[]}`.
- A Zustand store persisted to sessionStorage holds the seat, visited chapters, interaction outcomes and the belt's progress. The seat is also kept in `?seat=` so links can be shared.
- The pill bar is replaced by a four-section rail on desktop and a sheet on phone.
- Chapter components go in `src/components/prospectus/chapters/`. Build order: entry with timeline and seat, then the "How it decides" chapters, then the rest, then the ending.
