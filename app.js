// ======= PASTE YOUR VOCABULARY DATA HERE =======
// Each entry needs word, meaning and a positive numeric level. id, partOfSpeech,
// example, synonyms and antonyms are optional. Add entries with level: 4, etc.
// const vocabularyDb = [
//   {id:1,level:1,word:"Brisk",partOfSpeech:"adjective",meaning:"Quick and energetic",example:"We took a brisk walk before breakfast.",synonyms:["swift","lively"],antonyms:["slow","sluggish"]},
//   {id:2,level:1,word:"Scarce",partOfSpeech:"adjective",meaning:"Available in smaller amounts than needed",example:"Fresh water was scarce on the island.",synonyms:["rare","limited"],antonyms:["abundant","plentiful"]},
//   {id:3,level:1,word:"Mend",partOfSpeech:"verb",meaning:"To fix something damaged",example:"She learned to mend a torn pocket.",synonyms:["repair","restore"],antonyms:["break","damage"]},
//   {id:4,level:1,word:"Timid",partOfSpeech:"adjective",meaning:"Easily frightened or lacking confidence",example:"The timid kitten hid under the chair.",synonyms:["shy","fearful"],antonyms:["bold","confident"]},
//   {id:5,level:2,word:"Resilient",partOfSpeech:"adjective",meaning:"Able to recover after difficult conditions",example:"The resilient seedlings survived a late frost.",synonyms:["adaptable","hardy"],antonyms:["fragile","vulnerable"]},
//   {id:6,level:2,word:"Candid",partOfSpeech:"adjective",meaning:"Honest and direct in expression",example:"Her candid reply helped resolve the dispute.",synonyms:["frank","forthright"],antonyms:["evasive","guarded"]},
//   {id:7,level:2,word:"Mitigate",partOfSpeech:"verb",meaning:"To make something less severe or harmful",example:"Shade trees mitigate the effects of summer heat.",synonyms:["alleviate","lessen"],antonyms:["aggravate","intensify"]},
//   {id:8,level:2,word:"Lucid",partOfSpeech:"adjective",meaning:"Clear and easy to understand",example:"The guide gave a lucid account of the experiment.",synonyms:["coherent","intelligible"],antonyms:["obscure","confusing"]},
//   {id:9,level:3,word:"Ephemeral",partOfSpeech:"adjective",meaning:"Lasting for a very short time",example:"The snow left an ephemeral pattern on the warm pavement.",synonyms:["fleeting","transient"],antonyms:["enduring","permanent"]},
//   {id:10,level:3,word:"Equivocal",partOfSpeech:"adjective",meaning:"Open to more than one interpretation",example:"His equivocal answer left the committee uncertain.",synonyms:["ambiguous","indefinite"],antonyms:["explicit","unequivocal"]},
//   {id:11,level:3,word:"Obdurate",partOfSpeech:"adjective",meaning:"Stubbornly refusing to change an opinion or decision",example:"The obdurate official refused to reconsider the policy.",synonyms:["inflexible","unyielding"],antonyms:["yielding","compliant"]},
//   {id:12,level:3,word:"Assiduous",partOfSpeech:"adjective",meaning:"Showing careful and persistent effort",example:"Assiduous research uncovered the missing records.",synonyms:["diligent","industrious"],antonyms:["negligent","idle"]}
// ];

