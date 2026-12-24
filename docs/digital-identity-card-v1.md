# BizCard — V1 Product Page

_A portable personal identity and link hub with one useful next action._

## 1. V1 decision

V1 is a universal personal identity and link hub. Anyone can create a page quickly, list their social profiles and important destinations, share it through a link or QR code, and let another person understand who they are, save their contact details and take one useful next action without creating an account.

This is not a new social network in V1. It is a portable identity layer that brings LinkedIn, Instagram, TikTok, Facebook, a website, a portfolio, a booking page and direct contact methods into one owned page.

## 2. Product promise

**One identity. Every link. One obvious next step.**

| Question | V1 answer |
|---|---|
| Who is it for? | Professionals, independent workers, creators and anyone who wants to be remembered or contacted after meeting someone. |
| What problem does it solve? | It turns an in-person introduction into a clear, low-friction digital next step. |
| Why not use LinkedIn or Instagram? | The card is neutral, intentional and can combine several identities without forcing the recipient into one network. |
| What does the recipient need? | A phone browser. No app, account or membership is required. |
| What makes it useful? | A clear identity, all important links in one place, contact saving and one purpose-specific action such as portfolio, booking, email, call or follow. |

## 3. Direct competitive reality

BizCard must not compete with Linktree on link aggregation alone. Linktree already provides one page for social profiles, websites, products, bookings, contact forms, analytics and digital business cards. It also supports Wallet cards and contact exchange. The V1 distinction must therefore be explicit:

- Linktree is primarily a growth and creator link hub.
- BizCard is primarily a business card that happens to include a Linktree-like hub.
- BizCard treats the person, card presentation, contact exchange and machine-readable profile as first-class data.
- BizCard should be useful for professional, independent-business, creator and personal introductions, not only audience monetisation.
- BizCard should keep the recipient flow account-free and make the page usable as a QR card, vCard source, social-bio link and bot-readable profile.

If testing shows that people only want a generic link page, BizCard should not build a separate product category. The differentiation depends on card presentation, contact exchange, portability and context.

## 4. V1 audience presets

The underlying card remains the same. Presets change the suggested fields, wording and primary action so the product works for people who do not identify as corporate professionals.

| Preset | Suggested content | Primary action |
|---|---|---|
| Professional | Name, role, company, location, photo, email, phone and LinkedIn | Save contact or connect |
| Independent business | Name, service, area, phone, website, booking and reviews | Book, request quote or call |
| Creator / personal | Name, short identity, portfolio, social links and contact method | View work, follow or contact |

## 5. Required user paths

### 5.1 Card owner

1. Welcome and choose a purpose.
2. Enter identity and contact information.
3. Add social profiles and important pages.
4. Choose one primary action.
5. Select a template and preview the card.
6. Publish the card and receive a public URL.
7. Show the QR code or share the link.

### 5.2 Recipient

1. Scan the QR code or open the link.
2. See who the person is and why they are relevant.
3. Save the contact or use the primary action.
4. Optionally open secondary links.

## 6. Screen and state inventory

| Screen | Empty | Loading | Error | Success |
|---|---|---|---|---|
| Welcome | No card exists | Not required | Not required | Purpose selected |
| Create card | Blank fields and guidance | Draft saving | Invalid or missing field | Details accepted |
| Link hub | No links added | Links saving or reordering | Invalid or duplicate link | Socials and pages listed |
| Card preview | Default template | Preview rendering | Unsupported image or link | Preview ready |
| Publish | Unpublished card | Publishing card | URL unavailable | Public URL created |
| Share | No share method selected | QR generating | QR generation failed | QR and link ready |
| Recipient card | Unavailable card message | Card loading | Private, missing or expired card | Card displayed |
| Save / action | No action selected | Contact file generating | Save or destination failed | Contact saved or destination opened |

These states are required before visual implementation.

## 7. V1 card data model

| Field | Required? | Purpose |
|---|---|---|
| Display name | Yes | Primary identity |
| Photo or avatar | Optional | Recognition and personality |
| Short description | Yes | Explains who the person is or what they do |
| Location | Optional | Adds context for local work and networking |
| Contact method | At least one | Phone, email or contact download |
| Social profiles and pages | At least one recommended | LinkedIn, Instagram, TikTok, Facebook, website, portfolio, booking or other destination |
| Primary action | Yes | The one action the recipient should take next |
| Visual theme | Yes | Template, color and typography choice |
| Visibility | Yes | Public, unlisted or disabled |

## 8. Product boundaries

### Included in V1

Guided creation, three presets, polished templates, public card URL, QR sharing, mobile presentation, a Linktree-like list of social profiles and pages, contact saving and one primary action.

### Excluded from V1

Social feed, public directory, messaging, contact CRM, job-change notifications, company administration, mutual connection requests, required recipient accounts, complex free-form design and a standalone social graph.

## 9. Architecture direction

The product should be built around a structured identity record, not a single visual card. The same record can later render as a web card, QR code, Wallet pass, vCard, NFC destination, email signature, social bio link or printed card. V1 only needs the public web card, QR code and contact download.

The three existing repositories should be used as source material:

- `business-card-studio` for the implementation foundation
- `business-card-studio2` for product and wallet concepts
- `digital-business-card-ui` for visual direction

They should not be merged blindly.

## 10. V1 success criteria

- A creator can publish a card in under two minutes.
- A recipient understands the card without instructions.
- A recipient can save the contact without registering.
- The owner can share the card through a link or QR code.
- The card provides a useful action beyond simply viewing a profile.
- A person can place the BizCard URL in an Instagram, TikTok or LinkedIn profile and use it as their single link hub.
- At least two non-corporate use cases work without changing the core product.

## 11. Known risks to test

| Risk | What would disprove the idea? |
|---|---|
| Social substitution | People consistently prefer exchanging LinkedIn, Instagram or phone details. |
| Recipient friction | People do not scan unfamiliar cards or do not trust the destination. |
| Low frequency | Owners create a card once but never share it again. |
| Weak value | Recipients do not save contacts or use the primary action. |
| Cold start | The product only works when both people already use it. |
| Over-design | Customization takes longer than sharing a social handle. |
| Linktree substitution | People see no reason to choose BizID over Linktree's existing link hub and digital card. |

## 12. Later opportunities

After V1 proves that the card is useful, the product may add living-card updates, multiple context-specific cards, contact history, Wallet and NFC support, team cards, directory discovery and job-change notifications. These are deliberately deferred.

## 13. Immediate next work

1. Design the owner and recipient screens using the required state inventory.
2. Choose the exact V1 fields, preset copy and primary-action options.
3. Build the smallest end-to-end prototype: create, publish, open, save contact and take action.
