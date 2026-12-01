const parse=s=>s.split(";").map(r=>r.split("|"));
const V=parse("わたし|watashi|I;あなた|anata|you;ひと|hito|person;ともだち|tomodachi|friend;せんせい|sensei|teacher;がくせい|gakusei|student;みず|mizu|water;おちゃ|ocha|tea;ごはん|gohan|rice, meal;たべる|taberu|to eat;のむ|nomu|to drink;いく|iku|to go;くる|kuru|to come;みる|miru|to see, to watch;きく|kiku|to listen, to hear;よむ|yomu|to read;かく|kaku|to write;はなす|hanasu|to speak;かう|kau|to buy;ねる|neru|to sleep;おきる|okiru|to wake up;する|suru|to do;いる|iru|to be (living things);ある|aru|to be (things);おおきい|ookii|big;ちいさい|chiisai|small;あたらしい|atarashii|new;ふるい|furui|old;たかい|takai|high, expensive;やすい|yasui|cheap;おいしい|oishii|delicious;あつい|atsui|hot;さむい|samui|cold;いい|ii|good;がっこう|gakkou|school;いえ|ie|house;えき|eki|station;でんしゃ|densha|train;くるま|kuruma|car;ほん|hon|book;なに|nani|what;だれ|dare|who;どこ|doko|where;いつ|itsu|when;いくら|ikura|how much;きょう|kyou|today;あした|ashita|tomorrow;きのう|kinou|yesterday;いま|ima|now;まいにち|mainichi|every day;あさ|asa|morning;よる|yoru|night;はは|haha|my mother;ちち|chichi|my father;おかあさん|okaasan|someone else’s mother;おとうさん|otousan|someone else’s father;いぬ|inu|dog;ねこ|neko|cat;さかな|sakana|fish;りんご|ringo|apple");
const K=parse("日|nichi, hi|day, sun;月|getsu, tsuki|moon, month;火|ka, hi|fire;水|sui, mizu|water;木|moku, ki|tree, wood;金|kin, kane|gold, money;土|do, tsuchi|earth, soil;人|jin, hito|person;山|san, yama|mountain;川|kawa|river;大|dai, ookii|big;小|shou, chiisai|small;中|chuu, naka|middle, inside;上|ue, jou|up, above;下|shita, ka|down, below;目|me|eye;口|kuchi|mouth;手|te|hand;本|hon|book, origin;学|gaku|study;生|sei, umu|life, birth;先|sen, saki|previous, ahead;年|nen, toshi|year;何|nani|what;白|shiro, haku|white;百|hyaku|hundred;千|sen|thousand;一|ichi|one;二|ni|two;三|san|three;食|shoku, taberu|eat;見|mi(ru)|see;行|i(ku), kou|go;来|ku(ru)|come;出|de(ru)|go out;入|hairu, nyuu|enter;休|yasumu|rest;国|kuni, koku|country;男|otoko|man;女|onna|woman;子|ko|child");
const G=[
["です / だ","Noun A は Noun B です","Means “A is B”. です at the end makes the sentence polite.","わたしは がくせい です。","I am a student."],
["か","Sentence + か","Put か at the end of a sentence to make it a question.","これは ほん ですか。","Is this a book?"],
["の","A の B","Shows possession: A’s B.","わたしの ほん","my book"],
["を","Object を Verb","Marks the thing the action is done to.","みずを のみます。","I drink water."],
["に / へ","Place に いきます","Marks the destination. に also marks a point in time.","がっこうに いきます。","I go to school."],
["で","Place で Verb","Marks where an action happens, or the means used.","えきで あいます。","We meet at the station."],
["ます-form","～ます / ～ません / ～ました","Polite verb forms: do, do not, did.","たべます / たべません / たべました","eat / do not eat / ate"],
["と / も","A と B / A も","と means “and, with”. も means “also”.","ともだちと いきます。","I go with a friend."],
["が (すき)","Thing が すき です","Use が with likes and wants.","ねこが すき です。","I like cats."],
["～たい","Verb (stem) + たい","Say that you want to do something.","みずが のみたい です。","I want to drink water."],
["～て ください","Verb て-form + ください","A polite request: please do…","みせて ください。","Please show me."],
["～ています","Verb て-form + います","Something is happening now.","たべて います。","I am eating."],
["あります / います","Thing が あります","Existence: あります for things, います for living beings.","ほんが あります。","There is a book."],
["～ましょう","Verb (stem) + ましょう","A suggestion: let’s…","いきましょう。","Let’s go."]];
const U={home:"Home",kana:"Kana",vocab:"Vocab",kanji:"Kanji",grammar:"Grammar",quiz:"Quiz",
h_exam:"What is the N5 exam like?",h_exam_t:"JLPT N5 has 3 parts: Vocabulary, Grammar + Reading, and Listening. The total is 180 points. You need 80 to pass, with at least 38 in Language Knowledge + Reading and at least 19 in Listening. Check jlpt.jp for the official rules.",
h_plan:"Study plan",p1:"1) Learn Kana (hiragana + katakana) first",p2:"2) Every day: 10 new words and 3 kanji",p3:"3) Learn one grammar point a day and make your own sentences",p4:"4) Take a quiz every day and review your mistakes",p5:"5) Listen to Japanese audio (🔊 buttons) every day for Listening",
h_app:"What is in this app",h_app_t:"A kana chart with audio, vocabulary flashcards, kanji, grammar, and quizzes to prepare for the JLPT N5.",
kana_note:"Tap a character to hear it. Voiced sounds (が, ざ…) and combined sounds (きゃ…) come later.",tapflip:"tap the card to flip",reading:"Reading",meaning:"Meaning",shuffle:"Shuffle",
q:"Question",q1:"What is the reading of this hiragana?",q2:"What is the reading of this katakana?",q3:"What does this word mean?",q4:"How do you say this in Japanese?",q5:"What does this kanji mean?",
next:"Next question",result:"See result",again:"Try again",score:"Your score"};