const vocabularyDb = [
  {
    id: 1,
    level: 2,
    word: "Abandon",
    partOfSpeech: "noun",
    meaning: "Careless disregard for consequences",
    example: "The abandoned site is a safe heaven for miscreants to carry their unlawful activities",
    synonyms: ["wanton"],
    antonyms: ["uphold"]
  },
  {
    id: 2,
    level: 2,
    word: "Abate",
    partOfSpeech: "verb",
    meaning: "To reduce in amount, degree, intensity, etc.; lessen; diminish",
    example: "The increasing temperature is sure to abate with the oncoming rain in the next few days.",
    synonyms: ["Decrease"],
    antonyms: ["Increase"]
  },
  {
    id: 3,
    level: 3,
    word: "Aberrant",
    partOfSpeech: "adjective",
    meaning: "Departing from the right, normal, or usual course.",
    example: "The dog's sudden aberrant eating patterns alerted its owner to a possible health problem.",
    synonyms: ["unusual"],
    antonyms: ["Ordinary"]
  },
  {
    id: 4,
    level: 4,
    word: "Abjure",
    partOfSpeech: "verb",
    meaning: "To renounce, repudiate, or retract, esp. with formal solemnity",
    example: "The woman also confessed her share in the crime and both abjured the read.",
    synonyms: ["Renounce", "recant"],
    antonyms: []
  },
  {
    id: 5,
    level: 2,
    word: "Abominable",
    partOfSpeech: "adjective",
    meaning: "Unacceptable and rude behaviour",
    example: "We were shocked at his abominable act of eve teasing the teacher.",
    synonyms: ["disgusting", "shameless"],
    antonyms: ["civilized"]
  },
  {
    id: 6,
    level: 2,
    word: "Aborigine",
    partOfSpeech: "noun",
    meaning: "One of the original or earliest known inhabitants of a country or region",
    example: "A large population of Australia were aborigines.",
    synonyms: ["Primitive inhabitant"],
    antonyms: ["Foreigner"]
  },
  {
    id: 7,
    level: 2,
    word: "Abortive",
    partOfSpeech: "adjective",
    meaning: "Failing to achieve a goal",
    example: "The rocket mission was abortive because of faulty design",
    synonyms: ["fiasco"],
    antonyms: ["effective", "potent"]
  },
  {
    id: 8,
    level: 2,
    word: "Abridge",
    partOfSpeech: "verb",
    meaning: "To cut short",
    example: "The abridged passage could not be understood.",
    synonyms: ["downsize"],
    antonyms: ["expand", "enlarge"]
  },
  {
    id: 9,
    level: 3,
    word: "Abscond",
    partOfSpeech: "verb",
    meaning: "To depart in a sudden and secret manner, esp. to avoid capture and legal prosecution.",
    example: "The cashier absconded with the money.",
    synonyms: ["Run off"],
    antonyms: []
  },
  {
    id: 10,
    level: 4,
    word: "Abstemious",
    partOfSpeech: "adjective",
    meaning: "Sparing or moderate in eating and drinking; temperate in diet.",
    example: "Persons with abstemious habits can adjust themselves in any social set up.",
    synonyms: ["Temperate", "Moderate"],
    antonyms: ["Unrestrained"]
  },
  {
    id: 11,
    level: 2,
    word: "Abstinence",
    partOfSpeech: "noun",
    meaning: "Restrained eating or drinking, self denial; forbearance from any indulgence of appetite",
    example: "The doctors have called for a total abstinence from alcohol.",
    synonyms: ["Restrained eating or drinking", "Self-restraint", "Moderation"],
    antonyms: ["Indulgence"]
  },
  {
    id: 12,
    level: 2,
    word: "Abysmal",
    partOfSpeech: "adjective",
    meaning: "Of or like an abyss; immeasurably deep or great, extremely or hopelessly bad or severe",
    example: "When one studies more, one sees one's abysmal ignorance.",
    synonyms: ["Appalling", "Bottomless", "Unfathomable"],
    antonyms: ["Superb"]
  },
  {
    id: 13,
    level: 3,
    word: "Accede",
    partOfSpeech: "verb",
    meaning: "Comply, Grant, Allow, to give consent, approval, or adherence; agree",
    example: "The senior command did not accede to these requests.",
    synonyms: ["Consent"],
    antonyms: ["Reject"]
  },
  {
    id: 14,
    level: 3,
    word: "Affable",
    partOfSpeech: "adjective",
    meaning: "Warmly friendly and approachable",
    example: "Accustomed to cold, aloof supervisors Nicholas was amazed at how affable his new employer was.",
    synonyms: ["Friendly"],
    antonyms: ["Rude"]
  },
  {
    id: 15,
    level: 2,
    word: "Affluent",
    partOfSpeech: "adjective",
    meaning: "Having an abundance of wealth, property, or other material goods; prosperous; rich",
    example: "Design is vital to the competitiveness of businesses and the affluence of society.",
    synonyms: ["Prosperous"],
    antonyms: ["Poor"]
  },
  {
    id: 16,
    level: 4,
    word: "Agglomeration",
    partOfSpeech: "noun",
    meaning: "A jumbled cluster or mass of varied parts; collection, heap",
    example: "It took weeks to assort the agglomeration of miscellaneous items she had collected on her trip.",
    synonyms: ["Aggregation"],
    antonyms: ["Dispersal"]
  },
  {
    id: 17,
    level: 2,
    word: "Aghast",
    partOfSpeech: "adjective",
    meaning: "Horrified, Dumbfounded",
    example: "Teacher was aghast at the crude behaviour of the senior students at the annual party.",
    synonyms: ["Amazed"],
    antonyms: ["Unsurprised"]
  },
  {
    id: 18,
    level: 1,
    word: "Agility",
    partOfSpeech: "noun",
    meaning: "Suppleness, Quickness, Dexterity, the power of moving quickly and easily",
    example: "",
    synonyms: ["Nimbleness"],
    antonyms: ["Slow"]
  },
  {
    id: 19,
    level: 3,
    word: "Alacrity",
    partOfSpeech: "noun",
    meaning: "Cheerful readiness, promptness, or willingness",
    example: "We accepted the invitation with alacrity.",
    synonyms: ["Eagerness"],
    antonyms: ["Sluggishness"]
  },
  {
    id: 20,
    level: 3,
    word: "Alluvial",
    partOfSpeech: "adjective",
    meaning: "Physically concerning land or its inhabitants",
    example: "",
    synonyms: ["Mortal"],
    antonyms: ["Immaterial"]
  },
  {
    id: 21,
    level: 2,
    word: "Aloof",
    partOfSpeech: "adjective",
    meaning: "At a distance, esp. in feeling or interest",
    example: "Shy by nature, she remained aloof while all the rest conversed.",
    synonyms: ["Remote"],
    antonyms: []
  },
  {
    id: 22,
    level: 2,
    word: "Altruistic",
    partOfSpeech: "adjective",
    meaning: "Showing a wish to help or bring advantages to other people",
    example: "Her motives for donating the money are seemingly altruistic.",
    synonyms: ["benevolent"],
    antonyms: ["selfish"]
  },
  {
    id: 23,
    level: 3,
    word: "Amalgamate",
    partOfSpeech: "verb",
    meaning: "To mix or merge so as to make a combination; blend; unite; combine.",
    example: "The data is also now amalgamated with the Library's online catalog.",
    synonyms: ["Mix"],
    antonyms: ["Separate"]
  },
  {
    id: 24,
    level: 2,
    word: "Ambivalence",
    partOfSpeech: "noun",
    meaning: "Uncertainty or fluctuation, esp. when caused by inability to make a choice or by a simultaneous desire to say or do two opposite or conflicting things.",
    example: "A constant theme of these reports is a marked ambivalence about the nature of the inmates.",
    synonyms: ["Confusion"],
    antonyms: ["Decisiveness"]
  },
  {
    id: 25,
    level: 2,
    word: "Amble",
    partOfSpeech: "verb",
    meaning: "To go at a slow, easy pace; stroll; to walk slowly in a relaxed way",
    example: "He ambled around the town.",
    synonyms: ["Meander", "Saunter"],
    antonyms: ["Hasten"]
  },
  {
    id: 26,
    level: 3,
    word: "Ameliorate",
    partOfSpeech: "verb",
    meaning: "To make or become better, more bearable, or more satisfactory; improve; meliorate",
    example: "A smile often goes a long way to ameliorate the situation.",
    synonyms: ["Improve"],
    antonyms: ["Worsen", "Make worse"]
  },
  {
    id: 27,
    level: 2,
    word: "Amiable",
    partOfSpeech: "adjective",
    meaning: "Agreeable; lovable; warmly friendly.",
    example: "His amiable manners win him respect everywhere.",
    synonyms: ["Good-natured"],
    antonyms: ["Ill natured", "Unfriendly"]
  },
  {
    id: 28,
    level: 2,
    word: "Amoral",
    partOfSpeech: "adjective",
    meaning: "Having no moral standards, restraints, or principles",
    example: "Jerry is almost totally amoral. He cares only about making money and having fun and couldn't care less about right or wrong.",
    synonyms: ["Immoral"],
    antonyms: ["Moral", "Ethical"]
  },
  {
    id: 29,
    level: 5,
    word: "Apothegm",
    partOfSpeech: "noun",
    meaning: "Pithy, compact saying",
    example: "Proverbs is apothegm that has become familiar sayings.",
    synonyms: ["Moral"],
    antonyms: []
  },
  {
    id: 30,
    level: 2,
    word: "Appease",
    partOfSpeech: "verb",
    meaning: "Pacify or soothe; relieve.",
    example: "Tom and Jody tried to appease the crying baby by offering him one toy after another.",
    synonyms: ["To Pacify"],
    antonyms: ["Agitate"]
  },
  {
    id: 31,
    level: 1,
    word: "Applaud",
    partOfSpeech: "verb",
    meaning: "To appreciate; clap for",
    example: "His pathbreaking work was applauded by his colleagues.",
    synonyms: ["acclaim", "adulation"],
    antonyms: ["denounce"]
  },
  {
    id: 32,
    level: 4,
    word: "Apposite",
    partOfSpeech: "adjective",
    meaning: "Suitable; well-adapted; pertinent; relevant",
    example: "The term 'lifeless pallor' seems very apposite.",
    synonyms: ["Appropriate"],
    antonyms: ["Inappropriate"]
  },
  {
    id: 33,
    level: 4,
    word: "Approbation",
    partOfSpeech: "noun",
    meaning: "Approval",
    example: "Wanting her parents' regard she looked for some sign of their approbation.",
    synonyms: ["Approval"],
    antonyms: ["Disapproval"]
  },
  {
    id: 34,
    level: 4,
    word: "Aquiline",
    partOfSpeech: "adjective",
    meaning: "Shaped like an eagle's beak; hooked",
    example: "The profile of the head is slightly aquiline, with a grey/brown muzzle.",
    synonyms: ["Curved", "Hooked"],
    antonyms: ["Straight"]
  },
  {
    id: 35,
    level: 2,
    word: "Arable",
    partOfSpeech: "adjective",
    meaning: "Fit for growing crops.",
    example: "The first settlers wrote home glowing reports of the New World, praising its vast acres of arable land ready for the plow.",
    synonyms: ["Suitable for ploughing"],
    antonyms: []
  },
  {
    id: 36,
    level: 2,
    word: "Arduous",
    partOfSpeech: "adjective",
    meaning: "Hard, Strenuous, Difficult; involving a lot of effort and energy.",
    example: "Her arduous efforts had sapped her energy.",
    synonyms: ["Difficult"],
    antonyms: ["Facile"]
  },
  {
    id: 37,
    level: 4,
    word: "Arraign",
    partOfSpeech: "verb",
    meaning: "Charge in court; indict",
    example: "After his indictment by the Grand Jury, the accused man was arraigned in the County Criminal Court.",
    synonyms: ["Indict"],
    antonyms: ["Pardon"]
  },
  {
    id: 38,
    level: 4,
    word: "Arrant",
    partOfSpeech: "adjective",
    meaning: "Downright; thorough; notorious",
    example: "",
    synonyms: ["Unmitigated"],
    antonyms: ["Mitigated"]
  },
  {
    id: 39,
    level: 1,
    word: "Artifact",
    partOfSpeech: "noun",
    meaning: "Object made by human beings, either handmade or mass-produced.",
    example: "Archaeologists debated the significance of the artifacts discovered in the ruins of Asia Minor.",
    synonyms: ["Man-made"],
    antonyms: ["Natural object"]
  },
  {
    id: 40,
    level: 3,
    word: "Ascetic",
    partOfSpeech: "adjective",
    meaning: "Practicing self-denial; austere; not involving in pleasures.",
    example: "The wealthy self indulgent young man felt oddly drawn to the strict, ascetic life led by members of some monastic orders.",
    synonyms: ["Austere"],
    antonyms: ["Extravagant"]
  },
  {
    id: 41,
    level: 4,
    word: "Askance",
    partOfSpeech: "adverb",
    meaning: "With suspicion, mistrust, or disapproval",
    example: "Jane looked askance at John to see if he were watching her.",
    synonyms: ["Skeptically", "Suspiciously"],
    antonyms: []
  },
  {
    id: 42,
    level: 4,
    word: "Asperity",
    partOfSpeech: "noun",
    meaning: "Harshness or sharpness of tone, temper, or manner; severity; acrimony",
    example: "The cause of her anger did not warrant such asperity.",
    synonyms: ["Harshness"],
    antonyms: ["Kindness", "Good temper"]
  },
  {
    id: 43,
    level: 2,
    word: "Assent",
    partOfSpeech: "verb",
    meaning: "To agree or concur; subscribe to",
    example: "",
    synonyms: ["Consent", "Agreement"],
    antonyms: ["Disagree"]
  },
  {
    id: 44,
    level: 1,
    word: "Babble",
    partOfSpeech: "verb",
    meaning: "To utter sounds or words imperfectly, indistinctly, or without meaning",
    example: "She babbles, gurgles, giggles, sucks on her bottle and cries when waking up.",
    synonyms: ["Burble"],
    antonyms: ["Quiet"]
  },
  {
    id: 45,
    level: 2,
    word: "Badger",
    partOfSpeech: "verb",
    meaning: "Ask again and again, hassle, to harass or urge persistently; pester; nag",
    example: "I had to badger him into coming with us.",
    synonyms: ["To pester persistently"],
    antonyms: ["Gratify", "make happy"]
  },
  {
    id: 46,
    level: 1,
    word: "Baffling",
    partOfSpeech: "adjective",
    meaning: "Unsolved, Inexplicable",
    example: "Exactly how birds acquired the ability to fly has baffled scientists for years.",
    synonyms: ["Mysterious"],
    antonyms: ["Simple"]
  },
  {
    id: 47,
    level: 2,
    word: "Balmy",
    partOfSpeech: "adjective",
    meaning: "Pleasant, Mild, Gentle, Soft, pleasantly warm and mild in climate",
    example: "Spain's balmy climate allows for a long golf season.",
    synonyms: ["Temperate"],
    antonyms: ["Wintry", "Hard"]
  },
  {
    id: 48,
    level: 2,
    word: "Bamboozle",
    partOfSpeech: "verb",
    meaning: "To deceive or get the better of (someone) by trickery, flattery, or the like; humbug",
    example: "They bamboozled us into joining the club.",
    synonyms: ["Swindle", "Dupe"],
    antonyms: ["Be honest"]
  },
  {
    id: 49,
    level: 3,
    word: "Banal",
    partOfSpeech: "adjective",
    meaning: "Ordinary, Dull, Trivial, Facile, Commonplace, boringly ordinary and lacking in originality",
    example: "The banal realities of the film industry really do determine what we see on screen.",
    synonyms: ["Mundane", "Commonplace"],
    antonyms: ["Original"]
  },
  {
    id: 50,
    level: 2,
    word: "Bane",
    partOfSpeech: "noun",
    meaning: "Nuisance, Blight, Cause of ruin",
    example: "Sudha's little brother was the bane of her existence, scribbling on walls with her lipstick and pouring her shampoo down the drain.",
    synonyms: ["Curse"],
    antonyms: ["Blessing"]
  },
  {
    id: 51,
    level: 1,
    word: "Barbarian",
    partOfSpeech: "noun",
    meaning: "Somebody with no interest in culture, an extremely aggressive or violent person",
    example: "I think Iraqis like being killed by Iraqis better than by foreign barbarians.",
    synonyms: ["Uncivilized"],
    antonyms: ["Civilised"]
  },
  {
    id: 52,
    level: 1,
    word: "Barbaric",
    partOfSpeech: "adjective",
    meaning: "Pertains to crudeness and incivility",
    example: "Whipping and torturing people is barbaric.",
    synonyms: ["Beastly", "savage"],
    antonyms: ["Calm"]
  },
  {
    id: 53,
    level: 1,
    word: "Barge",
    partOfSpeech: "verb",
    meaning: "To bump into, collide with",
    example: "He started to run away and barged into a passer-by.",
    synonyms: ["Intrude"],
    antonyms: []
  },
  {
    id: 54,
    level: 3,
    word: "Baroque",
    partOfSpeech: "noun",
    meaning: "The baroque style of architecture and art, or its period in European history",
    example: "To stay at the Hotel Ritz is to step inside a baroque palace, an experience you won't forget.",
    synonyms: ["Flamboyant"],
    antonyms: ["Simple", "Plain"]
  },
  {
    id: 55,
    level: 4,
    word: "Beatific",
    partOfSpeech: "adjective",
    meaning: "Showing or producing joy, Innocent, Pure, Adorable, Virtuous",
    example: "When Johnny first saw the new puppy, a beatific smile spread across his face.",
    synonyms: ["Saintly"],
    antonyms: ["Dreadful"]
  },
  {
    id: 56,
    level: 3,
    word: "Beaver away",
    partOfSpeech: "verb",
    meaning: "To work hard for a long time",
    example: "She has been beavering away at that essay for hours.",
    synonyms: ["persevere"],
    antonyms: ["indolent"]
  },
  {
    id: 57,
    level: 3,
    word: "Beguile",
    partOfSpeech: "verb",
    meaning: "To win and hold somebody's attention, interest, or devotion; to mislead or deceive somebody",
    example: "Utopianism is something which beguiles a great many people.",
    synonyms: ["Bluff"],
    antonyms: ["Persuade"]
  },
  {
    id: 58,
    level: 3,
    word: "Beleaguer",
    partOfSpeech: "verb",
    meaning: "To surround or beset, as with troubles",
    example: "",
    synonyms: ["Harass", "Pester"],
    antonyms: []
  },
  {
    id: 59,
    level: 3,
    word: "Bewail",
    partOfSpeech: "verb",
    meaning: "To express great sadness about something, lament, bemoan, regret, grieve, deplore",
    example: "His sins were not grievous, and he did not bewail them.",
    synonyms: ["Bemoan", "Mourn"],
    antonyms: ["Joyous", "Exalt"]
  },
  {
    id: 60,
    level: 2,
    word: "Bewilder",
    partOfSpeech: "verb",
    meaning: "To confuse or puzzle somebody completely",
    example: "These shifting attitudes bewilder me.",
    synonyms: ["Confound"],
    antonyms: ["Explain"]
  },
  {
    id: 61,
    level: 3,
    word: "Bifurcate",
    partOfSpeech: "verb",
    meaning: "To be split or branched off into two parts, or split something into two parts",
    example: "There one finds a similar behavior in the local and the global bifurcation.",
    synonyms: ["Split"],
    antonyms: ["Converge"]
  },
  {
    id: 62,
    level: 1,
    word: "Bizarre",
    partOfSpeech: "adjective",
    meaning: "Amusingly or grotesquely strange or unusual, unusual",
    example: "He found himself in a bizarre situation.",
    synonyms: ["Odd", "Strange"],
    antonyms: ["Normal", "Usual"]
  },
  {
    id: 63,
    level: 3,
    word: "Blanch",
    partOfSpeech: "verb",
    meaning: "To become pale suddenly, decolour",
    example: "He blanched at the mention of her name.",
    synonyms: ["Bleach"],
    antonyms: ["Darken"]
  },
  {
    id: 64,
    level: 1,
    word: "Bleak",
    partOfSpeech: "adjective",
    meaning: "Dreary, Depressing, Uninviting, without hope or expectation of success or improvement",
    example: "The company's future looks bleak.",
    synonyms: ["Drab"],
    antonyms: ["Bright", "Cheerful"]
  },
  {
    id: 65,
    level: 1,
    word: "Blemish",
    partOfSpeech: "noun",
    meaning: "Marks or scars on skin",
    example: "She is worried at her skin blemishes as she is appearing for a fashion show.",
    synonyms: ["disfigure", "flaw"],
    antonyms: ["beautiful"]
  },
  {
    id: 66,
    level: 3,
    word: "Blithe",
    partOfSpeech: "adjective",
    meaning: "Carefree, Casual, Unthinking, Happy-go-lucky, Amiable",
    example: "Everyone loved her for her blithe spirit.",
    synonyms: ["Cheerful"],
    antonyms: ["Cheerless"]
  },
  {
    id: 67,
    level: 2,
    word: "Bohemian",
    partOfSpeech: "noun",
    meaning: "To be a non-conformist.",
    example: "The actor impressed the audience with his bohemian looks and behavior.",
    synonyms: ["unconventional"],
    antonyms: ["usual"]
  },
  {
    id: 68,
    level: 2,
    word: "Boisterous",
    partOfSpeech: "adjective",
    meaning: "Full of noisy enthusiasm and energy, and often roughness or wildness",
    example: "She is good with children of all ages but might be a little too boisterous for toddlers.",
    synonyms: ["Raucous"],
    antonyms: ["Calm", "Serene"]
  },
  {
    id: 69,
    level: 3,
    word: "Boorish",
    partOfSpeech: "adjective",
    meaning: "Lack of good manners, whether arising from ignorance or brashness, unmannered; crude; insensitive",
    example: "He was a boorish man but had a good taste for music and brought Handel to England.",
    synonyms: ["Impolite"],
    antonyms: ["Well-mannered", "Refined", "Genteel"]
  },
  {
    id: 70,
    level: 3,
    word: "Bouillon",
    partOfSpeech: "noun",
    meaning: "A clear liquid that is traditionally made by boiling meat, bones, and vegetables together.",
    example: "You can use beef or chicken bouillon cubes for seasonings.",
    synonyms: ["Concoction", "Clear soup"],
    antonyms: []
  },
  {
    id: 71,
    level: 4,
    word: "Bowdlerise",
    partOfSpeech: "verb",
    meaning: "To remove parts of a work of literature that are considered indecent; selectively remove",
    example: "The editor bowdlerised those words and expressions which cannot with propriety be read aloud in a family.",
    synonyms: ["Ban"],
    antonyms: ["Approve", "endorse"]
  },
  {
    id: 72,
    level: 4,
    word: "Braggadocio",
    partOfSpeech: "noun",
    meaning: "Somebody who boasts in a swaggering self-aggrandizing way",
    example: "",
    synonyms: ["Braggart"],
    antonyms: ["Meekness"]
  },
  {
    id: 73,
    level: 4,
    word: "Bravura",
    partOfSpeech: "noun",
    meaning: "Great skill that is shown when something artistic is done in an exciting or innovative way, showy style or behavior",
    example: "This is a bravura piece of filmmaking that demands to be seen.",
    synonyms: ["Courage"],
    antonyms: ["Timidity"]
  },
  {
    id: 74,
    level: 3,
    word: "Cacophony",
    partOfSpeech: "noun",
    meaning: "An unpleasant combination of loud, often jarring sounds",
    example: "We were greeted by a cacophony of sound as we entered the road.",
    synonyms: ["Dissonance", "Discord"],
    antonyms: ["Harmony"]
  },
  {
    id: 75,
    level: 4,
    word: "Cadge",
    partOfSpeech: "verb",
    meaning: "To scrounge or beg something from somebody; beg, mooch; panhandle.",
    example: "Bob had to cadge a ride to work each day.",
    synonyms: ["Peddle"],
    antonyms: []
  },
  {
    id: 76,
    level: 3,
    word: "Cajole",
    partOfSpeech: "verb",
    meaning: "To persuade somebody to do something by flattery or gentle but persistent argument",
    example: "Cher tried to cajole her father into letting her drive the family car.",
    synonyms: ["Coax"],
    antonyms: ["Dissuade"]
  },
  {
    id: 77,
    level: 2,
    word: "Calamity",
    partOfSpeech: "noun",
    meaning: "A disastrous situation or event, misery or distress resulting from a disastrous event",
    example: "As news of the calamity spread, offers of relief poured in to the stricken community.",
    synonyms: ["Catastrophe"],
    antonyms: ["Boon"]
  },
  {
    id: 78,
    level: 2,
    word: "Callous",
    partOfSpeech: "adjective",
    meaning: "Showing no concern that other people are or might be hurt or upset; hardened; unfeeling.",
    example: "He had worked in the hospital for so many years that he was callous to the suffering in the wards.",
    synonyms: ["Uncaring"],
    antonyms: ["Warmhearted", "Sensitive"]
  },
  {
    id: 79,
    level: 4,
    word: "Callow",
    partOfSpeech: "adjective",
    meaning: "Youthful; immature; inexperienced.",
    example: "In both cases, his judgment showed just how callow he was.",
    synonyms: ["Immature"],
    antonyms: ["Sophisticated"]
  },
  {
    id: 80,
    level: 2,
    word: "Candid",
    partOfSpeech: "adjective",
    meaning: "Honest or direct in a way that people find either refreshing or distasteful, forthright, straightforward.",
    example: "He is a candid politician.",
    synonyms: ["Outspoken", "Frank"],
    antonyms: ["Guarded", "Secretive"]
  },
  {
    id: 81,
    level: 3,
    word: "Cantankerous",
    partOfSpeech: "adjective",
    meaning: "Easily angered and difficult to get along with, difficult to work with or use.",
    example: "The doctor told the young man to go out and find the ugliest, most cantankerous woman he could find and marry her.",
    synonyms: ["Bad tempered", "Quarrelsome"],
    antonyms: ["Pleasant"]
  },
  {
    id: 82,
    level: 3,
    word: "Capacious",
    partOfSpeech: "adjective",
    meaning: "Big enough to contain a large quantity",
    example: "Sarah promised to open the room, and at the opening meeting the capacious building was crowded.",
    synonyms: ["Voluminous"],
    antonyms: ["Limited"]
  },
  {
    id: 83,
    level: 4,
    word: "Caprice",
    partOfSpeech: "noun",
    meaning: "A tendency to sudden impulsive decisions or changes of mind, a sudden unexpected action or change of mind",
    example: "It is not human caprice, but a principle of public order, which controls property.",
    synonyms: ["Impulse", "Sudden change in attitude"],
    antonyms: ["Steadfastness", "Steady behaviour"]
  },
  {
    id: 84,
    level: 3,
    word: "Capricious",
    partOfSpeech: "adjective",
    meaning: "Tending to make sudden unexpected changes.",
    example: "He proved utterly capricious in his dealings with his friends.",
    synonyms: ["Whimsical"],
    antonyms: ["Predictable", "Steadfast"]
  },
  {
    id: 85,
    level: 3,
    word: "Carnal",
    partOfSpeech: "adjective",
    meaning: "Fleshly; relating to physical appetites and desires",
    example: "Is the public more interested in carnal pleasures than in spiritual matters?",
    synonyms: ["Sensual"],
    antonyms: ["Chaste", "Spiritual"]
  },
  {
    id: 86,
    level: 4,
    word: "Castigation",
    partOfSpeech: "verb",
    meaning: "To criticize or rebuke somebody or somebody's behavior severely, chastisement",
    example: "",
    synonyms: ["Reprimand"],
    antonyms: []
  },
  {
    id: 87,
    level: 2,
    word: "Chide",
    partOfSpeech: "verb",
    meaning: "To scold or rebuke",
    example: "Grandma began to chide Steven for his lying.",
    synonyms: ["Scold"],
    antonyms: []
  },
  {
    id: 88,
    level: 2,
    word: "Chivalrous",
    partOfSpeech: "adjective",
    meaning: "Relating to or reflecting the values of the medieval code of knighthood, especially courtesy, self-sacrifice, and a sense of fair play",
    example: "Essentially, you start off as a lowly squire and work your way up the ladders of society by performing chivalrous deeds.",
    synonyms: ["Gallant"],
    antonyms: ["Boorish"]
  },
  {
    id: 89,
    level: 4,
    word: "Choleric",
    partOfSpeech: "adjective",
    meaning: "Showing or tending to show anger or irritation",
    example: "He has a highly choleric temperament.",
    synonyms: ["Irritable"],
    antonyms: ["Calm", "Even-tempered"]
  },
  {
    id: 90,
    level: 4,
    word: "Churlish",
    partOfSpeech: "adjective",
    meaning: "Characteristic of somebody with bad manners; boorish; rude.",
    example: "Dismayed by his churlish manners at the party, the girls vowed never to invite him again.",
    synonyms: ["Rude", "Impolite"],
    antonyms: ["Courteous", "Polite"]
  },
  {
    id: 91,
    level: 3,
    word: "Circuitous",
    partOfSpeech: "adjective",
    meaning: "Lengthy because very indirect",
    example: "Rivers are often uneven, untidy and take circuitous courses.",
    synonyms: ["Roundabout", "Indirect"],
    antonyms: ["Direct"]
  },
  {
    id: 92,
    level: 3,
    word: "Circumspect",
    partOfSpeech: "adjective",
    meaning: "Judicious, Vigilant, watchful and discreet; prudent, well-considered",
    example: "She tried always to be circumspect.",
    synonyms: ["Cautious", "Prudent"],
    antonyms: ["Reckless"]
  },
  {
    id: 93,
    level: 3,
    word: "Clandestine",
    partOfSpeech: "adjective",
    meaning: "Needing to be concealed, usually because it is illegal or unauthorized; secret.",
    example: "After avoiding their chaperon, the lovers had a clandestine meeting.",
    synonyms: ["Secret"],
    antonyms: ["Open"]
  },
  {
    id: 94,
    level: 3,
    word: "Clemency",
    partOfSpeech: "noun",
    meaning: "To forgive the guilt done",
    example: "The clemency petition of the war criminal has been rejected.",
    synonyms: ["mercy", "compassion"],
    antonyms: ["harsh"]
  },
  {
    id: 95,
    level: 1,
    word: "Claustrophobia",
    partOfSpeech: "noun",
    meaning: "Fear of being locked in.",
    example: "His fellow classmates laughed at his claustrophobia and often threatened to lock him in his room.",
    synonyms: ["Fear of closed places"],
    antonyms: []
  },
  {
    id: 96,
    level: 2,
    word: "Clique",
    partOfSpeech: "noun",
    meaning: "A close group of friends or coworkers with similar interests and goals, whom outsiders regard as excluding them",
    example: "Fitzgerald wished that he belonged to the clique of popular athletes and big men on campus who seemed to run Princeton's social life.",
    synonyms: ["Elite"],
    antonyms: []
  },
  {
    id: 97,
    level: 2,
    word: "Coerce",
    partOfSpeech: "verb",
    meaning: "To make somebody do something against his or her will by using force or threats",
    example: "A leader doesn't coerce people into change that they resist.",
    synonyms: ["Compel", "Force"],
    antonyms: ["Persuade"]
  },
  {
    id: 98,
    level: 3,
    word: "Cogent",
    partOfSpeech: "adjective",
    meaning: "To use effective language; clear, logical, and convincing",
    example: "She argued most cogently for a relaxation of the sanctions.",
    synonyms: ["compelling"],
    antonyms: ["unconvincing", "ineffective"]
  },
  {
    id: 99,
    level: 4,
    word: "Cogitate",
    partOfSpeech: "verb",
    meaning: "To think deeply and carefully about something.",
    example: "The philosopher cogitated about the meaning of life very deeply.",
    synonyms: ["Consider", "To think deeply about something"],
    antonyms: ["Ignore"]
  },
  {
    id: 100,
    level: 3,
    word: "Cognizance",
    partOfSpeech: "noun",
    meaning: "Knowledge or awareness of something, the extent or range of what somebody can know and understand",
    example: "During the election campaign, the two candidates were kept in full cognizance of the international situation.",
    synonyms: ["Knowledge"],
    antonyms: ["Ignorance"]
  },
  {
    id: 101,
    level: 1,
    word: "Comprehensive",
    partOfSpeech: "adjective",
    meaning: "Complete and including everything that is necessary",
    example: "The taxation reforms initiated are comprehensive in nature and scope.",
    synonyms: ["exhaustive"],
    antonyms: ["superficial", "selective"]
  },
  {
    id: 102,
    level: 3,
    word: "Conciliatory",
    partOfSpeech: "adjective",
    meaning: "Tending to conciliate; resolve differences, to work with opposing parties with the goal of bringing them to an agreement or reconciliation",
    example: "He has not seen the need to change his ways or become more conciliatory.",
    synonyms: ["Pacifying"],
    antonyms: ["Provocative"]
  },
  {
    id: 103,
    level: 1,
    word: "Concise",
    partOfSpeech: "adjective",
    meaning: "Precise and relevant.",
    example: "The answers written in the exam were concise.",
    synonyms: ["nutshell"],
    antonyms: ["verbose", "elucidate"]
  },
  {
    id: 104,
    level: 2,
    word: "Concoct",
    partOfSpeech: "verb",
    meaning: "Prepare by combining; make up in concert.",
    example: "How did the inventive chef ever concoct such a strange dish?",
    synonyms: ["Formulate", "Invent"],
    antonyms: []
  },
  {
    id: 105,
    level: 2,
    word: "Concur",
    partOfSpeech: "verb",
    meaning: "To have the same opinion as somebody else, reach agreement independently on a specific point",
    example: "We are in broad agreement with the recommendations and are happy to concur with the conclusions on the key issues as identified.",
    synonyms: ["Agree"],
    antonyms: ["Conflict"]
  },
  {
    id: 106,
    level: 5,
    word: "Condign",
    partOfSpeech: "adjective",
    meaning: "Well deserved and completely appropriate (almost always in the sense of deservedly severe, as in condign punishment).",
    example: "To be concerned about a possible miscarriage of justice is rational; to brood over a guilty man's just and condign punishment makes no sense.",
    synonyms: ["Appropriate", "Deserved"],
    antonyms: []
  },
  {
    id: 107,
    level: 1,
    word: "Confirm",
    partOfSpeech: "verb",
    meaning: "To validate",
    example: "The presence of untested chemicals was confirmed by the inspectors.",
    synonyms: ["ratify"],
    antonyms: ["deny", "reject"]
  },
  {
    id: 108,
    level: 1,
    word: "Confiscate",
    partOfSpeech: "verb",
    meaning: "To take somebody's property with authority, or appropriate property for personal use as if with authority",
    example: "The goods were confiscated by customs.",
    synonyms: ["Impound", "Seize", "To seize by authority"],
    antonyms: ["Restore"]
  },
  {
    id: 109,
    level: 2,
    word: "Conjecture",
    partOfSpeech: "noun",
    meaning: "The formation of judgments or opinions on the basis of incomplete or inconclusive information.",
    example: "The origin of this ritual is a matter of conjecture.",
    synonyms: ["Guess"],
    antonyms: ["Fact"]
  },
  {
    id: 110,
    level: 2,
    word: "Connoisseur",
    partOfSpeech: "noun",
    meaning: "A person who is especially competent to pass critical judgments in an art, particularly one of the fine arts, or in matters of taste",
    example: "I am becoming a connoisseur of these sermons over the years.",
    synonyms: ["Expert", "Authority", "Specialist", "Lover of art"],
    antonyms: ["Ignoramus"]
  },
  {
    id: 111,
    level: 4,
    word: "Connubial",
    partOfSpeech: "adjective",
    meaning: "Relating to marriage",
    example: "Marriages in youth are more likely to produce connubial happiness.",
    synonyms: ["Nuptial", "Conjugal"],
    antonyms: ["Divorce"]
  },
  {
    id: 112,
    level: 4,
    word: "Consanguinity",
    partOfSpeech: "noun",
    meaning: "Relationship by descent from the same ancestor, and not by marriage or affinity, a close relationship or connection",
    example: "Issues of consanguinity arise in several aspects of the law; it is directly relevant in determining whether a couple can marry.",
    synonyms: ["Kinship"],
    antonyms: []
  },
  {
    id: 113,
    level: 2,
    word: "Conscientious",
    partOfSpeech: "adjective",
    meaning: "Controlled by or done according to conscience; scrupulous, meticulous; careful; painstaking; particular, hard-working",
    example: "He is a conscientious worker.",
    synonyms: ["Careful", "Thorough", "Diligent"],
    antonyms: ["Careless"]
  },
  {
    id: 114,
    level: 1,
    word: "Conservation",
    partOfSpeech: "noun",
    meaning: "Protection of flora, fauna or monuments",
    example: "",
    synonyms: ["preservation"],
    antonyms: []
  },
  {
    id: 115,
    level: 2,
    word: "Cumbersome",
    partOfSpeech: "adjective",
    meaning: "Awkward to carry or handle because of weight, size, or shape; difficult to use or deal with because of length or complexity",
    example: "It is unlikely they would have taken their laptops before as they are too cumbersome to carry all day long.",
    synonyms: ["Unwieldy"],
    antonyms: ["Manageable"]
  },
  {
    id: 116,
    level: 5,
    word: "Cynosure",
    partOfSpeech: "noun",
    meaning: "The center of admiration, attention, or attraction, somebody or something acting as a guide or used for direction",
    example: "Guidebooks are the cynosure of the inexperienced traveler.",
    synonyms: ["Center of attraction"],
    antonyms: ["Abomination"]
  },
  {
    id: 117,
    level: 2,
    word: "Dainty",
    partOfSpeech: "adjective",
    meaning: "Delicate and pretty, choice, delicious, or tasty, excessively fastidious or particular",
    example: "Swiftly and skillfully, as if aided by invisible hands, her dainty fingers opened curtain and window.",
    synonyms: ["Small and graceful"],
    antonyms: ["Tasteless"]
  },
  {
    id: 118,
    level: 2,
    word: "Damnation",
    partOfSpeech: "noun",
    meaning: "The act of sending someone to the state of being in hell",
    example: "He believed that he would be condemned to eternal damnation for what he had done.",
    synonyms: ["curse"],
    antonyms: ["salvation"]
  },
  {
    id: 119,
    level: 1,
    word: "Dampen",
    partOfSpeech: "verb",
    meaning: "To lose strength; make less strong or intense",
    example: "The team was dampened by the injury of players.",
    synonyms: ["undermine"],
    antonyms: ["strengthen"]
  },
  {
    id: 120,
    level: 2,
    word: "Dank",
    partOfSpeech: "adjective",
    meaning: "Wet, cold and unpleasant",
    example: "We had to suspend the match due to dank weather.",
    synonyms: ["damp", "drippy"],
    antonyms: ["dry"]
  },
  {
    id: 121,
    level: 2,
    word: "Dapper",
    partOfSpeech: "adjective",
    meaning: "Describes a man who is neat and elegant in dress and manner; alert and lively or brisk",
    example: "Dressing tastefully, he gave the impression of a dapper gentleman.",
    synonyms: ["Elegant"],
    antonyms: ["Scruffy", "Untidy"]
  },
  {
    id: 122,
    level: 2,
    word: "Daunt",
    partOfSpeech: "verb",
    meaning: "Intimidate; frighten",
    example: "Mere words cannot daunt me, the hero answered the villain.",
    synonyms: ["Frighten", "Intimidate"],
    antonyms: []
  },
  {
    id: 123,
    level: 2,
    word: "Dauntless",
    partOfSpeech: "adjective",
    meaning: "Bold; fearless and determined",
    example: "The dauntless soldier volunteered for the assignment.",
    synonyms: ["Fearless and determined"],
    antonyms: ["cowardly"]
  },
  {
    id: 124,
    level: 2,
    word: "Dawdle",
    partOfSpeech: "verb",
    meaning: "To walk or move slowly and reluctantly or idly, to spend far more time than is necessary in doing something",
    example: "We'll get there in time if you don't dawdle.",
    synonyms: ["Loiter"],
    antonyms: ["Hurry"]
  },
  {
    id: 125,
    level: 1,
    word: "Dazed",
    partOfSpeech: "noun",
    meaning: "A state of confusion and unclear thinking, often the result of a blow or shock",
    example: "Things happened so quickly I was left in a daze.",
    synonyms: ["Shocked"],
    antonyms: ["Expect"]
  },
  {
    id: 126,
    level: 3,
    word: "Dearth",
    partOfSpeech: "noun",
    meaning: "A scarcity of something",
    example: "There is a dearth of budget to run the project.",
    synonyms: ["Deficiency", "Scarcity"],
    antonyms: ["Glut", "Abundance"]
  },
  {
    id: 127,
    level: 2,
    word: "Debacle",
    partOfSpeech: "noun",
    meaning: "A sudden disaster, defeat, or humiliating failure; a sudden breakup of river ice in the spring thaw",
    example: "",
    synonyms: ["Fiasco"],
    antonyms: ["Boon", "Progress", "Rise"]
  },
  {
    id: 128,
    level: 2,
    word: "Defunct",
    partOfSpeech: "adjective",
    meaning: "No longer existing or functioning",
    example: "Please inform me of any broken links or defunct sites.",
    synonyms: ["Obsolete", "Extinct"],
    antonyms: ["Current", "modern"]
  },
  {
    id: 129,
    level: 3,
    word: "Deify",
    partOfSpeech: "verb",
    meaning: "Turn into a god; idolize.",
    example: "Admire the rock star all you want; just don't deify him.",
    synonyms: ["Worship"],
    antonyms: ["degrade"]
  },
  {
    id: 130,
    level: 4,
    word: "Deleterious",
    partOfSpeech: "adjective",
    meaning: "Having a harmful or damaging effect on somebody or something",
    example: "No deleterious effects on the eyes have been reported.",
    synonyms: ["Lethal"],
    antonyms: ["Harmless"]
  },
  {
    id: 131,
    level: 3,
    word: "Delineate",
    partOfSpeech: "verb",
    meaning: "To describe or explain something in detail, to sketch or draw something in outline, to indicate physical boundaries",
    example: "He delineated the state of Texas on the map with a red pencil.",
    synonyms: ["Demarcate", "describe"],
    antonyms: ["unite"]
  },
  {
    id: 132,
    level: 2,
    word: "Delirium",
    partOfSpeech: "noun",
    meaning: "A state marked by extreme restlessness, confusion, and sometimes hallucinations; a state of extreme excitement or emotion",
    example: "Scientists, publishers and librarians all seem to suffer delirium when it comes to electronic publishing.",
    synonyms: ["Disorientation"],
    antonyms: ["Dejection"]
  },
  {
    id: 133,
    level: 3,
    word: "Demagogue",
    partOfSpeech: "noun",
    meaning: "A person, esp. an orator or political leader, who gains power and popularity by arousing the emotions, passions, and prejudices of the people",
    example: "Adolf Hitler was considered a demagogue because of his ability to incite the people.",
    synonyms: ["rabble-rouser"],
    antonyms: []
  },
  {
    id: 134,
    level: 2,
    word: "Demeanor",
    partOfSpeech: "noun",
    meaning: "Somebody's behavior, manner, or appearance, especially as it reflects on character",
    example: "She gets along much better with Payal who has a gentle demeanor.",
    synonyms: ["Conduct"],
    antonyms: ["deject"]
  },
  {
    id: 135,
    level: 2,
    word: "Demise",
    partOfSpeech: "noun",
    meaning: "The death of somebody; the end of something that used to exist",
    example: "Easy access to resources for homework answers could mean the demise of real learning in education.",
    synonyms: ["End"],
    antonyms: ["Creation"]
  },
  {
    id: 136,
    level: 5,
    word: "Demotic",
    partOfSpeech: "noun",
    meaning: "Relating to or involving ordinary people; pertaining to the ordinary, everyday, current form of a language; vernacular",
    example: "This is a short, lively, and readable introduction to recent developments in demotic language.",
    synonyms: ["popular"],
    antonyms: ["Standard"]
  },
  {
    id: 137,
    level: 3,
    word: "Denigrate",
    partOfSpeech: "verb",
    meaning: "Blacken; criticize unfairly; disparage",
    example: "All attempts to denigrate the character of our late president have failed; the people still love him and cherish his memory.",
    synonyms: ["blacken"],
    antonyms: ["Praise"]
  },
  {
    id: 138,
    level: 4,
    word: "Denouement",
    partOfSpeech: "noun",
    meaning: "A final part of a story or drama in which everything is made clear; the final stage or climax of a series of events",
    example: "This politician has plenty of drama and a climax but never a denouement.",
    synonyms: ["Finish"],
    antonyms: ["Start"]
  },
  {
    id: 139,
    level: 3,
    word: "Depravity",
    partOfSpeech: "noun",
    meaning: "A state of moral corruption, a morally corrupt or wicked act",
    example: "The Bible teaches us that the answer lies in the depravity of the human heart.",
    synonyms: ["Immorality"],
    antonyms: ["Righteousness"]
  },
  {
    id: 140,
    level: 4,
    word: "Depredation",
    partOfSpeech: "noun",
    meaning: "An attack involving plunder and pillage",
    example: "Even after the depredations of the war with Iran, it remained a state whose provision of welfare was massive and efficient.",
    synonyms: ["Ravages"],
    antonyms: ["Boon"]
  },
  {
    id: 141,
    level: 1,
    word: "Depress",
    partOfSpeech: "verb",
    meaning: "Sorrowful; painful; make someone feel utterly dispirited or dejected",
    example: "",
    synonyms: ["Sadden", "Deject"],
    antonyms: []
  },
  {
    id: 142,
    level: 4,
    word: "Dictum",
    partOfSpeech: "noun",
    meaning: "An authoritative saying, statement, or pronouncement",
    example: "One of Einstein's dictums was to make everything as simple as possible, but no simpler.",
    synonyms: ["Adage"],
    antonyms: []
  },
  {
    id: 143,
    level: 2,
    word: "Digress",
    partOfSpeech: "verb",
    meaning: "To move away from the central topic or line of argument in speaking or writing, usually temporarily",
    example: "In order to explain I need to digress slightly.",
    synonyms: ["Deviate"],
    antonyms: ["continue"]
  },
  {
    id: 144,
    level: 2,
    word: "Dilapidated",
    partOfSpeech: "adjective",
    meaning: "Partly ruined or decayed, especially as a result of neglect",
    example: "The dilapidated apartment flew to pieces during the artillery barrage.",
    synonyms: ["Ramshackle"],
    antonyms: ["Pristine", "Renovated"]
  },
  {
    id: 145,
    level: 4,
    word: "Dilettante",
    partOfSpeech: "noun",
    meaning: "Somebody who takes up a subject or interest in a superficial or desultory way",
    example: "His ambitions were high, but he became a dilettante.",
    synonyms: ["Amateur"],
    antonyms: ["Professional"]
  },
  {
    id: 146,
    level: 1,
    word: "Diligent",
    partOfSpeech: "adjective",
    meaning: "Showing persistent and hard-working effort in doing something",
    example: "A diligent search was made, but without result.",
    synonyms: ["Industrious"],
    antonyms: ["Lazy", "Careless"]
  },
  {
    id: 147,
    level: 3,
    word: "Diminution",
    partOfSpeech: "noun",
    meaning: "A lessening, decreasing, or reduction of something",
    example: "There is a gradual diminution with age in the power of some spinal reflexes, for example the knee-jerk reflex.",
    synonyms: ["Attenuation"],
    antonyms: ["Growth"]
  },
  {
    id: 148,
    level: 3,
    word: "Dirge",
    partOfSpeech: "noun",
    meaning: "A song of mourning or lament, especially one about death or intended for a funeral",
    example: "After his death the mourning pupil wrote a funeral dirge in memory of his master.",
    synonyms: ["Lament"],
    antonyms: ["Praise"]
  },
  {
    id: 149,
    level: 3,
    word: "Disconsolate",
    partOfSpeech: "adjective",
    meaning: "Miserable or disappointed and unable to be cheered up",
    example: "The disconsolate soul here found peace and pardon, and rejoiced with joy unspeakable.",
    synonyms: ["Dejected"],
    antonyms: ["Content", "Cheerful"]
  },
  {
    id: 150,
    level: 2,
    word: "Disdain",
    partOfSpeech: "noun",
    meaning: "To treat someone as downgraded; feeling that someone or something is unworthy of one's consideration or respect",
    example: "He was let down by his boss's disdainful treatment.",
    synonyms: ["antipathy"],
    antonyms: ["admiration", "respect"]
  },
  {
    id: 151,
    level: 2,
    word: "Disdainful",
    partOfSpeech: "noun",
    meaning: "Extreme contempt or disgust for something or somebody, to regard somebody or something as not worthy of respect",
    example: "He tells a revealing anecdote about the disdainful attitude of the then United States captain, Arnold Palmer.",
    synonyms: ["Dismissive"],
    antonyms: ["Respectful"]
  },
  {
    id: 152,
    level: 3,
    word: "Disgorge",
    partOfSpeech: "verb",
    meaning: "To pour out liquid, gas, or other contents in a gushing stream; to let a large number of people come out; to vomit",
    example: "Living plants have been disgorging millions of tons of the potent greenhouse gas into the atmosphere every year.",
    synonyms: ["Expel"],
    antonyms: ["Retain"]
  },
  {
    id: 153,
    level: 1,
    word: "Dormant",
    partOfSpeech: "adjective",
    meaning: "In an inactive state, when growth and development slow or cease; temporarily inactive or not in use",
    example: "Removal of the seed coat promotes germination in dormant seed.",
    synonyms: ["Latent"],
    antonyms: ["Active"]
  },
  {
    id: 154,
    level: 4,
    word: "Doughty",
    partOfSpeech: "adjective",
    meaning: "Brave and determined, steadfastly courageous and resolute; valiant",
    example: "He was a doughty warrior and found a deep joy in battle.",
    synonyms: ["Brave and strong", "Valiant"],
    antonyms: ["Feeble"]
  },
  {
    id: 155,
    level: 3,
    word: "Dour",
    partOfSpeech: "adjective",
    meaning: "Severe or gloomy, and unfriendly and unresponsive toward others; grimly and stubbornly determined",
    example: "The home side were never really in contention and their innings drifted into a dour struggle for a draw.",
    synonyms: ["Unfriendly"],
    antonyms: ["Kindly"]
  },
  {
    id: 156,
    level: 3,
    word: "Dregs",
    partOfSpeech: "noun",
    meaning: "The least valuable or most unpleasant part of something, especially a group of people; the last remaining part",
    example: "The invitees sat through the dregs of a long boring evening.",
    synonyms: ["Residue"],
    antonyms: []
  },
  {
    id: 157,
    level: 1,
    word: "Dubious",
    partOfSpeech: "adjective",
    meaning: "Not sure about an outcome or conclusion; likely to be dishonest, untrustworthy, or morally worrisome",
    example: "I was a little dubious about whether or not to trust him.",
    synonyms: ["Suspicious", "Doubtful"],
    antonyms: ["Certain"]
  },
  {
    id: 158,
    level: 4,
    word: "Dulcet",
    partOfSpeech: "adjective",
    meaning: "Pleasant to hear, especially because of being soft or soothing",
    example: "The dulcet sounds of the birds at dawn were soon drowned out by the roar of traffic in the city.",
    synonyms: ["Melodic"],
    antonyms: ["Harsh"]
  },
  {
    id: 159,
    level: 2,
    word: "Dupe",
    partOfSpeech: "verb",
    meaning: "To persuade or induce somebody to do something by trickery or deception",
    example: "He was duped into thinking that they intended to pay.",
    synonyms: ["Hoodwink", "fool"],
    antonyms: []
  },
  {
    id: 160,
    level: 2,
    word: "Duress",
    partOfSpeech: "noun",
    meaning: "The use of force or threats to make somebody do something; illegal force or coercion",
    example: "The statement you gave should be inadmissible in court because it was given under duress.",
    synonyms: ["Compulsion"],
    antonyms: ["Persuasion"]
  },
  {
    id: 161,
    level: 2,
    word: "Dwindle",
    partOfSpeech: "verb",
    meaning: "To decrease little by little in size, number, or intensity and approach zero",
    example: "As the sun sets the light in the sky slowly dwindles into darkness.",
    synonyms: ["Diminish"],
    antonyms: ["Increase"]
  },
  {
    id: 162,
    level: 2,
    word: "Earnest",
    partOfSpeech: "adjective",
    meaning: "Intensely or excessively serious and grave in manner or attitude; undertaken in a spirit of deep sincerity",
    example: "He spoke earnestly last night at the meeting.",
    synonyms: ["Solemn"],
    antonyms: ["Frivolous"]
  },
  {
    id: 163,
    level: 2,
    word: "Eccentricity",
    partOfSpeech: "noun",
    meaning: "A quality of being unconventional, especially in a whimsical way",
    example: "No one can deny that there has been considerable eccentricity in his treatment of his son.",
    synonyms: ["Strangeness"],
    antonyms: ["Normality"]
  },
  {
    id: 164,
    level: 3,
    word: "Ecclesiastical",
    partOfSpeech: "adjective",
    meaning: "Belonging to or involving the Christian Church or clergy",
    example: "Her work is mainly ecclesiastical and can be seen in many churches in East Anglia.",
    synonyms: ["Priestly"],
    antonyms: ["Secular"]
  },
  {
    id: 165,
    level: 3,
    word: "Echelon",
    partOfSpeech: "noun",
    meaning: "A level of authority or rank in an organization or system",
    example: "",
    synonyms: ["Stratum"],
    antonyms: []
  },
  {
    id: 166,
    level: 3,
    word: "Elegy",
    partOfSpeech: "noun",
    meaning: "A mournful or reflective poem, a poem written in elegiac couplets or stanzas",
    example: "The film is a beautiful elegy on being different.",
    synonyms: ["Composition"],
    antonyms: []
  },
  {
    id: 167,
    level: 2,
    word: "Eloquent",
    partOfSpeech: "adjective",
    meaning: "Said or saying something in a forceful, expressive, and persuasive way, expressing a thought clearly or movingly",
    example: "I would require to be very eloquent on the occasion in order to be successful.",
    synonyms: ["Fluent"],
    antonyms: ["inarticulate"]
  },
  {
    id: 168,
    level: 2,
    word: "Elude",
    partOfSpeech: "verb",
    meaning: "To avoid; escape.",
    example: "The businessman was shrewd enough to elude tax authorities.",
    synonyms: ["flee", "circumvent"],
    antonyms: ["entice"]
  },
  {
    id: 169,
    level: 2,
    word: "Elusive",
    partOfSpeech: "adjective",
    meaning: "Difficult to find or catch, difficult to understand, define, or identify, hard to pin down",
    example: "A clear understanding of how fiber might protect against colon cancer risk remains somewhat elusive.",
    synonyms: ["Indefinable", "evasive"],
    antonyms: ["enticing"]
  },
  {
    id: 170,
    level: 3,
    word: "Emaciated",
    partOfSpeech: "adjective",
    meaning: "Extremely thin, especially because of starvation or illness",
    example: "Deep down in the recesses of the coffin lay an emaciated figure.",
    synonyms: ["Withered", "thin"],
    antonyms: ["heavy"]
  },
  {
    id: 171,
    level: 2,
    word: "Embargo",
    partOfSpeech: "noun",
    meaning: "A government order restricting or prohibiting commerce, especially trade in a given commodity or with a particular nation",
    example: "Organizers have imposed strict drinks embargo on party goers.",
    synonyms: ["Ban"],
    antonyms: ["allowance"]
  },
  {
    id: 172,
    level: 2,
    word: "Embellish",
    partOfSpeech: "verb",
    meaning: "To increase the beauty of something by adding ornaments or decorations; to make an account more interesting by exaggerating details",
    example: "They embellished the Christmas tree with ornaments and candy canes.",
    synonyms: ["Adorn"],
    antonyms: ["deface"]
  },
  {
    id: 173,
    level: 2,
    word: "Embezzlement",
    partOfSpeech: "verb",
    meaning: "To take for personal use money or property that has been given on trust by others, without their knowledge or permission",
    example: "Many heads of important financial institutions were incarcerated for the crimes of embezzlement.",
    synonyms: ["Misappropriation"],
    antonyms: ["return"]
  },
  {
    id: 174,
    level: 3,
    word: "Embroil",
    partOfSpeech: "verb",
    meaning: "To involve somebody or yourself in trouble, disagreement, or conflict; to make something confused or overly complicated",
    example: "Thousands of workers in Thailand are currently embroiled in a row over energy privatization.",
    synonyms: ["Enmesh", "entangle"],
    antonyms: ["exclude"]
  },
  {
    id: 175,
    level: 4,
    word: "Emolument",
    partOfSpeech: "noun",
    meaning: "A payment for work done",
    example: "The Chairman and Convenor work voluntarily, while the Secretary receives a small emolument for a part-time job.",
    synonyms: ["compensation"],
    antonyms: []
  },
  {
    id: 176,
    level: 1,
    word: "Encounter",
    partOfSpeech: "noun",
    meaning: "To meet or to face someone or something",
    example: "One has to encounter hardships in their lives.",
    synonyms: ["confront"],
    antonyms: ["evade"]
  },
  {
    id: 177,
    level: 1,
    word: "Endeavour",
    partOfSpeech: "noun",
    meaning: "Put considerable effort to succeed.",
    example: "The students endeavoured to succeed in their project.",
    synonyms: ["strive", "thrive"],
    antonyms: ["indolent"]
  },
  {
    id: 178,
    level: 4,
    word: "Enervate",
    partOfSpeech: "verb",
    meaning: "Sap your strength; to weaken somebody's physical, mental, or moral vitality",
    example: "I was feeling quite enervated by the strain of moving.",
    synonyms: ["Debilitate"],
    antonyms: ["empower"]
  },
  {
    id: 179,
    level: 3,
    word: "Eschew",
    partOfSpeech: "verb",
    meaning: "To avoid doing or using something on principle or as a matter of course",
    example: "The moment you eschew evil, love will automatically enter your heart.",
    synonyms: ["Abstain from", "Avoid"],
    antonyms: ["Participate"]
  },
  {
    id: 180,
    level: 4,
    word: "Eulogistic",
    partOfSpeech: "adjective",
    meaning: "Full of praise for somebody or something",
    example: "At this time we also find the first record of narrative rather than eulogistic poetry.",
    synonyms: ["Laudatory"],
    antonyms: ["Critical"]
  },
  {
    id: 181,
    level: 2,
    word: "Eulogy",
    partOfSpeech: "noun",
    meaning: "A speech or piece of writing that praises somebody or something very highly, especially a tribute to somebody who has recently died",
    example: "This Saturday, I have been asked to deliver the eulogy at his memorial service at St Giles Cathedral in Edinburgh.",
    synonyms: ["Tribute"],
    antonyms: ["criticism"]
  },
  {
    id: 182,
    level: 2,
    word: "Euphemism",
    partOfSpeech: "noun",
    meaning: "A word or phrase used in place of a term that might be considered too direct, harsh, unpleasant, or offensive",
    example: "Being treated like a girl is a common euphemism for not being taken seriously.",
    synonyms: ["Delicacy"],
    antonyms: []
  },
  {
    id: 183,
    level: 2,
    word: "Euthanasia",
    partOfSpeech: "noun",
    meaning: "The act or practice of killing somebody who has an incurable illness or injury, or of assisting that person to die.",
    example: "Euthanasia is illegal in most countries.",
    synonyms: ["annihilation"],
    antonyms: ["existence"]
  },
  {
    id: 184,
    level: 2,
    word: "Evoke",
    partOfSpeech: "verb",
    meaning: "To bring to mind a memory or feeling, especially from the past, to provoke a particular reaction or feeling",
    example: "Her question evoked a bitter retort.",
    synonyms: ["Inducing"],
    antonyms: []
  },
  {
    id: 185,
    level: 2,
    word: "Exacerbate",
    partOfSpeech: "verb",
    meaning: "To make an already bad or problematic situation worse",
    example: "Her silence merely exacerbated the problem.",
    synonyms: ["Aggravate"],
    antonyms: ["Improve"]
  },
  {
    id: 186,
    level: 4,
    word: "Exaction",
    partOfSpeech: "noun",
    meaning: "To demand often through intimidation",
    example: "Rogue elements routinely resort to exaction in this market area.",
    synonyms: ["hush money"],
    antonyms: []
  },
  {
    id: 187,
    level: 2,
    word: "Excruciating",
    partOfSpeech: "adjective",
    meaning: "Extremely painful, physically or emotionally; intolerably embarrassing, tedious, or irritating",
    example: "The first act was bad enough, but the second was just excruciating.",
    synonyms: ["Unbearable"],
    antonyms: ["Mild"]
  },
  {
    id: 188,
    level: 4,
    word: "Exculpate",
    partOfSpeech: "verb",
    meaning: "To free somebody from blame or accusation of guilt",
    example: "Sometimes the line is very fine between empathically understanding the motives of historical actors and morally exculpating their actions.",
    synonyms: ["Absolve", "Exonerate"],
    antonyms: ["Convict", "blame"]
  },
  {
    id: 189,
    level: 1,
    word: "Exhaustive",
    partOfSpeech: "adjective",
    meaning: "Provide complete information",
    example: "The survey was exhaustively documented.",
    synonyms: ["comprehensive", "lengthy"],
    antonyms: ["concise"]
  },
  {
    id: 190,
    level: 3,
    word: "Exhort",
    partOfSpeech: "verb",
    meaning: "To urge somebody strongly and earnestly to do something; to give somebody urgent or earnest advice",
    example: "The artist's real function is merely to exhibit things. He should not prove things nor exhort men to good works.",
    synonyms: ["Urge"],
    antonyms: ["halt"]
  },
  {
    id: 191,
    level: 3,
    word: "Exhume",
    partOfSpeech: "verb",
    meaning: "To reveal, reestablish, or refer again to something long forgotten or neglected; dig out",
    example: "",
    synonyms: ["Unearth"],
    antonyms: ["Bury", "inter"]
  },
  {
    id: 192,
    level: 3,
    word: "Extol",
    partOfSpeech: "verb",
    meaning: "To praise somebody or something with great enthusiasm and admiration",
    example: "Sandra was so enamored of her new boyfriend that she was constantly attempting to extol his virtues to all her friends.",
    synonyms: ["Praise", "Laud"],
    antonyms: []
  },
  {
    id: 193,
    level: 2,
    word: "Extravaganza",
    partOfSpeech: "noun",
    meaning: "A lavish and spectacular entertainment, any spectacular or elaborate display",
    example: "People visited the mall in hordes to watch the extravaganza of new house wares.",
    synonyms: ["Burlesque", "Spectacular show"],
    antonyms: []
  },
  {
    id: 194,
    level: 1,
    word: "Extravert",
    partOfSpeech: "noun",
    meaning: "Person interested mostly in external objects and actions.",
    example: "A good salesperson is usually an extrovert who likes to mingle with people.",
    synonyms: ["Gregarious"],
    antonyms: ["introvert"]
  },
  {
    id: 195,
    level: 3,
    word: "Facetious",
    partOfSpeech: "adjective",
    meaning: "Intended to be humorous but often silly or inappropriate, tongue in cheek",
    example: "I tried to be nice to the jerk, but he was very facetious and just kept making trouble.",
    synonyms: ["Teasing"],
    antonyms: ["formal"]
  },
  {
    id: 196,
    level: 5,
    word: "Factotum",
    partOfSpeech: "noun",
    meaning: "Somebody employed to do a variety of jobs for somebody else",
    example: "My boss had just hired a factotum to do a variety of jobs.",
    synonyms: ["personal assistant"],
    antonyms: []
  },
  {
    id: 197,
    level: 3,
    word: "Fallacious",
    partOfSpeech: "adjective",
    meaning: "Deceptive; containing or involving a mistaken belief or idea, misleading",
    example: "It is fallacious to assume that addicts necessarily use the greatest quantities.",
    synonyms: ["Erroneous"],
    antonyms: []
  },
  {
    id: 198,
    level: 2,
    word: "Fallible",
    partOfSpeech: "adjective",
    meaning: "Liable to make mistakes, liable to be wrong or misleading",
    example: "JT is fallible when he takes a test.",
    synonyms: ["Unsound"],
    antonyms: ["Perfect"]
  },
  {
    id: 199,
    level: 1,
    word: "Fantastic",
    partOfSpeech: "adjective",
    meaning: "Impressive though imaginary.",
    example: "The Avatar movie had many fantastic scenes.",
    synonyms: ["whimsical", "wonderful"],
    antonyms: ["ordinary"]
  },
  {
    id: 200,
    level: 3,
    word: "Fastidious",
    partOfSpeech: "adjective",
    meaning: "Giving too much attention to small details",
    example: "He is very fastidious about how a party is to be arranged.",
    synonyms: ["meticulous"],
    antonyms: ["uncritical"]
  },
  {
    id: 201,
    level: 1,
    word: "Fatigue",
    partOfSpeech: "noun",
    meaning: "Extreme tiredness or weariness resulting from physical or mental activity",
    example: "Rahul became weak with fatigue after the long march.",
    synonyms: ["Exhaustion", "Weariness"],
    antonyms: ["Energy"]
  },
  {
    id: 202,
    level: 4,
    word: "Fatuous",
    partOfSpeech: "adjective",
    meaning: "Showing a lack of intelligence or thought combined with complacency",
    example: "The employee was fired for his fatuous and unprofessional attitude toward customers.",
    synonyms: ["Absurd"],
    antonyms: ["Sensible"]
  },
  {
    id: 203,
    level: 3,
    word: "Faux Pas",
    partOfSpeech: "noun",
    meaning: "An embarrassing mistake that breaks a social convention",
    example: "I committed a terrible faux pas at the office Christmas Party when I commented to my friend that I didn't like my boss who was standing directly behind me.",
    synonyms: ["Blunder"],
    antonyms: []
  },
  {
    id: 204,
    level: 3,
    word: "Fawning",
    partOfSpeech: "verb",
    meaning: "To seek attention or try to win favor by flattery and obsequious behavior; to attempt to please somebody by showing enthusiastic affection",
    example: "He started fawning all over me as soon as I walked in.",
    synonyms: ["Submissive"],
    antonyms: ["Assertive"]
  },
  {
    id: 205,
    level: 2,
    word: "Fiasco",
    partOfSpeech: "noun",
    meaning: "A complete and embarrassing failure",
    example: "I was one of the crowds who saw this famous fiasco.",
    synonyms: ["Disaster", "Debacle"],
    antonyms: []
  },
  {
    id: 206,
    level: 2,
    word: "Fickle",
    partOfSpeech: "adjective",
    meaning: "Likely to change one's feelings suddenly, especially in affections, intentions, loyalties, or preferences",
    example: "The world of popular music is notoriously fickle.",
    synonyms: ["mercurial", "Erratic", "Changeable"],
    antonyms: ["constant", "steady", "Consistent", "loyal"]
  },
  {
    id: 207,
    level: 3,
    word: "Filch",
    partOfSpeech: "verb",
    meaning: "To steal something opportunistically, usually a small item or amount of little value",
    example: "You can't trust him, I saw him filch this guy's wallet.",
    synonyms: ["Snatch", "Purloin"],
    antonyms: ["Contribute"]
  },
  {
    id: 208,
    level: 1,
    word: "Filthy",
    partOfSpeech: "adjective",
    meaning: "Extremely or disgustingly dirty, considered extremely morally objectionable or obscene",
    example: "Your hands are filthy.",
    synonyms: ["unclean"],
    antonyms: ["Clean"]
  },
  {
    id: 209,
    level: 1,
    word: "Flabby",
    partOfSpeech: "adjective",
    meaning: "Having excess body fat or sagging flesh, done without vitality or force",
    example: "We all have hang-ups about our appearance, whether it's our flabby arms or discolored teeth.",
    synonyms: ["Flaccid"],
    antonyms: ["Fit", "Athletic"]
  },
  {
    id: 210,
    level: 3,
    word: "Flaccid",
    partOfSpeech: "adjective",
    meaning: "Soft, limp, or lacking firmness; lacking energy, enthusiasm, or competence",
    example: "His sedentary life had left him with flaccid muscles.",
    synonyms: ["Loose"],
    antonyms: ["Firm", "Taut"]
  },
  {
    id: 211,
    level: 2,
    word: "Flamboyant",
    partOfSpeech: "adjective",
    meaning: "Showy and dashing in a self-satisfied way, brightly colored and striking, elaborate or richly decorated",
    example: "Tameka was flamboyant with her over-the-top gestures and physical drama.",
    synonyms: ["Gaudy"],
    antonyms: ["Reserved", "Quiet"]
  },
  {
    id: 212,
    level: 2,
    word: "Fledgling",
    partOfSpeech: "noun",
    meaning: "A young bird that has recently become capable of flight, a young or inexperienced person",
    example: "Luckily, the fledgling pilot's egregious blunder was discovered before the plane departed.",
    synonyms: ["Hatchling", "beginning"],
    antonyms: ["Expert"]
  },
  {
    id: 213,
    level: 2,
    word: "Flippant",
    partOfSpeech: "adjective",
    meaning: "Showing a lack of seriousness that is thought inappropriate",
    example: "When Mark told Mona he loved her, she dismissed his earnest declaration with a flippant 'Oh, you say that to all the girls'.",
    synonyms: ["Frivolous", "Disrespectful"],
    antonyms: ["Serious"]
  },
  {
    id: 214,
    level: 2,
    word: "Flounder",
    partOfSpeech: "verb",
    meaning: "To act in a way that shows confusion or a lack of purpose, to have serious problems and be close to failing",
    example: "Up to his knees in the bog, Floyd floundered about.",
    synonyms: ["Dither"],
    antonyms: []
  },
  {
    id: 215,
    level: 1,
    word: "Fluke",
    partOfSpeech: "noun",
    meaning: "Something surprising or unexpected that happens by accident, stroke of luck",
    example: "That was a fluke; I got an A without studying.",
    synonyms: ["Coincidence"],
    antonyms: ["certainty"]
  },
  {
    id: 216,
    level: 1,
    word: "Foe",
    partOfSpeech: "noun",
    meaning: "An enemy or opponent of somebody or something",
    example: "He is neither a friend nor a foe.",
    synonyms: ["Antagonist"],
    antonyms: ["Friend"]
  },
  {
    id: 217,
    level: 3,
    word: "Foment",
    partOfSpeech: "verb",
    meaning: "To cause or stir up trouble or rebellion",
    example: "",
    synonyms: ["Incite", "Instigate"],
    antonyms: []
  },
  {
    id: 218,
    level: 2,
    word: "Frugality",
    partOfSpeech: "noun",
    meaning: "Involving very little expense; economical use of resources",
    example: "The man was filled with frugality that he ordered a cheap meal.",
    synonyms: ["Penny-pinching"],
    antonyms: ["Generosity"]
  },
  {
    id: 219,
    level: 2,
    word: "Furor",
    partOfSpeech: "noun",
    meaning: "An angry or indignant public reaction to something, a state of intense excitement or activity",
    example: "The verdict of not guilty created a furor in the courtroom.",
    synonyms: ["Excitement"],
    antonyms: ["calm"]
  },
  {
    id: 220,
    level: 3,
    word: "Furtive",
    partOfSpeech: "adjective",
    meaning: "Done in a way that is intended to escape notice; giving the impression of somebody who has something to hide",
    example: "He gave a furtive look at the deserted shops on the opposite side of the road.",
    synonyms: ["Sneaky", "Stealthy"],
    antonyms: ["Open"]
  },
  {
    id: 221,
    level: 4,
    word: "Fusillade",
    partOfSpeech: "noun",
    meaning: "The firing of several guns at once or in quick succession, to subject an enemy to a sustained burst of gunfire",
    example: "The fusillade caught them by surprise.",
    synonyms: ["barrage"],
    antonyms: []
  },
  {
    id: 222,
    level: 3,
    word: "Gabble",
    partOfSpeech: "verb",
    meaning: "To speak or say something rapidly and incoherently, to make the high throaty sounds that geese make",
    example: "The man gabbled loudly as she stared into space.",
    synonyms: ["Prattle"],
    antonyms: []
  },
  {
    id: 223,
    level: 4,
    word: "Gadfly",
    partOfSpeech: "noun",
    meaning: "Somebody regarded as persistently annoying or irritating, a fly that irritates livestock by biting them",
    example: "Horseflies are a type of gadfly.",
    synonyms: ["Nuisance"],
    antonyms: []
  },
  {
    id: 224,
    level: 2,
    word: "Gaiety",
    partOfSpeech: "noun",
    meaning: "A lighthearted and lively feeling or way of behaving, joyful and lively activity or festivity",
    example: "Gaiety gives cricket its character.",
    synonyms: ["Joviality", "Jollity"],
    antonyms: []
  },
  {
    id: 225,
    level: 2,
    word: "Gall",
    partOfSpeech: "noun",
    meaning: "Impudent boldness, a feeling of bitterness or resentment",
    example: "And then he had the gall to tell us to leave!",
    synonyms: ["Infuriate"],
    antonyms: ["Please"]
  },
  {
    id: 226,
    level: 2,
    word: "Gargoyle",
    partOfSpeech: "noun",
    meaning: "A spout in the form of a grotesque animal or human figure that projects from the gutter of a building",
    example: "The man was a gargoyle, his angry face looming down from the roof.",
    synonyms: ["Grotesque figure"],
    antonyms: []
  },
  {
    id: 227,
    level: 3,
    word: "Garish",
    partOfSpeech: "adjective",
    meaning: "Unpleasantly overcoloured",
    example: "The painting was pathetic as the depiction was garish.",
    synonyms: ["Gaudy", "tardy"],
    antonyms: ["impressive", "tasteful"]
  },
  {
    id: 228,
    level: 3,
    word: "Garrulous",
    partOfSpeech: "adjective",
    meaning: "Excessively or pointlessly talkative, using many or too many words",
    example: "She was unable to sleep on the flight because of the garrulous passenger sitting beside her.",
    synonyms: ["Talkative"],
    antonyms: ["Taciturn", "Reticent"]
  },
  {
    id: 229,
    level: 4,
    word: "Gauche",
    partOfSpeech: "adjective",
    meaning: "Lacking grace or tact in social situations",
    example: "Some people use a fork to eat pizza because they think it is gauche to use their fingers.",
    synonyms: ["Awkward"],
    antonyms: ["Elegant"]
  },
  {
    id: 230,
    level: 2,
    word: "Gaudy",
    partOfSpeech: "adjective",
    meaning: "Brightly colored or showily decorated to an unpleasant or vulgar degree",
    example: "",
    synonyms: ["Extravagant", "Showy"],
    antonyms: ["Tasteful"]
  },
  {
    id: 231,
    level: 2,
    word: "Gaunt",
    partOfSpeech: "adjective",
    meaning: "Extremely thin and bony in appearance, stark in outline or appearance",
    example: "",
    synonyms: ["Lean"],
    antonyms: []
  },
  {
    id: 232,
    level: 2,
    word: "Goad",
    partOfSpeech: "verb",
    meaning: "To provoke or incite somebody into action, to prod an animal with a long pointed stick",
    example: "The calves are driven out of their crates with electric goads.",
    synonyms: ["Stimulate"],
    antonyms: ["Calm"]
  },
  {
    id: 233,
    level: 2,
    word: "Gouge",
    partOfSpeech: "verb",
    meaning: "To cut or scoop a hole or groove in something; to cheat somebody by demanding an unreasonably high price",
    example: "The wounded soldier had a gouge in his chest, from the bullet.",
    synonyms: ["Chisel"],
    antonyms: []
  },
  {
    id: 234,
    level: 2,
    word: "Grandiose",
    partOfSpeech: "adjective",
    meaning: "Pretentious; high-flown; ridiculously exaggerated; impressive.",
    example: "The aged matinee idol still had grandiose notions of his supposed importance in the theatrical world.",
    synonyms: ["Magnificent"],
    antonyms: ["Simple"]
  },
  {
    id: 235,
    level: 2,
    word: "Gratify",
    partOfSpeech: "verb",
    meaning: "To make somebody feel pleased or satisfied, to satisfy a desire",
    example: "I wish I could gratify your needs but I just do not have the time.",
    synonyms: ["Satisfy", "Pacify"],
    antonyms: ["Displease"]
  },
  {
    id: 236,
    level: 3,
    word: "Gregarious",
    partOfSpeech: "adjective",
    meaning: "Very friendly and sociable, describes organisms that live in groups",
    example: "Bill has a gregarious personality.",
    synonyms: ["Expressive", "Sociable"],
    antonyms: ["Shy", "Introvert"]
  },
  {
    id: 237,
    level: 1,
    word: "Groggy",
    partOfSpeech: "adjective",
    meaning: "Feeling weak or dizzy, especially because of illness or overindulgence",
    example: "He was groggy after the late night at the sleepover.",
    synonyms: ["Unsteady"],
    antonyms: ["Alert"]
  },
  {
    id: 238,
    level: 2,
    word: "Grotesque",
    partOfSpeech: "adjective",
    meaning: "Misshapen, especially in a strange or disturbing way, seeming strange or ludicrous",
    example: "The scene of the crime was grotesque.",
    synonyms: ["Bizarre", "Monstrous", "Fantastic"],
    antonyms: ["Attractive", "Natural"]
  },
  {
    id: 239,
    level: 3,
    word: "Grouse",
    partOfSpeech: "noun",
    meaning: "To complain regularly and continually, often in a way that is not constructive; a large game bird",
    example: "Students traditionally grouse about the abysmal quality of dormitory food.",
    synonyms: ["Grumble"],
    antonyms: []
  },
  {
    id: 240,
    level: 1,
    word: "Grubby",
    partOfSpeech: "adjective",
    meaning: "Slightly dirty, infested with grubs, disliked or despised, especially for being sordid or dishonorable",
    example: "",
    synonyms: ["Grimy", "Unwashed"],
    antonyms: ["Clean"]
  },
  {
    id: 241,
    level: 1,
    word: "Gruesome",
    partOfSpeech: "adjective",
    meaning: "Involving or depicting death or injury in a disturbing or sickening way",
    example: "Horror movies often rely on gruesome effects for their shock value.",
    synonyms: ["Horrific", "Frightful"],
    antonyms: ["Pleasant"]
  },
  {
    id: 242,
    level: 1,
    word: "Gruff",
    partOfSpeech: "adjective",
    meaning: "Abrupt, angry, or impatient in manner or speech; harsh-sounding or throaty",
    example: "Although he was blunt and gruff with most people, he was always gentle with children.",
    synonyms: ["Brusque"],
    antonyms: ["Friendly"]
  },
  {
    id: 243,
    level: 1,
    word: "Grumpy",
    partOfSpeech: "adjective",
    meaning: "Bad-tempered or sullen",
    example: "",
    synonyms: ["Cantankerous", "Bad-tempered"],
    antonyms: ["Cheerful"]
  },
  {
    id: 244,
    level: 1,
    word: "Hasten",
    partOfSpeech: "verb",
    meaning: "To do or say something without delay, to make something happen more quickly",
    example: "A vacation would hasten his recovery.",
    synonyms: ["Hurry"],
    antonyms: ["lag"]
  },
  {
    id: 245,
    level: 2,
    word: "Haughty",
    partOfSpeech: "adjective",
    meaning: "Behaving in a superior, condescending, or arrogant way",
    example: "The haughty ways she displayed her work turned off her peers.",
    synonyms: ["Arrogant"],
    antonyms: ["Modest", "Humble"]
  },
  {
    id: 246,
    level: 1,
    word: "Hazy",
    partOfSpeech: "adjective",
    meaning: "Unclear, especially because partially obscured by mist, cloud, or smoke; not specific or clearly remembered",
    example: "I have a hazy recollection of having met her.",
    synonyms: ["Misty"],
    antonyms: ["Clear"]
  },
  {
    id: 247,
    level: 2,
    word: "Headstrong",
    partOfSpeech: "adjective",
    meaning: "To be stubborn.",
    example: "The rather headstrong man claimed himself to be a gentleman.",
    synonyms: ["obstinate", "swagger"],
    antonyms: ["docile"]
  },
  {
    id: 248,
    level: 2,
    word: "Hearsay",
    partOfSpeech: "noun",
    meaning: "Information that is heard from other people",
    example: "The problem which the hearsay rule has for Christianity has been discussed at length above.",
    synonyms: ["Rumor"],
    antonyms: ["Fact", "Authentic"]
  },
  {
    id: 249,
    level: 2,
    word: "Heed",
    partOfSpeech: "verb",
    meaning: "To give serious attention to a warning or advice and take it into account when acting",
    example: "The teachers generally do not pay heed to lame excuses of the students.",
    synonyms: ["Observe"],
    antonyms: ["Ignore"]
  },
  {
    id: 250,
    level: 2,
    word: "Heretic",
    partOfSpeech: "noun",
    meaning: "A holder or adherent of an opinion or belief that contradicts established religious teaching",
    example: "His teaching style was very heretical, but it actually helped his students learn the required material.",
    synonyms: ["Skeptic"],
    antonyms: []
  },
  {
    id: 251,
    level: 3,
    word: "Heretical",
    partOfSpeech: "adjective",
    meaning: "Contrary to accepted belief, Sacrilegious, Profane",
    example: "His teaching style was very heretical, but it actually helped his students learn the required material.",
    synonyms: ["Unorthodox", "Impious"],
    antonyms: ["Orthodox"]
  },
  {
    id: 252,
    level: 3,
    word: "Hermitage",
    partOfSpeech: "noun",
    meaning: "A building or shelter where a hermit lives or where a group of people live an isolated religious life",
    example: "The hermitage was hidden to keep it a secret from the nearby village.",
    synonyms: ["Retreat"],
    antonyms: []
  },
  {
    id: 253,
    level: 3,
    word: "Hew",
    partOfSpeech: "verb",
    meaning: "To cut, break, or destroy something, especially wood or stone, with a cutting implement, especially an axe",
    example: "At this age, he's not able to hew trees anymore; he's just too old for this highly physical job.",
    synonyms: ["Hack"],
    antonyms: []
  },
  {
    id: 254,
    level: 2,
    word: "Hiatus",
    partOfSpeech: "noun",
    meaning: "A break in something where there should be continuity",
    example: "",
    synonyms: ["Interruption", "Gap"],
    antonyms: ["continuity"]
  },
  {
    id: 255,
    level: 1,
    word: "Hindrance",
    partOfSpeech: "noun",
    meaning: "Somebody or something that prevents or makes it difficult for somebody to do something, the act of obstructing progress",
    example: "Heavy traffic is a hindrance to my getting to work on time.",
    synonyms: ["Impediment"],
    antonyms: ["aid"]
  },
  {
    id: 256,
    level: 3,
    word: "Hinterlands",
    partOfSpeech: "noun",
    meaning: "A region that is remote from cities or their cultural influence, the land that lies next to coastline or a river",
    example: "I went exploring in the hinterland with my friends, and found many different artifacts hidden beneath the ground.",
    synonyms: ["Frontier"],
    antonyms: []
  },
  {
    id: 257,
    level: 3,
    word: "Imbue",
    partOfSpeech: "verb",
    meaning: "Inspire or permeate with a feeling or quality",
    example: "After his mother's death, Ravi wrote poetry imbued with melancholy.",
    synonyms: ["Permeate", "Infuse"],
    antonyms: []
  },
  {
    id: 258,
    level: 2,
    word: "Immaculate",
    partOfSpeech: "adjective",
    meaning: "Absolutely clean, neat, and free from blemishes; showing faultless perfection",
    example: "These books are in immaculate condition, having only been used a couple of times.",
    synonyms: ["Spotless"],
    antonyms: ["Messy"]
  },
  {
    id: 259,
    level: 4,
    word: "Immolate",
    partOfSpeech: "verb",
    meaning: "To kill a person or an animal, e.g. as a ritual sacrifice, or commit suicide as a protest, especially by burning",
    example: "Everyone was horrified by the immolation that took place in their town.",
    synonyms: ["Sacrifice"],
    antonyms: ["bear"]
  },
  {
    id: 260,
    level: 4,
    word: "Impalpable",
    partOfSpeech: "adjective",
    meaning: "Not capable of being perceived by the senses, difficult to understand or grasp",
    example: "There was an impalpable aura of genius about him.",
    synonyms: ["Insubstantial"],
    antonyms: ["significant", "substantive", "Palpable"]
  },
  {
    id: 261,
    level: 4,
    word: "Impecunious",
    partOfSpeech: "adjective",
    meaning: "Having little or no money, and so unable to lead a comfortable life",
    example: "In my present impecunious state, I will not be able to pay for dinner.",
    synonyms: ["Impoverished"],
    antonyms: ["Well-off", "Affluence"]
  },
  {
    id: 262,
    level: 5,
    word: "Impecuniousness",
    partOfSpeech: "noun",
    meaning: "In a very poor condition; having little or no money",
    example: "The impecuniousness of these rag pickers is horrifying.",
    synonyms: ["destitution", "Deprivation"],
    antonyms: ["affluence", "opulence", "Wealth"]
  },
  {
    id: 263,
    level: 2,
    word: "Impede",
    partOfSpeech: "verb",
    meaning: "To interfere with the movement, progress, or development of something or somebody",
    example: "I hope that the weight I have gained won't impede the progress I made in sports.",
    synonyms: ["Hinder"],
    antonyms: ["Facilitate"]
  },
  {
    id: 264,
    level: 3,
    word: "Impervious",
    partOfSpeech: "adjective",
    meaning: "Remaining unmoved and unaffected by other people's opinions, arguments or suggestions",
    example: "He was impervious to the growing resentment among the staff.",
    synonyms: ["Impermeable"],
    antonyms: ["Pervious", "Penetrable"]
  },
  {
    id: 265,
    level: 3,
    word: "Impetuous",
    partOfSpeech: "adjective",
    meaning: "Acting on the spur of the moment, without considering the consequences; done without thought",
    example: "She was the impetuous type, who always acted on impulse, rather than giving thought to her actions beforehand.",
    synonyms: ["Impulsive", "Rash"],
    antonyms: ["Considered"]
  },
  {
    id: 266,
    level: 2,
    word: "Implore",
    partOfSpeech: "verb",
    meaning: "To plead before someone earnestly",
    example: "He had to implore before him to secure the job.",
    synonyms: ["crave", "beseech", "entreat"],
    antonyms: []
  },
  {
    id: 267,
    level: 4,
    word: "Importune",
    partOfSpeech: "verb",
    meaning: "To ask somebody continually, repeatedly, or forcefully for something, especially in a troublesome way",
    example: "My brother knows how to importune me to get help with his math homework.",
    synonyms: ["Harass"],
    antonyms: []
  },
  {
    id: 268,
    level: 2,
    word: "Impromptu",
    partOfSpeech: "adjective",
    meaning: "Not prepared or planned in advance, in an unrehearsed way, something done or said without planning",
    example: "",
    synonyms: ["Improvised"],
    antonyms: ["Prepared", "Studied"]
  },
  {
    id: 269,
    level: 3,
    word: "Iconoclast",
    partOfSpeech: "noun",
    meaning: "Somebody who challenges or overturns traditional beliefs, customs, and values",
    example: "The iconoclast doesn't go to a church because he doesn't believe in any faiths.",
    synonyms: ["Rebel"],
    antonyms: []
  },
  {
    id: 270,
    level: 4,
    word: "Incubus",
    partOfSpeech: "noun",
    meaning: "Something that causes somebody much worry or anxiety, especially a nightmare or obsession",
    example: "The psychiatrist concluded that the woman was hallucinating her nightly visits with an incubus.",
    synonyms: ["devil"],
    antonyms: []
  },
  {
    id: 271,
    level: 2,
    word: "Incumbent",
    partOfSpeech: "noun",
    meaning: "Somebody currently holding an official post, especially in a church or political organization",
    example: "Incumbents are generally at a decided advantage in elections.",
    synonyms: ["Current"],
    antonyms: ["Past"]
  },
  {
    id: 272,
    level: 2,
    word: "Incur",
    partOfSpeech: "verb",
    meaning: "To suffer something undesirable such as another person's anger or a financial loss as a result of an action",
    example: "Drivers who are convicted of speeding incur a penalty.",
    synonyms: ["Acquire"],
    antonyms: []
  },
  {
    id: 273,
    level: 2,
    word: "Indelible",
    partOfSpeech: "adjective",
    meaning: "Physically impossible to rub out, wash out, or alter; impossible to remove from the mind or memory",
    example: "President's speech made an indelible impression on us.",
    synonyms: ["Ineffaceable"],
    antonyms: ["destructible"]
  },
  {
    id: 274,
    level: 3,
    word: "Indemnify",
    partOfSpeech: "verb",
    meaning: "To provide somebody with protection, especially financial protection, against possible loss, damage, or liability",
    example: "This plan indemnifies workers against wages lost through illness.",
    synonyms: ["Assure"],
    antonyms: []
  },
  {
    id: 275,
    level: 2,
    word: "Indict",
    partOfSpeech: "verb",
    meaning: "To charge somebody formally with commission of a crime, to accuse somebody of wrongdoing",
    example: "The man was indicted by the grand jury on his account of capital murder.",
    synonyms: ["Accuse"],
    antonyms: ["acquit"]
  },
  {
    id: 276,
    level: 2,
    word: "Indictment",
    partOfSpeech: "noun",
    meaning: "A formal accusation of a serious crime, presented to a grand jury; a statement that something is wrong",
    example: "The auditor made a stinging indictment of our prison system.",
    synonyms: ["Condemnation"],
    antonyms: ["absolution"]
  },
  {
    id: 277,
    level: 2,
    word: "Indignation",
    partOfSpeech: "noun",
    meaning: "Anger because something seems unfair or unreasonable",
    example: "Ashley felt indignation when she heard the bad news at her job.",
    synonyms: ["Annoyance"],
    antonyms: ["Calm"]
  },
  {
    id: 278,
    level: 3,
    word: "Indolent",
    partOfSpeech: "adjective",
    meaning: "Lethargic and not showing any interest or making any effort",
    example: "Mary was indolent in the heat of summer.",
    synonyms: ["Lethargic"],
    antonyms: ["Industrious", "Lively", "Energetic"]
  },
  {
    id: 279,
    level: 3,
    word: "Inebriate",
    partOfSpeech: "verb",
    meaning: "Drunken state; make someone drunk",
    example: "The inebriated driver dashed his car at the bridge.",
    synonyms: ["Intoxicated"],
    antonyms: ["normal"]
  },
  {
    id: 280,
    level: 4,
    word: "Ineluctable",
    partOfSpeech: "adjective",
    meaning: "Impossible to avoid",
    example: "The phrase 'family newspaper' is an ineluctable part of our lives.",
    synonyms: ["Inevitable"],
    antonyms: ["Avoidable"]
  },
  {
    id: 281,
    level: 2,
    word: "Inept",
    partOfSpeech: "adjective",
    meaning: "Lacking the competence or skill for a particular task; not in keeping with what is right or proper",
    example: "I strongly criticize the area office for their inept handling of the matter.",
    synonyms: ["Incompetent", "Clumsy"],
    antonyms: ["Competent"]
  },
  {
    id: 282,
    level: 2,
    word: "Inert",
    partOfSpeech: "adjective",
    meaning: "Not moving or not able to move; lacking in energy or motivation",
    example: "",
    synonyms: ["Passive"],
    antonyms: ["Active"]
  },
  {
    id: 283,
    level: 3,
    word: "Insensible",
    partOfSpeech: "adjective",
    meaning: "Without feeling or consciousness; unaware of or unresponsive to something",
    example: "The politician was insensible to any criticism.",
    synonyms: ["Numb"],
    antonyms: ["Sensitive"]
  },
  {
    id: 284,
    level: 2,
    word: "Insidious",
    partOfSpeech: "adjective",
    meaning: "Slowly and subtly harmful or destructive",
    example: "The investigators uncovered an insidious scheme to rob people of their life savings.",
    synonyms: ["Sinister", "Cunning"],
    antonyms: ["honest"]
  },
  {
    id: 285,
    level: 2,
    word: "Insinuate",
    partOfSpeech: "verb",
    meaning: "To hint at something unpleasant or suggest it indirectly and gradually",
    example: "The quotations insinuate different ways of making sense of what is happening.",
    synonyms: ["Intimate"],
    antonyms: ["hide"]
  },
  {
    id: 286,
    level: 3,
    word: "Insipid",
    partOfSpeech: "adjective",
    meaning: "Dull because lacking in character and lively qualities; bland and without flavor",
    example: "His insipid speeches failed to win over the voters.",
    synonyms: ["Bland", "Flat"],
    antonyms: ["Exciting", "Pungent"]
  },
  {
    id: 287,
    level: 2,
    word: "Insolent",
    partOfSpeech: "adjective",
    meaning: "Rudeness of extreme kind",
    example: "No girl could become his friend due to his insolent behaviour.",
    synonyms: ["discourteous"],
    antonyms: ["polite"]
  },
  {
    id: 288,
    level: 4,
    word: "Insouciant",
    partOfSpeech: "adjective",
    meaning: "Not worrying about or paying attention to possible problems",
    example: "His insouciant manner irritated everyone.",
    synonyms: ["Debonair"],
    antonyms: ["anxious"]
  },
  {
    id: 289,
    level: 1,
    word: "Instill",
    partOfSpeech: "verb",
    meaning: "To imbibe or cultivate certain worthy qualities",
    example: "Her mother instilled in her patriotism through legendary stories.",
    synonyms: ["inculcate"],
    antonyms: []
  },
  {
    id: 290,
    level: 1,
    word: "Intermittent",
    partOfSpeech: "adjective",
    meaning: "Irregular and discontinuous.",
    example: "The weatherman forecasts intermittent rainfall for the day.",
    synonyms: ["sporadic", "infrequent"],
    antonyms: ["continual"]
  },
  {
    id: 291,
    level: 1,
    word: "Intervene",
    partOfSpeech: "verb",
    meaning: "To involve oneself deliberately in a situation, especially in a conflict or dispute, in order to influence what is happening",
    example: "The referee had to intervene to stop the fight.",
    synonyms: ["Intrude"],
    antonyms: ["ignore"]
  },
  {
    id: 292,
    level: 4,
    word: "Intransigence",
    partOfSpeech: "noun",
    meaning: "An unreasonable refusal to change your ideas or behavior",
    example: "Little will get accomplished if the legislators of both parties maintain their intransigent attitudes.",
    synonyms: ["Stubbornness"],
    antonyms: ["Flexibility"]
  },
  {
    id: 293,
    level: 3,
    word: "Intrepid",
    partOfSpeech: "adjective",
    meaning: "Courageous and bold",
    example: "The soldier had a brave and intrepid personality.",
    synonyms: ["Valiant"],
    antonyms: ["Cowardly", "Timid"]
  },
  {
    id: 294,
    level: 2,
    word: "Inundate",
    partOfSpeech: "verb",
    meaning: "To overwhelm somebody with a huge quantity of things that must be dealt with, to flood a place with water",
    example: "The Institute has been inundated with requests for such training.",
    synonyms: ["Submerge"],
    antonyms: ["underwhelm"]
  },
  {
    id: 295,
    level: 3,
    word: "Inured",
    partOfSpeech: "verb",
    meaning: "To make somebody used to something unpleasant over a period of time, so that he or she no longer is bothered or upset by it",
    example: "Humans living in Africa became inured to hot weather over many millennia of evolution.",
    synonyms: ["Habituated", "Accustomed"],
    antonyms: ["Untrained"]
  },
  {
    id: 296,
    level: 2,
    word: "Jubilant",
    partOfSpeech: "adjective",
    meaning: "Showing great joy, satisfaction, or triumph; rejoicing; exultant",
    example: "Your reward, however, is a feeling of ecstatic jubilation as you survey the magnificent panorama from the top.",
    synonyms: ["Triumphant"],
    antonyms: ["Gloomy"]
  },
  {
    id: 297,
    level: 2,
    word: "Judicious",
    partOfSpeech: "adjective",
    meaning: "Using or showing judgment as to action or practical expediency; discreet, prudent, or politic",
    example: "His judicious handling of the matter saved the situation from going out of control.",
    synonyms: ["well-judged"],
    antonyms: ["unwise", "indiscreet"]
  },
  {
    id: 298,
    level: 1,
    word: "Juvenile",
    partOfSpeech: "adjective",
    meaning: "Of, pertaining to, characteristic of, or suitable or intended for young persons",
    example: "",
    synonyms: ["Young"],
    antonyms: ["Mature"]
  },
  {
    id: 299,
    level: 2,
    word: "Juxtapose",
    partOfSpeech: "verb",
    meaning: "To place close together or side by side, esp. for comparison or contrast.",
    example: "We have put juxtaposed controls across all the ports.",
    synonyms: ["place in proximity"],
    antonyms: ["distance"]
  },
  {
    id: 300,
    level: 5,
    word: "Kemp",
    partOfSpeech: "noun",
    meaning: "A strong, brave warrior.",
    example: "Gunman who testified about Kemp murder gets 19-year sentence.",
    synonyms: ["Champion"],
    antonyms: []
  },
  {
    id: 301,
    level: 4,
    word: "Kibitz",
    partOfSpeech: "verb",
    meaning: "To offer advice or criticism to as a kibitzer",
    example: "",
    synonyms: ["admonish"],
    antonyms: ["deceive"]
  },
  {
    id: 302,
    level: 1,
    word: "Kindle",
    partOfSpeech: "verb",
    meaning: "To light up, illuminate, or make bright",
    example: "Happiness kindled her eyes.",
    synonyms: ["blaze", "Incite"],
    antonyms: ["quench", "Extinguished"]
  },
  {
    id: 303,
    level: 2,
    word: "Kinship",
    partOfSpeech: "noun",
    meaning: "Relationship by nature, qualities, the state or fact of being of kin; family relationship",
    example: "The overworked assistant felt a kinship with the workers in the office mailroom.",
    synonyms: ["alikeness"],
    antonyms: ["dissimilarity"]
  },
  {
    id: 304,
    level: 2,
    word: "Kleptomaniac",
    partOfSpeech: "noun",
    meaning: "Somebody with an obsessive urge to steal, especially when there is no economic necessity",
    example: "Ramesh hails from a rich family yet he is kleptomaniac by nature.",
    synonyms: ["Thief"],
    antonyms: []
  },
  {
    id: 305,
    level: 3,
    word: "Knave",
    partOfSpeech: "noun",
    meaning: "An unprincipled, untrustworthy, or dishonest person.",
    example: "He is neither a knave nor a fool.",
    synonyms: ["Fraud"],
    antonyms: ["Honest"]
  },
  {
    id: 306,
    level: 3,
    word: "Knoll",
    partOfSpeech: "noun",
    meaning: "A small, rounded hill or eminence; hillock.",
    example: "There are mounds and knolls on the glen floor.",
    synonyms: ["cliff", "Hillock"],
    antonyms: []
  },
  {
    id: 307,
    level: 2,
    word: "Knotty",
    partOfSpeech: "adjective",
    meaning: "Very difficult to understand or solve",
    example: "A knotty problem that appeared in the Geometry paper puzzled me.",
    synonyms: ["tricky"],
    antonyms: ["simple"]
  },
  {
    id: 308,
    level: 1,
    word: "Kudos",
    partOfSpeech: "noun",
    meaning: "Honor; glory; acclaim",
    example: "He received kudos from everyone on his performance.",
    synonyms: ["applause"],
    antonyms: ["criticism"]
  },
  {
    id: 309,
    level: 4,
    word: "Labile",
    partOfSpeech: "adjective",
    meaning: "Likely to change; unstable",
    example: "Because the hormonal changes they undergo affect their spirits, adolescents may become emotionally labile and experience sudden shifts of mood.",
    synonyms: ["Unstable"],
    antonyms: []
  },
  {
    id: 310,
    level: 2,
    word: "Labyrinth",
    partOfSpeech: "noun",
    meaning: "Maze.",
    example: "Hiding from Indian Joe, Tom and Becky soon lost themselves in the labyrinth of secret underground caves.",
    synonyms: ["Complication"],
    antonyms: []
  },
  {
    id: 311,
    level: 3,
    word: "Levee",
    partOfSpeech: "noun",
    meaning: "Earthen or stone embankment to prevent flooding.",
    example: "As the river rose and threatened to overflow the levee, emergency workers rushed to reinforce the walls with sandbags.",
    synonyms: ["Earthwork"],
    antonyms: []
  },
  {
    id: 312,
    level: 3,
    word: "Levity",
    partOfSpeech: "noun",
    meaning: "Lack of seriousness or steadiness; frivolity.",
    example: "The happy audience strolled back out into the stormy night feeling much levity in comparison to the evening's heavy weather.",
    synonyms: ["Frivolity"],
    antonyms: ["Solemnity"]
  },
  {
    id: 313,
    level: 4,
    word: "Licentious",
    partOfSpeech: "adjective",
    meaning: "Amoral; lewd and lascivious; unrestrained.",
    example: "Don Juan felt no qualms about the immorality of his licentious behavior.",
    synonyms: ["Immoral"],
    antonyms: ["moral"]
  },
  {
    id: 314,
    level: 2,
    word: "Limber",
    partOfSpeech: "adjective",
    meaning: "Flexible",
    example: "Hours of ballet classes kept him limber.",
    synonyms: ["Loose"],
    antonyms: ["Rigid"]
  },
  {
    id: 315,
    level: 4,
    word: "Lissome",
    partOfSpeech: "adjective",
    meaning: "Agile, nimble, or active.",
    example: "",
    synonyms: ["Graceful"],
    antonyms: ["Ungainly"]
  },
  {
    id: 316,
    level: 2,
    word: "Listless",
    partOfSpeech: "adjective",
    meaning: "Lacking in spirit or energy.",
    example: "We had expected her to be full of enthusiasm and were surprised by her listless attitude.",
    synonyms: ["Passive"],
    antonyms: ["Active"]
  },
  {
    id: 317,
    level: 5,
    word: "Litotes",
    partOfSpeech: "noun",
    meaning: "Understatement for emphasis.",
    example: "To say, 'He little realizes,' when we mean that he does not realize at all, is an example of the kind of understatement we call litotes.",
    synonyms: ["Understatement"],
    antonyms: []
  },
  {
    id: 318,
    level: 2,
    word: "Livid",
    partOfSpeech: "adjective",
    meaning: "Lead-colored; black and blue; ashen; enraged.",
    example: "His face was so livid with rage that we were afraid that he might have an attack of apoplexy.",
    synonyms: ["Gloomy", "Furious"],
    antonyms: ["Radiant"]
  },
  {
    id: 319,
    level: 1,
    word: "Lofty",
    partOfSpeech: "adjective",
    meaning: "Of imposing height; extending high in the air",
    example: "It is a small edifice, surrounded by lofty fells and mountains.",
    synonyms: ["High-rise"],
    antonyms: ["Mean"]
  },
  {
    id: 320,
    level: 3,
    word: "Loquacious",
    partOfSpeech: "adjective",
    meaning: "Talking or tending to talk much or freely; talkative; chattering; babbling; garrulous",
    example: "",
    synonyms: ["Talkative"],
    antonyms: ["Silent"]
  },
  {
    id: 321,
    level: 1,
    word: "Lucrative",
    partOfSpeech: "adjective",
    meaning: "Profitable.",
    example: "The public sector oil corporation signed a lucrative deal to exploit gas resources in the neighbouring country.",
    synonyms: ["remunerative", "moneymaking"],
    antonyms: ["unprofitable"]
  },
  {
    id: 322,
    level: 2,
    word: "Lumber",
    partOfSpeech: "noun",
    meaning: "To heap together in disorder; move in a slow, heavy, awkward way",
    example: "We lumbered more than a million acres last year.",
    synonyms: ["Lump"],
    antonyms: ["Glide"]
  },
  {
    id: 323,
    level: 3,
    word: "Lurid",
    partOfSpeech: "adjective",
    meaning: "Wild; sensational; graphic; gruesome",
    example: "Do the lurid cover stories in the Enquirer actually influence people to buy that trashy tabloid?",
    synonyms: ["Shocking and violent", "Sensational"],
    antonyms: ["Dull"]
  },
  {
    id: 324,
    level: 1,
    word: "Lush",
    partOfSpeech: "adjective",
    meaning: "Area that has green and healthy plants",
    example: "The five star hotel had an eye-catching lush at the entrance.",
    synonyms: ["bountiful"],
    antonyms: ["cramped", "parched"]
  },
  {
    id: 325,
    level: 3,
    word: "Macabre",
    partOfSpeech: "adjective",
    meaning: "Including gruesome and horrific details of death and decay",
    example: "",
    synonyms: ["Frightening"],
    antonyms: []
  },
  {
    id: 326,
    level: 4,
    word: "Mendacious",
    partOfSpeech: "adjective",
    meaning: "Not telling the truth; lying",
    example: "The feuding neighbors frequently called the police to report mendacious complaints about each other.",
    synonyms: ["Lying", "Untruthful"],
    antonyms: ["Truthful"]
  },
  {
    id: 327,
    level: 4,
    word: "Miasma",
    partOfSpeech: "noun",
    meaning: "A dangerous, foreboding, or deathlike influence or atmosphere.",
    example: "",
    synonyms: ["Noxious fumes"],
    antonyms: []
  },
  {
    id: 328,
    level: 2,
    word: "Miffed",
    partOfSpeech: "adjective",
    meaning: "Annoyed or offended",
    example: "He is a bit miffed about his bandage which covers his entire front leg.",
    synonyms: ["Irked", "Annoyed"],
    antonyms: ["appease"]
  },
  {
    id: 329,
    level: 1,
    word: "Minuscule",
    partOfSpeech: "adjective",
    meaning: "Very small.",
    example: "A minuscule amount of snow fell.",
    synonyms: ["Tiny"],
    antonyms: ["Huge"]
  },
  {
    id: 330,
    level: 3,
    word: "Misanthrope",
    partOfSpeech: "noun",
    meaning: "A hater of humankind",
    example: "He was labeled a misanthrope by his community after years of his constant disdain and mistrust of everyone.",
    synonyms: ["Man-hater"],
    antonyms: ["Philanthropist"]
  },
  {
    id: 331,
    level: 2,
    word: "Misappropriate",
    partOfSpeech: "verb",
    meaning: "Accumulate through unfair means",
    example: "The official was suspended for misappropriating public funds.",
    synonyms: ["embezzle"],
    antonyms: ["appropriate"]
  },
  {
    id: 332,
    level: 1,
    word: "Miscellaneous",
    partOfSpeech: "adjective",
    meaning: "Consisting of a mixture of various disconnected things.",
    example: "Miscellaneous items were discussed at the meeting.",
    synonyms: ["discrete", "varied"],
    antonyms: ["classified", "arranged"]
  },
  {
    id: 333,
    level: 2,
    word: "Mitigate",
    partOfSpeech: "verb",
    meaning: "To make an offense or crime less serious or more excusable; to make something less harsh, severe, or violent",
    example: "In an attempt to mitigate the pain of a headache, I took some medicine on my way to work.",
    synonyms: ["Alleviate"],
    antonyms: ["Aggravate"]
  },
  {
    id: 334,
    level: 3,
    word: "Mollify",
    partOfSpeech: "verb",
    meaning: "To calm or soothe somebody who is angry or upset; to make something less intense or severe",
    example: "The frightened child attempted to mollify his angry mother by giving her a big hug.",
    synonyms: ["Appease"],
    antonyms: ["Enrage"]
  },
  {
    id: 335,
    level: 2,
    word: "Monotheism",
    partOfSpeech: "noun",
    meaning: "The doctrine or belief that there is only one god.",
    example: "The plague narrative is reading back a pure monotheism into the account which was not there at the time of the plagues.",
    synonyms: ["Belief in one god"],
    antonyms: []
  },
  {
    id: 336,
    level: 2,
    word: "Moratorium",
    partOfSpeech: "noun",
    meaning: "A suspension of activity",
    example: "I want to declare a moratorium on further words.",
    synonyms: ["Delay"],
    antonyms: []
  },
  {
    id: 337,
    level: 2,
    word: "Morbid",
    partOfSpeech: "adjective",
    meaning: "Given to unwholesome thought; moody; characteristic of disease.",
    example: "People who come to disaster sites just to peer at the grisly wreckage are indulging their morbid curiosity.",
    synonyms: ["Diseased"],
    antonyms: ["Happy"]
  },
  {
    id: 338,
    level: 4,
    word: "Mordant",
    partOfSpeech: "noun",
    meaning: "Biting and caustic in thought, manner, or style",
    example: "He was a good speaker, lucid in his lectures, persuasive in conversation; and he had a mordant wit.",
    synonyms: ["Trenchant", "Sarcastic"],
    antonyms: ["Gentle"]
  },
  {
    id: 339,
    level: 2,
    word: "Morose",
    partOfSpeech: "adjective",
    meaning: "Ill-humored; sullen; melancholy.",
    example: "Forced to take early retirement, Bill acted morose for months; then, all of a sudden, he shook off his gloom and was his usual cheerful self.",
    synonyms: ["Sullen", "Gloomy"],
    antonyms: ["Friendly"]
  },
  {
    id: 340,
    level: 2,
    word: "Mundane",
    partOfSpeech: "adjective",
    meaning: "Worldly as opposed to spiritual; everyday. Uninterested in philosophical or spiritual discussions",
    example: "Tom talked only of mundane matters such as the daily weather forecast or the latest basketball results.",
    synonyms: ["Ordinary"],
    antonyms: ["Heavenly"]
  },
  {
    id: 341,
    level: 1,
    word: "Nostalgia",
    partOfSpeech: "noun",
    meaning: "Homesickness; longing for the past.",
    example: "My grandfather seldom spoke of life in the old country; he had little patience with nostalgia.",
    synonyms: ["Fond memories"],
    antonyms: []
  },
  {
    id: 342,
    level: 4,
    word: "Nostrum",
    partOfSpeech: "noun",
    meaning: "Questionable medicine.",
    example: "No quack selling nostrums is going to cheat me.",
    synonyms: ["Cure"],
    antonyms: []
  },
  {
    id: 343,
    level: 5,
    word: "Nugatory",
    partOfSpeech: "adjective",
    meaning: "Futile; worthless",
    example: "This agreement is nugatory for no court will enforce it.",
    synonyms: ["Worthless"],
    antonyms: []
  },
  {
    id: 344,
    level: 4,
    word: "Obdurate",
    partOfSpeech: "adjective",
    meaning: "Not easily persuaded or influenced; not influenced by emotions, especially not inclined to feel sympathy or pity",
    example: "He was obdurate in his refusal to listen to our complaints.",
    synonyms: ["Obstinate"],
    antonyms: ["yielding"]
  },
  {
    id: 345,
    level: 3,
    word: "Obfuscate",
    partOfSpeech: "verb",
    meaning: "To make something obscure or unclear, especially by making it unnecessarily complicated; to make somebody confused",
    example: "The illusionist was obfuscating because he did amazing tricks that nobody had ever seen.",
    synonyms: ["Confuse"],
    antonyms: ["Clarify"]
  },
  {
    id: 346,
    level: 2,
    word: "Obliterate",
    partOfSpeech: "verb",
    meaning: "To destroy something so that nothing remains; to erase or obscure something completely, leaving no trace",
    example: "The bomb was designed to obliterate the shielding around a bunker.",
    synonyms: ["Eradicate", "Blot out"],
    antonyms: ["construct"]
  },
  {
    id: 347,
    level: 5,
    word: "Obloquy",
    partOfSpeech: "noun",
    meaning: "Statements that severely criticize or defame somebody; a state of disgrace brought about by being defamed",
    example: "I resent the obloquy that you are casting upon my reputation.",
    synonyms: ["Humiliation", "Defamation", "Verbal abuse"],
    antonyms: ["Praise"]
  },
  {
    id: 348,
    level: 2,
    word: "Obnoxious",
    partOfSpeech: "adjective",
    meaning: "Very offensive and unpleasant",
    example: "Her attitude towards the guests at her birthday party was obnoxious to say the least.",
    synonyms: ["Repugnant"],
    antonyms: ["Nice"]
  },
  {
    id: 349,
    level: 1,
    word: "Obscure",
    partOfSpeech: "adjective",
    meaning: "Difficult to understand because of not being fully or clearly expressed; not able to be seen or heard distinctly",
    example: "Its outlines are obscure, but the object seems roughly cigar-shaped.",
    synonyms: ["Vague", "indistinct"],
    antonyms: ["Obvious", "Well known", "Clear"]
  },
  {
    id: 350,
    level: 4,
    word: "Obsequious",
    partOfSpeech: "adjective",
    meaning: "Excessively eager to please or obey",
    example: "Nothing irritated her more than an excessively obsequious waiter or a fawning salesclerk.",
    synonyms: ["Flattering"],
    antonyms: ["Assertive", "Supercilious", "Offensive"]
  },
  {
    id: 351,
    level: 4,
    word: "Obstreperous",
    partOfSpeech: "adjective",
    meaning: "Boisterous; noisy.",
    example: "What do you do when an obstreperous horde of drunken policemen carouses through your hotel?",
    synonyms: ["Defiant", "Unruly"],
    antonyms: ["Quiet", "calm"]
  },
  {
    id: 352,
    level: 3,
    word: "Obtuse",
    partOfSpeech: "adjective",
    meaning: "Slow to understand or perceive something; not sharp or pointed",
    example: "What can you do with somebody who's so obtuse that he can't even tell that you're insulting him?",
    synonyms: ["Thickheaded"],
    antonyms: ["Intelligent", "Shrewd"]
  },
  {
    id: 353,
    level: 4,
    word: "Obviate",
    partOfSpeech: "verb",
    meaning: "To make something unnecessary; to anticipate and so avoid something",
    example: "",
    synonyms: ["Avert", "To remove a difficulty"],
    antonyms: []
  },
  {
    id: 354,
    level: 2,
    word: "Ostracize",
    partOfSpeech: "verb",
    meaning: "To banish or exclude somebody from society or from a particular group, either formally or informally",
    example: "She was ostracized by all her former friends.",
    synonyms: ["Snub", "Cut off"],
    antonyms: ["Include"]
  },
  {
    id: 355,
    level: 2,
    word: "Overt",
    partOfSpeech: "adjective",
    meaning: "To be explicit",
    example: "His critics found in his overt statements some hidden designs.",
    synonyms: ["manifest"],
    antonyms: ["covert", "conceal"]
  },
  {
    id: 356,
    level: 4,
    word: "Overweening",
    partOfSpeech: "adjective",
    meaning: "Intolerably arrogant or conceited",
    example: "His overweening pride in his accomplishments was not justified.",
    synonyms: ["Arrogant"],
    antonyms: ["Humble"]
  },
  {
    id: 357,
    level: 4,
    word: "Paean",
    partOfSpeech: "noun",
    meaning: "A written, spoken, or musical expression of enthusiastic praise or rapturous joy",
    example: "After the horrific war was over, the bards sang a paean to show triumph.",
    synonyms: ["praise"],
    antonyms: []
  },
  {
    id: 358,
    level: 4,
    word: "Palliate",
    partOfSpeech: "verb",
    meaning: "To reduce the intensity or severity of something; to make an offense seem less serious by providing excuses",
    example: "The medical staff used strong narcotics to palliate the terminally ill patient's pain.",
    synonyms: ["Alleviate"],
    antonyms: ["Aggravate"]
  },
  {
    id: 359,
    level: 2,
    word: "Palpable",
    partOfSpeech: "adjective",
    meaning: "So intense as to be almost able to be felt physically; obvious or easily observed",
    example: "The tension in the room was palpable as we waited for the results to be announced.",
    synonyms: ["Conspicuous"],
    antonyms: ["Imaginary"]
  },
  {
    id: 360,
    level: 2,
    word: "Pandemonium",
    partOfSpeech: "noun",
    meaning: "Hell, or any place of chaos or torment; a place or situation that is noisy and chaotic",
    example: "Pandemonium broke out in the ladies' sewing circle as the poor little mouse ran.",
    synonyms: ["Wild and noisy disorder"],
    antonyms: ["Order", "Peace", "Calm"]
  },
  {
    id: 361,
    level: 1,
    word: "Paranoia",
    partOfSpeech: "noun",
    meaning: "Extreme and unreasonable suspicion of other people and their motives",
    example: "It isn't necessarily paranoia if they're really out to get you.",
    synonyms: ["Delusion"],
    antonyms: ["Reality"]
  },
  {
    id: 362,
    level: 3,
    word: "Pariah",
    partOfSpeech: "noun",
    meaning: "Somebody who is despised and avoided",
    example: "The strange boy was viewed as a social pariah by his entire student body.",
    synonyms: ["Exile"],
    antonyms: ["Admire"]
  },
  {
    id: 363,
    level: 3,
    word: "Parochial",
    partOfSpeech: "adjective",
    meaning: "Concerned only with narrow local concerns without any regard for more general or wider issues",
    example: "The parochial remarks of the politician received condemnation.",
    synonyms: ["bigoted", "Narrow-minded"],
    antonyms: ["broad-minded", "Open-minded"]
  },
  {
    id: 364,
    level: 4,
    word: "Paroxysm",
    partOfSpeech: "adjective",
    meaning: "A sudden and uncontrollable expression of emotion",
    example: "She had a paroxysm of fear when she saw the rag in the dark and thought it was a rat.",
    synonyms: ["Convulsion"],
    antonyms: []
  },
  {
    id: 365,
    level: 4,
    word: "Parsimonious",
    partOfSpeech: "adjective",
    meaning: "Extremely frugal or ungenerous",
    example: "The rich man was parsimonious with his wealth.",
    synonyms: ["Thrifty"],
    antonyms: ["Extravagant"]
  },
  {
    id: 366,
    level: 3,
    word: "Perfunctory",
    partOfSpeech: "adjective",
    meaning: "Done as a matter of duty or custom, without thought, attention, or genuine feeling; done hastily or superficially",
    example: "The operator answered the call with a perfunctory greeting.",
    synonyms: ["Token"],
    antonyms: ["Thoughtful"]
  },
  {
    id: 367,
    level: 5,
    word: "Perigee",
    partOfSpeech: "noun",
    meaning: "The point in the orbit of a satellite, moon, or planet at which it comes nearest to the object it is orbiting",
    example: "The moon seems slightly larger in January of each year during its perigee.",
    synonyms: ["Nearest"],
    antonyms: ["Farthest"]
  },
  {
    id: 368,
    level: 3,
    word: "Pernicious",
    partOfSpeech: "adjective",
    meaning: "Causing great harm, destruction, or death; wicked or meaning to cause harm",
    example: "The storm was very pernicious in strength.",
    synonyms: ["Destructive"],
    antonyms: ["Harmless", "Beneficial"]
  },
  {
    id: 369,
    level: 1,
    word: "Perpetual",
    partOfSpeech: "adjective",
    meaning: "Lasting for an indefinitely long time; occurring over and over",
    example: "He agreed to become perpetual Patron and made a gift of Rs.1000000 to the building fund.",
    synonyms: ["Everlasting", "constant", "continual"],
    antonyms: ["Temporary", "ephemeral"]
  },
  {
    id: 370,
    level: 3,
    word: "Pernickety",
    partOfSpeech: "adjective",
    meaning: "Overly attentive to detail and trivia; snobbish in terms of choice",
    example: "There is a fine line between feeding a child properly and becoming persnickety about the exact feed.",
    synonyms: ["Fussy"],
    antonyms: ["Easy"]
  },
  {
    id: 371,
    level: 2,
    word: "Perplex",
    partOfSpeech: "verb",
    meaning: "To puzzle or confuse somebody, especially causing doubt; to make something overly complicated",
    example: "Your question is not difficult enough to perplex me.",
    synonyms: ["Confound"],
    antonyms: ["Clarity"]
  },
  {
    id: 372,
    level: 5,
    word: "Perspicuity",
    partOfSpeech: "noun",
    meaning: "The quality of being perspicuous, self-expression, lucidity, eloquence",
    example: "Her strong interpersonal skills and keen sense of perspicuity make her an irreplaceable asset to the interview team.",
    synonyms: ["Clarity"],
    antonyms: ["vagueness"]
  },
  {
    id: 373,
    level: 1,
    word: "Persuasive",
    partOfSpeech: "adjective",
    meaning: "Having the ability to persuade people or the effect of persuading them",
    example: "The salesperson was very persuasive in their sales pitch and I ended up purchasing two new cell phones.",
    synonyms: ["Convincing"],
    antonyms: ["Unconvincing"]
  },
  {
    id: 374,
    level: 4,
    word: "Pertinacious",
    partOfSpeech: "adjective",
    meaning: "Determinedly resolute in purpose, belief, or action",
    example: "The pertinacious doctor refused to accept the judgment of a younger doctor when he himself had become the patient.",
    synonyms: ["Determined"],
    antonyms: ["Malleable"]
  },
  {
    id: 375,
    level: 2,
    word: "Pertinent",
    partOfSpeech: "adjective",
    meaning: "Relating directly to the subject being considered",
    example: "This issue is pertinent to their livelihood concerns.",
    synonyms: ["relevant", "apposite"],
    antonyms: ["insensible"]
  },
  {
    id: 376,
    level: 2,
    word: "Pervasive",
    partOfSpeech: "adjective",
    meaning: "Spreading widely or present throughout something",
    example: "The pervasive odour of garlic spread through the house.",
    synonyms: ["Insidious"],
    antonyms: ["Contained"]
  },
  {
    id: 377,
    level: 5,
    word: "Pettifogging",
    partOfSpeech: "adjective",
    meaning: "Petty or trivial; quibbling or fussing over trivial matters",
    example: "Pettifogging colleagues bring disaster to the company.",
    synonyms: ["Bicker"],
    antonyms: ["Agree"]
  },
  {
    id: 378,
    level: 2,
    word: "Philanthropy",
    partOfSpeech: "noun",
    meaning: "A desire to improve the material, social, and spiritual welfare of humanity, especially through charitable activities",
    example: "",
    synonyms: ["Charity", "Benevolence"],
    antonyms: []
  },
  {
    id: 379,
    level: 1,
    word: "Ponder",
    partOfSpeech: "verb",
    meaning: "To think about something carefully over a period of time",
    example: "Sometimes I ponder the meaning of life.",
    synonyms: ["Contemplate"],
    antonyms: ["ignore"]
  },
  {
    id: 380,
    level: 3,
    word: "Pontificate",
    partOfSpeech: "verb",
    meaning: "To speak about something in a knowing and self-important way, especially when not qualified to do so",
    example: "My husband loves to pontificate on any subject, regardless of whether or not he knows what he's talking about.",
    synonyms: ["Preach"],
    antonyms: []
  },
  {
    id: 381,
    level: 4,
    word: "Portentous",
    partOfSpeech: "adjective",
    meaning: "Too serious and trying to be very important; ominous",
    example: "The problem with the book is that it sometimes descends into portentous philosophizing.",
    synonyms: ["ominous", "appalling"],
    antonyms: ["pleasant"]
  },
  {
    id: 382,
    level: 2,
    word: "Precarious",
    partOfSpeech: "adjective",
    meaning: "Uncertain; risky",
    example: "Saying the stock was currently overpriced and would be a precarious investment, the broker advised her client against purchasing it.",
    synonyms: ["Critical", "hazardous"],
    antonyms: ["Safe", "Comfortable"]
  },
  {
    id: 383,
    level: 3,
    word: "Precipitate",
    partOfSpeech: "adjective",
    meaning: "Rash; premature; hasty",
    example: "I had enough sense to keep myself from quitting a job in such a precipitate fashion.",
    synonyms: ["Impulsive"],
    antonyms: ["Considered"]
  },
  {
    id: 384,
    level: 2,
    word: "Precursor",
    partOfSpeech: "noun",
    meaning: "Somebody or something that comes before, and is often considered to lead to the development of, another person or thing",
    example: "Uncontrolled high blood pressure is often a precursor to heart disease or stroke.",
    synonyms: ["Predecessor"],
    antonyms: ["Successor"]
  },
  {
    id: 385,
    level: 3,
    word: "Predilection",
    partOfSpeech: "noun",
    meaning: "A special liking or preference for something",
    example: "He has predilection for collecting stamps.",
    synonyms: ["Fondness"],
    antonyms: ["aversion", "Antipathy"]
  },
  {
    id: 386,
    level: 3,
    word: "Preen",
    partOfSpeech: "verb",
    meaning: "Make oneself tidy in appearance; feel self-satisfaction.",
    example: "As Kitty preened before the mirror, carefully smoothing her shining hair, she couldn't help preening herself on her good looks.",
    synonyms: ["Groom"],
    antonyms: ["deprecate"]
  },
  {
    id: 387,
    level: 4,
    word: "Prepossessing",
    partOfSpeech: "adjective",
    meaning: "Interesting and noticeable; attractive",
    example: "He wasn't a very prepossessing sort of person.",
    synonyms: ["attractive"],
    antonyms: ["repulsive"]
  },
  {
    id: 388,
    level: 2,
    word: "Preposterous",
    partOfSpeech: "adjective",
    meaning: "Going very much against what is thought to be sensible or reasonable",
    example: "I know homeopathy sounds preposterous in its basic concept.",
    synonyms: ["Absurd"],
    antonyms: ["Sensible"]
  },
  {
    id: 389,
    level: 3,
    word: "Prescient",
    partOfSpeech: "adjective",
    meaning: "Having or showing knowledge of actions or events before they take place",
    example: "My mother taught me that being prescient when choosing who to trust or have as a friend was an important social skill to have.",
    synonyms: ["Prophetic"],
    antonyms: []
  },
  {
    id: 390,
    level: 2,
    word: "Presumptuous",
    partOfSpeech: "adjective",
    meaning: "Inconsiderate, disrespectful, or overconfident, especially in doing something when not entitled or qualified to do it",
    example: "The woman was presumptuous when talking to her future employer.",
    synonyms: ["Conceited"],
    antonyms: ["Modest"]
  },
  {
    id: 391,
    level: 2,
    word: "Pretentious",
    partOfSpeech: "adjective",
    meaning: "Acting as though more important or special than is warranted, or appearing to have an unrealistically high self-image",
    example: "Celebrities often suffer from inflated egos and live pretentious lives.",
    synonyms: ["Pompous"],
    antonyms: ["Humble"]
  },
  {
    id: 392,
    level: 4,
    word: "Prevaricate",
    partOfSpeech: "verb",
    meaning: "To avoid giving a direct and honest answer or opinion",
    example: "",
    synonyms: ["Evade", "Equivocate"],
    antonyms: []
  },
  {
    id: 393,
    level: 3,
    word: "Prophylactic",
    partOfSpeech: "noun",
    meaning: "Intended to prevent disease",
    example: "You should seek medical advice on the best malarial prophylactics to take for the areas you will be visiting.",
    synonyms: ["Preventive"],
    antonyms: []
  },
  {
    id: 394,
    level: 4,
    word: "Propinquity",
    partOfSpeech: "noun",
    meaning: "Nearness in space, time, or relationship",
    example: "I have become an avid reader due to library's propinquity to my home.",
    synonyms: ["Proximity"],
    antonyms: ["Remoteness"]
  },
  {
    id: 395,
    level: 4,
    word: "Propitiate",
    partOfSpeech: "verb",
    meaning: "Appease; win or regain the favor of",
    example: "The natives offered sacrifices to propitiate the gods.",
    synonyms: ["Appease"],
    antonyms: ["Arouse"]
  },
  {
    id: 396,
    level: 3,
    word: "Propitious",
    partOfSpeech: "adjective",
    meaning: "Favorable and likely to lead to success; kindly disposed or gracious",
    example: "It is when fortune is the most propitious that she is least to be trusted.",
    synonyms: ["Auspicious", "Favourable"],
    antonyms: ["Unfavourable"]
  },
  {
    id: 397,
    level: 3,
    word: "Prosaic",
    partOfSpeech: "adjective",
    meaning: "Not having any features that are interesting or imaginative",
    example: "The teacher's speech was prosaic and uninspiring.",
    synonyms: ["Uninspiring"],
    antonyms: ["imaginative"]
  },
  {
    id: 398,
    level: 3,
    word: "Protract",
    partOfSpeech: "verb",
    meaning: "To make something last longer",
    example: "My mom says that I protract my bedtime routine by taking a long time to get ready for bed.",
    synonyms: ["Prolong"],
    antonyms: ["shorten", "To cut short"]
  },
  {
    id: 399,
    level: 2,
    word: "Provincial",
    partOfSpeech: "adjective",
    meaning: "Having or showing the manners, viewpoints, etc., considered characteristic of unsophisticated inhabitants of a province; narrow or illiberal",
    example: "Ramu's outlook is very childish and provincial.",
    synonyms: ["rustic"],
    antonyms: ["sophisticated"]
  },
  {
    id: 400,
    level: 4,
    word: "Puerile",
    partOfSpeech: "adjective",
    meaning: "Childish",
    example: "His puerile pranks sometimes offended his more mature friends.",
    synonyms: ["Childish"],
    antonyms: ["adult", "Matured"]
  },
  {
    id: 401,
    level: 5,
    word: "Puissant",
    partOfSpeech: "adjective",
    meaning: "Powerful; strong; potent",
    example: "We must keep his friendship for he will make a puissant ally.",
    synonyms: ["Potent", "Powerful"],
    antonyms: ["weak"]
  },
  {
    id: 402,
    level: 4,
    word: "Putative",
    partOfSpeech: "adjective",
    meaning: "Supposed; reputed.",
    example: "Although there are some doubts, the putative author of this work is Massinger.",
    synonyms: ["Purport"],
    antonyms: ["undisputed"]
  },
  {
    id: 403,
    level: 3,
    word: "Quagmire",
    partOfSpeech: "noun",
    meaning: "Soft, wet, boggy land; complex or dangerous situation from which it is difficult to free oneself.",
    example: "Up to her knees in mud, Myra wondered how on earth she was going to extricate herself from this quagmire.",
    synonyms: ["Whirlpool", "Bog"],
    antonyms: ["success"]
  },
  {
    id: 404,
    level: 2,
    word: "Quaint",
    partOfSpeech: "adjective",
    meaning: "To appear rather strange though old",
    example: "That quaint cartoon character still lingers in our memories.",
    synonyms: ["nostalgia"],
    antonyms: ["usual"]
  },
  {
    id: 405,
    level: 2,
    word: "Quake",
    partOfSpeech: "verb",
    meaning: "To shake or tremble from cold, weakness, fear, anger, or the like",
    example: "He spoke boldly even though his legs were quaking.",
    synonyms: ["fluctuate", "Tremble"],
    antonyms: ["be still"]
  },
  {
    id: 406,
    level: 2,
    word: "Quash",
    partOfSpeech: "verb",
    meaning: "Subdue; crush; squash.",
    example: "The authorities acted quickly to quash the student rebellion, sending in tanks to cow the demonstrators.",
    synonyms: ["suppress"],
    antonyms: ["aid"]
  },
  {
    id: 407,
    level: 1,
    word: "Queasy",
    partOfSpeech: "adjective",
    meaning: "Feeling ill in the stomach, as if on the point of vomiting; easily made to feel nauseated",
    example: "I was very queasy after riding the loopy roller coaster.",
    synonyms: ["Easily upset", "Nauseated"],
    antonyms: ["Well"]
  },
  {
    id: 408,
    level: 2,
    word: "Queer",
    partOfSpeech: "adjective",
    meaning: "Strange or odd from a conventional viewpoint; unusually different; singular",
    example: "",
    synonyms: ["atypical"],
    antonyms: []
  },
  {
    id: 409,
    level: 2,
    word: "Ramification",
    partOfSpeech: "noun",
    meaning: "A complex or unwelcome consequence of an action or event",
    example: "One ramification of the change in programming is that fewer students are allowed time in the gymnasium.",
    synonyms: ["Consequence"],
    antonyms: []
  },
  {
    id: 410,
    level: 2,
    word: "Rapport",
    partOfSpeech: "noun",
    meaning: "Emotional closeness; harmony, in team teaching",
    example: "It is important that all teachers in the group have good rapport with one another.",
    synonyms: ["Harmonious accord"],
    antonyms: ["unfriendliness"]
  },
  {
    id: 411,
    level: 4,
    word: "Rarefied",
    partOfSpeech: "adjective",
    meaning: "Made less dense (of a gas).",
    example: "The mountain climbers had difficulty breathing in the rarefied atmosphere.",
    synonyms: ["private", "Thin"],
    antonyms: ["commonplace"]
  },
  {
    id: 412,
    level: 3,
    word: "Raucous",
    partOfSpeech: "adjective",
    meaning: "Harsh and shrill; disorderly and boisterous.",
    example: "The raucous crowd of New Year's Eve revelers grew progressively noisier as midnight drew near.",
    synonyms: ["Acute", "Harsh"],
    antonyms: ["mellifluous"]
  },
  {
    id: 413,
    level: 2,
    word: "Raze",
    partOfSpeech: "verb",
    meaning: "Destroy completely.",
    example: "To raze a building is to tear it down.",
    synonyms: ["Tear down"],
    antonyms: ["construct"]
  },
  {
    id: 414,
    level: 2,
    word: "Rebuke",
    partOfSpeech: "verb",
    meaning: "To express sharp, stern disapproval of; reprove; reprimand.",
    example: "Secret love is not so good as open rebuke.",
    synonyms: ["admonition"],
    antonyms: ["praise"]
  },
  {
    id: 415,
    level: 4,
    word: "Recalcitrant",
    partOfSpeech: "adjective",
    meaning: "Obstinately stubborn; determined to resist authority; unruly.",
    example: "Which animal do you think is more recalcitrant, a pig or a mule?",
    synonyms: ["contrary"],
    antonyms: ["passive"]
  },
  {
    id: 416,
    level: 3,
    word: "Recant",
    partOfSpeech: "verb",
    meaning: "Disclaim or disavow; retract a previous statement; openly confess error.",
    example: "Hoping to make Joan of Arc recant her sworn testimony, her English captors tried to convince her that her visions had been sent to her by the Devil.",
    synonyms: ["abrogate"],
    antonyms: ["confirm"]
  },
  {
    id: 417,
    level: 2,
    word: "Recapitulate",
    partOfSpeech: "verb",
    meaning: "Summarize.",
    example: "Let us recapitulate what has been said thus far before going ahead.",
    synonyms: ["Recap"],
    antonyms: ["Take back"]
  },
  {
    id: 418,
    level: 1,
    word: "Reckless",
    partOfSpeech: "adjective",
    meaning: "Doing things irresponsibly",
    example: "His reckless driving cost him his limbs.",
    synonyms: ["careless"],
    antonyms: ["careful"]
  },
  {
    id: 419,
    level: 2,
    word: "Recluse",
    partOfSpeech: "noun",
    meaning: "Hermit; loner.",
    example: "Miss Emily became a recluse; she shut herself away in her empty mansion and refused to see another living soul.",
    synonyms: ["Withdrawn"],
    antonyms: ["Social person", "Gregarious"]
  },
  {
    id: 420,
    level: 4,
    word: "Recondite",
    partOfSpeech: "adjective",
    meaning: "Abstruse; profound; secret.",
    example: "He read many recondite books in order to obtain the material for his scholarly thesis.",
    synonyms: ["abstruse"],
    antonyms: ["Easily comprehensible"]
  },
  {
    id: 421,
    level: 2,
    word: "Recuperate",
    partOfSpeech: "verb",
    meaning: "Recover.",
    example: "The doctors were worried because the patient did not recuperate as rapidly as they had expected.",
    synonyms: ["Recover"],
    antonyms: ["decline"]
  },
  {
    id: 422,
    level: 1,
    word: "Refurbished",
    partOfSpeech: "verb",
    meaning: "To bring something back to a cleaner, brighter, or more functional state",
    example: "The cottage has a light and airy feel and has been beautifully refurbished in a modern cottage style.",
    synonyms: ["Renovate"],
    antonyms: ["Destroy"]
  },
  {
    id: 423,
    level: 2,
    word: "Refute",
    partOfSpeech: "verb",
    meaning: "Disprove.",
    example: "The defense called several respectable witnesses who were able to refute the lying testimony of the prosecution's sole witness.",
    synonyms: ["Counter"],
    antonyms: ["Prove"]
  },
  {
    id: 424,
    level: 2,
    word: "Relinquish",
    partOfSpeech: "verb",
    meaning: "Give up something with reluctance; yield.",
    example: "Once you get used to fringe benefits like expense-account meals and a company car, it's very hard to relinquish them.",
    synonyms: ["Abandon"],
    antonyms: ["Assume"]
  },
  {
    id: 425,
    level: 3,
    word: "Reticence",
    partOfSpeech: "noun",
    meaning: "The quality of being reticent; reserve",
    example: "His reticence made him lonely and a less friendly person.",
    synonyms: ["Reserve"],
    antonyms: ["Openness"]
  },
  {
    id: 426,
    level: 3,
    word: "Reticent",
    partOfSpeech: "adjective",
    meaning: "Reserved; uncommunicative; inclined to silence.",
    example: "Fearing his competitors might get advance word about his plans from talkative staff members, Hughes preferred reticent employees to loquacious ones.",
    synonyms: ["hesitant"],
    antonyms: ["unrestrained"]
  },
  {
    id: 427,
    level: 1,
    word: "Retreat",
    partOfSpeech: "noun",
    meaning: "To depart from a position",
    example: "The enemy army retreated after facing heavy losses.",
    synonyms: ["withdraw"],
    antonyms: ["advance"]
  },
  {
    id: 428,
    level: 2,
    word: "Retribution",
    partOfSpeech: "noun",
    meaning: "Vengeance; compensation; punishment for offenses.",
    example: "The evangelist maintained that an angry deity would exact retribution from the sinners.",
    synonyms: ["Compensation"],
    antonyms: []
  },
  {
    id: 429,
    level: 3,
    word: "Retrograde",
    partOfSpeech: "adjective",
    meaning: "Moving backward in space or time; worsening or returning to an earlier worse condition",
    example: "Venus' motion is retrograde in relation to the Earth's.",
    synonyms: ["Retrospective"],
    antonyms: ["progressing"]
  },
  {
    id: 430,
    level: 2,
    word: "Reverent",
    partOfSpeech: "adjective",
    meaning: "Feeling or expressing profound respect or awe",
    example: "The root of my spirituality is reverence for nature.",
    synonyms: ["Reverential"],
    antonyms: ["Irreverent"]
  },
  {
    id: 431,
    level: 2,
    word: "Rhetorical",
    partOfSpeech: "adjective",
    meaning: "Used for, belonging to, or concerned with mere style or effect.",
    example: "He was being rhetoric at the game and so we all acted stupid.",
    synonyms: ["eloquent"],
    antonyms: ["concise"]
  },
  {
    id: 432,
    level: 2,
    word: "Ricochet",
    partOfSpeech: "noun",
    meaning: "The motion of an object or a projectile in rebounding or deflecting one or more times from a surface",
    example: "The bullet missed the intended target but it glanced off a lamp post and the ricochet killed an innocent passer by.",
    synonyms: ["deflect"],
    antonyms: []
  },
  {
    id: 433,
    level: 3,
    word: "Rife",
    partOfSpeech: "adjective",
    meaning: "Found widely or frequently; full of something undesirable",
    example: "As per newspaper reports, Commonwealth Games Organization Committee is an establishment rife with corruption.",
    synonyms: ["Widespread"],
    antonyms: ["Scant"]
  },
  {
    id: 434,
    level: 1,
    word: "Rigorous",
    partOfSpeech: "adjective",
    meaning: "Very strict and stringent norms.",
    example: "The rigorous norms introduced by the principal made learning unenjoyable.",
    synonyms: ["exact", "inflexible"],
    antonyms: ["lenient"]
  },
  {
    id: 435,
    level: 3,
    word: "Rosette",
    partOfSpeech: "noun",
    meaning: "A carved or painted ornament resembling the open flower of a rose; a circular badge made from gathered loops of ribbon",
    example: "She was awarded the rosette for the best girl riding a pony.",
    synonyms: ["Badge"],
    antonyms: []
  },
  {
    id: 436,
    level: 3,
    word: "Rotund",
    partOfSpeech: "adjective",
    meaning: "Having a rounded body shape and, usually, a greater body weight than is advisable; having a full, rich sound",
    example: "His rotund body could not fit through the door.",
    synonyms: ["Fat"],
    antonyms: ["Slim"]
  },
  {
    id: 437,
    level: 4,
    word: "Rotundity",
    partOfSpeech: "adjective",
    meaning: "Having a rounded body shape and, usually, a greater body weight than is advisable",
    example: "His rotund body could not fit through the door.",
    synonyms: ["Roundness"],
    antonyms: ["Slimness"]
  },
  {
    id: 438,
    level: 3,
    word: "Rueful",
    partOfSpeech: "adjective",
    meaning: "Feeling, showing, or causing regret; causing people to feel pity",
    example: "'Okay Grandpa, you caught me out,' admitted the boy, with a rueful expression on his freckled face.",
    synonyms: ["mournful"],
    antonyms: ["content"]
  },
  {
    id: 439,
    level: 4,
    word: "Scurrilous",
    partOfSpeech: "adjective",
    meaning: "Containing abusive language or defamatory allegations; using or containing coarse, vulgar, or obscene language",
    example: "Vandals tagged the building with scurrilous graffiti.",
    synonyms: ["Scandalous"],
    antonyms: ["decent"]
  },
  {
    id: 440,
    level: 2,
    word: "Sea change",
    partOfSpeech: "noun",
    meaning: "Complete change; path-breaking.",
    example: "The higher education policy witnessed a sea change insofar it emphasized on rigorous academic standards.",
    synonyms: ["upheaval", "transformation"],
    antonyms: ["conservative", "unchanged"]
  },
  {
    id: 441,
    level: 3,
    word: "Secede",
    partOfSpeech: "verb",
    meaning: "To make a formal withdrawal of membership from an organization, state, or alliance",
    example: "One day the Kingdom of Disneyland may want to secede from the USA and establish its own affairs of state.",
    synonyms: ["To withdraw"],
    antonyms: ["Affiliate"]
  },
  {
    id: 442,
    level: 2,
    word: "Secluded",
    partOfSpeech: "adjective",
    meaning: "Cut off from other places and therefore private and quiet; having or involving little or no contact with others",
    example: "Facilities at the resort is in a totally secluded setting, surrounded by unspoiled moorland.",
    synonyms: ["Isolated"],
    antonyms: ["Public"]
  },
  {
    id: 443,
    level: 4,
    word: "Sedulous",
    partOfSpeech: "adjective",
    meaning: "Working with great zeal and persistence; carried out with great care, concentration, and commitment",
    example: "The sedulous landscaper refused to leave until his work was done, even though it was raining heavily.",
    synonyms: ["Diligent"],
    antonyms: ["indolent", "Lack of steady effort"]
  },
  {
    id: 444,
    level: 5,
    word: "Sequent",
    partOfSpeech: "adjective",
    meaning: "Following as a consequence or result; following one after another",
    example: "We can also speak of a counterexample to a semantic sequent.",
    synonyms: ["Chronological"],
    antonyms: ["Intermittent"]
  },
  {
    id: 445,
    level: 3,
    word: "Sequester",
    partOfSpeech: "verb",
    meaning: "Isolate; retire from public life; segregate. Seclude.",
    example: "To prevent the jurors from hearing news broadcasts about the case, the judge decided to sequester the jury.",
    synonyms: ["hide"],
    antonyms: ["reveal"]
  },
  {
    id: 446,
    level: 1,
    word: "Serene",
    partOfSpeech: "adjective",
    meaning: "Without worry, stress, or disturbance; bright and without clouds",
    example: "When everyone around her were arguing and shouting, Sarla was quiet and serene.",
    synonyms: ["Calm"],
    antonyms: ["Agitated"]
  },
  {
    id: 447,
    level: 3,
    word: "Servile",
    partOfSpeech: "adjective",
    meaning: "Slavish; cringing; constantly fawning on an employer",
    example: "Uriah Heep was a servile creature.",
    synonyms: ["humble"],
    antonyms: ["aggressive"]
  },
  {
    id: 448,
    level: 1,
    word: "Shallow",
    partOfSpeech: "adjective",
    meaning: "Not strong or deep.",
    example: "The shallow argument made by the accused was not accepted by the judge.",
    synonyms: ["hollow"],
    antonyms: ["deep", "thoughtful", "learned"]
  },
  {
    id: 449,
    level: 1,
    word: "Shoddy",
    partOfSpeech: "adjective",
    meaning: "Sham; not genuine; inferior.",
    example: "You will never get the public to buy such shoddy material.",
    synonyms: ["cheesy"],
    antonyms: ["fine"]
  },
  {
    id: 450,
    level: 2,
    word: "Siesta",
    partOfSpeech: "noun",
    meaning: "An early afternoon rest or nap",
    example: "In some parts of Mexico it is customary to take a siesta at four pm.",
    synonyms: ["Snooze"],
    antonyms: []
  },
  {
    id: 451,
    level: 4,
    word: "Sinuous",
    partOfSpeech: "adjective",
    meaning: "Twisting like a snake; winding",
    example: "The sinuous explanation given by the teacher was unconvincing.",
    synonyms: ["winding"],
    antonyms: ["straight"]
  },
  {
    id: 452,
    level: 1,
    word: "Skeptic",
    partOfSpeech: "noun",
    meaning: "A doubter of accepted beliefs",
    example: "The scientific skeptic will not accept anything without evidence.",
    synonyms: ["Disbeliever"],
    antonyms: ["Devotee"]
  },
  {
    id: 453,
    level: 3,
    word: "Splay",
    partOfSpeech: "verb",
    meaning: "Thrust or spread out and apart",
    example: "The conventional dome design has been given a wider splay making it extremely sturdy in high winds.",
    synonyms: ["Spread"],
    antonyms: []
  },
  {
    id: 454,
    level: 3,
    word: "Spleen",
    partOfSpeech: "noun",
    meaning: "Anger or bad temper",
    example: "",
    synonyms: ["Bad temper"],
    antonyms: ["Good humour"]
  },
  {
    id: 455,
    level: 2,
    word: "Sporadic",
    partOfSpeech: "adjective",
    meaning: "Occurring irregularly.",
    example: "Although you can still hear sporadic outbursts of laughter and singing outside, the big Halloween parade has passed.",
    synonyms: ["Occasional", "Irregular"],
    antonyms: ["Continuous", "Regular"]
  },
  {
    id: 456,
    level: 2,
    word: "Spunk",
    partOfSpeech: "noun",
    meaning: "Spiritedness or eager willingness",
    example: "Show some spunk. Get in there and stand up for your rights.",
    synonyms: ["Mettle"],
    antonyms: ["Cowardice", "Timidity"]
  },
  {
    id: 457,
    level: 3,
    word: "Staccato",
    partOfSpeech: "adjective",
    meaning: "Played in an abrupt manner; marked by abrupt, sharp sound.",
    example: "His staccato speech reminded one of the sounds of a machine gun.",
    synonyms: ["Faltering"],
    antonyms: ["legato"]
  },
  {
    id: 458,
    level: 1,
    word: "Stereotyped",
    partOfSpeech: "noun",
    meaning: "An oversimplified standardized image of a person or group",
    example: "She took the role deliberately to keep from getting stereotyped.",
    synonyms: ["Typecast"],
    antonyms: ["original"]
  },
  {
    id: 459,
    level: 1,
    word: "Sterile",
    partOfSpeech: "adjective",
    meaning: "Completely clean and free from dirt; unable to produce offspring",
    example: "The operation must be carried out under sterile conditions.",
    synonyms: ["hygiene"],
    antonyms: ["fertile"]
  },
  {
    id: 460,
    level: 1,
    word: "Stern",
    partOfSpeech: "adjective",
    meaning: "Rigid, strict, and uncompromising; grim, austere, or forbidding in appearance",
    example: "The father had a stern face when confronting his naughty child.",
    synonyms: ["Unyielding"],
    antonyms: ["Easygoing"]
  },
  {
    id: 461,
    level: 3,
    word: "Stint",
    partOfSpeech: "verb",
    meaning: "Be thrifty; set limits.",
    example: "'Spare no expense,' the bride's father said, refusing to stint on the wedding arrangements.",
    synonyms: ["Spell"],
    antonyms: []
  },
  {
    id: 462,
    level: 2,
    word: "Stipulate",
    partOfSpeech: "verb",
    meaning: "Make express conditions, specify.",
    example: "Before agreeing to reduce American military forces in Europe, the president stipulated that NATO teams be allowed to inspect Russian bases.",
    synonyms: ["Particularize"],
    antonyms: ["Imply"]
  },
  {
    id: 463,
    level: 3,
    word: "Stoical",
    partOfSpeech: "adjective",
    meaning: "Somebody who is unemotional, especially somebody who shows patience and endurance during adversity",
    example: "Ruchi is stoical in the face of her mother's death.",
    synonyms: ["Indifferent"],
    antonyms: ["Flinching"]
  },
  {
    id: 464,
    level: 3,
    word: "Stoicism",
    partOfSpeech: "noun",
    meaning: "Impassiveness, patience",
    example: "We look with awe and wonder at the courage they displayed and their stoicism in the face of six long years of conflict.",
    synonyms: ["Indifference"],
    antonyms: ["Cowardice"]
  },
  {
    id: 465,
    level: 3,
    word: "Strafe",
    partOfSpeech: "verb",
    meaning: "To attack a position or troops on the ground with machine-gun or cannon fire from a low-flying aircraft",
    example: "He passed to and fro across ground that was strafed by heavy fire.",
    synonyms: ["Blast"],
    antonyms: []
  },
  {
    id: 466,
    level: 4,
    word: "Suavity",
    partOfSpeech: "noun",
    meaning: "Urbanity; polish.",
    example: "He is particularly good in roles that require suavity and sophistication.",
    synonyms: ["urbanity"],
    antonyms: []
  },
  {
    id: 467,
    level: 2,
    word: "Sublime",
    partOfSpeech: "adjective",
    meaning: "Of elevated nature.",
    example: "The sublime character of the leader won the hearts of many.",
    synonyms: ["exalted"],
    antonyms: ["mean", "average"]
  },
  {
    id: 468,
    level: 2,
    word: "Subpoena",
    partOfSpeech: "noun",
    meaning: "Writ summoning a witness to appear.",
    example: "The prosecutor's office was ready to serve a subpoena on the reluctant witness.",
    synonyms: ["Decree"],
    antonyms: []
  },
  {
    id: 469,
    level: 4,
    word: "Tautology",
    partOfSpeech: "noun",
    meaning: "The redundant repetition of a meaning in a sentence, using different words",
    example: "A good speaker avoids tautology.",
    synonyms: ["Repetition"],
    antonyms: []
  },
  {
    id: 470,
    level: 3,
    word: "Tedium",
    partOfSpeech: "noun",
    meaning: "The quality of being boring, monotonous, too long, or repetitive",
    example: "The tedium of English class caused me to fall asleep in the back of the class.",
    synonyms: ["Dullness"],
    antonyms: ["Liveliness", "Delight"]
  },
  {
    id: 471,
    level: 3,
    word: "Temerity",
    partOfSpeech: "noun",
    meaning: "Reckless confidence that might be offensive; boldness; rashness.",
    example: "Do you have the temerity to argue with me?",
    synonyms: ["boldness"],
    antonyms: ["Reticence", "Humility"]
  },
  {
    id: 472,
    level: 2,
    word: "Tenacious",
    partOfSpeech: "adjective",
    meaning: "Tending to stick firmly to any decision, plan, or opinion without changing or doubting it; difficult to loosen",
    example: "The dog clung onto the bone in a tenacious way.",
    synonyms: ["Resolute"],
    antonyms: ["Irresolute"]
  },
  {
    id: 473,
    level: 4,
    word: "Tendentious",
    partOfSpeech: "adjective",
    meaning: "To favour someone or something; expressing or intending to promote a particular cause or point of view",
    example: "The teacher is tendentious as he unfairly evaluates the paper.",
    synonyms: ["prejudice"],
    antonyms: ["Impartial"]
  },
  {
    id: 474,
    level: 1,
    word: "Tentative",
    partOfSpeech: "adjective",
    meaning: "Likely to have changes before becoming final and complete; said or done in a slow, hesitant, and careful way",
    example: "Mahesh made a tentative draft of the document.",
    synonyms: ["Provisional"],
    antonyms: ["Final"]
  },
  {
    id: 475,
    level: 3,
    word: "Tenuous",
    partOfSpeech: "adjective",
    meaning: "Thin; rare; slim.",
    example: "The allegiance of our allies is held by such tenuous ties that we have little hope they will remain loyal.",
    synonyms: ["Not substantial"],
    antonyms: ["Strong", "Substantial"]
  },
  {
    id: 476,
    level: 3,
    word: "Terse",
    partOfSpeech: "adjective",
    meaning: "Concise; abrupt; pithy.",
    example: "There is a fine line between speech that is terse and to the point and speech that is too abrupt.",
    synonyms: ["Curt"],
    antonyms: ["Detail", "Verbose", "Detailed"]
  },
  {
    id: 477,
    level: 4,
    word: "Thespian",
    partOfSpeech: "noun",
    meaning: "Somebody who acts on the stage; relating to the theater or the profession of acting.",
    example: "My brother is such a thespian because he never cleaned his room even though he said he would clean it two days ago.",
    synonyms: ["Theatrical"],
    antonyms: []
  },
  {
    id: 478,
    level: 2,
    word: "Thwart",
    partOfSpeech: "verb",
    meaning: "To prevent somebody or somebody's plan from being successful",
    example: "The army thwarted the opposing side by invading them unexpectedly.",
    synonyms: ["Opposed"],
    antonyms: ["Supported", "Encourage"]
  },
  {
    id: 479,
    level: 3,
    word: "Timorous",
    partOfSpeech: "adjective",
    meaning: "Nervous and without much confidence",
    example: "He is too timorous to act in the play.",
    synonyms: ["timid", "tremulous"],
    antonyms: ["bold"]
  },
  {
    id: 480,
    level: 2,
    word: "Tirade",
    partOfSpeech: "noun",
    meaning: "A long angry speech, usually of criticism or denunciation",
    example: "Ramu got a tirade from his parents because he didn't do his homework.",
    synonyms: ["Diatribe"],
    antonyms: ["Approval"]
  },
  {
    id: 481,
    level: 3,
    word: "Titillate",
    partOfSpeech: "verb",
    meaning: "To cause a tingling sensation in somebody by touching him or her lightly; excite pleasurably",
    example: "Pole dancing was designed as a means of titillating people.",
    synonyms: ["Rouse"],
    antonyms: []
  },
  {
    id: 482,
    level: 3,
    word: "Torpor",
    partOfSpeech: "noun",
    meaning: "Lack of mental or physical energy",
    example: "The workers moved with extreme torpor under the heat of the blazing sun.",
    synonyms: ["Lethargy"],
    antonyms: ["Vigour"]
  },
  {
    id: 483,
    level: 4,
    word: "Tractable",
    partOfSpeech: "adjective",
    meaning: "Docile; easily managed",
    example: "",
    synonyms: ["Docile", "Manageable"],
    antonyms: ["unmanageable"]
  },
  {
    id: 484,
    level: 3,
    word: "Ubiquitous",
    partOfSpeech: "adjective",
    meaning: "Being everywhere; omnipresent.",
    example: "The Christmas song 'The Little Drummer Boy' seemed ubiquitous; Justin heard the tune everywhere he went.",
    synonyms: ["Present everywhere"],
    antonyms: ["Out of fashion"]
  },
  {
    id: 485,
    level: 3,
    word: "Unbridled",
    partOfSpeech: "adjective",
    meaning: "Violent; uncontrolled; unconstrained",
    example: "She had a sudden fit of unbridled rage.",
    synonyms: ["Uncontrolled"],
    antonyms: ["Contained", "Restrained"]
  },
  {
    id: 486,
    level: 2,
    word: "Uncanny",
    partOfSpeech: "adjective",
    meaning: "Strange; mysterious.",
    example: "You have the uncanny knack of reading my innermost thoughts.",
    synonyms: ["Strange"],
    antonyms: ["usual"]
  },
  {
    id: 487,
    level: 3,
    word: "Unequivocal",
    partOfSpeech: "adjective",
    meaning: "In no uncertain terms; leaving no doubt",
    example: "The activist was unequivocal in sending a message to the authorities to hear the pleas.",
    synonyms: ["categorical", "unmistakable"],
    antonyms: ["vague"]
  },
  {
    id: 488,
    level: 3,
    word: "Unfeigned",
    partOfSpeech: "adjective",
    meaning: "Genuine; real",
    example: "She turned so pale that I am sure her surprise was unfeigned.",
    synonyms: ["Genuine"],
    antonyms: ["pretended"]
  },
  {
    id: 489,
    level: 1,
    word: "Unravel",
    partOfSpeech: "verb",
    meaning: "Disentangle; solve.",
    example: "With equal ease Miss Marple unraveled tangled balls of yarn and baffling murder mysteries.",
    synonyms: ["Unknot"],
    antonyms: []
  },
  {
    id: 490,
    level: 3,
    word: "Unsullied",
    partOfSpeech: "adjective",
    meaning: "Untarnished; not spoiled or made impure",
    example: "I am happy that my reputation is unsullied.",
    synonyms: ["Unblemished"],
    antonyms: ["Tarnished", "Foul"]
  },
  {
    id: 491,
    level: 3,
    word: "Untenable",
    partOfSpeech: "adjective",
    meaning: "Indefensible; not able to be maintained.",
    example: "Wayne is so contrary that, the more untenable a position is, the harder he'll try to defend it.",
    synonyms: ["flawed"],
    antonyms: []
  },
  {
    id: 492,
    level: 2,
    word: "Up the creek",
    partOfSpeech: "adjective",
    meaning: "In very troubling difficulties",
    example: "The families were up the creek when they lost their property in flood damage.",
    synonyms: ["downcast", "dead duck"],
    antonyms: ["facile"]
  },
  {
    id: 493,
    level: 3,
    word: "Usurp",
    partOfSpeech: "verb",
    meaning: "Seize another's power or rank.",
    example: "The revolution ended when the victorious rebel general succeeded in his attempt to usurp the throne.",
    synonyms: ["To seize power or position illegally"],
    antonyms: ["Surrender"]
  },
  {
    id: 494,
    level: 4,
    word: "Vainglorious",
    partOfSpeech: "adjective",
    meaning: "Excessively proud or boastful",
    example: "Vainglorious is an antique word for self promotion, boastfulness in one's self.",
    synonyms: ["Arrogant"],
    antonyms: ["Humble"]
  },
  {
    id: 495,
    level: 3,
    word: "Valedictory",
    partOfSpeech: "adjective",
    meaning: "Pertaining to farewell.",
    example: "I found the valedictory address too long; leave-taking should be brief.",
    synonyms: ["Farewell"],
    antonyms: ["Welcome"]
  },
  {
    id: 496,
    level: 2,
    word: "Valor",
    partOfSpeech: "noun",
    meaning: "Bravery; courage, especially that shown in war or battle",
    example: "He received the Medal of Honor for his valor in battle.",
    synonyms: ["Bravery"],
    antonyms: ["Cowardice"]
  },
  {
    id: 497,
    level: 2,
    word: "Valorous",
    partOfSpeech: "adjective",
    meaning: "Having or showing courage, especially in war or battle",
    example: "By exhibitions of manly and beastly valor, the minds of his subjects were refined and cultured.",
    synonyms: ["Courageous"],
    antonyms: ["Cowardly"]
  },
  {
    id: 498,
    level: 3,
    word: "Vanquish",
    partOfSpeech: "verb",
    meaning: "To defeat an opponent or opposing army in a battle or fight; to prove convincingly superior to somebody in a contest",
    example: "",
    synonyms: ["Defeat", "Conquer"],
    antonyms: []
  },
  {
    id: 499,
    level: 5,
    word: "Viands",
    partOfSpeech: "noun",
    meaning: "Items of food, especially choice dishes",
    example: "The large table in the room was well spread with costly viands.",
    synonyms: ["Food", "Provisions"],
    antonyms: []
  },
  {
    id: 500,
    level: 1,
    word: "Vibrant",
    partOfSpeech: "adjective",
    meaning: "Energetic, exciting and full of enthusiasm",
    example: "He always uses vibrant colours in his paintings.",
    synonyms: ["pulsating"],
    antonyms: ["shabby", "dull", "pale"]
  },
  {
    id: 501,
    level: 3,
    word: "Vicarious",
    partOfSpeech: "adjective",
    meaning: "Experienced through somebody else rather than at first hand; done or endured by somebody as a substitute",
    example: "I liked my children to live my dreams for me in a vicarious manner.",
    synonyms: ["Not experienced personally", "Substitutional"],
    antonyms: ["Direct"]
  },
  {
    id: 502,
    level: 4,
    word: "Vicissitudes",
    partOfSpeech: "noun",
    meaning: "Witness surprising changes; a change of circumstances or fortune, typically one that is unwelcome",
    example: "The great artist's life was full of vicissitudes.",
    synonyms: ["about-face"],
    antonyms: ["stable"]
  },
  {
    id: 503,
    level: 2,
    word: "Vigilance",
    partOfSpeech: "noun",
    meaning: "The condition of being watchful and alert, especially to danger",
    example: "The guards had great vigilance, and paced back and forth in front of the barracks.",
    synonyms: ["watchfulness"],
    antonyms: ["Callous"]
  },
  {
    id: 504,
    level: 3,
    word: "Vilify",
    partOfSpeech: "verb",
    meaning: "To make malicious and abusive statements about somebody",
    example: "Farmers are often misunderstood and sometimes vilified by the public.",
    synonyms: ["Defame"],
    antonyms: ["Compliment", "Commend"]
  },
  {
    id: 505,
    level: 4,
    word: "Vindicator",
    partOfSpeech: "noun",
    meaning: "To show that somebody or something is justified or correct; to defend or maintain something such as a cause or rights",
    example: "",
    synonyms: ["Exonerate", "Defender"],
    antonyms: []
  },
  {
    id: 506,
    level: 2,
    word: "Vindictive",
    partOfSpeech: "adjective",
    meaning: "Looking for revenge or done through a desire for revenge; feeling, showing, or done through a desire to hurt somebody",
    example: "A vindictive person will not let things go easily.",
    synonyms: ["Revengeful"],
    antonyms: ["Merciful"]
  },
  {
    id: 507,
    level: 3,
    word: "Virtuoso",
    partOfSpeech: "noun",
    meaning: "Somebody who shows exceptional technique or ability in something; knowledgeable in appreciating the fine arts",
    example: "He was a virtuoso pianist with a highly personal style.",
    synonyms: ["Exceptionally skilled"],
    antonyms: []
  },
  {
    id: 508,
    level: 3,
    word: "Virulent",
    partOfSpeech: "adjective",
    meaning: "Extremely poisonous, infectious, or damaging to organisms; showing great bitterness, malice, or hostility",
    example: "The judge had a virulent criticism after his affair with the intern.",
    synonyms: ["malignant"],
    antonyms: ["Harmless"]
  },
  {
    id: 509,
    level: 4,
    word: "Visage",
    partOfSpeech: "noun",
    meaning: "Somebody's face or facial expression; the appearance or look of something",
    example: "John had an angry visage yesterday.",
    synonyms: ["face"],
    antonyms: []
  },
  {
    id: 510,
    level: 4,
    word: "Vituperation",
    partOfSpeech: "noun",
    meaning: "An outburst of violently abusive or harshly critical language; verbal abuse or castigation",
    example: "Constant vituperation and abuse was detrimental to her personality and life.",
    synonyms: ["Vilification"],
    antonyms: ["Praise"]
  },
  {
    id: 511,
    level: 4,
    word: "Vociferate",
    partOfSpeech: "verb",
    meaning: "To shout something out loudly",
    example: "Such protests, while often vociferous, rarely (if ever) degenerate into violence.",
    synonyms: ["protest"],
    antonyms: []
  },
  {
    id: 512,
    level: 5,
    word: "Vulpine",
    partOfSpeech: "adjective",
    meaning: "Having or displaying a trait such as cunning that is commonly associated with foxes",
    example: "The vulpine theme is carried through with fox masks and foxy cut-out menus.",
    synonyms: ["Crafty"],
    antonyms: []
  },
  {
    id: 513,
    level: 3,
    word: "Waif",
    partOfSpeech: "noun",
    meaning: "Homeless child or animal.",
    example: "",
    synonyms: ["castaway"],
    antonyms: []
  },
  {
    id: 514,
    level: 2,
    word: "Wrath",
    partOfSpeech: "noun",
    meaning: "Extreme anger",
    example: "She turned to him, full of wrath, and said, 'What makes you think I'll accept lower pay for this job than you get?'",
    synonyms: ["Anger"],
    antonyms: ["Delight"]
  },
  {
    id: 515,
    level: 2,
    word: "Wreak",
    partOfSpeech: "verb",
    meaning: "Inflict.",
    example: "I am afraid he will wreak his vengeance on the innocent as well as the guilty.",
    synonyms: ["inflict"],
    antonyms: []
  },
  {
    id: 516,
    level: 3,
    word: "Wrought",
    partOfSpeech: "adjective",
    meaning: "Made in a skillful or decorative way",
    example: "The magnificent shiny statue was wrought from marble.",
    synonyms: ["Crafted", "Shaped"],
    antonyms: ["idle"]
  },
  {
    id: 517,
    level: 4,
    word: "Yeoman",
    partOfSpeech: "noun",
    meaning: "A loyal, reliable, or diligent worker; formerly, a servant or minor official employed in a royal or noble household",
    example: "No matter how hard the yeoman's wife or daughter might work, certain tasks were considered inappropriate for their station.",
    synonyms: ["middle-class farmer"],
    antonyms: []
  },
  {
    id: 518,
    level: 3,
    word: "Yokel",
    partOfSpeech: "noun",
    meaning: "Person who is mired in local custom; unsophisticated country person",
    example: "The child was the offspring of a single mother with a thick yokel accent.",
    synonyms: ["Rustic"],
    antonyms: []
  },
  {
    id: 519,
    level: 2,
    word: "Yonder",
    partOfSpeech: "noun",
    meaning: "The far distance, located in that place over there",
    example: "Why don't we go over yonder there?",
    synonyms: ["distant"],
    antonyms: ["nearby"]
  },
  {
    id: 520,
    level: 2,
    word: "Zany",
    partOfSpeech: "adjective",
    meaning: "Entertainingly strange or amusingly unusual; crazy; comic.",
    example: "I can watch the Marx brothers' zany antics for hours.",
    synonyms: ["Crazy"],
    antonyms: ["Sane"]
  },
  {
    id: 521,
    level: 3,
    word: "Zealot",
    partOfSpeech: "noun",
    meaning: "A zealous supporter of a cause, especially a religious cause; fanatic; person who shows excessive zeal.",
    example: "Though Glenn was devout, he was no zealot; he never tried to force his religious beliefs on his friends.",
    synonyms: ["Believer"],
    antonyms: ["Skeptic"]
  },
  {
    id: 522,
    level: 1,
    word: "Zenith",
    partOfSpeech: "noun",
    meaning: "The high point or climax of something; summit.",
    example: "Dhoni has been at the zenith of his career for the past couple of months.",
    synonyms: ["Top"],
    antonyms: ["Nadir"]
  },
  {
    id: 523,
    level: 1,
    word: "Zest",
    partOfSpeech: "noun",
    meaning: "Lively enjoyment and enthusiasm; an exciting or interesting aspect of something that makes it particularly enjoyable",
    example: "The chef added some zest to the food with the spices.",
    synonyms: ["Passion"],
    antonyms: ["Apathy"]
  }
];

