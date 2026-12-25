# Art direction

> **Decisions 72 to 74 in [DECISIONS.md](DECISIONS.md) come first:** painted woodcarving, strong exaggeration, bold brushwork on the world and calm on soldiers. The older text below still holds where it agrees with them.

**APPROVED** — A gritty, stylized fantasy diorama set in an exaggerated 13th-century Europe. The view stays fixed as the player pans over painted landscapes, working settlements and individually controlled soldiers. The four civilizations are the Teutonic Order, Baltic Pagans, Golden Horde and Byzantine Empire.

**PROPOSED** — Use the [concept catalogue](../art/CONCEPTS.md) for individual studies, prompts and revision history. The overhead figures and ford paintings show how shapes and colors might work in the game. They are illustrations. Actual camera calibration, model proportions, movement and readability still need testing in-engine.

**UNDECIDED** — Final models, textures, animation style, game title, narrative mood and degree of humor are undecided. Choosing a gritty visual treatment leaves the tone of the writing open.

## 1. Visual choices and references

| Status | Reference or approach | What carries forward |
| --- | --- | --- |
| **APPROVED** | A. Painted diorama | Start with soft pigment, detailed terrain, selective edges and a handcrafted world. Push the grit, fantasy and stylization further than the initial miniature-village example. |
| **APPROVED** | Skip B. Illustrated comic | Leave this direction out. Bold comic contours and cel shading across the entire scene were part of the earlier pitch. |
| **APPROVED** | C. Living manuscript | Draw secondary inspiration from medieval illumination. The painted diorama remains the primary look. |
| **PROPOSED** | *Battle Realms* | Study the composition of villages among hills and trees, the visible movement between training buildings and the relationship between troops and terrain. |
| **PROPOSED** | *Stronghold* and *Stronghold Crusader* | Use busy physical production routes, building sites, fortifications and wall silhouettes to explain what a settlement does. |
| **PROPOSED** | *Red Alert 2* and *Red Alert 3* | Give armies sharply differentiated silhouettes, distinctive equipment and immediately legible unit identities. Keep responses to commands clear. |
| **PROPOSED** | *Dawn of War* | Convey weight through contact, melee engagements and attack animation. The current controls omit mandatory squads and formations. |
| **PROPOSED** | *Sea of Thieves* | Study expressive proportions, oversized beams, crooked rooflines and architecture built from irregular pieces. The figures keep a weightier medieval appearance. |
| **PROPOSED** | *Borderlands* | The early reference was ink definition and textured surfaces. With the comic direction dropped, try selective painted edges only where they clarify an object. |
| **PROPOSED** | Medieval illuminated manuscripts | Look at heraldry, shields, banners, maps, building ornament, portraits, marginal creatures, loading screens, research icons, interface borders, stylized waves, flames and clouds. |
| **PROPOSED** | Later Lithuanian folk clothing | Study fabric construction, drape, checks, woven borders, small geometric patterns, beads and clasps. The revised Baltic direction limits strong color to accessories. |
| **UNDECIDED** | Literal manuscript rendering | Feasibility and use in the 3D world are undecided. No full-scene manuscript treatment has been selected. |

**PROPOSED** — The visual benchmark is a recognizable battlefield with the interface and title hidden. A player should be able to pick out a soldier’s job, an approaching threat, the way into a settlement and a route across the map at normal scale. Keep cinematics and close-up portraits separate from that test.

## 2. Camera, composition and scale

| Status | Parameter | Value or scope | How to interpret it |
| --- | --- | --- | --- |
| **APPROVED** | Camera movement | Fixed angle and fixed zoom | There is no player rotation or player zoom. |
| **APPROVED** | Elevation | 42° above the ground | Chosen from the [schematic composition study](../art/concepts/22-Camera-Study.svg). |
| **APPROVED** | Relative framing | 85% | The relative scale setting in that study. It establishes a visual target. |
| **PROPOSED** | Projection | Orthographic | Look diagonally down at fully modeled 3D assets. Parallel lines and a constant apparent scale should make paths and units easier to judge. |
| **PROPOSED** | Horizontal angle | Approximately 45° | The horizontal angle is independent of the approved elevation. |
| **PROPOSED** | Navigation | Smooth panning | Keep the same framing while moving over the battlefield. |
| **PROPOSED** | Earlier camera ranges | 40–50°, then 40–45° | Superseded by the chosen 42° starting point. The illustrative angle control spanned 30–65° and the zoom control 70–135%, initially at 100%. Those control ranges were for the experiment. |
| **PROPOSED** | Screen-space test | 36, 44 and 52 pixels tall at 1080p | Compare ordinary soldiers in the same 20-unit encounter. Pick the smallest size at which faction, owner and combat role remain legible. |
| **PROPOSED** | Ford illustration | Wide 16:9 composition | The painting brief asked for figures about 1/20 to 1/24 of image height. This was an illustration target, separate from the 3D scale test. |
| **UNDECIDED** | World scale | undecided | Orthographic size in world units, visible map area, exact camera azimuth, final sprite or model heights and output-specific framing are undecided. |

