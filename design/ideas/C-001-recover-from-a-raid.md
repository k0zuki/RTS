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

## Claude

## Director