// Data and randomization
const normalize = value => String(value ?? "").trim().normalize("NFC").toLowerCase();
const escape = value => String(value ?? "").replace(/[&<>"']/g, char =>
  ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[char]);
const distinct = values => [...new Map(values.map(value => [normalize(value), value])).values()];
const terms = values => distinct(Array.isArray(values) ? values.map(v => String(v ?? "").trim()).filter(Boolean) : []);
const words = vocabularyDb.filter(w => normalize(w?.word) && normalize(w?.meaning)).map(w => ({
  ...w, word:String(w.word).trim(), meaning:String(w.meaning).trim(),
  level:Number.isInteger(+w.level) && +w.level > 0 ? +w.level : 1,
  key:JSON.stringify([w.id ?? null, +w.level || 1, normalize(w.word), normalize(w.meaning)]),
  synonyms:terms(w.synonyms), antonyms:terms(w.antonyms)
}));
const levels = [...new Set([1,2,3,...words.map(w => w.level)])].sort((a,b) => a-b);
const levelName = level => ({1:"Beginner",2:"Intermediate",3:"Advanced",4:"Level 4 (Advanced / Academic)",5:"Level 5 (Rare / Archaic / GRE-tier)"})[level] || `Level ${level}`;
const levelWords = level => words.filter(w => w.level === level);
const letters = w => Array.from(w.word.toUpperCase());
const letterWord = w => /^[a-z]+$/i.test(w.word);
const related = distinct(words.flatMap(w => [...w.synonyms,...w.antonyms]));
const shuffle = (values, random = Math.random) => {
  const copy = [...values];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [copy[i],copy[j]] = [copy[j],copy[i]];
  }
  return copy;
};
const day = (date = new Date()) => {
  const y = date.getFullYear(), m = date.getMonth()+1, d = date.getDate();
  return `${y}-${String(m).padStart(2,"0")}-${String(d).padStart(2,"0")}`;
};
const dayNumber = value => Date.parse(value + "T00:00:00Z") / 86400000;
function seeded(value) {
  let n = Number(value.replaceAll("-",""));
  return () => {
    n = (Math.imul(1664525,n) + 1013904223) >>> 0;
    return n / 4294967296;
  };
}

