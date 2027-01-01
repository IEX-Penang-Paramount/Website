import { SOURCES } from "./sources.js";

export const Type_to_Name = [
  "Time, Rhythm & Natural Order",
  "Luck, Fate & Uncertainty",
  "Sea, Space & Environmental Knowledge",
  "Fishing Practices & Work Logic",
  "Community, Knowledge Sharing & Social Order",
  "Emotional & Ethical Vocabulary",
];

export const glossaryData = [
  {
    id: "w1",
    name: "顺其自然",
    pDescription: "Let nature take its course; accept uncertainty in fishing.",
    type: 2,
    sDescription:
      "Literally \"let nature take its course\". Fishermen use it to accept what they cannot control: some days there is more, some days less. It also carries a sense of being content with enough, rather than chasing a bigger catch.",
    example:
      "\"顺其自然。有就多一点，没有就少一点。\"\n\n(Translation) Let it be. Some days there is a little more, some days a little less.",
  },
  {
    id: "w2",
    name: "涨潮",
    pDescription: "Rising tide: the hours when the sea climbs towards high water.",
    type: 1,
    sDescription:
      "The water rises for about six hours, stops, then begins to fall. Around the 1st to 3rd and the 15th to 17th of the lunar month it rises higher, and the current runs faster.",
    example:
      "\"六个小时涨潮，六个小时退潮。现在还是这样，只是潮流急不急而已。\"\n\n(Translation) Six hours rising, six hours falling. It is still like that now. The only question is how fast the current runs.",
    sources: [SOURCES.lunarDay, SOURCES.springTides],
  },
  {
    id: "w3",
    name: "退潮",
    pDescription: "Falling tide: the hours when the sea drops towards low water.",
    type: 1,
    sDescription:
      "Around the 7th and 8th of the lunar month the water hardly rises or falls. The current is slow, so fishermen rest or catch shrimp instead.",
    example:
      "\"初七初八开始涨也涨不高、退也退不低，水很慢，就休息，捕虾。\"\n\n(Translation) From the 7th and 8th the tide neither rises high nor falls low. The water is slow, so we rest, or catch shrimp.",
    sources: [SOURCES.springTides],
  },
  {
    id: "w4",
    name: "海风",
    pDescription: "Sea breeze: one of the small pleasures of being out here.",
    type: 3,
    sDescription:
      "The breeze comes up when fishermen explain why they enjoy the work. One links it to the way time slips by while fishing.",
    example:
      "\"有些人会讲海风很好，钓鱼的时候，时间过得很快。\"\n\n(Translation) Some people will tell you the sea breeze is lovely. When you are fishing, time passes quickly.",
  },
  {
    id: "w6",
    name: " 初一 (chue-it)",
    pDescription: "The first day of the lunar month.",
    type: 1,
    sDescription:
      "For fishermen, 初一 begins a run of strong tides, when the current is faster and, they say, the catch is better. It is also their clock. One fisherman reckons that on this day the water stops at about 9 a.m., then starts to rise. Each day after, the turn comes about 45 minutes later, until the 15th brings it back to about 9 a.m.",
    example:
      "初一初二初三、十五十六十七水比较急，涨潮高，退潮低”  - 梁先生 \n\n (Translation) On the 1st, 2nd, and 3rd—and again on the 15th, 16th, and 17th of the lunar month—the water current is stronger, the tide rises higher, and when it ebbs, it falls much lower. — Mr. Liang",
    sources: [SOURCES.lunarDay, SOURCES.tideTable],
  },
  {
    id: "w7",
    name: "农历 (lunar calendar)",
    pDescription:
      "A calendar based on the monthly cycles of the Moon's phases; the fishermen's primary source of tide information.",
    type: 1,
    sDescription:
      "Paramount's fishermen use the lunar calendar, rather than the solar calendar, as their main source of information about tides. The date tells them when the current is strongest, and so when to go out to sea. Roughly, from the 1st to the 6th and the 13th to the 22nd the current is strong (good for catching fish and crab), while from the 8th to the 10th and on the remaining days it is weak (better for resting or catching shrimp). Malay and Indian fishermen here follow the same calendar.",
    example:
      "“渔夫看农历的，不看阳历，农历最准。马来人印度人也看农历。“ - 梁先生 \n\n (Translation) The fishermen read the lunar calendar instead of the solar calendar, because the lunar calendar is more accurate. The Malay and Indian fishermen also use the lunar calendar. — Mr. Liang",
  },
  {
    id: "w8",
    name: "水涨 / 水落 (High Tide / Low Tide)",
    pDescription:
      "The point at which the tide reaches its peak (水涨) or its lowest point (水落).",
    type: 1,
    sDescription:
      "Fish move with the current, which one fisherman calls \"the expressway for the fish\". So fishermen go out when it runs strongest, usually around the 1st to 3rd and the 15th to 17th of the lunar month. By one fisherman's rule of thumb, the water stops at about 9 a.m. on the 1st and the 15th, then begins to rise. This turn comes about 45 minutes later each day.",
    example:
      "\"Every six hours the tide will change.\" — Mr. Tay",
    sources: [SOURCES.tideTable],
  },
  {
    id: "w9",
    name: "看运气",
    pDescription: "Literally “depends on luck.”",
    type: 2,
    sDescription:
      "Some of the fishermen use this phrase about their work: even after decades on the water, they say, the catch depends on luck more than skill. Not everyone puts it this way. Another fisherman says knowing where the fish gather takes experience.",
    example:
      "学生：但是说有更多的经验，抓多了之后会不会判断得更准？会不会更容易找到那个鱼多的地方？\n渔民：没有啊，就是运气的啦。— Mr. Tan\n\n(Translation) Student: With more experience, do you get better at judging where the fish are? Fisherman: No, it's really just luck.",
  },
  {
    id: "w10",
    name: "无忧无虑",
    pDescription: "Literally “worry-free.”",
    type: 6,
    sDescription:
      "Describes the emotional state fishermen experience at sea, especially in youth. It captures a contrast between the sea as a space of freedom and the land as a space of pressure and obligation.",
    example:
      "\"很喜欢海。无忧无虑的。你一进去真的无忧无虑。\"\n\n(Translation) I really love the sea. It is carefree. Once you are out there, you truly are.",
  },
  {
    id: "w11",
    name: "兴趣",
    pDescription: "Literally “interest” or “hobby.”",
    type: 6,
    sDescription:
      "Describes the reason fishermen give for continuing their work despite low returns. Over time, the meaning of the word shifts for many fishermen — from an expression of genuine joy to something closer to necessity.",
    example:
      "\"我十三四岁就在这里，那时候是兴趣啦… 现在没有办法啦，为了生活。\"\n\n(Translation) I was here at thirteen or fourteen, and back then it was for fun… Now there is no choice. It is for a living.",
  },
  {
    id: "w12",
    name: "环境所逼",
    pDescription: "Literally \"forced by circumstances\".",
    type: 6,
    sDescription:
      "Describes livelihood choices shaped by external pressures rather than free preference. It carries a cultural insight into the fishermen's lack of agency amid modern change — continuing to fish not purely by choice but because circumstances leave few other paths.",
    example:
      "\"有时候是环境所逼… 我们不吃孩子还要吃。\"\n\n(Translation) Sometimes circumstances force you… Even if we don't eat, the children must.",
  },
  {
    id: "w13",
    name: "Potong",
    pDescription: "Malay for \"cut\". Here, to cut across another fisherman's area.",
    type: 6,
    sDescription:
      "Refers to encroaching on another fisherman's fishing area — casting a net where someone else already works. Fishing grounds are informally divided and respected among fishermen, and 'potong' names the violation of that boundary.",
    example:
      "\"[Fisherman] We share. Whatever he catches, he will tell us. Whatever we catch, we will tell him. But we won't cross each other's area. When you cast your net, you know where you are putting it. This area is like: this is my area, this is your area. You must respect. You don't 'potong' (cut across).\"",
  },
  {
    id: "w14",
    name: "内港",
    pDescription:
      "An inner harbour or sheltered port area closer to land, typically protected from open-sea waves.",
    type: 3,
    sDescription:
      "A natural refuge: when the outside seas are rough, fish move inward to “hide,” and fishing patterns shift accordingly. This reflects how fishermen define geography by fish behaviour under weather conditions rather than by map coordinates.",
    example:
      "\"我们这里属于内港，两边遮住。外面风浪大，鱼就会跑进来避难。这里属于避难所。\" — Mr. Liang\n\n(Translation) This is an inner harbour, sheltered on both sides. When the wind and waves are big outside, the fish run in to take shelter. This place is a refuge.",
  },
  {
    id: "w15",
    name: "Sea",
    pDescription: "A large body of saltwater connected to the ocean, partially enclosed by land.",
    type: 3,
    sDescription:
      "For fishermen, the sea is not just “water” — it is simultaneously a workplace, a timing system (through tides), a source of danger, and an emotional home. It is treated like a living partner: it gives freedom and livelihood, but demands respect and adaptation.",
    example:
      "\"喜欢的，很喜欢海。无忧无虑的… 现在没有办法啦，为了生活。\" — Mr. Liang\n\n(Translation) I do, I really love the sea. It is carefree… Now there is no choice. It is for a living.",
  },
  {
    id: "w16",
    name: "Pollution",
    pDescription: "The presence or introduction of harmful substances into the environment, especially water, air, or soil.",
    type: 3,
    sDescription:
      "A visible, physical signal — black or grey water, mud — tied to sand-dredging and land reclamation, and also linked by fishermen to fish disappearing from the area. Environmental change is narrated through what the body sees and what the nets bring back, rather than through abstract measurements.",
    example:
      "\"Once they drag the sand out, then the mud and the muddy water will go by the side… The sea will be polluted already. Muddy water everywhere.\"",
  },
  {
    id: "w17",
    name: "Environment",
    pDescription:
      "The surrounding natural conditions in which living organisms exist, including air, water, land, and ecosystems.",
    type: 3,
    sDescription:
      "A long-cycle system that can be damaged quickly but needs 10–20 years to recover; changes show up as seabed shifts and unstable catches. Fishermen think in deep time, often describing ecological damage using illness metaphors — as serious and hard to reverse.",
    example:
      "\"最少十年、二十年以上。生态破坏像癌症，不是轻症，是重症。\" — Mr. Liang\n\n(Translation) At least ten or twenty years. Damage to the ecosystem is like cancer: not a mild illness, a serious one.",
  },
  {
    id: "w18",
    name: "Current / 水流",
    pDescription:
      "A continuous, directed movement of water caused by tides, wind, or differences in density.",
    type: 3,
    sDescription:
      "The sea's “traffic system” — it moves fish, shapes where nets work, and decides whether crabs emerge; reclamation and bridge construction “block” and re-route it. Fishermen read the sea like infrastructure: currents are the expressways, and development changes the routes.",
    example:
      "\"以前没有东西阻碍，自然流动比较快。现在慢了许多。\" — Mr. Liang\n\n(Translation) Nothing blocked it before, so the water flowed faster on its own. Now it is much slower.",
  },
  {
    id: "w19",
    name: "Development",
    pDescription:
      "The process of economic, social, or physical growth, often involving construction, infrastructure expansion, or urbanization.",
    type: 3,
    sDescription:
      "Framed by fishermen as inevitable progress, but one that comes with direct trade-offs: dredging mud, blocked currents, fewer fish, and a changed seabed. Fishermen often hold a double stance — acceptance of national progress alongside grief for ecological loss (“no choice”).",
    example:
      "\"应该的，但它是都有影响。因为全世界现在都在进步啊。\" — Mr. Liang\n\n(Translation) It should happen, but it does have an impact. The whole world is moving forward now.",
  },
  {
    id: "w20",
    name: "Sustainability / Protect the environment",
    pDescription:
      "Sustainability: meeting present needs without compromising the ability of future generations to meet theirs. Protecting the environment: actions taken to prevent damage to natural ecosystems and reduce environmental harm.",
    type: 3,
    sDescription:
      "For fishermen, this is not a slogan but something closer to “stop disturbing the sea and give it time.” Their practical solution is to finish construction quickly, then leave the area undisturbed. Their logic of sustainability is restraint plus recovery time, grounded in lived experience rather than policy language.",
    example:
      "\"叫他们这个地方快点做完，尽快做好。让生态有比较多的时间可以恢复。\" — Mr. Liang\n\n(Translation) Ask them to finish this place quickly. Give the ecosystem more time to recover.",
  },
  {
    id: "w21",
    name: "Gurney Bay",
    pDescription: "The seafront off Gurney Drive, on the north shore of Penang Island.",
    type: 3,
    sDescription:
      "Fishermen remember an open beach where students swam and fishmongers waited for the boats. The beach was later lost, and mud built up along the shore. Today the name belongs to a park on reclaimed land, whose first phase opened in February 2024.",
    example:
      "\"Fishmongers would wait at Gurney Bay for the fishermen to return.\" — Mr. Ravi",
    sources: [SOURCES.gurneyBay, SOURCES.gurneyBayOpening, SOURCES.gurneyDrive],
  },
  {
    id: "w22",
    name: "放网",
    pDescription: "Literally “put down the net.”",
    type: 4,
    sDescription:
      "Nets are set by the tide, not the clock. Crab nets stay on the seabed for two to three days. Fish nets drift with the current and come up much sooner.",
    example:
      "抓鱼和抓螃蟹不一样的啦。螃蟹要放网下去，等三两天再拉上来。鱼比较快，把网放下去，等他（水）流流流，又钻进网的就可以了。螃蟹等三天，三天就有。有就有，没有就没有。\n\n(Translation) Catching fish and catching crabs are different. For crabs, you drop the net down and wait two or three days before pulling it up. Fish are faster — you drop the net, wait for the current to flow, flow, flow, and whatever swims into the net is caught. For crabs you wait three days; in three days you'll have some. If there's some, there's some; if not, there's not.",
  },
  {
    id: "w24",
    name: "Crab Nets",
    pDescription: "Nets used to trap crabs.",
    type: 4,
    sDescription:
      "An anchor holds these nets on the seabed, where they are left for two to three days. They wear out fast, and one fisherman changes his after five or six uses.",
    example:
      "\"Crab is not a drifting net, you know… One anchor down. Then tag along with the net. And then the other end, we put another anchor. So the net will not move.\"",
  },
  {
    id: "w25",
    name: "Fish Nets",
    pDescription: "Nets used for catching fish.",
    type: 4,
    sDescription:
      "These nets drift with the current and last about a year. Fishermen buy the netting, then cut and join it by hand. The mesh depends on the fish: 4 inches for threadfin, 4.5 inches for white pomfret.",
    example:
      "\"We buy the nets from shops, but we cut them ourselves and join the red lines by hand.\" — Mr. Ravi",
  },
  {
    id: "w26",
    name: "Fishmongers",
    pDescription: "People who buy the catch and sell it on.",
    type: 4,
    sDescription:
      "In the 1980s, fishmongers waited by the shore for the boats to return. Today fishermen phone the buyer instead. They say the buyer sets the price.",
    example:
      "\"What price it give us we have to take lah. No bargain.\" — Mr. Tay",
  },
  {
    id: "w27",
    name: "Union 工会 (gonghui)",
    pDescription: "The fishermen's association that represents its members.",
    type: 5,
    sDescription:
      "Paramount's fishermen describe two associations on the island, one for the north-east and one for the south-west. Only licensed fishermen can join. The association follows up on their problems, sponsors nets, and was consulted about reclamation. Boat and gear licences come from the Department of Fisheries.",
    example:
      "\"In the past, fishermen worked individually. Now, we have to join associations, and they sponsor the fishing nets.\" — Mr. Ravi",
    sources: [SOURCES.fishingLicences],
  },
  {
    id: "w28",
    name: "Bungalow Houses",
    pDescription: "Large seafront houses once owned by wealthy families.",
    type: 5,
    sDescription:
      "Fishermen did not own these houses, but some grew up beside them. Mr. Ravi's family were caretakers of one. Some houses survive and some were rebuilt behind their old façades. Others were demolished.",
    example:
      "\"Some of them are heritage buildings, so they cannot be fully demolished — only rebuilt with the same structure.\" — Mr. Ravi",
    sources: [SOURCES.mayfair],
  },
  {
    id: "w29",
    name: "Disco Houses",
    pDescription: "Former residential buildings later repurposed into nightclubs.",
    type: 5,
    sDescription:
      "As families moved out, some of the old seafront houses became nightclubs. Later, land was sold and turned into offices or condominiums.",
    example:
      "\"After I moved away, some places became disco houses. Even the area around the college used to be a disco.\" — Mr. Ravi",
  },
  {
    id: "w30",
    name: "Walking to Thaipusam",
    pDescription:
      "Going on foot from the shore to a Hindu festival that draws large crowds in Penang.",
    type: 5,
    sDescription:
      "Thaipusam honours Lord Murugan. In Penang, chariot processions travel from the city to the temples at Jalan Kebun Bunga. Mr. Ravi remembers when people simply walked there from this beach.",
    example:
      "\"People even walked to Thaipusam from here. The sea and land were part of everyday life.\" — Mr. Ravi",
    sources: [SOURCES.thaipusam],
  },
  {
    id: "w31",
    name: "Open Beach",
    pDescription: "The coastline before intensive development — sandy, muddy, and freely accessible.",
    type: 5,
    sDescription:
      "This was a shared space. Fishermen worked here, families lived nearby, and students swam and played among the ketapang (Indian almond) trees. As the seafront was built up, much of that openness disappeared.",
    example:
      "\"In the 1980s, this area was still very natural. The beach was sandy and muddy, and there were many trees, especially Ketapang trees. We could even eat the fruit. Students used to come here to swim, play football and volleyball, and play hide-and-seek among the trees.\" — Mr. Ravi",
  },
  {
    id: "w32",
    name: "Tsunami, 2004",
    pDescription: "A critical temporal marker in fishermen's memory that reshaped the coastline.",
    type: 5,
    sDescription:
      "On 26 December 2004 the water suddenly drew back, then the wave came in and washed motorbikes away. Afterwards there was sand on the beach and mud on the seabed. Catches rose for a short time, because the waves had broken open fish farms, then fell.",
    example:
      "\"Then the water level dropped suddenly, and after that, the tsunami came. Motorbikes were washed away. It was very shocking.\" — Mr. Ravi",
    sources: [SOURCES.tsunamiMalaysia],
  },
  {
    id: "w33",
    name: "花蟹 (flower crab)",
    pDescription: "Flower crab, or blue swimmer crab: a mainstay of the catch at Paramount.",
    type: 3,
    sDescription:
      "Fishermen say crabs from deeper water are firmer and heavier, at about four to a kilogram. Restaurants usually order them a day ahead.",
    sources: [SOURCES.flowerCrab],
  },
];

/* The kinds of knowing the glossary is grouped by; `type` matches an entry's. */
const categories = [
  { type: 1, label: "Time & natural order", zh: "时间与自然秩序", color: "#395a55" },
  { type: 2, label: "Luck, fate & uncertainty", zh: "运气与未知", color: "#a94f30" },
  { type: 3, label: "Knowledge of nature & the sea", zh: "对自然与海的认识", color: "#5c6540" },
  { type: 4, label: "Fishing practices & work logic", zh: "捕鱼与劳作", color: "#3d6480" },
  { type: 5, label: "Community, knowledge sharing & social order", zh: "社区与人情", color: "#6a5f7e" },
  { type: 6, label: "Emotional & ethical vocabulary", zh: "情感与道义", color: "#8c4a63" },
];

export default { categories, entries: glossaryData };
