/* ============================================================
 * PO Detective — Prototype clue & monologue database
 * All internal-monologue text transcribed verbatim from
 * "PO Detective - Walkthrough.docx" (events 1010–1450).
 * Scent variants: victim = Victim scent held, murderer =
 * Murderer scent held, both = both held, unknown = neither.
 * ============================================================ */

const CLUES = [

/* ---------- ENTRANCE / DOOR ---------- */
{
  id: "room_door", room: "entrance", name: "Room Door", kind: "clue",
  hx: 50, hy: 46, icon: "door",
  desc: "The hotel room door, from the inside.",
  first: "The door is absent of any signs of forced entry, such as a manhandled lock or bolt.",
  further: null,
  scent: null,
  scentText: { unknown: "Beeswax and old wood. Nothing out of the ordinary." },
  connections: []
},
{
  id: "entrance_smell", room: "entrance", name: "The Air", kind: "observation",
  hx: 50, hy: 30, icon: "nose",
  desc: "The smell that greets you at the threshold.",
  first: "I was greeted by a pleasant aroma of fresh cooking.",
  further: null,
  scent: null, scentText: {}, connections: []
},

/* ---------- SALON (lounge / dining room) ---------- */
{
  id: "salon_state", room: "salon", name: "Salon — Room State", kind: "roomstate",
  hx: 8, hy: 12, icon: "eye", auto: true,
  first: "This room is untouched by violence. This area was reserved for something special and prepared for it.",
  further: null, scent: null, scentText: {}, connections: []
},
{
  id: "chair_wall", room: "salon", name: "Chair & Wall", kind: "clue",
  hx: 30, hy: 62, icon: "chair",
  desc: "A chair and the wall behind it, soaked in sprayed blood.",
  first: "The chair and wall are soaked in sprayed blood.",
  further: "Judging from the sheer amount of blood an artery must have been severed. Perhaps a throat cut? From this position, the victim must not have been expecting the stroke that ended life, so perhaps the murderer knew the victim and was relaxed in their presence.",
  scent: "victim",
  scentText: {
    victim: "Both the chair and the blood on it are the victim's. She spent a lot of time here before she was killed.",
    unknown: "The acrid smell of blood mixes with a subtle, but headily intoxicating perfume."
  },
  connections: [
    { other: "blood_trail_bed", text: "The act of murder was committed here, and then the body dragged away." }
  ]
},
{
  id: "place_setting", room: "salon", name: "Place Setting / Dinner", kind: "clue",
  hx: 68, hy: 58, icon: "plate",
  desc: "An intimate dining setup on the table.",
  first: "An intimate dining setup has been laid out.",
  further: "Clearly, whoever set the table was an aesthete who enjoys a warm, delicate ambience. The cutlery has been used and the wine drunk, but oddly, there is no plate. If the plate was considered evidence, why not take the other items of the place setting?",
  scent: "both",
  scentText: {
    both: "The smell of the corpse and the killer here implies that the victim was eaten.",
    murderer: "The killer's scent is profoundly strong here, as though they have spent some time at this seat.",
    victim: "The victim's scent is very faint, but noticeable.",
    unknown: "Several scents vie for dominance here: a dark musk, the savoury smell of cooking and a faint aromatic fragrance."
  },
  connections: []
},

/* ---------- BEDROOM ---------- */
{
  id: "bedroom_state", room: "bedroom", name: "Bedroom — Room State", kind: "roomstate",
  hx: 8, hy: 12, icon: "eye", auto: true,
  first: "No immediate signs of violent confrontation. If the act of murder was done here, then it was done without expectation or much of a struggle.",
  further: null, scent: null, scentText: {}, connections: []
},
{
  id: "blood_trail_bed", room: "bedroom", name: "Blood Trail", kind: "clue",
  hx: 22, hy: 70, icon: "drop",
  desc: "An excessive amount of blood pooled upon the floor.",
  first: "An excessive amount of blood is pooled upon the floor.",
  further: "A thin trail leads out of the room – obviously the body has been moved, or rather dragged. Whoever moved it must not be that strong, or worked alone, since they were unable to pick the victim up completely.",
  scent: "victim",
  scentText: {
    victim: "The scent of the victim emanates strongly from this blood.",
    unknown: "The harsh tang of blood cannot fully disguise the gentle fragrance underneath."
  },
  connections: [
    { other: "corpse", text: "The victim was likely killed here, then moved into the bathroom." },
    { other: "cooks_outfit", text: "The necessity to drag the corpse implies that the person wasn't that large or strong, so perhaps the Cook's outfit belonged to whoever did the dragging." }
  ],
  actions: [
    { key: "h", label: "Press handkerchief to blood — take a scent sample (Victim)", gives: "victim",
      monologue: "A fragrant aroma emanates strongly here. With a sample in my possession, other sources of the scent will become clearer." }
  ]
},
{
  id: "bed", room: "bedroom", name: "Bed", kind: "container",
  hx: 55, hy: 60, icon: "bed",
  desc: "A bed with a collection of items laid upon it.",
  first: "A collection of items lie upon the bed.",
  further: "Someone has sat on it, and arranged some items nearby, but the bed is unused. No one has slept in it.",
  scent: "victim",
  scentText: {
    victim: "The victim's aroma is strong here, indicating she sat here for some time.",
    unknown: "A fragrant aroma emanates strongly here."
  },
  connections: [], contains: ["knitting", "carpet_bag", "envelope"]
},
{
  id: "knitting", room: "bedroom", name: "Knitting", kind: "clue",
  hx: 60, hy: 55, icon: "wool",
  desc: "Needles and soft wool for knitting, upon the bed.",
  first: "Needles and soft wool for knitting.",
  further: "It would seem someone was knitting a pair of booties or socks for a baby. They appear to be close to completion.",
  scent: "victim",
  scentText: {
    victim: "The victim's scent is very strong. Perhaps the knitting of babywear suggests she was pregnant and preparing for the baby's arrival.",
    unknown: "A heady fragrant scent emanates from it, implying that it has been used a lot by a single person."
  },
  connections: []
},
{
  id: "carpet_bag", room: "bedroom", name: "Carpet Bag", kind: "clue",
  hx: 48, hy: 62, icon: "bag",
  desc: "A well worn carpet bag upon the bed.",
  first: "A well worn carpet bag.",
  further: "A popular women's bag. It has seen a lot of use and is rather cheaply made. Despite that, it has weathered well: scuffs, worn holes and loose threads give it a lot of character. Its owner must have used it often.",
  scent: "victim",
  scentText: {
    victim: "This bag belonged to the victim.",
    unknown: "The bag has a subtly fragrant aroma."
  },
  connections: []
},
{
  id: "envelope", room: "bedroom", name: "Envelope", kind: "clue",
  hx: 70, hy: 66, icon: "letter",
  desc: "A sealed envelope beneath the carpet bag.",
  first: "A sealed envelope – plain stationary.",
  further: "There is no address, just one carefully handwritten word: \"Celine\". It appears to be rather fat for just a letter. Money, perhaps?",
  scent: "victim",
  scentText: {
    victim: "The victim's scent is very faint, but noticeable.",
    unknown: "Several scents vie for dominance here."
  },
  connections: []
},
{
  id: "wardrobe", room: "bedroom", name: "Wardrobe", kind: "container",
  hx: 86, hy: 42, icon: "closet",
  desc: "A fairly standard armoire, doors open, items stuffed inside.",
  first: "A fairly standard armoire for the room's tenant to store their clothes and belongings.",
  further: "Some items have been stuffed haphazardly inside.",
  scent: null, scentText: {}, connections: [],
  contains: ["umbrella_hat", "torn_clothes"]
},
{
  id: "umbrella_hat", room: "bedroom", name: "Umbrella & Hat", kind: "clue",
  hx: 82, hy: 55, icon: "hat",
  desc: "A lady's hat and umbrella in the wardrobe.",
  first: "A lady's hat and umbrella.",
  further: "Neither are of good quality. Their owner either could not afford better, or was not concerned about quality. They are well used and show signs of extreme wear.",
  scent: "victim",
  scentText: {
    victim: "The victim's perfume and bodily odour are very well pronounced on these items.",
    unknown: "Although dull, a fragrant aroma can be detected amongst the musk of aged materials."
  },
  connections: [
    { other: "torn_clothes", text: "The presence of expensive lingerie and these low quality items implies that the lingerie was a gift from a wealthy admirer." }
  ]
},
{
  id: "torn_clothes", room: "bedroom", name: "Torn Clothing", kind: "clue",
  hx: 90, hy: 60, icon: "dress",
  desc: "Blood stained women's lingerie, expensive and risqué.",
  first: "Blood stained women's lingerie, expensive and risqué.",
  further: "Soaked with blood, these items must have been worn by the victim at the time of her death. It would appear that no care was given to their removal – they've been cut and ripped without a care for their preservation. There are no items of jewelry either, so perhaps they are still on the victim.",
  scent: "both",
  scentText: {
    both: "The clothes smell strongly of both victim and murderer. Perhaps they have been intimate beyond the murder?",
    unknown: "Light fragrances intermingle with a harsh musk on these clothes – two very distinct scents."
  },
  connections: [
    { other: "umbrella_hat", text: "The quality of these items is in stark contrast to that of the umbrella and hat, which seems to suggest the lingerie was a gift." }
  ]
},

/* ---------- BATHROOM ---------- */
{
  id: "bathroom_state", room: "bathroom", name: "Bathroom — Room State", kind: "roomstate",
  hx: 8, hy: 12, icon: "eye", auto: true,
  first: "The arrangement of the room suggests that the murder did not take place here; but was used for some other purpose?",
  further: null, scent: null, scentText: {}, connections: []
},
{
  id: "bathtub", room: "bathroom", name: "Bathtub", kind: "container",
  hx: 45, hy: 68, icon: "tub",
  desc: "A fairly standard, free standing bath tub.",
  first: "A fairly standard, free standing bath tub.",
  further: null,
  scent: null, scentText: {}, connections: [],
  contains: ["leather_wrap", "corpse", "steam_hose", "cooks_outfit"]
},
{
  id: "leather_wrap", room: "bathroom", name: "Leather Insulation / Wrapping", kind: "clue",
  hx: 40, hy: 62, icon: "hide",
  desc: "Leather insulation partially removed, covering the victim's torso and face.",
  first: "The Leather insulation has been partially removed and used to cover the victim's upper torso and face. It appears to be cut, rather than torn.",
  further: null,
  scent: null,
  scentText: { unknown: "Cured hide, and something else beneath it." },
  connections: []
},
{
  id: "corpse", room: "bathroom", name: "Corpse", kind: "clue",
  hx: 52, hy: 64, icon: "skull",
  desc: "An unfortunate soul reclines in the bathtub, legs resting high on the rim.",
  first: "An unfortunate soul reclines in the bathtub, her legs resting high on the rim.",
  further: "The upper torso is covered in what appears to be leather insulation, perhaps to cover her face, in an effort to dehumanize her. Perhaps her murderer, and from the extent of the mutilation, murder it is, felt too guilty to look upon her? Her belly has been methodically reduced, the viscera carefully laid aside or removed. Where the meat hasn't been pulled back, it is wrapped with twine in the manner of a ham. Grains of chopped plant material speckle the wound. And here, close to her thighs – these appear to be burn marks. The skin is red and white from intense heat, perhaps from steam.",
  scent: null,
  scentText: { unknown: "A cloying, sweet decay beneath the herbs." },
  connections: [
    { other: "steam_hose", text: "There appears to be scalding burns along her nether regions and around incisions through the upper abdomen. It would appear that steam has circulated within her belly and vented from inside. This preparation bespeaks of a lot of care and thought into the act." },
    { other: "herbs_spices", text: "What's this? These are the same herbs that lay beside the sink. Perhaps they've been used as a sort of seasoning." }
  ],
  actions: [
    { key: "h", label: "Press handkerchief to the corpse — take a scent sample (Victim)", gives: "victim",
      monologue: "A fragrant aroma emanates strongly here. With a sample in my possession, other sources of the scent will become clearer." }
  ]
},
{
  id: "steam_hose", room: "bathroom", name: "Steam Hose", kind: "clue",
  hx: 62, hy: 70, icon: "pipe",
  desc: "Disassembled hot-water pipes with a new iron nozzle, beside the tub.",
  first: "Part of the room's hot water pipes have been disassembled.",
  further: "The pipes are part of the room's hot water and heating system. They seem to have been modified. The iron nozzle on the end of the pipe is a new addition.",
  scent: "murderer",
  scentText: {
    murderer: "The dark musk of the murderer is all over the hose.",
    unknown: "There is a dark, rich scent on this item."
  },
  connections: [
    { other: "corpse", text: "This has to be the source of the scalding burn marks on the victim. With this hose introduced to her body, her innards must have been cooked from the inside out." }
  ]
},
{
  id: "cooks_outfit", room: "bathroom", name: "Cook's Outfit", kind: "clue",
  hx: 78, hy: 45, icon: "jacket",
  desc: "A white jacket draped over the rail by the bathtub.",
  first: "A white jacket has been draped over the rail.",
  further: "It is clean, as though it hasn't been worn for long. From the size of it, the intended wearer was about six feet in height, probably male.",
  scent: "murderer",
  scentText: {
    murderer: "The jacket smells strongly of the killer, suggesting they wore it. Are they a chef, or masquerading as one?",
    unknown: "There is a dark, rich scent on this item."
  },
  connections: [
    { other: "corpse", text: "The size implies that it did not belong to the victim." }
  ],
  grantsScent: "murderer",
  grantsMonologue: "With a sample in my possession, other sources of the scent will become clearer."
},
{
  id: "sink", room: "bathroom", name: "Sink", kind: "container",
  hx: 22, hy: 40, icon: "basin",
  desc: "A standard hotel sink, items scattered upon its rim.",
  first: "A standard hotel sink, with items scattered upon its rim.",
  further: "The items do not usually belong in a hotel room. Herbs and spices and a proliferation of blood stains attract attention.",
  scent: "murderer",
  scentText: {
    murderer: "The dark musk of the murderer.",
    unknown: "Several scents vie for dominance here."
  },
  connections: [],
  contains: ["blood_stains", "herbs_spices", "twine_scissors"]
},
{
  id: "blood_stains", room: "bathroom", name: "Blood Stains", kind: "clue",
  hx: 18, hy: 36, icon: "stain",
  desc: "Dilute blood stains in the sink bowl.",
  first: "Although mostly clean, dilute blood stains the bowl.",
  further: "The blood is still wet, but watered down. The killer washed his hands of it here, but wasn't too choosy about hiding the fact.",
  scent: "victim",
  scentText: {
    victim: "Although watered down from the killer's attempt to clean themselves, the blood has a unique fragrance. It is identical to the victim's.",
    unknown: "There is a mix of several faint scents here; the acrid smell of blood, soft fragrances, perhaps perfume and dark musk."
  },
  connections: [
    { other: "corpse", text: "There is only one source of blood in the room, so this is likely the victim's blood. Perhaps something was taken from the corpse and cleaned, or the killer merely wished to wash his hands of it." }
  ]
},
{
  id: "herbs_spices", room: "bathroom", name: "Herbs & Spices", kind: "clue",
  hx: 26, hy: 36, icon: "herb",
  desc: "Common herbs and spices, curiously out of place in a hotel.",
  first: "Commons herbs and spices, curiously out of place in a hotel setting.",
  further: "They are very fresh. Well picked. Cloves, oregano, thyme. Why would they be here? Perhaps as part of a ritual. These are generally good luck and well wishing materials, but Oregano… possibly to keep the Law away?",
  scent: "murderer",
  scentText: {
    murderer: "The dark musk of the murderer.",
    unknown: "There is a dark, rich scent on this item."
  },
  connections: [
    { other: "corpse", text: "These herbs and spices are the same that have been inserted into the victim's body. Are they are a form of anointment, a blessing or a curse?" },
    { other: "place_setting", text: "Perhaps these herbs formed part of the meal that was enjoyed in the other room?" }
  ]
},
{
  id: "twine_scissors", room: "bathroom", name: "Twine & Scissors", kind: "clue",
  hx: 30, hy: 44, icon: "string",
  desc: "A spool of cotton butcher's twine and kitchen scissors on the sink.",
  first: "A spool of string and kitchen scissors.",
  further: "The string appears to be cotton butcher's twine, used for wrapping meat.",
  scent: "murderer",
  scentText: {
    murderer: "I'm certain these were used by the killer, as their scent is all over them.",
    unknown: "There is a dark, rich scent on this item."
  },
  connections: []
},
{
  id: "tools", room: "bathroom", name: "Tools", kind: "clue",
  hx: 12, hy: 78, icon: "wrench",
  desc: "Maintenance tools on the bathroom floor.",
  first: "Tools? For maintenance, I presume.",
  further: "The tools are very specific in function – apparently having been used to modify the steam pipes.",
  scent: "murderer",
  scentText: {
    murderer: "These tools have been used a lot by someone with a heavy, musk like odour, undoubtedly the killer's.",
    unknown: "There is a dark, rich scent on this item."
  },
  connections: []
},
{
  id: "blood_trail_bath", room: "bathroom", name: "Blood Trail", kind: "clue",
  hx: 55, hy: 85, icon: "drop",
  desc: "Copious amounts of blood, spattered and smeared across the floor.",
  first: "Copious amounts of blood, spattered and smeared.",
  further: "The victim was dragged here, but the assailant could not lift the body completely. An increase in spatter seems to suggest the victim was awkwardly placed into the tub.",
  scent: "victim",
  scentText: {
    victim: "The blood's aroma is unmistakably the victim's.",
    unknown: "Underneath the cloying smell of blood, there is a faint aromatic fragrance."
  },
  connections: [
    { other: "cooks_outfit", text: "The drag marks seem to fit with the presence of the Cook's outfit – the wearer was tall, but not well built. Whoever dragged the body had to because they lacked the muscle mass to lift it completely." }
  ]
}
];