// Central state and storage
const storeKey = "lexiquest-v1";
const defaults = {light:false,sound:true,speech:true,hearts:false,unlock:false};
const fresh = () => ({xp:0,streak:0,last:"",daily:{date:"",keys:[]},progress:{},best:{},badges:[],settings:{...defaults}});
function load() {
  const initial = fresh();
  try {
    const saved = JSON.parse(localStorage.getItem(storeKey));
    return saved ? {...initial,...saved,settings:{...defaults,...saved.settings}} : initial;
  } catch { return initial; }
}
const state = {screen:"home",level:1,session:null,profile:load()};
const save = () => { try { localStorage.setItem(storeKey,JSON.stringify(state.profile)); } catch {} };
const record = w => state.profile.progress[w.key] || {box:0,due:0,misses:0};
const mastered = list => new Set(list.filter(w => record(w).box >= 3).map(w => w.key)).size;
const rank = xp => xp >= 3000 ? "Lexicon Master" : xp >= 1200 ? "Wordsmith" : xp >= 350 ? "Scholar" : "Novice";
const streakToday = () => dayNumber(day()) - dayNumber(state.profile.last) <= 1 ? state.profile.streak : 0;
const unlocked = level => {
  if (state.profile.settings.unlock) return true;
  return levels.slice(0,levels.indexOf(level)).every(previous => {
    const pool = levelWords(previous);
    return !pool.length || mastered(pool) / pool.length >= .7;
  });
};
const badges = [
  ["perfect","First Perfect Round"],["week","7-Day Streak"],["century","100 Words Mastered"]
];
function award(id) {
  if (state.profile.badges.includes(id)) return;
  state.profile.badges.push(id);
  toast(`Trophy unlocked · ${badges.find(([key]) => key === id)[1]}`);
}
function track(w, correct) {
  const profile = state.profile;
  const today = day();
  if (profile.last !== today) {
    profile.streak = streakToday() + 1;
    profile.last = today;
  }
  if (profile.daily.date !== today) profile.daily = {date:today,keys:[]};
  if (correct && !profile.daily.keys.includes(w.key)) profile.daily.keys.push(w.key);
  const before = record(w);
  const available = levels.filter(unlocked);
  const box = correct ? Math.min(5,before.box+1) : 1;
  profile.progress[w.key] = {
    box, due:dayNumber(today) + (correct ? [0,1,2,4,8,16][box] : 0),
    misses:correct ? Math.max(0,before.misses-1) : before.misses+1
  };
  if (profile.streak >= 7) award("week");
  if (mastered(words) >= 100) award("century");
  if (levels.some(level => unlocked(level) && !available.includes(level))) {
    toast("New level unlocked!");
    confetti();
  }
}

