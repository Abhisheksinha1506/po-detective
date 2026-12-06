# 05 — Demo Walkthrough: The Paris Hotel Room

> Source: `PO Detective - Walkthrough.docx` (Square Enix doc) with implementation deltas from `Walkthrough Delta Summary.docx` (Silicon Knights build).
>
> The player chooses investigation order; monologue depends on which clues were already inspected and which scents are known. Events **1410–1450** are the five Evidence Chain conclusions; **1310–1330** are exit outcomes.

## Cutscenes

| Event | Trigger | Camera / monologue |
|---|---|---|
| **1010** | Enter hotel room | Camera pans across room; control removed. Monologue: *"While I had intended to take in the sights of Paris, it seemed that duty had a different idea."* → *"I was greeted by a pleasant aroma of fresh cooking."* → *"The door is absent of any signs of forced entry, such as a manhandled lock or bolt."* |
| **1015** | Enter bedroom from lounge | Pan + monologue (Location State): *"No immediate signs of violent confrontation. If the act of murder was done here, then it was done without expectation or much of a struggle."* |
| **1020** | Enter bathroom from lounge | Pan + monologue: *"The arrangement of the room suggests that the murder did not take place here; but was used for some other purpose?"* |
| **1030** | Enter salon | Pan + monologue: *"This room is untouched by violence. This area was reserved for something special and prepared for it."* |

## Bedroom

### 1100 — Blood Trail
- **First Impression:** *"An excessive amount of blood is pooled upon the floor."*
- **Further Details:** *"A thin trail leads out of the room – obviously the body has been moved, or rather dragged. Whoever moved it must not be that strong, or worked alone, since they were unable to pick the victim up completely."*
- **Scent Known:** *"The scent of the victim emanates strongly from this blood."*
- **Scent Unknown:** *"The harsh tang of blood cannot fully disguise the gentle fragrance underneath."*
- *If Corpse investigated:* victim likely killed here, moved to bathroom.
- *If Cook's Outfit investigated:* dragging implies wearer wasn't large/strong — outfit may be the dragger's.

### 1110 — Bed *(container: Knitting, Carpet Bag, Envelope)*
- **First:** *"A collection of items lie upon the bed."*
- **Further:** *"Someone has sat on it, and arranged some items nearby, but the bed is unused. No one has slept in it."*
- **Scent Known:** *"The victim's aroma is strong here, indicating she sat here for some time."*
- **Scent Unknown:** *"A fragrant aroma emanates strongly here."*

### 1120 — Knitting *(on bed)*
- **First:** *"Needles and soft wool for knitting."*
- **Further:** *"It would seem someone was knitting a pair of booties or socks for a baby. They appear to be close to completion."*
- **Scent Known:** *"The victim's scent is very strong. Perhaps the knitting of babywear suggests she was pregnant and preparing for the baby's arrival."*
- **Scent Unknown:** *"A heady fragrant scent emanates from it, implying that it has been used a lot by a single person."*

### 1130 — Carpet Bag *(on bed)*
- **First:** *"A well worn carpet bag."*
- **Further:** *"A popular women's bag. It has seen a lot of use and is rather cheaply made. Despite that, it has weathered well: scuffs, worn holes and loose threads give it a lot of character. Its owner must have used it often."*
- **Scent Known:** *"This bag belonged to the victim."*
- **Scent Unknown:** *"The bag has a subtly fragrant aroma."*

### 1140 — Envelope *(under carpet bag)*
- **First:** *"A sealed envelope – plain stationary."*
- **Further:** *"There is no address, just one carefully handwritten word: 'Celine'. It appears to be rather fat for just a letter. Money, perhaps?"*
- **Scent Known:** *"The victim's scent is very faint, but noticeable."*
- **Scent Unknown:** *"Several scents vie for dominance here."*