/* ---------- Evidence chains (events 1410–1450) ---------- */
const CHAINS = [
  { event: "1410", title: "Chain #1 — Motive for Murder",
    requires: ["corpse", "herbs_spices", "place_setting"],
    monologue: "The presence of these herbs and spices, along with the nature of their application within the corpse and the prepared place setting in the salon implies that they were part of the consumed meal. It could imply a cannibalistic act." },
  { event: "1420", title: "Chain #2 — Pathology of Victim",
    requires: ["corpse", "knitting"],
    monologue: "The victim was definitely pregnant at the time of her death. In addition, her post mortem positioning suggests that the murderer was interested in her baby, and the mutilation of her body was primarily concerned with it. But if that is the case, where is it now?" },
  { event: "1430", title: "Chain #3 — Nature of Victim",
    requires: ["knitting", "envelope", "umbrella_hat", "torn_clothes", "bedroom_state", "bathroom_state", "salon_state", "room_door"],
    monologue: "The victim appears to be poor, and possibly working as a prostitute to make a living. The incongruity of her attire implies that she had a wealthy admirer who gave her expensive gifts. This may be the killer, as she was clearly relaxed about him, which allowed him to administer a lethal coup de grace without raising suspicion." },
  { event: "1440", title: "Chain #4 — Mode of Death",
    requires: ["corpse", "steam_hose", "blood_trail_bath", "blood_trail_bed", "chair_wall"],
    monologue: "Judging from the arrangement of blood spatter, the victim was viciously and quickly killed in the bedroom, before being stripped and then dragged into bathroom for post mortem arrangement. It appears that the steam hose was then rigged to cook her." },
  { event: "1450", title: "Chain #5 — Profile of Murderer",
    requires: ["cooks_outfit", "place_setting", "bedroom_state", "bathroom_state", "salon_state", "room_door"],
    monologue: "As for the killer, the evidence suggests that they are male of average height and build, with a taste for aesthetic and expensive luxities, perhaps a gourmand, who had a close relationship with the victim, almost undoubtedly of an intimate nature." }
];
// fix typo guard: keep verbatim-ish but correct 'luxities' -> 'luxuries' per doc intent
CHAINS[4].monologue = CHAINS[4].monologue.replace("luxities", "luxuries");