// Game catalog and question generation
const modes = {
  flash:["◫","Flashcards","Flip, listen and rate your recall."],
  quiz:["✦","Synonym & Antonym Quiz","Choose the closest or opposite meaning."],
  retrieval:["⌨","Word Retrieval","Recall the word from its definition."],
  speed:["ϟ","Speed Round","Build a combo in 60 seconds."],
  memory:["▦","Memory Match","Pair each word with its definition."],
  hangman:["♥","Hangman","Guess the letters before your hearts run out."],
  fill:["＿","Fill in the Blank","Use the sentence to find the missing word."],
  blitz:["↔","True or False Blitz","Tap or swipe to judge a synonym pair."],
  daily:["☀","Daily Challenge","Play today's ten mixed questions."],
  review:["↻","Review Mode","Practice missed words and due reviews."]
};
function choice(w, types, random) {
  const kinds = shuffle(types.filter(type => w[type].length),random);
  for (const type of kinds) {
    const valid = new Set([w.word,...w.synonyms,...w.antonyms].map(normalize));
    const other = shuffle(related.filter(term => !valid.has(normalize(term))),random).slice(0,3);
    const answer = shuffle(w[type],random)[0];
    const label = type === "synonyms" ? "synonym" : "antonym";
    return {w,answer,options:shuffle([answer,...other],random),prompt:`What is a ${label} for ${w.word}?`,note:`${answer} is a ${label} of ${w.word}.`};
  }
  return null;
}
function blank(w, random) {
  const pattern = w.word.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");
  const sentence = String(w.example ?? "").replace(new RegExp(`(?<![\\p{L}\\p{N}])${pattern}(?![\\p{L}\\p{N}])`,"giu"),"______");
  if (sentence === w.example || !sentence.includes("______")) return null;
  const other = shuffle(distinct(words.map(v => v.word)).filter(v => normalize(v) !== normalize(w.word)),random).slice(0,3);
  return {w,answer:w.word,prompt:sentence,options:other.length ? shuffle([w.word,...other],random) : []};
}
function truth(w, random = Math.random) {
  const yes = shuffle(w.synonyms,random)[0];
  const valid = new Set([w.word,...w.synonyms].map(normalize));
  const no = shuffle(w.antonyms.filter(v => !valid.has(normalize(v))),random)[0] || shuffle(related.filter(v => !valid.has(normalize(v))),random)[0];
  if (!yes) return null;
  const term = !no || random() < .5 ? yes : no;
  const correct = term === yes;
  return {w,answer:correct ? "True" : "False",options:["True","False"],swipe:true,
    prompt:`Is “${term}” a synonym of “${w.word}”?`,note:correct ? `${term} has a similar meaning.` : `A synonym is ${yes}.`};
}
const definition = w => ({w,answer:w.word,prompt:w.meaning,options:[]});
function chooseQuestion(mode,w,random = Math.random) {
  if (mode === "blitz") return truth(w,random);
  if (mode === "fill") return blank(w,random);
  if (["quiz","speed"].includes(mode)) return choice(w,["synonyms","antonyms"],random);
  return definition(w);
}
function dailyQuestions(date) {
  const random = seeded(date);
  const pool = shuffle(words,random);
  if (!pool.length) return [];
  return Array.from({length:10},(_,i) => {
    const w = pool[i % pool.length];
    const mode = ["quiz","retrieval","fill","blitz"][i % 4];
    return chooseQuestion(mode,w,random) || definition(w);
  });
}
function reviewWords(pool) {
  const today = dayNumber(day());
  const due = pool.filter(w => record(w).due <= today);
  return shuffle(due.length ? due : pool).sort((a,b) =>
    record(b).misses - record(a).misses || record(a).box - record(b).box);
}
function begin(mode) {
  clearClock();
  const date = day();
  const pool = levelWords(state.level);
  const ordered = mode === "review" ? reviewWords(pool) : shuffle(pool);
  const questions = mode === "daily" ? dailyQuestions(date) :
    ordered.filter(w => mode !== "hangman" || letterWord(w))
      .map(w => chooseQuestion(mode,w)).filter(Boolean);
  const limit = mode === "memory" ? questions.slice(0,6) : questions.slice(0,12);
  const cards = mode === "memory" ? shuffle(limit.flatMap(({w},i) =>
    [{pair:i,w,label:w.word},{pair:i,w,label:w.meaning}])) : [];
  state.session = {
    mode,date,questions:limit,cards,i:0,score:0,xp:0,streak:0,correct:0,attempts:0,
    lives:3,missed:new Map(),started:Date.now(),since:Date.now(),answered:false,
    flipped:false,rated:new Set(),entry:"type",hint:"",hintCount:0,tiles:[],used:[],
    guesses:new Set(),open:[],matches:new Set(),moves:0,memoryLocked:false
  };
  prepareTiles();
  navigate("game");
  if (limit.length && ["speed","memory"].includes(mode)) clock = setInterval(updateClock,200);
}
const current = () => state.session.questions[state.session.i];
const combo = streak => Math.min(5,1+Math.floor(streak/2));
const elapsed = start => Math.floor((Date.now()-start)/1000);
function score(w, correct) {
  const s = state.session, oldRank = rank(state.profile.xp);
  s.attempts++;
  s.streak = correct ? s.streak + 1 : 0;
  if (correct) {
    s.correct++;
    const fast = elapsed(s.since) < 5 ? 5 : 0;
    const points = Math.max(1, (10 + fast + (s.hintCount ? 0 : 3)) * combo(s.streak) - 5*s.hintCount);
    const xp = Math.max(1, Math.round(points/2));
    s.score += points;
    s.xp += xp;
    state.profile.xp += xp;
  } else {
    s.missed.set(w.key,w.word);
    if (lifeMode()) s.lives--;
  }
  track(w,correct);
  if (rank(state.profile.xp) !== oldRank) {
    toast(`Rank up · ${rank(state.profile.xp)}`);
    confetti();
  }
  sound(correct);
  save();
}
const lifeMode = () => state.profile.settings.hearts && ["quiz","fill","blitz","daily"].includes(state.session.mode);
function accept(answer) {
  const s = state.session, q = current();
  if (!q || s.answered || !normalize(answer)) return;
  if (s.mode === "speed" && elapsed(s.started) >= 60) return finish();
  s.answered = true;
  s.selected = normalize(answer);
  s.result = s.selected === normalize(q.answer);
  score(q.w,s.result);
  render();
  focus("[data-action=next]");
  if (["speed","blitz"].includes(s.mode)) schedule(s,s.result ? 380 : 800,() => {
    if (current() === q) next();
  });
}
function prepareTiles() {
  const s = state.session, w = current()?.w;
  s.tiles = w && letterWord(w) ? shuffle(letters(w)) : [];
  if (s.tiles.length > 1 && s.tiles.join("") === w.word.toUpperCase()) s.tiles.reverse();
  s.used = [];
}
function next() {
  const s = state.session;
  if (!s.answered) return;
  if ((lifeMode() && s.lives <= 0) || (s.mode === "speed" && elapsed(s.started) >= 60)) return finish();
  if (++s.i >= s.questions.length) {
    if (s.mode !== "speed") return finish();
    const last = s.questions.at(-1).w;
    const more = shuffle(levelWords(state.level)).map(w => chooseQuestion("speed",w)).filter(Boolean);
    if (more.length > 1 && more[0].w === last) more.push(more.shift());
    s.questions = more;
    s.i = 0;
  }
  Object.assign(s,{answered:false,selected:"",hint:"",hintCount:0,since:Date.now(),guesses:new Set()});
  prepareTiles();
  render();
  focus(".word-input, .prompt");
}
function flashMove(delta) {
  const s = state.session;
  if (s.i + delta < 0) return;
  if (s.i + delta >= s.questions.length) return finish();
  s.i += delta;
  s.flipped = false;
  s.since = Date.now();
  render();
  focus(".flip");
}
function rate(correct) {
  const s = state.session, {w} = current();
  if (!s.flipped || s.rated.has(w.key)) return;
  s.rated.add(w.key);
  score(w,correct);
  flashMove(1);
}
function memoryPick(index) {
  const s = state.session, card = s.cards[index];
  if (!card || s.memoryLocked || s.open.includes(index) || s.matches.has(card.pair)) return;
  s.open.push(index);
  if (s.open.length < 2) return render();
  s.moves++;
  const first = s.cards[s.open[0]];
  if (first.pair === card.pair) {
    s.matches.add(card.pair);
    s.open = [];
    score(card.w,true);
    s.since = Date.now();
    if (s.matches.size === s.cards.length / 2) return finish();
    render();
    focus(".board button:not(:disabled)");
  } else {
    score(first.w,false);
    s.memoryLocked = true;
    render();
    schedule(s,800,() => {
      const retryIndex = s.open[0];
      s.open = [];
      s.memoryLocked = false;
      render();
      focus(`[data-action=memory][data-value="${retryIndex}"]`);
    });
  }
}
function guess(letter) {
  const s = state.session, answer = current().w.word.toUpperCase();
  if (s.answered || !/^[A-Z]$/.test(letter) || s.guesses.has(letter)) return;
  s.guesses.add(letter);
  const won = [...answer].every(char => s.guesses.has(char));
  const lost = mistakes() >= 6;
  if (won || lost) return accept(won ? answer : "—");
  if (!answer.includes(letter)) sound(false);
  render();
  focus(".tiles button:not(:disabled)");
}
const mistakes = () => [...state.session.guesses].filter(char => !current().w.word.toUpperCase().includes(char)).length;
function hint(kind) {
  const s = state.session, w = current().w;
  if (s.answered) return;
  const message = kind === "letter" ? `Starts with ${Array.from(w.word)[0]}.` : String(w.partOfSpeech || "");
  if (!message || s.hint.includes(message)) return;
  s.hint = [s.hint,message].filter(Boolean).join(" · ");
  s.hintCount++;
  const typed = document.querySelector(".word-input")?.value;
  render();
  const input = document.querySelector(".word-input");
  if (input) { input.value = typed || ""; input.focus(); }
}
const accuracy = s => s.attempts ? Math.round(100*s.correct/s.attempts) : 0;
function finish() {
  if (state.screen !== "game") return;
  const s = state.session, best = state.profile.best;
  best[s.mode] = Math.max(best[s.mode] || 0,s.score);
  if (s.attempts && s.correct === s.attempts &&
      (s.mode !== "flash" || s.rated.size === s.questions.length)) {
    award("perfect");
    confetti();
  }
  save();
  navigate("results");
}