**PROPOSED** — The original 2D preview scaled both axes by the selected zoom divided by 100. It then scaled the vertical axis by the sine of the selected elevation divided by the sine of 42°. Changing this illustration does not define a world-space camera.

**PROPOSED** — Start with a custom diagonal angle. A lower view shows more of a character’s side profile and the height of buildings. A steeper view exposes paths and clearances while compressing vertical silhouettes. Check both settlement density and combat in front of tall buildings. Look for roofs hiding entrances, trees masking troops and tall weapons obscuring units behind them.

**PROPOSED** — Keep human figures slightly oversized relative to buildings and compress architecture relative to life. The [proportion study](../art/concepts/21-Character-Proportions.svg) placed the target between naturalistic people and cartoon figures. The character sheets used roughly five heads of height, wider shoulders, larger hands, somewhat shorter legs and substantial equipment. Give shields, axes, bows, helmets, cloaks and packs enough weight to communicate a role with no permanent health bars or glow.

### Movement footprint versus apparent size

**PROPOSED** — Keep the movement footprint attached to feet, hooves or chassis. Give the player a more forgiving selection area around visible equipment. Test actual passage through a gate before choosing collision radii. Use local separation for allies, physical blocking by enemies, solid structures and distributed arrival points during group movement. These are movement behaviors, with no formation controls.

| Status | Unit category | Initial relative footprint |
| --- | --- | ---: |
| **PROPOSED** | Ordinary infantry | 1.0× |
| **PROPOSED** | Heavy infantry | 1.2× |
| **PROPOSED** | Mounted units | 1.5× |
| **PROPOSED** | Bellkeeper | 1.5× |
| **PROPOSED** | Siege engine | 2–3× |
| **PROPOSED** | Imperial Automaton | 2.5× |
| **UNDECIDED** | Final collision dimensions and selection bounds | undecided |

## 3. Materials, shape and lighting

| Status | Layer | Treatment |
| --- | --- | --- |
| **PROPOSED** | Paint | Use translucent watercolor washes for broad landscape changes and opaque gouache for well-lit faces, fabric folds, metal planes and object edges. Graphite underdrawing, rough pigment edges and dry broken brushstrokes belong in the exploratory sheets. |
| **PROPOSED** | Terrain | Break up the ground with pigment variation, irregular vegetation and foot-worn routes. Use quiet patches between clusters of detail. Preserve open ground on which a player can distinguish and select units. |
| **PROPOSED** | Architecture | Exaggerate structural weight. Use crooked roofs, oversized beams, asymmetry, carved details, damaged edges and worn wood, thatch, brick or stone. Different roof shapes should reveal the faction from above. |
| **PROPOSED** | People | Use expressive, weathered adult faces and imperfect, occasionally grotesque proportions. Give units an identifiable outline through posture and equipment. Keep the people recognizably human. |
| **PROPOSED** | Faces and gestures | Distinguish the soldier’s stance from the traveling specialist and the signature unit’s unusual load. Use purposeful hand poses, clear contact with tools, reins or weapons, and grounded weight distribution. |
| **PROPOSED** | Color separation | Keep the landscape less saturated than the focal units where useful. Protect light-dark contrast on all factions, especially Baltic neutral cloth against a dirt road. Weathering supplies grit without obscuring colors. |
| **PROPOSED** | Lighting | Use directional daylight, cool shadows, controlled saturation and soft contact shadows. The concept sheets use light from the upper left. The ford study adds warm side light, bright grasses, cool stream water and shaded trees. |
| **PROPOSED** | Combat | Show force through contact, attack anticipation, impact, recoil and, where useful, stagger. Earlier possibilities included knockback, finishing blows, silhouettes carrying different equipment, wounded retreats, horses panicking or losing riders, siege destruction and stylized ink-like blood. |
| **PROPOSED** | Effects | Try illustrated smoke, hand-drawn fire, painted dust and pigment-like edges on magic. Keep the important part of a ritual, attack or projectile visible. Telegraph exceptional abilities through the unit’s movement. |
| **PROPOSED** | Veterancy | Small helmet decorations, ribbons, scars, weathered equipment and additional pieces of armor might distinguish ranks. A retrained unit loses its rank. The rank markings would have to follow that change. |
| **PROPOSED** | Interface | Start with restrained illustrated panels, engraved icons, expressive portraits and selective manuscript trim. Earlier ideas included ranked chevrons, a stamina indicator, a building progress indicator and painted technology icons. |
| **UNDECIDED** | Final treatment | Final proportions, edge thickness, animation timing, injury depiction, violence level, damage effects, portrait style, equipment variants, visible rank marks, interface layouts and visibility aids are undecided. |