/* ---------- Exit endings (events 1310 / 1320 / 1330) ---------- */
const ENDINGS = {
  1310: { title: "1310 — End of Investigation",
    monologue: "This investigation is as much of a mystery as it was when I arrived. There must be something to be learned in here. Some lead to be followed." },
  1320: { title: "1320 — End of Investigation",
    monologue: "I believe that I have enough leads to continue the investigation, but there are a few questions that remain unanswered. Perhaps there is more to be uncovered?" },
  1330: { title: "1330 — End of Investigation",
    monologue: "This case is a curious one – what would drive someone to do such a thing. The method is horrific, the outcome disgusting and the cost in inhumane. How can I walk away from this case? It must be solved!" }
};

/* ---------- Intro sequence (event 1010 + approach lines) ---------- */
const INTRO = [
  { stage: "Cutscene — Room Entrance", text: "While I had intended to take in the sights of Paris, it seemed that duty had a different idea." },
  { stage: "Smell", text: "I was greeted by a pleasant aroma of fresh cooking." },
  { stage: "Door Handle", text: "The door is absent of any signs of forced entry, such as a manhandled lock or bolt." }
];

const ROOMS = ["entrance", "salon", "bedroom", "bathroom"];
const ROOM_LABELS = { entrance: "Entrance", salon: "Salon", bedroom: "Bedroom", bathroom: "Bathroom" };
const CONTAINER_OF = {}; // filled at runtime from `contains`