### 1150 — Chair & Wall *(lounge; blood-soaked)*
- **First:** *"The chair and wall are soaked in sprayed blood."*
- **Further:** *"Judging from the sheer amount of blood an artery must have been severed. Perhaps a throat cut? From this position, the victim must not have been expecting the stroke that ended life, so perhaps the murderer knew the victim and was relaxed in their presence."*
- **Scent Known:** *"Both the chair and the blood on it are the victim's. She spent a lot of time here before she was killed."*
- **Scent Unknown:** *"The acrid smell of blood mixes with a subtle, but headily intoxicating perfume."*
- *If Bedroom Blood Trail investigated:* murder committed here, body dragged away.

### 1160 — Wardrobe *(container: Umbrella & Hat, Torn Clothing)*
- **First:** *"A fairly standard armoire for the room's tenant to store their clothes and belongings."*
- **Further:** *"Some items have been stuffed haphazardly inside."*

### 1170 — Umbrella & Hat *(in wardrobe)*
- **First:** *"A lady's hat and umbrella."*
- **Further:** *"Neither are of good quality. Their owner either could not afford better, or was not concerned about quality. They are well used and show signs of extreme wear."*
- **Scent Known:** *"The victim's perfume and bodily odour are very well pronounced on these items."*
- **Scent Unknown:** *"Although dull, a fragrant aroma can be detected amongst the musk of aged materials."*
- *If Torn Clothing investigated:* expensive lingerie vs. low-quality items → lingerie was a gift from a wealthy admirer.

### 1180 — Torn Clothing *(in wardrobe)*
- **First:** *"Blood stained women's lingerie, expensive and risqué."*
- **Further:** *"Soaked with blood, these items must have been worn by the victim at the time of her death. It would appear that no care was given to their removal – they've been cut and ripped without a care for their preservation. There are no items of jewelry either, so perhaps they are still on the victim."*
- **Scent Known:** *"The clothes smell strongly of both victim and murderer. Perhaps they have been intimate beyond the murder?"*
- **Scent Unknown:** *"Light fragrances intermingle with a harsh musk on these clothes – two very distinct scents."*
- *If Umbrella & Hat investigated:* quality contrast suggests the lingerie was a gift.

## Bathroom

### 1270 — Bathtub *(container: Corpse, Leather Wrapping, Cook's Outfit, Steam Hose)*
- **First:** *"A fairly standard, free standing bath tub."*
- **Further:** n/a

### 1275 — Leather Insulation / Wrapping *(on tub)*
- **First:** *"The Leather insulation has been partially removed and used to cover the victim's upper torso and face. It appears to be cut, rather than torn."*
- **Further:** n/a

### 1190 — Corpse *(in bathtub)*
- **First:** *"An unfortunate soul reclines in the bathtub, her legs resting high on the rim."*
- **Further:** *"The upper torso is covered in what appears to be leather insulation, perhaps to cover her face, in an effort to dehumanize her. Perhaps her murderer, and from the extent of the mutilation, murder it is, felt too guilty to look upon her? Her belly has been methodically reduced, the viscera carefully laid aside or removed. Where the meat hasn't been pulled back, it is wrapped with twine in the manner of a ham. Grains of chopped plant material speckle the wound. And here, close to her thighs – these appear to be burn marks. The skin is red and white from intense heat, perhaps from steam."*
- *If Steam Hose investigated:* scalding burns on nether regions and upper abdomen → steam circulated inside her belly and vented; "a lot of care and thought into the act."
- *If Herbs & Spices investigated:* *"These are the same herbs that lay beside the sink. Perhaps they've been used as a sort of seasoning."*

### 1230 — Steam Hose *(in bathtub container)*
- **First:** *"Part of the room's hot water pipes have been disassembled."*
- **Further:** *"The pipes are part of the room's hot water and heating system. They seem to have been modified. The iron nozzle on the end of the pipe is a new addition."*
- **Scent Unknown:** *"There is a dark, rich scent on this item."*
- **Scent Known:** *"The dark musk of the murderer is all over the hose."*
- *If Corpse investigated:* source of scalding burns — "her innards must have been cooked from the inside out."