// Rendering
const app = document.querySelector("#app");
const settings = document.querySelector("#settings");
const confirm = document.querySelector("#confirm");
const button = (text, action, value = "", attributes = "") =>
  `<button type="button" data-action="${action}" data-value="${escape(value)}" ${attributes}>${text}</button>`;
const bar = (part,total,label) =>
  `<span class="bar" role="progressbar" aria-label="${label}" aria-valuemin="0" aria-valuemax="${total || 1}" aria-valuenow="${part}"><i style="width:${total ? 100*part/total : 0}%"></i></span>`;
const focus = selector => document.querySelector(selector)?.focus({preventScroll:true});
function navigate(screen) {
  if (screen !== "game") clearClock();
  state.screen = screen;
  render(true);
  app.focus({preventScroll:true});
  window.scrollTo(0,0);
  if (screen === "results") animateTotal();
}
function render(enter = false) {
  document.documentElement.dataset.theme = state.profile.settings.light ? "light" : "dark";
  const markup = {home:homeView,stats:statsView,game:gameView,results:resultsView}[state.screen]();
  app.innerHTML = `<div${enter ? ' class="enter"' : ''}>${markup}</div>`;
  if (app.querySelector("#clock")) updateClock();
}
function homeView() {
  const {profile} = state;
  if (!unlocked(state.level)) state.level = levels.find(unlocked) || 1;
  const goal = profile.daily.date === day() ? profile.daily.keys.length : 0;
  return `<section class="hero"><div>
    <p class="eyebrow">${rank(profile.xp)}</p>
    <h1>Welcome to LexiQuest</h1>
    <p>Learn new words and put your recall to the test.</p>
    <div class="metrics"><span class="gold">⚡ ${profile.xp} XP</span>
      <span><span class="flame" aria-hidden="true">🔥</span> ${streakToday()} day streak</span>
      <span>◆ ${mastered(words)} mastered</span></div>
    </div><div class="ring" style="--goal:${Math.min(goal*10,100)}" aria-label="Daily goal: ${goal} of 10 words"><div><strong>${goal}/10</strong><small>Daily goal</small></div></div>
    </section><section class="group"><h2>Choose your level</h2><div class="grid">${levels.map(level => {
      const pool = levelWords(level), count = mastered(pool), open = unlocked(level);
      return button(`<small>${!open ? "Locked · 70% mastery required" : state.level === level ? "Selected" : "Unlocked"}</small>
        <strong>${levelName(level)}</strong>${bar(count,pool.length,"Mastery")}
        <small>${count} / ${pool.length} mastered</small>`,"level",level,
        `class="level" aria-pressed="${state.level === level}" ${open ? "" : "disabled"}`);
    }).join("")}</div></section>
    <section class="group"><div class="line"><h2>Choose a game</h2><p class="muted">${levelName(state.level)} · ${levelWords(state.level).length} words</p></div>
    <div class="grid">${Object.entries(modes).map(([id,[icon,title,description]]) =>
      button(`<span class="icon" aria-hidden="true">${icon}</span><strong>${title}</strong><small>${description}</small>`,"begin",id,'class="mode"')).join("")}</div></section>`;
}
function gameView() {
  const s = state.session;
  const label = modes[s.mode][1];
  if (!s.questions.length) return `<section class="game">${button("← Back","home")}<div class="panel"><h1>${label}</h1><p>No playable words for this game yet. Try another mode or add vocabulary with the needed word fields.</p></div></section>`;
  const counter = s.mode === "memory" ? `${s.matches.size} / ${s.questions.length} pairs · ${s.moves} moves` :
    s.mode === "speed" ? `${s.attempts} answered` : `${s.i+1} / ${s.questions.length}`;
  const part = s.mode === "memory" ? s.matches.size : s.i + Number(s.mode === "flash" || s.answered);
  const content = s.mode === "flash" ? flashView() : s.mode === "memory" ? memoryView() : questionView();
  return `<section class="game"><div class="line">${button("← Back","home")}<div class="metrics">
    <span>${counter}</span><span class="gold"><b class="score">${s.score}</b> pts</span>
    <span>x${combo(s.streak)} · ${s.streak} streak</span>
    ${lifeMode() ? `<span aria-label="${s.lives} lives">${"♥".repeat(s.lives)}${"♡".repeat(3-s.lives)}</span>` : ""}
    ${["memory","speed"].includes(s.mode) ? '<span id="clock"></span>' : ""}</div></div>
    <h1>${label}</h1>${s.mode === "speed" ? "" : bar(part,s.questions.length,"Round progress")}
    <div class="panel">${content}</div></section>`;
}
function flashView() {
  const s = state.session, {w} = current();
  return `<div class="line"><p class="muted">Tap the card or press Space</p>
    ${button("♪","speak","","aria-label='Pronounce word' title='Pronounce word'")}
    ${button("Shuffle","shuffle")}</div>
    ${button(`<span class="flip-stack">
      <span class="face" aria-hidden="${s.flipped}"><strong>${escape(w.word)}</strong><small>${escape(w.partOfSpeech)}</small></span>
      <span class="face back" aria-hidden="${!s.flipped}"><strong>${escape(w.meaning)}</strong>
      ${w.example ? `<em>${escape(w.example)}</em>` : ""}
      <small>Synonym · ${escape(w.synonyms[0] || "—")}　 Antonym · ${escape(w.antonyms[0] || "—")}</small></span></span>`,
      "flip","","class='flip' aria-pressed='" + s.flipped + "'")}
    <div class="line group"><div class="actions">
      ${button("← Previous","previous","",s.i ? "" : "disabled")}
      ${button(s.i+1 === s.questions.length ? "Finish" : "Next →","flash-next")}</div><div class="actions">
      ${button("Still learning","rate","no",s.flipped && !s.rated.has(w.key) ? "" : "disabled")}
      ${button("I knew it","rate","yes",s.flipped && !s.rated.has(w.key) ? 'class="primary"' : "disabled")}</div></div>`;
}
function memoryView() {
  const s = state.session;
  return `<p class="muted">Match each word to its definition.</p><div class="board">${s.cards.map((card,i) => {
    const match = s.matches.has(card.pair), open = s.open.includes(i);
    return button(match || open ? escape(card.label) : "◇","memory",i,
      `class="${match ? "good" : open ? "" : "hidden-card"}" ${match || open || s.memoryLocked ? "disabled" : ""}
      aria-label="${match || open ? escape(card.label) : "Hidden card " + (i+1)}"`);
  }).join("")}</div>`;
}
function questionView() {
  const s = state.session, q = current();
  const fill = s.mode === "fill" && q.options.length;
  const toggle = fill && !s.answered ? `<div class="actions">
    ${button("Pick","fill-entry","pick",`aria-pressed="${s.fillEntry !== "type"}"`)}
    ${button("Type","fill-entry","type",`aria-pressed="${s.fillEntry === "type"}"`)}
    </div>` : "";
  const input = s.mode === "hangman" ? hangView() :
    fill && s.fillEntry === "type" && !s.answered ? answerForm :
    q.options.length ? optionsView(q) : entryView();
  return `<div ${q.swipe ? 'class="swipe" data-swipe' : ""}>
    <p class="eyebrow">${q.swipe ? "True or false · Swipe right or left" :
      s.mode === "fill" ? "Complete the sentence" : q.options.length ? "Choose an answer" : "Recall the word"}</p>
    <h2 class="prompt" tabindex="-1">${escape(q.prompt)}</h2>${toggle}${input}
    ${s.answered ? `<div class="feedback ${s.result ? "good" : "bad"}" role="status">
      <strong>${s.result ? "Correct!" : "Answer · " + escape(q.answer)}</strong> ${escape(q.note || q.w.meaning)}
      </div>${button("Continue →","next","",'class="primary"')}` : ""}</div>`;
}
function optionsView(q) {
  const s = state.session;
  return `<div class="options">${q.options.map((option,i) => {
    const key = normalize(option);
    const tone = !s.answered ? "" : key === normalize(q.answer) ? "good" : key === s.selected ? "bad" : "";
    return button(`<span class="key" aria-hidden="true">${i+1}</span>${escape(option)}`,"option",i,
      `class="${tone}" ${s.answered ? "disabled" : ""}`);
  }).join("")}</div>`;
}
const answerForm = '<form id="answer-form"><label for="word-input">Your answer</label><input class="word-input" id="word-input" name="word" required autocomplete="off" autocapitalize="none" spellcheck="false"><button class="primary">Check answer</button></form>';
function entryView() {
  const s = state.session, w = current().w;
  if (s.answered) return "";
  const tiles = s.entry === "tiles" && s.tiles.length;
  return `<div class="actions">
    ${button("Type","entry","type",`aria-pressed="${!tiles}"`)}
    ${button("Scrambled letters","entry","tiles",`aria-pressed="${Boolean(tiles)}" ${s.tiles.length ? "" : "disabled"}`)}</div>
    ${tiles ? `<p class="assembled" aria-label="Built word">${s.used.map(i => escape(s.tiles[i])).join("") || "…"}</p>
    <div class="tiles">${s.tiles.map((letter,i) => button(escape(letter),"tile",i,s.used.includes(i) ? "disabled" : "")).join("")}</div>
    <div class="actions">${button("Undo","undo")}${button("Clear","clear")}${button("Check","check-tiles","",'class="primary"')}</div>` :
    answerForm}
    <div class="actions group">${button("First letter (−5)","hint","letter")}
    ${w.partOfSpeech ? button("Part of speech (−5)","hint","speech") : ""}</div>
    ${s.hint ? `<p class="muted" role="status">${escape(s.hint)}</p>` : ""}`;
}
function hangView() {
  const s = state.session, hearts = 6-mistakes();
  return `<p class="gold" aria-label="${hearts} hearts left">${"♥".repeat(hearts)}${"♡".repeat(6-hearts)}</p>
    <p class="assembled">${letters(current().w).map(char => s.guesses.has(char) ? char : "_").join(" ")}</p>
    <div class="tiles">${Array.from("ABCDEFGHIJKLMNOPQRSTUVWXYZ",char =>
      button(char,"guess",char,s.answered || s.guesses.has(char) ? "disabled" : "")).join("")}</div>`;
}
function statsView() {
  const p = state.profile;
  return `${button("← Back","home")}<section class="panel"><h1>Your progress</h1>
    <p>${rank(p.xp)} · ${p.xp} XP · ${streakToday()} day streak · ${mastered(words)} words mastered</p>
    <h2>Leitner boxes</h2><div class="buckets">${[0,1,2,3,4,5].map(box =>
      `<div class="badge"><strong>${box ? "Box " + box : "New"}</strong><br>${words.filter(w => record(w).box === box).length} words</div>`).join("")}</div></section>
    <section class="panel"><h2>Trophy shelf</h2><div class="grid">${badges.map(([id,title]) => {
      const won = p.badges.includes(id);
      return `<div class="badge ${won ? "" : "locked"}"><strong>${won ? "🏆" : "◇"} ${title}</strong><br><small>${won ? "Unlocked" : "Locked"}</small></div>`;
    }).join("")}</div></section><section class="panel"><h2>Best scores</h2>
    ${Object.entries(p.best).filter(([mode]) => modes[mode]).map(([mode,value]) =>
      `<p>${modes[mode][1]} · ${value} pts</p>`).join("") || "<p>Play a round to record a score.</p>"}</section>`;
}
function resultsView() {
  const s = state.session, percent = accuracy(s);
  const stars = !s.attempts ? 0 : percent >= 90 ? 3 : percent >= 65 ? 2 : 1;
  const following = levels.slice(levels.indexOf(state.level)+1).find(level => unlocked(level) && levelWords(level).length);
  return `<section class="game panel"><p class="eyebrow">${modes[s.mode][1]}</p><h1>Round complete</h1>
    <p class="stars" aria-label="${stars} out of 3 stars">${"★".repeat(stars)}${"☆".repeat(3-stars)}</p>
    <div class="metrics"><span><b class="score" data-total="${s.score}">${s.score}</b> points</span>
      <span>${percent}% accuracy</span><span>+${s.xp} XP</span></div>
    <div class="group"><h2>Words to review</h2><p>${[...s.missed.values()].map(escape).join(" · ") || "No missed words this round."}</p></div>
    <div class="actions">${button("Retry","retry","",'class="primary"')}${button("Next level","next-level",following ?? "",following ? "" : "disabled")}${button("Home","home")}
    ${s.mode === "daily" ? button("Share result","share") : ""}</div></section>`;
}

