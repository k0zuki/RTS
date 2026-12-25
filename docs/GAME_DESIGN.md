# Medieval fantasy RTS · Game design

**UNDECIDED** — The game title is undecided. This document describes the design. A rule appearing in a sketch, prototype example or balance table does not by itself establish approval.

| Status | How to read an entry |
| --- | --- |
| APPROVED | The direction was chosen. A later explicit change takes precedence over an earlier example. |
| PROPOSED | A working design, candidate name, numerical example, test or earlier alternative. Superseded examples are identified in place. |
| UNDECIDED | No choice has been made. An unspecified cost, effect or limit is undecided, never implicitly zero. |

**Decisions numbered 55 and higher in [DECISIONS.md](DECISIONS.md) take precedence over this document. The current outline of the whole game is [GAME_OUTLINE.md](GAME_OUTLINE.md); this document is its history.**

[Decisions](DECISIONS.md) · [Open questions](OPEN_QUESTIONS.md) · [Art direction](ART_DIRECTION.md) · [Concept art](../art/CONCEPTS.md)

## Contents

- [1. Setting and player experience](#1-setting-and-player-experience)
- [2. Civilizations](#2-civilizations)
- [3. Population and living economy](#3-population-and-living-economy)
- [4. Buildings, walls and siege](#4-buildings-walls-and-siege)
- [5. Recruitment, disciplines and training](#5-recruitment-disciplines-and-training)
- [6. Unit rosters, combinations and signature abilities](#6-unit-rosters-combinations-and-signature-abilities)
- [7. Expeditions and research](#7-expeditions-and-research)
- [8. Combat, stamina, recovery and experience](#8-combat-stamina-recovery-and-experience)
- [9. Controls, orders and collision](#9-controls-orders-and-collision)
- [10. Maps, terrain and visibility](#10-maps-terrain-and-visibility)
- [11. Victory, deferred systems and first playable tests](#11-victory-deferred-systems-and-first-playable-tests)

## 1. Setting and player experience

**APPROVED** — This is an RTS about an exaggerated fantasy version of 13th-century Europe. Four civilizations raise distinct settlements and small, individually controlled armies. The Teutonic Order, Baltic Pagans, Golden Horde and Byzantine Empire all draw on the same broad economy and training rules. Their ways of making war and their reasons for venturing into the wilderness differ.

**PROPOSED** — Use roughly 1230–1300 as a loose frame for the Baltic crusades, Mongol invasions and a fragmented Europe. Exaggerate cultural imagery, equipment, folklore, engineering and chronology to serve the game. The faction concepts and military institutions are fictional interpretations. The world can include ancient trees, standing stones, old shrines, monasteries, ruins and machinery predating the player's settlement.

**APPROVED** — Keep magic and extraordinary abilities limited and specific to the civilization. Bells, omens, ritual objects, ancestral traditions, alchemy and machinery carry those differences. The art direction is a gritty painted diorama at a fixed camera angle and zoom. See [Art direction](ART_DIRECTION.md) for the visual references and camera study.

**UNDECIDED** — The atmosphere, seriousness of the writing, level of dark humor, exact historical liberties, political relationships, overarching story and campaign are undecided. The weathering and grit of the artwork do not settle the narrative tone.

### Player decisions and influences

| Status | Influence or decision | What the player does |
| --- | --- | --- |
| APPROVED | Battle Realms | Receive villagers over time, send them through physical training buildings, combine disciplines and decide when to spend stamina running. |
| APPROVED | Stronghold and Stronghold Crusader | Watch production and delivery happen in the settlement. Choose where to build, plan walls and commit builders to finish each section. |
| APPROVED | Red Alert 2 and 3 | Command recognizable asymmetric factions with straightforward selection and orders. Keep manual combat abilities uncommon. |
| PROPOSED | Dawn of War | Borrow the weight of close combat, physical engagements, meaningful territory and the importance of support. Mandatory squads and morale are outside the current rules. |
| APPROVED | Settlement growth | Divide controllable villagers between expansion, repairs and training. Workplaces handle the daily labor of production. |
| APPROVED | Military composition | Keep an experienced lower-tier fighter or sacrifice combat rank to learn a new role. Choose a small force that can use the ground and support its specialists. |
| APPROVED | Expeditions | Rush a trained specialist to a site, wait for guards or contest the road. A Baltic Krivis may later evolve into an Omen Walker. |
| PROPOSED | Territorial control | Control routes, useful terrain and resources through presence and movement. Scouts can intercept an escort without mandatory capture points or a patrol command. |

### Pace and match progression

**APPROVED** — Use a moderate pace, organic technological development and destruction as the first victory mode. A player can specialize early by investing in an expedition, or defend a functioning settlement and train conventional forces first.

| Status | Illustrative match clock | Activities to watch for |
| --- | --- | --- |
| PROPOSED | 0–5 min | Establish food and material production, put villagers to work and begin building. |
| PROPOSED | 5–10 min | Explore, train basic troops, attempt early expeditions and make first contact. |
| PROPOSED | 10–20 min | Raid deliveries, contest approaches, research and cross-train hybrids. |
| PROPOSED | 20–30 min | Deploy Tier III or signature troops, fortify held ground and exploit faction advantages. |
| PROPOSED | 30–45 min | Commit larger armies, breach defenses and destroy the opposing settlement. |
| PROPOSED | 25–45 min overall | Current match-length target. An earlier vertical-slice estimate was 20–35 minutes. These examples allow rushes and overlap between stages. |
| UNDECIDED | Final duration | undecided. There are no chosen clock gates for recruitment, research or victory. |

## 2. Civilizations

| Status | Faction | Military identity | Settlement and economy | Extraordinary element |
| --- | --- | --- | --- | --- |
| APPROVED | Teutonic Order | Discipline, professional heavy infantry, knights and fortification | A fortified settlement | Faith, relics and bells |
| APPROVED | Baltic Pagans | Adaptability, ambushes and forest warfare | Timber villages integrated with terrain | Sacred places, sacrifices, omens and ravens |
| APPROVED | Golden Horde | Mobility and mounted warfare | Camps | A faction-specific special ability, final form undecided |
| PROPOSED | Golden Horde tactics | Mounted archery, raiding and hit-and-run engagements | Steppe camps | Shamanism, ancestral sites and drums |
| APPROVED | Byzantine Empire | Ingenuity, combined arms and specialized machinery | Urban institutions and scholarship | Engineering, with alchemy available as a direction |
| UNDECIDED | All factions | Exact combat bonuses, final lineup and technology prerequisites are undecided. | The degree of economic asymmetry and settlement mobility is undecided. | The balance between pure mechanics and alchemy for Byzantium is undecided. |

**PROPOSED** — The Order expands slowly, then becomes difficult to push off a narrow approach defended by shields, crossbows and heavy troops. A Preacher needs a safe way to bring back a relic. The Balts can spread among woodland paths, fight from concealment and use a raven to check an approach before escorting a specialist.

**PROPOSED** — The Horde can lure pursuing troops away while a Shaman visits an ancestral site. Horse archers can spend a drumbeat on a chase or a withdrawal. The Byzantines can bring experimental machines forward behind infantry, with a Mechanist keeping a heavy lion in service. Trade, mercenaries, court scholarship and military traditions were suggested as additional Byzantine influences.

**PROPOSED** — The same forest can obstruct an Order force, provide concealment for the Balts, impede Horde riders and supply Byzantine industry. Apply advantages to particular units to avoid giving every villager, healer and fighter the same terrain expertise.

## 3. Population and living economy

### Populations

| Status | Population | Limit per player | Source and control |
| --- | --- | --- | --- |
| APPROVED | Military | 50 maximum | Individual soldiers. Civilian populations are separate. |
| APPROVED | Economic workers | undecided | Economic buildings generate their own occupational workers. They perform their jobs automatically and are separate from controllable villagers. |
| APPROVED | Controllable villagers | undecided | Arrive naturally at the settlement. The player directs construction, repair, expansion and training. A villager needs training before undertaking an expedition. |
| PROPOSED | Economic workers | 30–50 | Working target for all workplaces combined. A dedicated upper bound could prevent unrestricted staffing through building spam. |
| PROPOSED | Controllable villagers | 8–12 | Working target for the pool that can become builders, fighters or specialists. |
| PROPOSED | Typical deployed army | 20–35 | A field force can leave room for defenders, specialists and reinforcements. |
| PROPOSED | Total population with a full army and both civilian pools filled | 88–112 | Earlier example based on the proposed civilian ranges. |
| PROPOSED | Specialists, signature units and siege engines | Within the 50 military slots | Count a trained unit once, preserving its slot during retraining. A crew and its machine could use one slot together. |
| UNDECIDED | Exceptional units and transitions | undecided | Slot weighting, when a trainee first reserves a slot and what happens to a queued path at the cap are undecided. |

**PROPOSED** — Housing, food and settlement conditions could influence natural arrivals and workplace replacement. A new recruit comes from the controllable pool. The player weighs one more farm or wall repair against sending that person to train. A dead soldier costs training time and a potential builder, while a raid on automatic workers interrupts the flow of goods.

**APPROVED** — Workplace staff should be visually distinct from controllable villagers.

**PROPOSED** — Distinguish farmers, lumberjacks, miners, blacksmiths, bakers and transporters. A staffed lumber camp could generate two lumberjacks. They walk to trees, chop wood, carry logs and deliver to a stockpile. Workers can die or flee. A surviving workplace replaces lost staff gradually when settlement conditions permit. A blacksmith is an occupational example only. Equipment manufacturing is deferred.

**PROPOSED** — Workplaces could offer pause, resource priority, evacuation and work-area controls. One suggested automatic training safeguard reserves a free villager for repairs and rebuilding, with manual override. Direct commands to individual economic workers are outside the proposed scheme.

**UNDECIDED** — Arrival intervals, staff counts at other workplaces, housing rules, food consumption, replacement delays, starting stockpiles, worker carrying capacity, delivery time, stockpile range, depleted resource behavior and the effect of interrupting a delivery are undecided.

### Resources and production

| Status | Spendable resource | Intended use | Production example |
| --- | --- | --- | --- |
| APPROVED | Food | Population support and recruitment | Agriculture or herding |
| APPROVED | Wood | Construction | Forestry and log delivery |
| APPROVED | Iron | Military training and heavier troops | Mining |
| APPROVED | Wealth | Advanced training, trade and services | Trade |
| UNDECIDED | Resource prices, gathering rates and building costs | undecided | Final conversion rates and individual building requirements are undecided. |

**APPROVED** — Workers manage physical intermediate goods. The player sees production chains without having to order every delivery or manage a separate manufactured-equipment inventory.

| Status | Faction | Production and recruitment examples |
| --- | --- | --- |
| PROPOSED | Teutonic Order | Farm → mill → bakery → food stock. Agriculture feeds a settlement organized around military institutions. |
| PROPOSED | Baltic Pagans | Gathering, hunting, forestry and farming support distributed villages and warrior traditions. |
| PROPOSED | Golden Horde | Herd → camp → food stock. Herding, raiding and clan training support a mobile army. Herding as an economy is separate from the removed horse-taming requirement. |
| PROPOSED | Byzantine Empire | Trade and industry support an Academy, workshops and potential mercenary services. |
| UNDECIDED | All factions | Full asymmetric production chains, trade routes, hiring mechanics and whether the four economies diverge in the first playable map are undecided. |

## 4. Buildings, walls and siege

**APPROVED** — Place ordinary buildings freely on suitable terrain. Villagers construct and repair them. Drag out a wall plan, then commit a construction crew to build sections in sequence. A planned wall alone should not provide a complete defense.

**PROPOSED** — Show a building physically taking shape. A wall crew can follow the [planned perimeter](../art/concepts/11-Wall-Construction.svg) automatically. Restrict rotations to four directions for the first test if entrances stay readable from the fixed camera. Snap adjoining wall pieces. Change navigation as a segment becomes functional, a gate opens or shuts, or a breach appears.

**UNDECIDED** — Whether ordinary buildings rotate, their footprints, construction slopes, rotation increments, refunds, allowable worker counts per job, resource payments during construction, unfinished collision and simultaneous building jobs are undecided.

### Building inventory from the design discussions

| Status | Building or location | Function or limitation |
| --- | --- | --- |
| PROPOSED | Village Hall, main hall, settlement building | Arrival point and rally origin for controllable villagers. Destruction of the last main hall is one possible win condition. These names refer to a working example. |
| PROPOSED | Housing | Could support natural population growth. Exact housing mechanics are undecided. |
| PROPOSED | Farms, mills, bakeries, food stock or warehouse | Physical food chain, with staff moving goods between buildings. |
| PROPOSED | Lumber camp or woodcutter’s hut, mine, stockpile | Resource jobs and deliveries. The number of stockpile types is undecided. |
| PROPOSED | Barracks, Archery Range, Forge | The first generic training example. A peasant trains into a Spearman, Archer or Hammerman. The forge does not settle equipment production. |
| PROPOSED | Training institutions, specialist building, stable or equivalent | Basic, hybrid and advanced training. Ordinary training at a stable replaces the early wild-horse requirement. Exact building-to-discipline assignments are undecided. |
| PROPOSED | Teutonic Chapter House | Research and architectural study with a belfry. Fortified Gothic and brick buildings, stone walls, gatehouses and defensive towers. |
| PROPOSED | Baltic Warrior Lodge, Hunting Lodge, Sacred Grove | Warrior and hunter instruction, ritual training and a proposed research institution. Earlier Grove training produced a Vaidila. The current expedition role belongs to the Krivis. The home Grove and a field aukuras serve different purposes. |
| PROPOSED | Baltic timber hall, resource huts and defenses | Wooden hillfort, timber hall, palisades, earthworks and potential concealed traps. |
| PROPOSED | Horde camp, Council Yurt, stable | Food delivery, research and riders. Portable barricades, stakes and light watchtowers suit mobile forces. Relocatable camps were an early idea. |
| PROPOSED | Byzantine Academy, workshops and urban districts | Research, academic or technical training and machine works. Reinforced walls, mechanical gates and fire defenses. |
| PROPOSED | Field chapels, shrines, groves, altars, ancestral sites and ruins | Expedition destinations in the world. Their use does not establish that players can construct them. |
| UNDECIDED | Complete build menus | Building names, prerequisites, training slots, storage, research stacking and access to every structure by faction are undecided. |

**APPROVED** — Keep siege simple initially and leave deeper Stronghold-style siege mechanics for later. Leave horse taming and the equipment production system out of the current design.

**PROPOSED** — The foundation can include structure health, separate wall sections, gate states and navigation changes on destruction. Later possibilities include defenders climbing onto walkable walls, archers firing from walls, ladders, rams, siege engines, siege towers, artillery, destructible towers, gates and wall breaches. Fire attacks on thatch, defenders throwing attackers off a wall and faction-specific siege tactics were earlier interaction ideas.

**UNDECIDED** — Ordinary infantry damage to buildings, siege engine construction and crews, the details of opening gates and climbing walls, fire propagation, repair under attack, siege construction costs and the behavior of defenders on a destroyed section are undecided.

## 5. Recruitment, disciplines and training

**APPROVED** — Train an existing villager into a soldier at a physical building. Further compatible disciplines turn that soldier into a hybrid and potentially a master. Each extra stage consumes time and resources and resets combat rank. A veteran basic unit can remain valuable in its original role. No new person is created by cross-training.

| Status | Category | Disciplines or access | Manual combat abilities |
| --- | --- | --- | --- |
| APPROVED | Tier I, basic | First training in a starting discipline | 0 |
| APPROVED | Tier II, hybrid | One additional compatible discipline | 0 |
| APPROVED | Tier III, master | A second additional discipline, the last regular training stage | Eligible |
| APPROVED | Specialist | A trainable faction role with a contextual site interaction | 0 as an ordinary Tier I unit |
| APPROVED | Signature | One initial signature per faction, tied to world interaction | Eligible |
| PROPOSED | Tier III and signature limits | One ability for a master, one or two for a signature. Try one per signature initially. | Tier III maximum 1, signature 1–2 |
| UNDECIDED | Signature counting | Whether evolving a specialist consumes a training stage, how upgrades affect rank and whether a signature can train further are undecided. | Individual loadouts are undecided. |

**APPROVED** — Keep a compact collection of valid combinations. The starting categories are melee, ranged, healing, a faction specialist and a faction-specific mounted or alternative role. The Baltic fifth slot remains open. Do not recruit the Omen Walker directly as a starting unit.

**PROPOSED** — Use authored, order-independent combinations. A hybrid that includes the specialist discipline need not inherit site access. Try restricting site orders to the dedicated specialist. A hybrid can remain a useful endpoint without a third discipline. The earlier order-sensitive alternative changes how many paths need art and balancing.

| Status | Scope | Basic | Hybrid | Master | Signature |
| --- | --- | --- | --- | --- | --- |
| PROPOSED | Compact playtest per faction | Up to 5 | 3 | 1 | 1 |
| PROPOSED | Longer-term named roles per faction | 5 | 7–9 | 3–5 | 1 initially, up to 3 later |
| PROPOSED | All possible combinations if order does not matter | 5 | 10 | 10 | Separate |
| PROPOSED | All paths if training order matters and no discipline repeats | 5 | 20 | 60 | Separate |
| UNDECIDED | Final roster | undecided | undecided | undecided | Whether more than one instance of a signature can coexist is undecided. |

| Status | Count across ordinary tiers | Per faction | Across the four factions |
| --- | --- | --- | --- |
| PROPOSED | Longer-term roster, excluding signatures | 15–19 | 60–76 |
| PROPOSED | All paths ignoring order and disallowing repeated disciplines | 25 | undecided |
| PROPOSED | All paths with order and without repeated disciplines | 85 | undecided |

### Training costs and availability

| Status | Step | Recruit | Food | Wood | Iron | Wealth | Duration |
| --- | --- | --- | --- | --- | --- | --- | --- |
| PROPOSED | Tier I | Villager | 30 | undecided | 10 | 0 | 15 s |
| PROPOSED | Tier II | Tier I | 45 | undecided | 20 | 10 | 25 s |
| PROPOSED | Tier III | Tier II | 65 | undecided | 35 | 25 | 40 s |
| PROPOSED | Expedition specialist | Villager | undecided | undecided | undecided | undecided | 30 s |
| UNDECIDED | Signature evolution or recruitment | Depends on the expedition model | undecided | undecided | undecided | undecided | undecided |
| UNDECIDED | Exact unit and faction prices | Individual substitutions and eligibility are undecided. | undecided | undecided | undecided | undecided | undecided |

**APPROVED** — Each ordinary training stage needs the recruit, material resources and time. The increasing prices above are examples pending balance.

**PROPOSED** — Use one training slot per building. The trainee is unavailable for combat while inside. Add duplicate buildings to increase throughput. Let a unit wait outside if a slot is occupied or resources are missing. Deduct resources when training begins. Show any rank loss before retraining and allow the player to interrupt the planned path.

**UNDECIDED** — Whether training order changes the outcome, how a destroyed building affects a trainee, queues across buildings, cancellation rules, refunds, extra specialist charges and precise progression prerequisites are undecided.

## 6. Unit rosters, combinations and signature abilities

**PROPOSED** — The tables preserve successive drafts. A row labeled “earlier” records an alternate role or recipe. It does not create a second way to bypass an expedition. Where two ranks or recipes appear for one name, the final assignment is undecided unless the later design explicitly replaced the earlier one.

### Starting units and signature roles

| Status | Faction | Melee | Ranged | Healer | Specialist | Fifth role |
| --- | --- | --- | --- | --- | --- | --- |
| PROPOSED | Teutonic Order | Sergeant | Crossbowman | Hospitaller | Preacher | Mounted Retainer |
| PROPOSED | Baltic Pagans | Axeman | Hunter | Žolininkas | Krivis, confirmed below | undecided. Pathfinder was suggested. |
| PROPOSED | Golden Horde | Sabreman | Bowhunter | Medicine Keeper | Shaman | Horseman |
| PROPOSED | Byzantine Empire | Spearman | Toxotes | Physician | Scholar | Mechanist |
| APPROVED | Baltic specialist route | — | — | — | Train Krivis, visit the aukuras and optionally evolve into an Omen Walker later. | An Omen Walker is not a basic recruit. |

**PROPOSED** — The working signature lineup pairs the Order with the Bellkeeper, the Balts with the Omen Walker, the Horde with the Thunder Drummer and the Byzantines with the Imperial Automaton. The Baltic evolution is confirmed. The exact abilities remain undecided.

| Status | Faction | First signature | Battlefield function |
| --- | --- | --- | --- |
| PROPOSED | Teutonic Order | Bellkeeper | Carry an oversized bell and disrupt nearby attackers. |
| APPROVED | Baltic Pagans | Omen Walker | A trained Krivis can evolve after an expedition. Ravens and omens inform the role. |
| PROPOSED | Golden Horde | Thunder Drummer | Restore movement endurance to an attacking or withdrawing group. The Sky Rider was set aside. |
| PROPOSED | Byzantine Empire | Imperial Automaton | A mechanical lion brings heavy impact to an infantry engagement. |

### Teutonic Order

| Status | Recipe or access | Unit | Role and draft history |
| --- | --- | --- | --- |
| PROPOSED | Melee + ranged | Pavise Guard | Defensive ranged infantry, using a large shield. |
| PROPOSED | Melee + healer | Hospitaller Knight | Armored support in the earlier two-discipline version. |
| PROPOSED | Melee + specialist | Bell Bearer | Earlier area-damage and disruption hybrid. Whether a lesser bell unit survives beside the signature is undecided. |
| PROPOSED | Ranged + specialist | Relic Marksman | Empowered projectiles. |
| PROPOSED | Mounted + melee | Order Knight | Heavy cavalry. |
| PROPOSED | Melee + specialist + healer | Grand Bellkeeper | Earlier master with area control and allied protection. The expedition design moved the distinctive bell role to the signature. |
| PROPOSED | Order Knight + healing | Hospitaller Knight | Later master example. Its overlap with the earlier hybrid is unresolved. |
| PROPOSED | Preacher’s pilgrimage and relic | Bellkeeper | Recover a relic and consecrate the bell. Whether the preacher becomes the carrier or enables someone else to carry it is undecided. |

| Status | Bellkeeper idea | Effect |
| --- | --- | --- |
| PROPOSED | Toll of Judgment | A visibly swinging clapper precedes a brief area shockwave. Early version damages and staggers. Later version interrupts nearby attacks and lets enemies spread out or step back before impact. Exact effect is undecided. |
| PROPOSED | Final Toll | Earlier slow, powerful interruption of enemy abilities. An alternative to the single active test. |
| PROPOSED | Call to Faith, superseded | Restored nearby morale. The current version has no morale system. |
| PROPOSED | Multiple bells | Limit repeated overlapping effects through diminishing returns. |
| PROPOSED | Warning beyond vision | A distant toll could announce an approaching army before it emerges from the fog. The amount of information sound can give away is undecided. |

### Baltic Pagans

| Status | Recipe or access | Unit | Role and draft history |
| --- | --- | --- | --- |
| PROPOSED | Melee + ranged | Forest Raider | Ambush infantry with reduced forest movement penalties. |
| PROPOSED | Melee + healer | Bloodbound Warrior | Sustained melee combat and potential self-recovery. |
| PROPOSED | Melee + specialist | Sacred Guardian | Defender strengthened through ritual. |
| PROPOSED | Ranged + specialist | Raven Caller | Reconnaissance and curses. Risk of overlap with the signature scout. |
| PROPOSED | Fifth discipline + melee | Wild Hunt Warrior | Fast supernatural infantry in the earlier mobility tree. Prerequisite needs revisiting because that tree placed the Omen Walker in the starting roster. |
| PROPOSED | Fifth discipline + ranged + specialist | Omenbringer | Earlier battlefield-manipulation master. Its place after the route change is undecided. |
| PROPOSED | Forest Raider + healing | Woodland veteran, name undecided | Later master concept with full passive recovery. |
| PROPOSED | Fifth discipline | Pathfinder | Fast woodland scout. Test whether the Hunter can meet this need first. |
| APPROVED | Krivis → expedition to an aukuras → optional later evolution | Omen Walker | The player may keep the returning Krivis as a ritual specialist. The evolution is a choice. |
| PROPOSED | Earlier fifth discipline, superseded | Omen Walker | Previously offered as a basic mobility unit. This entry is historical only. |

| Status | Omen Walker idea | Effect |
| --- | --- | --- |
| PROPOSED | Raven Flight | Send a bird beyond current vision on a short route across treetops. Reveal an approach briefly so a party can decide whether to cross safely. |
| PROPOSED | Omen | Mark a target to lower its defenses. Lowering morale or resistance to fear was an earlier version that requires the shelved morale system. |
| PROPOSED | Forest concealment | Temporarily disappear among trees. Terrain and detection rules are undecided. |
| PROPOSED | Early warning | Sense approaching enemies before they enter ordinary sight. This may overlap with the raven. |
| PROPOSED | Earlier interaction, superseded in part | A mark makes defenders vulnerable, a Raven Caller disrupts them, and Forest Raiders attack from concealment. The earlier Bellkeeper counter restored morale. The mark and counter require revision because morale and commandable formations are excluded. |

**PROPOSED** — Show the [same Krivis throughout the journey](../art/concepts/06-Krivis-to-Omen-Walker.png). A crooked staff with a flame marks his starting role. A feather tied beneath the bowl and amber clasp show a successful return. When the player evolves him, he fastens the clasp, takes up a short spear and wears a raven mantle. Preserve the face, beard, belt and stance. The intermediate visual signals eligibility without adding a training tier. The other scout on the Baltic sheet is a separate costume study.

### Golden Horde

| Status | Recipe or access | Unit | Role and draft history |
| --- | --- | --- | --- |
| PROPOSED | Ranged + mounted | Horse Archer | Mobile ranged attack and pursuit. |
| PROPOSED | Melee + mounted | Lancer | Shock cavalry. |
| PROPOSED | Specialist + ranged | Eagle Hunter | Reconnaissance and harassment. Eagle or falcon scouting could locate armies and vulnerable targets at longer range than the raven. |
| PROPOSED | Healer + mounted | Mounted Medicine Keeper | Mobile healing and support. |
| PROPOSED | Specialist + melee | War Drummer | Earlier offensive morale hybrid. Its job conflicts with the morale exclusion and signature drummer. |
| PROPOSED | Mounted + ranged + specialist | Sky Rider | Early elite skirmisher. Shelved after the signature clarification. A conventional master warrior was suggested for the slot. |
| PROPOSED | Horse Archer + melee | Armored rider, name undecided | Later master that can fight up close. |
| PROPOSED | Shaman returns from ancestral site | Thunder Drummer | The Shaman can take up the drums. The horse-mounted design has a pair of kettle drums. An earlier alternative put the drums on a cart. |

| Status | Thunder Drummer idea | Effect |
| --- | --- | --- |
| PROPOSED | Second Wind | One beat restores some sprint stamina to allies nearby. Use it for pursuit or withdrawal. Prevent a group receiving repeated bursts in quick succession. |
| PROPOSED | Other momentum effects | Increase nearby mounted speed or empower the first strike after a charge. Whether these remain passive alternatives is undecided. |
| PROPOSED | Earlier morale effects, superseded | Reduce morale loss on the advance and intimidate isolated enemies. These effects depended on a morale system. |

**APPROVED** — Horse taming is dropped for now. Mounted recruitment should remain accessible to the Horde. A special expedition should involve the faction specialist.

**PROPOSED** — Ordinary stables and conventional resources train mounted troops. Earlier concepts sent controllable villagers or horse tamers to wild herds, brought captured animals to enclosures and limited mounted recruitment by horse supply. Faster taming, larger herds, better mounted endurance and limited breeding were possible Horde bonuses. The earliest expedition table listed a horse tamer and herd. The Shaman and ancestral site replaced this as the working expedition concept.

### Byzantine Empire

| Status | Recipe or access | Unit | Role and draft history |
| --- | --- | --- | --- |
| PROPOSED | Melee + ranged | Imperial Guard | Versatile infantry. |
| PROPOSED | Melee + specialist | Varangian Guard | Elite heavy infantry. |
| PROPOSED | Healer + specialist | Alchemist | Chemical support. |
| PROPOSED | Ranged + specialist | Fire Siphoner | Area denial, inspired by Greek fire. |
| PROPOSED | Mechanist + ranged | Bolt Engine or Bolt Engine crew | Mobile mechanical weapon. |
| PROPOSED | Mechanist + specialist + melee | Imperial Automaton | Earlier master path. This conflicts with the later signature expedition requirement. |
| PROPOSED | Bolt Engine crew + melee | Armored crew, name undecided | Later master that protects the existing engine. |
| PROPOSED | Scholar returns from ruins | Imperial Automaton | The Scholar recovers a mechanism or plans and operates a mechanical lion. The Mechanist repairs it. Treat the crew and machine as one military unit for testing. |

| Status | Imperial Automaton idea | Effect |
| --- | --- | --- |
| PROPOSED | Ram | Wind up, lunge into the first blocker, apply heavy blunt damage and stop on contact. A turning delay lets lighter troops escape. |
| PROPOSED | Mechanical operation | Powerful, slow attacks. A Mechanist repairs damage in place of a biological healer. A pressure reserve can use the stamina rules. |
| PROPOSED | Roar and morale resistance, superseded | A frightening roar and morale immunity were early ideas. They have no function under the current exclusion of morale. |

**PROPOSED** — Scholars can retrieve schematics, components or knowledge. Ground the machine in moving metal plates, bronze joints, wood, gears, keys, counterweights, springs and possible alchemical pressure. A visibly heavy, slightly awkward movement and rattling or smoke effects were suggested. Conventional Byzantine cavalry, armored cataphracts and mercenaries remain earlier alternatives.

### Early roster drafts retained for comparison

**PROPOSED** — Before the five disciplines, three training buildings generated seven distinct combinations. The first generic example offered a Spearman from Barracks, Archer from an Archery Range or Hammerman from a Forge. Secondary training might make a veteran Spearman into a shield-bearing defender or a mounted lancer. An [early Baltic tree](../art/concepts/10-Baltic-Training.svg) used the following combinations.

| Status | Early training route | Result |
| --- | --- | --- |
| PROPOSED | Warrior Lodge | Axeman |
| PROPOSED | Hunting Lodge | Hunter |
| PROPOSED | Sacred Grove | Vaidila |
| PROPOSED | Warrior + Hunter | Forest Raider |
| PROPOSED | Warrior + Grove | Sacred Guard |
| PROPOSED | Hunter + Grove | Spirit Archer |
| PROPOSED | All three | Perkūnas’ Chosen |

| Status | Earlier tier | Teutonic | Baltic | Horde | Byzantine |
| --- | --- | --- | --- | --- | --- |
| PROPOSED | Basic | Sergeant | Axeman | Clansman | Spearman |
| PROPOSED | Basic | Crossbowman | Hunter | Horse Archer | Toxotes |
| PROPOSED | Basic | Chaplain | Vaidila | Shaman | Engineer |
| PROPOSED | Hybrid | Dismounted Knight | Forest Raider | Heavy Lancer | Varangian Guard |
| PROPOSED | Hybrid | Templar | Sacred Guard | War Drummer | Fire Siphoner |
| PROPOSED | Hybrid | Inquisitor | Spirit Archer | Falcon Scout | Fire Archer |
| PROPOSED | Elite | Order Champion | Perkūnas’ Chosen | Khan’s Guard | Imperial Cataphract |

**UNDECIDED** — Whether any superseded names remain as variants or become later additions is undecided. The Templar example was a fictional archetype. None of these draft rosters constitutes a historically precise organizational chart.

## 7. Expeditions and research

### Shared expedition loop

| Status | Step | Player choice or consequence |
| --- | --- | --- |
| APPROVED | Train | Send a controllable villager through at least one training stage before undertaking a special expedition. |
| APPROVED | Travel | Send the trained specialist alone for speed or first gather guards. All factions need equivalent opportunities to reach sites. |
| APPROVED | Interact | Perform the faction's activity at a suitable location. The specialist uses a contextual world interaction. |
| APPROVED | Return | A trained specialist returns from the expedition. |
| PROPOSED | Working pairings | Preacher and shrine, Krivis and aukuras, Shaman and ancestral site, Scholar and ruins. The Krivis route was clarified separately. |
| PROPOSED | Deliver | Bring the result physically to the settlement. A specialist killed on the return loses the undelivered reward. |
| APPROVED | Baltic evolution | A Krivis can later evolve into an Omen Walker. It need not happen automatically on site. |
| UNDECIDED | Further recruitment | A permanent unlock and personal qualification for every replacement are the two remaining alternatives. The choice is undecided. |
| PROPOSED | Retain a specialist | Give unevolved specialists sight or routine support utility when a site cannot be reached. Keep a conventional army available without expedition rewards. |

| Status | Faction | Earlier special resource name | Activity and suggested return |
| --- | --- | --- | --- |
| PROPOSED | Teutonic Order | Zeal | Preacher visits a shrine, relic site or ancient chapel. A consecrated relic may enable a bell unit. Earlier ideas used a pilgrim or villager who became a specialized religious recruit. |
| PROPOSED | Baltic Pagans | Reverence | Krivis makes an offering at an aukuras in a grove, near a river or on a hilltop. Divine favor, a blessing or an omen could represent the result. |
| PROPOSED | Golden Horde | Renown | Shaman visits an ancestral site for communion with ancestors or the eternal sky. The precise reward is undecided. |
| PROPOSED | Byzantine Empire | Influence | Scholar examines an old library, workshop, observatory, mineral deposit or ruin for plans, technical knowledge, an alchemical compound or a component. |
| UNDECIDED | All factions | undecided | Whether there is a separate spendable faction resource, a personal qualification, a permanent unlock, a research benefit or a combination is undecided. |

| Status | Expedition parameter | Working example | Qualification |
| --- | --- | --- | --- |
| PROPOSED | Specialist training | 30 s | Equal first-pass timing for all factions. |
| PROPOSED | Interaction | 20 s | A stationary visit exposes the specialist. |
| PROPOSED | Reuse delay | 120 s | Which player or site owns the cooldown is undecided. |
| PROPOSED | Simultaneous expeditions | Unrestricted | Interaction occupancy and competing users are undecided. |
| PROPOSED | Baltic offering | Food, livestock or crafted objects | Amounts undecided. Crafted goods would need reconciliation with the current economy. |
| UNDECIDED | Other costs | undecided | Travel speed, interruption, permanent discovery, item drops, recovery and evolution payment are undecided. |

| Status | Replacement model | Advantage | Risk |
| --- | --- | --- | --- |
| UNDECIDED | One permanent unlock after a successful return. Later matching specialists can evolve at home with ordinary resources. | Recovery remains possible if the enemy controls the road. | Later expeditions may lose their purpose. |
| UNDECIDED | Each individual must return before evolving. A replacement needs a new trained specialist and journey. | Escorts and raids continue to matter throughout the match. | Losing territory may deny access repeatedly. |
| PROPOSED | Test individual journeys first, then compare the permanent unlock on the same map. | Observe return trips, replacement time and recovery from a lost fight. | Avoid changing prices and route lengths at the same time. |
| PROPOSED | Earlier alternative, set aside | Deposit a new resource token for each recruitment or for research. | Adds a second requirement if the returning specialist already earned the evolution. |

### Site variants and research

| Status | World feature | Earlier proposed distinction |
| --- | --- | --- |
| PROPOSED | Perkūnas | Offensive power, thunder and intimidation. Effects requiring morale are deferred. |
| PROPOSED | Žemyna | Healing, fertility and protection. |
| PROPOSED | Gabija | Fire and settlement protection. |
| PROPOSED | Velnias | Deception, curses and unpredictable effects. |
| PROPOSED | Ancient library | Advanced military techniques. |
| PROPOSED | Ruined observatory | Scouting technologies. |
| PROPOSED | Mineral deposits | Alchemical compounds. |
| PROPOSED | Ancient workshop | Mechanical components. |
| UNDECIDED | Distinct locations on the first map | undecided. Equivalent access and reachability come first. |

**PROPOSED** — Suggest myth through unusual animal behavior, rites, coincidences and atmospheric effects. Reserve literal divine appearances or large mythical interventions for a different direction. The current concept favors limited supernatural presence.

**APPROVED** — Use organic progression through buildings, military training and discoveries. Keep research compact. The player develops a settlement through play without a mandatory sequence of technological ages.

| Status | Research element | Working version |
| --- | --- | --- |
| PROPOSED | Research institution | Teutonic Chapter House, Baltic Sacred Grove, Horde Council Yurt or Byzantine Academy. |
| PROPOSED | Generation and spending | Accumulate points passively at the institution. Select a technology to receive the points automatically. Expedition rewards could accelerate research or grant access to specific branches. |
| PROPOSED | Tree size and branches | Roughly 9–12 technologies per faction. Economy covers gathering, construction and population. Military covers armor, training and endurance. Faction research covers specialists, rituals and signature units. |
| PROPOSED | Baltic example | The [sample tree](../art/concepts/14-Baltic-Research.svg) starts at Sacred Grove and opens Forestcraft → Hidden Paths, Warrior Rites → Tempered Iron, and Ancestral Lore → Greater Omens. The three lines lead toward Ancient Traditions. |
| PROPOSED | Milestones | A second training building, the first returning specialist and a functioning research institution can each signal development. |
| UNDECIDED | Costs, dependencies and exclusivity | Research point rates, prerequisites, technology prices, stacking multiple institutions, exact effects, whether all branches are needed for a final node and the link to expedition rewards are undecided. |

## 8. Combat, stamina, recovery and experience

### Shared unit data

| Status | Statistic or property | Intended use | Final values by unit |
| --- | --- | --- | --- |
| APPROVED | Health and armor | Survivability and interaction with damage types | undecided |
| APPROVED | Attack damage and type | Base damage and effectiveness against the target | undecided |
| APPROVED | Attack interval and range | Frequency of attacks and separation for melee or ranged attacks | undecided |
| APPROVED | Walk and run speed | Ordinary and stamina-limited movement | undecided |
| APPROVED | Stamina and recovery | How long a unit can run and how quickly it can do so again | undecided |
| APPROVED | Vision range | Scouting, terrain sight and fog of war | undecided |
| APPROVED | Collision size | Physical space occupied on the ground | undecided |
| APPROVED | Passive traits and eligible active abilities | Unique behavior without filling the interface with actions | undecided |
| UNDECIDED | Per-unit numerical stat blocks | The relative examples below are the available starting points. | undecided |

**APPROVED** — Keep the combat system compact. Morale, panic, fleeing, surrender and rallying as a morale mechanic are outside this version. Basic and hybrid troops can have passive or situational behaviors. Expensive masters should still have counters.

**PROPOSED** — Let melee fighters make physical contact. Stagger, knockback, individual attack reactions, finishing blows and unit voices could convey weight. Visible projectiles, terrain obstruction, spear bonuses against mounted units and vulnerability of ranged units at close quarters can complement armor. Heavy units should have trouble catching faster opponents. Other initial ideas included burning thatch, ambushes, cavalry losing momentum in mud, panicking or riderless horses, retreating wounded soldiers and visible equipment variation. These are separate from the excluded equipment inventory and morale systems.

**UNDECIDED** — Projectile trajectories and blocking, friendly fire, target acquisition, attack wind-up, knockback, impact response, engagement distance, attack animation synchronization, fire spread, buildings' susceptibility to ordinary attacks and counters beyond the examples are undecided. Separate resistance tables, armor penetration statistics, critical hits and individual skill trees were not selected for this version.

### Damage and armor

| Status | Type | Approved role |
| --- | --- | --- |
| APPROVED | Slashing | Effective against unarmored or lightly protected units. |
| APPROVED | Piercing | Holds up against armored units. |
| APPROVED | Blunt | Physical impact where appropriate weapons exist. |
| APPROVED | Fire | Special damage category. |
| APPROVED | Spirit | Supernatural damage category. |

**PROPOSED** — The illustrative formulas take raw damage `D` and a single armor value `A`. These are comparison tools. The numerical results are rounded to one decimal place.

| Status | Type | Example sources and use | Earlier formula | Example at D = 50, A = 55 |
| --- | --- | --- | --- | --- |
| PROPOSED | Slashing | Swords, axes and sabres. Higher raw damage, steep penalty against armor. | `1.2D / (1 + 0.02A)` | 28.6 |
| PROPOSED | Piercing | Spears, arrows and crossbow bolts. Lower initial damage, less armor sensitivity. | `0.9D / (1 + 0.005A)` | 35.3 |
| PROPOSED | Blunt | Maces, hammers and machines. Try a structure bonus if its job overlaps piercing. | `D / (1 + 0.0085A)` | 34.1 |
| PROPOSED | Fire | Area denial, damage to machines and buildings. | `D / (1 + 0.003A)` | 42.9 |
| PROPOSED | Spirit | Limited supernatural attacks. The sketch bypassed armor entirely despite an earlier description of partial bypass. | `0.8D` | 40.0 |
| PROPOSED | Original comparison controls | Starting inputs and adjustable ranges only | `D` 10–100 and `A` 0–100, steps of 5 | Default D = 30, A = 35 |
| UNDECIDED | Final model | Formula, attack frequencies, special damage frequency and armored target distribution | undecided | undecided |

**PROPOSED** — At the comparison settings, fire and spirit outdamage every physical type at equal cadence and target count. Try longer delays, visible warnings, restricted access or separate costs. Compare time to defeat targets across equal-cost armies, including the number of enemies hit by area attacks.

### Stamina and running

| Status | Action | Behavior |
| --- | --- | --- |
| APPROVED | Run | Spend stamina to move faster. |
| PROPOSED | Walk | Recover slowly. |
| PROPOSED | Stand still | Recover faster than while walking. |
| PROPOSED | Ordinary attack | Remain available without spending stamina or losing damage while tired. |
| PROPOSED | Special abilities | May consume stamina. |
| PROPOSED | Exhaustion | Return to walking speed. Machinery can use pressure or stored energy with the same underlying rules. |
| UNDECIDED | Detailed movement costs | Drain, regeneration, recovery delay, restarting a sprint and machine exceptions are undecided. |

| Status | Illustrative unit | Relative endurance | Relative run speed |
| --- | --- | --- | --- |
| PROPOSED | Baltic Forest Raider | 85 | 90 |
| PROPOSED | Teutonic Heavy Knight | 45 | 55 |
| PROPOSED | Mongol Horse Archer | 95 | 95 |
| PROPOSED | Byzantine Automaton | 35 | 40 |
| UNDECIDED | Physical units of measure and actual game values | undecided | undecided |

### Healing and repair

| Status | Parameter | Value or behavior |
| --- | --- | --- |
| APPROVED | Most units' passive recovery | Toward about 80% of maximum health. Units already above that threshold keep their existing health. |
| APPROVED | Exceptional self-recovery | Selected units can reach 100% without a healer. Which units qualify is undecided. |
| APPROVED | External healing | Allows recovery up to 100%. This preserves the importance of healers. |
| PROPOSED | Passive healing delay | 10 seconds after damage, while out of combat |
| PROPOSED | Passive healing rate | 0.5% of maximum health per second |
| PROPOSED | Automatic healing | Nearby wounded allies, lowest current health percentage first, when otherwise free. No manual ability button. |
| PROPOSED | Example exceptional unit | A Baltic hybrid trained in herbal medicine could heal to 100%. |
| PROPOSED | Machinery | A Mechanist or engineer repairs the machine instead of an ordinary healer. |
| PROPOSED | Earlier recovery demonstration | Health input 1–100%, default 35%, example 58% with ordinary recovery. The display used the greater of current health and the applicable recovery ceiling. |
| UNDECIDED | Other values | Healer range, heal amount and interval, repair cost, regeneration while moving, active combat detection and repair priority are undecided. |

### Veterancy

**APPROVED** — Use a short progression separate from training tier. An additional training step resets rank. A dedicated lower-tier unit can outperform a new hybrid in its original role. A veteran Axeman holding a gap may be more valuable now than a new Forest Raider.

| Status | Rank example | Total attack bonus at that rank | Total health bonus at that rank |
| --- | --- | --- | --- |
| PROPOSED | I · Recruit | 0% | 0% |
| PROPOSED | II · Experienced | +5% | +5% |
| PROPOSED | III · Veteran | +10% | +10% |
| PROPOSED | IV · Elite | +15% | +15% |
| PROPOSED | Elite attack and health combined in a simple duel model | `1.15 × 1.15 = 1.3225` | About 32% combined increase. Try a smaller single bonus if needed. |
| UNDECIDED | Three or four ranks | Final bonuses and thresholds undecided | Final bonuses and thresholds undecided |

**PROPOSED** — Give experience for contributions through damage, kills and useful healing. Show rank with helmet decorations, scars, ribbons, worn equipment or small armor variations. Before training, make it clear that the next role starts at Recruit. Do not send a veteran through an unplanned automatic retraining path.

## 9. Controls, orders and collision

### Player controls

| Status | Interaction | Effect |
| --- | --- | --- |
| APPROVED | Click / drag selection | Select a unit, building or group and issue direct orders. |
| APPROVED | Hold Shift while ordering | Queue movement and actions for villagers and military units. |
| APPROVED | Rally destination | A unit-producing building can send its output to the ground or another building. |
| APPROVED | Stances | Normal or reactive, defensive, aggressive. No patrols or player-controlled formations. |
| PROPOSED | Left-click / left-drag | Single and box selection. |
| PROPOSED | Double left-click | Select nearby units of the same type. |
| PROPOSED | Right-click ground / double right-click ground | Move / run. |
| PROPOSED | Right-click enemy | Attack. |
| PROPOSED | Right-click compatible training building | Train the selected unit if eligible. |
| PROPOSED | Right-click suitable site | Perform the specialist interaction. |
| PROPOSED | Ctrl + number / number | Assign / recall a control group. |
| PROPOSED | S | Stop. |
| PROPOSED | A + click | Attack-move. |
| PROPOSED | Space | Focus a recent notification. |
| UNDECIDED | Remaining commands and keybindings | Final bindings, mixed-selection interface, camera panning inputs, shortcuts, queue editing and alert behavior are undecided. |

| Status | Stance | First behavioral suggestion |
| --- | --- | --- |
| PROPOSED | Reactive | Default. Respond to nearby threats and limit pursuit. |
| PROPOSED | Defensive | Attack targets already within range. Do not pursue. |
| PROPOSED | Aggressive | Seek nearby enemies and pursue. |
| UNDECIDED | Pursuit limits | Detection distances, when to return and how a stance interacts with a queued command are undecided. |

**PROPOSED** — A path can run from Village Hall → Warrior Lodge → Hunting Lodge → army assembly point. A villager becomes an Axeman, then a Forest Raider. The player can stop at an earlier role. Other buildings could simultaneously produce basic Axemen or alternate hybrids such as Sacred Guardians. Queue compatible orders across a role change where possible. Keep standard actions accessible with the mouse.

**PROPOSED** — Do not send an incompatible unit into a training building. Wait outside a busy building, pause on insufficient resources, allow interruption and avoid infinite training loops. If the rally target is destroyed, revert to a safe position nearby. Additional hold-fire, flee, guard and formation commands were outside the small initial command set.

### Physical presence without manual formations

**APPROVED** — Some form of collision and physical blocking should matter. The player does not arrange formations. Unit proportions and the fixed camera influence final collision dimensions.

**PROPOSED** — Let friendly units gently separate and redistribute. Enemy bodies block passage. Structures, completed walls and impassable terrain are solid. A defending melee group can therefore shield archers or hold a narrow gap. Resolve movement through pathfinding and separation instead of bouncing rigid bodies. [Distribute group destinations](../art/concepts/18-Group-Destinations.svg) around the clicked point so soldiers do not all seek the same patch of ground.

| Status | Unit | Illustrative footprint relative to infantry |
| --- | --- | --- |
| PROPOSED | Ordinary infantry | 1.0× |
| PROPOSED | Heavy infantry | 1.2× |
| PROPOSED | Mounted units | 1.5× |
| PROPOSED | Bellkeeper | 1.5× |
| PROPOSED | Siege engine | 2–3× |
| PROPOSED | Imperial Automaton | 2.5× |
| UNDECIDED | Shape, radius and limits | undecided. The ratios do not specify physical units or whether the comparison uses radius, width or area. |

**PROPOSED** — Anchor collision at the feet or chassis. Give tall equipment and ornaments a more forgiving selection area. Test a winding path, a gate, a large machine and workers transporting goods in both directions. Check whether a mixed group can reach its destination without getting stuck.

**UNDECIDED** — Friendly overlap limits, pushing, cavalry forcing a gap, passing rules for workers, formation-free group cohesion and pathfinding around changing gates and walls are undecided.

## 10. Maps, terrain and visibility

**APPROVED** — Start with simple skirmish maps. Make the map large enough for starting resources, expansions and faction activities. Give every player an equal number of equivalent, reachable opportunities. Do not require elaborate geography or a full neutral-world simulation to test the first map.

### Map layout

| Status | Feature | Working layout |
| --- | --- | --- |
| PROPOSED | Handcrafted map | Start with one configurable map. Mark points of interest by position, accessibility and strategic value. Choose faction-appropriate contents at those points. Procedural terrain is optional later. |
| PROPOSED | Homeland | Safe initial food, building materials and enough ground to begin settlement development. |
| PROPOSED | Frontier | Additional resources and reachable faction activities. |
| PROPOSED | Contested wilderness | Higher-risk sites, strategic positions and richer discoveries. |
| PROPOSED | Starting access | Two equivalent nearby sites per player. Compare round-trip walking time, exposure, crossings, escort access and alternative paths. |
| PROPOSED | Contested access | Earlier example used one contested location per faction. Later test uses a single shared central site. One hilltop or ruin could support different traditions and research. |
| PROPOSED | Infantry crossing time | About 60–90 seconds between starting settlements without opposition. |
| PROPOSED | Mirror matches | Test identical factions at both starts. Keep site access comparable and use player markers independent of faction color. |
| UNDECIDED | Final geometry | Map dimensions, degree of symmetry, shared versus separate sites, site exhaustion, cooldown ownership, number of players and distribution algorithm are undecided. |

**PROPOSED** — An [early map](../art/concepts/12-Skirmish-Map.svg) placed forests, mineral deposits, wild horses, groves, relic sites and ruins around paths and a river crossing. The herd requirement was removed. The painted frontier study shows a timber settlement, workers moving logs, palisade construction, a sacred fire and trees on one bank. A Krivis travels with axemen and bowmen. Across the ford an Order party approaches with a Bellkeeper. The composition can test route awareness, opposing colors and the timing of an escort.

### Surfaces and elevation

**APPROVED** — Ground types can affect units and factions differently. Elevation influences vision. A high position retains full normal sight downhill. Major cliffs and ridgelines can obstruct sight from below. Small rocks and tree stumps should not block an entire viewing direction.

| Status | Surface | Movement | Sprint cost | Special case |
| --- | --- | --- | --- | --- |
| PROPOSED | Grassland | Normal | Normal | Baseline |
| PROPOSED | Road | Faster | Lower | Efficient travel. Teutonic Knights were suggested as strong on roads. |
| PROPOSED | Forest | Slower | Normal | Possible concealment. Forest Raiders can reduce the penalty. Omen Walkers could conceal themselves. |
| PROPOSED | Mud or swamp | Slow | Higher | Greater disadvantage to mounted troops. |
| PROPOSED | Shallow water | Slow | Higher | Limit heavy machinery in water. |
| PROPOSED | Rocky ground | Slightly slower | Normal | Potential large-unit disadvantage. |
| PROPOSED | Snow | Slower | Higher | Possible faction-specific exceptions. |
| UNDECIDED | All surfaces | Exact multipliers undecided | Exact costs undecided | Stacking, detection, impassable depths and surface transitions are undecided. |

**PROPOSED** — Keep elevation and surface independent so a hill can carry grass, forest, mud or snow without bespoke rules for every pairing. Start with grass, roads, forest and mud. A Horse Archer might sustain running longer on open ground, while the Automaton could ignore some difficult ground and struggle in water.

| Status | Height and obstruction | Example rule |
| --- | --- | --- |
| PROPOSED | Downhill ranged damage | +10% in the early example. Test a modest bonus alone first. |
| PROPOSED | Uphill ranged damage | −10% in the early example. Whether to apply both bonuses and penalties is undecided. |
| PROPOSED | Navigation | Cliffs are impassable except at slopes or paths. Separate movement and vision blockers. A building may block movement, while a cliff can block both and small debris can block neither. |
| UNDECIDED | Elevation thresholds | Cliff height, handling of buildings and forests in sight calculations, projectile obstruction and the extent of elevated bonuses are undecided. |

### Fog of war

| Status | State or effect | Behavior |
| --- | --- | --- |
| APPROVED | Fog of war | Hide unexplored or unseen territory. Painted animated fog or clouds are the preferred direction. |
| PROPOSED | Unknown | Dark pigment and ink washes beneath slowly moving clouds. |
| PROPOSED | Explored but unseen | Faded color and contrast with a thin mist. Hide current enemy movement. |
| PROPOSED | Visible | Full saturation, sharp unit shapes and moving detail. |
| PROPOSED | Reveal | Pigment dissolves outward at an irregular edge. The distinction between visible and hidden targets remains legible. |
| UNDECIDED | Memory and detection | Last-known structures, neutral markers, scout abilities, forest concealment and fog-edge targeting behavior are undecided. |

## 11. Victory, deferred systems and first playable tests

**APPROVED** — Destruction is the first victory mode. Other objectives remain for later. Heroes, detailed neutral inhabitants, extra signature units and advanced siege mechanics are deferred.

**UNDECIDED** — What exactly must be destroyed is undecided. The choice between a main hall, all qualifying structures or another settlement rule affects a player's chance to rebuild. Ties, simultaneous destruction, surrender, rebuild eligibility, alternate objectives and leader-based victories are undecided.

**PROPOSED** — Test destruction of the last main hall first. The first AI skirmish should show that a raid can interrupt deliveries, a surviving settlement can recover, a military path can be interrupted, a specialist can complete a journey and an attack can end the match.

| Status | Stage or earlier scope | Test |
| --- | --- | --- |
| PROPOSED | Original vertical-slice estimate, superseded in part | One faction on a handcrafted battlefield against basic AI. The example had 8–10 buildings, 6–8 military types, food, wood and iron, an 80-person cap and a 20–35 minute match. The newer split population and four-resource economy supersede those parts. |
| PROPOSED | Foundation | Fixed camera, selection, movement, collision, pathfinding, terrain, fog and basic combat. A 3D Godot 4 implementation was suggested. |
| PROPOSED | Frontier scene | Start with Balts and the Order. Include a hall, two economic buildings, a training building, a palisade section, an aukuras, roughly 15–20 characters, workers, forest, grass, mud, a river, one marked elevation change and moving fog. |
| PROPOSED | Settlement test | Use two workplaces, two training buildings, walls and a working delivery route. Test one hybrid, construction interruption and the last-builder safeguard. |
| PROPOSED | Progression test | Connect chained rallies, cross-training, stamina, recovery, experience and stances. A defender should have a reason to keep a veteran basic fighter. |
| PROPOSED | Expedition test | Place a shrine, an aukuras and equivalent contested access. Compare a solo rush with an escorted journey. Verify both armies can still function without a successful return. |
| PROPOSED | Skirmish and research | Give a basic opponent a route to victory. Add one passive research building and a compact tree. Compare both sides and then a mirror match. |
| PROPOSED | Later possibilities | Additional factions, neutral wildlife, bandits, abandoned settlements, wandering merchants, heroes or organically promoted commanders, more signatures, advanced siege, campaign and multiplayer. |
| UNDECIDED | Production scope | Engine, prototype roster, implementation order, neutral interactions, campaign and multiplayer design are undecided. |

### Earlier strategic alternatives and scope

| Status | Earlier concept | Ideas retained for reference |
| --- | --- | --- |
| PROPOSED | Earlier population sketches | An early army concept used 40–150 troops. A later model tried 20–35 civilian workers, 50 troops, 1–3 possible commanders and siege engines inside the military cap. The current design splits the two civilian pools and defers commanders. |
| PROPOSED | Early asymmetric examples | An industrial kingdom used workshops, manufactured gear, dense stone settlements, gunpowder, formations, artillery and sustained production. A tribal confederation used hunting, initiation, distributed camps, ambushes, fire, infiltration and map control. A religious order used tribute, military orders, fortified monasteries, heavy infantry, morale and siege towers. These were preliminary examples before the four factions were selected. |
| PROPOSED | Earlier tactical options | Optional shield walls, loose formations, spear lines, local morale, officers, physical mounted impacts and more frequent unit abilities preceded the simpler control and combat choices. |
| APPROVED | Faction scope | Keep the current four factions. Reserve the Cumans for their visual potential and leave other candidate civilizations for later consideration. |
| PROPOSED | Earlier candidates | The Cuman–Kipchak Confederation suggested masks, stone statues, animal symbolism and tribal alliances, with a risk of overlapping the Horde. Novgorod suggested northern trade, retainers and hired specialists. The Mamluk Sultanate suggested elite training, cavalry and trade. Italian merchant republics suggested crossbowmen, banking, mercenaries and machinery. The Ottomans were also considered. |
| UNDECIDED | Future selection | Whether any additional faction, game mode or earlier concept enters production is undecided. |
