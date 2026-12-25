# The whole game on paper

> **Version 0.2, 25 December 2026. Chapters 1 to 4 contain all decisions up to 100. Chapters 5 to 12 are still version 0.1 and are updated next;** where they disagree with [DECISIONS.md](DECISIONS.md), the decisions win.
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
| **Main hall** ✔ | A strict war cathedral, used as a war room, with bells | A small wooden fort with carved gods, alive in a strange way | A great tent on wheels, still to be judged | A clockwork palace |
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

◇ Every faction has the same 15 jobs, with its own look and name. The Order has one more, the Bakehouse. That makes 61 buildings.

| Job | Teutonic Order | Baltic Pagans | Golden Horde | Byzantine Empire |
|---|---|---|---|---|
| Main hall | Commandery | Great Hall | Khan's Yurt | Governor's Palace |
| Room for people | Brick cottage | Timber house | Yurt | Town house |
| Food | Farm + **Bakehouse** | Forager's hut | Herd pen | Farm |
| Wood | Woodcutter | Woodcutter | Woodcutter | Woodcutter |
| Iron | Mine | Bog-iron pit | Ore camp | Mine |
| Wealth | Market | Amber trader | Caravan camp | Bazaar |
| Storage closer to work | Storehouse | Storehouse | Supply yurt | Warehouse |
| Melee | Barracks | Warrior Lodge | Sabre ground | Barracks |
| Ranged | Shooting range | Hunting Lodge | Archery field | Shooting range |
| Healer | Infirmary | Herb hut | Medicine yurt | Hospital |
| Specialist **and** research | Chapter House | Sacred Grove | Council Yurt | Academy |
| Fifth role | Stable | Pathfinder's camp | Horse lines | Workshop |
| Wall | Brick wall | Palisade | Stakes | Stone wall |
| Gate | Gatehouse | Timber gate | Cart barrier | Bronze gate |
| Tower | Brick tower | Watch platform | Light watchtower | Stone tower |

- Place buildings freely; villagers put them up step by step. Drag to plan a wall. ✔
- Buildings can be turned in four directions. ◇
- A tower only shoots when soldiers stand in it, up to three. Nobody walks on walls in the first version. ◇
- A mixed soldier needs both training buildings; nothing else is locked. ◇
- **More main halls:** you may build a second hall later in the match. That is your insurance. ◇

**Breaking in** ◇ Ordinary soldiers damage buildings slowly ✔. Villagers can build a **ram** in the field, like a small building; it then takes 1 army place. Fire and blunt weapons are better against buildings.

## 6. Fighting

**Damage** ✔ five kinds. ◇ A simple table replaces the old formulas, because there blunt had no real use and fire was best nearly everywhere.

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
| Healing | Everyone slowly heals to 80%. The rest needs a healer ✔ |
| Ranks | Three: Recruit, Veteran, Elite, each a little stronger. Retraining starts again at Recruit ✔ the reset, ◇ three |
| Behaviour | Normal, defensive, aggressive ✔ |
| Bodies | Enemies block the way, friends make room ✔ |
| Height | From high ground you see everything; from below you do not see up a cliff ✔ Archers on high ground hit 10% harder ◇ |
| Not in the game | Morale, formations, patrols, equipment ✔ |

| Ground ◇ | Effect |
|---|---|
| Grass | Normal |
| Road | Faster, running costs less |
| Forest | Slower. Some units can hide |
| Mud | Slow, worst for riders and machines |
| Shallow water | Slow, no machines |
| Snow and ice | Slow. Ice only on the lake map |

## 7. Maps

**Notable places** ◇ give a reason to explore. They stand empty until someone comes.

| Place | What it gives |
|---|---|
| Faction site | The specialist's journey. One kind of place serves everyone: shrine, aukuras, ancestral stones or ruin, depending on who visits |
| Trading post | Where traders go. The nearer and safer, the richer |
| Old watchtower | Whoever stands there sees far |
| Abandoned farm | A store of food for the first to come |
| Old battlefield | Scrap iron for the first to come |
| Holy spring | Soldiers nearby heal fully |
| Rich mine | More iron, in a dangerous spot |

**The specialist's journey** ✔ one part of the game among others, the same for every faction, each specialist travels for themselves. ◇ On returning you choose **one**: the specialist becomes the special unit, or the village gains a large step in research.