### 1260 — Cook's Outfit *(hanging by tub; in SK build on a drying rail)*
- **First:** *"A white jacket has been draped over the rail."*
- **Further:** *"It is clean, as though it hasn't been worn for long. From the size of it, the intended wearer was about six feet in height, probably male."*
- **Scent Known:** *"The jacket smells strongly of the killer, suggesting they wore it. Are they a chef, or masquerading as one?"*
- **Scent Unknown:** *"There is a dark, rich scent on this item."*
- *If Corpse investigated:* size implies it did not belong to the victim.

### 1200 — Sink *(container: Blood Stains, Herbs & Spices, Twine & Scissors)*
- **First:** *"A standard hotel sink, with items scattered upon its rim."*
- **Further:** *"The items do not usually belong in a hotel room. Herbs and spices and a proliferation of blood stains attract attention."*
- **Scent Known:** *"The dark musk of the murderer."*
- **Scent Unknown:** *"Several scents vie for dominance here."*

### 1210 — Blood Stains *(in sink)*
- **First:** *"Although mostly clean, dilute blood stains the bowl."*
- **Further:** *"The blood is still wet, but watered down. The killer washed his hands of it here, but wasn't too choosy about hiding the fact."*
- **Scent Known:** *"Although watered down from the killer's attempt to clean themselves, the blood has a unique fragrance. It is identical to the victim's."*
- **Scent Unknown:** *"There is a mix of several faint scents here; the acrid smell of blood, soft fragrances, perhaps perfume and dark musk."*
- *If Corpse investigated:* only one blood source in the room → victim's blood; something taken from corpse and cleaned, or hand-washing.

### 1220 — Herbs & Spices *(on sink)*
- **First:** *"Commons herbs and spices, curiously out of place in a hotel setting."*
- **Further:** *"They are very fresh. Well picked. Cloves, oregano, thyme. Why would they be here? Perhaps as part of a ritual. These are generally good luck and well wishing materials, but Oregano… possibly to keep the Law away?"*
- *If Corpse investigated:* same herbs inserted into the victim's body — anointment, blessing, or curse?
- *If Place Setting investigated:* perhaps part of the meal enjoyed in the other room?
- **Scent Known:** *"The dark musk of the murderer."* / **Unknown:** *"There is a dark, rich scent on this item."*

### 1250 — Twine & Scissors *(on sink)*
- **First:** *"A spool of string and kitchen scissors."*
- **Further:** *"The string appears to be cotton butcher's twine, used for wrapping meat."*
- **Scent Unknown:** *"There is a dark, rich scent on this item."*
- **Scent Known:** *"I'm certain these were used by the killer, as their scent is all over them."*

### 1240 — Tools *(bathroom floor)*
- **First:** *"Tools? For maintenance, I presume."*
- **Further:** *"The tools are very specific in function – apparently having been used to modify the steam pipes."*
- **Scent Unknown:** *"There is a dark, rich scent on this item."*
- **Scent Known:** *"These tools have been used a lot by someone with a heavy, musk like odour, undoubtedly the killer's."*

### 1280 — Blood Trail *(bathroom)*
- **First:** *"Copious amounts of blood, spattered and smeared."*
- **Further:** *"The victim was dragged here, but the assailant could not lift the body completely. An increase in spatter seems to suggest the victim was awkwardly placed into the tub."*
- **Scent Known:** *"The blood's aroma is unmistakably the victim's."*
- **Scent Unknown:** *"Underneath the cloying smell of blood, there is a faint aromatic fragrance."*
- *If Cook's Outfit investigated:* drag marks fit the outfit — wearer tall but not well built; lacked muscle mass to lift fully.

