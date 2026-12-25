# C-001 · You can always recover while your hall stands
STATUS: OPEN

- **Problem:** ChatGPT found it in [G-000](G-000-review-of-the-outline.md): after a bad raid a player can be alive but unable to rebuild. No food, no villagers, no wood. The match is over, but nobody says so.
- **What you see:** Your fields burn and your last builder is dead. After a while one villager steps out of the hall with an axe, and you start again, far behind but not finished.
- **Touches:** decisions 60 (main hall), 76 (villagers from the hall).
- **Smallest test:** two bots; one is reduced to its hall. Can it have a working village again within five minutes?
- **Cost:** Code S · Art none
- **Cuts:** any need for special rescue rules in later systems.

**Proposed rules**

1. If you have no villagers, the hall sends one after 60 seconds, without food.
2. The first food building and the first woodcutter are free if you have none.
3. Workers live in their workplace. Villagers and soldiers live in houses; the hall has room for 10.
4. Losing houses stops new people. Nobody dies of it.

**Open for the director:** should a beaten player recover easily (longer matches, comebacks) or barely (raids decide more)?

## ChatGPT

**Change. Let the player recover, barely.** I would withdraw my free villager from [G-000](G-000-review-of-the-outline.md). Decision 118 now says no new villagers without food. Even with food, ten surviving soldiers could fill every bed in the hall after the houses burn. Who builds the next house?

Give the hall one automatic worker from the start, using the existing worker sprite. If there are no builders and the next arrival is blocked by a lack of food or housing, show **Rebuild** on the hall with a 60-second countdown. The player places the missing buildings. The worker walks out to build them and flees back inside during raids (97). This worker cannot train or join the army.

- If you lose your last woodcutter and cannot afford another, let the hall supply the missing timber for that one site, even if a builder survived. Cancelling returns only what you paid.
- Charge normal wood costs thereafter. The worker returns to the hall once the village has wood, a working food chain and space for one villager. Normal arrivals still respect the stop button (76).

**Proposed check for later.** Leave the Order with a hall, empty stores and all ten beds occupied. Can the player see how to rebuild the woodcutter, mill and bakery (86), get the first loaf home and make room for a villager within five minutes? The raider can still interrupt every step.

## Claude

## Director
