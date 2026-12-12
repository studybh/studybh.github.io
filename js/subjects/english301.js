/* Subject: انج 301 – English: General Skills (Grade 12, shared by all tracks)
   Units and skills follow the Ministry content plan for Semester 1, 2026/2027 (book: Reflect 12).
   The book's reading texts are not reproduced: lessons teach the plan's grammar and writing skills with our own examples. */
{
const E=s=>`<i>${s}</i>`;   /* example sentence */
const UNITS=[
 {name:'Unit 1: Playing With Design',lessons:[['1-1','Grammar: Past Perfect'],['1-2','Grammar: Noun Modifiers'],['1-3','Writing: A Description of a Process']]},
 {name:'Unit 2: The Circular Economy',lessons:[['2-1','Grammar: Future Tenses'],['2-2','Grammar: Future Continuous and Future Perfect'],['2-3','Writing: An Opinion Essay']]},
 {name:'Unit 3: Sharing a Laugh',lessons:[['3-1','Grammar: Comparative Forms'],['3-2','Writing: A Research Report']]},
 {name:'Unit 4: Our Changing Cities',lessons:[['4-1','Grammar: Reporting Verbs'],['4-2','Grammar: Cause and Effect Connectors'],['4-3','Writing: A Cause-and-Effect Essay']]}
];
const LESSONS={};

/* ===================== Unit 1 ===================== */
LESSONS['1-1']={
 goals:['Form the past perfect.','Use it to show which past action happened first.'],
 cards:[
  {title:'Form 🧱',html:`${box('<b>had + past participle</b> (V3)')}<table><tr><th>Positive</th><th>Negative</th><th>Question</th></tr><tr><td>She <b>had finished</b>.</td><td>She <b>hadn't finished</b>.</td><td><b>Had</b> she <b>finished</b>?</td></tr></table>${tip('The form is the same for all subjects: I / you / he / they <b>had</b> + V3.')}`},
  {title:'Use: the earlier past ⏪',html:`<p>We use the past perfect for an action that happened <b>before another action in the past</b>.</p>${box(E('When I arrived, the film <b>had</b> already <b>started</b>.')+'<br>1️⃣ the film started → 2️⃣ I arrived')}${box(E('The designers <b>had tested</b> the toy many times before they sold it.'))}`},
  {title:'Signal words 🔑',html:`${row('⏱️','<b>already, just, never, by the time, before, after, when, until</b>')}${box(E('<b>By the time</b> we got to the station, the train <b>had left</b>.'))}${warn('With <b>before</b> and <b>after</b> the order is already clear, so the simple past is also correct: '+E('He left after he (had) finished.'))}${reveal('Complete: When we got home, someone ______ (break) the window.','had broken')}`}
 ],
 questions:[
  {q:'When I reached the classroom, the lesson ______.',options:['has started','had started','starts','was start'],answer:1,why:'The lesson started before I reached the class → past perfect.'},
  {q:'Choose the correct form: "She ______ never ______ a robot before last year."',options:['has / seen','had / seen','did / see','was / seeing'],answer:1,why:'Had + V3 for experience before a past time.'},
  {q:'By the time the engineers arrived, the machine ______.',options:['had stopped','stops','has stopped','stopping'],answer:0,why:'"By the time" + past → past perfect for the earlier action.'},
  {q:'Which sentence is correct?',options:['They had went home.','They had gone home.','They have went home.','They gone home.'],answer:1,why:'Past participle of go = gone.'},
  {q:'"After he ______ his homework, he played football."',options:['had finished','has finished','finishing','finish'],answer:0,why:'The homework came first.'}
 ]
};

LESSONS['1-2']={
 goals:['Use nouns to describe other nouns.','Put noun modifiers in the correct order.'],
 cards:[
  {title:'What is a noun modifier? 🏷️',html:`<p>A noun can describe another noun, like an adjective. The <b>last noun is the main one</b>.</p>${box(E('a <b>game</b> designer')+' = a designer of games<br>'+E('a <b>city</b> park')+' = a park in a city<br>'+E('a <b>water</b> bottle')+' = a bottle for water')}${tip('Ask: what kind of designer? → a <b>game</b> designer.')}`},
  {title:'Rules ✔️',html:`${row('1️⃣','The modifier is usually <b>singular</b>: '+E('a shoe shop')+' (not shoes shop), '+E('a ten-year-old boy')+'.')}${row('2️⃣','Adjectives come <b>before</b> the noun modifier: '+E('a <b>new</b> <u>phone</u> case')+'.')}${row('3️⃣','You can have more than one: '+E('a <b>school science</b> project')+'.')}${warn('Changing the order changes the meaning: '+E('a <b>race horse</b>')+' (a horse for racing) ≠ '+E('a <b>horse race</b>')+' (a race of horses).')}`},
  {title:'Practice 🧠',html:`${reveal('Make a noun modifier: a centre for shopping','a shopping centre')}${reveal('Make a noun modifier: a report about research','a research report')}${reveal('Correct the mistake: a books store','a book store')}`}
 ],
 questions:[
  {q:'"A designer who makes toys" =',options:['a designer toy','a toy designer','a toys designer','a designer of toy'],answer:1,why:'The main noun (designer) comes last.'},
  {q:'Choose the correct phrase:',options:['a shoes shop','a shoe shop','a shop shoes','a shop of shoes shop'],answer:1,why:'Noun modifiers are usually singular.'},
  {q:'Which is correct?',options:['a plastic new bottle','a new plastic bottle','a bottle new plastic','a plastic bottle new'],answer:1,why:'Adjective (new) before the noun modifier (plastic).'},
  {q:'"a horse race" means:',options:['a horse used for racing','a race between horses','a fast horse','a horse farm'],answer:1,why:'The main noun is "race".'},
  {q:'"a ______ project" (a project for the school)',options:['schools','school','school\'s','schooling'],answer:1,why:'Singular noun as modifier.'}
 ]
};

LESSONS['1-3']={
 goals:['Organise a description of a process.','Use sequence words and the passive.'],
 cards:[
  {title:'Structure 🧩',html:`<table><tr><th>Part</th><th>What to write</th></tr><tr><td>Introduction</td><td>Say what the process is and why it is important or interesting.</td></tr><tr><td>Body</td><td>The <b>steps in order</b>, one step per sentence or paragraph.</td></tr><tr><td>Conclusion</td><td>The final result, and a short comment.</td></tr></table>`},
  {title:'Useful language 🔤',html:`${row('🔢','<b>Sequence words:</b> First, To begin with, Next, Then, After that, Once…, Finally')}${row('⚙️','<b>Passive voice</b> (the process matters, not the person): '+E('The plastic <b>is collected</b> and then <b>melted</b>.'))}${row('⏱️','<b>Time clauses:</b> '+E('<b>When</b> the shape is ready, it <b>is painted</b>.'))}${tip('Use the <b>present simple</b> for a general process.')}`},
  {title:'Model paragraph ✍️',html:`${box('<b>How a board game is designed</b><br>First, the designer <b>thinks of</b> an idea and the rules. Next, a simple paper version <b>is made</b>. After that, the game <b>is tested</b> by players, and the rules <b>are changed</b> if they are unclear. Once the game is fun and fair, the final pieces <b>are produced</b>. Finally, the game <b>is sold</b> in shops.')}${reveal('Change to passive: "Workers pack the boxes."','The boxes are packed (by workers).')}`}
 ],
 questions:[
  {q:'Which word shows the LAST step?',options:['First','Next','Finally','Then'],answer:2,why:'"Finally" introduces the last step.'},
  {q:'In a process description we often use the passive because:',options:['the person doing the action is more important','the process itself is more important than who does it','it is shorter','it is informal'],answer:1,why:'Focus on the action, not the doer.'},
  {q:'Passive of "They recycle the bottles":',options:['The bottles recycle.','The bottles are recycled.','The bottles were recycling.','The bottles is recycled.'],answer:1,why:'am/is/are + V3.'},
  {q:'A general process is usually described in the:',options:['present simple','past perfect','future perfect','past continuous'],answer:0,why:'General facts and processes → present simple.'},
  {q:'"______ the paint is dry, the toy is packed."',options:['Once','Because of','Although','Unless'],answer:0,why:'"Once" = as soon as (time).'}
 ]
};

/* ===================== Unit 2 ===================== */
LESSONS['2-1']={
 goals:['Choose between will, be going to, and the present continuous for the future.'],
 cards:[
  {title:'Three ways to talk about the future 🔮',html:`<table><tr><th>Form</th><th>Use</th><th>Example</th></tr><tr><td><b>will</b> + V</td><td>predictions (opinion), quick decisions, promises</td><td>${E('I think prices <b>will</b> rise.')}</td></tr><tr><td><b>be going to</b> + V</td><td>plans/intentions; predictions with evidence now</td><td>${E('Look at those clouds! It<b>\'s going to</b> rain.')}</td></tr><tr><td><b>present continuous</b></td><td>fixed arrangements (time & place)</td><td>${E('We<b>\'re meeting</b> the manager at 9.')}</td></tr></table>`},
  {title:'Also: present simple 🕘',html:`${box('For <b>timetables and schedules</b>: '+E('The bus <b>leaves</b> at 7:30.'))}${tip('Signal for <b>will</b>: I think, probably, I\'m sure, maybe.<br>Signal for <b>going to</b>: a plan you already decided, or something you can see now.')}`},
  {title:'Practice 🧠',html:`${reveal('"The phone is ringing." "I ______ (answer) it!"','I\'ll answer it (quick decision).')}${reveal('"We ______ (recycle) more next year – we decided at the meeting."','We\'re going to recycle (plan).')}`}
 ],
 questions:[
  {q:'"Watch out! You ______ fall!" (you can see the danger)',options:['will','are going to','fall','are falling'],answer:1,why:'Prediction based on present evidence.'},
  {q:'"I\'m thirsty." "I ______ get you some water."',options:['am going to','will','am getting','get'],answer:1,why:'Decision made at the moment of speaking.'},
  {q:'"The train ______ at 6:15 tomorrow." (timetable)',options:['leaves','will leaving','is leave','going to leave'],answer:0,why:'Timetables → present simple.'},
  {q:'"I ______ my dentist on Monday at 10." (arranged)',options:['will see','am seeing','see','saw'],answer:1,why:'Fixed arrangement → present continuous.'},
  {q:'"I think robots ______ many jobs in the future."',options:['will do','are doing','do','did'],answer:0,why:'Opinion-based prediction → will.'}
 ]
};

LESSONS['2-2']={
 goals:['Form and use the future continuous.','Form and use the future perfect.'],
 cards:[
  {title:'Future continuous ⏳',html:`${box('<b>will be + V-ing</b>')}<p>An action <b>in progress at a specific time in the future</b>.</p>${box(E('This time tomorrow, I <b>will be sitting</b> my exam.'))}${box(E('At 8 p.m. we <b>will be having</b> dinner.'))}`},
  {title:'Future perfect ✅',html:`${box('<b>will have + V3</b>')}<p>An action that will be <b>finished before</b> a time in the future.</p>${box(E('<b>By 2030</b>, the city <b>will have built</b> a new recycling plant.'))}${box(E('<b>By the time</b> you arrive, I <b>will have finished</b>.'))}${tip('Signal words: <b>by</b> (+ time), <b>by the time</b>, <b>before</b>, <b>in</b> (+ period).')}`},
  {title:'Compare ⚖️',html:`<table><tr><th>At 9 tomorrow…</th><th>By 9 tomorrow…</th></tr><tr><td>I <b>will be studying</b> (in the middle)</td><td>I <b>will have studied</b> (already finished)</td></tr></table>${reveal('By next June, she ______ (graduate).','will have graduated')}`}
 ],
 questions:[
  {q:'"At 10 o\'clock tomorrow I ______ in the plane."',options:['will fly','will be flying','will have flown','fly'],answer:1,why:'In progress at a future time.'},
  {q:'"By the end of the year, they ______ 1,000 bottles."',options:['will be recycling','will have recycled','recycle','are recycling'],answer:1,why:'"By" + future time → finished → future perfect.'},
  {q:'Form of the future perfect:',options:['will + V','will be + V-ing','will have + V3','had + V3'],answer:2,why:'will have + past participle.'},
  {q:'"Don\'t call at 7. We ______ dinner."',options:['will have','will be having','had','have had'],answer:1,why:'Action in progress at 7.'},
  {q:'"By 2040, scientists ______ a cure."',options:['will have found','will be find','found','have finding'],answer:0,why:'Completed before 2040.'}
 ]
};

LESSONS['2-3']={
 goals:['Plan and write a four-paragraph opinion essay.','Use language for giving and supporting opinions.'],
 cards:[
  {title:'Structure 🧩',html:`<table><tr><th>Paragraph</th><th>Content</th></tr><tr><td>1. Introduction</td><td>Introduce the topic + your opinion (<b>thesis statement</b>).</td></tr><tr><td>2. Body 1</td><td>Reason 1 + example/evidence.</td></tr><tr><td>3. Body 2</td><td>Reason 2 + example/evidence (you can mention an opposing view and answer it).</td></tr><tr><td>4. Conclusion</td><td>Restate your opinion in new words + a final thought.</td></tr></table>`},
  {title:'Useful language 🔤',html:`${row('💬','<b>Opinion:</b> In my opinion, I strongly believe that, From my point of view, I am convinced that')}${row('➕','<b>Adding:</b> Firstly, In addition, Moreover, Furthermore')}${row('📌','<b>Examples:</b> For example, For instance, such as')}${row('🔄','<b>Opposing view:</b> Some people argue that… However,…')}${row('🏁','<b>Concluding:</b> In conclusion, To sum up, All in all')}`},
  {title:'Model introduction ✍️',html:`${box('<b>Should schools ban single-use plastic?</b><br>Every day, students throw away hundreds of plastic cups and bags. <b>In my opinion, schools should ban single-use plastic</b> because it harms the environment and teaches students bad habits.')}${tip('Use a formal style: no short forms (do not → don\'t ✗), no slang.')}`}
 ],
 questions:[
  {q:'The sentence that states the writer\'s opinion in the introduction is the:',options:['topic sentence of body 2','thesis statement','conclusion','example'],answer:1,why:'Thesis statement = main opinion.'},
  {q:'Which phrase introduces an opposing view?',options:['For instance','Some people argue that','To sum up','Firstly'],answer:1,why:'Shows the other side before you answer it.'},
  {q:'Which is suitable for a formal essay?',options:['I don\'t think so lol','I do not agree with this idea.','Nah, it\'s bad.','Totally gonna happen.'],answer:1,why:'Formal: no short forms or slang.'},
  {q:'"______, recycling saves energy." (adding a point)',options:['Moreover','However','Although','Unless'],answer:0,why:'Moreover adds information.'},
  {q:'In the conclusion you should:',options:['add a completely new reason','restate your opinion in different words','copy the introduction','write a list of examples'],answer:1,why:'Summarise and restate.'}
 ]
};

/* ===================== Unit 3 ===================== */
LESSONS['3-1']={
 goals:['Form comparatives and superlatives.','Use other comparative structures (as…as, the…the).'],
 cards:[
  {title:'Comparatives & superlatives 📊',html:`<table><tr><th>Adjective</th><th>Comparative</th><th>Superlative</th></tr><tr><td>short: funny</td><td>funnier (than)</td><td>the funniest</td></tr><tr><td>short: big</td><td>bigger</td><td>the biggest</td></tr><tr><td>long: interesting</td><td>more interesting</td><td>the most interesting</td></tr><tr><td>good / bad / far</td><td>better / worse / further</td><td>the best / the worst / the furthest</td></tr></table>`},
  {title:'Other structures 🔁',html:`${row('⚖️','<b>as + adj + as</b> (equal): '+E('He is <b>as funny as</b> his brother.'))}${row('➖','<b>not as + adj + as</b> (less): '+E('This joke is <b>not as good as</b> that one.'))}${row('📈','<b>the + comparative, the + comparative</b>: '+E('<b>The more</b> you laugh, <b>the better</b> you feel.'))}${row('🔺','<b>much / far / a bit</b> + comparative: '+E('much <b>happier</b>'))}${row('🔻','<b>less + adj + than</b> (the opposite of more … than): '+E('The test was <b>less difficult than</b> I expected.'))}`},
  {title:'Common mistakes ⚠️',html:`${warn('✗ more funnier → ✓ funnier<br>✗ the most best → ✓ the best<br>✗ taller that → ✓ taller <b>than</b>')}${reveal('Complete: The ______ (early) you start, the ______ (easy) it is.','The earlier you start, the easier it is.')}`}
 ],
 questions:[
  {q:'Laughing with friends is ______ than laughing alone.',options:['more common','commoner most','most common','the more common'],answer:0,why:'Comparative + than.'},
  {q:'This is ______ film I have ever seen.',options:['funnier','the funniest','more funny','funniest than'],answer:1,why:'Superlative with "the" + "ever".'},
  {q:'"Ali is ______ tall ______ Omar." (same height)',options:['as / as','more / than','so / that','the / the'],answer:0,why:'as + adj + as = equal.'},
  {q:'"______ you practise, ______ you become."',options:['More / better','The more / the better','Most / best','The most / the best'],answer:1,why:'the + comparative, the + comparative.'},
  {q:'Comparative of "bad":',options:['badder','more bad','worse','worst'],answer:2,why:'Irregular: bad – worse – the worst.'}
 ]
};

LESSONS['3-2']={
 goals:['Organise a research report.','Report data and sources accurately.'],
 cards:[
  {title:'Structure 🧩',html:`<table><tr><th>Section</th><th>Content</th></tr><tr><td>Introduction</td><td>The topic and the <b>research question</b>.</td></tr><tr><td>Method</td><td>How the information was collected (survey, interviews, articles).</td></tr><tr><td>Findings / Results</td><td>The facts and numbers you found.</td></tr><tr><td>Conclusion</td><td>What the results show + a recommendation.</td></tr></table>`},
  {title:'Reporting data 📈',html:`${row('🔢','<b>Numbers:</b> 60% of students…, Half of the people…, The majority / A minority of…')}${row('📚','<b>Sources:</b> According to…, A study by… found that…, Research shows that…')}${row('🎯','<b>Objective language:</b> facts, not feelings. Use the third person and avoid "I think".')}${tip('Noun modifiers are common in reports: '+E('a <b>research</b> report, <b>survey</b> results, <b>laughter</b> therapy')+'.')}`},
  {title:'Model findings ✍️',html:`${box('<b>Findings:</b> According to our survey of 50 students, <b>70%</b> said they laugh more with friends than alone. <b>The majority</b> also reported feeling less stressed after watching a comedy. A study by a university in the UK found similar results.')}${reveal('Make it objective: "I think most people love jokes."','Most of the people surveyed said they enjoy jokes.')}`},
  {title:'Summarising a table (exam task) 📊',html:`<p>A past exam gave a table of airport statistics for two years and asked students to <b>summarise the main features and make comparisons</b> (150–200 words).</p>${row('📈','<b>Describe change:</b> '+E('Total passengers <b>rose from</b> 58 million <b>to</b> 70 million, <b>an increase of</b> 12 million.'))}${row('⚖️','<b>Compare:</b> '+E('International passengers increased <b>far more than</b> domestic passengers (+10 million <b>compared with</b> +2 million).'))}${row('🔝','<b>Main feature first:</b> '+E('<b>Overall,</b> every figure grew between 2022 and 2023.'))}${row('🧱','<b>Structure:</b> intro (what the table shows) → main trends → details/comparisons → short conclusion.')}${tip('Useful verbs: rose, increased, grew, fell, dropped, remained stable. Useful nouns: a rise/increase/fall/drop of…')}`}
 ],
 questions:[
  {q:'The section that explains HOW information was collected is the:',options:['Introduction','Method','Conclusion','Title'],answer:1,why:'Method = how you did the research.'},
  {q:'Which phrase introduces a source?',options:['According to','In my opinion','Finally','Although'],answer:0,why:'"According to" shows where information comes from.'},
  {q:'A research report should use:',options:['emotional language','objective language based on facts','slang','only questions'],answer:1,why:'Reports are factual and objective.'},
  {q:'"______ of the students (75%) agreed."',options:['A minority','The majority','None','A few'],answer:1,why:'75% = more than half = the majority.'},
  {q:'The research question is written in the:',options:['Introduction','Findings','Method','References only'],answer:0,why:'The introduction presents the topic and question.'}
 ]
};

/* ===================== Unit 4 ===================== */
LESSONS['4-1']={
 goals:['Use common reporting verbs with the correct pattern.','Change direct speech into reported speech.'],
 cards:[
  {title:'Reporting verbs & patterns 🗣️',html:`<table><tr><th>Pattern</th><th>Verbs</th><th>Example</th></tr><tr><td>verb + <b>that</b></td><td>say, explain, claim, suggest, admit</td><td>${E('Experts <b>claim that</b> cities are growing fast.')}</td></tr><tr><td>verb + <b>someone</b> + <b>to</b> V</td><td>tell, ask, advise, warn, encourage</td><td>${E('She <b>advised us to use</b> public transport.')}</td></tr><tr><td>verb + <b>to</b> V</td><td>agree, refuse, promise, offer</td><td>${E('The mayor <b>promised to build</b> more parks.')}</td></tr><tr><td>verb + <b>V-ing</b></td><td>suggest, recommend, deny</td><td>${E('He <b>suggested planting</b> trees.')}</td></tr></table>`},
  {title:'Reported speech: tense back-shift ⏪',html:`<table><tr><th>Direct</th><th>Reported</th></tr><tr><td>present simple</td><td>past simple</td></tr><tr><td>present continuous</td><td>past continuous</td></tr><tr><td>past simple / present perfect</td><td>past perfect</td></tr><tr><td>will</td><td>would</td></tr><tr><td>can</td><td>could</td></tr></table>${box('"I <b>am</b> tired," he said. → He said (that) he <b>was</b> tired.')}${tip('Also change: now → then, today → that day, tomorrow → the next day / the following day, yesterday → the day before, next year → the following year, last week → the week before, here → there, this → that.')}<table><tr><th>Direct</th><th>Reported</th></tr><tr><td>am/is/are <b>going to</b></td><td>was/were <b>going to</b></td></tr></table>${box('"We <b>are going</b> to visit Paris <b>next year</b>." → They told me they <b>were going</b> to visit Paris <b>the following year</b>.')}`},
  {title:'Practice 🧠',html:`${reveal('"Don\'t drive in the city centre," the officer told us.','The officer told us not to drive in the city centre.')}${reveal('"We will open a new bridge," the minister said.','The minister said (that) they would open a new bridge.')}`}
 ],
 questions:[
  {q:'"She advised me ______ more water."',options:['drink','to drink','drinking','that drink'],answer:1,why:'advise + someone + to V.'},
  {q:'"He suggested ______ the bus."',options:['to take','taking','take','took'],answer:1,why:'suggest + V-ing.'},
  {q:'"I can help," she said. → She said she ______ help.',options:['can','could','will','can\'t'],answer:1,why:'can → could.'},
  {q:'"They refused ______ the old buildings."',options:['destroying','to destroy','destroy','that destroy'],answer:1,why:'refuse + to V.'},
  {q:'"I am living in Manama," he said. → He said he ______ in Manama.',options:['is living','was living','lived','has lived'],answer:1,why:'present continuous → past continuous.'}
 ]
};

LESSONS['4-2']={
 goals:['Use connectors to show cause and effect.','Use the correct grammar after each connector.'],
 cards:[
  {title:'Cause connectors (why?) ❓',html:`<table><tr><th>Connector</th><th>Followed by</th><th>Example</th></tr><tr><td>because / since / as</td><td>a clause (S + V)</td><td>${E('Traffic is heavy <b>because</b> more people own cars.')}</td></tr><tr><td>because of / due to / as a result of</td><td>a noun phrase</td><td>${E('Traffic is heavy <b>due to</b> the growing population.')}</td></tr></table>`},
  {title:'Effect connectors (result) ➡️',html:`<table><tr><th>Connector</th><th>Position</th><th>Example</th></tr><tr><td>so</td><td>joins two clauses</td><td>${E('The roads were full, <b>so</b> we walked.')}</td></tr><tr><td>therefore / as a result / consequently</td><td>start of a new sentence + comma</td><td>${E('Rents increased. <b>As a result,</b> many families moved.')}</td></tr></table>${warn('✗ because of the population is growing → ✓ because the population is growing / because of the growing population')}`},
  {title:'Practice 🧠',html:`${reveal('Join with "due to": The city built a metro. There was too much traffic.','The city built a metro due to the heavy traffic.')}${reveal('Join with "therefore": Green spaces reduce heat. Cities should plant more trees.','Green spaces reduce heat. Therefore, cities should plant more trees.')}`}
 ],
 questions:[
  {q:'"The park was closed ______ the storm."',options:['because','because of','so','therefore'],answer:1,why:'Followed by a noun phrase.'},
  {q:'"It was raining, ______ we stayed inside."',options:['so','because','due to','as a result of'],answer:0,why:'"so" introduces the result in the same sentence.'},
  {q:'"Prices went up. ______, people bought less."',options:['Because','As a result','Due to','Since'],answer:1,why:'New sentence + comma → As a result.'},
  {q:'Which connector is followed by a clause (subject + verb)?',options:['due to','because of','since','as a result of'],answer:2,why:'since/because/as + clause.'},
  {q:'"Many people moved to cities ______ there were more jobs."',options:['because','because of','due to','consequently'],answer:0,why:'Clause follows → because.'}
 ]
};

LESSONS['4-3']={
 goals:['Organise a cause-and-effect essay.','Use cause and effect connectors to link ideas.'],
 cards:[
  {title:'Two ways to organise 🧩',html:`<table><tr><th>Focus on causes</th><th>Focus on effects</th></tr><tr><td>Intro: the result/situation<br>Body 1: cause 1<br>Body 2: cause 2<br>Conclusion</td><td>Intro: the cause/situation<br>Body 1: effect 1<br>Body 2: effect 2<br>Conclusion</td></tr></table>${tip('The thesis statement says clearly whether you will discuss <b>causes</b> or <b>effects</b>.')}${box('<b>In the final exam:</b> choose ONE of two topics (e.g. a cause-and-effect essay or an opinion essay) and write <b>250–300 words</b>. Marking (30): Task Focus 7.5 + Coherence &amp; Cohesion 7.5 + Lexical Resources 7.5 + Grammatical Range &amp; Accuracy 7.5. A topic can ask for <b>both</b> the reasons and the effects of something (e.g. a new youth centre in your town).')}`},
  {title:'Writing each paragraph ✍️',html:`${row('1️⃣','<b>Topic sentence:</b> the cause or effect.')}${row('2️⃣','<b>Explanation:</b> how it happens.')}${row('3️⃣','<b>Example / fact.</b>')}${row('🔗','Link ideas with: <b>because, due to, as a result, therefore, this leads to, this causes</b>.')}`},
  {title:'Model paragraph 📝',html:`${box('<b>Effects of rapid city growth</b><br>One major effect of rapid city growth is heavy traffic. <b>As</b> more people move to the city, the number of cars increases. <b>As a result,</b> journeys take longer and air pollution rises. For example, in many large cities, a ten-kilometre trip can take more than an hour at rush hour.')}${reveal('Write a thesis statement about the CAUSES of city growth.','Example: People move to cities mainly because of better jobs and better services such as hospitals and universities.')}`}
 ],
 questions:[
  {q:'In a cause-and-effect essay, the thesis statement should:',options:['tell a story','show whether the essay discusses causes or effects','list all examples','ask a question only'],answer:1,why:'It sets the focus of the essay.'},
  {q:'"This ______ to more pollution." (expressing an effect)',options:['leads','because','due','since'],answer:0,why:'"lead to" shows an effect.'},
  {q:'A body paragraph should start with:',options:['an example','a topic sentence','the conclusion','a question'],answer:1,why:'The topic sentence gives the main idea.'},
  {q:'Which word introduces an example?',options:['Therefore','For example','Because','However'],answer:1,why:'Use "For example" / "For instance".'},
  {q:'"Since more people drive, ______ the air is more polluted."',options:['(no word needed)','because','due to','because of'],answer:0,why:'"Since" already introduces the cause; the main clause follows directly.'}
 ]
};

SUBJECTS['انج 301']={units:UNITS,lessons:LESSONS,lang:'en'};
}
