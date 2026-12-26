"use strict";
const CLINICS = [
  {
    "id": "task",
    "title": "Task 1 achievement",
    "criterion": "Task achievement",
    "lesson": "Select the most important features, compare meaningful figures and provide a clear overview. Do not invent reasons for the data.",
    "steps": [
      "Read the units and period.",
      "Identify overall patterns and exceptions.",
      "Support key comparisons with accurate figures."
    ],
    "items": [
      [
        "A table shows rail trips increasing from 20 to 35 million while bus trips fall from 40 to 30 million. Which overview is accurate?",
        [
          "Rail use rose while bus use declined; rail overtook bus by the end.",
          "Both modes became more popular.",
          "Rail use was higher throughout."
        ],
        0,
        "An overview summarises the contrasting trends and final relationship without speculating."
      ],
      [
        "A bar chart reports proportions of households with broadband. Which description preserves the unit?",
        [
          "The number of households reached 80 million.",
          "The proportion of households with broadband reached 80%.",
          "There were 80 broadband subscriptions."
        ],
        1,
        "The data are percentages, not absolute counts."
      ],
      [
        "A graph shows a rise from 45% to 60%. What is the change?",
        [
          "15 percent of the initial value.",
          "60 percentage points.",
          "15 percentage points."
        ],
        2,
        "Subtracting percentages gives percentage points; the relative increase is about 33%."
      ],
      [
        "The graph does not give reasons for a fall in sales. Which sentence is appropriate?",
        [
          "Sales fell from 500 to 320 units.",
          "Sales fell because customers disliked the product.",
          "Poor management reduced sales."
        ],
        0,
        "Report the observed change without unsupported causal claims."
      ],
      [
        "A graph compares three towns at one point in time. Which wording fits?",
        [
          "Town A increased rapidly.",
          "Town A had a higher recycling rate than Town B.",
          "Town A will definitely lead next year."
        ],
        1,
        "A one-time comparison does not establish a trend or a forecast."
      ],
      [
        "Which detail belongs in an overview of a process?",
        [
          "Every minor instruction in sequence.",
          "A personal opinion of the product.",
          "The broad start, end and main stages or overall nature."
        ],
        2,
        "An overview highlights the overall process, with specific stages explained later."
      ],
      [
        "A table lists exports in tonnes: A 120, B 80. Which is correct?",
        [
          "A exported 40 tonnes more than B.",
          "A exported 40% more than B.",
          "B exported twice as much as A."
        ],
        0,
        "120 − 80 = 40 tonnes; relative difference is 50% of B."
      ],
      [
        "Water use rose from 50 to 75 litres per day. Which phrase matches?",
        [
          "It rose by 75 litres.",
          "It rose by 50%.",
          "It doubled."
        ],
        1,
        "The increase is 25 litres, or half the initial value."
      ],
      [
        "A map shows a car park replaced by a garden. Which tense fits completed changes between 2000 and 2020?",
        [
          "A garden will replace the car park.",
          "A garden replaces the car park every day.",
          "The car park was replaced by a garden."
        ],
        2,
        "Use the past passive for a completed change."
      ],
      [
        "A line chart has monthly data for three products. What belongs in the details?",
        [
          "Group similar trends and cite representative figures.",
          "Copy every point in chronological order.",
          "Describe which product you prefer."
        ],
        0,
        "Grouping and representative evidence make comparisons clear."
      ]
    ],
    "drills": [
      [
        "Overview workshop",
        "Library visits (thousands): North 2015: 40, 2025: 60; South 2015: 55, 2025: 35; East 2015: 30, 2025: 31. Write a 1–2 sentence overview without listing every figure.",
        "Main trends, final relative positions, no invented reasons.",
        "Overall, visits to North increased markedly, while South experienced a substantial decline. East remained broadly stable, and North became the most visited library by 2025.",
        180
      ],
      [
        "Comparisons workshop",
        "Electricity generation (GWh): wind 2010: 15, 2020: 45; solar 2010: 5, 2020: 30; gas 2010: 60, 2020: 55. Write two sentences comparing the changes.",
        "Use accurate units and distinguish changes from final levels.",
        "Wind generation tripled to 45 GWh, while solar rose sixfold to 30 GWh. Gas declined slightly to 55 GWh but remained the largest source in 2020.",
        240
      ],
      [
        "Data grouping",
        "Monthly water use (litres): January A 120, B 90; June A 160, B 88; December A 130, B 85. Write an overview and two supporting comparisons.",
        "Identify the peak, relative level and B's smaller change; retain units.",
        "Overall, A used more water throughout, peaking in June, whereas B declined slightly. A rose from 120 litres in January to 160 in June before falling to 130 in December. B decreased steadily from 90 to 85 litres.",
        300
      ]
    ]
  },
  {
    "id": "response",
    "title": "Task 2 response",
    "criterion": "Task response",
    "lesson": "Identify the instruction and answer every part. Maintain a clear, relevant position and develop reasons rather than merely listing them.",
    "steps": [
      "Underline the instruction.",
      "Decide your position where required.",
      "Develop relevant arguments and examples."
    ],
    "items": [
      [
        "‘Discuss both views and give your own opinion.’ What must your essay do?",
        [
          "Explain only the view you support.",
          "Discuss both views and state a clear opinion.",
          "Mention both views but avoid taking a position."
        ],
        1,
        "The instruction explicitly requires both perspectives and your own view."
      ],
      [
        "‘What causes this problem and what can be done?’ Which outline fits?",
        [
          "Definitions only.",
          "Advantages and disadvantages.",
          "Key causes followed by practical solutions."
        ],
        2,
        "Both causes and responses must be developed."
      ],
      [
        "‘Do the advantages outweigh the disadvantages?’ Which conclusion answers the instruction?",
        [
          "Overall, the benefits are greater because access improves substantially, despite the cost.",
          "There are advantages and disadvantages.",
          "This topic is very interesting."
        ],
        0,
        "An outweigh question requires an explicit comparative judgement supported by the essay."
      ],
      [
        "Which thesis gives a clear position on requiring school uniforms?",
        [
          "School uniforms exist in many places.",
          "I generally support uniforms because they reduce pressure over clothing, provided costs stay reasonable.",
          "There are many arguments about this."
        ],
        1,
        "A clear qualified position gives direction to the discussion."
      ],
      [
        "Which example best supports affordable public transport?",
        [
          "A friend likes music.",
          "Everyone is happy when they travel.",
          "A lower bus fare may allow a low-income employee to commute more cheaply."
        ],
        2,
        "A plausible example directly illustrates affordability."
      ],
      [
        "A question asks why adults change careers and whether this is positive. What is missing in an essay discussing reasons only?",
        [
          "An evaluation of whether the change is positive.",
          "A formal title.",
          "A second introduction."
        ],
        0,
        "The second question needs a reasoned answer."
      ],
      [
        "‘To what extent do you agree?’ Which thesis responds directly?",
        [
          "The topic has been debated.",
          "I agree to a large extent, although exceptions are needed for rural schools.",
          "There are several opinions."
        ],
        1,
        "State the degree of agreement; exceptions can qualify the position."
      ],
      [
        "Which is a relevant consequence of public libraries offering free internet?",
        [
          "Users may access job applications without buying a home connection.",
          "Libraries were built in many centuries.",
          "The internet is an interesting invention."
        ],
        0,
        "The consequence directly supports the access argument."
      ],
      [
        "A prompt asks how to reduce traffic. Which solution is sufficiently specific?",
        [
          "People should try harder.",
          "Traffic is a huge problem.",
          "Increase bus frequency on busy commuter routes."
        ],
        2,
        "Specify an action connected to the problem."
      ],
      [
        "Which conclusion avoids a new argument?",
        [
          "To sum up, I favour frequent buses because they can improve access and reduce dependence on cars.",
          "Finally, schools should change their curriculum.",
          "We should also build airports, a point not discussed earlier."
        ],
        0,
        "A conclusion synthesises the position already supported."
      ]
    ],
    "drills": [
      [
        "Two-part task",
        "Many adults now learn new skills online. Why has this become common, and is this a positive development? Write a thesis and two topic sentences.",
        "Address both questions and make an explicit evaluation.",
        "Online learning has grown because it is flexible and widely accessible, and I regard this as broadly positive if courses are reliable. Flexible schedules allow adults to study alongside work. Affordable courses can also widen access to professional development.",
        240
      ],
      [
        "Discussion task",
        "Some believe cities should invest in public transport; others prefer new roads. Discuss both views and give your own opinion. Plan a thesis and two body-paragraph claims.",
        "Mention both perspectives and your position, without inventing statistics.",
        "New roads can improve access where public transport is limited, but I favour investment in reliable buses and rail in densely populated areas. Road expansion may benefit freight and poorly connected districts. Public transport, however, can move more people within limited urban space.",
        300
      ],
      [
        "Position and support",
        "Some argue that universities should require community service for graduation. To what extent do you agree? Draft a qualified thesis and one reason with an example.",
        "Give a clear degree of agreement, a relevant reason and a realistic example.",
        "I agree to a limited extent: community service can complement academic study, but requirements should accommodate students who already work or provide care. For example, students could contribute to local literacy projects within a flexible schedule, gaining experience while supporting the community.",
        300
      ]
    ]
  },
  {
    "id": "paragraph",
    "title": "Paragraph development",
    "criterion": "Task response · coherence and cohesion",
    "lesson": "Give each paragraph a central idea, then explain it and illustrate its significance. Structure should follow the argument, not a memorised formula.",
    "steps": [
      "Write a relevant claim.",
      "Explain the mechanism or reason.",
      "Add a concrete example or consequence."
    ],
    "items": [
      [
        "Which sentence develops ‘Flexible hours can help parents’?",
        [
          "Flexibility is flexible.",
          "Parents may arrange work around school drop-off times rather than missing paid hours.",
          "Parents have many opinions."
        ],
        1,
        "A concrete mechanism explains how the benefit arises."
      ],
      [
        "Which is the best topic sentence for a paragraph about cost?",
        [
          "For example, a ticket costs money.",
          "I will discuss everything.",
          "Lower fares can improve access to workplaces for low-income commuters."
        ],
        2,
        "The sentence makes a focused claim that the paragraph can develop."
      ],
      [
        "Which order is most logical?",
        [
          "Claim → explanation → relevant example.",
          "Example → unrelated claim → repeated example.",
          "Conclusion → greeting → new unrelated issue."
        ],
        0,
        "A claim with explanation and support creates a coherent line of reasoning."
      ],
      [
        "Which detail is irrelevant to a paragraph about reducing household food waste?",
        [
          "Planning meals around existing ingredients.",
          "The history of space exploration.",
          "Storing perishable foods correctly."
        ],
        1,
        "The second detail does not develop the main claim."
      ],
      [
        "How can you qualify a claim that online classes improve access?",
        [
          "Say all online courses work perfectly.",
          "Repeat that access is important.",
          "Note that learners still need reliable internet and suitable devices."
        ],
        2,
        "A relevant limitation makes the argument more realistic."
      ],
      [
        "Which closing sentence completes a paragraph about cycling lanes?",
        [
          "Thus, safer routes may encourage more short trips by bicycle.",
          "In conclusion, the entire world has changed.",
          "My favourite fruit is mango."
        ],
        0,
        "The sentence connects the support back to the paragraph's central point."
      ],
      [
        "Which evidence best develops a claim about digital textbooks being easier to update?",
        [
          "Publishers can correct errors and release revised chapters without replacing printed copies.",
          "Students like colours.",
          "Textbooks have pages."
        ],
        0,
        "The explanation shows the mechanism behind easier updates."
      ],
      [
        "Which sentence is a qualification rather than a new topic?",
        [
          "The school was built in 1992.",
          "However, online access depends on reliable connectivity.",
          "Many people play football."
        ],
        1,
        "The limitation directly relates to online access."
      ],
      [
        "Which sentence should follow a claim about affordable childcare increasing workforce participation?",
        [
          "There are many jobs.",
          "Childcare centres have different names.",
          "Reduced fees may enable parents to accept paid work without spending most of their earnings on care."
        ],
        2,
        "It explains how affordability affects employment decisions."
      ],
      [
        "Which paragraph has one controlling idea?",
        [
          "A claim about recycling followed by how accessible bins improve collection and an example.",
          "A claim about recycling followed by tourism and school exams.",
          "Three unrelated facts about transport."
        ],
        0,
        "Supporting sentences should develop the same main idea."
      ]
    ],
    "drills": [
      [
        "Develop a claim",
        "Expand this into a short body paragraph of 60–90 words: ‘Flexible working hours can help employees manage responsibilities.’",
        "Explain how; give a relevant example; qualify the claim.",
        "Flexible working hours can help employees manage responsibilities outside work. For example, a parent may start earlier and leave in time to collect a child from school, instead of taking unpaid leave. This arrangement can reduce stress while preserving productive hours. However, it may be unsuitable for roles that require continuous customer coverage, so employers should adapt schedules to operational needs.",
        300
      ],
      [
        "Repair a thin paragraph",
        "Revise: ‘Libraries are useful. They are good for people. They are important.’ Write a developed paragraph about equitable access.",
        "Replace repetition with mechanism, example and consequence.",
        "Public libraries make educational resources accessible to people who cannot afford personal subscriptions or books. A job seeker, for example, can use a library computer to prepare applications and access training materials. By offering such services at little or no cost, libraries can reduce barriers to learning and employment.",
        240
      ],
      [
        "Evidence workshop",
        "Develop a 60–90 word paragraph explaining why schools might teach basic financial literacy. Include a specific example and an appropriate limitation.",
        "Connect claim, explanation and example; do not invent statistics.",
        "Basic financial literacy can help students make informed decisions when they begin earning money. For example, learners who practise preparing a monthly budget may be better equipped to compare regular expenses with their income. Such instruction can also explain the cost of borrowing. However, classroom exercises should use realistic scenarios and acknowledge that financial choices depend partly on circumstances beyond an individual's control.",
        300
      ]
    ]
  },
  {
    "id": "cohesion",
    "title": "Coherence & cohesion",
    "criterion": "Coherence and cohesion",
    "lesson": "Organise ideas logically and link them through meaning, reference and selective connectors. More linking words do not automatically improve coherence.",
    "steps": [
      "Group related ideas.",
      "Choose a connector that matches the relationship.",
      "Check that references have clear antecedents."
    ],
    "items": [
      [
        "The bus service is inexpensive. ___, it runs infrequently.",
        [
          "Therefore",
          "However",
          "For example"
        ],
        1,
        "However signals a contrast between affordability and frequency."
      ],
      [
        "The roads were flooded. ___, services were delayed.",
        [
          "Similarly",
          "In contrast",
          "As a result"
        ],
        2,
        "As a result signals a consequence."
      ],
      [
        "Which revision avoids an unclear pronoun? ‘The teachers told the students they needed more time.’",
        [
          "The teachers told the students that the students needed more time.",
          "They told them they needed it.",
          "The teachers told the students they need it."
        ],
        0,
        "Explicit wording clarifies who needed the time (assuming the students are intended)."
      ],
      [
        "Which paragraph transition is most natural? First paragraph: costs. Second: accessibility.",
        [
          "Furthermore, additionally, moreover, another point…",
          "Beyond cost, accessibility is also important.",
          "In conclusion, to begin with, nevertheless…"
        ],
        1,
        "The transition links the two topics without mechanical stacking."
      ],
      [
        "Which sentence uses reference clearly?",
        [
          "This proves that it is good.",
          "They make them useful.",
          "Regular feedback helps learners identify errors. This support can improve revision."
        ],
        2,
        "This support has a clear referent in the preceding sentence."
      ],
      [
        "Which ordering works for a contrast paragraph?",
        [
          "Explain the first option, then contrast it with the second option.",
          "Alternate unrelated examples without a topic.",
          "List connectors without explaining either option."
        ],
        0,
        "A consistent order makes the relationship easy to follow."
      ],
      [
        "Choose the connector: The trial was small; ___, its findings should be interpreted cautiously.",
        [
          "Similarly",
          "therefore",
          "for example"
        ],
        1,
        "Therefore introduces a consequence of the small trial."
      ],
      [
        "Which avoids repetition without losing clarity? ‘The programme offers evening classes. The programme offers weekend classes.’",
        [
          "The programme offers evening and weekend classes.",
          "It offers them and these.",
          "The programme programme offers classes."
        ],
        0,
        "Combine parallel information in a concise sentence."
      ],
      [
        "Choose a logical example marker.",
        [
          "Nevertheless",
          "Consequently",
          "For instance"
        ],
        2,
        "For instance introduces a specific illustration."
      ],
      [
        "Which transition links a paragraph about benefits to one about limits?",
        [
          "Despite these benefits, the scheme has practical limitations.",
          "In addition, in addition, in addition.",
          "In conclusion, here is an unrelated subject."
        ],
        0,
        "The transition signals the relationship and connects to the preceding paragraph."
      ]
    ],
    "drills": [
      [
        "Link ideas without over-linking",
        "Revise: ‘Firstly, buses are cheap. Moreover, buses are slow. Furthermore, buses stop at many places.’ Use accurate relationships and avoid repetition.",
        "Contrast price and speed; explain the frequent stops; use reference.",
        "Although buses are relatively inexpensive, they can be slow because they make frequent stops.",
        180
      ],
      [
        "Repair unclear reference",
        "Revise: ‘Students use tablets and printed books. They are easier to carry, but they can be distracting.’ Assume the writer means tablets.",
        "Name the referent and clarify the contrast.",
        "Students use both tablets and printed books. Tablets are easier to carry, but their notifications can distract learners.",
        180
      ],
      [
        "Reorder and revise",
        "Put these ideas in a clear order and link them naturally: (a) Some employees cannot work remotely. (b) Remote work can reduce commuting. (c) Therefore, flexible policies need to reflect job requirements.",
        "Show a benefit, an exception and a balanced implication.",
        "Remote work can reduce commuting. However, some employees cannot perform their duties remotely. Flexible policies should therefore reflect the requirements of different jobs.",
        180
      ]
    ]
  },
  {
    "id": "vocabulary",
    "title": "Academic vocabulary",
    "criterion": "Lexical resource",
    "lesson": "Prefer precise words and natural collocations to impressive but inaccurate vocabulary. Choose the right word form, register and degree.",
    "steps": [
      "Identify the exact meaning.",
      "Check the word's grammatical role.",
      "Use a natural collocation."
    ],
    "items": [
      [
        "Choose the natural collocation: ___ a decision.",
        [
          "Do",
          "Make",
          "Perform"
        ],
        1,
        "Make a decision is the conventional collocation."
      ],
      [
        "Which phrase is suitably precise for an academic report?",
        [
          "A humongous crazy jump.",
          "A super cool increase.",
          "A substantial increase."
        ],
        2,
        "Substantial increase communicates magnitude with neutral register."
      ],
      [
        "Complete: The policy may ___ access to education.",
        [
          "Improve",
          "Improvement",
          "Improving"
        ],
        0,
        "A modal verb is followed by the base form improve."
      ],
      [
        "Which is the best cautious claim when evidence is limited?",
        [
          "This always proves the theory.",
          "This may indicate a relationship.",
          "This certainly causes the result."
        ],
        1,
        "May indicate avoids an unjustified claim of certainty or causation."
      ],
      [
        "Which collocation is most natural?",
        [
          "Create pollution down.",
          "Reduce a pollution.",
          "Reduce air pollution."
        ],
        2,
        "Reduce air pollution uses the correct uncountable noun and verb."
      ],
      [
        "Which is most precise? ‘The number of applicants fell from 200 to 195.’",
        [
          "A slight decline.",
          "A dramatic collapse.",
          "An enormous surge."
        ],
        0,
        "The change is a small decrease, not a collapse or increase."
      ],
      [
        "Which word is most suitable for an increase from 10 to 11?",
        [
          "Soared",
          "Rose slightly",
          "Collapsed"
        ],
        1,
        "A small increase calls for a proportionate description."
      ],
      [
        "Complete: The study provides useful ___ into learning habits.",
        [
          "Insights",
          "Insightful",
          "Insightly"
        ],
        0,
        "Insights is the plural noun after useful."
      ],
      [
        "Which phrase uses a natural verb–noun collocation?",
        [
          "Do a research",
          "Make an evidence",
          "Conduct research"
        ],
        2,
        "Conduct research is conventional; research is normally uncountable."
      ],
      [
        "Which sentence uses a suitably formal, precise verb?",
        [
          "The survey examined commuting patterns.",
          "The survey got at transport stuff.",
          "The survey kind of looked around."
        ],
        0,
        "Examined specifies the study's action without colloquial wording."
      ]
    ],
    "drills": [
      [
        "Upgrade register",
        "Revise: ‘Lots of people get really bad traffic because buses are not so good.’ Preserve the meaning.",
        "Replace vague or informal terms with precise ones, without adding unsupported data.",
        "Many commuters experience severe traffic congestion where bus services are inadequate.",
        180
      ],
      [
        "Calibrate claims",
        "Revise: ‘Online courses obviously make every student a genius.’ Write a cautious, plausible claim.",
        "Avoid absolutes and unsupported causal certainty.",
        "Online courses may help some learners develop new skills, particularly when they receive suitable guidance and feedback.",
        180
      ],
      [
        "Vocabulary precision",
        "Rewrite: ‘A lot of firms do stuff to cut down on the amount of waste, and this is really good.’ Keep the claim cautious and precise.",
        "Use appropriate collocations and specify the benefit without adding unsupported facts.",
        "Many firms take measures to reduce waste, which may help conserve materials and lower disposal costs.",
        180
      ]
    ]
  },
  {
    "id": "grammar",
    "title": "Grammatical range & accuracy",
    "criterion": "Grammatical range and accuracy",
    "lesson": "Choose structures that express logical relationships accurately. Check subject–verb agreement, tense, clauses, articles and comparisons.",
    "steps": [
      "Find the main subject and verb.",
      "Check time and grammatical relationships.",
      "Use complex structures only where they clarify meaning."
    ],
    "items": [
      [
        "Choose the correct sentence.",
        [
          "The proportion of households have risen.",
          "The proportion of households has risen.",
          "The proportion of households are risen."
        ],
        1,
        "The singular head noun proportion takes has."
      ],
      [
        "In 2015, the number of visitors ___ 20,000.",
        [
          "Has reached",
          "Reach",
          "Reached"
        ],
        2,
        "The finished past-time reference calls for simple past."
      ],
      [
        "Choose the correct comparison.",
        [
          "The rate in City A was higher than that in City B.",
          "The rate in City A was more higher than City B.",
          "The rate in City A was highest than City B."
        ],
        0,
        "Compare like quantities; higher than that in City B is accurate."
      ],
      [
        "Which sentence uses a concessive clause correctly?",
        [
          "Although costs rose, but demand remained stable.",
          "Although costs rose, demand remained stable.",
          "Although costs rose. Demand remained stable."
        ],
        1,
        "Although introduces a dependent clause; no additional but is needed."
      ],
      [
        "Choose the correct hypothetical conditional.",
        [
          "If fares reduced, more people will travelled.",
          "If fares will fall, people would travel.",
          "If fares fell, more people might travel."
        ],
        2,
        "Past form plus might expresses an imagined present or future scenario."
      ],
      [
        "Choose the correct article use.",
        [
          "A reliable bus network can improve access to jobs.",
          "Reliable a bus network can improve access.",
          "A reliable bus network can improve an access to jobs."
        ],
        0,
        "A introduces a singular countable network; access is uncountable in this context."
      ],
      [
        "Which sentence has correct subject–verb agreement with a plural subject?",
        [
          "The results suggests an improvement.",
          "The results suggest an improvement.",
          "The results is suggesting an improvement."
        ],
        1,
        "The plural subject results takes suggest."
      ],
      [
        "Which sentence clearly separates two independent clauses?",
        [
          "Demand fell; prices remained stable.",
          "Demand fell prices remained stable.",
          "Demand fell, prices remained stable."
        ],
        0,
        "A semicolon can connect closely related independent clauses."
      ],
      [
        "Complete: By 2020, the company ___ two new centres. (Both opened before 2020.)",
        [
          "opens",
          "has opened",
          "had opened"
        ],
        2,
        "Past perfect places the openings before a past reference point."
      ],
      [
        "Which has correct parallel structure?",
        [
          "The policy aims to reduce costs and improve access.",
          "The policy aims reducing costs and improve access.",
          "The policy aims to reduce costs and improving access."
        ],
        0,
        "The coordinated verbs reduce and improve share to."
      ]
    ],
    "drills": [
      [
        "Sentence combining",
        "Combine: ‘The number of cyclists increased. New cycle lanes were introduced. The increase was relatively small.’ Do not imply proven causation.",
        "Use a contrast and an accurate relationship in time.",
        "Although the number of cyclists increased after new cycle lanes were introduced, the rise was relatively small.",
        180
      ],
      [
        "Correct agreement and comparison",
        "Revise: ‘The percentage of students who walk to school have increased, and it is more higher than the percentage who cycle.’",
        "Check singular subject, comparative form and like-for-like comparison.",
        "The percentage of students who walk to school has increased and is higher than the percentage who cycle.",
        180
      ],
      [
        "Accuracy and variety",
        "Combine and correct: ‘The prices of tickets has fallen. More people choose buses. The service remains limited in rural areas.’ Do not assert causation.",
        "Check agreement; use a contrast; distinguish two observations from causal proof.",
        "Ticket prices have fallen, and more people are choosing buses. However, the service remains limited in rural areas.",
        180
      ]
    ]
  },
  {
    "id": "paraphrase",
    "title": "Paraphrasing accurately",
    "criterion": "Lexical resource · task response",
    "lesson": "Change wording or structure while preserving meaning, scope, degree and units. Do not force synonyms for key technical terms.",
    "steps": [
      "Understand the original proposition.",
      "Change structure or wording naturally.",
      "Compare the original and revision for meaning."
    ],
    "items": [
      [
        "Paraphrase: ‘Some cities have introduced car-free zones.’",
        [
          "All cities have banned cars entirely.",
          "Certain cities have designated areas where cars are not permitted.",
          "Cities plan to ban cars in the future."
        ],
        1,
        "The paraphrase preserves some cities, established zones and the restriction."
      ],
      [
        "Paraphrase ‘The share of renewable energy doubled.’",
        [
          "The share fell by half.",
          "Energy production doubled in all sectors.",
          "The proportion from renewable sources became twice as large."
        ],
        2,
        "The change concerns the renewable share, not total energy production."
      ],
      [
        "Which preserves ‘Many workers occasionally work from home’?",
        [
          "A large number of employees work remotely from time to time.",
          "All workers permanently work remotely.",
          "Few workers ever work at home."
        ],
        0,
        "The quantity and frequency are retained."
      ],
      [
        "Which paraphrase preserves ‘may reduce costs’?",
        [
          "Will eliminate costs.",
          "Could lower expenses.",
          "Has increased expenses."
        ],
        1,
        "Could preserves uncertainty, and lower expenses preserves the meaning."
      ],
      [
        "Which preserves ‘More than half of respondents preferred buses’?",
        [
          "Exactly half preferred buses.",
          "Most respondents rejected buses.",
          "A majority of respondents favoured buses."
        ],
        2,
        "A majority means more than half."
      ],
      [
        "Why retain a technical term such as ‘renewable energy’?",
        [
          "An inaccurate synonym could change the meaning.",
          "Every word must be changed.",
          "Technical terms are prohibited."
        ],
        0,
        "Meaning and accuracy matter more than replacing every word."
      ],
      [
        "Paraphrase: ‘The scheme was introduced in 2018.’",
        [
          "The scheme ended in 2018.",
          "The scheme began in 2018.",
          "The scheme will begin in 2018."
        ],
        1,
        "Began preserves the temporal meaning."
      ],
      [
        "Which preserves ‘fewer than 20 participants’?",
        [
          "Under 20 participants.",
          "At least 20 participants.",
          "Exactly 20 participants."
        ],
        0,
        "Under and fewer than indicate the same upper limit."
      ],
      [
        "Which preserves ‘not all employees benefit’?",
        [
          "No employees benefit.",
          "Every employee benefits.",
          "Some employees may not benefit."
        ],
        2,
        "Not all allows exceptions; it does not mean none."
      ],
      [
        "Which preserves ‘the rate remained stable throughout’?",
        [
          "The rate changed little over the entire period.",
          "The rate rose steadily.",
          "The rate was stable only at the end."
        ],
        0,
        "The paraphrase retains both stability and full-period scope."
      ]
    ],
    "drills": [
      [
        "Task 1 introduction",
        "Paraphrase: ‘The table shows the average weekly spending on food and transport in three towns in 2020.’",
        "Retain average, weekly, categories, location count and year.",
        "The table compares average weekly expenditure on food and transport across three towns in 2020.",
        180
      ],
      [
        "Task 2 introduction",
        "Paraphrase: ‘Some people believe that employers should provide training for all workers, while others think employees should pay for their own development.’",
        "Keep both views and the distinction between provision and payment.",
        "There is disagreement over whether employers should offer training to every employee or whether workers should fund their own professional development.",
        240
      ],
      [
        "Preserve scope",
        "Paraphrase: ‘In 2022, slightly more than one-third of surveyed students reported using public transport at least once a week.’",
        "Keep date, survey population, proportion and minimum frequency.",
        "In 2022, just over a third of the students surveyed said they used public transport at least weekly.",
        180
      ]
    ]
  },
  {
    "id": "revision",
    "title": "Error detection & guided revision",
    "criterion": "All four writing criteria",
    "lesson": "Revise in passes: task coverage, paragraph logic, vocabulary precision, then grammar and mechanics. Do not let spelling checks replace substantive revision.",
    "steps": [
      "Check meaning and task coverage first.",
      "Improve organisation and support.",
      "Proofread grammar, punctuation and spelling."
    ],
    "items": [
      [
        "Which edit fixes the comma splice? ‘The course was useful, it was expensive.’",
        [
          "The course was useful, it was expensive.",
          "The course was useful, but it was expensive.",
          "The course was useful it was expensive."
        ],
        1,
        "A coordinating conjunction with a comma joins the two independent clauses."
      ],
      [
        "Choose the correct spelling.",
        [
          "Enviroment",
          "Envirnoment",
          "Environment"
        ],
        2,
        "Environment includes the n after o."
      ],
      [
        "Which fixes the fragment? ‘Because the cost was high.’",
        [
          "Demand fell because the cost was high.",
          "Because the cost was high.",
          "Because the cost was high, because."
        ],
        0,
        "Attach the dependent clause to an independent clause."
      ],
      [
        "Which edit makes the reference precise? ‘This is a problem.’ (Context: rising rent)",
        [
          "It is something.",
          "Rising rent is a problem for low-income households.",
          "This is a very big thing."
        ],
        1,
        "Name the problem and the group affected."
      ],
      [
        "An essay does not answer the second question. What should be revised first?",
        [
          "The font.",
          "A single spelling mistake.",
          "Add a developed response to the missing question."
        ],
        2,
        "Task coverage is a more fundamental issue than surface presentation."
      ],
      [
        "Which is a useful final proofreading technique?",
        [
          "Read each sentence and check verb forms, punctuation and word endings.",
          "Replace every simple word with a longer one.",
          "Add memorised connectors to every sentence."
        ],
        0,
        "A targeted proofreading pass helps catch recurring errors without distorting meaning."
      ],
      [
        "Which edit corrects word form? ‘The new system is efficiency.’",
        [
          "The new system is efficiently.",
          "The new system is efficient.",
          "The new system efficiency."
        ],
        1,
        "The adjective efficient functions as the complement of is."
      ],
      [
        "Which edit fixes an inaccurate comparison? ‘The cost in A was higher than B.’",
        [
          "The cost in A was higher than that in B.",
          "The cost in A was highest than B.",
          "The cost in A was more higher than B."
        ],
        0,
        "Compare costs with costs, rather than a cost with a place."
      ],
      [
        "Which revision addresses vague support? ‘Training is useful because it is good.’",
        [
          "Training is useful, useful and good.",
          "Training is very important, of course.",
          "Training can help workers learn new procedures and carry them out more accurately."
        ],
        2,
        "The revision explains a plausible mechanism."
      ],
      [
        "After checking task coverage, what is a sensible next revision pass?",
        [
          "Check that each paragraph develops a relevant idea in logical order.",
          "Change every word to a synonym.",
          "Add an unrelated example to reach the word target."
        ],
        0,
        "Organisation and development come before surface proofreading."
      ]
    ],
    "drills": [
      [
        "Edit a flawed report",
        "Figures: bus trips were 25 million in 2010 and 30 million in 2020. Revise: ‘The number of bus trips have increased dramaticly, it went from 25 to 30 percent.’",
        "Correct the unit, subject–verb agreement, spelling, punctuation and magnitude.",
        "The number of bus trips increased from 25 million in 2010 to 30 million in 2020, a rise of 5 million.",
        240
      ],
      [
        "Revise an argument",
        "Prompt: Should schools teach practical skills? Revise: ‘Practical skills is useful. Students need it. For example, they can be good. However, schools should teach them.’",
        "Correct grammar, clarify your position, develop a concrete reason and use a meaningful connector.",
        "Schools should teach practical skills because they help students manage everyday responsibilities. For instance, basic budgeting can prepare young people to make informed spending decisions when they begin working. Such lessons can complement academic subjects rather than replace them.",
        300
      ],
      [
        "Revision pass",
        "Revise: ‘There is many reasons why commuters uses cars. The bus is cheap, it does not come often. This prove cars are always best.’",
        "Repair agreement and punctuation; qualify the conclusion and explain the relationship.",
        "There are several reasons why commuters use cars. Although buses may be inexpensive, infrequent services can make them inconvenient. Cars may therefore be a more practical option for some commuters, particularly where public transport is limited.",
        240
      ]
    ]
  }
];