**Six maps** ◇ for two players each. Both sides always get equal chances. ✔

| Map | Look | Its one idea |
|---|---|---|
| **The Ford** | River, forest, autumn | Two crossings. Which do you guard? |
| **Amber Coast** | Beach, dunes, pine | The richest trade road runs along the open shore |
| **The Long Grass** | Steppe, low hills | No narrow places. Being surrounded is the danger |
| **Monastery Hill** | Ruined abbey on a rock | One high place sees half the map |
| **The Frozen Lake** | Snow and ice | The short way is over the ice, slow and without cover |
| **The Old City** | Overgrown Roman ruins | Many narrow streets, many old treasures |

## 8. Research

◇ 9 steps per faction in three lines of three, researched in the specialist building. Knowledge grows slowly by itself; a specialist's journey can give a large step. No ages. ✔ compact, no ages

| Line | 1 | 2 | 3 |
|---|---|---|---|
| **Village** (all) | Better tools | Strong timber | A third worker in every workplace |
| **War** (all) | Hard training | Tempered iron | Long march |
| **Order** | Thick walls | Processions: Preachers heal allies near them | Great bells: halls and towers warn of enemies early |
| **Balts** | Hidden paths: soldiers standing still in forest are hidden | Bog walkers: mud does not slow you | Greater omens: the raven flies further |
| **Horde** | Spoils: more wealth from burning | Endless steppe: riders recover faster | Ancestor drums: Second Wind reaches further |
| **Byzantines** | Tax registers | Field engineers: machines are repaired on the march | Sea fire burns longer |

## 9. Features

◇ all of it.

| In the first full version | Later | Not planned |
|---|---|---|
| Skirmish against the computer, three difficulties | Story campaign, 6 to 8 missions | Heroes with levels |
| Three computer characters: builder, raider, attacker | Multiplayer. The code is prepared for it from the start | Ship battles |
| A tutorial village | Three or four players, teams | Shop, loot boxes |
| Minimap, alerts, idle-villager button | Map editor | |
| Pause without giving orders ✔, three game speeds ✔ | More special units, masters and siege weapons | |
| Saving during a match | Weather that changes play | |
| Units show through roofs and trees as an outline | Bandits, wolves, merchants on the map | |
| Voices and music with a sound for each faction | A fifth faction, such as the Cumans | |
| Colour-blind safe player colours, larger text | | |

## 10. The art list

What this outline would need. This is why the size of the roster matters.

| Group | Count |
|---|---|
| Soldiers | 44 |
| Villagers, workers, traders (one of each per faction) | 12 |
| Ram, animals | about 5 |
| Buildings | 61 |
| Notable places | 7, the faction site in four forms: 10 |
| Trees, rocks, ground, small things | about 40 |
| Portraits and icons | about 180 |
| Maps | 6 |

**Two factions first** (Balts and Order) is roughly half of that and enough for the demo.

## 11. Next to other games

A first, short look. The weekly manager continues it with sources.

| Game | What it does well | What we do differently |
|---|---|---|
| Battle Realms | Villagers train by walking through buildings | Workers, walls, trade and research. Veterans worth keeping |
| Stronghold | You see bread and castles being made | Your people are also your army |
| Age of Empires IV | Four-resource economy, distinct factions, long matches | At most 50 soldiers, each one chosen |
| Dawn of War IV | Heavy, brutal close combat | A living village, no squads |
| Tempest Rising | Clean, classic, fast | Slower, with roads and people to protect |

**What nobody else has together:** a village you watch, soldiers you turn into something else, and veterans you do not want to retrain. If a feature does not make one of these three better, it is a candidate for cutting.

## 12. Questions for the director

The five largest are in [`design/BRIEF.md`](../design/BRIEF.md). For the rest, answer by chapter: *"1 ok, 2 ok, 3 change …"*. Smaller open points:

- **Chapter 2:** Should starving be possible, or is "nobody comes" enough?
- **Chapter 5:** Which buildings do you miss, and which are too many?
- **Chapter 7:** Which map would you play first?
- **Chapter 9:** Is the campaign rightly "later"?
- **Everywhere:** The title and the tone (serious, dark humour, or lighter) are still open.