## 4. Faction palettes

### Current palette directions

| Status | Faction | Direction |
| --- | --- | --- |
| **APPROVED** | Teutonic Order | More black and red against cloth-white. Large light and dark fields give the military order a strong contrast. |
| **APPROVED** | Baltic Pagans | Earthy neutrals and natural linen across the large surfaces. Draw on traditional Baltic and Lithuanian clothing. Reserve color, especially red, for accessories and accents. This supersedes the bright red and green pass. |
| **APPROVED** | Golden Horde | Mix gold, leather and rough lamellar armor colors. |
| **APPROVED** | Byzantine Empire | Royal purple and metal dominate the troops. Buildings and secondary elements can carry other bright colors. |

### Material colors proposed before lighting

**PROPOSED** — These starting values come from the design studies. Use the original images in [the catalogue](../art/CONCEPTS.md) to judge the material contrast. The painted swatches contain texture and lighting variation.

| Status | Faction | First | Second | Third | Fourth | Fifth |
| --- | --- | --- | --- | --- | --- | --- |
| **PROPOSED** | Teutonic Order | Pitch `#1F1E22` | Chalk `#F1EBDE` | Crimson `#A51E22` | Iron `#53545C` | Bell bronze `#A27643` |
| **PROPOSED** | Baltic Pagans | Flax `#E1D5B9` | Wool `#968A78` | Oak `#63452F` | Madder `#8E3F32` | Raven `#282D37` |
| **PROPOSED** | Golden Horde | Sun gold `#F2AE1B` | Saddle `#583024` | Lamellar `#50596B` | Russet `#A94A26` | Felt `#E9D5B6` |
| **PROPOSED** | Byzantine Empire | Imperial `#6C257F` | Silver `#C1C3C8` | Pewter `#4D4D5A` | Glaze `#1C9DA5` | Mosaic `#D19B36` |

**UNDECIDED** — Final material values, in-engine lighting, calibrated amber accent color, team-color set and how much surface area each color occupies are undecided. The revised Baltic image prompt limited red to 2% of an outfit for that specific study.

### Earlier palette studies

| Status | Faction | Original five swatches in order | Revision |
| --- | --- | --- | --- |
| **PROPOSED** | Teutonic Order | `#D0C8B3`, `#353735`, `#777A78`, `#8B7651`, `#75463D` | Superseded. Dirty white, blackened iron and muted metal needed stronger black, white and scarlet separation. |
| **PROPOSED** | Baltic Pagans | `#536044`, `#92734C`, `#B59043`, `#524337`, `#7C8170` | Superseded. The next study used large madder-red and spruce-green bands, flax, amber and raven black. That high-color interpretation was then revised toward neutral linen and restrained trim. |
| **PROPOSED** | Golden Horde | `#A38B5D`, `#69483C`, `#C3B59B`, `#526A70`, `#403B35` | Superseded. Move the gold into large visible areas beside leather and dark plates. |
| **PROPOSED** | Byzantine Empire | `#65536F`, `#B09A5E`, `#567E7C`, `#A99B83`, `#554B40` | Superseded. Strong royal purple and silver now take priority. Brighter glaze and mosaic colors belong mainly on the architecture. |

**PROPOSED** — Keep faction colors recognizable even when both players choose the same faction. Earlier suggestions placed player colors on selected cloth, shields or banners. The later test reserves a small upward-facing shoulder tab, shield rim, saddle patch or machine panel for ownership, plus a visible selection ring. Test allies and enemies of the same faction in sunlight and shadow.

## 5. Faction studies

### Teutonic Order

**PROPOSED** — Build the faction around straight edges, high roof pitches and the strong division of a black cross on chalk-white cloth. Repeat the angle of the steep brick gable in the Bellkeeper’s wooden frame. Scarlet appears in cloak linings, a stole, hanging cords, underlayers and pennants. Preserve worn mail, black iron, leather straps, chains, wood and bronze under the heraldry.

| Status | Study | Visual cues |
| --- | --- | --- |
| **PROPOSED** | Sergeant | Compact, broad infantryman. Kettle helm, chainmail, black-cross shield, short sword and a visible fold of red cloak. White shield faces carry the cross into the overhead view. |
| **PROPOSED** | Preacher | Thin, tonsured traveling specialist in angular black and white robes. Scarlet stole, lowered hood and wooden reliquary. The pilgrimage connects him to a shrine or relic site. |
| **PROPOSED** | Bellkeeper | A large, stooped, helmeted warrior monk. One bronze church bell rides high in a braced oak frame on his back. Show its flared lip, hollow opening, clapper, straps and striking maul. The silhouette should remain legible behind the bearer and in a crowd. |
| **PROPOSED** | Bell action | Anticipate one short shockwave with a swinging clapper. The earlier abilities included damaging or interrupting tolls and a morale effect. The morale mechanic has since been dropped. |
| **PROPOSED** | Chapter House and settlement | A compact fortified Gothic hall, red brick, chalk limewash, steep charcoal roof and an open square belfry. White cross-marked banners and scarlet pennants. Dense fortifications, stone walls, gatehouses and defensive towers support the military silhouette. |