// Effects, timing and browser APIs
let clock, toastTimer, audio, confettiTimer;
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
function toast(message) {
  const region = document.querySelector("#toast");
  region.textContent = message;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { region.textContent = ""; },3800);
}
function confetti() {
  if (reduced.matches) return;
  const effects = document.querySelector("#effects");
  effects.innerHTML = shuffle(Array.from({length:36},(_,i) => i)).map((i,j) =>
    `<i style="--x:${(i-18)*19}px;--y:${(j%9-4)*65+125}px;--color:var(--${["primary","good","gold","bad"][i%4]})"></i>`).join("");
  clearTimeout(confettiTimer);
  confettiTimer = setTimeout(() => { effects.replaceChildren(); },1100);
}
function sound(correct) {
  if (!state.profile.settings.sound) return;
  try {
    audio ||= new (window.AudioContext || window.webkitAudioContext)();
    audio.resume().catch(() => {});
    const oscillator = audio.createOscillator(), gain = audio.createGain(), now = audio.currentTime;
    oscillator.frequency.setValueAtTime(correct ? 523 : 220,now);
    oscillator.frequency.exponentialRampToValueAtTime(correct ? 784 : 155,now+.14);
    gain.gain.setValueAtTime(.065,now);
    gain.gain.exponentialRampToValueAtTime(.001,now+.17);
    oscillator.connect(gain).connect(audio.destination);
    oscillator.start(now);
    oscillator.stop(now+.18);
  } catch {}
}
function speak() {
  if (!state.profile.settings.speech) return toast("Pronunciation is off in Settings.");
  if (!window.speechSynthesis || !window.SpeechSynthesisUtterance) return toast("Pronunciation is unavailable in this browser.");
  const utterance = new SpeechSynthesisUtterance(current().w.word);
  utterance.lang = "en";
  utterance.onerror = event => {
    if (!["canceled","interrupted"].includes(event.error)) toast("No pronunciation voice is available.");
  };
  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(utterance);
}
const clearClock = () => clearInterval(clock);
function updateClock() {
  const s = state.session, seconds = elapsed(s.started), node = document.querySelector("#clock");
  if (s.mode === "speed" && seconds >= 60) return finish();
  if (node) node.textContent = s.mode === "speed" ? `⏱ ${60-seconds}s left` : `⏱ ${seconds}s`;
}
function schedule(session, delay, callback) {
  setTimeout(() => {
    if (state.screen === "game" && state.session === session) callback();
  },delay);
}
function animateTotal() {
  const total = document.querySelector("[data-total]");
  if (!total || reduced.matches) return;
  const target = Number(total.dataset.total), start = performance.now();
  function frame(now) {
    if (!total.isConnected) return;
    const fraction = Math.min(1,(now-start)/450);
    total.textContent = Math.round(target*fraction);
    if (fraction < 1) requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}
async function share() {
  const s = state.session;
  const message = `LexiQuest Daily Challenge · ${s.date}\n${s.score} points · ${s.correct}/10 correct · ${accuracy(s)}% accuracy`;
  try {
    await navigator.clipboard.writeText(message);
    toast("Result copied.");
  } catch {
    const field = document.createElement("textarea");
    field.value = message;
    field.setAttribute("aria-label","Shareable daily result");
    document.querySelector(".game").append(field);
    field.select();
    let copied = false;
    try { copied = document.execCommand("copy"); } catch {}
    if (copied) {
      field.remove();
      toast("Result copied.");
    } else {
      toast("Result selected. Copy it to share.");
    }
  }
}

// Event delegation and keyboard shortcuts
const settingsLabels = {light:"Light mode",sound:"Sound effects",speech:"Text-to-speech",hearts:"Quiz lives",unlock:"Unlock all levels"};
function openSettings() {
  document.querySelector("#preferences").innerHTML = Object.entries(settingsLabels).map(([key,label]) =>
    `<label class="setting">${label}<input type="checkbox" data-setting="${key}" ${state.profile.settings[key] ? "checked" : ""}></label>`).join("");
  settings.showModal();
}
function flipCard() {
  const s = state.session, card = document.querySelector(".flip");
  if (!card) return;
  s.flipped = !s.flipped;
  card.setAttribute("aria-pressed",s.flipped);
  card.querySelector(".face").setAttribute("aria-hidden",s.flipped);
  card.querySelector(".back").setAttribute("aria-hidden",!s.flipped);
  document.querySelectorAll("[data-action=rate]").forEach(control => {
    control.disabled = !s.flipped || s.rated.has(current().w.key);
    control.classList.toggle("primary",!control.disabled && control.dataset.value === "yes");
  });
}
function rerenderControl(action,value) {
  render();
  const selector = `[data-action="${action}"][data-value="${value}"]:not(:disabled)`;
  focus(document.querySelector(selector) ? selector : ".tiles button:not(:disabled), [data-action=check-tiles]");
}
const handlers = {
  home:() => navigate("home"),
  stats:() => navigate("stats"),
  settings:openSettings,
  reset:() => confirm.showModal(),
  "confirm-reset":() => {
    const preferences = state.profile.settings;
    state.profile = {...fresh(),settings:preferences};
    state.session = null;
    state.level = 1;
    clearTimeout(toastTimer);
    confirm.close();
    settings.close();
    save();
    navigate("home");
    toast("Progress reset.");
  },
  level:value => {
    const level = Number(value);
    if (levels.includes(level) && unlocked(level)) {
      state.level = level;
      rerenderControl("level",value);
    }
  },
  begin:value => { if (Object.hasOwn(modes,value)) begin(value); },
  retry:() => begin(state.session.mode),
  "next-level":value => {
    const level = Number(value);
    if (!levels.includes(level) || !unlocked(level)) return;
    state.level = level;
    if (state.session.mode === "daily") navigate("home");
    else begin(state.session.mode);
  },
  flip:flipCard,
  speak,
  shuffle:() => {
    Object.assign(state.session,{questions:shuffle(state.session.questions),i:0,flipped:false,since:Date.now()});
    rerenderControl("shuffle","");
  },
  previous:() => flashMove(-1),
  "flash-next":() => flashMove(1),
  rate:value => rate(value === "yes"),
  option:value => accept(current().options[Number(value)]),
  next,
  entry:value => {
    state.session.entry = value;
    render();
    focus(value === "type" ? ".word-input" : ".tiles button:not(:disabled)");
  },
  "fill-entry":value => {
    state.session.fillEntry = value;
    render();
    focus(value === "type" ? ".word-input" : "[data-action=option]");
  },
  tile:value => {
    const index = Number(value), s = state.session;
    if (s.tiles[index] && !s.used.includes(index)) s.used.push(index);
    rerenderControl("tile",value);
  },
  undo:() => { state.session.used.pop(); rerenderControl("undo",""); },
  clear:() => { state.session.used = []; rerenderControl("clear",""); },
  "check-tiles":() => accept(state.session.used.map(i => state.session.tiles[i]).join("")),
  hint,
  memory:value => memoryPick(Number(value)),
  guess,
  share
};
document.addEventListener("click",event => {
  const control = event.target.closest("button[data-action]");
  if (!control || control.disabled) return;
  if (suppressClick && control.dataset.action === "option") return;
  handlers[control.dataset.action]?.(control.dataset.value);
});
document.addEventListener("submit",event => {
  if (event.target.id !== "answer-form") return;
  event.preventDefault();
  accept(new FormData(event.target).get("word"));
});
document.addEventListener("change",event => {
  const key = event.target.dataset.setting;
  if (!Object.hasOwn(defaults,key)) return;
  state.profile.settings[key] = event.target.checked;
  if (key === "speech" && !event.target.checked) window.speechSynthesis?.cancel();
  save();
  render();
});
document.addEventListener("keydown",event => {
  if (state.screen !== "game" || !current() || settings.open || confirm.open ||
      event.altKey || event.ctrlKey || event.metaKey || event.repeat ||
      event.target.closest("input,textarea,[contenteditable]")) return;
  const s = state.session;
  if (s.mode === "flash") {
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      flashMove(event.key === "ArrowLeft" ? -1 : 1);
    } else if (event.code === "Space" && !event.target.closest("button:not(.flip)")) {
      event.preventDefault();
      flipCard();
    }
  } else if (s.mode === "hangman" && /^[a-z]$/i.test(event.key)) {
    guess(event.key.toUpperCase());
  } else if (/^[1-4]$/.test(event.key) && !(s.mode === "fill" && s.fillEntry === "type")) {
    accept(current().options[Number(event.key)-1]);
  }
});
let swipeStart, suppressClick = false;
app.addEventListener("pointerdown",event => {
  swipeStart = event.isPrimary && event.target.closest("[data-swipe]") ?
    {x:event.clientX,y:event.clientY,session:state.session} : null;
});
app.addEventListener("pointercancel",() => { swipeStart = null; });
app.addEventListener("pointerup",event => {
  if (!swipeStart) return;
  const {x,y,session} = swipeStart;
  swipeStart = null;
  const distance = event.clientX-x;
  if (state.screen !== "game" || state.session !== session || !current()?.swipe ||
      Math.abs(distance) < 55 || Math.abs(distance) <= Math.abs(event.clientY-y)) return;
  suppressClick = true;
  accept(distance > 0 ? "True" : "False");
  setTimeout(() => { suppressClick = false; },250);
});
render();
if (location.protocol.startsWith("http") && navigator.onLine) {
  document.head.append(document.querySelector("#tailwind").content.cloneNode(true));
}
