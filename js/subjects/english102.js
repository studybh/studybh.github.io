/* مادة: انج 102 – English (Reflect 10), الفصل الدراسي الثاني
   Units 6–10 حسب خطة المحتوى الدراسي للوزارة.
   كل وحدة: Reading & Vocabulary (نص قصير من كتابتنا عن موضوع الوحدة) + Grammar (يُضاف حسب قواعد الكتاب) + Writing.
   ملاحظة: قواعد كل وحدة لم تُضف بعد — أضفها في LESSONS['6.2'] ... عند التأكد من محتوى الكتاب. */
{
const U=[[6,'The Mystery of Dreams'],[7,'Creativity at Work'],[8,'Low-Tech Learning'],[9,'Worlds Within Worlds'],[10,'Crossing Cultures']];
const UNITS=U.map(([n,t])=>({name:`Unit ${n}: ${t}`,lessons:[[`${n}.1`,`${t}: Reading & Vocabulary`],[`${n}.2`,`${t}: Grammar`],[`${n}.3`,`${t}: Writing Skills`]],test:[]}));

const LESSONS={};
const P=t=>`<div class="box">${t}</div>`;
const V=(w,m)=>`<tr><td style="direction:ltr"><b>${w}</b></td><td>${m}</td></tr>`;

LESSONS['6.1']={
 goals:['Read a short text about dreams and sleep.','Learn and use key vocabulary about the mind and sleep.'],
 cards:[
  {title:'Reading 📖 Why do we dream?',html:P(`Everyone dreams, even people who say they never do. Most dreams happen during <b>REM sleep</b>, a stage when the eyes move quickly and the brain is very active. Scientists still argue about <b>why</b> we dream. Some believe dreams help us <b>process</b> emotions and memories from the day. Others think the brain is simply <b>organizing</b> information. What is clear is that sleep is <b>essential</b>: without enough of it, we find it hard to concentrate and remember things.`)},
  {title:'Vocabulary 🔤',html:`<table><tr><th>Word</th><th>المعنى</th></tr>${V('process (v)','يعالج / يستوعب')}${V('essential (adj)','ضروري جدًا')}${V('concentrate (v)','يركّز')}${V('memory (n)','ذاكرة / ذكرى')}${V('stage (n)','مرحلة')}${V('vivid (adj)','واضح وحيّ')}${V('nightmare (n)','كابوس')}${V('subconscious (n)','العقل الباطن')}</table>`},
  {title:'Check understanding ✅',html:`${reveal('When do most dreams happen?','During REM sleep.')}${reveal('Give one theory about why we dream.','Dreams help us process emotions and memories / the brain organizes information.')}`}
 ],
 questions:[
  {q:'Most dreams happen during …',options:['deep exercise','REM sleep','breakfast','the afternoon'],answer:1,why:'Stated in the text.'},
  {q:'“Essential” means …',options:['very necessary','strange','boring','quick'],answer:0,why:'ضروري جدًا.'},
  {q:'A very bad, frightening dream is a …',options:['memory','nightmare','stage','habit'],answer:1,why:'كابوس.'},
  {q:'Without enough sleep it is hard to …',options:['concentrate','eat','walk','talk'],answer:0,why:'Stated in the text.'},
  {q:'“Vivid” dreams are …',options:['clear and detailed','short and dark','forgotten','impossible'],answer:0,why:'واضحة وحيّة.'}
 ]
};

LESSONS['7.1']={
 goals:['Read a short text about creativity in the workplace.','Learn vocabulary about ideas and innovation.'],
 cards:[
  {title:'Reading 📖 Creative companies',html:P(`Many successful companies <b>encourage</b> their employees to be creative. Some give workers free time to work on their own projects, and several famous products started this way. Creativity is not only for artists; engineers, doctors and teachers also need to <b>come up with</b> new solutions. Experts say creative people are <b>curious</b>, they are not afraid of making mistakes, and they <b>collaborate</b> with others to improve their ideas.`)},
  {title:'Vocabulary 🔤',html:`<table><tr><th>Word</th><th>المعنى</th></tr>${V('encourage (v)','يشجّع')}${V('come up with (phr v)','يبتكر / يأتي بفكرة')}${V('curious (adj)','فضولي / محب للاستطلاع')}${V('collaborate (v)','يتعاون')}${V('innovation (n)','ابتكار')}${V('original (adj)','أصلي / مبتكر')}${V('brainstorm (v)','يعصف ذهنيًا')}${V('solution (n)','حل')}</table>`}
 ],
 questions:[
  {q:'“Come up with” an idea means …',options:['forget it','think of it','sell it','copy it'],answer:1,why:'يبتكر فكرة.'},
  {q:'According to the text, creativity is …',options:['only for artists','needed in many jobs','not important','only for children'],answer:1,why:'Engineers, doctors and teachers too.'},
  {q:'“Collaborate” means …',options:['work together','compete','give up','sleep'],answer:0,why:'يتعاون.'},
  {q:'Creative people are not afraid of …',options:['making mistakes','eating','reading','travelling'],answer:0,why:'Stated in the text.'},
  {q:'A new idea or product is an …',options:['innovation','obligation','invitation','interruption'],answer:0,why:'ابتكار.'}
 ]
};

LESSONS['8.1']={
 goals:['Read a short text about learning without technology.','Learn vocabulary about education.'],
 cards:[
  {title:'Reading 📖 Learning without screens',html:P(`Technology has changed education, but some schools are choosing <b>low-tech</b> methods. Students write notes by hand, read paper books and learn outdoors. Research suggests that writing by hand can help us <b>remember</b> information better than typing. Low-tech learning can also <b>reduce</b> distractions. However, most teachers agree that the best approach is a <b>balance</b> between traditional methods and useful digital tools.`)},
  {title:'Vocabulary 🔤',html:`<table><tr><th>Word</th><th>المعنى</th></tr>${V('low-tech (adj)','قليل التقنية / بسيط')}${V('reduce (v)','يقلّل')}${V('distraction (n)','شيء يشتّت الانتباه')}${V('balance (n)','توازن')}${V('approach (n)','أسلوب / منهج')}${V('traditional (adj)','تقليدي')}${V('research (n)','بحث علمي')}${V('effective (adj)','فعّال')}</table>`}
 ],
 questions:[
  {q:'According to the text, writing by hand may help us …',options:['remember better','type faster','sleep more','forget'],answer:0,why:'Stated in the text.'},
  {q:'“Reduce” means …',options:['make bigger','make smaller','repeat','change colour'],answer:1,why:'يقلّل.'},
  {q:'Most teachers think the best approach is …',options:['only technology','only paper','a balance','no school'],answer:2,why:'A balance of both.'},
  {q:'A “distraction” is something that …',options:['helps you focus','takes your attention away','teaches you','is quiet'],answer:1,why:'يشتّت الانتباه.'}
 ]
};

LESSONS['9.1']={
 goals:['Read a short text about tiny worlds (micro-life and ecosystems).','Learn science vocabulary.'],
 cards:[
  {title:'Reading 📖 Worlds within worlds',html:P(`Look closely at a drop of pond water under a <b>microscope</b> and you will discover a whole world. Tiny <b>organisms</b> swim, feed and <b>reproduce</b> there. Even our own bodies are home to billions of bacteria, many of which are <b>beneficial</b> and help us digest food. Scientists study these small worlds because they affect the larger <b>ecosystems</b> we depend on.`)},
  {title:'Vocabulary 🔤',html:`<table><tr><th>Word</th><th>المعنى</th></tr>${V('microscope (n)','مجهر')}${V('organism (n)','كائن حي')}${V('reproduce (v)','يتكاثر')}${V('beneficial (adj)','مفيد')}${V('ecosystem (n)','نظام بيئي')}${V('tiny (adj)','صغير جدًا')}${V('species (n)','نوع (من الكائنات)')}${V('habitat (n)','موطن')}</table>`}
 ],
 questions:[
  {q:'We use a … to see very small things.',options:['telescope','microscope','camera','map'],answer:1,why:'مجهر.'},
  {q:'“Beneficial” bacteria are …',options:['harmful','helpful','dead','large'],answer:1,why:'مفيدة.'},
  {q:'The natural home of an animal is its …',options:['habitat','species','organism','microscope'],answer:0,why:'موطن.'},
  {q:'Bacteria in our bodies help us …',options:['digest food','see better','run faster','sleep'],answer:0,why:'Stated in the text.'}
 ]
};

LESSONS['10.1']={
 goals:['Read a short text about cultural differences.','Learn vocabulary about culture and travel.'],
 cards:[
  {title:'Reading 📖 Crossing cultures',html:P(`When you travel to a new country, small things can cause big <b>misunderstandings</b>. In some cultures people greet each other with a handshake; in others they bow. Being on time is very important in some places, while in others it is more <b>flexible</b>. Good travellers are <b>respectful</b>: they learn a few words of the local language, observe local <b>customs</b>, and try not to judge others by their own <b>traditions</b>.`)},
  {title:'Vocabulary 🔤',html:`<table><tr><th>Word</th><th>المعنى</th></tr>${V('misunderstanding (n)','سوء فهم')}${V('flexible (adj)','مرن')}${V('respectful (adj)','محترِم')}${V('custom (n)','عادة / عُرف')}${V('tradition (n)','تقليد')}${V('greet (v)','يحيّي')}${V('diverse (adj)','متنوّع')}${V('adapt (v)','يتكيّف')}</table>`}
 ],
 questions:[
  {q:'“Customs” are …',options:['traditional ways of behaving','taxes only','foods','buildings'],answer:0,why:'عادات.'},
  {q:'Good travellers are …',options:['rude','respectful','late','loud'],answer:1,why:'Stated in the text.'},
  {q:'“Adapt” means …',options:['refuse to change','change to fit a new situation','travel','argue'],answer:1,why:'يتكيّف.'},
  {q:'In some cultures people … instead of shaking hands.',options:['bow','run','sing','sleep'],answer:0,why:'Stated in the text.'}
 ]
};

/* مهارات الكتابة (مشتركة) */
const W={
 goals:['Plan and write a clear paragraph or short essay.','Use linking words correctly.'],
 cards:[
  {title:'Paragraph structure ✍️',html:`${row('1','<b>Topic sentence</b>: the main idea.')}${row('2','<b>Supporting sentences</b>: reasons, examples, details.')}${row('3','<b>Concluding sentence</b>: restates the main idea.')}${tip('One paragraph = one main idea.')}`},
  {title:'Linking words 🔗',html:`<table><tr><th>Purpose</th><th>Words</th></tr><tr><td>Adding</td><td>also, in addition, moreover</td></tr><tr><td>Contrast</td><td>however, although, but, on the other hand</td></tr><tr><td>Result</td><td>so, therefore, as a result</td></tr><tr><td>Example</td><td>for example, such as</td></tr><tr><td>Sequence</td><td>first, then, finally</td></tr></table>`},
  {title:'Essay types 📝',html:`${row('⚖️','<b>For-and-against:</b> intro → advantages → disadvantages → your opinion.')}${row('💬','<b>Opinion:</b> intro with your opinion → reasons with examples → conclusion.')}${row('📖','<b>Narrative:</b> setting → events in order (past tenses) → ending.')}${box('Check: capital letters • full stops • subject–verb agreement • spelling.')}`}
 ],
 questions:[
  {q:'The sentence that gives the main idea is the …',options:['concluding sentence','topic sentence','supporting detail','title'],answer:1,why:'Main idea.'},
  {q:'Choose the contrast linker:',options:['moreover','however','therefore','for example'],answer:1,why:'Contrast.'},
  {q:'“It rained, ___ the match was cancelled.”',options:['although','so','such as','also'],answer:1,why:'Result.'},
  {q:'In a for-and-against essay, your opinion usually comes in the …',options:['title','conclusion','first word','middle of the advantages'],answer:1,why:'At the end.'},
  {q:'A concluding sentence should …',options:['add a new idea','restate the main idea','be a question only','list examples'],answer:1,why:'Closes the paragraph.'}
 ]
};
U.forEach(([n])=>LESSONS[n+'.3']=W);

SUBJECTS['انج 102']={units:UNITS,lessons:LESSONS,lang:'en'}; /* lang:'en' = الصفحة من اليسار لليمين بعناوين إنجليزية */
}