### Baltic Pagans

**APPROVED** — The Krivis trains as the expedition specialist, travels to an aukuras and can later evolve into the Omen Walker. His visual development should accommodate a decision made after the expedition.

**PROPOSED** — Use a broad, low, irregular timber settlement integrated into old forest. The army has layered, uneven silhouettes in pale linen, raw wool, hides and dark cloaks. Weathered bronze, amber, carved wooden objects, ritual marks and a narrow woven edge provide concentrated detail.

| Status | Study | Visual cues |
| --- | --- | --- |
| **PROPOSED** | Axeman | Broad shoulders, small iron helmet, iron axe, peat-brown homespun cloak, oat linen and an unpainted round oak shield with a dark rim and bronze boss. Place little geometric accents at the cuff or belt. |
| **PROPOSED** | Krivis before departure | Older silver-haired and bearded figure, ash-gray wool shawl with a faint check, cream linen, bronze rings, amber beads and a crooked oak staff with a small live ember bowl. |
| **PROPOSED** | Krivis on return | Keep the same face, clothes, build and staff. A raven feather below the bowl, charcoal under the eyes and a honey-colored sun clasp show the opportunity to evolve. The middle image is a possible state of the existing unit, with no added training tier. |
| **PROPOSED** | Omen Walker after evolution | The same man fastens the amber clasp, wears an asymmetric blue-black raven mantle over the original linen and belt, and carries the old staff as a short spear with its bowl unlit. A raven opens its wings from his gloved fist. Preserve the face, beard and staff so the evolution reads as personal continuity. |
| **PROPOSED** | Alternate costume | Both Baltic faction sheets show a separate female scout carrying the raven. Keep her as a costume study. The later three-stage character sheet follows a single Krivis through his evolution. |
| **PROPOSED** | Omen action | A raven crossing the treetops briefly shows a possible route. Earlier motifs included circling birds, a mark or curse, concealment in forest and sensing hidden threats. Keep effects restrained. |
| **PROPOSED** | Timber hall | Straw thatch, carved lintels and beams, horse-head ridge finials, unbleached cloth hangings with little woven borders, a stone hearth outside and natural dark timber. Repeat the wood grain on round shields. |
| **PROPOSED** | Grove and defenses | An ancient oak, living fire on a stone aukuras, carved stones or posts, narrow ritual ribbons, wood palisades, earthworks and concealed traps. Earlier sacred-site themes were Perkūnas, Žemyna, Gabija and Velnias. Show supernatural influence through weather, animals, fire and ritual. |
| **PROPOSED** | Palette risk | Flax can disappear into a pale dirt road. Keep the dark shoulder mass and round shield distinct against the ground. On the Omen Walker the nearly black wing shape should be legible before the fine sash pattern. |

**PROPOSED** — The first Baltic sheet used bright red and green striped wraps, a checked red shawl, strongly painted shield and colorful wall hangings. The first ford repeated those choices and made green the largest field color on the escort. Both are superseded references. The neutral revisions retain warm amber jewelry, a thin woven band, traces of muted red ochre or forest green and the natural colors of the environment. The revised ford leaves a small ribbon at the sacred tree.

**PROPOSED** — Use later Žemaitija textiles as a fantasy reference for weave, drape, shawls, checks and fine ornament. The garment studies borrow from a later clothing tradition. They make no claim to reconstruct 13th-century dress. The initial Baltic art brief also avoided generic druid, elf or Viking imagery, antler helmets and modern national symbols.

