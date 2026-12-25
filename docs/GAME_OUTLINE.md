# The whole game on paper

> **Version 0.2, 25 December 2026.** Contains all decisions up to 117. Where it disagrees with [DECISIONS.md](DECISIONS.md), the decisions win.
> **✔** decided by the director. **◇** proposal, nothing decided. Numbers are starting points only.
> When a chapter is approved, its ◇ become ✔ and it replaces the older drafts in `GAME_DESIGN.md`.

[1 The game](#1-the-game) · [2 Village](#2-the-village) · [3 Factions](#3-the-four-factions) · [4 Units](#4-units) · [5 Buildings](#5-buildings) · [6 Fighting](#6-fighting) · [7 Maps](#7-maps) · [8 Research](#8-research) · [9 Features](#9-features) · [10 Art list](#10-the-art-list) · [11 Other games](#11-next-to-other-games) · [12 Questions](#12-questions-for-the-director)

## 1. The game

You lead a village in an exaggerated 13th-century Europe. Villagers arrive by themselves. Each one can build, or walk into a training building and come out a soldier. You have at most 50 soldiers, so each one matters. ✔

**Three things pull at you all the time:**

| | You want to | But |
|---|---|---|
| **Village** | Build, repair and grow | Every builder is a soldier you do not have |
| **Army** | Train better soldiers | Retraining costs time, resources and the veteran's rank |
| **Map** | Explore, hold places, trade, raid | Every soldier out there is missing at home |

**Winning:** destroy the enemy's main hall. Each player has one, and losing it ends the match. ✔

**A match, 25 to 35 minutes** ✔ The first real fight comes after 5 to 10 minutes. The map decides when: long distances and few resources make it later. ✔

| Minutes | What happens |
|---|---|
| 0–5 ◇ | First workplaces. A scout looks around |
| 5–10 ◇ | First soldiers, first notable places, the first raid |
| 10–22 ◇ | Mixed soldiers, walls, research, fights over trade, roads and new mines |
| 22–35 ◇ | Masters, special units and rams. Someone's hall falls |

## 2. The village

**People** ◇ (three separate groups ✔)

| Group | Most | Who controls them |
|---|---|---|
| Workers | 40 | Nobody. A workplace brings its own; they work and carry goods in plain sight ✔ Two for each workplace ◇ |
| Villagers | 10 | You. They build, repair and train ✔ |
| Soldiers | 50 ✔ | You |
| Tower guards | Set by the number of towers | Nobody. A tower brings its own. They do not count towards the 50 ✔ |

- **Villagers come out of the main hall by themselves** while there is food and room. A button stops and restarts it. ✔ About one every 20 seconds. ◇ No food means nobody comes; nobody starves. ◇
- **The main hall is the first warehouse.** Storehouses are optional and shorten the walk. ✔
- A house gives room for 8 people. ◇
- Dead workers and guards are replaced slowly by their building. ◇
- One villager is always kept back from automatic training, so you can still build. ◇
- **In a raid,** workers flee into their building. Everyone you control, villagers included, stays and fights, villagers with the tool they carry. ✔
- What happens to a player who has lost everything but the hall is being discussed: [C-001](../design/ideas/C-001-recover-from-a-raid.md).

**Resources** ✔ four of them

| Resource | From | For ◇ |
|---|---|---|
| Food | Fields, forest, herds. Grows again ✔ | New villagers, all training |
| Wood | Trees. Grow again ✔ | Buildings, palisades, rams, bows |
| Iron | Mines on the map, few and worth fighting for ◇ They run out, but an empty mine still gives a little ✔ | Armoured and mixed soldiers |
| Wealth | **Trading and raiding** ✔ | Mixed soldiers, masters |

**Trading** ✔ Every faction has one simple trader with one bonus. The trader walks from your market to a trading post on the map and back. ◇

| Order | Balts | Horde | Byzantines |
|---|---|---|---|
| Tougher | Leaves the road and cuts corners | Faster | Carries more, and is a little tougher (a quarter to a third of the Order's bonus) |

**Raiding** ✔ Everyone can steal and must carry the goods home. Horde soldiers carry twice as much. Burning a building gives no wealth. You can rob a loaded trader or a workplace that has goods. ◇

## 3. The four factions

✔ the factions, their colours and their spirit. ◇ everything in this table.

| | Teutonic Order | Baltic Pagans | Golden Horde | Byzantine Empire |
|---|---|---|---|---|
| **In one line** | Slow, and very hard to push back | You do not see them until it is too late | Always somewhere else | The clever, expensive army |
| **Strong at** | Holding ground, armour, walls | Forest, ambush, recovering | Speed, open ground, raids | Machines, fire, combining units |
| **Weak at** | Speed, catching anyone | Open fields, heavy armour | Narrow places, sieges, holding ground | Slow start, high cost |
| **Main hall** ✔ | A strict war cathedral, used as a war room, with bells | A small wooden fort with carved gods, alive in a strange way | A great tent on wheels, with a drum | A clockwork palace |
| **Village twist** | A mill with farmland around it, then a bakery ✔ More food, but two buildings to protect | Food comes from living forest. Cutting it down for wood costs food and hiding places | Herds graze in the open and can be driven elsewhere. The best raiders: they carry twice as much ✔ | Houses standing close together pay tax. A dense city is rich and burns well |
| **Shape of the village** | Tight, walled | Scattered among trees | Loose rings of yurts | Dense streets |
| **Walls** | Brick and stone | Palisade | Stakes only | Stone |
| **Towers** | More of them through research ✔ | | | More of them through research ✔ |

Each village has its **own soundscape**, built around the main hall. ✔

## 4. Units

**The rule for everyone** ✔ villager → basic soldier → mixed soldier → master. Each step is a real walk into a building.

**Size** ✔ 11 soldiers per faction: 5 basic, 4 mixed, 1 master, 1 special. That makes 44. The names and jobs below are ◇ unless marked. Not every combination exists, only those worth having. Training order does not matter.

- Basic and mixed soldiers have no buttons to press. Masters and special units have **one** ability each. ✔ the limit, ◇ exactly one
- **At most three special units at a time**, for now. ✔ Each takes 1 of the 50 places. ◇
- Why anyone should keep basic soldiers is being discussed: [C-002](../design/ideas/C-002-why-keep-basic-soldiers.md).
- Every faction also has villagers, workers, a trader and a ram. ◇

### Teutonic Order ◇

| Kind | Unit | Made from | Job |
|---|---|---|---|
| Basic | Sergeant | Melee | Sword and shield, holds the line |
| Basic | Crossbowman | Ranged | Slow, strong shots against armour |
| Basic | Hospitaller | Healer | Heals, can defend itself a little |
| Basic | Preacher | Specialist | Goes to shrines |
| Basic | Mounted Retainer | Rider | Scout and chaser |
| Mixed | Pavise Guard | Melee + ranged | Crossbow behind a huge shield |
| Mixed | Hospitaller Knight | Melee + healer | Armoured fighter who heals those beside him |
| Mixed | Relic Marksman | Ranged + specialist | Few shots, spirit damage |
| Mixed | Order Knight | Melee + rider | Heavy charge |
| Master | Order Champion | Order Knight + specialist | **Wedge:** rides straight through the first enemies |
| Special | Bellkeeper | Preacher's journey | **Toll:** after a visible swing, nearby enemies stop attacking for a moment |

### Baltic Pagans ◇

| Kind | Unit | Made from | Job |
|---|---|---|---|
| Basic | Axeman | Melee | Cheap, strong against light troops |
| Basic | Hunter | Ranged | Quick bow, good eyes |
| Basic | Žolininkas | Healer | Herb healer |
| Basic | Krivis | Specialist | Goes to sacred places |
| Basic | Raitelis (name ◇) | Rider | ✔ Light rider who throws javelins |
| Mixed | Forest Raider | Melee + ranged | Throws axes, then charges. Not slowed by forest |
| Mixed | Bloodbound Warrior | Melee + healer | Heals himself to full |
| Mixed | Sacred Guardian | Melee + specialist | Tough, stronger near sacred places and the grove |
| Mixed | Mounted Spearman | Melee + rider | ✔ Throws a javelin, then charges. Can also stay at range: slower, but safer |
| Master | Wild Hunt Warrior | Forest Raider or Mounted Spearman + the third role | **Vanish:** rider and horse disappear in forest, the first blow hits hard |
| Special | Omen Walker | Krivis's journey ✔ | **Raven Flight:** a raven shows the land along its path |

### Golden Horde ◇

| Kind | Unit | Made from | Job |
|---|---|---|---|
| Basic | Sabreman | Melee | Fast, lightly armoured |
| Basic | Bowhunter | Ranged | Longest bow range on foot |
| Basic | Medicine Keeper | Healer | Heals |
| Basic | Shaman | Specialist | Goes to ancestral places |
| Basic | Horseman | Rider | Cheapest rider in the game |
| Mixed | Horse Archer | Ranged + rider | Shoots while riding |
| Mixed | Lancer | Melee + rider | Charge, then get out |
| Mixed | Riding Healer | Healer + rider | Keeps up with the army |
| Mixed | Eagle Hunter | Ranged + specialist | The eagle finds and harasses |
| Master | Khan's Guard | Horse Archer or Lancer + the third role | **False Retreat:** sprint away, shooting backwards |
| Special | Thunder Drummer | Shaman's journey | **Second Wind:** gives nearby troops their stamina back |

### Byzantine Empire ◇

| Kind | Unit | Made from | Job |
|---|---|---|---|
| Basic | Spearman | Melee | Stops riders |
| Basic | Toxotes | Ranged | Steady archer |
| Basic | Physician | Healer | Best healer, helpless in a fight |
| Basic | Scholar | Specialist | Goes to ruins |
| Basic | Mechanist | Engineer | Repairs machines and buildings under fire |
| Mixed | Imperial Guard | Melee + ranged | Good at everything, best at nothing |
| Mixed | Alchemist | Healer + specialist | Throws flasks: healing for friends, burning for enemies |
| Mixed | Fire Siphoner | Ranged + specialist | Short jet of fire |
| Mixed | Bolt Engine | Ranged + engineer | Small wheeled ballista |
| Master | Fire Wagon | Fire Siphoner or Bolt Engine + the third role | **Sea Fire:** the ground burns for a while |
| Special | Imperial Automaton | Scholar's journey | **Ram:** the lion lunges into the first thing in its way |

**What I changed from the older drafts:** Bell Bearer, Raven Caller and War Drummer are gone, because they did the special unit's job. The Hospitaller Knight exists once. The Varangian Guard is set aside: training a scholar into an axeman made little sense. **New in 0.2:** the Balts have a rider. The Pathfinder and the Snare Hunter are gone.

## 5. Buildings

Every faction has the same 15 jobs, with its own look and name. The Order has one more, because its food comes from a mill and then a bakery. That makes 61 buildings. ✔ for now; the names are ◇

| Job | Teutonic Order | Baltic Pagans | Golden Horde | Byzantine Empire |
|---|---|---|---|---|
| Main hall, first warehouse | Commandery | Great Hall | Khan's Yurt | Governor's Palace |
| Room for people | Brick cottage | Timber house | Yurt | Town house |
| Food | **Mill** with its farmland, then **Bakery** ✔ | Forager's hut | Herd pen | Farm |
| Wood | Woodcutter | Woodcutter | Woodcutter | Woodcutter |
| Iron | Mine | Bog-iron pit | Ore camp | Mine |
| Wealth, sends the trader | Market | Amber trader | Caravan camp | Bazaar |
| Storage closer to work, optional | Storehouse | Storehouse | Supply yurt | Warehouse |
| Melee | Barracks | Warrior Lodge | Sabre ground | Barracks |
| Ranged | Shooting range | Hunting Lodge | Archery field | Shooting range |
| Healer | Infirmary | Herb hut | Medicine yurt | Hospital |
| Specialist **and** research | Chapter House | Sacred Grove | Council Yurt | Academy |
| Fifth role | Stable | Horse yard | Horse lines | Workshop |
| Wall | Brick wall | Palisade | Stakes | Stone wall |
| Gate | Gatehouse | Timber gate | Cart barrier | Bronze gate |
| Tower | Brick tower | Watch platform | Light watchtower | Stone tower |

**Placing them**

- Place buildings freely; villagers put them up step by step. Drag to plan a wall. ✔
- Every building fits into a fixed rectangle, its yard included. The rectangle is also the border for units and the area you click. ✔ Only main halls may have their own ground shape. ✔
- Buildings cannot be turned. ◇ Every direction would need its own set of pictures. Walls and gates have the directions they need.
- One main hall per player. ✔ A second one stays an [idea](../design/ideas/D-001-second-main-hall.md).
- A mixed soldier needs both training buildings. Nothing else is locked. ◇
- Later, ordinary buildings get two or three versions that differ only in looks, food buildings first. ✔

**Walls and towers**

- Nobody stands on walls. ✔
- A tower brings its own guards and shoots by itself. Guards do not count towards the 50. ✔
- Each player may have a limited number of towers. The Order and the Byzantines can raise the limit through research. ✔ Start: four, research adds two. ◇

| Tower ◇ | Guards | Good at |
|---|---|---|
| Order | 1 crossbowman | Slow, strong, also against armour |
| Balts | 1 hunter | Sees far, cheap, wood only |
| Horde | 1 bowman | Quickest to build, weakest |
| Byzantines | 2 archers | Steady fire, expensive |

**Breaking in**

- Ordinary soldiers damage buildings, slowly. ✔
- Villagers build a **ram** in the field, like a small building. It then takes 1 of the 50 places. ◇
- Fire and blunt weapons are better against buildings than blades. ◇

## 6. Fighting

**The size of a fight** ✔ The game is balanced for two or three groups in different places. One big army is possible, and natural late in a match. The yardstick: **five or six soldiers are a danger to an undefended trader or mine, but not to a village with towers.**

**Damage** ✔ five kinds. ◇ the numbers.

| Damage in % | No armour | Light | Heavy | Buildings | Who |
|---|---|---|---|---|---|
| Slashing | 130 | 100 | 50 | 25 | Swords, axes, sabres |
| Piercing | 100 | 90 | 90 | 10 | Spears, arrows, bolts |
| Blunt | 90 | 80 | 75 | 75 | Maces, the lion. The ram does far more |
| Fire | 110 | 100 | 80 | 120 | Rare, slow, short range |
| Spirit | 100 | 100 | 100 | 0 | Rare |

**The other rules**

| Rule | How it works |
|---|---|
| Spears | Strong against riders ◇ |
| Running | Uses stamina; walking and standing bring it back ✔ |
| Retreat | Works for those who decide early: fresh soldiers get away, tired ones do not. No extra damage for turning away ✔ |
| Healing | Everyone slowly heals to 80%. The rest needs a healer ✔ |
| Ranks | A small bonus, well below 30%, and a small sign above the head. Retraining starts again at the lowest rank ✔ Three ranks: Recruit, Veteran +5%, Elite +10% health and damage ◇ |
| Earning a rank | By fighting, not only by the last blow. A healer earns it by healing ◇ |
| Hiding | Only certain units can hide in forest ✔ Hunter, Forest Raider and Wild Hunt Warrior ◇ An enemy who comes close, or an attack, reveals them ◇ |
| Behaviour | Normal, defensive, aggressive ✔ |
| Bodies | Enemies block the way, friends make room ✔ |
| Height | From high ground you see everything; from below you do not see up a cliff ✔ Archers on high ground hit 10% harder ◇ |
| Not in the game | Morale, formations, patrols, equipment ✔ |

| Ground ◇ | Effect |
|---|---|
| Grass | Normal |
| Road | Faster, running costs less |
| Forest | Slower |
| Mud | Slow, worst for riders and machines |
| Shallow water | Slow. Machines and rams cannot cross, they need a bridge |
| Snow and ice | Slow. Ice only on the lake map |

## 7. Maps

**Notable places** ◇ give a reason to explore. They stand empty until someone comes.

| Place | What it gives |
|---|---|
| Faction site | The specialist's journey. One kind of place serves everyone: shrine, aukuras, ancestral stones or ruin, depending on who visits |
| Trading post | Where traders go. The further away, the richer |
| Old watchtower | Whoever stands there sees far |
| Abandoned farm | A store of food for the first to come |
| Old battlefield | Scrap iron for the first to come |
| Holy spring | Soldiers nearby heal fully |
| Rich mine | More iron, in a dangerous spot |

**The specialist's journey** ✔ is one part of the game among others and the same for every faction. Each specialist travels for themselves. On returning you choose **one**: the specialist becomes the special unit, or the village gains a large step in research. ✔

**Every map** gives both sides equal chances. ✔ Its size and its resources set how early the first fight comes and how hard the map is. ✔ Iron runs out, but an empty mine still gives a little. Food and wood grow again. ✔

**Seven maps** ◇ for two players each. Only the first is needed for the demo.

| Map | Look | Its one idea | Size ◇ | Resources ◇ |
|---|---|---|---|---|
| **1. Home Fields** (name ◇) | Plain fields and forests ✔ | Simple and balanced ✔ No special idea, on purpose | Medium | Normal |
| **The Ford** | River, forest | A ford and a bridge. Soldiers can use both, rams only the bridge. Which do you guard? | Medium | Normal |
| **Amber Coast** | Beach, dunes, pine | The richest trade road runs along the open shore | Medium | Much wealth, little iron |
| **The Long Grass** | Steppe, low hills | No narrow places. Being surrounded is the danger | Large | Normal |
| **Monastery Hill** | Ruined abbey on a rock | One high place sees half the map | Small | Normal |
| **The Frozen Lake** | Snow and ice | The short way is over the ice, slow and without cover | Medium | Little food |
| **The Old City** | Overgrown Roman ruins | Many narrow streets, many old treasures | Large | Little wood |

## 8. Research

- Knowledge grows slowly by itself while the specialist building stands. A specialist's journey can add a large step. Research costs nothing else. ✔
- Compact, and no ages. ✔ Nine steps for each faction, in three lines of three. ◇
- Each step has one clear effect. Like ranks, bonuses in fighting stay small. ◇

| Line ◇ | 1 | 2 | 3 |
|---|---|---|---|
| **Village** (all) | Better tools: workers are faster | Strong timber: buildings are tougher | Good roads: workers and traders walk faster |
| **War** (all) | Hard training: a little more health | Tempered iron: a little more damage | Long march: more stamina |
| **Order** | Watchmen: two more towers ✔ the idea | Processions: Preachers heal allies near them | Great bells: halls and towers warn of enemies early |
| **Balts** | Hidden paths: units that can hide may also move while hidden, slowly | Bog walkers: mud does not slow you | Greater omens: the raven flies further |
| **Horde** | Quick hands: stealing goes faster | Endless steppe: riders recover faster | Ancestor drums: Second Wind reaches further |
| **Byzantines** | City watch: two more towers ✔ the idea | Field engineers: machines are repaired on the march | Lasting fire: Sea Fire burns longer |

## 9. Features

| First full version | Later | Not planned ◇ |
|---|---|---|
| Skirmish against the computer ✔ | Story campaign ✔ | Heroes with levels |
| Several difficulty levels. Only the hardest cheats, with extra food and wood, and says so ✔ Three levels ◇ | Multiplayer. The code is prepared for it from the start ◇ | Ship battles |
| The computer never sees through the fog ✔ | Three or four players, teams ◇ | Shop, loot boxes |
| Three computer characters: builder, raider, attacker ◇ | Map editor ◇ | |
| Pause without giving orders ✔ Slow, normal and fast speed ✔ | More special units, masters and siege weapons ◇ | |
| A soundscape for each village ✔ Voices and music ◇ | Weather that changes play ◇ | |
| Orders in a row with Shift ✔ Alarm with a key that jumps to it, minimap, idle-villager button ◇ | Bandits, wolves, merchants on the map ◇ | |
| Units show through roofs and trees as an outline ◇ | A fifth faction, such as the Cumans ◇ | |
| A tutorial village, saving during a match ◇ | Halls that change with the state of the village ([idea](../design/ideas/D-005-halls-that-react.md)) | |
| Colour-blind safe player colours, larger text ◇ | | |

## 10. The art list

**What we make** ✔ small 2D pictures with animations, in the manner of simple 3D models, dark outlines around people, bright weapons. The mood of the world is being chosen.

**How the people are made** ◇ One simple 3D figure for each person. A script photographs it from eight sides in every pose. This is unproven; one Axeman tries it first.

| Group | Demo, step 1: Balts | Step 2 adds: Order | Whole game |
|---|---|---|---|
| Soldiers | 11 | 11 | 44 |
| Villager, worker, trader | 3 | 3 | 12 |
| Ram | 1 | | 1 |
| Buildings | 15 | 16 | 61 |
| Notable places | up to 7 | | 7, the faction site in four forms: 10 |
| Trees, rocks, ground, small things ◇ | about 15 | | about 40 |
| Icons ◇ | about 45 | about 40 | about 180 |
| Maps | 1 | | 7 |

**What one of them means in pictures** ◇

- **A person:** standing, walking, fighting and falling is about 24 pictures, from eight sides about 190. For the 15 figures of step 1 that is nearly 3,000 small pictures. Nobody can draw that by hand, but a script can make it from 15 figures. Riders and healers need a little more.
- **A building:** three pictures: half built, finished, damaged. Walls and gates need more, for corners and directions.
- **Player colours:** when Balts fight Balts, you must see at once who is yours. Every person and building needs one piece of cloth, shield or paint that the game can recolour. **This has to be planned into the first figure**; it is expensive to add later.

## 11. Next to other games

A first, short look from general knowledge, not checked with sources. The manager continues it.

| Game | What it does well | What we do differently |
|---|---|---|
| Battle Realms | Villagers train by walking through buildings | Workers, walls, trade and research. Veterans worth keeping |
| Stronghold | You see bread and castles being made | Your people are also your army |
| Red Alert 2 | Readable at a glance, strange and memorable units | Slower, with people to protect |
| Age of Empires IV | Four-resource economy, distinct factions, long matches | At most 50 soldiers, each one chosen |
| Dawn of War IV | Heavy, brutal close combat | A living village, no squads |
| Tempest Rising | Clean, classic, fast | Slower, with roads and people to protect |

**What we want to be known for:** a village you watch, soldiers you turn into something else, and veterans you do not want to retrain. If a feature does not make one of these three better, it is a candidate for cutting.

## 12. Questions for the director

Answer by chapter: *"5 ok, 6 ok, 7 change …"*. What is approved becomes ✔. The points where Claude is least sure:

| Chapter | Question | Claude suggests |
|---|---|---|
| 2 | Can people starve? | No. Without food nobody new comes |
| 5 | Can buildings be turned? | No, it would multiply the pictures |
| 5 | How many towers? | Four, six with research |
| 6 | Who can hide in forest? | Three Baltic soldiers, nobody else |
| 7 | Are seven kinds of notable places too many for the first map? | Start with four: faction site, trading post, rich mine, old watchtower |

Discussed on the ideas board: [recovering from a raid](../design/ideas/C-001-recover-from-a-raid.md), [why keep basic soldiers](../design/ideas/C-002-why-keep-basic-soldiers.md), [the title](../design/ideas/D-003-the-title.md).
