// ======= PASTE YOUR VOCABULARY DATA HERE =======
// Each entry needs word, meaning and a positive numeric level. id, partOfSpeech,
// example, synonyms, antonyms and spellings (accepted spelling variants) are optional.
// Prefer stable, unique IDs. Add entries with level: 4, etc.
// Context Practice uses optional contexts.correct and contexts.incorrect arrays
// of editor-reviewed sentences. The example field also counts as correct.

const vocabularyDb = [
  {
    "id": 1,
    "level": 2,
    "word": "Abandon",
    "partOfSpeech": "verb",
    "meaning": "To leave someone or something permanently, or give up an activity.",
    "example": "The team decided to abandon the project due to a lack of funds.",
    "synonyms": [
      "desert",
      "forsake",
      "give up"
    ],
    "antonyms": [
      "retain",
      "continue"
    ]
  },
  {
    "id": 2,
    "level": 2,
    "word": "Abate",
    "partOfSpeech": "verb",
    "meaning": "To become or make less intense or severe.",
    "example": "The storm began to abate after midnight.",
    "synonyms": [
      "subside",
      "diminish"
    ],
    "antonyms": [
      "intensify",
      "increase"
    ]
  },
  {
    "id": 3,
    "level": 3,
    "word": "Aberrant",
    "partOfSpeech": "adjective",
    "meaning": "Departing from the right, normal, or usual course.",
    "example": "The dog's sudden aberrant eating patterns alerted its owner to a possible health problem.",
    "synonyms": [
      "abnormal",
      "atypical"
    ],
    "antonyms": [
      "normal",
      "typical"
    ]
  },
  {
    "id": 4,
    "level": 4,
    "word": "Abjure",
    "partOfSpeech": "verb",
    "meaning": "To renounce, repudiate, or retract, esp. with formal solemnity",
    "example": "He publicly abjured his former beliefs.",
    "synonyms": [
      "renounce",
      "repudiate"
    ],
    "antonyms": [
      "affirm",
      "embrace"
    ]
  },
  {
    "id": 5,
    "level": 2,
    "word": "Abominable",
    "partOfSpeech": "adjective",
    "meaning": "Extremely unpleasant, offensive, or morally unacceptable.",
    "example": "The prisoners were subjected to abominable treatment.",
    "synonyms": [
      "detestable",
      "appalling"
    ],
    "antonyms": [
      "admirable",
      "delightful"
    ]
  },
  {
    "id": 6,
    "level": 2,
    "word": "Aborigine",
    "partOfSpeech": "noun",
    "meaning": "An original or earliest known inhabitant of a region; the term can be dated or offensive when used for Indigenous Australians.",
    "example": "The historical text uses the word aborigine to refer to an original inhabitant.",
    "synonyms": [
      "indigenous inhabitant",
      "original inhabitant"
    ],
    "antonyms": []
  },
  {
    "id": 7,
    "level": 2,
    "word": "Abortive",
    "partOfSpeech": "adjective",
    "meaning": "Failing to achieve a goal",
    "example": "The team made an abortive attempt to launch the rocket.",
    "synonyms": [
      "unsuccessful",
      "fruitless"
    ],
    "antonyms": [
      "successful",
      "effective"
    ]
  },
  {
    "id": 8,
    "level": 2,
    "word": "Abridge",
    "partOfSpeech": "verb",
    "meaning": "To cut short",
    "example": "The editor abridged the novel for younger readers.",
    "synonyms": [
      "shorten",
      "condense"
    ],
    "antonyms": [
      "expand",
      "lengthen"
    ]
  },
  {
    "id": 9,
    "level": 3,
    "word": "Abscond",
    "partOfSpeech": "verb",
    "meaning": "To depart in a sudden and secret manner, esp. to avoid capture and legal prosecution.",
    "example": "The cashier absconded with the money.",
    "synonyms": [
      "flee",
      "run off"
    ],
    "antonyms": []
  },
  {
    "id": 10,
    "level": 4,
    "word": "Abstemious",
    "partOfSpeech": "adjective",
    "meaning": "Sparing or moderate in eating and drinking; temperate in diet.",
    "example": "Her abstemious eating habits helped her avoid overindulgence.",
    "synonyms": [
      "temperate",
      "moderate"
    ],
    "antonyms": [
      "indulgent",
      "immoderate"
    ]
  },
  {
    "id": 11,
    "level": 2,
    "word": "Abstinence",
    "partOfSpeech": "noun",
    "meaning": "The practice of deliberately refraining from an activity or substance.",
    "example": "The doctor recommended complete abstinence from alcohol.",
    "synonyms": [
      "self-denial",
      "forbearance"
    ],
    "antonyms": [
      "indulgence"
    ]
  },
  {
    "id": 12,
    "level": 2,
    "word": "Abysmal",
    "partOfSpeech": "adjective",
    "meaning": "Extremely bad or severe.",
    "example": "The team's performance was abysmal.",
    "synonyms": [
      "appalling",
      "terrible"
    ],
    "antonyms": [
      "excellent",
      "superb"
    ]
  },
  {
    "id": 13,
    "level": 3,
    "word": "Accede",
    "partOfSpeech": "verb",
    "meaning": "To agree to a request, proposal, or demand.",
    "example": "The senior command did not accede to these requests.",
    "synonyms": [
      "consent",
      "agree"
    ],
    "antonyms": [
      "refuse",
      "decline"
    ]
  },
  {
    "id": 14,
    "level": 3,
    "word": "Affable",
    "partOfSpeech": "adjective",
    "meaning": "Warmly friendly and approachable",
    "example": "Accustomed to aloof supervisors, Nicholas was amazed at how affable his new employer was.",
    "synonyms": [
      "friendly",
      "approachable"
    ],
    "antonyms": [
      "unfriendly",
      "aloof"
    ]
  },
  {
    "id": 15,
    "level": 2,
    "word": "Affluent",
    "partOfSpeech": "adjective",
    "meaning": "Having an abundance of wealth, property, or other material goods; prosperous; rich",
    "example": "The affluent neighbourhood has many spacious houses.",
    "synonyms": [
      "wealthy",
      "prosperous"
    ],
    "antonyms": [
      "poor",
      "impoverished"
    ]
  },
  {
    "id": 16,
    "level": 4,
    "word": "Agglomeration",
    "partOfSpeech": "noun",
    "meaning": "A jumbled cluster or mass of varied parts; collection, heap",
    "example": "An agglomeration of small buildings surrounded the station.",
    "synonyms": [
      "aggregation",
      "cluster"
    ],
    "antonyms": []
  },
  {
    "id": 17,
    "level": 2,
    "word": "Aghast",
    "partOfSpeech": "adjective",
    "meaning": "Horrified, Dumbfounded",
    "example": "The teacher was aghast at the students' cruel behaviour.",
    "synonyms": [
      "horrified",
      "appalled"
    ],
    "antonyms": [
      "unperturbed"
    ]
  },
  {
    "id": 18,
    "level": 1,
    "word": "Agility",
    "partOfSpeech": "noun",
    "meaning": "Suppleness, Quickness, Dexterity, the power of moving quickly and easily",
    "example": "The athlete demonstrated remarkable agility.",
    "synonyms": [
      "nimbleness",
      "dexterity"
    ],
    "antonyms": [
      "clumsiness",
      "sluggishness"
    ]
  },
  {
    "id": 19,
    "level": 3,
    "word": "Alacrity",
    "partOfSpeech": "noun",
    "meaning": "Cheerful readiness, promptness, or willingness",
    "example": "We accepted the invitation with alacrity.",
    "synonyms": [
      "eagerness",
      "readiness"
    ],
    "antonyms": [
      "reluctance"
    ]
  },
  {
    "id": 20,
    "level": 3,
    "word": "Alluvial",
    "partOfSpeech": "adjective",
    "meaning": "Relating to sediment deposited by rivers or other flowing water.",
    "example": "Farmers grow crops in fertile alluvial soil.",
    "synonyms": [
      "formed from alluvium",
      "deposited by flowing water"
    ],
    "antonyms": []
  },
  {
    "id": 21,
    "level": 2,
    "word": "Aloof",
    "partOfSpeech": "adjective",
    "meaning": "At a distance, esp. in feeling or interest",
    "example": "Shy by nature, she remained aloof while all the rest conversed.",
    "synonyms": [
      "distant",
      "detached"
    ],
    "antonyms": [
      "friendly",
      "approachable"
    ]
  },
  {
    "id": 22,
    "level": 2,
    "word": "Altruistic",
    "partOfSpeech": "adjective",
    "meaning": "Showing a wish to help or bring advantages to other people",
    "example": "Her motives for donating the money are seemingly altruistic.",
    "synonyms": [
      "selfless",
      "unselfish"
    ],
    "antonyms": [
      "selfish"
    ]
  },
  {
    "id": 23,
    "level": 3,
    "word": "Amalgamate",
    "partOfSpeech": "verb",
    "meaning": "To mix or merge so as to make a combination; blend; unite; combine.",
    "example": "The two companies amalgamated to form a larger business.",
    "synonyms": [
      "merge",
      "combine"
    ],
    "antonyms": [
      "separate",
      "divide"
    ]
  },
  {
    "id": 24,
    "level": 2,
    "word": "Ambivalence",
    "partOfSpeech": "noun",
    "meaning": "The state of having conflicting feelings about someone or something.",
    "example": "A constant theme of these reports is a marked ambivalence about the nature of the inmates.",
    "synonyms": [
      "mixed feelings",
      "conflicted feelings"
    ],
    "antonyms": [
      "certainty"
    ]
  },
  {
    "id": 25,
    "level": 2,
    "word": "Amble",
    "partOfSpeech": "verb",
    "meaning": "To go at a slow, easy pace; stroll; to walk slowly in a relaxed way",
    "example": "He ambled around the town.",
    "synonyms": [
      "stroll",
      "saunter"
    ],
    "antonyms": [
      "hurry",
      "hasten"
    ]
  },
  {
    "id": 26,
    "level": 3,
    "word": "Ameliorate",
    "partOfSpeech": "verb",
    "meaning": "To make or become better, more bearable, or more satisfactory; improve; meliorate",
    "example": "A smile often goes a long way to ameliorate the situation.",
    "synonyms": [
      "improve"
    ],
    "antonyms": [
      "worsen",
      "make worse"
    ]
  },
  {
    "id": 27,
    "level": 2,
    "word": "Amiable",
    "partOfSpeech": "adjective",
    "meaning": "Agreeable; lovable; warmly friendly.",
    "example": "His amiable manners win him respect everywhere.",
    "synonyms": [
      "good-natured",
      "friendly"
    ],
    "antonyms": [
      "ill-natured",
      "unfriendly"
    ]
  },
  {
    "id": 28,
    "level": 2,
    "word": "Amoral",
    "partOfSpeech": "adjective",
    "meaning": "Having no moral standards, restraints, or principles",
    "example": "Jerry is almost totally amoral. He cares only about making money and having fun and couldn't care less about right or wrong.",
    "synonyms": [
      "morally indifferent",
      "unprincipled"
    ],
    "antonyms": [
      "moral",
      "ethical"
    ]
  },
  {
    "id": 29,
    "level": 5,
    "word": "Apothegm",
    "partOfSpeech": "noun",
    "meaning": "A short, memorable saying expressing a general truth.",
    "example": "The teacher opened the lesson with a memorable apothegm.",
    "synonyms": [
      "maxim",
      "aphorism"
    ],
    "antonyms": []
  },
  {
    "id": 30,
    "level": 2,
    "word": "Appease",
    "partOfSpeech": "verb",
    "meaning": "Pacify or soothe; relieve.",
    "example": "Tom and Jody tried to appease the crying baby by offering him one toy after another.",
    "synonyms": [
      "pacify",
      "soothe"
    ],
    "antonyms": [
      "agitate",
      "provoke"
    ]
  },
  {
    "id": 31,
    "level": 1,
    "word": "Applaud",
    "partOfSpeech": "verb",
    "meaning": "To express approval or praise, often by clapping.",
    "example": "His pathbreaking work was applauded by his colleagues.",
    "synonyms": [
      "acclaim",
      "praise"
    ],
    "antonyms": [
      "denounce",
      "criticise"
    ]
  },
  {
    "id": 32,
    "level": 4,
    "word": "Apposite",
    "partOfSpeech": "adjective",
    "meaning": "Suitable; well-adapted; pertinent; relevant",
    "example": "The term 'lifeless pallor' seems very apposite.",
    "synonyms": [
      "appropriate"
    ],
    "antonyms": [
      "inappropriate"
    ]
  },
  {
    "id": 33,
    "level": 4,
    "word": "Approbation",
    "partOfSpeech": "noun",
    "meaning": "Approval",
    "example": "Wanting her parents' approval, she looked for a sign of their approbation.",
    "synonyms": [
      "approval"
    ],
    "antonyms": [
      "disapproval"
    ]
  },
  {
    "id": 34,
    "level": 4,
    "word": "Aquiline",
    "partOfSpeech": "adjective",
    "meaning": "Shaped like an eagle's beak; hooked",
    "example": "He had a prominent aquiline nose.",
    "synonyms": [
      "hooked",
      "eagle-like"
    ],
    "antonyms": [
      "straight"
    ]
  },
  {
    "id": 35,
    "level": 2,
    "word": "Arable",
    "partOfSpeech": "adjective",
    "meaning": "Fit for growing crops.",
    "example": "The first settlers wrote home glowing reports of the New World, praising its vast acres of arable land ready for the plow.",
    "synonyms": [
      "cultivable",
      "tillable"
    ],
    "antonyms": [
      "uncultivable"
    ]
  },
  {
    "id": 36,
    "level": 2,
    "word": "Arduous",
    "partOfSpeech": "adjective",
    "meaning": "Hard, Strenuous, Difficult; involving a lot of effort and energy.",
    "example": "Her arduous efforts had sapped her energy.",
    "synonyms": [
      "difficult"
    ],
    "antonyms": [
      "facile"
    ]
  },
  {
    "id": 37,
    "level": 4,
    "word": "Arraign",
    "partOfSpeech": "verb",
    "meaning": "To bring someone before a court to answer a criminal charge.",
    "example": "After his indictment by the Grand Jury, the accused man was arraigned in the County Criminal Court.",
    "synonyms": [
      "bring to trial",
      "charge formally"
    ],
    "antonyms": []
  },
  {
    "id": 38,
    "level": 4,
    "word": "Arrant",
    "partOfSpeech": "adjective",
    "meaning": "Complete or utter, usually used to emphasise something bad.",
    "example": "His explanation was arrant nonsense.",
    "synonyms": [
      "outright",
      "unmitigated"
    ],
    "antonyms": []
  },
  {
    "id": 39,
    "level": 1,
    "word": "Artifact",
    "partOfSpeech": "noun",
    "meaning": "Object made by human beings, either handmade or mass-produced.",
    "example": "Archaeologists debated the significance of the artifacts discovered in the ruins of Asia Minor.",
    "synonyms": [
      "human-made object",
      "crafted object"
    ],
    "antonyms": [
      "natural object"
    ]
  },
  {
    "id": 40,
    "level": 3,
    "word": "Ascetic",
    "partOfSpeech": "adjective",
    "meaning": "Practising strict self-denial, especially for religious reasons.",
    "example": "The young man was drawn to the ascetic life of the monks.",
    "synonyms": [
      "austere",
      "self-denying"
    ],
    "antonyms": [
      "self-indulgent"
    ]
  },
  {
    "id": 41,
    "level": 4,
    "word": "Askance",
    "partOfSpeech": "adverb",
    "meaning": "With suspicion, mistrust, or disapproval",
    "example": "She looked askance at his suspicious offer.",
    "synonyms": [
      "suspiciously",
      "sceptically"
    ],
    "antonyms": [
      "approvingly"
    ]
  },
  {
    "id": 42,
    "level": 4,
    "word": "Asperity",
    "partOfSpeech": "noun",
    "meaning": "Harshness or sharpness of tone, temper, or manner; severity; acrimony",
    "example": "The cause of her anger did not warrant such asperity.",
    "synonyms": [
      "harshness"
    ],
    "antonyms": [
      "kindness",
      "good temper"
    ]
  },
  {
    "id": 43,
    "level": 2,
    "word": "Assent",
    "partOfSpeech": "verb",
    "meaning": "To agree or concur; subscribe to",
    "example": "The committee assented to the proposal.",
    "synonyms": [
      "consent",
      "agree"
    ],
    "antonyms": [
      "disagree",
      "dissent"
    ]
  },
  {
    "id": 44,
    "level": 1,
    "word": "Babble",
    "partOfSpeech": "verb",
    "meaning": "To utter sounds or words imperfectly, indistinctly, or without meaning",
    "example": "She babbles, gurgles, giggles, sucks on her bottle and cries when waking up.",
    "synonyms": [
      "prattle",
      "gabble"
    ],
    "antonyms": [
      "remain silent"
    ]
  },
  {
    "id": 45,
    "level": 2,
    "word": "Badger",
    "partOfSpeech": "verb",
    "meaning": "Ask again and again, hassle, to harass or urge persistently; pester; nag",
    "example": "I had to badger him into coming with us.",
    "synonyms": [
      "pester",
      "nag"
    ],
    "antonyms": [
      "leave alone"
    ]
  },
  {
    "id": 46,
    "level": 1,
    "word": "Baffling",
    "partOfSpeech": "adjective",
    "meaning": "Extremely confusing or difficult to understand.",
    "example": "The detectives faced a baffling mystery.",
    "synonyms": [
      "puzzling",
      "perplexing"
    ],
    "antonyms": [
      "clear",
      "straightforward"
    ]
  },
  {
    "id": 47,
    "level": 2,
    "word": "Balmy",
    "partOfSpeech": "adjective",
    "meaning": "Pleasantly warm and mild, especially of weather.",
    "example": "Spain's balmy climate allows for a long golf season.",
    "synonyms": [
      "mild",
      "temperate"
    ],
    "antonyms": [
      "cold",
      "wintry"
    ]
  },
  {
    "id": 48,
    "level": 2,
    "word": "Bamboozle",
    "partOfSpeech": "verb",
    "meaning": "To deceive or get the better of (someone) by trickery, flattery, or the like; humbug",
    "example": "They bamboozled us into joining the club.",
    "synonyms": [
      "deceive",
      "dupe"
    ],
    "antonyms": []
  },
  {
    "id": 49,
    "level": 3,
    "word": "Banal",
    "partOfSpeech": "adjective",
    "meaning": "Boringly ordinary and lacking originality.",
    "example": "The banal realities of the film industry really do determine what we see on screen.",
    "synonyms": [
      "trite",
      "commonplace"
    ],
    "antonyms": [
      "original",
      "novel"
    ]
  },
  {
    "id": 50,
    "level": 2,
    "word": "Bane",
    "partOfSpeech": "noun",
    "meaning": "Nuisance, Blight, Cause of ruin",
    "example": "Sudha's little brother was the bane of her existence, scribbling on walls with her lipstick and pouring her shampoo down the drain.",
    "synonyms": [
      "curse"
    ],
    "antonyms": [
      "blessing"
    ]
  },
  {
    "id": 51,
    "level": 1,
    "word": "Barbarian",
    "partOfSpeech": "noun",
    "meaning": "A person regarded as brutally cruel or uncivilised; often used disparagingly.",
    "example": "The villagers described the cruel invader as a barbarian.",
    "synonyms": [
      "brute",
      "savage"
    ],
    "antonyms": []
  },
  {
    "id": 52,
    "level": 1,
    "word": "Barbaric",
    "partOfSpeech": "adjective",
    "meaning": "Brutally cruel or uncivilised.",
    "example": "Torturing prisoners is barbaric.",
    "synonyms": [
      "brutal",
      "savage"
    ],
    "antonyms": [
      "humane",
      "civilised"
    ]
  },
  {
    "id": 53,
    "level": 1,
    "word": "Barge",
    "partOfSpeech": "verb",
    "meaning": "To move roughly or forcefully, especially into someone or somewhere.",
    "example": "He started to run away and barged into a passer-by.",
    "synonyms": [
      "push",
      "bump"
    ],
    "antonyms": []
  },
  {
    "id": 54,
    "level": 3,
    "word": "Baroque",
    "partOfSpeech": "adjective",
    "meaning": "Highly ornate or elaborate, especially in the style of seventeenth-century European art and architecture.",
    "example": "The palace features baroque decorations.",
    "synonyms": [
      "ornate",
      "elaborate"
    ],
    "antonyms": [
      "plain",
      "simple"
    ]
  },
  {
    "id": 55,
    "level": 4,
    "word": "Beatific",
    "partOfSpeech": "adjective",
    "meaning": "Expressing great happiness or bliss.",
    "example": "When Johnny first saw the new puppy, a beatific smile spread across his face.",
    "synonyms": [
      "blissful",
      "serene"
    ],
    "antonyms": [
      "miserable"
    ]
  },
  {
    "id": 56,
    "level": 3,
    "word": "Beaver away",
    "partOfSpeech": "verb",
    "meaning": "To work hard for a long time",
    "example": "She has been beavering away at that essay for hours.",
    "synonyms": [
      "toil",
      "labour"
    ],
    "antonyms": [
      "idle",
      "loaf"
    ]
  },
  {
    "id": 57,
    "level": 3,
    "word": "Beguile",
    "partOfSpeech": "verb",
    "meaning": "To charm or fascinate someone.",
    "example": "The storyteller beguiled the children with her tales.",
    "synonyms": [
      "enchant",
      "captivate"
    ],
    "antonyms": [
      "repel"
    ]
  },
  {
    "id": 58,
    "level": 3,
    "word": "Beleaguer",
    "partOfSpeech": "verb",
    "meaning": "To surround or beset, as with troubles",
    "example": "Financial difficulties continued to beleaguer the company.",
    "synonyms": [
      "harass",
      "beset"
    ],
    "antonyms": []
  },
  {
    "id": 59,
    "level": 3,
    "word": "Bewail",
    "partOfSpeech": "verb",
    "meaning": "To express great sadness about something, lament, bemoan, regret, grieve, deplore",
    "example": "His sins were not grievous, and he did not bewail them.",
    "synonyms": [
      "bemoan",
      "lament"
    ],
    "antonyms": [
      "celebrate",
      "rejoice over"
    ]
  },
  {
    "id": 60,
    "level": 2,
    "word": "Bewilder",
    "partOfSpeech": "verb",
    "meaning": "To confuse or puzzle somebody completely",
    "example": "These shifting attitudes bewilder me.",
    "synonyms": [
      "confuse",
      "perplex"
    ],
    "antonyms": [
      "enlighten"
    ]
  },
  {
    "id": 61,
    "level": 3,
    "word": "Bifurcate",
    "partOfSpeech": "verb",
    "meaning": "To be split or branched off into two parts, or split something into two parts",
    "example": "The road bifurcates just beyond the bridge.",
    "synonyms": [
      "branch",
      "split in two"
    ],
    "antonyms": [
      "converge",
      "merge"
    ]
  },
  {
    "id": 62,
    "level": 1,
    "word": "Bizarre",
    "partOfSpeech": "adjective",
    "meaning": "Amusingly or grotesquely strange or unusual, unusual",
    "example": "He found himself in a bizarre situation.",
    "synonyms": [
      "odd",
      "strange"
    ],
    "antonyms": [
      "normal",
      "usual"
    ]
  },
  {
    "id": 63,
    "level": 3,
    "word": "Blanch",
    "partOfSpeech": "verb",
    "meaning": "To become pale, especially from shock or fear.",
    "example": "He blanched at the mention of her name.",
    "synonyms": [
      "pale",
      "turn white"
    ],
    "antonyms": [
      "flush"
    ]
  },
  {
    "id": 64,
    "level": 1,
    "word": "Bleak",
    "partOfSpeech": "adjective",
    "meaning": "Dreary, Depressing, Uninviting, without hope or expectation of success or improvement",
    "example": "The company's future looks bleak.",
    "synonyms": [
      "dreary",
      "hopeless"
    ],
    "antonyms": [
      "bright",
      "hopeful"
    ]
  },
  {
    "id": 65,
    "level": 1,
    "word": "Blemish",
    "partOfSpeech": "noun",
    "meaning": "A mark or flaw that spoils the appearance of something.",
    "example": "She noticed a small blemish on her cheek.",
    "synonyms": [
      "flaw",
      "imperfection"
    ],
    "antonyms": []
  },
  {
    "id": 66,
    "level": 3,
    "word": "Blithe",
    "partOfSpeech": "adjective",
    "meaning": "Carefree and cheerful, sometimes without proper concern.",
    "example": "Everyone loved her for her blithe spirit.",
    "synonyms": [
      "cheerful",
      "carefree"
    ],
    "antonyms": [
      "cheerless",
      "anxious"
    ]
  },
  {
    "id": 67,
    "level": 2,
    "word": "Bohemian",
    "partOfSpeech": "adjective",
    "meaning": "Living in an unconventional, often artistic way.",
    "example": "The actor was known for his bohemian lifestyle.",
    "synonyms": [
      "unconventional",
      "nonconformist"
    ],
    "antonyms": [
      "conventional"
    ]
  },
  {
    "id": 68,
    "level": 2,
    "word": "Boisterous",
    "partOfSpeech": "adjective",
    "meaning": "Full of noisy enthusiasm and energy, and often roughness or wildness",
    "example": "She is good with children of all ages but might be a little too boisterous for toddlers.",
    "synonyms": [
      "raucous"
    ],
    "antonyms": [
      "calm",
      "serene"
    ]
  },
  {
    "id": 69,
    "level": 3,
    "word": "Boorish",
    "partOfSpeech": "adjective",
    "meaning": "Rude and lacking good manners.",
    "example": "He was a boorish man but had a good taste for music and brought Handel to England.",
    "synonyms": [
      "impolite",
      "uncouth"
    ],
    "antonyms": [
      "polite",
      "refined"
    ]
  },
  {
    "id": 70,
    "level": 3,
    "word": "Bouillon",
    "partOfSpeech": "noun",
    "meaning": "A clear liquid that is traditionally made by boiling meat, bones, and vegetables together.",
    "example": "You can use beef or chicken bouillon cubes for seasonings.",
    "synonyms": [
      "broth",
      "stock"
    ],
    "antonyms": []
  },
  {
    "id": 71,
    "level": 4,
    "word": "Bowdlerise",
    "partOfSpeech": "verb",
    "meaning": "To remove parts of a work of literature that are considered indecent; selectively remove",
    "example": "The editor bowdlerised those words and expressions which cannot with propriety be read aloud in a family.",
    "synonyms": [
      "censor",
      "expurgate"
    ],
    "antonyms": []
  },
  {
    "id": 72,
    "level": 4,
    "word": "Braggadocio",
    "partOfSpeech": "noun",
    "meaning": "Excessive boasting or arrogant self-praise.",
    "example": "His braggadocio annoyed his colleagues.",
    "synonyms": [
      "boastfulness",
      "swagger"
    ],
    "antonyms": [
      "modesty",
      "humility"
    ]
  },
  {
    "id": 73,
    "level": 4,
    "word": "Bravura",
    "partOfSpeech": "noun",
    "meaning": "Exceptional skill or brilliance in a performance.",
    "example": "The pianist displayed remarkable bravura.",
    "synonyms": [
      "virtuosity",
      "brilliance"
    ],
    "antonyms": []
  },
  {
    "id": 74,
    "level": 3,
    "word": "Cacophony",
    "partOfSpeech": "noun",
    "meaning": "An unpleasant combination of loud, often jarring sounds",
    "example": "We were greeted by a cacophony of sound as we entered the road.",
    "synonyms": [
      "dissonance",
      "discord"
    ],
    "antonyms": [
      "harmony"
    ]
  },
  {
    "id": 75,
    "level": 4,
    "word": "Cadge",
    "partOfSpeech": "verb",
    "meaning": "To scrounge or beg something from somebody; beg, mooch; panhandle.",
    "example": "Bob had to cadge a ride to work each day.",
    "synonyms": [
      "beg",
      "scrounge"
    ],
    "antonyms": []
  },
  {
    "id": 76,
    "level": 3,
    "word": "Cajole",
    "partOfSpeech": "verb",
    "meaning": "To persuade somebody to do something by flattery or gentle but persistent argument",
    "example": "Cher tried to cajole her father into letting her drive the family car.",
    "synonyms": [
      "coax"
    ],
    "antonyms": [
      "dissuade"
    ]
  },
  {
    "id": 77,
    "level": 2,
    "word": "Calamity",
    "partOfSpeech": "noun",
    "meaning": "A disastrous situation or event, misery or distress resulting from a disastrous event",
    "example": "As news of the calamity spread, offers of relief poured in to the stricken community.",
    "synonyms": [
      "catastrophe"
    ],
    "antonyms": [
      "boon"
    ]
  },
  {
    "id": 78,
    "level": 2,
    "word": "Callous",
    "partOfSpeech": "adjective",
    "meaning": "Showing no concern that other people are or might be hurt or upset; hardened; unfeeling.",
    "example": "His callous remarks upset the grieving family.",
    "synonyms": [
      "uncaring"
    ],
    "antonyms": [
      "warmhearted",
      "sensitive"
    ]
  },
  {
    "id": 79,
    "level": 4,
    "word": "Callow",
    "partOfSpeech": "adjective",
    "meaning": "Youthful; immature; inexperienced.",
    "example": "In both cases, his judgment showed just how callow he was.",
    "synonyms": [
      "immature",
      "inexperienced"
    ],
    "antonyms": [
      "mature",
      "experienced"
    ]
  },
  {
    "id": 80,
    "level": 2,
    "word": "Candid",
    "partOfSpeech": "adjective",
    "meaning": "Honest or direct in a way that people find either refreshing or distasteful, forthright, straightforward.",
    "example": "He is a candid politician.",
    "synonyms": [
      "outspoken",
      "frank"
    ],
    "antonyms": [
      "guarded",
      "secretive"
    ]
  },
  {
    "id": 81,
    "level": 3,
    "word": "Cantankerous",
    "partOfSpeech": "adjective",
    "meaning": "Easily angered and difficult to get along with, difficult to work with or use.",
    "example": "The doctor told the young man to go out and find the ugliest, most cantankerous woman he could find and marry her.",
    "synonyms": [
      "bad-tempered",
      "quarrelsome"
    ],
    "antonyms": [
      "pleasant",
      "agreeable"
    ]
  },
  {
    "id": 82,
    "level": 3,
    "word": "Capacious",
    "partOfSpeech": "adjective",
    "meaning": "Big enough to contain a large quantity",
    "example": "Sarah promised to open the room, and at the opening meeting the capacious building was crowded.",
    "synonyms": [
      "roomy",
      "spacious"
    ],
    "antonyms": [
      "cramped"
    ]
  },
  {
    "id": 83,
    "level": 4,
    "word": "Caprice",
    "partOfSpeech": "noun",
    "meaning": "A tendency to sudden impulsive decisions or changes of mind, a sudden unexpected action or change of mind",
    "example": "The decision was made on a sudden caprice.",
    "synonyms": [
      "impulse",
      "sudden change in attitude"
    ],
    "antonyms": [
      "steadfastness",
      "steady behaviour"
    ]
  },
  {
    "id": 84,
    "level": 3,
    "word": "Capricious",
    "partOfSpeech": "adjective",
    "meaning": "Tending to make sudden unexpected changes.",
    "example": "He proved utterly capricious in his dealings with his friends.",
    "synonyms": [
      "whimsical"
    ],
    "antonyms": [
      "predictable",
      "steadfast"
    ]
  },
  {
    "id": 85,
    "level": 3,
    "word": "Carnal",
    "partOfSpeech": "adjective",
    "meaning": "Fleshly; relating to physical appetites and desires",
    "example": "Is the public more interested in carnal pleasures than in spiritual matters?",
    "synonyms": [
      "sensual"
    ],
    "antonyms": [
      "chaste",
      "spiritual"
    ]
  },
  {
    "id": 86,
    "level": 4,
    "word": "Castigation",
    "partOfSpeech": "noun",
    "meaning": "Severe criticism or reprimand.",
    "example": "The official faced public castigation for his misconduct.",
    "synonyms": [
      "chastisement",
      "reprimand"
    ],
    "antonyms": [
      "praise",
      "commendation"
    ]
  },
  {
    "id": 87,
    "level": 2,
    "word": "Chide",
    "partOfSpeech": "verb",
    "meaning": "To scold or rebuke",
    "example": "Grandma began to chide Steven for his lying.",
    "synonyms": [
      "scold",
      "reprimand"
    ],
    "antonyms": [
      "praise"
    ]
  },
  {
    "id": 88,
    "level": 2,
    "word": "Chivalrous",
    "partOfSpeech": "adjective",
    "meaning": "Relating to or reflecting the values of the medieval code of knighthood, especially courtesy, self-sacrifice, and a sense of fair play",
    "example": "Essentially, you start off as a lowly squire and work your way up the ladders of society by performing chivalrous deeds.",
    "synonyms": [
      "gallant"
    ],
    "antonyms": [
      "boorish"
    ]
  },
  {
    "id": 89,
    "level": 4,
    "word": "Choleric",
    "partOfSpeech": "adjective",
    "meaning": "Showing or tending to show anger or irritation",
    "example": "He has a highly choleric temperament.",
    "synonyms": [
      "irritable"
    ],
    "antonyms": [
      "calm",
      "even-tempered"
    ]
  },
  {
    "id": 90,
    "level": 4,
    "word": "Churlish",
    "partOfSpeech": "adjective",
    "meaning": "Characteristic of somebody with bad manners; boorish; rude.",
    "example": "Dismayed by his churlish manners at the party, the girls vowed never to invite him again.",
    "synonyms": [
      "rude",
      "impolite"
    ],
    "antonyms": [
      "courteous",
      "polite"
    ]
  },
  {
    "id": 91,
    "level": 3,
    "word": "Circuitous",
    "partOfSpeech": "adjective",
    "meaning": "Lengthy because very indirect",
    "example": "Rivers are often uneven, untidy and take circuitous courses.",
    "synonyms": [
      "roundabout",
      "indirect"
    ],
    "antonyms": [
      "direct"
    ]
  },
  {
    "id": 92,
    "level": 3,
    "word": "Circumspect",
    "partOfSpeech": "adjective",
    "meaning": "Judicious, Vigilant, watchful and discreet; prudent, well-considered",
    "example": "She was circumspect when discussing confidential information.",
    "synonyms": [
      "cautious",
      "prudent"
    ],
    "antonyms": [
      "reckless"
    ]
  },
  {
    "id": 93,
    "level": 3,
    "word": "Clandestine",
    "partOfSpeech": "adjective",
    "meaning": "Needing to be concealed, usually because it is illegal or unauthorized; secret.",
    "example": "After avoiding their chaperon, the lovers had a clandestine meeting.",
    "synonyms": [
      "secret"
    ],
    "antonyms": [
      "open"
    ]
  },
  {
    "id": 94,
    "level": 3,
    "word": "Clemency",
    "partOfSpeech": "noun",
    "meaning": "Mercy or leniency, especially towards an offender.",
    "example": "The clemency petition of the war criminal has been rejected.",
    "synonyms": [
      "mercy",
      "leniency"
    ],
    "antonyms": [
      "severity",
      "harshness"
    ]
  },
  {
    "id": 95,
    "level": 1,
    "word": "Claustrophobia",
    "partOfSpeech": "noun",
    "meaning": "An intense fear of enclosed spaces.",
    "example": "His claustrophobia made travelling in crowded lifts difficult.",
    "synonyms": [
      "fear of enclosed spaces"
    ],
    "antonyms": []
  },
  {
    "id": 96,
    "level": 2,
    "word": "Clique",
    "partOfSpeech": "noun",
    "meaning": "A close group of friends or coworkers with similar interests and goals, whom outsiders regard as excluding them",
    "example": "Fitzgerald wished that he belonged to the clique of popular athletes and big men on campus who seemed to run Princeton's social life.",
    "synonyms": [
      "coterie",
      "exclusive group"
    ],
    "antonyms": []
  },
  {
    "id": 97,
    "level": 2,
    "word": "Coerce",
    "partOfSpeech": "verb",
    "meaning": "To make somebody do something against his or her will by using force or threats",
    "example": "A leader doesn't coerce people into change that they resist.",
    "synonyms": [
      "compel",
      "force"
    ],
    "antonyms": []
  },
  {
    "id": 98,
    "level": 3,
    "word": "Cogent",
    "partOfSpeech": "adjective",
    "meaning": "Clear, logical, and convincing.",
    "example": "She presented a cogent argument for the change.",
    "synonyms": [
      "convincing",
      "compelling"
    ],
    "antonyms": [
      "unconvincing"
    ]
  },
  {
    "id": 99,
    "level": 4,
    "word": "Cogitate",
    "partOfSpeech": "verb",
    "meaning": "To think deeply and carefully about something.",
    "example": "The philosopher cogitated about the meaning of life.",
    "synonyms": [
      "ponder",
      "reflect"
    ],
    "antonyms": []
  },
  {
    "id": 100,
    "level": 3,
    "word": "Cognizance",
    "partOfSpeech": "noun",
    "meaning": "Knowledge or awareness of something, the extent or range of what somebody can know and understand",
    "example": "The committee took cognizance of the new evidence.",
    "synonyms": [
      "awareness",
      "knowledge"
    ],
    "antonyms": [
      "ignorance"
    ]
  },
  {
    "id": 101,
    "level": 1,
    "word": "Comprehensive",
    "partOfSpeech": "adjective",
    "meaning": "Complete and including everything that is necessary",
    "example": "The taxation reforms initiated are comprehensive in nature and scope.",
    "synonyms": [
      "exhaustive",
      "complete"
    ],
    "antonyms": [
      "partial",
      "incomplete"
    ]
  },
  {
    "id": 102,
    "level": 3,
    "word": "Conciliatory",
    "partOfSpeech": "adjective",
    "meaning": "Tending to conciliate; resolve differences, to work with opposing parties with the goal of bringing them to an agreement or reconciliation",
    "example": "He has not seen the need to change his ways or become more conciliatory.",
    "synonyms": [
      "pacifying"
    ],
    "antonyms": [
      "provocative"
    ]
  },
  {
    "id": 103,
    "level": 1,
    "word": "Concise",
    "partOfSpeech": "adjective",
    "meaning": "Expressing information clearly in few words.",
    "example": "Her answer was concise and easy to understand.",
    "synonyms": [
      "brief",
      "succinct"
    ],
    "antonyms": [
      "verbose",
      "wordy"
    ]
  },
  {
    "id": 104,
    "level": 2,
    "word": "Concoct",
    "partOfSpeech": "verb",
    "meaning": "Prepare by combining; make up in concert.",
    "example": "How did the inventive chef ever concoct such a strange dish?",
    "synonyms": [
      "formulate",
      "invent"
    ],
    "antonyms": []
  },
  {
    "id": 105,
    "level": 2,
    "word": "Concur",
    "partOfSpeech": "verb",
    "meaning": "To have the same opinion as somebody else, reach agreement independently on a specific point",
    "example": "We are in broad agreement with the recommendations and are happy to concur with the conclusions on the key issues as identified.",
    "synonyms": [
      "agree",
      "assent"
    ],
    "antonyms": [
      "disagree",
      "dissent"
    ]
  },
  {
    "id": 106,
    "level": 5,
    "word": "Condign",
    "partOfSpeech": "adjective",
    "meaning": "Well deserved and completely appropriate (almost always in the sense of deservedly severe, as in condign punishment).",
    "example": "To be concerned about a possible miscarriage of justice is rational; to brood over a guilty man's just and condign punishment makes no sense.",
    "synonyms": [
      "deserved",
      "merited"
    ],
    "antonyms": [
      "undeserved"
    ]
  },
  {
    "id": 107,
    "level": 1,
    "word": "Confirm",
    "partOfSpeech": "verb",
    "meaning": "To validate",
    "example": "The presence of untested chemicals was confirmed by the inspectors.",
    "synonyms": [
      "verify",
      "validate"
    ],
    "antonyms": [
      "disprove",
      "contradict"
    ]
  },
  {
    "id": 108,
    "level": 1,
    "word": "Confiscate",
    "partOfSpeech": "verb",
    "meaning": "To take somebody's property with authority, or appropriate property for personal use as if with authority",
    "example": "The goods were confiscated by customs.",
    "synonyms": [
      "impound",
      "seize",
      "to seize by authority"
    ],
    "antonyms": [
      "restore"
    ]
  },
  {
    "id": 109,
    "level": 2,
    "word": "Conjecture",
    "partOfSpeech": "noun",
    "meaning": "The formation of judgments or opinions on the basis of incomplete or inconclusive information.",
    "example": "The origin of this ritual is a matter of conjecture.",
    "synonyms": [
      "guess"
    ],
    "antonyms": [
      "fact"
    ]
  },
  {
    "id": 110,
    "level": 2,
    "word": "Connoisseur",
    "partOfSpeech": "noun",
    "meaning": "A person who is especially competent to pass critical judgments in an art, particularly one of the fine arts, or in matters of taste",
    "example": "I am becoming a connoisseur of these sermons over the years.",
    "synonyms": [
      "expert",
      "discerning judge"
    ],
    "antonyms": [
      "novice"
    ]
  },
  {
    "id": 111,
    "level": 4,
    "word": "Connubial",
    "partOfSpeech": "adjective",
    "meaning": "Relating to marriage",
    "example": "Marriages in youth are more likely to produce connubial happiness.",
    "synonyms": [
      "conjugal",
      "marital"
    ],
    "antonyms": [
      "nonmarital"
    ]
  },
  {
    "id": 112,
    "level": 4,
    "word": "Consanguinity",
    "partOfSpeech": "noun",
    "meaning": "Relationship by descent from the same ancestor, and not by marriage or affinity, a close relationship or connection",
    "example": "Issues of consanguinity arise in several aspects of the law; it is directly relevant in determining whether a couple can marry.",
    "synonyms": [
      "blood relationship",
      "kinship"
    ],
    "antonyms": []
  },
  {
    "id": 113,
    "level": 2,
    "word": "Conscientious",
    "partOfSpeech": "adjective",
    "meaning": "Controlled by or done according to conscience; scrupulous, meticulous; careful; painstaking; particular, hard-working",
    "example": "He is a conscientious worker.",
    "synonyms": [
      "careful",
      "thorough",
      "diligent"
    ],
    "antonyms": [
      "careless"
    ]
  },
  {
    "id": 114,
    "level": 1,
    "word": "Conservation",
    "partOfSpeech": "noun",
    "meaning": "Protection and careful management of natural resources, wildlife, or cultural heritage.",
    "example": "Wildlife conservation helps protect endangered species.",
    "synonyms": [
      "preservation",
      "protection"
    ],
    "antonyms": [
      "destruction"
    ]
  },
  {
    "id": 115,
    "level": 2,
    "word": "Cumbersome",
    "partOfSpeech": "adjective",
    "meaning": "Awkward to carry or handle because of weight, size, or shape; difficult to use or deal with because of length or complexity",
    "example": "It is unlikely they would have taken their laptops before as they are too cumbersome to carry all day long.",
    "synonyms": [
      "unwieldy"
    ],
    "antonyms": [
      "manageable"
    ]
  },
  {
    "id": 116,
    "level": 5,
    "word": "Cynosure",
    "partOfSpeech": "noun",
    "meaning": "A person or thing that is the centre of attention or admiration.",
    "example": "The brilliant performance made her the cynosure of all eyes.",
    "synonyms": [
      "centre of attention",
      "focus of admiration"
    ],
    "antonyms": []
  },
  {
    "id": 117,
    "level": 2,
    "word": "Dainty",
    "partOfSpeech": "adjective",
    "meaning": "Delicately small and pretty.",
    "example": "Swiftly and skillfully, as if aided by invisible hands, her dainty fingers opened curtain and window.",
    "synonyms": [
      "delicate",
      "graceful"
    ],
    "antonyms": [
      "coarse",
      "clumsy"
    ]
  },
  {
    "id": 118,
    "level": 2,
    "word": "Damnation",
    "partOfSpeech": "noun",
    "meaning": "The act of sending someone to the state of being in hell",
    "example": "He believed that he would be condemned to eternal damnation for what he had done.",
    "synonyms": [
      "condemnation",
      "eternal punishment"
    ],
    "antonyms": [
      "salvation"
    ]
  },
  {
    "id": 119,
    "level": 1,
    "word": "Dampen",
    "partOfSpeech": "verb",
    "meaning": "To lose strength; make less strong or intense",
    "example": "The injury dampened the team's enthusiasm.",
    "synonyms": [
      "lessen",
      "reduce"
    ],
    "antonyms": [
      "intensify",
      "heighten"
    ]
  },
  {
    "id": 120,
    "level": 2,
    "word": "Dank",
    "partOfSpeech": "adjective",
    "meaning": "Wet, cold and unpleasant",
    "example": "The cellar was dank and smelled of mildew.",
    "synonyms": [
      "damp",
      "clammy"
    ],
    "antonyms": [
      "dry"
    ]
  },
  {
    "id": 121,
    "level": 2,
    "word": "Dapper",
    "partOfSpeech": "adjective",
    "meaning": "Describes a man who is neat and elegant in dress and manner; alert and lively or brisk",
    "example": "Dressing tastefully, he gave the impression of a dapper gentleman.",
    "synonyms": [
      "elegant"
    ],
    "antonyms": [
      "scruffy",
      "untidy"
    ]
  },
  {
    "id": 122,
    "level": 2,
    "word": "Daunt",
    "partOfSpeech": "verb",
    "meaning": "Intimidate; frighten",
    "example": "Mere words cannot daunt me, the hero answered the villain.",
    "synonyms": [
      "intimidate",
      "discourage"
    ],
    "antonyms": [
      "encourage",
      "embolden"
    ]
  },
  {
    "id": 123,
    "level": 2,
    "word": "Dauntless",
    "partOfSpeech": "adjective",
    "meaning": "Bold; fearless and determined",
    "example": "The dauntless soldier volunteered for the assignment.",
    "synonyms": [
      "fearless and determined"
    ],
    "antonyms": [
      "cowardly"
    ]
  },
  {
    "id": 124,
    "level": 2,
    "word": "Dawdle",
    "partOfSpeech": "verb",
    "meaning": "To walk or move slowly and reluctantly or idly, to spend far more time than is necessary in doing something",
    "example": "We'll get there in time if you don't dawdle.",
    "synonyms": [
      "linger",
      "dilly-dally"
    ],
    "antonyms": [
      "hurry"
    ]
  },
  {
    "id": 125,
    "level": 1,
    "word": "Dazed",
    "partOfSpeech": "adjective",
    "meaning": "Confused or unable to think clearly after a shock.",
    "example": "He looked dazed after the accident.",
    "synonyms": [
      "stunned",
      "confused"
    ],
    "antonyms": [
      "alert",
      "clear-headed"
    ]
  },
  {
    "id": 126,
    "level": 3,
    "word": "Dearth",
    "partOfSpeech": "noun",
    "meaning": "A scarcity of something",
    "example": "There is a dearth of funding for the project.",
    "synonyms": [
      "deficiency",
      "scarcity"
    ],
    "antonyms": [
      "glut",
      "abundance"
    ]
  },
  {
    "id": 127,
    "level": 2,
    "word": "Debacle",
    "partOfSpeech": "noun",
    "meaning": "A sudden disaster, defeat, or humiliating failure; a sudden breakup of river ice in the spring thaw",
    "example": "The product launch turned into a complete debacle.",
    "synonyms": [
      "fiasco",
      "disaster"
    ],
    "antonyms": [
      "triumph",
      "success"
    ]
  },
  {
    "id": 128,
    "level": 2,
    "word": "Defunct",
    "partOfSpeech": "adjective",
    "meaning": "No longer existing or functioning",
    "example": "Please inform me of any broken links or defunct sites.",
    "synonyms": [
      "inactive",
      "nonfunctioning"
    ],
    "antonyms": [
      "active",
      "functioning"
    ]
  },
  {
    "id": 129,
    "level": 3,
    "word": "Deify",
    "partOfSpeech": "verb",
    "meaning": "Turn into a god; idolize.",
    "example": "Admire the rock star all you want; just don't deify him.",
    "synonyms": [
      "idolise",
      "worship"
    ],
    "antonyms": []
  },
  {
    "id": 130,
    "level": 4,
    "word": "Deleterious",
    "partOfSpeech": "adjective",
    "meaning": "Having a harmful or damaging effect on somebody or something",
    "example": "No deleterious effects on the eyes have been reported.",
    "synonyms": [
      "harmful",
      "detrimental"
    ],
    "antonyms": [
      "harmless",
      "beneficial"
    ]
  },
  {
    "id": 131,
    "level": 3,
    "word": "Delineate",
    "partOfSpeech": "verb",
    "meaning": "To describe or explain something in detail, to sketch or draw something in outline, to indicate physical boundaries",
    "example": "He delineated the state of Texas on the map with a red pencil.",
    "synonyms": [
      "outline",
      "describe"
    ],
    "antonyms": []
  },
  {
    "id": 132,
    "level": 2,
    "word": "Delirium",
    "partOfSpeech": "noun",
    "meaning": "A state of severe confusion or disorientation, sometimes with hallucinations.",
    "example": "The patient experienced delirium during the high fever.",
    "synonyms": [
      "confusion",
      "disorientation"
    ],
    "antonyms": [
      "lucidity"
    ]
  },
  {
    "id": 133,
    "level": 3,
    "word": "Demagogue",
    "partOfSpeech": "noun",
    "meaning": "A person, esp. an orator or political leader, who gains power and popularity by arousing the emotions, passions, and prejudices of the people",
    "example": "The demagogue gained support by exploiting public fears.",
    "synonyms": [
      "rabble-rouser"
    ],
    "antonyms": []
  },
  {
    "id": 134,
    "level": 2,
    "word": "Demeanor",
    "partOfSpeech": "noun",
    "meaning": "Somebody's behavior, manner, or appearance, especially as it reflects on character",
    "example": "She gets along much better with Payal who has a gentle demeanor.",
    "synonyms": [
      "conduct",
      "manner"
    ],
    "antonyms": []
  },
  {
    "id": 135,
    "level": 2,
    "word": "Demise",
    "partOfSpeech": "noun",
    "meaning": "The death of somebody; the end of something that used to exist",
    "example": "Easy access to resources for homework answers could mean the demise of real learning in education.",
    "synonyms": [
      "end",
      "death"
    ],
    "antonyms": [
      "beginning",
      "birth"
    ]
  },
  {
    "id": 136,
    "level": 5,
    "word": "Demotic",
    "partOfSpeech": "adjective",
    "meaning": "Relating to ordinary people or everyday language.",
    "example": "The writer used demotic language rather than formal expressions.",
    "synonyms": [
      "vernacular",
      "colloquial"
    ],
    "antonyms": [
      "formal"
    ]
  },
  {
    "id": 137,
    "level": 3,
    "word": "Denigrate",
    "partOfSpeech": "verb",
    "meaning": "Blacken; criticize unfairly; disparage",
    "example": "All attempts to denigrate the character of our late president have failed; the people still love him and cherish his memory.",
    "synonyms": [
      "disparage",
      "belittle"
    ],
    "antonyms": [
      "praise"
    ]
  },
  {
    "id": 138,
    "level": 4,
    "word": "Denouement",
    "partOfSpeech": "noun",
    "meaning": "The final part of a story in which the plot is resolved.",
    "example": "The mystery's denouement revealed the culprit.",
    "synonyms": [
      "resolution",
      "conclusion"
    ],
    "antonyms": []
  },
  {
    "id": 139,
    "level": 3,
    "word": "Depravity",
    "partOfSpeech": "noun",
    "meaning": "A state of moral corruption, a morally corrupt or wicked act",
    "example": "The Bible teaches us that the answer lies in the depravity of the human heart.",
    "synonyms": [
      "immorality"
    ],
    "antonyms": [
      "righteousness"
    ]
  },
  {
    "id": 140,
    "level": 4,
    "word": "Depredation",
    "partOfSpeech": "noun",
    "meaning": "An attack involving plunder and pillage",
    "example": "Even after the depredations of the war with Iran, it remained a state whose provision of welfare was massive and efficient.",
    "synonyms": [
      "ravages",
      "plunder"
    ],
    "antonyms": []
  },
  {
    "id": 141,
    "level": 1,
    "word": "Depress",
    "partOfSpeech": "verb",
    "meaning": "To make someone feel sad or discouraged.",
    "example": "The disappointing results depressed the students.",
    "synonyms": [
      "sadden",
      "deject"
    ],
    "antonyms": [
      "cheer",
      "encourage"
    ]
  },
  {
    "id": 142,
    "level": 4,
    "word": "Dictum",
    "partOfSpeech": "noun",
    "meaning": "An authoritative saying, statement, or pronouncement",
    "example": "The coach often repeated the dictum that practice makes perfect.",
    "synonyms": [
      "maxim",
      "adage"
    ],
    "antonyms": []
  },
  {
    "id": 143,
    "level": 2,
    "word": "Digress",
    "partOfSpeech": "verb",
    "meaning": "To move away from the central topic or line of argument in speaking or writing, usually temporarily",
    "example": "In order to explain I need to digress slightly.",
    "synonyms": [
      "deviate",
      "stray"
    ],
    "antonyms": [
      "stay on topic"
    ]
  },
  {
    "id": 144,
    "level": 2,
    "word": "Dilapidated",
    "partOfSpeech": "adjective",
    "meaning": "Partly ruined or decayed, especially as a result of neglect",
    "example": "The dilapidated apartment flew to pieces during the artillery barrage.",
    "synonyms": [
      "ramshackle"
    ],
    "antonyms": [
      "pristine",
      "renovated"
    ]
  },
  {
    "id": 145,
    "level": 4,
    "word": "Dilettante",
    "partOfSpeech": "noun",
    "meaning": "Somebody who takes up a subject or interest in a superficial or desultory way",
    "example": "His ambitions were high, but he became a dilettante.",
    "synonyms": [
      "amateur"
    ],
    "antonyms": [
      "professional"
    ]
  },
  {
    "id": 146,
    "level": 1,
    "word": "Diligent",
    "partOfSpeech": "adjective",
    "meaning": "Showing persistent and hard-working effort in doing something",
    "example": "A diligent search was made, but without result.",
    "synonyms": [
      "industrious"
    ],
    "antonyms": [
      "lazy",
      "careless"
    ]
  },
  {
    "id": 147,
    "level": 3,
    "word": "Diminution",
    "partOfSpeech": "noun",
    "meaning": "A lessening, decreasing, or reduction of something",
    "example": "There is a gradual diminution with age in the power of some spinal reflexes, for example the knee-jerk reflex.",
    "synonyms": [
      "attenuation"
    ],
    "antonyms": [
      "growth"
    ]
  },
  {
    "id": 148,
    "level": 3,
    "word": "Dirge",
    "partOfSpeech": "noun",
    "meaning": "A song of mourning or lament, especially one about death or intended for a funeral",
    "example": "After his death the mourning pupil wrote a funeral dirge in memory of his master.",
    "synonyms": [
      "lament",
      "funeral song"
    ],
    "antonyms": []
  },
  {
    "id": 149,
    "level": 3,
    "word": "Disconsolate",
    "partOfSpeech": "adjective",
    "meaning": "Miserable or disappointed and unable to be cheered up",
    "example": "The disconsolate soul here found peace and pardon, and rejoiced with joy unspeakable.",
    "synonyms": [
      "dejected"
    ],
    "antonyms": [
      "content",
      "cheerful"
    ]
  },
  {
    "id": 150,
    "level": 2,
    "word": "Disdain",
    "partOfSpeech": "noun",
    "meaning": "A feeling of contempt or lack of respect.",
    "example": "He regarded the dishonest proposal with disdain.",
    "synonyms": [
      "contempt",
      "scorn"
    ],
    "antonyms": [
      "admiration",
      "respect"
    ]
  },
  {
    "id": 151,
    "level": 2,
    "word": "Disdainful",
    "partOfSpeech": "adjective",
    "meaning": "Showing contempt or lack of respect.",
    "example": "He tells a revealing anecdote about the disdainful attitude of the then United States captain, Arnold Palmer.",
    "synonyms": [
      "scornful",
      "contemptuous"
    ],
    "antonyms": [
      "respectful"
    ]
  },
  {
    "id": 152,
    "level": 3,
    "word": "Disgorge",
    "partOfSpeech": "verb",
    "meaning": "To pour out liquid, gas, or other contents in a gushing stream; to let a large number of people come out; to vomit",
    "example": "Living plants have been disgorging millions of tons of the potent greenhouse gas into the atmosphere every year.",
    "synonyms": [
      "expel"
    ],
    "antonyms": [
      "retain"
    ]
  },
  {
    "id": 153,
    "level": 1,
    "word": "Dormant",
    "partOfSpeech": "adjective",
    "meaning": "In an inactive state, when growth and development slow or cease; temporarily inactive or not in use",
    "example": "The volcano has been dormant for centuries.",
    "synonyms": [
      "latent"
    ],
    "antonyms": [
      "active"
    ]
  },
  {
    "id": 154,
    "level": 4,
    "word": "Doughty",
    "partOfSpeech": "adjective",
    "meaning": "Brave and determined, steadfastly courageous and resolute; valiant",
    "example": "He was a doughty warrior and found a deep joy in battle.",
    "synonyms": [
      "valiant",
      "courageous"
    ],
    "antonyms": [
      "cowardly"
    ]
  },
  {
    "id": 155,
    "level": 3,
    "word": "Dour",
    "partOfSpeech": "adjective",
    "meaning": "Severe or gloomy, and unfriendly and unresponsive toward others; grimly and stubbornly determined",
    "example": "The home side were never really in contention and their innings drifted into a dour struggle for a draw.",
    "synonyms": [
      "stern",
      "gloomy"
    ],
    "antonyms": [
      "cheerful"
    ]
  },
  {
    "id": 156,
    "level": 3,
    "word": "Dregs",
    "partOfSpeech": "noun",
    "meaning": "The least valuable or most unpleasant part of something, especially a group of people; the last remaining part",
    "example": "Only the dregs of the coffee remained in the cup.",
    "synonyms": [
      "residue"
    ],
    "antonyms": []
  },
  {
    "id": 157,
    "level": 1,
    "word": "Dubious",
    "partOfSpeech": "adjective",
    "meaning": "Not sure about an outcome or conclusion; likely to be dishonest, untrustworthy, or morally worrisome",
    "example": "I was a little dubious about whether or not to trust him.",
    "synonyms": [
      "suspicious",
      "doubtful"
    ],
    "antonyms": [
      "certain"
    ]
  },
  {
    "id": 158,
    "level": 4,
    "word": "Dulcet",
    "partOfSpeech": "adjective",
    "meaning": "Pleasant to hear, especially because of being soft or soothing",
    "example": "The dulcet sounds of the birds at dawn were soon drowned out by the roar of traffic in the city.",
    "synonyms": [
      "melodic"
    ],
    "antonyms": [
      "harsh"
    ]
  },
  {
    "id": 159,
    "level": 2,
    "word": "Dupe",
    "partOfSpeech": "verb",
    "meaning": "To persuade or induce somebody to do something by trickery or deception",
    "example": "He was duped into thinking that they intended to pay.",
    "synonyms": [
      "hoodwink",
      "fool"
    ],
    "antonyms": []
  },
  {
    "id": 160,
    "level": 2,
    "word": "Duress",
    "partOfSpeech": "noun",
    "meaning": "The use of force or threats to make somebody do something; illegal force or coercion",
    "example": "The statement you gave should be inadmissible in court because it was given under duress.",
    "synonyms": [
      "coercion",
      "compulsion"
    ],
    "antonyms": []
  },
  {
    "id": 161,
    "level": 2,
    "word": "Dwindle",
    "partOfSpeech": "verb",
    "meaning": "To decrease little by little in size, number, or intensity and approach zero",
    "example": "As the sun sets the light in the sky slowly dwindles into darkness.",
    "synonyms": [
      "diminish"
    ],
    "antonyms": [
      "increase"
    ]
  },
  {
    "id": 162,
    "level": 2,
    "word": "Earnest",
    "partOfSpeech": "adjective",
    "meaning": "Intensely or excessively serious and grave in manner or attitude; undertaken in a spirit of deep sincerity",
    "example": "She made an earnest appeal for help.",
    "synonyms": [
      "sincere",
      "serious"
    ],
    "antonyms": [
      "insincere",
      "frivolous"
    ]
  },
  {
    "id": 163,
    "level": 2,
    "word": "Eccentricity",
    "partOfSpeech": "noun",
    "meaning": "A quality of being unconventional, especially in a whimsical way",
    "example": "No one can deny that there has been considerable eccentricity in his treatment of his son.",
    "synonyms": [
      "strangeness"
    ],
    "antonyms": [
      "normality"
    ]
  },
  {
    "id": 164,
    "level": 3,
    "word": "Ecclesiastical",
    "partOfSpeech": "adjective",
    "meaning": "Belonging to or involving the Christian Church or clergy",
    "example": "Her work is mainly ecclesiastical and can be seen in many churches in East Anglia.",
    "synonyms": [
      "church-related",
      "clerical"
    ],
    "antonyms": [
      "secular"
    ]
  },
  {
    "id": 165,
    "level": 3,
    "word": "Echelon",
    "partOfSpeech": "noun",
    "meaning": "A level of authority or rank in an organization or system",
    "example": "She reached the highest echelon of management.",
    "synonyms": [
      "stratum"
    ],
    "antonyms": []
  },
  {
    "id": 166,
    "level": 3,
    "word": "Elegy",
    "partOfSpeech": "noun",
    "meaning": "A mournful or reflective poem, a poem written in elegiac couplets or stanzas",
    "example": "He wrote an elegy in memory of his friend.",
    "synonyms": [
      "lament",
      "mournful poem"
    ],
    "antonyms": []
  },
  {
    "id": 167,
    "level": 2,
    "word": "Eloquent",
    "partOfSpeech": "adjective",
    "meaning": "Said or saying something in a forceful, expressive, and persuasive way, expressing a thought clearly or movingly",
    "example": "She gave an eloquent speech about the importance of education.",
    "synonyms": [
      "articulate",
      "expressive"
    ],
    "antonyms": [
      "inarticulate"
    ]
  },
  {
    "id": 168,
    "level": 2,
    "word": "Elude",
    "partOfSpeech": "verb",
    "meaning": "To avoid; escape.",
    "example": "The businessman was shrewd enough to elude tax authorities.",
    "synonyms": [
      "evade",
      "escape"
    ],
    "antonyms": []
  },
  {
    "id": 169,
    "level": 2,
    "word": "Elusive",
    "partOfSpeech": "adjective",
    "meaning": "Difficult to find or catch, difficult to understand, define, or identify, hard to pin down",
    "example": "A clear understanding of how fiber might protect against colon cancer risk remains somewhat elusive.",
    "synonyms": [
      "hard to find",
      "hard to grasp"
    ],
    "antonyms": [
      "easy to find",
      "easy to grasp"
    ]
  },
  {
    "id": 170,
    "level": 3,
    "word": "Emaciated",
    "partOfSpeech": "adjective",
    "meaning": "Extremely thin, especially because of starvation or illness",
    "example": "Deep down in the recesses of the coffin lay an emaciated figure.",
    "synonyms": [
      "gaunt",
      "underweight"
    ],
    "antonyms": [
      "plump"
    ]
  },
  {
    "id": 171,
    "level": 2,
    "word": "Embargo",
    "partOfSpeech": "noun",
    "meaning": "A government order restricting or prohibiting commerce, especially trade in a given commodity or with a particular nation",
    "example": "The government imposed an embargo on imports of the product.",
    "synonyms": [
      "ban",
      "prohibition"
    ],
    "antonyms": []
  },
  {
    "id": 172,
    "level": 2,
    "word": "Embellish",
    "partOfSpeech": "verb",
    "meaning": "To increase the beauty of something by adding ornaments or decorations; to make an account more interesting by exaggerating details",
    "example": "They embellished the Christmas tree with ornaments and candy canes.",
    "synonyms": [
      "adorn"
    ],
    "antonyms": [
      "deface"
    ]
  },
  {
    "id": 173,
    "level": 2,
    "word": "Embezzlement",
    "partOfSpeech": "noun",
    "meaning": "The dishonest appropriation of money or property entrusted to one's care.",
    "example": "The accountant was convicted of embezzlement.",
    "synonyms": [
      "misappropriation",
      "theft"
    ],
    "antonyms": []
  },
  {
    "id": 174,
    "level": 3,
    "word": "Embroil",
    "partOfSpeech": "verb",
    "meaning": "To involve somebody or yourself in trouble, disagreement, or conflict; to make something confused or overly complicated",
    "example": "Thousands of workers in Thailand are currently embroiled in a row over energy privatization.",
    "synonyms": [
      "entangle",
      "involve"
    ],
    "antonyms": [
      "extricate",
      "disentangle"
    ]
  },
  {
    "id": 175,
    "level": 4,
    "word": "Emolument",
    "partOfSpeech": "noun",
    "meaning": "A payment for work done",
    "example": "The Chairman and Convenor work voluntarily, while the Secretary receives a small emolument for a part-time job.",
    "synonyms": [
      "compensation"
    ],
    "antonyms": []
  },
  {
    "id": 176,
    "level": 1,
    "word": "Encounter",
    "partOfSpeech": "verb",
    "meaning": "To meet or come across someone or something, often unexpectedly.",
    "example": "We encountered several difficulties during the project.",
    "synonyms": [
      "meet",
      "come across"
    ],
    "antonyms": [
      "avoid"
    ]
  },
  {
    "id": 177,
    "level": 1,
    "word": "Endeavour",
    "partOfSpeech": "verb",
    "meaning": "To try hard to achieve something.",
    "example": "The students endeavoured to succeed in their project.",
    "synonyms": [
      "strive",
      "attempt"
    ],
    "antonyms": [
      "give up"
    ]
  },
  {
    "id": 178,
    "level": 4,
    "word": "Enervate",
    "partOfSpeech": "verb",
    "meaning": "Sap your strength; to weaken somebody's physical, mental, or moral vitality",
    "example": "I was feeling quite enervated by the strain of moving.",
    "synonyms": [
      "debilitate"
    ],
    "antonyms": [
      "empower"
    ]
  },
  {
    "id": 179,
    "level": 3,
    "word": "Eschew",
    "partOfSpeech": "verb",
    "meaning": "To avoid doing or using something on principle or as a matter of course",
    "example": "The moment you eschew evil, love will automatically enter your heart.",
    "synonyms": [
      "avoid",
      "shun"
    ],
    "antonyms": [
      "embrace"
    ]
  },
  {
    "id": 180,
    "level": 4,
    "word": "Eulogistic",
    "partOfSpeech": "adjective",
    "meaning": "Full of praise for somebody or something",
    "example": "At this time we also find the first record of narrative rather than eulogistic poetry.",
    "synonyms": [
      "laudatory"
    ],
    "antonyms": [
      "critical"
    ]
  },
  {
    "id": 181,
    "level": 2,
    "word": "Eulogy",
    "partOfSpeech": "noun",
    "meaning": "A speech or piece of writing that praises somebody or something very highly, especially a tribute to somebody who has recently died",
    "example": "This Saturday, I have been asked to deliver the eulogy at his memorial service at St Giles Cathedral in Edinburgh.",
    "synonyms": [
      "tribute"
    ],
    "antonyms": [
      "criticism"
    ]
  },
  {
    "id": 182,
    "level": 2,
    "word": "Euphemism",
    "partOfSpeech": "noun",
    "meaning": "A word or phrase used in place of a term that might be considered too direct, harsh, unpleasant, or offensive",
    "example": "Being treated like a girl is a common euphemism for not being taken seriously.",
    "synonyms": [
      "mild expression",
      "indirect expression"
    ],
    "antonyms": [
      "dysphemism"
    ]
  },
  {
    "id": 183,
    "level": 2,
    "word": "Euthanasia",
    "partOfSpeech": "noun",
    "meaning": "The deliberate ending of a person's life to relieve suffering, typically in a medical context.",
    "example": "The class discussed the ethical issues surrounding euthanasia.",
    "synonyms": [
      "mercy killing"
    ],
    "antonyms": []
  },
  {
    "id": 184,
    "level": 2,
    "word": "Evoke",
    "partOfSpeech": "verb",
    "meaning": "To bring to mind a memory or feeling, especially from the past, to provoke a particular reaction or feeling",
    "example": "The photograph evoked memories of her childhood.",
    "synonyms": [
      "elicit",
      "arouse"
    ],
    "antonyms": []
  },
  {
    "id": 185,
    "level": 2,
    "word": "Exacerbate",
    "partOfSpeech": "verb",
    "meaning": "To make an already bad or problematic situation worse",
    "example": "Her silence merely exacerbated the problem.",
    "synonyms": [
      "aggravate"
    ],
    "antonyms": [
      "improve"
    ]
  },
  {
    "id": 186,
    "level": 4,
    "word": "Exaction",
    "partOfSpeech": "noun",
    "meaning": "The act of demanding or obtaining something, especially payment, by authority or force.",
    "example": "The merchants complained about the exaction of excessive fees.",
    "synonyms": [
      "forcible demand",
      "levy"
    ],
    "antonyms": []
  },
  {
    "id": 187,
    "level": 2,
    "word": "Excruciating",
    "partOfSpeech": "adjective",
    "meaning": "Extremely painful, physically or emotionally; intolerably embarrassing, tedious, or irritating",
    "example": "The first act was bad enough, but the second was just excruciating.",
    "synonyms": [
      "unbearable"
    ],
    "antonyms": [
      "mild"
    ]
  },
  {
    "id": 188,
    "level": 4,
    "word": "Exculpate",
    "partOfSpeech": "verb",
    "meaning": "To free somebody from blame or accusation of guilt",
    "example": "The new evidence helped exculpate the accused.",
    "synonyms": [
      "absolve",
      "exonerate"
    ],
    "antonyms": [
      "incriminate",
      "blame"
    ]
  },
  {
    "id": 189,
    "level": 1,
    "word": "Exhaustive",
    "partOfSpeech": "adjective",
    "meaning": "Including all relevant details or possibilities.",
    "example": "The investigators conducted an exhaustive search.",
    "synonyms": [
      "comprehensive",
      "thorough"
    ],
    "antonyms": [
      "partial",
      "incomplete"
    ]
  },
  {
    "id": 190,
    "level": 3,
    "word": "Exhort",
    "partOfSpeech": "verb",
    "meaning": "To urge somebody strongly and earnestly to do something; to give somebody urgent or earnest advice",
    "example": "The artist's real function is merely to exhibit things. He should not prove things nor exhort men to good works.",
    "synonyms": [
      "urge",
      "encourage"
    ],
    "antonyms": [
      "dissuade",
      "discourage"
    ]
  },
  {
    "id": 191,
    "level": 3,
    "word": "Exhume",
    "partOfSpeech": "verb",
    "meaning": "To dig up something buried, especially a body.",
    "example": "Archaeologists received permission to exhume the remains.",
    "synonyms": [
      "unearth",
      "disinter"
    ],
    "antonyms": [
      "bury",
      "inter"
    ]
  },
  {
    "id": 192,
    "level": 3,
    "word": "Extol",
    "partOfSpeech": "verb",
    "meaning": "To praise somebody or something with great enthusiasm and admiration",
    "example": "Sandra was so enamored of her new boyfriend that she was constantly attempting to extol his virtues to all her friends.",
    "synonyms": [
      "praise",
      "laud"
    ],
    "antonyms": [
      "criticise",
      "denounce"
    ]
  },
  {
    "id": 193,
    "level": 2,
    "word": "Extravaganza",
    "partOfSpeech": "noun",
    "meaning": "A lavish and spectacular entertainment, any spectacular or elaborate display",
    "example": "The festival ended with a musical extravaganza.",
    "synonyms": [
      "spectacle",
      "lavish show"
    ],
    "antonyms": []
  },
  {
    "id": 194,
    "level": 1,
    "word": "Extravert",
    "partOfSpeech": "noun",
    "meaning": "A person who is outgoing and enjoys social interaction.",
    "example": "As an extravert, she enjoys meeting new people.",
    "synonyms": [
      "extrovert",
      "outgoing person"
    ],
    "antonyms": [
      "introvert"
    ]
  },
  {
    "id": 195,
    "level": 3,
    "word": "Facetious",
    "partOfSpeech": "adjective",
    "meaning": "Intended to be humorous but often silly or inappropriate, tongue in cheek",
    "example": "His facetious remark was inappropriate at the serious meeting.",
    "synonyms": [
      "flippant",
      "jocular"
    ],
    "antonyms": [
      "serious"
    ]
  },
  {
    "id": 196,
    "level": 5,
    "word": "Factotum",
    "partOfSpeech": "noun",
    "meaning": "Somebody employed to do a variety of jobs for somebody else",
    "example": "My boss had just hired a factotum to do a variety of jobs.",
    "synonyms": [
      "personal assistant"
    ],
    "antonyms": []
  },
  {
    "id": 197,
    "level": 3,
    "word": "Fallacious",
    "partOfSpeech": "adjective",
    "meaning": "Deceptive; containing or involving a mistaken belief or idea, misleading",
    "example": "It is fallacious to assume that addicts necessarily use the greatest quantities.",
    "synonyms": [
      "erroneous",
      "unsound"
    ],
    "antonyms": [
      "valid",
      "sound"
    ]
  },
  {
    "id": 198,
    "level": 2,
    "word": "Fallible",
    "partOfSpeech": "adjective",
    "meaning": "Liable to make mistakes, liable to be wrong or misleading",
    "example": "Even experienced experts are fallible.",
    "synonyms": [
      "error-prone",
      "imperfect"
    ],
    "antonyms": [
      "infallible"
    ]
  },
  {
    "id": 199,
    "level": 1,
    "word": "Fantastic",
    "partOfSpeech": "adjective",
    "meaning": "Extraordinarily good or impressive.",
    "example": "The team did a fantastic job.",
    "synonyms": [
      "wonderful",
      "excellent"
    ],
    "antonyms": [
      "terrible",
      "poor"
    ]
  },
  {
    "id": 200,
    "level": 3,
    "word": "Fastidious",
    "partOfSpeech": "adjective",
    "meaning": "Giving too much attention to small details",
    "example": "He is very fastidious about how a party is to be arranged.",
    "synonyms": [
      "meticulous"
    ],
    "antonyms": [
      "uncritical"
    ]
  },
  {
    "id": 201,
    "level": 1,
    "word": "Fatigue",
    "partOfSpeech": "noun",
    "meaning": "Extreme tiredness or weariness resulting from physical or mental activity",
    "example": "Rahul became weak with fatigue after the long march.",
    "synonyms": [
      "exhaustion",
      "weariness"
    ],
    "antonyms": [
      "energy"
    ]
  },
  {
    "id": 202,
    "level": 4,
    "word": "Fatuous",
    "partOfSpeech": "adjective",
    "meaning": "Showing a lack of intelligence or thought combined with complacency",
    "example": "The employee was fired for his fatuous and unprofessional attitude toward customers.",
    "synonyms": [
      "absurd"
    ],
    "antonyms": [
      "sensible"
    ]
  },
  {
    "id": 203,
    "level": 3,
    "word": "Faux Pas",
    "partOfSpeech": "noun",
    "meaning": "An embarrassing mistake that breaks a social convention",
    "example": "I committed a terrible faux pas at the office Christmas Party when I commented to my friend that I didn't like my boss who was standing directly behind me.",
    "synonyms": [
      "blunder"
    ],
    "antonyms": []
  },
  {
    "id": 204,
    "level": 3,
    "word": "Fawning",
    "partOfSpeech": "adjective",
    "meaning": "Excessively flattering or submissive in order to gain favour.",
    "example": "The manager was uncomfortable with the employee's fawning praise.",
    "synonyms": [
      "obsequious",
      "sycophantic"
    ],
    "antonyms": [
      "assertive"
    ]
  },
  {
    "id": 205,
    "level": 2,
    "word": "Fiasco",
    "partOfSpeech": "noun",
    "meaning": "A complete and embarrassing failure",
    "example": "The badly organised event turned into a fiasco.",
    "synonyms": [
      "disaster",
      "debacle"
    ],
    "antonyms": [
      "success",
      "triumph"
    ]
  },
  {
    "id": 206,
    "level": 2,
    "word": "Fickle",
    "partOfSpeech": "adjective",
    "meaning": "Likely to change one's feelings suddenly, especially in affections, intentions, loyalties, or preferences",
    "example": "The world of popular music is notoriously fickle.",
    "synonyms": [
      "mercurial",
      "erratic",
      "changeable"
    ],
    "antonyms": [
      "constant",
      "steady",
      "consistent",
      "loyal"
    ]
  },
  {
    "id": 207,
    "level": 3,
    "word": "Filch",
    "partOfSpeech": "verb",
    "meaning": "To steal something opportunistically, usually a small item or amount of little value",
    "example": "The thief tried to filch a wallet from the bag.",
    "synonyms": [
      "steal",
      "purloin"
    ],
    "antonyms": []
  },
  {
    "id": 208,
    "level": 1,
    "word": "Filthy",
    "partOfSpeech": "adjective",
    "meaning": "Extremely or disgustingly dirty, considered extremely morally objectionable or obscene",
    "example": "Your hands are filthy.",
    "synonyms": [
      "unclean"
    ],
    "antonyms": [
      "clean"
    ]
  },
  {
    "id": 209,
    "level": 1,
    "word": "Flabby",
    "partOfSpeech": "adjective",
    "meaning": "Having excess body fat or sagging flesh, done without vitality or force",
    "example": "We all have hang-ups about our appearance, whether it's our flabby arms or discolored teeth.",
    "synonyms": [
      "limp",
      "soft"
    ],
    "antonyms": [
      "firm",
      "toned"
    ]
  },
  {
    "id": 210,
    "level": 3,
    "word": "Flaccid",
    "partOfSpeech": "adjective",
    "meaning": "Soft, limp, or lacking firmness; lacking energy, enthusiasm, or competence",
    "example": "His sedentary life had left him with flaccid muscles.",
    "synonyms": [
      "loose"
    ],
    "antonyms": [
      "firm",
      "taut"
    ]
  },
  {
    "id": 211,
    "level": 2,
    "word": "Flamboyant",
    "partOfSpeech": "adjective",
    "meaning": "Showy and dashing in a self-satisfied way, brightly colored and striking, elaborate or richly decorated",
    "example": "Tameka was flamboyant with her over-the-top gestures and physical drama.",
    "synonyms": [
      "gaudy"
    ],
    "antonyms": [
      "reserved",
      "quiet"
    ]
  },
  {
    "id": 212,
    "level": 2,
    "word": "Fledgling",
    "partOfSpeech": "noun",
    "meaning": "A young bird that has recently acquired flight feathers, or a beginner; here, a beginner.",
    "example": "The fledgling needed guidance from an experienced journalist.",
    "synonyms": [
      "novice",
      "beginner"
    ],
    "antonyms": [
      "expert",
      "veteran"
    ]
  },
  {
    "id": 213,
    "level": 2,
    "word": "Flippant",
    "partOfSpeech": "adjective",
    "meaning": "Showing a lack of seriousness that is thought inappropriate",
    "example": "When Mark told Mona he loved her, she dismissed his earnest declaration with a flippant 'Oh, you say that to all the girls'.",
    "synonyms": [
      "frivolous",
      "disrespectful"
    ],
    "antonyms": [
      "serious"
    ]
  },
  {
    "id": 214,
    "level": 2,
    "word": "Flounder",
    "partOfSpeech": "verb",
    "meaning": "To act in a way that shows confusion or a lack of purpose, to have serious problems and be close to failing",
    "example": "The struggling business began to flounder.",
    "synonyms": [
      "struggle",
      "founder"
    ],
    "antonyms": [
      "thrive",
      "flourish"
    ]
  },
  {
    "id": 215,
    "level": 1,
    "word": "Fluke",
    "partOfSpeech": "noun",
    "meaning": "Something surprising or unexpected that happens by accident, stroke of luck",
    "example": "That was a fluke; I got an A without studying.",
    "synonyms": [
      "stroke of luck",
      "chance occurrence"
    ],
    "antonyms": []
  },
  {
    "id": 216,
    "level": 1,
    "word": "Foe",
    "partOfSpeech": "noun",
    "meaning": "An enemy or opponent of somebody or something",
    "example": "He is neither a friend nor a foe.",
    "synonyms": [
      "antagonist"
    ],
    "antonyms": [
      "friend"
    ]
  },
  {
    "id": 217,
    "level": 3,
    "word": "Foment",
    "partOfSpeech": "verb",
    "meaning": "To cause or stir up trouble or rebellion",
    "example": "The false rumours helped foment unrest.",
    "synonyms": [
      "incite",
      "instigate"
    ],
    "antonyms": [
      "quell",
      "suppress"
    ]
  },
  {
    "id": 218,
    "level": 2,
    "word": "Frugality",
    "partOfSpeech": "noun",
    "meaning": "The practice of using money or resources sparingly.",
    "example": "Her frugality helped her save money for university.",
    "synonyms": [
      "thrift",
      "economy"
    ],
    "antonyms": [
      "extravagance",
      "wastefulness"
    ]
  },
  {
    "id": 219,
    "level": 2,
    "word": "Furor",
    "partOfSpeech": "noun",
    "meaning": "An angry or indignant public reaction to something, a state of intense excitement or activity",
    "example": "The verdict of not guilty created a furor in the courtroom.",
    "synonyms": [
      "uproar",
      "frenzy"
    ],
    "antonyms": [
      "calm"
    ]
  },
  {
    "id": 220,
    "level": 3,
    "word": "Furtive",
    "partOfSpeech": "adjective",
    "meaning": "Done in a way that is intended to escape notice; giving the impression of somebody who has something to hide",
    "example": "He gave a furtive look at the deserted shops on the opposite side of the road.",
    "synonyms": [
      "sneaky",
      "stealthy"
    ],
    "antonyms": [
      "open"
    ]
  },
  {
    "id": 221,
    "level": 4,
    "word": "Fusillade",
    "partOfSpeech": "noun",
    "meaning": "A rapid or simultaneous discharge of firearms, or a barrage of criticism.",
    "example": "The proposal met with a fusillade of criticism.",
    "synonyms": [
      "barrage",
      "volley"
    ],
    "antonyms": []
  },
  {
    "id": 222,
    "level": 3,
    "word": "Gabble",
    "partOfSpeech": "verb",
    "meaning": "To speak or say something rapidly and incoherently, to make the high throaty sounds that geese make",
    "example": "The man gabbled loudly as she stared into space.",
    "synonyms": [
      "prattle"
    ],
    "antonyms": []
  },
  {
    "id": 223,
    "level": 4,
    "word": "Gadfly",
    "partOfSpeech": "noun",
    "meaning": "A person who persistently challenges or annoys others, often by criticising accepted ideas.",
    "example": "The journalist became a gadfly to the local authorities.",
    "synonyms": [
      "persistent critic",
      "provocateur"
    ],
    "antonyms": []
  },
  {
    "id": 224,
    "level": 2,
    "word": "Gaiety",
    "partOfSpeech": "noun",
    "meaning": "A lighthearted and lively feeling or way of behaving, joyful and lively activity or festivity",
    "example": "Gaiety gives cricket its character.",
    "synonyms": [
      "joviality",
      "jollity"
    ],
    "antonyms": [
      "gloom",
      "sadness"
    ]
  },
  {
    "id": 225,
    "level": 2,
    "word": "Gall",
    "partOfSpeech": "noun",
    "meaning": "Bold and impudent behaviour or attitude.",
    "example": "He had the gall to demand an apology after insulting her.",
    "synonyms": [
      "audacity",
      "impudence"
    ],
    "antonyms": []
  },
  {
    "id": 226,
    "level": 2,
    "word": "Gargoyle",
    "partOfSpeech": "noun",
    "meaning": "A spout in the form of a grotesque animal or human figure that projects from the gutter of a building",
    "example": "A stone gargoyle drained rainwater from the roof of the cathedral.",
    "synonyms": [
      "grotesque figure"
    ],
    "antonyms": []
  },
  {
    "id": 227,
    "level": 3,
    "word": "Garish",
    "partOfSpeech": "adjective",
    "meaning": "Unpleasantly bright or showy.",
    "example": "The painting was pathetic as the depiction was garish.",
    "synonyms": [
      "gaudy",
      "flashy"
    ],
    "antonyms": [
      "subdued",
      "tasteful"
    ]
  },
  {
    "id": 228,
    "level": 3,
    "word": "Garrulous",
    "partOfSpeech": "adjective",
    "meaning": "Excessively or pointlessly talkative, using many or too many words",
    "example": "She was unable to sleep on the flight because of the garrulous passenger sitting beside her.",
    "synonyms": [
      "talkative"
    ],
    "antonyms": [
      "taciturn",
      "reticent"
    ]
  },
  {
    "id": 229,
    "level": 4,
    "word": "Gauche",
    "partOfSpeech": "adjective",
    "meaning": "Lacking grace or tact in social situations",
    "example": "Some people use a fork to eat pizza because they think it is gauche to use their fingers.",
    "synonyms": [
      "awkward"
    ],
    "antonyms": [
      "elegant"
    ]
  },
  {
    "id": 230,
    "level": 2,
    "word": "Gaudy",
    "partOfSpeech": "adjective",
    "meaning": "Brightly colored or showily decorated to an unpleasant or vulgar degree",
    "example": "The room was decorated with gaudy colours.",
    "synonyms": [
      "extravagant",
      "showy"
    ],
    "antonyms": [
      "tasteful"
    ]
  },
  {
    "id": 231,
    "level": 2,
    "word": "Gaunt",
    "partOfSpeech": "adjective",
    "meaning": "Extremely thin and bony in appearance, stark in outline or appearance",
    "example": "He looked gaunt after his prolonged illness.",
    "synonyms": [
      "haggard",
      "emaciated"
    ],
    "antonyms": [
      "plump"
    ]
  },
  {
    "id": 232,
    "level": 2,
    "word": "Goad",
    "partOfSpeech": "verb",
    "meaning": "To provoke or incite somebody into action, to prod an animal with a long pointed stick",
    "example": "His friends tried to goad him into accepting the challenge.",
    "synonyms": [
      "prod",
      "incite"
    ],
    "antonyms": [
      "deter",
      "discourage"
    ]
  },
  {
    "id": 233,
    "level": 2,
    "word": "Gouge",
    "partOfSpeech": "verb",
    "meaning": "To cut or scoop a hole or groove in something; to cheat somebody by demanding an unreasonably high price",
    "example": "The carpenter used a chisel to gouge a groove in the wood.",
    "synonyms": [
      "scoop out",
      "carve out"
    ],
    "antonyms": []
  },
  {
    "id": 234,
    "level": 2,
    "word": "Grandiose",
    "partOfSpeech": "adjective",
    "meaning": "Excessively ambitious or impressive in a pretentious way.",
    "example": "The aged matinee idol still had grandiose notions of his supposed importance in the theatrical world.",
    "synonyms": [
      "pretentious",
      "overambitious"
    ],
    "antonyms": [
      "modest"
    ]
  },
  {
    "id": 235,
    "level": 2,
    "word": "Gratify",
    "partOfSpeech": "verb",
    "meaning": "To make somebody feel pleased or satisfied, to satisfy a desire",
    "example": "I wish I could gratify your needs but I just do not have the time.",
    "synonyms": [
      "satisfy",
      "pacify"
    ],
    "antonyms": [
      "displease"
    ]
  },
  {
    "id": 236,
    "level": 3,
    "word": "Gregarious",
    "partOfSpeech": "adjective",
    "meaning": "Very friendly and sociable, describes organisms that live in groups",
    "example": "Bill has a gregarious personality.",
    "synonyms": [
      "sociable",
      "outgoing"
    ],
    "antonyms": [
      "unsociable",
      "withdrawn"
    ]
  },
  {
    "id": 237,
    "level": 1,
    "word": "Groggy",
    "partOfSpeech": "adjective",
    "meaning": "Feeling weak or dizzy, especially because of illness or overindulgence",
    "example": "He was groggy after the late night at the sleepover.",
    "synonyms": [
      "unsteady"
    ],
    "antonyms": [
      "alert"
    ]
  },
  {
    "id": 238,
    "level": 2,
    "word": "Grotesque",
    "partOfSpeech": "adjective",
    "meaning": "Misshapen, especially in a strange or disturbing way, seeming strange or ludicrous",
    "example": "The scene of the crime was grotesque.",
    "synonyms": [
      "bizarre",
      "monstrous",
      "fantastic"
    ],
    "antonyms": [
      "attractive",
      "natural"
    ]
  },
  {
    "id": 239,
    "level": 3,
    "word": "Grouse",
    "partOfSpeech": "verb",
    "meaning": "To complain or grumble.",
    "example": "The workers groused about the long hours.",
    "synonyms": [
      "grumble",
      "complain"
    ],
    "antonyms": []
  },
  {
    "id": 240,
    "level": 1,
    "word": "Grubby",
    "partOfSpeech": "adjective",
    "meaning": "Slightly dirty, infested with grubs, disliked or despised, especially for being sordid or dishonorable",
    "example": "The children returned home wearing grubby clothes.",
    "synonyms": [
      "grimy",
      "unwashed"
    ],
    "antonyms": [
      "clean"
    ]
  },
  {
    "id": 241,
    "level": 1,
    "word": "Gruesome",
    "partOfSpeech": "adjective",
    "meaning": "Involving or depicting death or injury in a disturbing or sickening way",
    "example": "Horror movies often rely on gruesome effects for their shock value.",
    "synonyms": [
      "horrific",
      "frightful"
    ],
    "antonyms": [
      "pleasant"
    ]
  },
  {
    "id": 242,
    "level": 1,
    "word": "Gruff",
    "partOfSpeech": "adjective",
    "meaning": "Abrupt, angry, or impatient in manner or speech; harsh-sounding or throaty",
    "example": "Although he was blunt and gruff with most people, he was always gentle with children.",
    "synonyms": [
      "brusque"
    ],
    "antonyms": [
      "friendly"
    ]
  },
  {
    "id": 243,
    "level": 1,
    "word": "Grumpy",
    "partOfSpeech": "adjective",
    "meaning": "Bad-tempered or sullen",
    "example": "He becomes grumpy when he does not get enough sleep.",
    "synonyms": [
      "cantankerous",
      "bad-tempered"
    ],
    "antonyms": [
      "cheerful"
    ]
  },
  {
    "id": 244,
    "level": 1,
    "word": "Hasten",
    "partOfSpeech": "verb",
    "meaning": "To do or say something without delay, to make something happen more quickly",
    "example": "A vacation would hasten his recovery.",
    "synonyms": [
      "hurry"
    ],
    "antonyms": [
      "lag"
    ]
  },
  {
    "id": 245,
    "level": 2,
    "word": "Haughty",
    "partOfSpeech": "adjective",
    "meaning": "Behaving in a superior, condescending, or arrogant way",
    "example": "Her haughty attitude irritated her colleagues.",
    "synonyms": [
      "arrogant"
    ],
    "antonyms": [
      "modest",
      "humble"
    ]
  },
  {
    "id": 246,
    "level": 1,
    "word": "Hazy",
    "partOfSpeech": "adjective",
    "meaning": "Unclear, especially because partially obscured by mist, cloud, or smoke; not specific or clearly remembered",
    "example": "I have a hazy recollection of having met her.",
    "synonyms": [
      "misty"
    ],
    "antonyms": [
      "clear"
    ]
  },
  {
    "id": 247,
    "level": 2,
    "word": "Headstrong",
    "partOfSpeech": "adjective",
    "meaning": "Stubbornly determined to do things one's own way.",
    "example": "The rather headstrong man claimed himself to be a gentleman.",
    "synonyms": [
      "obstinate",
      "stubborn"
    ],
    "antonyms": [
      "compliant",
      "docile"
    ]
  },
  {
    "id": 248,
    "level": 2,
    "word": "Hearsay",
    "partOfSpeech": "noun",
    "meaning": "Information that is heard from other people",
    "example": "The allegation was based on hearsay rather than direct evidence.",
    "synonyms": [
      "rumour",
      "secondhand information"
    ],
    "antonyms": []
  },
  {
    "id": 249,
    "level": 2,
    "word": "Heed",
    "partOfSpeech": "verb",
    "meaning": "To give serious attention to a warning or advice and take it into account when acting",
    "example": "You should heed the safety warnings.",
    "synonyms": [
      "notice",
      "pay attention to"
    ],
    "antonyms": [
      "ignore",
      "disregard"
    ]
  },
  {
    "id": 250,
    "level": 2,
    "word": "Heretic",
    "partOfSpeech": "noun",
    "meaning": "A holder or adherent of an opinion or belief that contradicts established religious teaching",
    "example": "The reformer was branded a heretic for challenging established religious beliefs.",
    "synonyms": [
      "dissenter",
      "nonconformist"
    ],
    "antonyms": []
  },
  {
    "id": 251,
    "level": 3,
    "word": "Heretical",
    "partOfSpeech": "adjective",
    "meaning": "Contrary to established religious doctrine or accepted beliefs.",
    "example": "The authorities considered his religious teachings heretical.",
    "synonyms": [
      "unorthodox",
      "dissenting"
    ],
    "antonyms": [
      "orthodox"
    ]
  },
  {
    "id": 252,
    "level": 3,
    "word": "Hermitage",
    "partOfSpeech": "noun",
    "meaning": "A building or shelter where a hermit lives or where a group of people live an isolated religious life",
    "example": "The hermitage was hidden to keep it a secret from the nearby village.",
    "synonyms": [
      "retreat"
    ],
    "antonyms": []
  },
  {
    "id": 253,
    "level": 3,
    "word": "Hew",
    "partOfSpeech": "verb",
    "meaning": "To cut, break, or destroy something, especially wood or stone, with a cutting implement, especially an axe",
    "example": "The workers used axes to hew logs into beams.",
    "synonyms": [
      "hack"
    ],
    "antonyms": []
  },
  {
    "id": 254,
    "level": 2,
    "word": "Hiatus",
    "partOfSpeech": "noun",
    "meaning": "A break in something where there should be continuity",
    "example": "The team resumed work after a brief hiatus.",
    "synonyms": [
      "interruption",
      "gap"
    ],
    "antonyms": [
      "continuity"
    ]
  },
  {
    "id": 255,
    "level": 1,
    "word": "Hindrance",
    "partOfSpeech": "noun",
    "meaning": "Somebody or something that prevents or makes it difficult for somebody to do something, the act of obstructing progress",
    "example": "Heavy traffic is a hindrance to my getting to work on time.",
    "synonyms": [
      "impediment"
    ],
    "antonyms": [
      "aid"
    ]
  },
  {
    "id": 256,
    "level": 3,
    "word": "Hinterlands",
    "partOfSpeech": "noun",
    "meaning": "Remote inland areas, often away from major cities.",
    "example": "The railway connects the port to its hinterlands.",
    "synonyms": [
      "backcountry",
      "interior regions"
    ],
    "antonyms": []
  },
  {
    "id": 257,
    "level": 3,
    "word": "Imbue",
    "partOfSpeech": "verb",
    "meaning": "Inspire or permeate with a feeling or quality",
    "example": "After his mother's death, Ravi wrote poetry imbued with melancholy.",
    "synonyms": [
      "permeate",
      "infuse"
    ],
    "antonyms": []
  },
  {
    "id": 258,
    "level": 2,
    "word": "Immaculate",
    "partOfSpeech": "adjective",
    "meaning": "Absolutely clean, neat, and free from blemishes; showing faultless perfection",
    "example": "These books are in immaculate condition, having only been used a couple of times.",
    "synonyms": [
      "spotless"
    ],
    "antonyms": [
      "messy"
    ]
  },
  {
    "id": 259,
    "level": 4,
    "word": "Immolate",
    "partOfSpeech": "verb",
    "meaning": "To kill as a sacrifice, especially by burning.",
    "example": "The ancient account describes a ritual in which people immolated animals as offerings.",
    "synonyms": [
      "sacrifice"
    ],
    "antonyms": []
  },
  {
    "id": 260,
    "level": 4,
    "word": "Impalpable",
    "partOfSpeech": "adjective",
    "meaning": "Not capable of being perceived by the senses, difficult to understand or grasp",
    "example": "There was an impalpable aura of genius about him.",
    "synonyms": [
      "intangible",
      "imperceptible"
    ],
    "antonyms": [
      "palpable",
      "tangible"
    ]
  },
  {
    "id": 261,
    "level": 4,
    "word": "Impecunious",
    "partOfSpeech": "adjective",
    "meaning": "Having little or no money, and so unable to lead a comfortable life",
    "example": "In my present impecunious state, I will not be able to pay for dinner.",
    "synonyms": [
      "penniless",
      "impoverished"
    ],
    "antonyms": [
      "wealthy",
      "affluent"
    ]
  },
  {
    "id": 262,
    "level": 5,
    "word": "Impecuniousness",
    "partOfSpeech": "noun",
    "meaning": "In a very poor condition; having little or no money",
    "example": "The impecuniousness of these rag pickers is horrifying.",
    "synonyms": [
      "destitution",
      "deprivation"
    ],
    "antonyms": [
      "affluence",
      "opulence",
      "wealth"
    ]
  },
  {
    "id": 263,
    "level": 2,
    "word": "Impede",
    "partOfSpeech": "verb",
    "meaning": "To interfere with the movement, progress, or development of something or somebody",
    "example": "I hope that the weight I have gained won't impede the progress I made in sports.",
    "synonyms": [
      "hinder"
    ],
    "antonyms": [
      "facilitate"
    ]
  },
  {
    "id": 264,
    "level": 3,
    "word": "Impervious",
    "partOfSpeech": "adjective",
    "meaning": "Unaffected by something, or unable to be penetrated.",
    "example": "She remained impervious to criticism.",
    "synonyms": [
      "unaffected",
      "immune"
    ],
    "antonyms": [
      "receptive",
      "susceptible"
    ]
  },
  {
    "id": 265,
    "level": 3,
    "word": "Impetuous",
    "partOfSpeech": "adjective",
    "meaning": "Acting on the spur of the moment, without considering the consequences; done without thought",
    "example": "She was the impetuous type, who always acted on impulse, rather than giving thought to her actions beforehand.",
    "synonyms": [
      "impulsive",
      "rash"
    ],
    "antonyms": [
      "considered"
    ]
  },
  {
    "id": 266,
    "level": 2,
    "word": "Implore",
    "partOfSpeech": "verb",
    "meaning": "To plead before someone earnestly",
    "example": "She implored him to reconsider his decision.",
    "synonyms": [
      "beg",
      "beseech"
    ],
    "antonyms": []
  },
  {
    "id": 267,
    "level": 4,
    "word": "Importune",
    "partOfSpeech": "verb",
    "meaning": "To ask somebody continually, repeatedly, or forcefully for something, especially in a troublesome way",
    "example": "My brother knows how to importune me to get help with his math homework.",
    "synonyms": [
      "harass"
    ],
    "antonyms": []
  },
  {
    "id": 268,
    "level": 2,
    "word": "Impromptu",
    "partOfSpeech": "adjective",
    "meaning": "Not prepared or planned in advance, in an unrehearsed way, something done or said without planning",
    "example": "She delivered an impressive impromptu speech.",
    "synonyms": [
      "spontaneous",
      "unrehearsed"
    ],
    "antonyms": [
      "planned",
      "prepared"
    ]
  },
  {
    "id": 269,
    "level": 3,
    "word": "Iconoclast",
    "partOfSpeech": "noun",
    "meaning": "Somebody who challenges or overturns traditional beliefs, customs, and values",
    "example": "The artist was an iconoclast who challenged established traditions.",
    "synonyms": [
      "rebel"
    ],
    "antonyms": []
  },
  {
    "id": 270,
    "level": 4,
    "word": "Incubus",
    "partOfSpeech": "noun",
    "meaning": "Something that causes somebody much worry or anxiety, especially a nightmare or obsession",
    "example": "The debt became an incubus that troubled him constantly.",
    "synonyms": [
      "burden",
      "nightmare"
    ],
    "antonyms": []
  },
  {
    "id": 271,
    "level": 2,
    "word": "Incumbent",
    "partOfSpeech": "noun",
    "meaning": "Somebody currently holding an official post, especially in a church or political organization",
    "example": "Incumbents are generally at a decided advantage in elections.",
    "synonyms": [
      "officeholder",
      "postholder"
    ],
    "antonyms": []
  },
  {
    "id": 272,
    "level": 2,
    "word": "Incur",
    "partOfSpeech": "verb",
    "meaning": "To suffer something undesirable such as another person's anger or a financial loss as a result of an action",
    "example": "Drivers who are convicted of speeding incur a penalty.",
    "synonyms": [
      "sustain",
      "bring upon oneself"
    ],
    "antonyms": [
      "avoid"
    ]
  },
  {
    "id": 273,
    "level": 2,
    "word": "Indelible",
    "partOfSpeech": "adjective",
    "meaning": "Physically impossible to rub out, wash out, or alter; impossible to remove from the mind or memory",
    "example": "The president’s speech made an indelible impression on us.",
    "synonyms": [
      "permanent",
      "ineffaceable"
    ],
    "antonyms": [
      "erasable"
    ]
  },
  {
    "id": 274,
    "level": 3,
    "word": "Indemnify",
    "partOfSpeech": "verb",
    "meaning": "To provide somebody with protection, especially financial protection, against possible loss, damage, or liability",
    "example": "This plan indemnifies workers against wages lost through illness.",
    "synonyms": [
      "compensate",
      "reimburse"
    ],
    "antonyms": []
  },
  {
    "id": 275,
    "level": 2,
    "word": "Indict",
    "partOfSpeech": "verb",
    "meaning": "To charge somebody formally with commission of a crime, to accuse somebody of wrongdoing",
    "example": "The grand jury indicted the man on a charge of fraud.",
    "synonyms": [
      "charge",
      "accuse formally"
    ],
    "antonyms": []
  },
  {
    "id": 276,
    "level": 2,
    "word": "Indictment",
    "partOfSpeech": "noun",
    "meaning": "A formal accusation of a serious crime, presented to a grand jury; a statement that something is wrong",
    "example": "The auditor made a stinging indictment of our prison system.",
    "synonyms": [
      "accusation",
      "charge"
    ],
    "antonyms": []
  },
  {
    "id": 277,
    "level": 2,
    "word": "Indignation",
    "partOfSpeech": "noun",
    "meaning": "Anger because something seems unfair or unreasonable",
    "example": "Ashley felt indignation at the unfair decision.",
    "synonyms": [
      "outrage",
      "resentment"
    ],
    "antonyms": []
  },
  {
    "id": 278,
    "level": 3,
    "word": "Indolent",
    "partOfSpeech": "adjective",
    "meaning": "Lethargic and not showing any interest or making any effort",
    "example": "Mary was indolent in the heat of summer.",
    "synonyms": [
      "lethargic"
    ],
    "antonyms": [
      "industrious",
      "lively",
      "energetic"
    ]
  },
  {
    "id": 279,
    "level": 3,
    "word": "Inebriate",
    "partOfSpeech": "verb",
    "meaning": "To make someone drunk.",
    "example": "The strong drink quickly inebriated him.",
    "synonyms": [
      "intoxicate",
      "make drunk"
    ],
    "antonyms": [
      "sober up"
    ]
  },
  {
    "id": 280,
    "level": 4,
    "word": "Ineluctable",
    "partOfSpeech": "adjective",
    "meaning": "Impossible to avoid",
    "example": "The phrase 'family newspaper' is an ineluctable part of our lives.",
    "synonyms": [
      "inevitable"
    ],
    "antonyms": [
      "avoidable"
    ]
  },
  {
    "id": 281,
    "level": 2,
    "word": "Inept",
    "partOfSpeech": "adjective",
    "meaning": "Lacking the competence or skill for a particular task; not in keeping with what is right or proper",
    "example": "I strongly criticize the area office for their inept handling of the matter.",
    "synonyms": [
      "incompetent",
      "clumsy"
    ],
    "antonyms": [
      "competent"
    ]
  },
  {
    "id": 282,
    "level": 2,
    "word": "Inert",
    "partOfSpeech": "adjective",
    "meaning": "Not moving or not able to move; lacking in energy or motivation",
    "example": "The machine remained inert after the power failed.",
    "synonyms": [
      "inactive",
      "motionless"
    ],
    "antonyms": [
      "active"
    ]
  },
  {
    "id": 283,
    "level": 3,
    "word": "Insensible",
    "partOfSpeech": "adjective",
    "meaning": "Without feeling or consciousness; unaware of or unresponsive to something",
    "example": "The politician was insensible to any criticism.",
    "synonyms": [
      "numb"
    ],
    "antonyms": [
      "sensitive"
    ]
  },
  {
    "id": 284,
    "level": 2,
    "word": "Insidious",
    "partOfSpeech": "adjective",
    "meaning": "Slowly and subtly harmful or destructive",
    "example": "The investigators uncovered an insidious scheme to rob people of their life savings.",
    "synonyms": [
      "subtly harmful",
      "pernicious"
    ],
    "antonyms": [
      "benign",
      "harmless"
    ]
  },
  {
    "id": 285,
    "level": 2,
    "word": "Insinuate",
    "partOfSpeech": "verb",
    "meaning": "To hint at something unpleasant or suggest it indirectly and gradually",
    "example": "He insinuated that his colleague had cheated.",
    "synonyms": [
      "hint",
      "imply"
    ],
    "antonyms": [
      "state explicitly"
    ]
  },
  {
    "id": 286,
    "level": 3,
    "word": "Insipid",
    "partOfSpeech": "adjective",
    "meaning": "Dull because lacking in character and lively qualities; bland and without flavor",
    "example": "His insipid speeches failed to win over the voters.",
    "synonyms": [
      "bland",
      "flat"
    ],
    "antonyms": [
      "exciting",
      "pungent"
    ]
  },
  {
    "id": 287,
    "level": 2,
    "word": "Insolent",
    "partOfSpeech": "adjective",
    "meaning": "Rude and disrespectful.",
    "example": "No girl could become his friend due to his insolent behaviour.",
    "synonyms": [
      "impudent",
      "disrespectful"
    ],
    "antonyms": [
      "polite",
      "respectful"
    ]
  },
  {
    "id": 288,
    "level": 4,
    "word": "Insouciant",
    "partOfSpeech": "adjective",
    "meaning": "Not worrying about or paying attention to possible problems",
    "example": "His insouciant manner irritated everyone.",
    "synonyms": [
      "carefree",
      "unconcerned"
    ],
    "antonyms": [
      "anxious",
      "concerned"
    ]
  },
  {
    "id": 289,
    "level": 1,
    "word": "Instill",
    "partOfSpeech": "verb",
    "meaning": "To gradually introduce an idea, feeling, or attitude into someone's mind.",
    "example": "Her mother instilled a love of reading in her.",
    "synonyms": [
      "inculcate",
      "implant"
    ],
    "antonyms": []
  },
  {
    "id": 290,
    "level": 1,
    "word": "Intermittent",
    "partOfSpeech": "adjective",
    "meaning": "Irregular and discontinuous.",
    "example": "The weatherman forecasts intermittent rainfall for the day.",
    "synonyms": [
      "sporadic",
      "discontinuous"
    ],
    "antonyms": [
      "continuous",
      "uninterrupted"
    ]
  },
  {
    "id": 291,
    "level": 1,
    "word": "Intervene",
    "partOfSpeech": "verb",
    "meaning": "To involve oneself deliberately in a situation, especially in a conflict or dispute, in order to influence what is happening",
    "example": "The referee had to intervene to stop the fight.",
    "synonyms": [
      "intercede",
      "step in"
    ],
    "antonyms": [
      "stand aside"
    ]
  },
  {
    "id": 292,
    "level": 4,
    "word": "Intransigence",
    "partOfSpeech": "noun",
    "meaning": "An unreasonable refusal to change your ideas or behavior",
    "example": "The negotiations failed because of the leader's intransigence.",
    "synonyms": [
      "stubbornness"
    ],
    "antonyms": [
      "flexibility"
    ]
  },
  {
    "id": 293,
    "level": 3,
    "word": "Intrepid",
    "partOfSpeech": "adjective",
    "meaning": "Courageous and bold",
    "example": "The soldier had a brave and intrepid personality.",
    "synonyms": [
      "valiant"
    ],
    "antonyms": [
      "cowardly",
      "timid"
    ]
  },
  {
    "id": 294,
    "level": 2,
    "word": "Inundate",
    "partOfSpeech": "verb",
    "meaning": "To overwhelm somebody with a huge quantity of things that must be dealt with, to flood a place with water",
    "example": "The Institute has been inundated with requests for such training.",
    "synonyms": [
      "flood",
      "overwhelm"
    ],
    "antonyms": []
  },
  {
    "id": 295,
    "level": 3,
    "word": "Inured",
    "partOfSpeech": "adjective",
    "meaning": "Accustomed to something unpleasant through repeated exposure.",
    "example": "The workers became inured to the noise.",
    "synonyms": [
      "habituated",
      "accustomed"
    ],
    "antonyms": [
      "unaccustomed"
    ]
  },
  {
    "id": 296,
    "level": 2,
    "word": "Jubilant",
    "partOfSpeech": "adjective",
    "meaning": "Showing great joy, satisfaction, or triumph; rejoicing; exultant",
    "example": "The jubilant fans celebrated their team's victory.",
    "synonyms": [
      "elated",
      "exultant"
    ],
    "antonyms": [
      "dejected",
      "gloomy"
    ]
  },
  {
    "id": 297,
    "level": 2,
    "word": "Judicious",
    "partOfSpeech": "adjective",
    "meaning": "Using or showing judgment as to action or practical expediency; discreet, prudent, or politic",
    "example": "His judicious handling of the matter saved the situation from going out of control.",
    "synonyms": [
      "well-judged"
    ],
    "antonyms": [
      "unwise",
      "indiscreet"
    ]
  },
  {
    "id": 298,
    "level": 1,
    "word": "Juvenile",
    "partOfSpeech": "adjective",
    "meaning": "Relating to young people, or immature in behaviour.",
    "example": "His juvenile behaviour annoyed his colleagues.",
    "synonyms": [
      "youthful",
      "immature"
    ],
    "antonyms": [
      "mature"
    ]
  },
  {
    "id": 299,
    "level": 2,
    "word": "Juxtapose",
    "partOfSpeech": "verb",
    "meaning": "To place close together or side by side, esp. for comparison or contrast.",
    "example": "The artist juxtaposed two contrasting images.",
    "synonyms": [
      "place side by side",
      "set together"
    ],
    "antonyms": [
      "separate"
    ]
  },
  {
    "id": 300,
    "level": 5,
    "word": "Kemp",
    "partOfSpeech": "noun",
    "meaning": "A champion or warrior (archaic or regional usage).",
    "example": "The old ballad tells of a brave kemp who defended the village.",
    "synonyms": [
      "warrior",
      "champion"
    ],
    "antonyms": []
  },
  {
    "id": 301,
    "level": 4,
    "word": "Kibitz",
    "partOfSpeech": "verb",
    "meaning": "To offer unsolicited advice or comments, especially while watching a game.",
    "example": "He liked to kibitz while others played chess.",
    "synonyms": [
      "offer unsolicited advice",
      "comment"
    ],
    "antonyms": []
  },
  {
    "id": 302,
    "level": 1,
    "word": "Kindle",
    "partOfSpeech": "verb",
    "meaning": "To ignite a fire or arouse a feeling.",
    "example": "The story kindled her interest in science.",
    "synonyms": [
      "ignite",
      "arouse"
    ],
    "antonyms": [
      "extinguish",
      "quench"
    ]
  },
  {
    "id": 303,
    "level": 2,
    "word": "Kinship",
    "partOfSpeech": "noun",
    "meaning": "Relationship by nature, qualities, the state or fact of being of kin; family relationship",
    "example": "The overworked assistant felt a kinship with the workers in the office mailroom.",
    "synonyms": [
      "affinity",
      "relationship"
    ],
    "antonyms": []
  },
  {
    "id": 304,
    "level": 2,
    "word": "Kleptomaniac",
    "partOfSpeech": "noun",
    "meaning": "Somebody with an obsessive urge to steal, especially when there is no economic necessity",
    "example": "The character is a kleptomaniac who steals despite having enough money.",
    "synonyms": [
      "compulsive stealer"
    ],
    "antonyms": []
  },
  {
    "id": 305,
    "level": 3,
    "word": "Knave",
    "partOfSpeech": "noun",
    "meaning": "An unprincipled, untrustworthy, or dishonest person.",
    "example": "He is neither a knave nor a fool.",
    "synonyms": [
      "rogue",
      "scoundrel"
    ],
    "antonyms": []
  },
  {
    "id": 306,
    "level": 3,
    "word": "Knoll",
    "partOfSpeech": "noun",
    "meaning": "A small, rounded hill or eminence; hillock.",
    "example": "There are mounds and knolls on the glen floor.",
    "synonyms": [
      "hillock",
      "mound"
    ],
    "antonyms": []
  },
  {
    "id": 307,
    "level": 2,
    "word": "Knotty",
    "partOfSpeech": "adjective",
    "meaning": "Very difficult to understand or solve",
    "example": "A knotty problem that appeared in the Geometry paper puzzled me.",
    "synonyms": [
      "tricky"
    ],
    "antonyms": [
      "simple"
    ]
  },
  {
    "id": 308,
    "level": 1,
    "word": "Kudos",
    "partOfSpeech": "noun",
    "meaning": "Honor; glory; acclaim",
    "example": "She received kudos for her excellent performance.",
    "synonyms": [
      "applause"
    ],
    "antonyms": [
      "criticism"
    ]
  },
  {
    "id": 309,
    "level": 4,
    "word": "Labile",
    "partOfSpeech": "adjective",
    "meaning": "Likely to change; unstable",
    "example": "Because the hormonal changes they undergo affect their spirits, adolescents may become emotionally labile and experience sudden shifts of mood.",
    "synonyms": [
      "unstable",
      "changeable"
    ],
    "antonyms": [
      "stable"
    ]
  },
  {
    "id": 310,
    "level": 2,
    "word": "Labyrinth",
    "partOfSpeech": "noun",
    "meaning": "Maze.",
    "example": "Hiding from Indian Joe, Tom and Becky soon lost themselves in the labyrinth of secret underground caves.",
    "synonyms": [
      "maze",
      "network of passages"
    ],
    "antonyms": []
  },
  {
    "id": 311,
    "level": 3,
    "word": "Levee",
    "partOfSpeech": "noun",
    "meaning": "Earthen or stone embankment to prevent flooding.",
    "example": "As the river rose and threatened to overflow the levee, emergency workers rushed to reinforce the walls with sandbags.",
    "synonyms": [
      "earthwork"
    ],
    "antonyms": []
  },
  {
    "id": 312,
    "level": 3,
    "word": "Levity",
    "partOfSpeech": "noun",
    "meaning": "Lack of seriousness or steadiness; frivolity.",
    "example": "His joke introduced a moment of levity into the serious discussion.",
    "synonyms": [
      "frivolity"
    ],
    "antonyms": [
      "solemnity"
    ]
  },
  {
    "id": 313,
    "level": 4,
    "word": "Licentious",
    "partOfSpeech": "adjective",
    "meaning": "Lacking moral restraint, especially in sexual behaviour.",
    "example": "Don Juan felt no qualms about the immorality of his licentious behavior.",
    "synonyms": [
      "dissolute",
      "unrestrained"
    ],
    "antonyms": [
      "chaste",
      "restrained"
    ]
  },
  {
    "id": 314,
    "level": 2,
    "word": "Limber",
    "partOfSpeech": "adjective",
    "meaning": "Flexible",
    "example": "Hours of ballet classes kept him limber.",
    "synonyms": [
      "loose"
    ],
    "antonyms": [
      "rigid"
    ]
  },
  {
    "id": 315,
    "level": 4,
    "word": "Lissome",
    "partOfSpeech": "adjective",
    "meaning": "Agile, nimble, or active.",
    "example": "The dancer moved with lissome grace.",
    "synonyms": [
      "lithe",
      "supple"
    ],
    "antonyms": [
      "stiff",
      "ungainly"
    ]
  },
  {
    "id": 316,
    "level": 2,
    "word": "Listless",
    "partOfSpeech": "adjective",
    "meaning": "Lacking in spirit or energy.",
    "example": "We had expected her to be full of enthusiasm and were surprised by her listless attitude.",
    "synonyms": [
      "passive"
    ],
    "antonyms": [
      "active"
    ]
  },
  {
    "id": 317,
    "level": 5,
    "word": "Litotes",
    "partOfSpeech": "noun",
    "meaning": "An understatement that affirms something by negating its opposite.",
    "example": "Saying 'not bad' to mean 'very good' is an example of litotes.",
    "synonyms": [
      "understatement by negation"
    ],
    "antonyms": []
  },
  {
    "id": 318,
    "level": 2,
    "word": "Livid",
    "partOfSpeech": "adjective",
    "meaning": "Furiously angry.",
    "example": "He was livid when he discovered the deception.",
    "synonyms": [
      "furious",
      "enraged"
    ],
    "antonyms": [
      "calm"
    ]
  },
  {
    "id": 319,
    "level": 1,
    "word": "Lofty",
    "partOfSpeech": "adjective",
    "meaning": "Of imposing height; extending high in the air",
    "example": "It is a small edifice, surrounded by lofty fells and mountains.",
    "synonyms": [
      "towering",
      "high"
    ],
    "antonyms": [
      "low"
    ]
  },
  {
    "id": 320,
    "level": 3,
    "word": "Loquacious",
    "partOfSpeech": "adjective",
    "meaning": "Talking or tending to talk much or freely; talkative; chattering; babbling; garrulous",
    "example": "My loquacious neighbour can talk for hours.",
    "synonyms": [
      "talkative"
    ],
    "antonyms": [
      "silent"
    ]
  },
  {
    "id": 321,
    "level": 1,
    "word": "Lucrative",
    "partOfSpeech": "adjective",
    "meaning": "Profitable.",
    "example": "The company signed a lucrative deal to supply software.",
    "synonyms": [
      "remunerative",
      "moneymaking"
    ],
    "antonyms": [
      "unprofitable"
    ]
  },
  {
    "id": 322,
    "level": 2,
    "word": "Lumber",
    "partOfSpeech": "verb",
    "meaning": "To move slowly and awkwardly with heavy steps.",
    "example": "The bear lumbered through the forest.",
    "synonyms": [
      "trudge",
      "plod"
    ],
    "antonyms": [
      "glide"
    ]
  },
  {
    "id": 323,
    "level": 3,
    "word": "Lurid",
    "partOfSpeech": "adjective",
    "meaning": "Wild; sensational; graphic; gruesome",
    "example": "Do the lurid cover stories in the Enquirer actually influence people to buy that trashy tabloid?",
    "synonyms": [
      "shocking and violent",
      "sensational"
    ],
    "antonyms": [
      "dull"
    ]
  },
  {
    "id": 324,
    "level": 1,
    "word": "Lush",
    "partOfSpeech": "adjective",
    "meaning": "Growing thickly and abundantly, especially of vegetation.",
    "example": "Lush green gardens surrounded the hotel.",
    "synonyms": [
      "verdant",
      "luxuriant"
    ],
    "antonyms": [
      "barren",
      "sparse"
    ]
  },
  {
    "id": 325,
    "level": 3,
    "word": "Macabre",
    "partOfSpeech": "adjective",
    "meaning": "Including gruesome and horrific details of death and decay",
    "example": "The novel tells a macabre story of death and mystery.",
    "synonyms": [
      "gruesome",
      "grisly"
    ],
    "antonyms": []
  },
  {
    "id": 326,
    "level": 4,
    "word": "Mendacious",
    "partOfSpeech": "adjective",
    "meaning": "Not telling the truth; lying",
    "example": "The feuding neighbors frequently called the police to report mendacious complaints about each other.",
    "synonyms": [
      "lying",
      "untruthful"
    ],
    "antonyms": [
      "truthful"
    ]
  },
  {
    "id": 327,
    "level": 4,
    "word": "Miasma",
    "partOfSpeech": "noun",
    "meaning": "An unpleasant or oppressive atmosphere, or a noxious vapour.",
    "example": "A miasma of foul-smelling vapour rose from the swamp.",
    "synonyms": [
      "noxious fumes",
      "foul atmosphere"
    ],
    "antonyms": []
  },
  {
    "id": 328,
    "level": 2,
    "word": "Miffed",
    "partOfSpeech": "adjective",
    "meaning": "Annoyed or offended",
    "example": "He is a bit miffed about his bandage which covers his entire front leg.",
    "synonyms": [
      "annoyed",
      "irritated"
    ],
    "antonyms": [
      "pleased"
    ]
  },
  {
    "id": 329,
    "level": 1,
    "word": "Minuscule",
    "partOfSpeech": "adjective",
    "meaning": "Very small.",
    "example": "A minuscule amount of snow fell.",
    "synonyms": [
      "tiny"
    ],
    "antonyms": [
      "huge"
    ]
  },
  {
    "id": 330,
    "level": 3,
    "word": "Misanthrope",
    "partOfSpeech": "noun",
    "meaning": "A hater of humankind",
    "example": "He was labeled a misanthrope by his community after years of his constant disdain and mistrust of everyone.",
    "synonyms": [
      "hater of humankind"
    ],
    "antonyms": []
  },
  {
    "id": 331,
    "level": 2,
    "word": "Misappropriate",
    "partOfSpeech": "verb",
    "meaning": "To take or use money or property dishonestly or without authority.",
    "example": "The official was suspended for misappropriating public funds.",
    "synonyms": [
      "embezzle",
      "misuse"
    ],
    "antonyms": []
  },
  {
    "id": 332,
    "level": 1,
    "word": "Miscellaneous",
    "partOfSpeech": "adjective",
    "meaning": "Consisting of a mixture of various disconnected things.",
    "example": "Miscellaneous items were discussed at the meeting.",
    "synonyms": [
      "assorted",
      "varied"
    ],
    "antonyms": [
      "uniform"
    ]
  },
  {
    "id": 333,
    "level": 2,
    "word": "Mitigate",
    "partOfSpeech": "verb",
    "meaning": "To make an offense or crime less serious or more excusable; to make something less harsh, severe, or violent",
    "example": "In an attempt to mitigate the pain of a headache, I took some medicine on my way to work.",
    "synonyms": [
      "alleviate"
    ],
    "antonyms": [
      "aggravate"
    ]
  },
  {
    "id": 334,
    "level": 3,
    "word": "Mollify",
    "partOfSpeech": "verb",
    "meaning": "To calm or soothe somebody who is angry or upset; to make something less intense or severe",
    "example": "The frightened child attempted to mollify his angry mother by giving her a big hug.",
    "synonyms": [
      "appease"
    ],
    "antonyms": [
      "enrage"
    ]
  },
  {
    "id": 335,
    "level": 2,
    "word": "Monotheism",
    "partOfSpeech": "noun",
    "meaning": "The doctrine or belief that there is only one god.",
    "example": "The plague narrative is reading back a pure monotheism into the account which was not there at the time of the plagues.",
    "synonyms": [
      "belief in one god"
    ],
    "antonyms": [
      "polytheism"
    ]
  },
  {
    "id": 336,
    "level": 2,
    "word": "Moratorium",
    "partOfSpeech": "noun",
    "meaning": "A suspension of activity",
    "example": "I want to declare a moratorium on further words.",
    "synonyms": [
      "suspension",
      "pause"
    ],
    "antonyms": [
      "resumption"
    ]
  },
  {
    "id": 337,
    "level": 2,
    "word": "Morbid",
    "partOfSpeech": "adjective",
    "meaning": "Having an unhealthy interest in disturbing subjects such as death.",
    "example": "He had a morbid fascination with stories about death.",
    "synonyms": [
      "unwholesome",
      "unhealthy"
    ],
    "antonyms": []
  },
  {
    "id": 338,
    "level": 4,
    "word": "Mordant",
    "partOfSpeech": "adjective",
    "meaning": "Sharply critical or sarcastic in expression.",
    "example": "He was a good speaker, lucid in his lectures, persuasive in conversation; and he had a mordant wit.",
    "synonyms": [
      "caustic",
      "biting"
    ],
    "antonyms": [
      "gentle"
    ]
  },
  {
    "id": 339,
    "level": 2,
    "word": "Morose",
    "partOfSpeech": "adjective",
    "meaning": "Ill-humored; sullen; melancholy.",
    "example": "Forced to take early retirement, Bill acted morose for months; then, all of a sudden, he shook off his gloom and was his usual cheerful self.",
    "synonyms": [
      "sullen",
      "gloomy"
    ],
    "antonyms": [
      "cheerful"
    ]
  },
  {
    "id": 340,
    "level": 2,
    "word": "Mundane",
    "partOfSpeech": "adjective",
    "meaning": "Ordinary and lacking excitement.",
    "example": "Tom talked only of mundane matters such as the daily weather forecast or the latest basketball results.",
    "synonyms": [
      "ordinary",
      "routine"
    ],
    "antonyms": [
      "extraordinary",
      "exciting"
    ]
  },
  {
    "id": 341,
    "level": 1,
    "word": "Nostalgia",
    "partOfSpeech": "noun",
    "meaning": "Homesickness; longing for the past.",
    "example": "My grandfather seldom spoke of life in the old country; he had little patience with nostalgia.",
    "synonyms": [
      "longing for the past",
      "sentimental yearning"
    ],
    "antonyms": []
  },
  {
    "id": 342,
    "level": 4,
    "word": "Nostrum",
    "partOfSpeech": "noun",
    "meaning": "Questionable medicine.",
    "example": "No quack selling nostrums is going to cheat me.",
    "synonyms": [
      "quack remedy",
      "patent remedy"
    ],
    "antonyms": []
  },
  {
    "id": 343,
    "level": 5,
    "word": "Nugatory",
    "partOfSpeech": "adjective",
    "meaning": "Futile; worthless",
    "example": "This agreement is nugatory for no court will enforce it.",
    "synonyms": [
      "worthless",
      "futile"
    ],
    "antonyms": [
      "valuable",
      "effective"
    ]
  },
  {
    "id": 344,
    "level": 4,
    "word": "Obdurate",
    "partOfSpeech": "adjective",
    "meaning": "Not easily persuaded or influenced; not influenced by emotions, especially not inclined to feel sympathy or pity",
    "example": "He was obdurate in his refusal to listen to our complaints.",
    "synonyms": [
      "obstinate"
    ],
    "antonyms": [
      "yielding"
    ]
  },
  {
    "id": 345,
    "level": 3,
    "word": "Obfuscate",
    "partOfSpeech": "verb",
    "meaning": "To make something obscure or unclear, especially by making it unnecessarily complicated; to make somebody confused",
    "example": "The report used jargon to obfuscate the real issue.",
    "synonyms": [
      "obscure",
      "confuse"
    ],
    "antonyms": [
      "clarify"
    ]
  },
  {
    "id": 346,
    "level": 2,
    "word": "Obliterate",
    "partOfSpeech": "verb",
    "meaning": "To destroy something so that nothing remains; to erase or obscure something completely, leaving no trace",
    "example": "The bomb was designed to obliterate the shielding around a bunker.",
    "synonyms": [
      "erase",
      "eradicate"
    ],
    "antonyms": []
  },
  {
    "id": 347,
    "level": 5,
    "word": "Obloquy",
    "partOfSpeech": "noun",
    "meaning": "Statements that severely criticize or defame somebody; a state of disgrace brought about by being defamed",
    "example": "The official faced public obloquy after the scandal.",
    "synonyms": [
      "humiliation",
      "defamation",
      "verbal abuse"
    ],
    "antonyms": [
      "praise"
    ]
  },
  {
    "id": 348,
    "level": 2,
    "word": "Obnoxious",
    "partOfSpeech": "adjective",
    "meaning": "Very offensive and unpleasant",
    "example": "Her attitude towards the guests at her birthday party was obnoxious to say the least.",
    "synonyms": [
      "offensive",
      "unpleasant"
    ],
    "antonyms": [
      "pleasant",
      "agreeable"
    ]
  },
  {
    "id": 349,
    "level": 1,
    "word": "Obscure",
    "partOfSpeech": "adjective",
    "meaning": "Difficult to understand because of not being fully or clearly expressed; not able to be seen or heard distinctly",
    "example": "Its outlines are obscure, but the object seems roughly cigar-shaped.",
    "synonyms": [
      "vague",
      "indistinct"
    ],
    "antonyms": [
      "obvious",
      "well known",
      "clear"
    ]
  },
  {
    "id": 350,
    "level": 4,
    "word": "Obsequious",
    "partOfSpeech": "adjective",
    "meaning": "Excessively eager to please or obey",
    "example": "Nothing irritated her more than an excessively obsequious waiter or a fawning salesclerk.",
    "synonyms": [
      "servile",
      "fawning"
    ],
    "antonyms": [
      "assertive"
    ]
  },
  {
    "id": 351,
    "level": 4,
    "word": "Obstreperous",
    "partOfSpeech": "adjective",
    "meaning": "Boisterous; noisy.",
    "example": "What do you do when an obstreperous horde of drunken policemen carouses through your hotel?",
    "synonyms": [
      "defiant",
      "unruly"
    ],
    "antonyms": [
      "quiet",
      "calm"
    ]
  },
  {
    "id": 352,
    "level": 3,
    "word": "Obtuse",
    "partOfSpeech": "adjective",
    "meaning": "Slow to understand or perceive something; not sharp or pointed",
    "example": "What can you do with somebody who's so obtuse that he can't even tell that you're insulting him?",
    "synonyms": [
      "thickheaded"
    ],
    "antonyms": [
      "intelligent",
      "shrewd"
    ]
  },
  {
    "id": 353,
    "level": 4,
    "word": "Obviate",
    "partOfSpeech": "verb",
    "meaning": "To make something unnecessary; to anticipate and so avoid something",
    "example": "Automation can obviate the need for manual data entry.",
    "synonyms": [
      "make unnecessary",
      "preclude"
    ],
    "antonyms": []
  },
  {
    "id": 354,
    "level": 2,
    "word": "Ostracize",
    "partOfSpeech": "verb",
    "meaning": "To banish or exclude somebody from society or from a particular group, either formally or informally",
    "example": "She was ostracized by all her former friends.",
    "synonyms": [
      "snub",
      "cut off"
    ],
    "antonyms": [
      "include"
    ]
  },
  {
    "id": 355,
    "level": 2,
    "word": "Overt",
    "partOfSpeech": "adjective",
    "meaning": "Open and not concealed.",
    "example": "His critics found in his overt statements some hidden designs.",
    "synonyms": [
      "open",
      "manifest"
    ],
    "antonyms": [
      "covert",
      "hidden"
    ]
  },
  {
    "id": 356,
    "level": 4,
    "word": "Overweening",
    "partOfSpeech": "adjective",
    "meaning": "Intolerably arrogant or conceited",
    "example": "His overweening pride in his accomplishments was not justified.",
    "synonyms": [
      "arrogant"
    ],
    "antonyms": [
      "humble"
    ]
  },
  {
    "id": 357,
    "level": 4,
    "word": "Paean",
    "partOfSpeech": "noun",
    "meaning": "A written, spoken, or musical expression of enthusiastic praise or rapturous joy",
    "example": "After the horrific war was over, the bards sang a paean to show triumph.",
    "synonyms": [
      "tribute",
      "song of praise"
    ],
    "antonyms": []
  },
  {
    "id": 358,
    "level": 4,
    "word": "Palliate",
    "partOfSpeech": "verb",
    "meaning": "To reduce the intensity or severity of something; to make an offense seem less serious by providing excuses",
    "example": "The medical staff used strong narcotics to palliate the terminally ill patient's pain.",
    "synonyms": [
      "alleviate"
    ],
    "antonyms": [
      "aggravate"
    ]
  },
  {
    "id": 359,
    "level": 2,
    "word": "Palpable",
    "partOfSpeech": "adjective",
    "meaning": "So intense as to be almost able to be felt physically; obvious or easily observed",
    "example": "The tension in the room was palpable as we waited for the results to be announced.",
    "synonyms": [
      "perceptible",
      "tangible"
    ],
    "antonyms": [
      "imperceptible"
    ]
  },
  {
    "id": 360,
    "level": 2,
    "word": "Pandemonium",
    "partOfSpeech": "noun",
    "meaning": "Hell, or any place of chaos or torment; a place or situation that is noisy and chaotic",
    "example": "Pandemonium broke out in the ladies' sewing circle as the poor little mouse ran.",
    "synonyms": [
      "wild and noisy disorder"
    ],
    "antonyms": [
      "order",
      "peace",
      "calm"
    ]
  },
  {
    "id": 361,
    "level": 1,
    "word": "Paranoia",
    "partOfSpeech": "noun",
    "meaning": "Extreme and unreasonable suspicion of other people and their motives",
    "example": "It isn't necessarily paranoia if they're really out to get you.",
    "synonyms": [
      "irrational suspicion",
      "extreme mistrust"
    ],
    "antonyms": []
  },
  {
    "id": 362,
    "level": 3,
    "word": "Pariah",
    "partOfSpeech": "noun",
    "meaning": "Somebody who is despised and avoided",
    "example": "The strange boy was viewed as a social pariah by his entire student body.",
    "synonyms": [
      "outcast",
      "excluded person"
    ],
    "antonyms": []
  },
  {
    "id": 363,
    "level": 3,
    "word": "Parochial",
    "partOfSpeech": "adjective",
    "meaning": "Concerned only with narrow local concerns without any regard for more general or wider issues",
    "example": "The parochial remarks of the politician received condemnation.",
    "synonyms": [
      "bigoted",
      "narrow-minded"
    ],
    "antonyms": [
      "broad-minded",
      "open-minded"
    ]
  },
  {
    "id": 364,
    "level": 4,
    "word": "Paroxysm",
    "partOfSpeech": "noun",
    "meaning": "A sudden and uncontrollable outburst of emotion or activity.",
    "example": "She had a paroxysm of fear when she saw the rag in the dark and thought it was a rat.",
    "synonyms": [
      "spasm",
      "fit"
    ],
    "antonyms": []
  },
  {
    "id": 365,
    "level": 4,
    "word": "Parsimonious",
    "partOfSpeech": "adjective",
    "meaning": "Extremely frugal or ungenerous",
    "example": "The rich man was parsimonious with his wealth.",
    "synonyms": [
      "miserly",
      "stingy"
    ],
    "antonyms": [
      "generous"
    ]
  },
  {
    "id": 366,
    "level": 3,
    "word": "Perfunctory",
    "partOfSpeech": "adjective",
    "meaning": "Done as a matter of duty or custom, without thought, attention, or genuine feeling; done hastily or superficially",
    "example": "The operator answered the call with a perfunctory greeting.",
    "synonyms": [
      "token"
    ],
    "antonyms": [
      "thoughtful"
    ]
  },
  {
    "id": 367,
    "level": 5,
    "word": "Perigee",
    "partOfSpeech": "noun",
    "meaning": "The point in an Earth-centred orbit nearest to Earth.",
    "example": "The satellite reaches perigee once during each orbit.",
    "synonyms": [
      "closest orbital point"
    ],
    "antonyms": [
      "apogee"
    ]
  },
  {
    "id": 368,
    "level": 3,
    "word": "Pernicious",
    "partOfSpeech": "adjective",
    "meaning": "Causing great harm, destruction, or death; wicked or meaning to cause harm",
    "example": "The policy had a pernicious effect on public health.",
    "synonyms": [
      "harmful",
      "destructive"
    ],
    "antonyms": [
      "harmless",
      "beneficial"
    ]
  },
  {
    "id": 369,
    "level": 1,
    "word": "Perpetual",
    "partOfSpeech": "adjective",
    "meaning": "Lasting for an indefinitely long time; occurring over and over",
    "example": "He agreed to become perpetual Patron and made a gift of Rs.1000000 to the building fund.",
    "synonyms": [
      "everlasting",
      "constant",
      "continual"
    ],
    "antonyms": [
      "temporary",
      "ephemeral"
    ]
  },
  {
    "id": 370,
    "level": 3,
    "word": "Pernickety",
    "partOfSpeech": "adjective",
    "meaning": "Overly attentive to detail and trivia; snobbish in terms of choice",
    "example": "There is a fine line between feeding a child properly and becoming persnickety about the exact feed.",
    "synonyms": [
      "fussy",
      "finicky"
    ],
    "antonyms": [
      "easygoing"
    ]
  },
  {
    "id": 371,
    "level": 2,
    "word": "Perplex",
    "partOfSpeech": "verb",
    "meaning": "To puzzle or confuse somebody, especially causing doubt; to make something overly complicated",
    "example": "Your question is not difficult enough to perplex me.",
    "synonyms": [
      "confound",
      "confuse"
    ],
    "antonyms": [
      "enlighten"
    ]
  },
  {
    "id": 372,
    "level": 5,
    "word": "Perspicuity",
    "partOfSpeech": "noun",
    "meaning": "Clarity of expression, making something easy to understand.",
    "example": "The perspicuity of her explanation impressed the students.",
    "synonyms": [
      "clarity"
    ],
    "antonyms": [
      "vagueness"
    ]
  },
  {
    "id": 373,
    "level": 1,
    "word": "Persuasive",
    "partOfSpeech": "adjective",
    "meaning": "Having the ability to persuade people or the effect of persuading them",
    "example": "The salesperson was very persuasive in their sales pitch and I ended up purchasing two new cell phones.",
    "synonyms": [
      "convincing"
    ],
    "antonyms": [
      "unconvincing"
    ]
  },
  {
    "id": 374,
    "level": 4,
    "word": "Pertinacious",
    "partOfSpeech": "adjective",
    "meaning": "Determinedly resolute in purpose, belief, or action",
    "example": "The pertinacious doctor refused to accept the judgment of a younger doctor when he himself had become the patient.",
    "synonyms": [
      "persistent",
      "tenacious"
    ],
    "antonyms": [
      "irresolute"
    ]
  },
  {
    "id": 375,
    "level": 2,
    "word": "Pertinent",
    "partOfSpeech": "adjective",
    "meaning": "Relating directly to the subject being considered",
    "example": "This issue is pertinent to their livelihood concerns.",
    "synonyms": [
      "relevant",
      "apposite"
    ],
    "antonyms": [
      "irrelevant"
    ]
  },
  {
    "id": 376,
    "level": 2,
    "word": "Pervasive",
    "partOfSpeech": "adjective",
    "meaning": "Spreading widely or present throughout something",
    "example": "The pervasive odour of garlic spread through the house.",
    "synonyms": [
      "widespread",
      "prevalent"
    ],
    "antonyms": [
      "localised",
      "limited"
    ]
  },
  {
    "id": 377,
    "level": 5,
    "word": "Pettifogging",
    "partOfSpeech": "adjective",
    "meaning": "Petty or trivial; quibbling or fussing over trivial matters",
    "example": "Pettifogging colleagues bring disaster to the company.",
    "synonyms": [
      "petty",
      "quibbling"
    ],
    "antonyms": []
  },
  {
    "id": 378,
    "level": 2,
    "word": "Philanthropy",
    "partOfSpeech": "noun",
    "meaning": "A desire to improve the material, social, and spiritual welfare of humanity, especially through charitable activities",
    "example": "Her philanthropy helped establish several schools.",
    "synonyms": [
      "charity",
      "benevolence"
    ],
    "antonyms": []
  },
  {
    "id": 379,
    "level": 1,
    "word": "Ponder",
    "partOfSpeech": "verb",
    "meaning": "To think about something carefully over a period of time",
    "example": "Sometimes I ponder the meaning of life.",
    "synonyms": [
      "contemplate"
    ],
    "antonyms": [
      "ignore"
    ]
  },
  {
    "id": 380,
    "level": 3,
    "word": "Pontificate",
    "partOfSpeech": "verb",
    "meaning": "To speak about something in a knowing and self-important way, especially when not qualified to do so",
    "example": "My husband loves to pontificate on any subject, regardless of whether or not he knows what he's talking about.",
    "synonyms": [
      "preach"
    ],
    "antonyms": []
  },
  {
    "id": 381,
    "level": 4,
    "word": "Portentous",
    "partOfSpeech": "adjective",
    "meaning": "Suggesting that something important or threatening is about to happen.",
    "example": "A portentous silence fell over the room.",
    "synonyms": [
      "ominous",
      "foreboding"
    ],
    "antonyms": [
      "reassuring"
    ]
  },
  {
    "id": 382,
    "level": 2,
    "word": "Precarious",
    "partOfSpeech": "adjective",
    "meaning": "Uncertain; risky",
    "example": "Saying the stock was currently overpriced and would be a precarious investment, the broker advised her client against purchasing it.",
    "synonyms": [
      "critical",
      "hazardous"
    ],
    "antonyms": [
      "safe",
      "comfortable"
    ]
  },
  {
    "id": 383,
    "level": 3,
    "word": "Precipitate",
    "partOfSpeech": "adjective",
    "meaning": "Rash; premature; hasty",
    "example": "I had enough sense to keep myself from quitting a job in such a precipitate fashion.",
    "synonyms": [
      "rash",
      "hasty"
    ],
    "antonyms": [
      "deliberate",
      "considered"
    ]
  },
  {
    "id": 384,
    "level": 2,
    "word": "Precursor",
    "partOfSpeech": "noun",
    "meaning": "Somebody or something that comes before, and is often considered to lead to the development of, another person or thing",
    "example": "Uncontrolled high blood pressure is often a precursor to heart disease or stroke.",
    "synonyms": [
      "predecessor"
    ],
    "antonyms": [
      "successor"
    ]
  },
  {
    "id": 385,
    "level": 3,
    "word": "Predilection",
    "partOfSpeech": "noun",
    "meaning": "A special liking or preference for something",
    "example": "He has a predilection for collecting stamps.",
    "synonyms": [
      "fondness"
    ],
    "antonyms": [
      "aversion",
      "antipathy"
    ]
  },
  {
    "id": 386,
    "level": 3,
    "word": "Preen",
    "partOfSpeech": "verb",
    "meaning": "Make oneself tidy in appearance; feel self-satisfaction.",
    "example": "As Kitty preened before the mirror, carefully smoothing her shining hair, she couldn't help preening herself on her good looks.",
    "synonyms": [
      "groom",
      "primp"
    ],
    "antonyms": []
  },
  {
    "id": 387,
    "level": 4,
    "word": "Prepossessing",
    "partOfSpeech": "adjective",
    "meaning": "Interesting and noticeable; attractive",
    "example": "He wasn't a very prepossessing sort of person.",
    "synonyms": [
      "attractive"
    ],
    "antonyms": [
      "repulsive"
    ]
  },
  {
    "id": 388,
    "level": 2,
    "word": "Preposterous",
    "partOfSpeech": "adjective",
    "meaning": "Going very much against what is thought to be sensible or reasonable",
    "example": "I know homeopathy sounds preposterous in its basic concept.",
    "synonyms": [
      "absurd"
    ],
    "antonyms": [
      "sensible"
    ]
  },
  {
    "id": 389,
    "level": 3,
    "word": "Prescient",
    "partOfSpeech": "adjective",
    "meaning": "Having or showing knowledge of actions or events before they take place",
    "example": "Her prescient warning anticipated the problems that later arose.",
    "synonyms": [
      "prophetic"
    ],
    "antonyms": []
  },
  {
    "id": 390,
    "level": 2,
    "word": "Presumptuous",
    "partOfSpeech": "adjective",
    "meaning": "Inconsiderate, disrespectful, or overconfident, especially in doing something when not entitled or qualified to do it",
    "example": "The woman was presumptuous when talking to her future employer.",
    "synonyms": [
      "forward",
      "overconfident"
    ],
    "antonyms": [
      "modest",
      "respectful"
    ]
  },
  {
    "id": 391,
    "level": 2,
    "word": "Pretentious",
    "partOfSpeech": "adjective",
    "meaning": "Acting as though more important or special than is warranted, or appearing to have an unrealistically high self-image",
    "example": "Celebrities often suffer from inflated egos and live pretentious lives.",
    "synonyms": [
      "pompous"
    ],
    "antonyms": [
      "humble"
    ]
  },
  {
    "id": 392,
    "level": 4,
    "word": "Prevaricate",
    "partOfSpeech": "verb",
    "meaning": "To avoid giving a direct and honest answer or opinion",
    "example": "The witness continued to prevaricate when questioned.",
    "synonyms": [
      "equivocate",
      "evade"
    ],
    "antonyms": [
      "speak frankly"
    ]
  },
  {
    "id": 393,
    "level": 3,
    "word": "Prophylactic",
    "partOfSpeech": "noun",
    "meaning": "A measure or substance used to prevent disease.",
    "example": "The doctor prescribed a prophylactic to reduce the risk of infection.",
    "synonyms": [
      "preventive measure"
    ],
    "antonyms": []
  },
  {
    "id": 394,
    "level": 4,
    "word": "Propinquity",
    "partOfSpeech": "noun",
    "meaning": "Nearness in space, time, or relationship",
    "example": "The propinquity of the library to my home makes it easy to visit.",
    "synonyms": [
      "proximity"
    ],
    "antonyms": [
      "remoteness"
    ]
  },
  {
    "id": 395,
    "level": 4,
    "word": "Propitiate",
    "partOfSpeech": "verb",
    "meaning": "Appease; win or regain the favor of",
    "example": "The natives offered sacrifices to propitiate the gods.",
    "synonyms": [
      "appease",
      "pacify"
    ],
    "antonyms": [
      "anger",
      "provoke"
    ]
  },
  {
    "id": 396,
    "level": 3,
    "word": "Propitious",
    "partOfSpeech": "adjective",
    "meaning": "Favorable and likely to lead to success; kindly disposed or gracious",
    "example": "It is when fortune is the most propitious that she is least to be trusted.",
    "synonyms": [
      "auspicious",
      "favourable"
    ],
    "antonyms": [
      "unfavourable"
    ]
  },
  {
    "id": 397,
    "level": 3,
    "word": "Prosaic",
    "partOfSpeech": "adjective",
    "meaning": "Not having any features that are interesting or imaginative",
    "example": "The teacher's speech was prosaic and uninspiring.",
    "synonyms": [
      "uninspiring"
    ],
    "antonyms": [
      "imaginative"
    ]
  },
  {
    "id": 398,
    "level": 3,
    "word": "Protract",
    "partOfSpeech": "verb",
    "meaning": "To make something last longer",
    "example": "My mom says that I protract my bedtime routine by taking a long time to get ready for bed.",
    "synonyms": [
      "prolong"
    ],
    "antonyms": [
      "shorten",
      "to cut short"
    ]
  },
  {
    "id": 399,
    "level": 2,
    "word": "Provincial",
    "partOfSpeech": "adjective",
    "meaning": "Having or showing the manners, viewpoints, etc., considered characteristic of unsophisticated inhabitants of a province; narrow or illiberal",
    "example": "Ramu's outlook is very childish and provincial.",
    "synonyms": [
      "rustic"
    ],
    "antonyms": [
      "sophisticated"
    ]
  },
  {
    "id": 400,
    "level": 4,
    "word": "Puerile",
    "partOfSpeech": "adjective",
    "meaning": "Childish",
    "example": "His puerile pranks sometimes offended his more mature friends.",
    "synonyms": [
      "childish",
      "immature"
    ],
    "antonyms": [
      "adult",
      "mature"
    ]
  },
  {
    "id": 401,
    "level": 5,
    "word": "Puissant",
    "partOfSpeech": "adjective",
    "meaning": "Powerful; strong; potent",
    "example": "We must keep his friendship for he will make a puissant ally.",
    "synonyms": [
      "potent",
      "powerful"
    ],
    "antonyms": [
      "weak"
    ]
  },
  {
    "id": 402,
    "level": 4,
    "word": "Putative",
    "partOfSpeech": "adjective",
    "meaning": "Supposed; reputed.",
    "example": "Although there are some doubts, the putative author of this work is Massinger.",
    "synonyms": [
      "supposed",
      "presumed"
    ],
    "antonyms": [
      "confirmed",
      "established"
    ]
  },
  {
    "id": 403,
    "level": 3,
    "word": "Quagmire",
    "partOfSpeech": "noun",
    "meaning": "Soft, wet, boggy land; complex or dangerous situation from which it is difficult to free oneself.",
    "example": "Up to her knees in mud, Myra wondered how on earth she was going to extricate herself from this quagmire.",
    "synonyms": [
      "bog",
      "morass"
    ],
    "antonyms": []
  },
  {
    "id": 404,
    "level": 2,
    "word": "Quaint",
    "partOfSpeech": "adjective",
    "meaning": "Attractively old-fashioned or unusual.",
    "example": "We stayed in a quaint village with narrow streets.",
    "synonyms": [
      "picturesque",
      "old-fashioned"
    ],
    "antonyms": [
      "modern"
    ]
  },
  {
    "id": 405,
    "level": 2,
    "word": "Quake",
    "partOfSpeech": "verb",
    "meaning": "To shake or tremble from cold, weakness, fear, anger, or the like",
    "example": "He spoke boldly even though his legs were quaking.",
    "synonyms": [
      "shake",
      "tremble"
    ],
    "antonyms": [
      "be still"
    ]
  },
  {
    "id": 406,
    "level": 2,
    "word": "Quash",
    "partOfSpeech": "verb",
    "meaning": "Subdue; crush; squash.",
    "example": "The authorities acted quickly to quash the student rebellion, sending in tanks to cow the demonstrators.",
    "synonyms": [
      "suppress",
      "annul"
    ],
    "antonyms": [
      "uphold"
    ]
  },
  {
    "id": 407,
    "level": 1,
    "word": "Queasy",
    "partOfSpeech": "adjective",
    "meaning": "Feeling ill in the stomach, as if on the point of vomiting; easily made to feel nauseated",
    "example": "I was very queasy after riding the loopy roller coaster.",
    "synonyms": [
      "easily upset",
      "nauseated"
    ],
    "antonyms": [
      "well"
    ]
  },
  {
    "id": 408,
    "level": 2,
    "word": "Queer",
    "partOfSpeech": "adjective",
    "meaning": "Strange or odd from a conventional viewpoint; unusually different; singular",
    "example": "He noticed a queer smell coming from the cupboard.",
    "synonyms": [
      "odd",
      "unusual"
    ],
    "antonyms": [
      "ordinary",
      "usual"
    ]
  },
  {
    "id": 409,
    "level": 2,
    "word": "Ramification",
    "partOfSpeech": "noun",
    "meaning": "A complex or unwelcome consequence of an action or event",
    "example": "One ramification of the change in programming is that fewer students are allowed time in the gymnasium.",
    "synonyms": [
      "consequence"
    ],
    "antonyms": []
  },
  {
    "id": 410,
    "level": 2,
    "word": "Rapport",
    "partOfSpeech": "noun",
    "meaning": "A friendly relationship characterised by mutual understanding.",
    "example": "It is important that all teachers in the group have good rapport with one another.",
    "synonyms": [
      "harmony",
      "mutual understanding"
    ],
    "antonyms": [
      "discord",
      "estrangement"
    ]
  },
  {
    "id": 411,
    "level": 4,
    "word": "Rarefied",
    "partOfSpeech": "adjective",
    "meaning": "Having a lower density than normal, especially of air.",
    "example": "The climbers struggled to breathe in the rarefied air.",
    "synonyms": [
      "thin",
      "low-density"
    ],
    "antonyms": [
      "dense"
    ]
  },
  {
    "id": 412,
    "level": 3,
    "word": "Raucous",
    "partOfSpeech": "adjective",
    "meaning": "Harsh and shrill; disorderly and boisterous.",
    "example": "The raucous crowd of New Year's Eve revelers grew progressively noisier as midnight drew near.",
    "synonyms": [
      "harsh",
      "boisterous"
    ],
    "antonyms": [
      "soft",
      "mellifluous"
    ]
  },
  {
    "id": 413,
    "level": 2,
    "word": "Raze",
    "partOfSpeech": "verb",
    "meaning": "Destroy completely.",
    "example": "To raze a building is to tear it down.",
    "synonyms": [
      "tear down"
    ],
    "antonyms": [
      "construct"
    ]
  },
  {
    "id": 414,
    "level": 2,
    "word": "Rebuke",
    "partOfSpeech": "verb",
    "meaning": "To express sharp, stern disapproval of; reprove; reprimand.",
    "example": "The manager rebuked the employee for ignoring safety rules.",
    "synonyms": [
      "reprimand",
      "reprove"
    ],
    "antonyms": [
      "praise"
    ]
  },
  {
    "id": 415,
    "level": 4,
    "word": "Recalcitrant",
    "partOfSpeech": "adjective",
    "meaning": "Obstinately stubborn; determined to resist authority; unruly.",
    "example": "Which animal do you think is more recalcitrant, a pig or a mule?",
    "synonyms": [
      "defiant",
      "unruly"
    ],
    "antonyms": [
      "obedient",
      "compliant"
    ]
  },
  {
    "id": 416,
    "level": 3,
    "word": "Recant",
    "partOfSpeech": "verb",
    "meaning": "Disclaim or disavow; retract a previous statement; openly confess error.",
    "example": "Hoping to make Joan of Arc recant her sworn testimony, her English captors tried to convince her that her visions had been sent to her by the Devil.",
    "synonyms": [
      "retract",
      "renounce"
    ],
    "antonyms": [
      "reaffirm"
    ]
  },
  {
    "id": 417,
    "level": 2,
    "word": "Recapitulate",
    "partOfSpeech": "verb",
    "meaning": "Summarize.",
    "example": "Let us recapitulate what has been said thus far before going ahead.",
    "synonyms": [
      "summarise",
      "recap"
    ],
    "antonyms": []
  },
  {
    "id": 418,
    "level": 1,
    "word": "Reckless",
    "partOfSpeech": "adjective",
    "meaning": "Doing things irresponsibly",
    "example": "His reckless driving cost him his limbs.",
    "synonyms": [
      "careless"
    ],
    "antonyms": [
      "careful"
    ]
  },
  {
    "id": 419,
    "level": 2,
    "word": "Recluse",
    "partOfSpeech": "noun",
    "meaning": "Hermit; loner.",
    "example": "Miss Emily became a recluse; she shut herself away in her empty mansion and refused to see another living soul.",
    "synonyms": [
      "hermit",
      "loner"
    ],
    "antonyms": []
  },
  {
    "id": 420,
    "level": 4,
    "word": "Recondite",
    "partOfSpeech": "adjective",
    "meaning": "Abstruse; profound; secret.",
    "example": "He read many recondite books in order to obtain the material for his scholarly thesis.",
    "synonyms": [
      "abstruse"
    ],
    "antonyms": [
      "easily comprehensible"
    ]
  },
  {
    "id": 421,
    "level": 2,
    "word": "Recuperate",
    "partOfSpeech": "verb",
    "meaning": "Recover.",
    "example": "The doctors were worried because the patient did not recuperate as rapidly as they had expected.",
    "synonyms": [
      "recover"
    ],
    "antonyms": [
      "decline"
    ]
  },
  {
    "id": 422,
    "level": 1,
    "word": "Refurbished",
    "partOfSpeech": "adjective",
    "meaning": "Restored to good condition through repair or renovation.",
    "example": "The company purchased refurbished laptops.",
    "synonyms": [
      "renovated",
      "reconditioned"
    ],
    "antonyms": []
  },
  {
    "id": 423,
    "level": 2,
    "word": "Refute",
    "partOfSpeech": "verb",
    "meaning": "Disprove.",
    "example": "The defense called several respectable witnesses who were able to refute the lying testimony of the prosecution's sole witness.",
    "synonyms": [
      "disprove",
      "rebut"
    ],
    "antonyms": [
      "prove",
      "confirm"
    ]
  },
  {
    "id": 424,
    "level": 2,
    "word": "Relinquish",
    "partOfSpeech": "verb",
    "meaning": "Give up something with reluctance; yield.",
    "example": "Once you get used to fringe benefits like expense-account meals and a company car, it's very hard to relinquish them.",
    "synonyms": [
      "surrender",
      "give up"
    ],
    "antonyms": [
      "retain",
      "keep"
    ]
  },
  {
    "id": 425,
    "level": 3,
    "word": "Reticence",
    "partOfSpeech": "noun",
    "meaning": "The quality of being reticent; reserve",
    "example": "His reticence made him lonely and a less friendly person.",
    "synonyms": [
      "reserve"
    ],
    "antonyms": [
      "openness"
    ]
  },
  {
    "id": 426,
    "level": 3,
    "word": "Reticent",
    "partOfSpeech": "adjective",
    "meaning": "Reserved; uncommunicative; inclined to silence.",
    "example": "Fearing his competitors might get advance word about his plans from talkative staff members, Hughes preferred reticent employees to loquacious ones.",
    "synonyms": [
      "reserved",
      "uncommunicative"
    ],
    "antonyms": [
      "outspoken",
      "talkative"
    ]
  },
  {
    "id": 427,
    "level": 1,
    "word": "Retreat",
    "partOfSpeech": "noun",
    "meaning": "The act of withdrawing from a position or situation.",
    "example": "The army ordered a retreat.",
    "synonyms": [
      "withdrawal"
    ],
    "antonyms": [
      "advance"
    ]
  },
  {
    "id": 428,
    "level": 2,
    "word": "Retribution",
    "partOfSpeech": "noun",
    "meaning": "Vengeance; compensation; punishment for offenses.",
    "example": "The evangelist maintained that an angry deity would exact retribution from the sinners.",
    "synonyms": [
      "punishment",
      "requital"
    ],
    "antonyms": []
  },
  {
    "id": 429,
    "level": 3,
    "word": "Retrograde",
    "partOfSpeech": "adjective",
    "meaning": "Moving backward in space or time; worsening or returning to an earlier worse condition",
    "example": "The new policy was a retrograde step for environmental protection.",
    "synonyms": [
      "regressive",
      "backward"
    ],
    "antonyms": [
      "progressive",
      "forward"
    ]
  },
  {
    "id": 430,
    "level": 2,
    "word": "Reverent",
    "partOfSpeech": "adjective",
    "meaning": "Feeling or expressing profound respect or awe",
    "example": "The visitors maintained a reverent silence inside the shrine.",
    "synonyms": [
      "reverential"
    ],
    "antonyms": [
      "irreverent"
    ]
  },
  {
    "id": 431,
    "level": 2,
    "word": "Rhetorical",
    "partOfSpeech": "adjective",
    "meaning": "Relating to the art of using language effectively or persuasively.",
    "example": "The speaker used rhetorical techniques to persuade the audience.",
    "synonyms": [
      "oratorical",
      "persuasive"
    ],
    "antonyms": []
  },
  {
    "id": 432,
    "level": 2,
    "word": "Ricochet",
    "partOfSpeech": "noun",
    "meaning": "A rebound of a moving object from a surface.",
    "example": "The ball's ricochet surprised the players.",
    "synonyms": [
      "rebound",
      "deflection"
    ],
    "antonyms": []
  },
  {
    "id": 433,
    "level": 3,
    "word": "Rife",
    "partOfSpeech": "adjective",
    "meaning": "Found widely or frequently; full of something undesirable",
    "example": "As per newspaper reports, Commonwealth Games Organization Committee is an establishment rife with corruption.",
    "synonyms": [
      "widespread"
    ],
    "antonyms": [
      "scant"
    ]
  },
  {
    "id": 434,
    "level": 1,
    "word": "Rigorous",
    "partOfSpeech": "adjective",
    "meaning": "Extremely thorough, strict, or demanding.",
    "example": "The researchers followed a rigorous testing procedure.",
    "synonyms": [
      "strict",
      "exacting"
    ],
    "antonyms": [
      "lenient",
      "lax"
    ]
  },
  {
    "id": 435,
    "level": 3,
    "word": "Rosette",
    "partOfSpeech": "noun",
    "meaning": "A carved or painted ornament resembling the open flower of a rose; a circular badge made from gathered loops of ribbon",
    "example": "She was awarded the rosette for the best girl riding a pony.",
    "synonyms": [
      "badge"
    ],
    "antonyms": []
  },
  {
    "id": 436,
    "level": 3,
    "word": "Rotund",
    "partOfSpeech": "adjective",
    "meaning": "Having a rounded body shape and, usually, a greater body weight than is advisable; having a full, rich sound",
    "example": "His rotund body could not fit through the door.",
    "synonyms": [
      "fat"
    ],
    "antonyms": [
      "slim"
    ]
  },
  {
    "id": 437,
    "level": 4,
    "word": "Rotundity",
    "partOfSpeech": "noun",
    "meaning": "The quality of being round or plump.",
    "example": "The sculpture was notable for its rotundity.",
    "synonyms": [
      "roundness",
      "plumpness"
    ],
    "antonyms": []
  },
  {
    "id": 438,
    "level": 3,
    "word": "Rueful",
    "partOfSpeech": "adjective",
    "meaning": "Feeling, showing, or causing regret; causing people to feel pity",
    "example": "'Okay Grandpa, you caught me out,' admitted the boy, with a rueful expression on his freckled face.",
    "synonyms": [
      "mournful"
    ],
    "antonyms": [
      "content"
    ]
  },
  {
    "id": 439,
    "level": 4,
    "word": "Scurrilous",
    "partOfSpeech": "adjective",
    "meaning": "Containing abusive language or defamatory allegations; using or containing coarse, vulgar, or obscene language",
    "example": "Vandals tagged the building with scurrilous graffiti.",
    "synonyms": [
      "scandalous"
    ],
    "antonyms": [
      "decent"
    ]
  },
  {
    "id": 440,
    "level": 2,
    "word": "Sea change",
    "partOfSpeech": "noun",
    "meaning": "A profound transformation.",
    "example": "The new policy marked a sea change in the company's approach.",
    "synonyms": [
      "transformation",
      "major shift"
    ],
    "antonyms": []
  },
  {
    "id": 441,
    "level": 3,
    "word": "Secede",
    "partOfSpeech": "verb",
    "meaning": "To make a formal withdrawal of membership from an organization, state, or alliance",
    "example": "One day the Kingdom of Disneyland may want to secede from the USA and establish its own affairs of state.",
    "synonyms": [
      "to withdraw"
    ],
    "antonyms": [
      "affiliate"
    ]
  },
  {
    "id": 442,
    "level": 2,
    "word": "Secluded",
    "partOfSpeech": "adjective",
    "meaning": "Cut off from other places and therefore private and quiet; having or involving little or no contact with others",
    "example": "The resort is located in a secluded valley.",
    "synonyms": [
      "isolated"
    ],
    "antonyms": [
      "public"
    ]
  },
  {
    "id": 443,
    "level": 4,
    "word": "Sedulous",
    "partOfSpeech": "adjective",
    "meaning": "Working with great zeal and persistence; carried out with great care, concentration, and commitment",
    "example": "The sedulous landscaper refused to leave until his work was done, even though it was raining heavily.",
    "synonyms": [
      "diligent",
      "industrious"
    ],
    "antonyms": [
      "indolent",
      "careless"
    ]
  },
  {
    "id": 444,
    "level": 5,
    "word": "Sequent",
    "partOfSpeech": "adjective",
    "meaning": "Following in sequence or as a consequence (rare).",
    "example": "The sequent stages of the process follow a fixed order.",
    "synonyms": [
      "successive",
      "consecutive"
    ],
    "antonyms": []
  },
  {
    "id": 445,
    "level": 3,
    "word": "Sequester",
    "partOfSpeech": "verb",
    "meaning": "Isolate; retire from public life; segregate. Seclude.",
    "example": "To prevent the jurors from hearing news broadcasts about the case, the judge decided to sequester the jury.",
    "synonyms": [
      "isolate",
      "seclude"
    ],
    "antonyms": []
  },
  {
    "id": 446,
    "level": 1,
    "word": "Serene",
    "partOfSpeech": "adjective",
    "meaning": "Without worry, stress, or disturbance; bright and without clouds",
    "example": "Although everyone around her was arguing, Sarla remained serene.",
    "synonyms": [
      "calm"
    ],
    "antonyms": [
      "agitated"
    ]
  },
  {
    "id": 447,
    "level": 3,
    "word": "Servile",
    "partOfSpeech": "adjective",
    "meaning": "Slavish; cringing; constantly fawning on an employer",
    "example": "Uriah Heep was a servile creature.",
    "synonyms": [
      "submissive",
      "obsequious"
    ],
    "antonyms": [
      "assertive",
      "independent"
    ]
  },
  {
    "id": 448,
    "level": 1,
    "word": "Shallow",
    "partOfSpeech": "adjective",
    "meaning": "Lacking depth, either physically or intellectually.",
    "example": "The shallow argument made by the accused was not accepted by the judge.",
    "synonyms": [
      "superficial",
      "not deep"
    ],
    "antonyms": [
      "deep",
      "profound"
    ]
  },
  {
    "id": 449,
    "level": 1,
    "word": "Shoddy",
    "partOfSpeech": "adjective",
    "meaning": "Sham; not genuine; inferior.",
    "example": "You will never get the public to buy such shoddy material.",
    "synonyms": [
      "inferior",
      "poor-quality"
    ],
    "antonyms": [
      "excellent",
      "high-quality"
    ]
  },
  {
    "id": 450,
    "level": 2,
    "word": "Siesta",
    "partOfSpeech": "noun",
    "meaning": "An early afternoon rest or nap",
    "example": "In some parts of Mexico it is customary to take a siesta at four pm.",
    "synonyms": [
      "snooze"
    ],
    "antonyms": []
  },
  {
    "id": 451,
    "level": 4,
    "word": "Sinuous",
    "partOfSpeech": "adjective",
    "meaning": "Twisting like a snake; winding",
    "example": "A sinuous path wound through the forest.",
    "synonyms": [
      "winding"
    ],
    "antonyms": [
      "straight"
    ]
  },
  {
    "id": 452,
    "level": 1,
    "word": "Skeptic",
    "partOfSpeech": "noun",
    "meaning": "A doubter of accepted beliefs",
    "example": "The scientific skeptic will not accept anything without evidence.",
    "synonyms": [
      "disbeliever"
    ],
    "antonyms": [
      "devotee"
    ]
  },
  {
    "id": 453,
    "level": 3,
    "word": "Splay",
    "partOfSpeech": "verb",
    "meaning": "Thrust or spread out and apart",
    "example": "The cat splayed its paws on the slippery floor.",
    "synonyms": [
      "spread"
    ],
    "antonyms": []
  },
  {
    "id": 454,
    "level": 3,
    "word": "Spleen",
    "partOfSpeech": "noun",
    "meaning": "Anger or bad temper",
    "example": "He vented his spleen in an angry letter.",
    "synonyms": [
      "anger",
      "ill temper"
    ],
    "antonyms": [
      "good humour"
    ]
  },
  {
    "id": 455,
    "level": 2,
    "word": "Sporadic",
    "partOfSpeech": "adjective",
    "meaning": "Occurring irregularly.",
    "example": "Although you can still hear sporadic outbursts of laughter and singing outside, the big Halloween parade has passed.",
    "synonyms": [
      "occasional",
      "irregular"
    ],
    "antonyms": [
      "continuous",
      "regular"
    ]
  },
  {
    "id": 456,
    "level": 2,
    "word": "Spunk",
    "partOfSpeech": "noun",
    "meaning": "Spiritedness or eager willingness",
    "example": "Show some spunk. Get in there and stand up for your rights.",
    "synonyms": [
      "mettle"
    ],
    "antonyms": [
      "cowardice",
      "timidity"
    ]
  },
  {
    "id": 457,
    "level": 3,
    "word": "Staccato",
    "partOfSpeech": "adjective",
    "meaning": "Played in an abrupt manner; marked by abrupt, sharp sound.",
    "example": "His staccato speech reminded one of the sounds of a machine gun.",
    "synonyms": [
      "detached",
      "abrupt"
    ],
    "antonyms": [
      "legato"
    ]
  },
  {
    "id": 458,
    "level": 1,
    "word": "Stereotyped",
    "partOfSpeech": "adjective",
    "meaning": "Based on a fixed, oversimplified image or idea.",
    "example": "The film relied on stereotyped portrayals of its characters.",
    "synonyms": [
      "formulaic",
      "stereotypical"
    ],
    "antonyms": [
      "original",
      "individualised"
    ]
  },
  {
    "id": 459,
    "level": 1,
    "word": "Sterile",
    "partOfSpeech": "adjective",
    "meaning": "Free from living microorganisms.",
    "example": "The nurse used sterile instruments.",
    "synonyms": [
      "aseptic",
      "germ-free"
    ],
    "antonyms": [
      "contaminated"
    ]
  },
  {
    "id": 460,
    "level": 1,
    "word": "Stern",
    "partOfSpeech": "adjective",
    "meaning": "Rigid, strict, and uncompromising; grim, austere, or forbidding in appearance",
    "example": "The father had a stern face when confronting his naughty child.",
    "synonyms": [
      "unyielding"
    ],
    "antonyms": [
      "easygoing"
    ]
  },
  {
    "id": 461,
    "level": 3,
    "word": "Stint",
    "partOfSpeech": "verb",
    "meaning": "To restrict or be sparing in the use or supply of something.",
    "example": "They did not stint on materials for the building.",
    "synonyms": [
      "skimp",
      "restrict"
    ],
    "antonyms": []
  },
  {
    "id": 462,
    "level": 2,
    "word": "Stipulate",
    "partOfSpeech": "verb",
    "meaning": "Make express conditions, specify.",
    "example": "Before agreeing to reduce American military forces in Europe, the president stipulated that NATO teams be allowed to inspect Russian bases.",
    "synonyms": [
      "specify",
      "require"
    ],
    "antonyms": []
  },
  {
    "id": 463,
    "level": 3,
    "word": "Stoical",
    "partOfSpeech": "adjective",
    "meaning": "Showing endurance of pain or hardship without complaint.",
    "example": "Ruchi is stoical in the face of her mother's death.",
    "synonyms": [
      "stoic",
      "uncomplaining"
    ],
    "antonyms": [
      "complaining"
    ]
  },
  {
    "id": 464,
    "level": 3,
    "word": "Stoicism",
    "partOfSpeech": "noun",
    "meaning": "The endurance of pain or hardship without complaint.",
    "example": "We look with awe and wonder at the courage they displayed and their stoicism in the face of six long years of conflict.",
    "synonyms": [
      "fortitude",
      "forbearance"
    ],
    "antonyms": []
  },
  {
    "id": 465,
    "level": 3,
    "word": "Strafe",
    "partOfSpeech": "verb",
    "meaning": "To attack a position or troops on the ground with machine-gun or cannon fire from a low-flying aircraft",
    "example": "The historical account describes aircraft that strafed ground positions.",
    "synonyms": [
      "attack with low-flying aircraft fire"
    ],
    "antonyms": []
  },
  {
    "id": 466,
    "level": 4,
    "word": "Suavity",
    "partOfSpeech": "noun",
    "meaning": "Urbanity; polish.",
    "example": "He is particularly good in roles that require suavity and sophistication.",
    "synonyms": [
      "urbanity"
    ],
    "antonyms": []
  },
  {
    "id": 467,
    "level": 2,
    "word": "Sublime",
    "partOfSpeech": "adjective",
    "meaning": "Of such beauty or excellence as to inspire awe.",
    "example": "The sublime character of the leader won the hearts of many.",
    "synonyms": [
      "magnificent",
      "exalted"
    ],
    "antonyms": [
      "ordinary",
      "mundane"
    ]
  },
  {
    "id": 468,
    "level": 2,
    "word": "Subpoena",
    "partOfSpeech": "noun",
    "meaning": "Writ summoning a witness to appear.",
    "example": "The prosecutor's office was ready to serve a subpoena on the reluctant witness.",
    "synonyms": [
      "court summons",
      "legal summons"
    ],
    "antonyms": []
  },
  {
    "id": 469,
    "level": 4,
    "word": "Tautology",
    "partOfSpeech": "noun",
    "meaning": "The redundant repetition of a meaning in a sentence, using different words",
    "example": "The phrase “free gift” is an example of tautology.",
    "synonyms": [
      "repetition"
    ],
    "antonyms": []
  },
  {
    "id": 470,
    "level": 3,
    "word": "Tedium",
    "partOfSpeech": "noun",
    "meaning": "The quality of being boring, monotonous, too long, or repetitive",
    "example": "The tedium of English class caused me to fall asleep in the back of the class.",
    "synonyms": [
      "dullness"
    ],
    "antonyms": [
      "liveliness",
      "delight"
    ]
  },
  {
    "id": 471,
    "level": 3,
    "word": "Temerity",
    "partOfSpeech": "noun",
    "meaning": "Reckless confidence that might be offensive; boldness; rashness.",
    "example": "Do you have the temerity to argue with me?",
    "synonyms": [
      "audacity",
      "boldness"
    ],
    "antonyms": [
      "caution",
      "timidity"
    ]
  },
  {
    "id": 472,
    "level": 2,
    "word": "Tenacious",
    "partOfSpeech": "adjective",
    "meaning": "Tending to stick firmly to any decision, plan, or opinion without changing or doubting it; difficult to loosen",
    "example": "Her tenacious determination helped her overcome many obstacles.",
    "synonyms": [
      "resolute"
    ],
    "antonyms": [
      "irresolute"
    ]
  },
  {
    "id": 473,
    "level": 4,
    "word": "Tendentious",
    "partOfSpeech": "adjective",
    "meaning": "Expressing or promoting a biased point of view.",
    "example": "The article gave a tendentious account of the dispute.",
    "synonyms": [
      "biased",
      "partisan"
    ],
    "antonyms": [
      "impartial",
      "objective"
    ]
  },
  {
    "id": 474,
    "level": 1,
    "word": "Tentative",
    "partOfSpeech": "adjective",
    "meaning": "Likely to have changes before becoming final and complete; said or done in a slow, hesitant, and careful way",
    "example": "Mahesh made a tentative draft of the document.",
    "synonyms": [
      "provisional"
    ],
    "antonyms": [
      "final"
    ]
  },
  {
    "id": 475,
    "level": 3,
    "word": "Tenuous",
    "partOfSpeech": "adjective",
    "meaning": "Very weak, slight, or lacking substance.",
    "example": "The allegiance of our allies is held by such tenuous ties that we have little hope they will remain loyal.",
    "synonyms": [
      "weak",
      "flimsy"
    ],
    "antonyms": [
      "strong",
      "substantial"
    ]
  },
  {
    "id": 476,
    "level": 3,
    "word": "Terse",
    "partOfSpeech": "adjective",
    "meaning": "Concise; abrupt; pithy.",
    "example": "There is a fine line between speech that is terse and to the point and speech that is too abrupt.",
    "synonyms": [
      "brief",
      "curt"
    ],
    "antonyms": [
      "verbose",
      "wordy"
    ]
  },
  {
    "id": 477,
    "level": 4,
    "word": "Thespian",
    "partOfSpeech": "noun",
    "meaning": "An actor, especially a stage actor.",
    "example": "The talented thespian performed in several plays.",
    "synonyms": [
      "actor",
      "performer"
    ],
    "antonyms": []
  },
  {
    "id": 478,
    "level": 2,
    "word": "Thwart",
    "partOfSpeech": "verb",
    "meaning": "To prevent somebody or somebody's plan from being successful",
    "example": "The army thwarted the opposing side by invading them unexpectedly.",
    "synonyms": [
      "foil",
      "prevent"
    ],
    "antonyms": [
      "facilitate",
      "assist"
    ]
  },
  {
    "id": 479,
    "level": 3,
    "word": "Timorous",
    "partOfSpeech": "adjective",
    "meaning": "Nervous and without much confidence",
    "example": "He is too timorous to act in the play.",
    "synonyms": [
      "timid",
      "tremulous"
    ],
    "antonyms": [
      "bold"
    ]
  },
  {
    "id": 480,
    "level": 2,
    "word": "Tirade",
    "partOfSpeech": "noun",
    "meaning": "A long angry speech, usually of criticism or denunciation",
    "example": "He launched into a tirade about the poor service.",
    "synonyms": [
      "diatribe",
      "harangue"
    ],
    "antonyms": []
  },
  {
    "id": 481,
    "level": 3,
    "word": "Titillate",
    "partOfSpeech": "verb",
    "meaning": "To excite or arouse someone’s interest, often in a mildly provocative way.",
    "example": "The mystery novel titillated readers with hints of a secret scandal.",
    "synonyms": [
      "excite",
      "intrigue"
    ],
    "antonyms": [
      "bore"
    ]
  },
  {
    "id": 482,
    "level": 3,
    "word": "Torpor",
    "partOfSpeech": "noun",
    "meaning": "Lack of mental or physical energy",
    "example": "The workers moved with extreme torpor under the heat of the blazing sun.",
    "synonyms": [
      "lethargy"
    ],
    "antonyms": [
      "vigour"
    ]
  },
  {
    "id": 483,
    "level": 4,
    "word": "Tractable",
    "partOfSpeech": "adjective",
    "meaning": "Docile; easily managed",
    "example": "The complex problem became tractable after simplification.",
    "synonyms": [
      "manageable",
      "docile"
    ],
    "antonyms": [
      "intractable",
      "unmanageable"
    ]
  },
  {
    "id": 484,
    "level": 3,
    "word": "Ubiquitous",
    "partOfSpeech": "adjective",
    "meaning": "Being everywhere; omnipresent.",
    "example": "The Christmas song 'The Little Drummer Boy' seemed ubiquitous; Justin heard the tune everywhere he went.",
    "synonyms": [
      "omnipresent",
      "ever-present"
    ],
    "antonyms": [
      "rare",
      "scarce"
    ]
  },
  {
    "id": 485,
    "level": 3,
    "word": "Unbridled",
    "partOfSpeech": "adjective",
    "meaning": "Violent; uncontrolled; unconstrained",
    "example": "She had a sudden fit of unbridled rage.",
    "synonyms": [
      "uncontrolled"
    ],
    "antonyms": [
      "contained",
      "restrained"
    ]
  },
  {
    "id": 486,
    "level": 2,
    "word": "Uncanny",
    "partOfSpeech": "adjective",
    "meaning": "Strange; mysterious.",
    "example": "You have the uncanny knack of reading my innermost thoughts.",
    "synonyms": [
      "strange"
    ],
    "antonyms": [
      "usual"
    ]
  },
  {
    "id": 487,
    "level": 3,
    "word": "Unequivocal",
    "partOfSpeech": "adjective",
    "meaning": "In no uncertain terms; leaving no doubt",
    "example": "She gave an unequivocal answer to the question.",
    "synonyms": [
      "categorical",
      "unmistakable"
    ],
    "antonyms": [
      "vague"
    ]
  },
  {
    "id": 488,
    "level": 3,
    "word": "Unfeigned",
    "partOfSpeech": "adjective",
    "meaning": "Genuine; real",
    "example": "She turned so pale that I am sure her surprise was unfeigned.",
    "synonyms": [
      "genuine"
    ],
    "antonyms": [
      "pretended"
    ]
  },
  {
    "id": 489,
    "level": 1,
    "word": "Unravel",
    "partOfSpeech": "verb",
    "meaning": "Disentangle; solve.",
    "example": "With equal ease Miss Marple unraveled tangled balls of yarn and baffling murder mysteries.",
    "synonyms": [
      "unknot"
    ],
    "antonyms": []
  },
  {
    "id": 490,
    "level": 3,
    "word": "Unsullied",
    "partOfSpeech": "adjective",
    "meaning": "Untarnished; not spoiled or made impure",
    "example": "I am happy that my reputation is unsullied.",
    "synonyms": [
      "unblemished"
    ],
    "antonyms": [
      "tarnished",
      "blemished"
    ]
  },
  {
    "id": 491,
    "level": 3,
    "word": "Untenable",
    "partOfSpeech": "adjective",
    "meaning": "Indefensible; not able to be maintained.",
    "example": "Wayne is so contrary that, the more untenable a position is, the harder he'll try to defend it.",
    "synonyms": [
      "indefensible",
      "unsustainable"
    ],
    "antonyms": [
      "defensible",
      "sustainable"
    ]
  },
  {
    "id": 492,
    "level": 2,
    "word": "Up the creek",
    "partOfSpeech": "adjective",
    "meaning": "In serious trouble or difficulty (informal idiom).",
    "example": "Without a backup plan, we were up the creek.",
    "synonyms": [
      "in trouble",
      "in a predicament"
    ],
    "antonyms": []
  },
  {
    "id": 493,
    "level": 3,
    "word": "Usurp",
    "partOfSpeech": "verb",
    "meaning": "Seize another's power or rank.",
    "example": "The revolution ended when the victorious rebel general succeeded in his attempt to usurp the throne.",
    "synonyms": [
      "seize unlawfully",
      "appropriate"
    ],
    "antonyms": []
  },
  {
    "id": 494,
    "level": 4,
    "word": "Vainglorious",
    "partOfSpeech": "adjective",
    "meaning": "Excessively proud or boastful",
    "example": "His vainglorious speech was full of exaggerated claims about his achievements.",
    "synonyms": [
      "arrogant"
    ],
    "antonyms": [
      "humble"
    ]
  },
  {
    "id": 495,
    "level": 3,
    "word": "Valedictory",
    "partOfSpeech": "adjective",
    "meaning": "Pertaining to farewell.",
    "example": "She delivered a valedictory speech at the graduation ceremony.",
    "synonyms": [
      "farewell"
    ],
    "antonyms": [
      "welcome"
    ]
  },
  {
    "id": 496,
    "level": 2,
    "word": "Valor",
    "partOfSpeech": "noun",
    "meaning": "Bravery; courage, especially that shown in war or battle",
    "example": "He received the Medal of Honor for his valor in battle.",
    "synonyms": [
      "bravery"
    ],
    "antonyms": [
      "cowardice"
    ]
  },
  {
    "id": 497,
    "level": 2,
    "word": "Valorous",
    "partOfSpeech": "adjective",
    "meaning": "Having or showing courage, especially in war or battle",
    "example": "The valorous firefighter rescued the trapped family.",
    "synonyms": [
      "courageous",
      "brave"
    ],
    "antonyms": [
      "cowardly"
    ]
  },
  {
    "id": 498,
    "level": 3,
    "word": "Vanquish",
    "partOfSpeech": "verb",
    "meaning": "To defeat an opponent or opposing army in a battle or fight; to prove convincingly superior to somebody in a contest",
    "example": "The team managed to vanquish its strongest opponent.",
    "synonyms": [
      "defeat",
      "conquer"
    ],
    "antonyms": [
      "lose to"
    ]
  },
  {
    "id": 499,
    "level": 5,
    "word": "Viands",
    "partOfSpeech": "noun",
    "meaning": "Items of food, especially choice dishes",
    "example": "The large table in the room was well spread with costly viands.",
    "synonyms": [
      "food",
      "provisions"
    ],
    "antonyms": []
  },
  {
    "id": 500,
    "level": 1,
    "word": "Vibrant",
    "partOfSpeech": "adjective",
    "meaning": "Bright and striking in colour.",
    "example": "He always uses vibrant colours in his paintings.",
    "synonyms": [
      "vivid",
      "brilliant"
    ],
    "antonyms": [
      "dull",
      "muted"
    ]
  },
  {
    "id": 501,
    "level": 3,
    "word": "Vicarious",
    "partOfSpeech": "adjective",
    "meaning": "Experienced through somebody else rather than at first hand; done or endured by somebody as a substitute",
    "example": "She experienced vicarious excitement while watching her friend compete.",
    "synonyms": [
      "indirect",
      "secondhand"
    ],
    "antonyms": [
      "direct",
      "firsthand"
    ]
  },
  {
    "id": 502,
    "level": 4,
    "word": "Vicissitudes",
    "partOfSpeech": "noun",
    "meaning": "Changes in circumstances or fortune, often unwelcome.",
    "example": "The great artist's life was full of vicissitudes.",
    "synonyms": [
      "ups and downs",
      "fluctuations"
    ],
    "antonyms": [
      "stability"
    ]
  },
  {
    "id": 503,
    "level": 2,
    "word": "Vigilance",
    "partOfSpeech": "noun",
    "meaning": "The condition of being watchful and alert, especially to danger",
    "example": "The guards maintained constant vigilance throughout the night.",
    "synonyms": [
      "watchfulness",
      "alertness"
    ],
    "antonyms": [
      "inattention",
      "negligence"
    ]
  },
  {
    "id": 504,
    "level": 3,
    "word": "Vilify",
    "partOfSpeech": "verb",
    "meaning": "To make malicious and abusive statements about somebody",
    "example": "Farmers are often misunderstood and sometimes vilified by the public.",
    "synonyms": [
      "defame"
    ],
    "antonyms": [
      "compliment",
      "commend"
    ]
  },
  {
    "id": 505,
    "level": 4,
    "word": "Vindicator",
    "partOfSpeech": "noun",
    "meaning": "A person who defends or justifies someone or something.",
    "example": "She became a vindicator of the rights of the accused.",
    "synonyms": [
      "defender",
      "justifier"
    ],
    "antonyms": []
  },
  {
    "id": 506,
    "level": 2,
    "word": "Vindictive",
    "partOfSpeech": "adjective",
    "meaning": "Looking for revenge or done through a desire for revenge; feeling, showing, or done through a desire to hurt somebody",
    "example": "A vindictive person will not let things go easily.",
    "synonyms": [
      "revengeful"
    ],
    "antonyms": [
      "merciful"
    ]
  },
  {
    "id": 507,
    "level": 3,
    "word": "Virtuoso",
    "partOfSpeech": "noun",
    "meaning": "A person with exceptional technical skill, especially in music.",
    "example": "The virtuoso performed a demanding piano concerto.",
    "synonyms": [
      "master",
      "expert"
    ],
    "antonyms": [
      "novice"
    ]
  },
  {
    "id": 508,
    "level": 3,
    "word": "Virulent",
    "partOfSpeech": "adjective",
    "meaning": "Extremely hostile or bitter.",
    "example": "The proposal attracted virulent criticism.",
    "synonyms": [
      "malicious",
      "venomous"
    ],
    "antonyms": [
      "benign",
      "mild"
    ]
  },
  {
    "id": 509,
    "level": 4,
    "word": "Visage",
    "partOfSpeech": "noun",
    "meaning": "Somebody's face or facial expression; the appearance or look of something",
    "example": "His sombre visage revealed his disappointment.",
    "synonyms": [
      "face"
    ],
    "antonyms": []
  },
  {
    "id": 510,
    "level": 4,
    "word": "Vituperation",
    "partOfSpeech": "noun",
    "meaning": "An outburst of violently abusive or harshly critical language; verbal abuse or castigation",
    "example": "The debate descended into vituperation rather than constructive discussion.",
    "synonyms": [
      "vilification"
    ],
    "antonyms": [
      "praise"
    ]
  },
  {
    "id": 511,
    "level": 4,
    "word": "Vociferate",
    "partOfSpeech": "verb",
    "meaning": "To shout something out loudly",
    "example": "The protesters vociferated their objections.",
    "synonyms": [
      "shout",
      "cry out"
    ],
    "antonyms": [
      "whisper"
    ]
  },
  {
    "id": 512,
    "level": 5,
    "word": "Vulpine",
    "partOfSpeech": "adjective",
    "meaning": "Having or displaying a trait such as cunning that is commonly associated with foxes",
    "example": "The character used vulpine cunning to deceive his rivals.",
    "synonyms": [
      "foxlike",
      "cunning"
    ],
    "antonyms": []
  },
  {
    "id": 513,
    "level": 3,
    "word": "Waif",
    "partOfSpeech": "noun",
    "meaning": "Homeless child or animal.",
    "example": "The charity provided shelter for the homeless waif.",
    "synonyms": [
      "homeless child",
      "stray"
    ],
    "antonyms": []
  },
  {
    "id": 514,
    "level": 2,
    "word": "Wrath",
    "partOfSpeech": "noun",
    "meaning": "Extreme anger",
    "example": "She turned to him, full of wrath, and said, 'What makes you think I'll accept lower pay for this job than you get?'.",
    "synonyms": [
      "rage",
      "fury"
    ],
    "antonyms": [
      "calm"
    ]
  },
  {
    "id": 515,
    "level": 2,
    "word": "Wreak",
    "partOfSpeech": "verb",
    "meaning": "Inflict.",
    "example": "The storm wreaked havoc on the coastal town.",
    "synonyms": [
      "inflict"
    ],
    "antonyms": []
  },
  {
    "id": 516,
    "level": 3,
    "word": "Wrought",
    "partOfSpeech": "adjective",
    "meaning": "Made in a skillful or decorative way",
    "example": "The magnificent shiny statue was wrought from marble.",
    "synonyms": [
      "crafted",
      "shaped"
    ],
    "antonyms": []
  },
  {
    "id": 517,
    "level": 4,
    "word": "Yeoman",
    "partOfSpeech": "noun",
    "meaning": "Historically, a farmer who owned and cultivated a small estate in England.",
    "example": "The yeoman cultivated his own land.",
    "synonyms": [
      "small landowner",
      "freeholding farmer"
    ],
    "antonyms": []
  },
  {
    "id": 518,
    "level": 3,
    "word": "Yokel",
    "partOfSpeech": "noun",
    "meaning": "An unsophisticated person from a rural area (informal and disparaging).",
    "example": "The novel uses the disparaging term yokel for a rural character.",
    "synonyms": [
      "rustic"
    ],
    "antonyms": []
  },
  {
    "id": 519,
    "level": 2,
    "word": "Yonder",
    "partOfSpeech": "adverb",
    "meaning": "At or in a place some distance away.",
    "example": "The old barn stands over yonder.",
    "synonyms": [
      "over there",
      "far away"
    ],
    "antonyms": [
      "nearby"
    ]
  },
  {
    "id": 520,
    "level": 2,
    "word": "Zany",
    "partOfSpeech": "adjective",
    "meaning": "Entertainingly strange or amusingly unusual; crazy; comic.",
    "example": "I can watch the Marx brothers' zany antics for hours.",
    "synonyms": [
      "wacky",
      "eccentric"
    ],
    "antonyms": [
      "serious",
      "conventional"
    ]
  },
  {
    "id": 521,
    "level": 3,
    "word": "Zealot",
    "partOfSpeech": "noun",
    "meaning": "A zealous supporter of a cause, especially a religious cause; fanatic; person who shows excessive zeal.",
    "example": "Though Glenn was devout, he was no zealot; he never tried to force his religious beliefs on his friends.",
    "synonyms": [
      "fanatic",
      "extremist"
    ],
    "antonyms": [
      "moderate"
    ]
  },
  {
    "id": 522,
    "level": 1,
    "word": "Zenith",
    "partOfSpeech": "noun",
    "meaning": "The high point or climax of something; summit.",
    "example": "The athlete was at the zenith of her career.",
    "synonyms": [
      "peak",
      "pinnacle"
    ],
    "antonyms": [
      "nadir"
    ]
  },
  {
    "id": 523,
    "level": 1,
    "word": "Zest",
    "partOfSpeech": "noun",
    "meaning": "Lively enjoyment and enthusiasm; an exciting or interesting aspect of something that makes it particularly enjoyable",
    "example": "She approached every new challenge with zest.",
    "synonyms": [
      "enthusiasm",
      "verve"
    ],
    "antonyms": [
      "apathy"
    ]
  }
];