| Status | Textile reference | Detail studied |
| --- | --- | --- |
| **PROPOSED** | [Etninės kultūros globos taryba · Žemaitija](https://www.ekgt.lt/globali-lietuva-ir-tautine-tapatybe/tautiniai-drabuziai-ir-muzikos-instrumentai/zemaitija.html) | Layered shawls, natural and dyed wool, woven bands, red checks, small ornaments and beads. |
| **PROPOSED** | [Lietuvos nacionalinis kultūros centras · Žemaitija](https://www.lnkc.lt/eknygos/lt_kostiumas/HTML/Zemaitija/z_ivadas.htm) | Regional shawl variations, patterned hems and cuffs, color combinations and contrasts between areas of cloth. |

### Golden Horde

**PROPOSED** — Use curved weapons, flowing horsehair ornaments and windblown textiles around low, circular structures. Gold should be visible on sleeves and the saddlecloth even away from the camp. Show rough, overlapping blue-gray iron plates laced with leather thongs. Separate the dark plates and chestnut leather with pale fleece, cream felt and drumheads.

| Status | Study | Visual cues |
| --- | --- | --- |
| **PROPOSED** | Bowhunter | Compact foot archer, conical helmet, small horsehair tail, recurve bow and short yellow-gold coat under rough lamellar. |
| **PROPOSED** | Shaman | Older woman with a horsehair standard, charcoal and cream tassels, bronze mirrors, strips of gold and ochre felt. Her expedition takes her to an ancestral site. |
| **PROPOSED** | Thunder Drummer | The early idea allowed a horse or cart with drums, bones, horsehair and ceremonial ornaments. The sheet uses one sturdy, dark steppe horse. Two large drums hang across the saddle with broad pale hide circles, gold rims, leather lashing and two short raised beaters. Keep the horse’s head and tail clear. |
| **PROPOSED** | Drum action | Use the beating motion to mark an endurance or movement effect. The earlier morale concepts are superseded. The two outward-facing drumheads separate the drummer from the upright single bell on the Order’s bearer. |
| **PROPOSED** | Council Yurt and camp | Low wool-felt yurt, prominent gold roof disk, radial gold bands, leather trim, a tether post, horsehair standards, a loaded cart and open gaps between structures. Possible defenses include stakes, portable barricades and light watchtowers. The look can suggest mobility even if relocation is deferred. |

### Byzantine Empire

**PROPOSED** — Use layered, rounded, ornamented silhouettes. Large royal-purple folds and panels sit beside silver plates, pewter shadows and narrow gilded edges. Give architecture brighter turquoise, lapis, coral brick, limestone, cobalt mosaics and gold. Mechanical inventions use articulated joints, counterweights, springs, gears or alchemical pressure.

| Status | Study | Visual cues |
| --- | --- | --- |
| **PROPOSED** | Spearman | Rounded helm, silver scale armor, large purple cloak, purple oval shield with a small gilded palmette and a long spear. |
| **PROPOSED** | Scholar | Curly-haired traveler in purple over cream linen, carrying a bronze astrolabe and a scrollcase. Discoveries could come from ruins, libraries, observatories, mineral deposits or ancient workshops. |
| **PROPOSED** | Imperial Automaton | One low, four-legged mechanical lion. Earlier versions emphasized bronze and wood. The sheet uses a sculptural metal face, a layered silver mane, bronze joints, heavy paws, a sweeping articulated tail and large purple panels. Keep the lion shape readable from overhead. |
| **PROPOSED** | Mechanical action | A short wind-up precedes a heavy contact hit. Earlier ideas included a roar, awkward heavy gait, occasional smoke and mechanical pressure. The exposed winding mechanism may make the lion look like a toy. A recessed crank was suggested as an alternative. |
| **PROPOSED** | Academy and urban settlement | Turquoise tiled dome with gilded ribs, half-domes, alternating limestone and brick arches, purple awnings and bright mosaic panels. Cluster buildings densely. Possible defenses include reinforced walls, mechanical gates and fire defenses. |
| **PROPOSED** | Technology boundary | Exaggerate medieval mechanism, Greek fire, scholarship and alchemy. The concept sheet avoids electrical parts, industrial pipework, overt steampunk and science-fiction machinery. |

## 6. Environment, sight and fog of war

**PROPOSED** — The land should look older than the settlements. Place standing stones, old roots, ruins, cliffs and ancient trees beside new construction so expedition sites feel like features of the terrain. Use vegetation and surface treatment to show where groups can move, where a cart might struggle and where an ambush could appear.

| Status | Feature | Direction |
| --- | --- | --- |
| **PROPOSED** | Forests | Twisted trunks, uneven canopies, moss and deep shadow. Leave room to see the ground where soldiers can pass. |
| **PROPOSED** | Wetlands | Dark water, reeds, exposed roots, sinking paths, decaying vegetation and muddy banks. Earlier visual references included a wooden boardwalk. |
| **PROPOSED** | Settlements | Worn paths, smoke, moving workers carrying physical goods, half-built walls, timber piles and occupied workshops. Buildings gradually take shape during construction. Distinguish planned wall segments and construction crews from finished defenses. |
| **PROPOSED** | Ancient locations | Weathered monuments, forgotten shrines, ritual fires, ruined masonry and overgrown workshops. A shared point of interest could serve different expedition traditions. |
| **APPROVED** | Terrain effects | Surface type can affect movement differently by troop or faction. Height separately affects sight. Ranged damage modifiers are undecided. Give elevated units full vision within their range downhill. Restrict uphill vision at major cliffs. Small rocks and stumps should leave sight intact. |
| **PROPOSED** | Surface palette | Begin with grassland, road, forest and mud. Later tests could add rocky ground, shallow water and snow. Slopes, narrow passages, rivers, fords and plateaus give height and surface changes an obvious physical cause. |
| **PROPOSED** | Visibility and movement | Separate movement blockers from sight blockers. A ground detail might affect neither, a building could obstruct movement, and a cliff could obstruct both. Mark passable slopes and crossings clearly. |
| **APPROVED** | Fog of war | Include fog of war. The preferred reference is animated painted cloud or mist with a distinctive edge. |
| **PROPOSED** | Unknown | Dark washes of ink and layered slowly moving clouds hide unexplored ground. |
| **PROPOSED** | Explored outside current vision | Thin mist, faded color and reduced contrast preserve the land while hiding current enemy movement. |
| **PROPOSED** | Visible | Full saturation, sharp unit silhouettes, animated workers, active effects and clear targets. |
| **PROPOSED** | Transition | Dissolve the boundary outward like wet pigment blooming on paper. Use animated irregular edges while preserving the distinction between an enemy that can be targeted and one hidden in the fog. |
| **UNDECIDED** | Final visibility rules | Exact fade duration, sight bounds, information remembered in explored terrain and the detailed interaction of trees, buildings and targeting are undecided. |

## 7. Production approach

**PROPOSED** — The early technical candidate was Godot 4 with true 3D geometry under a fixed orthographic camera. This would support reused meshes, animation, dynamic shadows, equipment variants and destructible structures. Use painted materials and deliberate lighting to obtain the watercolor quality. A full-screen watercolor filter could blur unit edges and create artifacts during panning.

| Status | Feature | Suggested implementation |
| --- | --- | --- |
| **PROPOSED** | Buildings and characters | Stylized 3D meshes, hand-painted wood, cloth, masonry and armor textures. Use selective outline shaders or baked edges where necessary. |
| **PROPOSED** | Ground | Blended terrain materials, pigment textures, irregular noise and local decals. Preserve clarity around paths and contact shadows. |
| **PROPOSED** | Vegetation | Stylized tree and shrub meshes with textured foliage cards. Check silhouette and obstruction from the fixed view. |
| **PROPOSED** | Light and depth | Soft directional shadows and ambient occlusion. Preserve the difference between raised and low ground, including when a unit runs up a slope. |
| **PROPOSED** | Fog of war | A visibility texture with animated noise at the boundary. Keep sight and targeting logic separate from decorative movement in the mist. |
| **PROPOSED** | Smoke, dust, fire and ritual effects | Painted particle textures and animated flipbooks. Reserve manuscript flourishes for specific cues. |
| **PROPOSED** | Interface and ornaments | UI textures, illustrated portraits, decals, icons, borders and heraldic motifs. |
| **PROPOSED** | Earlier effort estimates | Heraldry, ornament, icons, loading screens and borders were considered low effort. Portraits were low to medium. Stylized smoke, magical effects and pigment fog were medium. Full manuscript-style 3D rendering was considered high effort. These estimates have not been tested. |
| **UNDECIDED** | Production specifications | Engine, rendering path, final shader choices, mesh detail, texture size, animation frame rate, performance targets and asset budgets are undecided. |

## 8. First visual test

**PROPOSED** — Stage a Baltic frontier settlement near a shallow river. A party leaves the village with a Krivis while a Teutonic scouting party emerges from the mist on the far bank. Make the bell frame visible before contact. The player should be able to read the danger and decide whether the escort crosses, waits or withdraws.

| Status | Scene element | Original test plan |
| --- | --- | --- |
| **PROPOSED** | Settlement | One main hall, two economic buildings, one training building, a wooden palisade section and an aukuras. Muddy paths connect buildings and work sites. |
| **PROPOSED** | Population | The initial test called for approximately 15–20 characters. A later prototype suggestion used 15–20 troops plus several workers. The exact count is undecided. |
| **PROPOSED** | Terrain | Forest, grassland, mud, water, one significant change in elevation and a crossing. Leave open combat space on both banks. |
| **PROPOSED** | Activity | Timber and food deliveries, soldiers preparing to leave, visible construction, painted fog and a few animated environmental details. |
| **PROPOSED** | Ford painting | The left bank contains a hall, a woodcutting site, palisade, workers, a low rocky rise, a sacred tree and the Baltic escort. The right bank carries the Order’s patrol and Bellkeeper. The central open ford makes the route and the point of contact clear. |
| **PROPOSED** | Framing | Consistent apparent scale across the field, visible roofs and corridors, no horizon, foreground hero shot, tilt shift or interface overlay in the concept. The terrain should extend past the edges of the frame. |
| **PROPOSED** | Readability tests | View units from front, back and both sides. Check the upright bell against the paired drums, the raven mantle against the forest and the lion’s mane against masonry. Test the same position in sunlight, shade, mist, mud and on a pale road. |
| **PROPOSED** | Ownership and navigation | Compare two different factions, then two armies of the same faction. Check the selection area, path through a narrow gate, an oversized unit passing a worker and soldiers moving behind a roof. |
| **UNDECIDED** | Results | The original paintings and small overhead views are visual hypotheses. Actual in-engine tests and final production approval are undecided. |

## 9. Earlier visual research and alternatives

**PROPOSED** — The initial comparisons also explored the settings and motifs below. These are retained for context and future art development. The active setting and four factions appear at the beginning of this guide.

| Status | Earlier possibility | Visual material discussed |
| --- | --- | --- |
| **PROPOSED** | Mythological medieval Europe | Pagan kingdoms, crusader orders, northern woodland, timber hillforts and folklore. The selected exaggerated medieval European world developed from this direction. |
| **PROPOSED** | Gunpowder fantasy | Renaissance fortresses, pike formations, early firearms, alchemists, cannon, mercenaries and eccentric machinery. |
| **PROPOSED** | Post-apocalyptic feudalism | Scrap-built castles, improvised war machines, salvaged technology and warlords. |
| **PROPOSED** | Original dark fantasy | Highly differentiated imaginary civilizations, strange creatures, giant beasts and darkly comic characters. |
| **PROPOSED** | Earlier archetypes | Dense stone industrial kingdom with artillery, scattered woodland tribal camps, fortified monasteries of a religious order. |
| **PROPOSED** | Cumans or Kipchaks | Animal motifs, steppe masks, stone statues, clan symbols and mounted warriors. Ochre, bone, leather and faded red. Visually promising, held for later because of potential overlap with the Horde. |
| **PROPOSED** | Novgorod | Northern trading city, fortified timber town, fur, winter landscape and armored retainers. Crimson, dark timber, silver and icy blue. |
| **PROPOSED** | Mamluks | Cavalry, decorated armor, desert landscape, military institutions and trading settlements. Sandstone, emerald, brass and deep blue. |
| **PROPOSED** | Italian merchant republics | Crossbows, mercenary companies, trade and experimental machinery. Terracotta, ivory, burgundy and bronze. |
| **UNDECIDED** | Ottomans | Considered as a possible fourth civilization before selection of the Byzantines. A separate Ottoman art treatment is undecided. |

### Reference searches from the early concept discussions

**PROPOSED** — Each entry preserves the original search wording used to illustrate a possibility, including options that were subsequently set aside. The third-party search results were referenced dynamically. The eight original project paintings and their generation prompts are in [the art catalogue](../art/CONCEPTS.md).

| Status | Study | Search text |
| --- | --- | --- |
| PROPOSED | World composition | Battle Realms classic RTS village gameplay isometric |
| PROPOSED | Architecture | Sea of Thieves stylized medieval wooden outpost architecture concept art |
| PROPOSED | Characters | Borderlands 3 character ink outlines hand painted texture concept art |
| PROPOSED | Materials | isometric watercolor ink medieval fantasy village landscape illustration |
| PROPOSED | Early training | stylized medieval fantasy peasant character game concept art full body |
| PROPOSED | Early training | stylized medieval fantasy spearman soldier full body game concept art |
| PROPOSED | Early training | stylized medieval fantasy archer full body game concept art |
| PROPOSED | Early training | stylized medieval fantasy blacksmith warrior hammer full body game concept art |
| PROPOSED | Early training | stylized medieval fantasy elite armored knight exaggerated proportions concept art |
| PROPOSED | Possible setting | dark baltic medieval pagan fantasy village wooden fortress painterly concept art |
| PROPOSED | Possible setting | stylized fantasy renaissance pike and shot army gunpowder fortress painterly concept art |
| PROPOSED | Possible setting | stylized medieval post apocalyptic scrap fortress war machines fantasy concept art painterly |
| PROPOSED | Possible setting | dark whimsical fantasy rival kingdoms giant creatures medieval fortress watercolor concept art |
| PROPOSED | Faction study | Teutonic knights medieval crusaders stylized hand painted fantasy concept art black white armor |
| PROPOSED | Faction study | medieval Lithuanian Baltic pagan warriors forest wooden shields amber fantasy concept art |
| PROPOSED | Faction study | Golden Horde Mongol horse archer shaman medieval stylized fantasy concept art |
| PROPOSED | Fourth faction | medieval Byzantine empire Varangian guard cataphract Greek fire fantasy painterly concept art |
| PROPOSED | Fourth faction | medieval Novgorod Rus warrior boyar fur armor wooden fortress winter fantasy concept art |
| PROPOSED | Fourth faction | 13th century Mamluk sultanate medieval warrior cavalry Cairo fantasy concept art |
| PROPOSED | Fourth faction | medieval Italian Genoese crossbowmen merchant republic renaissance machinery stylized fantasy concept art |
| PROPOSED | Fourth faction | medieval Cumans Kipchak steppe warriors tribal shaman masks fantasy concept art |
| PROPOSED | Art direction | medieval illuminated manuscript battle landscape forests castles painted illustration |
| PROPOSED | Art direction | stylized medieval fantasy isometric village hand painted 3d game environment |
| PROPOSED | Art direction | exaggerated medieval knight pagan warrior stylized ink character concept art |
| PROPOSED | Art direction | medieval watercolor ink illustration wooden fortress forest village |
| PROPOSED | Architecture | Teutonic order medieval red brick gothic castle stylized fantasy game environment |
| PROPOSED | Architecture | Baltic pagan medieval wooden hillfort sacred forest village stylized fantasy game environment |
| PROPOSED | Architecture | Golden Horde Mongol nomadic yurt settlement stylized fantasy game environment |
| PROPOSED | Architecture | Byzantine medieval city domes mosaic architecture stylized fantasy game environment |
| PROPOSED | Order | dark fantasy Teutonic knight exaggerated stylized armor black white heraldry concept art |
| PROPOSED | Order | medieval war priest carrying enormous bronze church bell dark fantasy concept art |
| PROPOSED | Order | medieval pilgrim monk relic staff gothic fantasy character illustration |
| PROPOSED | Balts | Baltic pagan Krivis priest medieval Lithuanian mythology dark fantasy character concept art |
| PROPOSED | Balts | medieval pagan raven warrior fur armor antlers Baltic fantasy concept art |
| PROPOSED | Balts | ancient Baltic sacred grove aukuras stone fire altar forest illustration |
| PROPOSED | Horde | Golden Horde Mongol horse archer stylized dark fantasy medieval concept art |
| PROPOSED | Horde | Mongol tengri shaman war drummer horse skull banners fantasy character art |
| PROPOSED | Horde | medieval Mongol eagle falcon hunter steppe warrior fantasy illustration |
| PROPOSED | Byzantines | Byzantine medieval scholar engineer alchemist ornate purple gold stylized fantasy character art |
| PROPOSED | Byzantines | medieval Byzantine Greek fire siphon war machine fantasy concept art |
| PROPOSED | Byzantines | Byzantine mechanical bronze lion automaton medieval fantasy concept art |
| PROPOSED | Civilians | stylized medieval peasant lumberjack farmer blacksmith character lineup game concept art |
| PROPOSED | Civilians | stylized medieval fantasy village peasants male female character lineup painterly concept art |
| PROPOSED | Fog of war | watercolor ink wash mist clouds dark edges paper texture painting |
| PROPOSED | Fog of war | desaturated watercolor medieval forest landscape atmospheric mist illustration |
| PROPOSED | Fog of war | watercolor pigment blooming wet paper irregular edge macro texture |
| PROPOSED | Fog of war | colorful hand painted medieval fantasy landscape isometric forest village illustration |
| PROPOSED | Veterancy | stylized medieval Baltic veteran axe warrior game character concept art |
| PROPOSED | Veterancy | stylized medieval Baltic forest ranger warrior axe bow game character concept art |
| PROPOSED | Style A | isometric hand painted watercolor medieval fantasy village diorama strategy game concept art |
| PROPOSED | Style B | stylized cel shaded medieval fantasy strategy game isometric exaggerated characters ink outlines |
| PROPOSED | Style C | isometric medieval illuminated manuscript miniature painting fantasy battlefield ink watercolor textured |
| PROPOSED | Visual tone | dark fantasy medieval isometric hand painted village diorama gritty atmospheric concept art |
| PROPOSED | Visual tone | dark fantasy medieval wooden fortress painterly environment concept art muted colors |
| PROPOSED | Visual tone | Battle Brothers dark medieval fantasy character painted concept art exaggerated proportions |
| PROPOSED | Visual tone | dark fantasy watercolor ink medieval landscape ruined monastery forest painting |
| PROPOSED | Environment | dark fantasy painterly medieval forest moss twisted trees game environment concept art |
| PROPOSED | Environment | dark medieval fantasy swamp wooden boardwalk painterly concept art atmospheric |
| PROPOSED | Environment | hand painted dark medieval fantasy wooden village muddy roads thatched roofs concept art |
| PROPOSED | Environment | dark fantasy medieval ruined stone monastery moss atmospheric oil painting concept art |
| PROPOSED | First palettes | dark fantasy Teutonic crusader knight gothic armor painterly gritty medieval concept art |
| PROPOSED | First palettes | dark fantasy Baltic pagan warrior amber bronze fur forest medieval painterly concept art |
| PROPOSED | First palettes | Golden Horde Mongol warrior dark fantasy weathered lamellar armor fur painterly concept art |
| PROPOSED | First palettes | dark fantasy Byzantine cataphract engineer ornate weathered bronze purple gold painterly concept art |
| PROPOSED | Manuscript | medieval illuminated manuscript marginalia grotesque animal decorative illustration |
| PROPOSED | Manuscript | medieval illuminated manuscript heraldic banners shields symbols |
| PROPOSED | Manuscript | medieval manuscript stylized clouds waves flames illumination detail |
