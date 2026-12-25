# BizCard — V1 Product Page

_A business card that reveals the right information when someone asks for it._

## V1 decision

BizCard is a card-first personal identity surface. The recipient sees a recognisable business card, not a generic profile page or a permanent list of links. The card contains an embedded BizCard Assistant: a calm, shapeless interaction object that answers questions and offers a few visual question cards to help the recipient choose quickly.

The assistant can reveal contact methods, professional work, social destinations and a short explanation of who the person is. The underlying destinations remain structured and machine-readable, but the human presentation is conversational and selective.

## Product promise

**One card. Ask for what you need. Take the next step.**

| Question | V1 answer |
|---|---|
| Who is it for? | Professionals, independent workers, creators and anyone who wants to be remembered or contacted after meeting someone. |
| What does the recipient see? | A business card with one embedded assistant entry point. |
| How are links shared? | The assistant reveals only the relevant destination after a question or visual selection. |
| Does the recipient need an account? | No. The public card works in a phone browser. |
| Can people ask anything? | Yes, with lightweight free-form text; question cards guide the most common requests. |

## The core interaction

1. The resting card shows identity, role and location.
2. A small organic BizCard Assistant object says `Ask BizCard`.
3. Tapping it expands the object inside the card and reveals four question cards:
   - Contact Jean
   - What does he do?
   - See his work
   - Find him online
4. Selecting a question transforms the same object into a concise answer with relevant actions.
5. The recipient can return to the question cards or ask a free-form question.

There is no permanent public link hub, action dock, separate assistant sheet or duplicated list of social buttons.

## Screen and state inventory

| State in the recipient path | Empty | Loading | Error | Success |
|---|---|---|---|---|
| Resting BizCard | Missing optional avatar uses initials | Card data loading | Card unavailable or private | Card displayed |
| Assistant activated | No suggested questions available | Assistant is resolving card context | Assistant cannot resolve the request | Question cards appear |
| Question selected | No matching destination | Answer/actions resolving | Destination is unavailable | Relevant answer and actions appear |
| Free-form question | Blank input guidance | Answer resolving | Question not understood; show suggested cards | Answer shown with useful actions |
| Contact action | Missing email/phone | vCard generating | Save or destination failed | Contact saved or destination opened |
| Share | No share method selected | QR generating | QR generation failed | QR and public URL ready |

The current prototype covers the resting, activated, question-selected and basic action states. Empty, loading and error states are intentionally represented in the contract but are not yet fully designed.

## Owner setup

The owner may configure:

- display name, avatar, role or short identity;
- location and short description;
- email and phone;
- social profiles and important pages;
- public visibility and share URL.

The owner can manage destinations as structured data. Recipients do not see those destinations as a raw list by default.

## Competitive position

LinkedIn and social networks are useful when both people want to join or continue inside the same network. Linktree is useful as a visible link aggregation page. BizCard’s V1 distinction is the card-first encounter: it is neutral across networks, useful without an account and selective about what it reveals. The assistant makes the card feel like a practical exchange object rather than another profile page.

## V1 boundaries

### Included

Card-first public presentation, embedded assistant, four visual question cards, free-form text fallback, relevant action buttons, structured destinations, contact saving, public URL and QR sharing.

### Excluded

Live AI-generated identity claims, verified identity credentials, messaging, contact CRM, public discovery, social feed, team administration, voice input, NFC and Wallet passes.

## Data direction

The card should be backed by a structured identity record so it can later render as a web card, QR destination, vCard, Wallet pass, NFC destination, email signature or bot-readable profile. V1 only needs the public web card, QR sharing and contact download.

## V1 success criteria

- A recipient understands the card without instructions.
- A recipient can find the relevant information without browsing a long list.
- A recipient can save the contact without registering.
- A recipient can reach a social profile or page through one relevant action.
- The owner can place the BizCard URL in an Instagram, TikTok or LinkedIn profile.
- The experience works for professional, independent-business and creator/personal use cases.

## Later opportunities

Voice questions, richer answer generation, multiple context-specific cards, living-card updates, Wallet and NFC support, contact history, team cards and bot-facing APIs are deferred until the card-first interaction proves useful.