### 1300 — Scent Acquisition *(interaction)*
Acquire **either** scent to proceed with scent-aware monologues:
- **Killer's scent** — inspect the Cook's Outfit → *"With a sample in my possession, other sources of the scent will become clearer."*
- **Victim's scent** — absorb natural oils onto a handkerchief → *"A fragrant aroma emanates strongly here. With a sample in my possession, other sources of the scent will become clearer."*

## Salon

### 1290 — Place Setting / Dinner *(dining table)*
- **First:** *"An intimate dining setup has been laid out."*
- **Further:** *"Clearly, whoever set the table was an aesthete who enjoys a warm, delicate ambience. The cutlery has been used and the wine drunk, but oddly, there is no plate. If the plate was considered evidence, why not take the other items of the place setting?"*
- **Scent Known – Both:** *"The smell of the corpse and the killer here implies that the victim was eaten."*
- **Scent Known – Murderer only:** *"The killer's scent is profoundly strong here, as though they have spent some time at this seat."*
- **Scent Known – Victim only:** *"The victim's scent is very faint, but noticeable."*
- **Scent Unknown:** *"Several scents vie for dominance here: a dark musk, the savoury smell of cooking and a faint aromatic fragrance."*

## Evidence Chain conclusions

| Event | Chain | Required clues | Conclusion monologue |
|---|---|---|---|
| **1410** | #1 Motive | Corpse, Herbs & Spices, Place Setting | *"The presence of these herbs and spices, along with the nature of their application within the corpse and the prepared place setting in the salon implies that they were part of the consumed meal. It could imply a cannibalistic act."* |
| **1420** | #2 Pathology | Corpse, Knitting | *"The victim was definitely pregnant at the time of her death. In addition, her post mortem positioning suggests that the murderer was interested in her baby, and the mutilation of her body was primarily concerned with it. But if that is the case, where is it now?"* |
| **1430** | #3 Nature of Victim | Knitting, Envelope, Umbrella & Hat, Torn Clothing, Room State, Room Door | *"The victim appears to be poor, and possibly working as a prostitute to make a living. The incongruity of her attire implies that she had a wealthy admirer who gave her expensive gifts. This may be the killer, as she was clearly relaxed about him, which allowed him to administer a lethal coup de grace without raising suspicion."* |
| **1440** | #4 Mode of Death | Corpse, Steam Hose, Blood Trail (Bathroom), Blood Trail (Bedroom), Chair & Wall | *"Judging from the arrangement of blood spatter, the victim was viciously and quickly killed in the bedroom, before being stripped and then dragged into bathroom for post mortem arrangement. It appears that the steam hose was then rigged to cook her."* |
| **1450** | #5 Killer Profile | Cook's Outfit, Place Setting, Room State, Room Door | *"As for the killer, the evidence suggests that they are male of average height and build, with a taste for aesthetic and expensive luxuries, perhaps a gourmand, who had a close relationship with the victim, almost undoubtedly of an intimate nature."* |

## Exit outcomes

| Event | Condition | Monologue |
|---|---|---|
| **1310** | Exit before all evidence | *"This investigation is as much of a mystery as it was when I arrived. There must be something to be learned in here. Some lead to be followed."* |
| **1320** | Exit with partial evidence | *"I believe that I have enough leads to continue the investigation, but there are a few questions that remain unanswered. Perhaps there is more to be uncovered?"* |
| **1330** | Exit with all evidence | *"This case is a curious one – what would drive someone to do such a thing. The method is horrific, the outcome disgusting and the cost in inhumane. How can I walk away from this case? It must be solved!"* |

## Implementation notes (SK build)

- Incomplete investigation → bell boy blocks exit with dialog directing PO to the lobby
- Complete investigation → dialog confirms sufficient evidence; game fades to black (SE version had police officers enter instead)
- Scene differences vs. the SE doc: see [01-overview-and-history](01-overview-and-history.md#square-enix-doc--silicon-knights-implementation-deltas)
