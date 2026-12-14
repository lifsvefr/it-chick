/* Japanese Foundations · Unit 2 (e3u2) · N5 grammar I */
ICA.addUnit({id:"e3u2",
  track:"e3",
  n:2,
  title:"N5 grammar I",
  icon:"🧩",
  blurb:"Your first real Japanese sentences. X は Y です, with its negative and past. Questions with か. の. The pointing words これ・それ・あれ. A first look at は and が. Polite verbs with ます and the three verb groups. The particles を, に, で, へ, と, も, から and まで. あります and います. い-adjectives and な-adjectives.",
  goals:[
    "Say what something or someone is, is not, was and was not with です, ではありません/じゃありません, でした and ではありませんでした",
    "Ask and answer yes–no questions with か and simple question words, and join nouns with の",
    "Point to things and places with これ・それ・あれ・どれ, この・その・あの・どの and ここ・そこ・あそこ・どこ, and use が after question words",
    "Sort verbs into the three groups, change a dictionary form into its ます form, and use ます, ません, ました, ませんでした, ～ましょう and ～ませんか",
    "Choose the right particle among を, に, で, へ, と, も, から and まで for time, place, people and means, and say what exists with あります and います",
    "Use い-adjectives and な-adjectives in polite sentences, before nouns and in the present, negative, past and past negative, including the irregular いい"
  ],
  lessons:[
    {id:"e3u2-l1",
      title:"Your first sentence: X は Y です",
      minutes:55,
      hook:{q:"In the sentence 「まりやさんは[学生]{がくせい}です。」 (“Mariya is a student.”), how is the は pronounced?", options:["は, as at the start of はな (flower)", "わ", "ば", "It isn’t pronounced at all"], answer:1, reveal:"**It is pronounced わ.** When は is a particle, the little word that marks the topic, it is read わ, even though it is written with the kana は. This spelling was kept from older Japanese. Two other particles work the same way: へ is read え and を is read お. Inside ordinary words, は is read normally. This lesson builds your first sentences around this particle."},
      goals:[
        "Build the sentence X は Y です and say what someone or something is",
        "Use さん for other people, and leave out the topic once it is clear",
        "Say “is not” with ではありません, じゃありません or じゃないです",
        "Talk about the past with でした and ではありませんでした",
        "Introduce yourself politely without common beginner mistakes"
      ],
      learn:[
        {h:"Before you start: how this unit is written",
          body:[
            {lead:"In Unit 1 you learned the [[kana]]. From now on, Japanese is written the way Japanese people write it: hiragana, katakana and kanji, without romaji."},
            "Every kanji in this unit has small kana over it, called [[furigana]], so you can always read it: [学生]{がくせい} is read がくせい and means “student”. You don’t need to learn the kanji yet. Unit 4 teaches the N5 kanji, and the Kanji Lab has daily review decks.",
            "If reading kana still feels slow, that is normal. Go back to {{hiragana}} and {{katakana}} whenever you need to, and do a short kana review in the Kanji Lab each day. Speed comes from short, regular practice, not from one long session.",
            "This unit teaches the polite style that ends in です and ます ([[desu-masu-tai]]). It is the safe choice with anyone you don’t know well: store staff, teachers, colleagues, new neighbors. The casual style comes in Units 3 and 5.",
            {tip:"Forgetting is part of learning. You will meet every pattern in this unit again in exercises, in the Check questions and in later units. Each time you meet it again, it sticks a little better."}
          ]},
        {h:"The basic sentence: X は Y です",
          body:[
            "The simplest Japanese sentence says that one thing is another:",
            {ex:"まりやさんは[学生]{がくせい}です。\nMariya is a student.", label:"The pattern"},
            "**まりやさん** is the [[topic-marker|topic]]: what the sentence is about. **は** is a [[particle]]: a small word that comes after a noun and shows its job in the sentence. Here it marks the topic, a bit like “as for Mariya…”. **[学生]{がくせい}** is what you say about the topic. **です** is the polite [[copula]]: it works like “is”, “am” or “are”.",
            "Remember the hook: the particle は is pronounced **わ**. Inside words it keeps its normal sound: はな (flower), はい (yes).",
            {tip:"**Listening to patterns.** When a pattern has a blank, like X は Y です, the audio reads X and Y as **ほにゃらら**: a playful word that Japanese speakers use for “something or other” when a word is left out. It is a bit like “so-and-so” or “blah”. You will hear it on TV and in everyday talk all over Japan. It is casual, so keep it out of formal writing. A and B are read the way Japanese teachers do: エー and ビー."},
            {table:[
                ["Japanese", "English"],
                ["[私]{わたし}はまりやです。", "I’m Mariya."],
                ["ふみこさんは[大家]{おおや}さんです。", "Fumiko-san is the landlady."],
                ["ロドリゴさんはメキシコ[人]{じん}です。", "Rodrigo is Mexican."],
                ["[今日]{きょう}は[休]{やす}みです。", "Today is a day off."]
              ]},
            "Three things that surprise English speakers:",
            {list:["**です doesn’t change for the person.** I am, you are, she is, they are: all です.", "**There are no words for “a” or “the”,** and most nouns have no plural ending. [学生]{がくせい} can mean “a student”, “the student” or “students”. The situation tells you which.", "**The verb part comes last.** です closes the sentence. Everything about the topic comes before it."]},
            {fig:"<svg viewBox=\"0 0 340 292\"><text x=\"170\" y=\"20\" text-anchor=\"middle\">One pattern, three sentences</text><rect class=\"d-lup\" x=\"8\" y=\"34\" width=\"84\" height=\"36\" rx=\"6\" stroke-width=\"2\"/><text x=\"50\" y=\"57\" text-anchor=\"middle\">まりやさん</text><rect class=\"d-gold\" x=\"98\" y=\"34\" width=\"32\" height=\"36\" rx=\"6\" stroke-width=\"2\"/><text x=\"114\" y=\"57\" text-anchor=\"middle\">は</text><rect class=\"d-sage\" x=\"136\" y=\"34\" width=\"84\" height=\"36\" rx=\"6\" stroke-width=\"2\"/><text x=\"178\" y=\"57\" text-anchor=\"middle\">がくせい</text><rect class=\"d-rose\" x=\"226\" y=\"34\" width=\"106\" height=\"36\" rx=\"6\" stroke-width=\"2\"/><text x=\"279\" y=\"57\" text-anchor=\"middle\">です</text><text class=\"s\" x=\"50\" y=\"88\" text-anchor=\"middle\">topic</text><text class=\"s\" x=\"114\" y=\"88\" text-anchor=\"middle\">particle</text><text class=\"s\" x=\"178\" y=\"88\" text-anchor=\"middle\">comment</text><text class=\"s\" x=\"279\" y=\"88\" text-anchor=\"middle\">polite “is”</text><text x=\"170\" y=\"110\" text-anchor=\"middle\">Mariya is a student.</text><rect class=\"d-lup\" x=\"8\" y=\"124\" width=\"84\" height=\"36\" rx=\"6\" stroke-width=\"2\"/><text x=\"50\" y=\"147\" text-anchor=\"middle\">まりやさん</text><rect class=\"d-gold\" x=\"98\" y=\"124\" width=\"32\" height=\"36\" rx=\"6\" stroke-width=\"2\"/><text x=\"114\" y=\"147\" text-anchor=\"middle\">は</text><rect class=\"d-sage\" x=\"136\" y=\"124\" width=\"84\" height=\"36\" rx=\"6\" stroke-width=\"2\"/><text x=\"178\" y=\"147\" text-anchor=\"middle\">がくせい</text><rect class=\"d-rose\" x=\"226\" y=\"124\" width=\"106\" height=\"36\" rx=\"6\" stroke-width=\"2\"/><text x=\"279\" y=\"147\" text-anchor=\"middle\">じゃありません</text><text x=\"170\" y=\"182\" text-anchor=\"middle\">Mariya is not a student.</text><rect class=\"d-lup\" x=\"8\" y=\"196\" width=\"84\" height=\"36\" rx=\"6\" stroke-width=\"2\"/><text x=\"50\" y=\"219\" text-anchor=\"middle\">まりやさん</text><rect class=\"d-gold\" x=\"98\" y=\"196\" width=\"32\" height=\"36\" rx=\"6\" stroke-width=\"2\"/><text x=\"114\" y=\"219\" text-anchor=\"middle\">は</text><rect class=\"d-sage\" x=\"136\" y=\"196\" width=\"84\" height=\"36\" rx=\"6\" stroke-width=\"2\"/><text x=\"178\" y=\"219\" text-anchor=\"middle\">がくせい</text><rect class=\"d-rose\" x=\"226\" y=\"196\" width=\"106\" height=\"36\" rx=\"6\" stroke-width=\"2\"/><text x=\"279\" y=\"219\" text-anchor=\"middle\">ですか</text><text x=\"170\" y=\"254\" text-anchor=\"middle\">Is Mariya a student?</text><text class=\"s\" x=\"170\" y=\"280\" text-anchor=\"middle\">Only the ending changes. The particle は is read わ.</text></svg>", alt:"Three rows of four boxes. Row one: まりやさん (topic), は (particle), がくせい (comment), です (polite is): Mariya is a student. Row two ends in じゃありません: Mariya is not a student. Row three ends in ですか: Is Mariya a student?", cap:"The topic, は and the comment stay the same. The ending carries “is”, “is not” or the question."}
          ]},
        {h:"Names, さん and leaving things out",
          body:[
            "[[honorific-san|さん]] goes after other people’s names, family name or given name: さとうさん, トビーさん, イエンさん. It works for everyone, whatever their age or gender, a little like “Mr.” or “Ms.” but much more common. **Never put さん after your own name.** For teachers and doctors, people use [先生]{せんせい} after the name instead: [大西]{おおにし}[先生]{せんせい} (Professor Ōnishi, who teaches Cheska’s seminar at the university).",
            "Japanese leaves out words that are already clear. Once everyone knows who you are talking about, the topic and は disappear. Saying [私]{わたし}は in every sentence sounds heavy, like starting every English sentence with “As for me…”. Here is a natural self-introduction:",
            {ex:"はじめまして。\nイエンです。\n[学生]{がくせい}です。\nよろしくおねがいします。\n\nHello, nice to meet you. I’m Yến. I’m a student. I look forward to getting to know you.", label:"A self-introduction"},
            "はじめまして is said only the first time you meet someone. よろしくおねがいします has no exact English partner. It asks the other person for their goodwill, and people use it to close an introduction.",
            "Japanese has a word for “you”, あなた, but people use it much less than English speakers use “you”. When you know the person’s name, use the name with さん: 「イエンさんは[学生]{がくせい}ですか。」 (“Are you a student, Yến?”). Calling someone あなた to their face can sound distant or too direct.",
            {h:"Your turn 1"},
            "In your notes app, write these sentences in Japanese:",
            {ol:["Cheska is Filipino. (Filipino: フィリピン[人]{じん})", "Tomorrow is a day off. (tomorrow: [明日]{あした}; day off: [休]{やす}み)", "Shōichi-san is the landlord. (landlord: [大家]{おおや}さん)", "Introduce yourself in two short sentences: your name, then what you do ([学生]{がくせい}, student, or [会社員]{かいしゃいん}, office worker)."]},
            "The answers are at the start of the next part."
          ]},
        {h:"Check Your turn 1",
          body:[
            "**Answers to Your turn 1.** (1) チェスカさんはフィリピン[人]{じん}です。 (2) [明日]{あした}は[休]{やす}みです。 (3) しょういちさんは[大家]{おおや}さんです。 (4) A model: 「アナです。[会社員]{かいしゃいん}です。」 Check your own: no さん after your own name, and no [私]{わたし}は in the second sentence."
          ]},
        {h:"Saying “is not”",
          body:[
            "To say that something is **not** something, replace です with a negative ending. Japanese has several, all polite, at slightly different levels of formality:",
            {table:[
                ["Japanese", "Feel", "Where you meet it"],
                ["[学生]{がくせい}ではありません。", "Most formal", "Writing, announcements, formal speech"],
                ["[学生]{がくせい}じゃありません。", "Polite", "Everyday polite conversation"],
                ["[学生]{がくせい}じゃないです。", "Polite, conversational", "Everyday polite conversation"]
              ]},
            "じゃ is the spoken short form of では. When you write, choose ではありません. When you speak, じゃありません and じゃないです are both fine.",
            {warn:"ありません is already polite. Don’t add です after it: 「✗ [学生]{がくせい}ではありませんです」 is a common beginner mistake."},
            {ex:"トビーさんは[先生]{せんせい}じゃありません。[学生]{がくせい}です。\nToby isn’t a teacher. He’s a student.", label:"Negative, then the right information"}
          ]},
        {h:"Your turn 2: make it negative",
          body:[
            "Make each sentence negative. Write the form for writing (ではありません) and one spoken form (じゃありません or じゃないです):",
            {ol:["[学生]{がくせい}です。", "[明日]{あした}は[休]{やす}みです。", "ロドリゴさんは[先生]{せんせい}です。"]},
            "The answers are at the start of the next part."
          ]},
        {h:"Check Your turn 2",
          body:[
            "**Answers to Your turn 2.** (1) [学生]{がくせい}ではありません。 / [学生]{がくせい}じゃありません。 (2) [明日]{あした}は[休]{やす}みではありません。 / [明日]{あした}は[休]{やす}みじゃないです。 (3) ロドリゴさんは[先生]{せんせい}ではありません。 / ロドリゴさんは[先生]{せんせい}じゃありません。 Either spoken form is right."
          ]},
        {h:"Talking about the past",
          body:[
            "For the past, です becomes **でした**, and ありません adds でした:",
            {table:[
                ["", "Present", "Past"],
                ["Affirmative", "[休]{やす}みです (is a day off)", "[休]{やす}みでした (was a day off)"],
                ["Negative", "[休]{やす}みではありません (is not)", "[休]{やす}みではありませんでした (was not)"]
              ]},
            {ex:"[昨日]{きのう}は[休]{やす}みでした。\nYesterday was a day off.\n\n[昨日]{きのう}は[雨]{あめ}じゃありませんでした。\nIt wasn’t rainy yesterday. (literally “Yesterday wasn’t rain.”)", label:"Past sentences"},
            "The past negative also has a conversational form: じゃなかったです. 「[昨日]{きのう}は[休]{やす}みじゃなかったです。」 means the same as 「[昨日]{きのう}は[休]{やす}みじゃありませんでした。」",
            {warn:"でした is already polite, so nothing is added after it. 「✗ [休]{やす}みでしたです」 and 「✗ [休]{やす}みじゃないでした」 are both mistakes."}
          ]},
        {h:"Your turn 3: the four forms of です",
          body:[
            {ol:["Write the four forms of [学生]{がくせい}です: is a student, is not a student, was a student, was not a student. Use ではありません for the negatives.", "Write in Japanese: “Last week was a day off.” (last week: [先週]{せんしゅう})"]},
            "The answers are at the start of the next part."
          ]},
        {h:"Check Your turn 3",
          body:[
            "**Answers to Your turn 3.** (1) [学生]{がくせい}です · [学生]{がくせい}ではありません · [学生]{がくせい}でした · [学生]{がくせい}ではありませんでした. (2) [先週]{せんしゅう}は[休]{やす}みでした。"
          ]},
        {h:"Common mistakes",
          body:[
            {table:[
                ["Mistake", "Better", "Why"],
                ["✗ まりやさんです。 (about yourself)", "まりやです。", "さん is for other people, never for yourself."],
                ["✗ イエンはです。", "イエンです。", "After は, something must be said before です."],
                ["✗ [学生]{がくせい}ではありませんです。", "[学生]{がくせい}ではありません。", "ありません is already polite."],
                ["✗ [学生]{がくせい}でしたです。", "[学生]{がくせい}でした。", "でした is already polite."],
                ["✗ Reading the particle は as は", "Read it わ", "The topic particle is pronounced わ."],
                ["✗ [私]{わたし}は in every sentence", "Leave it out once it’s clear", "Repeating the topic sounds heavy and unnatural."]
              ]},
            "If one of these mistakes is yours, that is normal. Each one comes back in the exercises and in the Check, and each time you meet it, the right form gets easier."
          ]},
        {h:"Key words",
          body:[
            "The pattern X は Y です, with all its forms, is in the Codex: {{japanese-sentence-basics}}.",
            {terms:["particle", "topic-marker", "copula", "honorific-san"]}
          ]}
      ],
      try:[
        {id:"e3u2-l1-x8",
          type:"type",
          q:"Fumiko-san is telling a visitor about Toby. Type the missing particle. Type it in hiragana (romaji works too: it turns into kana). 「トビーさん＿＿[学生]{がくせい}です。」 (“Toby is a student.”)",
          answer:"は",
          wrongs:[
            {v:"わ", why:"It sounds like わ, but the topic particle is always written は. On a keyboard, type *ha*."},
            {v:"が", why:"が would make Toby the new information, as if answering “Who is the student?” Here Toby is the topic and the news is what he is, so は. A later lesson in this unit says more about は and が."}
          ],
          why:"Toby is the topic, what the sentence is about, so he takes は: トビーさんは[学生]{がくせい}です. It is written は and pronounced わ.",
          after:1,
          hint:"Which particle marks the topic, the person the sentence is about?",
          hint2:"It is pronounced わ, but it is written with a different kana.",
          book:"On paper: write the missing particle in the gap."},
        {id:"e3u2-l1-x13",
          after:5,
          type:"mcq",
          say:"トビーさんは学生です。オーストラリア人です。",
          q:"Listen. What does the speaker say about Toby?",
          options:[
            {t:"He’s a student, and he’s Australian.", ok:true, why:"You heard 「トビーさんは[学生]{がくせい}です。オーストラリア[人]{じん}です。」 The second sentence leaves out トビーさんは, because everyone already knows who it is about."},
            {t:"He’s a teacher, and he’s Australian.", why:"Listen for the word before the first です: がくせい, “student”. A teacher would be せんせい."},
            {t:"He’s a student, but he isn’t Australian.", why:"Both sentences end in です, so both say what he is. “Isn’t” would need じゃありません."},
            {t:"He was a student in Australia.", why:"Both sentences end in です, not でした, so they are about now, not the past."}
          ],
          book:"In the app you hear: 「トビーさんは[学生]{がくせい}です。オーストラリア[人]{じん}です。」 What does the speaker say about Toby?"},
        {id:"e3u2-l1-x1",
          type:"mcq",
          q:"Yến is meeting her new roommates for the first time. Which self-introduction is correct?",
          options:[
            {t:"はじめまして。イエンです。よろしくおねがいします。", ok:true, why:"はじめまして for a first meeting, her name with です, and よろしくおねがいします to close."},
            {t:"はじめまして。イエンさんです。よろしくおねがいします。", why:"さん is only for other people’s names. About yourself, say イエンです."},
            {t:"はじめまして。イエンはです。よろしくおねがいします。", why:"は marks a topic, and then something must be said about it. 「イエンはです」 has no comment between は and です. Say イエンです."},
            {t:"はじめまして。ですイエン。よろしくおねがいします。", why:"です comes at the end of the sentence, after the noun: イエンです."}
          ],
          after:5},
        {id:"e3u2-l1-x2",
          type:"order",
          q:"Put the pieces in order to say “Mr. Satō is not a teacher.”",
          items:[
            {t:"さとうさん", why:"The topic, the person the sentence is about, comes first."},
            {t:"は", why:"The particle は comes straight after the topic it marks."},
            {t:"[先生]{せんせい}", why:"Then the comment: what Mr. Satō is not."},
            {t:"じゃありません", why:"The negative ending closes the sentence, where です would be."}
          ],
          after:8},
        {id:"e3u2-l1-x3",
          type:"mcq",
          q:"Which way of saying “is not a student” is the most formal, the one you would choose in writing?",
          options:[
            {t:"[学生]{がくせい}ではありません", ok:true, why:"ではありません is the full, most formal form, used in writing and formal speech."},
            {t:"[学生]{がくせい}じゃありません", why:"This is polite and very common in conversation, but じゃ is a spoken short form of では, so it is less formal."},
            {t:"[学生]{がくせい}じゃないです", why:"Polite and common in conversation, but less formal than ではありません, so it isn’t the best choice for writing."},
            {t:"[学生]{がくせい}ではありませんです", why:"This is a mistake: ありません is already polite, so です is not added."}
          ],
          after:8},
        {id:"e3u2-l1-x10",
          type:"type",
          q:"Mariya is a student, not a teacher. Type the polite negative ending that replaces です: 「まりやさんは[先生]{せんせい}＿＿。」 (“Mariya is not a teacher.”)",
          answer:["じゃありません", "ではありません", "じゃないです", "ではないです"],
          wrongs:[
            {v:"ありません", why:"Almost: start with では (or じゃ). The full ending is ではありません."},
            {v:"ではありませんです", why:"ありません is already polite, so です is not added after it."},
            {v:"じゃありませんです", why:"ありません is already polite, so です is not added after it."},
            {v:"です", why:"です says she *is* a teacher. To say “is not”, a negative ending replaces です."}
          ],
          why:"The negative ending replaces です. じゃありません and じゃないです are the everyday polite forms in conversation; ではありません is the most formal, and the one to write.",
          after:8,
          hint:"Start from では or its spoken short form じゃ.",
          hint2:"Type the whole negative ending: では (or the spoken じゃ) followed by ありません.",
          book:"On paper: write the negative ending in the gap."},
        {id:"e3u2-l1-x11",
          after:10,
          type:"type",
          q:"Type the ending for “was”: 「[昨日]{きのう}は[休]{やす}み＿＿。」 (“Yesterday was a day off.”)",
          answer:"でした",
          hint:"Yesterday is in the past. What does です become?",
          hint2:"The past of です is three kana and starts with で. Type only that ending.",
          wrongs:[
            {v:"だった", why:"だった is the plain past, for friends and family (Unit 3). This sentence is polite, so use the polite past of です."},
            {v:"です", why:"です is the present: “is”. Yesterday needs the past form, でした."},
            {v:"でしたです", why:"でした is already polite, so です is not added after it."},
            {v:"ました", why:"ました is a verb ending, which you will meet with verbs later in this unit. After a noun such as [休]{やす}み, the past of です is でした."}
          ],
          why:"After a noun, the past of です is でした: [昨日]{きのう}は[休]{やす}みでした.",
          book:"On paper: write the past ending in the gap."},
        {id:"e3u2-l1-x12",
          after:10,
          type:"type",
          q:"Type the ending for “was not”: 「[昨日]{きのう}は[雨]{あめ}＿＿。」 (“It wasn’t rainy yesterday”, literally “Yesterday wasn’t rain.”)",
          answer:["じゃありませんでした", "ではありませんでした", "じゃなかったです", "ではなかったです"],
          hint:"Start with the negative ending, then make it past.",
          hint2:"The negative じゃありません becomes past when you add でした.",
          wrongs:[
            {v:"じゃありません", why:"That is the present: “isn’t”. For yesterday, add でした: じゃありませんでした."},
            {v:"じゃありませんでしたです", why:"ありませんでした is already polite, so です is not added."},
            {v:"じゃないでした", why:"This form doesn’t exist. Say じゃありませんでした, or じゃなかったです in conversation."},
            {v:"でした", why:"でした says it *was* rainy. For “wasn’t”, use じゃありませんでした."}
          ],
          why:"The past negative is the negative ending plus でした: [雨]{あめ}じゃありませんでした. ではありませんでした is the form for writing, and じゃなかったです is also common in polite conversation.",
          book:"On paper: write the past negative ending in the gap."},
        {id:"e3u2-l1-x14",
          after:10,
          type:"mcq",
          say:"昨日は休みじゃありませんでした。",
          q:"Listen. What does the speaker say about yesterday?",
          options:[
            {t:"Yesterday was not a day off.", ok:true, why:"You heard 「[昨日]{きのう}は[休]{やす}みじゃありませんでした。」 じゃありません is “is not”, and でした at the end makes it past."},
            {t:"Yesterday was a day off.", why:"Listen to the end: じゃありませんでした. The じゃありません part makes it negative."},
            {t:"Today is not a day off.", why:"The sentence starts with きのう, “yesterday”, and ends in でした, so it is about the past."},
            {t:"The speaker is asking whether yesterday was a day off.", why:"There is no か at the end, so it is a statement, not a question."}
          ],
          book:"In the app you hear: 「[昨日]{きのう}は[休]{やす}みじゃありませんでした。」 What does the speaker say about yesterday?"},
        {id:"e3u2-l1-x15",
          after:10,
          type:"sort",
          q:"What does each ending mean?",
          buckets:["is", "is not", "was", "was not"],
          items:[
            {t:"です", b:0, why:"The polite “is”, for the present."},
            {t:"ではありません", b:1, why:"The most formal “is not”, used in writing."},
            {t:"じゃないです", b:1, why:"A conversational polite “is not”."},
            {t:"でした", b:2, why:"The past of です: “was”."},
            {t:"ではありませんでした", b:3, why:"ではありません + でした: “was not”."},
            {t:"じゃなかったです", b:3, why:"A conversational polite “was not”."}
          ]}
      ],
      apply:{intro:"Write in Japanese, using kana and any kanji you like. Keep your notes private unless you choose to share them.",
        tasks:[
          {t:"Write your own self-introduction", how:["Start with はじめまして。", "Say your name with です (no さん), and one more sentence with です about you: what you do, or where you are from (for example [学生]{がくせい}です or [会社員]{かいしゃいん}です).", "Close with よろしくおねがいします。", "Model: 「はじめまして。アナです。[会社員]{かいしゃいん}です。よろしくおねがいします。」", "Check yours. Don’t put さん after your own name. End each sentence with です. Use [私]{わたし}は no more than once."], write:"はじめまして。…です。…です。よろしくおねがいします。"},
          {t:"Five sentences about people and things you know", how:["Write five X は Y です sentences about people you know or things around you. Use names with さん, never あなた.", "Make one of them negative and one past.", "Model: 「ふみこさんは[大家]{おおや}さんです。」「トビーさんは[先生]{せんせい}じゃありません。」「[昨日]{きのう}は[雨]{あめ}でした。」", "Check yours. Put は after each topic and さん after other people’s names. Add nothing after ありません or でした."], write:"1… 2… 3… 4… 5…"},
          {t:"Record yourself (privately) reading your sentences", how:["Use any voice recorder on your phone or computer. Nobody else needs to hear it.", "Read your introduction and your sentences. Check that you read the particle は as わ.", "Listen back once and note one thing to improve."], write:"What I noticed when I listened back…"}
        ],
        proof:"A short self-introduction, five sentences with は and です (one negative, one past), and a private recording."},
      read:[
        {book:"taekim", where:"Basic Grammar, “Expressing state-of-being”", note:"X は Y だ/です and its negative and past forms (Tae Kim starts with the plain だ; this unit uses です)."},
        {book:"irodori", where:"Starter, topic “About Myself”, Lesson 3 “Nice to meet you.”", note:"Self-introductions with は and です, with audio."}
      ]},
    {id:"e3u2-l6",
      title:"Questions with か, and の for “my” and “Yến’s”",
      minutes:50,
      hook:{q:"Look at 「イエンさんは[学生]{がくせい}ですか。」 What does the か at the end do?", options:["It turns the sentence into a yes–no question", "It makes the sentence past", "It makes the sentence negative", "It means “or”"], answer:0, reveal:"**It turns the sentence into a question:** “Is Yến a student?” English changes the word order: “Yến is…” becomes “Is Yến…?”. Japanese keeps the order and adds か at the end. This lesson shows how to ask and answer, and how to join two nouns with の: イエンさんのかばん, “Yến’s bag”."},
      goals:[
        "Ask yes–no questions with か",
        "Answer with はい and いいえ, そうです and ちがいます, or a full sentence",
        "Hear the difference between か, ね and よ at the end of a sentence",
        "Join two nouns with の (my book, Yến’s bag, a Japanese teacher), and use の alone for “mine”"
      ],
      learn:[
        {h:"Questions with か",
          body:[
            "To ask a yes–no question, add the [[question-particle-ka|question particle か]] to the end of the sentence. The word order doesn’t change. In speech, your voice rises a little on か.",
            {ex:"まりやさんは[学生]{がくせい}です。 → まりやさんは[学生]{がくせい}ですか。\nMariya is a student. → Is Mariya a student?", label:"Statement to question"},
            "In standard writing, a sentence ending in か usually takes the normal period 。, because か already shows it’s a question. The question mark ？ is common in casual writing, messages and learner books.",
            {h:"Your turn 1"},
            "Turn each sentence into a yes–no question:",
            {ol:["ロドリゴさんはメキシコ[人]{じん}です。", "[明日]{あした}は[休]{やす}みです。", "[昨日]{きのう}は[雨]{あめ}でした。"]},
            "The answers are at the start of the next part."
          ]},
        {h:"Answering yes and no",
          body:[
            "**Answers to Your turn 1.** Add か and keep everything else: (1) ロドリゴさんはメキシコ[人]{じん}ですか。 (2) [明日]{あした}は[休]{やす}みですか。 (3) [昨日]{きのう}は[雨]{あめ}でしたか。",
            "To answer a question about a noun (“Is it X?”), you have two short options for each answer:",
            {table:[["", "Short answer", "Full answer"], ["Yes", "はい、そうです。", "はい、[学生]{がくせい}です。"], ["No", "いいえ、ちがいます。", "いいえ、[学生]{がくせい}じゃありません。"]]},
            "そうです (“that’s right”) and ちがいます (“that’s not right”) fit questions about nouns. For questions about verbs and adjectives, which come later in this unit, you answer with the verb or adjective itself.",
            "You can also put a [[question-word]] where the answer will go: 「お[仕事]{しごと}は[何]{なん}ですか。」「[医者]{いしゃ}です。」 (“What do you do?” “I’m a doctor.”). A later lesson in this unit adds more question words."
          ]},
        {h:"Your turn 2: answer as Yến",
          body:[
            "You are Yến, a student from Vietnam. Answer each question. For a “no”, add the right information.",
            {ol:["イエンさんは[学生]{がくせい}ですか。", "イエンさんは[先生]{せんせい}ですか。", "イエンさんはベトナム[人]{じん}ですか。"]},
            "The answers are at the start of the next part."
          ]},
        {h:"ね and よ: two more endings",
          body:[
            "**Answers to Your turn 2.** (1) はい、そうです。 (or はい、[学生]{がくせい}です。) (2) いいえ、ちがいます。[学生]{がくせい}です。 (or いいえ、[先生]{せんせい}じゃありません。) (3) はい、そうです。 (or はい、ベトナム[人]{じん}です。)",
            "か is one of several [[sentence-final-particle|sentence-final particles]]. Two others you will hear all the time: **ね** checks that the listener agrees (「いい[天気]{てんき}ですね。」 “Nice weather, isn’t it?”), and **よ** tells the listener something they may not know (「[明日]{あした}は[休]{やす}みですよ。」 “Tomorrow’s a day off, you know.”). Use よ lightly. Too much of it can sound pushy.",
            {table:[
                ["Ending", "What it does", "Example"],
                ["か", "asks a question", "[学生]{がくせい}ですか。 Are you a student?"],
                ["ね", "checks that the listener agrees, or shares a feeling", "いい[天気]{てんき}ですね。 Nice weather, isn’t it?"],
                ["よ", "tells the listener something new", "[明日]{あした}は[休]{やす}みですよ。 Tomorrow’s a day off, you know."]
              ]},
            "You will also hear two short replies all the time. **そうですか**, said with a falling voice, means “I see” or “Oh, really?”. It is not a real question: it shows that you heard something new. **そうですね** means “That’s right”, agreeing with what the other person said."
          ]},
        {h:"の: joining two nouns",
          body:[
            "The [[particle-no|particle の]] joins two nouns. The first noun tells you something about the second: who owns it, what kind it is, or where it belongs.",
            {table:[
                ["Japanese", "English", "What the first noun does"],
                ["[私]{わたし}の[本]{ほん}", "my book", "owner"],
                ["イエンさんのかばん", "Yến’s bag", "owner"],
                ["[日本語]{にほんご}の[先生]{せんせい}", "a teacher of Japanese", "what kind"],
                ["[大学]{だいがく}の[友]{とも}だち", "a friend from university", "where from"]
              ]},
            "The order is fixed: the describing noun comes **first**, the main noun last, as in English “Yến’s bag”, never like “the bag of Yến”. You can chain の: [私]{わたし}の[友]{とも}だちの[名前]{なまえ} means “my friend’s name”."
          ]},
        {h:"Dropping the second noun: “mine”, “Yến’s”",
          body:[
            "When the main noun is obvious, you can drop it and keep の, like English “mine” or “Yến’s”:",
            {ex:"「このかばんは[先生]{せんせい}のですか。」\n「はい、[私]{わたし}のです。」\n“Is this bag yours?” (literally “the teacher’s”) “Yes, it’s mine.”", label:"の without the second noun"},
            "(この means “this”; the next lesson teaches it.) Japanese often uses a title such as [先生]{せんせい} instead of “you” when speaking to a teacher, which is why the question says 「[先生]{せんせい}の」."
          ]},
        {h:"Your turn 3: write it with の",
          body:[
            "Write in Japanese:",
            {ol:["my name", "Toby’s umbrella (umbrella: かさ)", "a teacher of Japanese", "“It’s Mariya’s.” (an answer, without repeating the thing)"]},
            "The answers are at the start of the next part."
          ]},
        {h:"Check Your turn 3",
          body:[
            "**Answers to Your turn 3.** (1) [私]{わたし}の[名前]{なまえ} (2) トビーさんのかさ (3) [日本語]{にほんご}の[先生]{せんせい} (4) まりやさんのです。"
          ]},
        {h:"Putting it together: at the dinner table",
          body:[
            "Here is a short conversation at Kamome House. Mariya and Rodrigo are getting to know each other at dinner.",
            {ex:"まりや: 「ロドリゴさんはメキシコ[人]{じん}ですね。」\nロドリゴ: 「はい、そうです。まりやさんは[学生]{がくせい}ですか。」\nまりや: 「はい。[大学]{だいがく}の[二年生]{にねんせい}です。」\nロドリゴ: 「そうですか。[専攻]{せんこう}は[何]{なん}ですか。」\nまりや: 「[英語]{えいご}です。ロドリゴさんは？」\nロドリゴ: 「[私]{わたし}は[日本語]{にほんご}[学校]{がっこう}の[学生]{がくせい}です。」\n\nMariya: “You’re Mexican, right?” Rodrigo: “Yes, that’s right. Are you a student, Mariya?” Mariya: “Yes. I’m a second-year college student.” Rodrigo: “I see. What’s your major?” Mariya: “English. And you?” Rodrigo: “I’m a student at a Japanese language school.”", label:"A conversation"}
          ]},
        {h:"What the dinner conversation shows",
          body:[
            "Mariya already thinks Rodrigo is Mexican, so she checks with **ね**, and he agrees with **はい、そうです**. Rodrigo’s **そうですか** means “I see”, not a question. In 「[専攻]{せんこう}は[何]{なん}ですか」 the question word [何]{なん} (what) stands where the answer goes: 「[英語]{えいご}です」. ([専攻]{せんこう} means a major, the main subject you study.)",
            "「ロドリゴさんは？」 is a short way to ask “And you?”: the topic with は and a rising voice. Notice too the two uses of の: [大学]{だいがく}の[二年生]{にねんせい} (a second-year college student) and [日本語]{にほんご}[学校]{がっこう}の[学生]{がくせい} (a student of a Japanese language school)."
          ]},
        {h:"Common mistakes",
          body:[
            {table:[
                ["Mistake", "Better", "Why"],
                ["✗ ですかまりやさんは[学生]{がくせい}。", "まりやさんは[学生]{がくせい}ですか。", "か goes at the end, and the word order stays the same."],
                [
                  "✗ はい、[学生]{がくせい}じゃありません。 (to 「[学生]{がくせい}ですか」)",
                  "いいえ、[学生]{がくせい}じゃありません。",
                  "はい means “that’s right”; it can’t start a “no” answer here."
                ],
                ["✗ いいえ、そうです。", "いいえ、ちがいます。", "いいえ (no) and そうです (that’s right) contradict each other."],
                ["✗ かばんのイエンさん (for “Yến’s bag”)", "イエンさんのかばん", "The owner comes first."],
                ["✗ イエンさんかばん", "イエンさんのかばん", "Two nouns need の between them."],
                ["✗ よ at the end of every sentence", "Use よ for news only", "Too much よ can sound pushy."]
              ]}
          ]},
        {h:"Key words",
          body:[
            "Questions and answers are in the Codex: {{question-sentences}}. の is in {{japanese-sentence-basics}}.",
            {terms:["question-particle-ka", "question-word", "sentence-final-particle", "particle-no"]}
          ]}
      ],
      try:[
        {id:"e3u2-l1-x4",
          type:"mcq",
          q:"How do you turn 「イエンさんは[学生]{がくせい}です。」 into a question that asks whether Yến is a student?",
          options:[
            {t:"イエンさんは[学生]{がくせい}ですか。", ok:true, why:"Add か to the end. The word order stays the same."},
            {t:"ですかイエンさんは[学生]{がくせい}。", why:"です and か stay at the end of the sentence. Japanese doesn’t move words to make a question."},
            {t:"かイエンさんは[学生]{がくせい}です。", why:"か is a sentence-final particle: it goes at the end, after です."},
            {t:"イエンさんは[学生]{がくせい}かです。", why:"か comes after です, not before it."}
          ],
          after:2},
        {id:"e3u2-l6-x1",
          after:2,
          type:"type",
          q:"Type the particle that turns this sentence into a question: 「しょういちさんは[大家]{おおや}さんです＿＿。」 (“Is Shōichi-san the landlord?”)",
          answer:"か",
          hint:"It goes at the very end, after です.",
          hint2:"Type one kana: the particle that ends every polite question, as in ですか.",
          wrongs:[
            {v:"ですか", why:"です is already in the sentence. Type only the particle that comes after it."},
            {v:"ね", why:"ね checks that the listener agrees (“…isn’t he?”). To ask a real yes–no question, use か."},
            {v:"よ", why:"よ tells the listener something new. It doesn’t ask anything. Use か."}
          ],
          why:"か at the end turns a statement into a question, and the word order stays the same: しょういちさんは[大家]{おおや}さんですか。",
          book:"On paper: write the missing particle in the gap."},
        {id:"e3u2-l1-x5",
          type:"mcq",
          q:"A new roommate asks you 「イエンさんは[先生]{せんせい}ですか。」. You are Yến, and you are a student, not a teacher. Which answer is right?",
          options:[
            {t:"いいえ、[先生]{せんせい}じゃありません。[学生]{がくせい}です。", ok:true, why:"いいえ, then the negative, then the correct information."},
            {t:"はい、そうです。", why:"This means “Yes, that’s right”: you would be saying you are a teacher."},
            {t:"はい、[先生]{せんせい}じゃありません。", why:"はい means “that’s right”, so it can’t start a “no” answer to this question. Use いいえ."},
            {t:"いいえ、そうです。", why:"いいえ (no) and そうです (that’s right) contradict each other."}
          ],
          after:3},
        {id:"e3u2-l6-x2",
          after:3,
          type:"type",
          q:"Kaito asks Yến: 「イエンさんは[先生]{せんせい}ですか。」 Yến is a student, not a teacher. Type her short polite “no”: 「いいえ、＿＿。」",
          answer:"ちがいます",
          accept:["違います"],
          hint:"It means “that’s not right”.",
          hint2:"Use the ます form of ちがう (to be different). It is a polite way to say “no, that’s wrong”.",
          wrongs:[
            {v:"ちがいません", why:"ちがいません would mean “that isn’t wrong”, which agrees. Yến disagrees, so she uses the positive ます form of ちがう."},
            {v:"そうです", why:"そうです means “that’s right”. After いいえ it contradicts itself. The short “no” is ちがいます."},
            {v:"じゃありません", why:"じゃありません needs the noun in front of it: [先生]{せんせい}じゃありません. On its own, the short “no” is ちがいます."}
          ],
          why:"For a question about a noun, the short answers are はい、そうです (yes) and いいえ、ちがいます (no). Yến can then add 「[学生]{がくせい}です」.",
          book:"On paper: write the short answer in the gap."},
        {id:"e3u2-l6-x3",
          after:3,
          type:"mcq",
          say:"まりやさんは大学生ですか。",
          q:"Listen. What is the speaker doing?",
          options:[
            {t:"Asking whether Mariya is a university student", ok:true, why:"You heard 「まりやさんは[大学生]{だいがくせい}ですか。」 The か at the end makes it a question. [大学生]{だいがくせい} means a university student."},
            {t:"Saying that Mariya is a university student", why:"Listen to the very end: ですか. The か makes it a question, not a statement."},
            {t:"Asking who Mariya is", why:"“Who” would need a question word, だれ. This is a yes–no question with か."},
            {t:"Saying that Mariya was a university student", why:"The sentence uses です, not でした, so it is about now. And the か makes it a question."}
          ],
          book:"In the app you hear: 「まりやさんは[大学生]{だいがくせい}ですか。」 What is the speaker doing?"},
        {id:"e3u2-l1-x7",
          type:"spot",
          q:"Mariya is at the bus stop, waiting for a new roommate she hasn’t met. Tap the lines with **a mistake**.",
          ask:"has a mistake",
          parts:[
            "Mariya: ",
            {t:"「すみません、ゴーさんですか。」", flag:false, why:"Correct. A polite yes–no question: name + さん + ですか."},
            "\nRodrigo: ",
            {t:"「いいえ、ちがいます。」", flag:false, why:"Correct. The short polite “no” to a question about a noun."},
            " ",
            {t:"「ロドリゴさんです。」", flag:true, why:"Rodrigo is talking about himself, so no さん: 「ロドリゴです。」"},
            "\nMariya: ",
            {t:"「ロドリゴさんは[会社員]{かいしゃいん}ですか。」", flag:false, why:"Correct. Mariya uses Rodrigo’s name with さん instead of あなた, which is natural."},
            "\nRodrigo: ",
            {t:"「いいえ、[会社員]{かいしゃいん}ではありませんです。」", flag:true, why:"ありません is already polite, so です is not added: 「[会社員]{かいしゃいん}ではありません。」"},
            " ",
            {t:"「[学生]{がくせい}です。」", flag:false, why:"Correct: “I’m a student.” The topic (I) is clear, so it is left out."}
          ],
          after:3},
        {id:"e3u2-l6-x4",
          after:3,
          type:"mcq",
          say:"あしたは休みですよ。",
          q:"Listen to the ending. What is the speaker doing?",
          options:[
            {t:"Telling you something you may not know: tomorrow is a day off", ok:true, why:"You heard 「あしたは[休]{やす}みですよ。」 よ at the end tells the listener something new."},
            {t:"Asking whether tomorrow is a day off", why:"A question would end in か. This one ends in よ, which tells, not asks."},
            {t:"Checking that you agree tomorrow is a day off", why:"Checking agreement is ね. This sentence ends in よ."},
            {t:"Saying that yesterday was a day off", why:"The sentence starts with あした (tomorrow) and uses です, not でした."}
          ],
          book:"In the app you hear: 「あしたは[休]{やす}みですよ。」 What is the speaker doing?"},
        {id:"e3u2-l1-x6",
          type:"match",
          q:"Match each phrase with の to its meaning.",
          pairs:[
            ["[先生]{せんせい}の[本]{ほん}", "the teacher’s book", "The owner ([先生]{せんせい}) comes first, the thing owned ([本]{ほん}) last."],
            ["[日本語]{にほんご}の[先生]{せんせい}", "a teacher of Japanese", "Here の shows what kind of teacher: one who teaches Japanese."],
            ["[友]{とも}だちのかさ", "a friend’s umbrella", "[友]{とも}だち owns the かさ (umbrella)."],
            ["[私]{わたし}の[名前]{なまえ}", "my name", "[私]{わたし}の is “my”: [私]{わたし} (I) + の."],
            ["[大学]{だいがく}の[友]{とも}だち", "a friend from university", "の shows where the friend belongs: from university."]
          ],
          after:9},
        {id:"e3u2-l1-x9",
          type:"type",
          q:"Type the particle that joins the two nouns to make “Yến’s bag”: イエンさん＿＿かばん",
          answer:"の",
          wrongs:[{v:"は", why:"は marks the topic of a sentence. To show that one noun owns or describes another, join them with の."}],
          why:"の joins two nouns, with the owner first: イエンさんのかばん, “Yến’s bag”.",
          after:9,
          hint:"Which particle joins two nouns, with the owner first?",
          hint2:"Type one kana: the particle in わたしのなまえ (my name). The owner comes before it.",
          book:"On paper: write the missing particle in the gap."},
        {id:"e3u2-l6-x5",
          after:9,
          type:"order",
          q:"Put the pieces in order to ask “What is the name of Rodrigo’s friend?”",
          items:[
            {t:"ロドリゴさんの", why:"The owner comes first: Rodrigo’s…"},
            {t:"[友]{とも}だちの", why:"…friend’s… Each の joins a noun to the next one."},
            {t:"[名前]{なまえ}は", why:"The name is the topic of the question, so it takes は."},
            {t:"[何]{なん}ですか", why:"The question word goes where the answer will go, and か closes the question."}
          ]}
      ],
      apply:{intro:"Write in Japanese, about people and things you know. Short, true sentences are the best practice.",
        tasks:[
          {t:"Questions and answers", how:["Write three yes–no questions about people you know: name + さん + は + … + ですか.", "Answer each one. Make at least one answer “no”, and add the right information.", "Model: 「ふみこさんは[学生]{がくせい}ですか。」「いいえ、ちがいます。[大家]{おおや}さんです。」", "Check yours. Each question ends in か. はい goes with そうです, and いいえ goes with ちがいます or a negative. Use names with さん instead of あなた."], write:"Question 1… Answer… Question 2… Answer… Question 3… Answer…"},
          {t:"Things and their owners", how:["Write five phrases with の about things around you: whose they are, or what kind they are.", "Model: [私]{わたし}のスマホ · [友]{とも}だちの[名前]{なまえ} · [日本語]{にほんご}の[本]{ほん}", "Check yours. The owner or the describing noun comes first, and there is one の between each pair of nouns."], write:"1… 2… 3… 4… 5…"},
          {t:"ね and よ", how:["Write two short sentences with ね (things the listener knows too) and one with よ (news for the listener).", "Model: 「いい[天気]{てんき}ですね。」「[今日]{きょう}は[休]{やす}みですね。」「[明日]{あした}はテストですよ。」", "Read them aloud. Let your voice go up a little on ね."], write:"…ね。 …ね。 …よ。"}
        ],
        proof:"Three questions with answers, five phrases with の, and three sentences with ね and よ."},
      read:[{book:"taekim", where:"Basic Grammar, “Noun-related Particles”", note:"の for possession and linking nouns."}]},
    {id:"e3u2-l2",
      title:"これ, それ, あれ: pointing at things and places",
      minutes:50,
      hook:{q:"Rodrigo finds an odd tool in a kitchen drawer and holds it up. He asks you 「これは[何]{なん}ですか。」 (“What is this?”). The tool is near him, not you. How do you begin your answer?", options:["これは…", "それは…", "あれは…", "どれは…"], answer:1, reveal:"**それは…** Rodrigo says これ because the tool is near him. From where you stand, it is near the listener, so you say それ: 「それはおろし[金]{がね}です。」 (“That’s a grater.”) Japanese pointing words depend on who the thing is close to. They change as the speaker changes. This lesson maps all of them."},
      goals:[
        "Choose これ, それ or あれ by who the thing is close to, and ask “which one?” with どれ",
        "Tell これ (stands alone) from この (needs a noun)",
        "Point to places with ここ, そこ, あそこ and ask “where?” with どこ",
        "Point to people politely with この[人]{ひと} and introduce someone with こちら"
      ],
      learn:[
        {h:"Three distances: こ, そ, あ, and ど for questions",
          body:[
            {lead:"English has two pointing words, “this” and “that”. Japanese has three, and the choice depends on who the thing is close to."},
            {table:[
                ["Word", "Meaning", "Close to…"],
                ["これ", "this one", "the speaker (me)"],
                ["それ", "that one", "the listener (you)"],
                ["あれ", "that one over there", "neither of us"],
                ["どれ", "which one?", "(question)"]
              ]},
            "These words start with こ, そ, あ and ど, and the same four sounds build whole families of pointing words. Teachers call them the [[ko-so-a-do|こそあど]] words. Once you know the pattern, you can guess the meaning of new members.",
            "Sometimes you and the listener stand **side by side**, looking at the same things. Then the rule shifts a little. これ is for things near both of you. それ is for things a little away. あれ is for things far away.",
            {fig:"<svg viewBox=\"0 0 340 332\"><text x=\"170\" y=\"18\" text-anchor=\"middle\">Who is it close to?</text><rect class=\"d-gold\" x=\"8\" y=\"30\" width=\"324\" height=\"70\" rx=\"10\" stroke-width=\"2\"/><text x=\"170\" y=\"60\" text-anchor=\"middle\">あれ・あの・あそこ</text><text class=\"s\" x=\"170\" y=\"84\" text-anchor=\"middle\">far from both of us</text><rect class=\"d-lup\" x=\"8\" y=\"112\" width=\"158\" height=\"150\" rx=\"10\" stroke-width=\"2\"/><text x=\"87\" y=\"136\" text-anchor=\"middle\">これ・この・ここ</text><text class=\"s\" x=\"87\" y=\"156\" text-anchor=\"middle\">near me</text><circle class=\"d-ink\" cx=\"87\" cy=\"190\" r=\"13\" stroke-width=\"2\" fill=\"none\"/><path class=\"d-ink\" d=\"M70 236 Q87 204 104 236\" stroke-width=\"2\" fill=\"none\"/><text class=\"s\" x=\"87\" y=\"252\" text-anchor=\"middle\">me (speaker)</text><rect class=\"d-sage\" x=\"174\" y=\"112\" width=\"158\" height=\"150\" rx=\"10\" stroke-width=\"2\"/><text x=\"253\" y=\"136\" text-anchor=\"middle\">それ・その・そこ</text><text class=\"s\" x=\"253\" y=\"156\" text-anchor=\"middle\">near you</text><circle class=\"d-ink\" cx=\"253\" cy=\"190\" r=\"13\" stroke-width=\"2\" fill=\"none\"/><path class=\"d-ink\" d=\"M236 236 Q253 204 270 236\" stroke-width=\"2\" fill=\"none\"/><text class=\"s\" x=\"253\" y=\"252\" text-anchor=\"middle\">you (listener)</text><rect class=\"d-panel\" x=\"8\" y=\"274\" width=\"324\" height=\"50\" rx=\"10\" stroke-width=\"1.5\"/><text x=\"170\" y=\"296\" text-anchor=\"middle\">どれ・どの・どこ</text><text class=\"s\" x=\"170\" y=\"314\" text-anchor=\"middle\">questions: which one? which? where?</text></svg>", alt:"A diagram with three zones. Near the speaker: これ, この, ここ. Near the listener: それ, その, そこ. Far from both, at the top: あれ, あの, あそこ. At the bottom, the question words どれ, どの, どこ.", cap:"こ is near me, そ is near you, あ is far from both of us, and ど asks."},
            {h:"Your turn 1"},
            "You are the speaker. Write これ, それ or あれ for each thing:",
            {ol:["the phone in your hand", "the cup in front of your friend, across the table from you", "a mountain far away from both of you", "the bag your friend is holding up to show you"]},
            "The answers are at the start of the next part."
          ]},
        {h:"Check Your turn 1",
          body:[
            "**Answers to Your turn 1.** (1) これ (2) それ (3) あれ (4) それ. What counts is who the thing is close to."
          ]},
        {h:"これ or この?",
          body:[
            "これ, それ, あれ and どれ **stand alone**. They are like nouns: 「これは[本]{ほん}です。」 (“This is a book.”).",
            "この, その, あの and どの **must have a noun after them**. They work like “this book”, “that umbrella”:",
            {table:[
                ["Stands alone", "Needs a noun", "Example with a noun"],
                ["これ", "この", "この[本]{ほん}は[私]{わたし}のです。 (This book is mine.)"],
                ["それ", "その", "そのかさはイエンさんのですか。 (Is that umbrella Yến’s?)"],
                ["あれ", "あの", "あの[人]{ひと}はさとうさんです。 (That person is Mr. Satō.)"],
                ["どれ", "どの", "どの[本]{ほん}ですか。 (Which book is it?)"]
              ]},
            "So 「✗ これ[本]{ほん}」 and 「✗ このは…」 are both wrong. A quick test: if a noun follows, use the の-word; if not, use the れ-word."
          ]},
        {h:"Who is holding it? And pointing at people",
          body:[
            {ex:"A (holding a cup): 「これは[日本]{にほん}のお[茶]{ちゃ}です。」\nB: 「そのお[茶]{ちゃ}はおいしいですか。」\nA: “This is Japanese tea.” B: “Is that tea nice?”", label:"The speaker changes, so the word changes"},
            {warn:"Don’t point at people with これ, それ or あれ: it sounds rude, as if the person were a thing. Use この[人]{ひと}, その[人]{ひと}, あの[人]{ひと}. In polite situations, [方]{かた} replaces [人]{ひと}: あの[方]{かた}. To introduce someone, say こちらは…です: 「こちらはさとうさんです。」 (“This is Mr. Satō.”)."}
          ]},
        {h:"Your turn 2: choose これ or この",
          body:[
            "Fill each gap with a word from the これ family or the この family:",
            {ol:["「＿＿は[本]{ほん}です。」 (a book in your hand)", "「＿＿[本]{ほん}は[私]{わたし}のです。」 (the same book)", "「＿＿かさはトビーさんのですか。」 (an umbrella next to the person you are talking to)", "「＿＿はまりやさんのかばんです。」 (a bag far from both of you)"]},
            "The answers are at the start of the next part."
          ]},
        {h:"Check Your turn 2",
          body:[
            "**Answers to Your turn 2.** (1) これ (2) この (3) その (4) あれ. Sentences 2 and 3 have a noun after the gap, so they need the この family."
          ]},
        {h:"Places: ここ, そこ, あそこ, どこ",
          body:[
            "The same pattern gives four place words:",
            {table:[
                ["Word", "Meaning"],
                ["ここ", "here (near me)"],
                ["そこ", "there (near you)"],
                ["あそこ", "over there (far from both of us)"],
                ["どこ", "where?"]
              ]},
            {ex:"「すみません、トイレはどこですか。」\n「あそこです。」\n“Excuse me, where’s the restroom?” “It’s over there.”", label:"Asking the way"},
            {ex:"「[駅]{えき}はどこですか。」\n「あの[銀行]{ぎんこう}の[隣]{となり}です。」\n“Where is the station?” “It’s next to that bank over there.”", label:"Another answer"},
            "The pattern X は どこですか (“Where is X?”) is one of the most useful in the language. Put the place you’re looking for before は, and listen for ここ, そこ or あそこ in the answer.",
            "You will also hear こちら, そちら, あちら and どちら. They are politer words for direction and place, and store staff use them all the time: 「こちらへどうぞ。」 (“This way, please.”)."
          ]},
        {h:"Your turn 3: ask and say where",
          body:[
            "Write in Japanese:",
            {ol:["“Where is the bank?” (bank: [銀行]{ぎんこう})", "“It’s over there.”", "“The restroom is here.”"]},
            "The answers are at the start of the next part."
          ]},
        {h:"Putting it together: at a lost-and-found counter",
          body:[
            "**Answers to Your turn 3.** (1) [銀行]{ぎんこう}はどこですか。 (2) あそこです。 (3) トイレはここです。",
            "Here is a short conversation that uses almost everything in this lesson. Yến has lost her umbrella at a station and goes to the lost-and-found counter. The staff member shows her several umbrellas on a shelf behind the counter.",
            {ex:"[係]{かかり}の[人]{ひと}: 「お[客]{きゃく}さまのかさはどれですか。」\nイエン: 「あれです。あの[青]{あお}いかさです。」\n[係]{かかり}の[人]{ひと}: 「これですか。」 (holding it up)\nイエン: 「はい、それです。」\n[係]{かかり}の[人]{ひと}: 「お[名前]{なまえ}は？」\nイエン: 「ゴーです。ゴー・ハイ・イエンです。」\n\nStaff: “Which one is your umbrella?” Yến: “That one over there. That blue umbrella.” Staff: “This one?” Yến: “Yes, that one.” Staff: “Your name?” Yến: “Ngô. Ngô Hải Yến.”", label:"A conversation"},
            "Follow the pointing words. While the umbrella is on the far shelf, Yến says **あれ** and **あの** + noun. When the staff member picks it up, it is near the speaker, so she says **これ**, and Yến, looking at it in the other person’s hand, answers **それ**. The umbrella hasn’t moved far, but the speaker has changed.",
            "Notice also that どれ asks “which one” among several umbrellas, and that the staff member says お[客]{きゃく}さま (a very polite word for a customer) instead of “you”. 「お[名前]{なまえ}は？」 leaves out the end of the question (です and か). Staff often use this short form. The お before [名前]{なまえ} makes it polite, because it is the other person’s name. ([係]{かかり}の[人]{ひと} means “the person in charge”.)"
          ]},
        {h:"Common mistakes",
          body:[
            {table:[
                ["Mistake", "Better", "Why"],
                ["✗ これ[本]{ほん}は[私]{わたし}のです。", "この[本]{ほん}は[私]{わたし}のです。", "A noun follows, so use この."],
                ["✗ このは[本]{ほん}です。", "これは[本]{ほん}です。", "No noun follows, so use これ."],
                ["✗ (pointing at a person) あれはさとうさんです。", "あの[人]{ひと}はさとうさんです。", "Pointing at people with あれ is rude."],
                ["✗ (about a thing in the other person’s hand) これは…", "それは…", "The thing is near the listener."],
                ["✗ トイレはあれです。", "トイレはあそこです。", "For a place, use あそこ. あれ points to a thing."],
                ["✗ どこですか。 (for “which one?”)", "どれですか。", "どこ asks about places; どれ asks which thing."]
              ]}
          ]},
        {h:"Key words", body:["More examples of every pointing word are in the Codex: {{question-sentences}}.", {terms:["ko-so-a-do"]}]}
      ],
      try:[
        {id:"e3u2-l2-x1",
          type:"mcq",
          q:"Yến and Mariya are standing together, looking at a tall building in the distance. Yến asks Mariya about it: 「＿＿は[何]{なん}ですか。」 Which word fills the blank?",
          options:[
            {t:"あれ", ok:true, why:"The building is far from both of them: あれ, “that one over there”."},
            {t:"これ", why:"これ is for things close to the speaker. The building is far away."},
            {t:"それ", why:"それ is for things near the listener, or a little away when you stand side by side. A distant building is あれ."},
            {t:"あの", why:"あの needs a noun after it (あのビル). Before は on its own, use あれ."}
          ],
          after:4},
        {id:"e3u2-l2-x2",
          type:"mcq",
          q:"In a store, the assistant is holding up a bag to show you. You ask the price: 「＿＿かばんはいくらですか。」",
          options:[
            {t:"その", ok:true, why:"The bag is near the listener (the assistant), and a noun (かばん) follows, so その."},
            {t:"この", why:"この is for things near you, the speaker. The bag is in the assistant’s hands."},
            {t:"それ", why:"The distance is right, but それ stands alone. Before the noun かばん you need その."},
            {t:"どの", why:"どの asks “which bag?”. You already know which bag you mean."}
          ],
          after:7},
        {id:"e3u2-l2-x10",
          type:"type",
          q:"Cheska holds up a book she has just bought. Type the missing word: 「＿＿[本]{ほん}は[私]{わたし}のです。」 (“This book is mine.”)",
          answer:"この",
          wrongs:[
            {v:"これ", why:"これ stands alone. A noun ([本]{ほん}) follows, so you need この: この[本]{ほん}."},
            {v:"その", why:"その is for things near the listener. The book is in Cheska’s own hand, so it is この."}
          ],
          why:"The book is near the speaker and a noun follows, so この: この[本]{ほん}は[私]{わたし}のです.",
          after:7,
          hint:"A noun follows the gap, so you need the form that comes before a noun.",
          hint2:"これ stands alone. Before a noun, use its partner that ends in の.",
          book:"On paper: write the missing word in the gap."},
        {id:"e3u2-l2-x11",
          after:7,
          type:"mcq",
          say:"それはトビーさんのかさです。",
          q:"Listen. Mariya tells you whose umbrella it is. Where is the umbrella?",
          options:[
            {t:"Near you, the listener", ok:true, why:"You heard 「それはトビーさんのかさです。」 それ points to something near the listener."},
            {t:"Near Mariya, the speaker", why:"Something near the speaker is これ. Mariya said それ."},
            {t:"Far from both of you", why:"Something far from both people is あれ. Mariya said それ."},
            {t:"Mariya is asking where it is.", why:"There is no か and no どこ, so it is a statement: “That’s Toby’s umbrella.”"}
          ],
          book:"In the app you hear: 「それはトビーさんのかさです。」 Where is the umbrella?"},
        {id:"e3u2-l2-x7",
          type:"spot",
          q:"Cheska is buying tea. The tin of tea is on the counter right in front of the salesclerk, an arm’s length from Cheska. (いくら means “how much”.) Tap the pointing words that are **wrong**.",
          ask:"is wrong",
          parts:[
            "Cheska: 「すみません、",
            {t:"それ", flag:false, why:"Correct. The tea is near the listener (the assistant), so Cheska says それ."},
            "は[何]{なん}ですか。」\nAssistant: 「",
            {t:"これ", flag:false, why:"Correct. For the assistant, the tea is close to her, the speaker: これ."},
            "ですか。[日本]{にほん}のお[茶]{ちゃ}です。」\nCheska: 「",
            {t:"これ", flag:true, why:"Wrong. The tea is still near the assistant, the listener, so Cheska should say それ: 「それはいくらですか。」"},
            "はいくらですか。」\nAssistant: 「",
            {t:"この", flag:false, why:"Correct. The tea is near the assistant, and a noun (お[茶]{ちゃ}) follows, so この."},
            "お[茶]{ちゃ}は[八百円]{はっぴゃくえん}です。」\nCheska: 「じゃ、",
            {t:"その", flag:true, why:"Wrong. その must have a noun after it. On its own, Cheska should say それ: 「じゃ、それをください。」 (“Then I’ll take that, please.”)"},
            "をください。」"
          ],
          after:7},
        {id:"e3u2-l2-x6",
          type:"order",
          q:"Put the pieces in order to ask “Where is the station?”",
          items:[
            {t:"[駅]{えき}", why:"The place you are asking about is the topic, so it comes first."},
            {t:"は", why:"は marks [駅]{えき} as the topic."},
            {t:"どこ", why:"The question word stands where the answer will go (ここ, そこ or あそこ)."},
            {t:"ですか", why:"です + the question particle か close the sentence."}
          ],
          after:8},
        {id:"e3u2-l2-x8",
          type:"type",
          q:"Rodrigo is at a station and needs to find the restroom. Type the missing question word: 「すみません、トイレは＿＿ですか。」 (“Excuse me, where is the restroom?”)",
          answer:["どこ", "どちら"],
          wrongs:[
            {v:"どれ", why:"どれ asks “which one?” among several things. For a place, ask with どこ."},
            {v:"なん", why:"[何]{なん} asks “what?”. To ask where something is, use どこ."}
          ],
          why:"どこ is the ど-word for places. X はどこですか is the pattern for “Where is X?”, and the answer often uses ここ, そこ or あそこ. どちら, the politer word, is also correct here.",
          after:8,
          hint:"Which ど-word asks about places?",
          hint2:"Use the ど-word from the ここ, そこ, あそこ family: it asks “where?”.",
          book:"On paper: write the missing question word in the gap."},
        {id:"e3u2-l2-x13",
          after:8,
          type:"type",
          q:"Your friend asks 「トイレはどこですか。」 The restroom door is right next to you, the speaker. Type the place word for your answer: 「＿＿です。」",
          answer:"ここ",
          hint:"It is the こ-word for places.",
          hint2:"The restroom is near you, the speaker, so use the こ-word for places, from ここ, そこ, あそこ.",
          wrongs:[
            {v:"そこ", why:"そこ is a place near the listener. The restroom is next to you, the speaker."},
            {v:"これ", why:"これ points to a thing. For a place, use ここ."},
            {v:"あそこ", why:"あそこ is over there, far from both of you. The restroom is right next to you."}
          ],
          why:"ここ is the place near the speaker: 「ここです。」, “It’s here.”",
          book:"On paper: write the place word in the gap."},
        {id:"e3u2-l2-x12",
          after:8,
          type:"mcq",
          say:"トイレはあそこです。",
          q:"Listen. A member of staff answers your question. Where is the restroom?",
          options:[
            {t:"Over there, away from both of you", ok:true, why:"You heard 「トイレはあそこです。」 あそこ is a place far from both the speaker and the listener."},
            {t:"Right here, next to the speaker", why:"That would be ここ. The answer was あそこ."},
            {t:"Near you, the listener", why:"That would be そこ. The answer was あそこ."},
            {t:"The staff member doesn’t know.", why:"The answer is a full sentence with a place word: あそこです, “It’s over there.”"}
          ],
          book:"In the app you hear: 「トイレはあそこです。」 Where is the restroom?"},
        {id:"e3u2-l2-x14",
          after:8,
          type:"match",
          q:"Match each word to its meaning.",
          pairs:[
            ["ここ", "here, near me", "The こ-word for places: near the speaker."],
            ["そこ", "there, near you", "The そ-word for places: near the listener."],
            ["あそこ", "over there", "The あ-word for places: far from both people."],
            ["どこ", "where?", "The ど-word asks the question."],
            ["こちら", "this way (polite)", "A politer word for direction, used by store staff: こちらへどうぞ."]
          ]}
      ],
      apply:{intro:"Use the things around you. You can do these tasks anywhere: at home, at work or on a walk.",
        tasks:[
          {t:"Label five things around you", how:["Pick five things: some within reach, one across the room, one you can see through a window.", "For each, write a sentence with これ, それ or あれ. Imagine a friend sitting across from you.", "Rewrite two of them with この, その or あの and a noun.", "Model: 「これはスマホです。」「それはかさです。」「あれは[山]{やま}です。」「この[本]{ほん}は[私]{わたし}のです。」", "Check yours. これ・それ・あれ stand alone before は. この・その・あの always have a noun after them. Each word fits how far the thing is from you and from your friend."], write:"これは…です。それは…です。あれは…です。この…は…です。"},
          {t:"Ask about places", how:["Write three questions with X はどこですか about places you know: a station, a store, the restroom.", "Write an answer for each with ここ, そこ or あそこ.", "Model: 「すみません、[駅]{えき}はどこですか。」「あそこです。」", "Check yours. The place you ask about comes first, with は. どこ stands where the answer goes."], write:"…はどこですか。—…です。"}
        ],
        proof:"Five labeled things (three with これ・それ・あれ and two with この・その・あの + noun), and three where-questions with answers."},
      read:[
        {book:"irodori", where:"Starter, topic “Homes and Workplaces”, Lesson 8 “Where is Yamada-san?”", note:"Asking where people and things are, with audio."}
      ]},
    {id:"e3u2-l7",
      title:"Question words, and a first look at は and が",
      minutes:55,
      hook:{q:"How do you ask “Who is that person?”", options:["「だれはあの[人]{ひと}ですか。」", "「あの[人]{ひと}はだれですか。」", "「あの[人]{ひと}は[何]{なん}ですか。」", "「あれはだれですか。」"], answer:1, reveal:"**「あの[人]{ひと}はだれですか。」** The question word だれ (who) goes where the answer will go: 「あの[人]{ひと}はさとうさんです。」 English moves “who” to the front; Japanese doesn’t. [何]{なん} asks about things, and あれ for a person sounds rude. This lesson covers the common question words. It also starts on a famous puzzle: when to use は and when to use が."},
      goals:[
        "Ask questions with [何]{なん}, だれ, どこ, いつ, どれ, どの and いくら, with the question word where the answer goes",
        "Read 何 as なん or なに, and use どなた as a politer だれ",
        "Use が after a question word and in its answer, and は for a known topic",
        "Ask whose something is with だれの"
      ],
      learn:[
        {h:"Question words go where the answer goes",
          body:[
            "A [[question-word]] goes exactly where the answer will go. You don’t move it to the front as English does:",
            {ex:"「それは[何]{なん}ですか。」 → 「これは[辞書]{じしょ}です。」\n“What is that?” → “This is a dictionary.”", label:"The answer fills the same slot"}
          ]},
        {h:"Six common question words",
          body:[
            {table:[
                ["Question word", "Meaning", "Example"],
                ["[何]{なん} / [何]{なに}", "what", "それは[何]{なん}ですか。"],
                ["だれ", "who", "あの[人]{ひと}はだれですか。"],
                ["どこ", "where", "[駅]{えき}はどこですか。"],
                ["いつ", "when", "テストはいつですか。"],
                ["どれ", "which one (of three or more)", "イエンさんのかさはどれですか。"],
                ["どの + noun", "which (noun)", "どの[人]{ひと}ですか。"],
                ["いくら", "how much (price)", "このかさはいくらですか。"]
              ]}
          ]},
        {h:"Your turn 1: ask the question",
          body:[
            "Write the question that gets each answer:",
            {ol:["「[駅]{えき}はあそこです。」", "「パーティーは[土曜日]{どようび}です。」 (Saturday)", "「それは[辞書]{じしょ}です。」 (a dictionary)", "「このかさは[千円]{せんえん}です。」 (1,000 yen)"]},
            "The answers are at the start of the next part."
          ]},
        {h:"なん or なに? And だれ, どなた and いくら",
          body:[
            "**Answers to Your turn 1.** (1) [駅]{えき}はどこですか。 (2) パーティーはいつですか。 (3) これは[何]{なん}ですか。 The answer says それ, so the dictionary is near the person asking, who says これ. (4) このかさはいくらですか。",
            "[何]{なん} or [何]{なに}? Before です and の, it is read なん: [何]{なん}ですか, [何]{なん}の[本]{ほん}ですか (“What kind of book is it?”). Before particles such as を and が, it is usually read なに: [何]{なに}を[食]{た}べますか (“What will you eat?”: verbs come later in this unit).",
            "だれ has a politer partner, どなた, used by staff and in formal situations: 「どなたですか。」 (“Who is it, please?”).",
            "Prices use いくら and [円]{えん} (yen): 「このかさはいくらですか。」「[八百円]{はっぴゃくえん}です。」 (“How much is this umbrella?” “It’s 800 yen.”). Unit 3 teaches numbers and their sound changes.",
            {h:"Your turn 2"},
            "The reading of 何 is left off below on purpose. Write なん or なに for each one:",
            {ol:["それは何ですか。", "何の[本]{ほん}ですか。", "何を[買]{か}いますか。 (What will you buy?)"]},
            "The answers are at the start of the next part."
          ]},
        {h:"は and が: a gentle first look",
          body:[
            "**Answers to Your turn 2.** (1) なん, before です. (2) なん, before の. (3) なに, before を.",
            "Japanese has two particles that can come after the “who” or “what” of a sentence: は and が. Learners worry about them for years, so here is a gentle start, enough for N5. You will add more uses later.",
            "**は marks the topic**: something already in the conversation, which you now say something about. **が marks the** [[subject-marker|subject]] when that subject is the new or important information. It is the thing that answers “who?” or “which?”.",
            {h:"Rule 1: a question word as the subject takes が"},
            "A question word is new information by definition, so it can’t be a topic. It takes が, never は:",
            {ex:"「どれがイエンさんのかさですか。」\n「あれがイエンさんのかさです。」\n“Which one is Yến’s umbrella?” “That one over there is Yến’s umbrella.”", label:"が after どれ, and in the answer"},
            "「✗ どれはイエンさんのかさですか」 is wrong. And notice the answer: the word that answers the question word takes が too, because it is the new information.",
            {h:"Rule 2: for a known topic, use は"},
            "When the person or thing is already known and you are adding information about it, use は:",
            {table:[
                ["Sentence", "What it answers"],
                ["ふみこさんは[大家]{おおや}さんです。", "“What about Fumiko-san?” She is the landlady."],
                ["ふみこさんが[大家]{おおや}さんです。", "“Who is the landlady?” Fumiko-san is (she’s the one)."]
              ]},
            "The two sentences have the same words but answer different questions. With は, the new part comes after は. With が, the new part comes before が.",
            "You will meet が again later in this unit, with あります and います and with [好]{す}き, “to like”. For the whole picture so far, see {{particles-wa-ga}}.",
            {tip:"Can’t decide? Ask yourself which word is the new information. If it comes **before** the particle, use が. If the new information comes **after** the particle, use は."}
          ]},
        {h:"Your turn 3: は or が?",
          body:[
            "Fill each gap with は or が:",
            {ol:["「だれ＿[先生]{せんせい}ですか。」", "Someone asks, “What about Mr. Satō?” 「さとうさん＿[学生]{がくせい}でした。」 (“Mr. Satō was a student.”)", "「どれがトビーさんのかさですか。」「これ＿トビーさんのかさです。」", "「トイレ＿どこですか。」"]},
            "The answers are at the start of the next part."
          ]},
        {h:"Putting it together: whose shoes?",
          body:[
            "**Answers to Your turn 3.** (1) が: だれ is a question word. (2) は: Mr. Satō is already the topic, and the new part comes after は. (3) が: これ answers the question word どれ. (4) は: the restroom is the topic; the question word どこ comes after it.",
            "In Japanese homes, people take off their shoes at the entrance, so shoes pile up. Rodrigo is tidying the shoes at Kamome House. He is holding a pair, and Toby is standing beside him.",
            {ex:"ロドリゴ: 「トビーさん、これはだれのくつですか。」\nトビー: 「それはかいとさんのです。」\nロドリゴ: 「じゃあ、どれがチェスカさんのくつですか。」\nトビー: 「あれがチェスカさんのです。」\nロドリゴ: 「そうですか。ありがとうございます。」\n\nRodrigo: “Toby, whose shoes are these?” Toby: “Those are Kaito’s.” Rodrigo: “Then which ones are Cheska’s shoes?” Toby: “Those over there are Cheska’s.” Rodrigo: “I see. Thank you.”", label:"A conversation"},
            "**だれの** means “whose”: だれ (who) + の. The answer uses の without the noun: かいとさんの, “Kaito’s”.",
            "Rodrigo says **これ** because he is holding the shoes. Toby answers **それ**, because for him they are near the listener. Then どれ asks “which ones?”, and because it is a question word, it takes **が**. Toby’s answer, あれ, takes **が** too: it is the new information. じゃあ means “then” or “well, in that case”."
          ]},
        {h:"Common mistakes",
          body:[
            {table:[
                ["Mistake", "Better", "Why"],
                ["✗ [何]{なに}ですか。", "[何]{なん}ですか。", "Before です, 何 is read なん."],
                ["✗ だれは[先生]{せんせい}ですか。", "だれが[先生]{せんせい}ですか。", "A question word as the subject takes が."],
                ["✗ どこは[駅]{えき}ですか。", "[駅]{えき}はどこですか。", "The place you ask about is the topic; どこ goes where the answer goes."],
                ["✗ これはだれですか。 (about a thing)", "これは[何]{なん}ですか。", "だれ asks about people; [何]{なん} asks about things."],
                ["✗ だれくつですか。", "だれのくつですか。", "“Whose” needs の: だれの."]
              ]}
          ]},
        {h:"Key words",
          body:[
            "The Codex has more on both topics: {{question-sentences}} and {{particles-wa-ga}}.",
            {terms:["question-word", "topic-marker", "subject-marker"]}
          ]}
      ],
      try:[
        {id:"e3u2-l7-x1",
          after:3,
          type:"type",
          q:"Type the question word: 「あの[人]{ひと}は＿＿ですか。」「さとうさんです。」",
          answer:["だれ", "どなた"],
          accept:["誰"],
          hint:"The answer is a person’s name.",
          hint2:"Use the question word for people (“who?”), not the one for things (なに) or for choices (どれ).",
          wrongs:[
            {v:"なに", why:"[何]{なに} asks about things. The answer is a person, so ask with だれ."},
            {v:"なん", why:"[何]{なん} asks about things. The answer is a person, so ask with だれ."},
            {v:"どれ", why:"どれ asks “which one?” among things. For a person, ask with だれ."}
          ],
          why:"だれ asks “who?”, and it stands where the answer goes: あの[人]{ひと}はだれですか。 どなた, the politer word, is also correct.",
          book:"On paper: write the question word in the gap."},
        {id:"e3u2-l7-x2",
          after:3,
          type:"type",
          q:"Several umbrellas stand by the door. Type the question word that asks “which one?”: 「イエンさんのかさは＿＿ですか。」",
          answer:"どれ",
          hint:"It is the ど-word from the これ family.",
          hint2:"Use the ど-word from これ, それ, あれ. It stands alone, with no noun after it.",
          wrongs:[
            {v:"どこ", why:"どこ asks about places. To ask which thing, use どれ."},
            {v:"どの", why:"どの needs a noun after it (どのかさ). Before です on its own, use どれ."},
            {v:"なん", why:"[何]{なん} asks what something is. You know they are umbrellas; you want to know which one."}
          ],
          why:"どれ asks “which one?” among three or more things: イエンさんのかさはどれですか。",
          book:"On paper: write the question word in the gap."},
        {id:"e3u2-l2-x4",
          type:"match",
          q:"Match each question word to its meaning.",
          pairs:[
            ["だれ", "who", "だれ asks about people; the politer form is どなた."],
            ["どこ", "where", "どこ asks about places: [駅]{えき}はどこですか。"],
            ["いつ", "when", "いつ asks about time: テストはいつですか。"],
            ["いくら", "how much (price)", "いくら asks for a price, answered with [円]{えん}."],
            ["どれ", "which one", "どれ asks which thing, out of three or more."],
            ["[何]{なん}", "what", "何 is read なん before です and の, and なに before を and が."]
          ],
          after:5},
        {id:"e3u2-l7-x3",
          after:5,
          type:"mcq",
          say:"すみません、このかばんはいくらですか。",
          q:"Listen. What does the customer want to know?",
          options:[
            {t:"The price of the bag", ok:true, why:"You heard 「すみません、このかばんはいくらですか。」 いくら asks “how much?”."},
            {t:"Where the bag is", why:"That would be どこ. The customer asked いくら, “how much?”."},
            {t:"Whose bag it is", why:"That would be だれの. The customer asked いくら, “how much?”."},
            {t:"Which bag is for sale", why:"That would be どれ or どの. The customer said このかばん, “this bag”, so they know which one."}
          ],
          book:"In the app you hear: 「すみません、このかばんはいくらですか。」 What does the customer want to know?"},
        {id:"e3u2-l2-x3",
          type:"sort",
          q:"Is each sentence correct, or does it need fixing?",
          buckets:["Correct", "Needs fixing"],
          items:[
            {t:"この[本]{ほん}は[私]{わたし}のです。", b:0, why:"Correct: この + noun ([本]{ほん})."},
            {t:"これ[本]{ほん}は[私]{わたし}のです。", b:1, why:"これ can’t be followed by a noun. Use この[本]{ほん}."},
            {t:"どの[人]{ひと}がさとうさんですか。", b:0, why:"Correct: どの + noun, and が after the question phrase."},
            {t:"だれは[先生]{せんせい}ですか。", b:1, why:"A question word as subject takes が: だれが[先生]{せんせい}ですか。"},
            {t:"トイレはどこですか。", b:0, why:"Correct: X は どこですか asks where X is."},
            {t:"それは[何]{なに}ですか。", b:1, why:"Before です, 何 is read なん: [何]{なん}ですか。"},
            {t:"そのは[何]{なん}ですか。", b:1, why:"その needs a noun after it. On its own, use それ: それは[何]{なん}ですか。"},
            {t:"あの[人]{ひと}はだれですか。", b:0, why:"Correct: あの[人]{ひと} is the right way to point at a person."}
          ],
          after:6},
        {id:"e3u2-l2-x5",
          type:"mcq",
          q:"Looking at a photo of the house, you want to ask which person is Toby. 「どの[人]{ひと}＿＿トビーさんですか。」",
          options:[
            {t:"が", ok:true, why:"どの[人]{ひと} is a question phrase and the subject, so it takes が."},
            {t:"は", why:"A question word or phrase is new information, so it can’t be the topic. どの[人]{ひと}は is wrong here."},
            {t:"を", why:"を marks the object of a verb (a later lesson in this unit). This sentence has no action verb, just です."},
            {t:"の", why:"「どの[人]{ひと}のトビーさん」 would mean “Toby of which person”, which makes no sense here."}
          ],
          after:6},
        {id:"e3u2-l2-x9",
          type:"type",
          q:"Several umbrellas stand by the door. Toby asks which one is Yến’s. Type the missing particle: 「どれ＿＿イエンさんのかさですか。」",
          answer:"が",
          wrongs:[{v:"は", why:"A question word can’t be the topic, because it is the new information. As the subject it takes が: どれが…"}],
          why:"どれ is a question word and the subject, so it takes が. The answer keeps が too: 「あれがイエンさんのかさです。」",
          after:6,
          hint:"Is どれ a known topic, or the new information?",
          hint2:"A question word as the subject always takes が, never は. Type one kana.",
          book:"On paper: write the missing particle in the gap."},
        {id:"e3u2-l7-x5",
          after:6,
          type:"order",
          q:"Put the pieces in order to ask “Which one is Mariya’s bag?”",
          items:[
            {t:"どれ", why:"The question word is the subject here, so it comes first."},
            {t:"が", why:"A question word as the subject takes が."},
            {t:"まりやさんの", why:"Then what you say about it: Mariya’s…"},
            {t:"かばんですか", why:"…bag, with です and the question particle か at the end."}
          ]},
        {id:"e3u2-l7-x4",
          after:6,
          type:"mcq",
          say:"これはだれのかさですか。",
          q:"Listen. What does the speaker want to know?",
          options:[
            {t:"Whose umbrella it is", ok:true, why:"You heard 「これはだれのかさですか。」 だれの means “whose”."},
            {t:"Where the umbrella is", why:"That would be どこ. The speaker said だれの, “whose”."},
            {t:"Which umbrella is theirs", why:"That would be どれ. The speaker said だれの, “whose”."},
            {t:"How much the umbrella is", why:"That would be いくら. The speaker said だれの, “whose”."}
          ],
          book:"In the app you hear: 「これはだれのかさですか。」 What does the speaker want to know?"}
      ],
      apply:{intro:"Use real people, things and photos from your own life.",
        tasks:[
          {t:"Questions for a new classmate", how:["Write four questions you could ask someone you have just met. Use a different question word in each.", "Model: 「お[名前]{なまえ}は[何]{なん}ですか。」「お[国]{くに}はどこですか。」「[日本語]{にほんご}の[先生]{せんせい}はだれですか。」「テストはいつですか。」 (お[国]{くに} is a polite way to say “your country”.)", "Check yours. The question word stands where the answer will go. 何 is read なん before です. Each question ends in か."], write:"1… 2… 3… 4…"},
          {t:"Practice は and が with a photo", how:["Choose a photo with several people or things in it.", "Write one question with どれが or どの[人]{ひと}が, and answer it with が.", "Then write one sentence with は about the same person or thing.", "Model: 「どの[人]{ひと}がまりやさんですか。」「この[人]{ひと}がまりやさんです。」「まりやさんは[学生]{がくせい}です。」", "Check yours. Put が after the question word and after the word that answers it. Use は for a person or thing that is already the topic."], write:"どの…が…ですか。—…が…です。…は…です。"}
        ],
        proof:"Four questions with different question words, and a question and answer with が plus a sentence with は."},
      read:[{book:"taekim", where:"Basic Grammar, “Introduction to Particles”", note:"は, も and が, including が after question words."}]},
    {id:"e3u2-l3",
      title:"Polite verbs: ます, ません, ました, ませんでした",
      minutes:55,
      hook:{q:"What does 「[明日]{あした}、[本]{ほん}を[買]{か}います。」 mean?", options:["I’m buying a book right now.", "I’ll buy a book tomorrow.", "I bought a book.", "Buy a book tomorrow!"], answer:1, reveal:"**“I’ll buy a book tomorrow.”** The ます form has no separate future tense. The same form covers habits (“I buy”) and plans (“I’ll buy”), and a time word such as [明日]{あした} (tomorrow) makes the meaning clear. It does not mean “right now”: Japanese has another form for that. This lesson teaches the four polite verb forms and the particle を."},
      goals:[
        "Use the four polite forms ます, ません, ました and ませんでした for habits, plans and the past",
        "Mark the object of a verb with を",
        "Ask yes–no questions with verbs and answer with the verb itself",
        "Use time words to show when something happens"
      ],
      learn:[
        {h:"Verbs come last, and ます makes them polite",
          body:[
            {lead:"In a Japanese sentence the verb comes at the end, just like です in X は Y です. Everything else (who, when, where, what) comes before it."},
            {ex:"[毎朝]{まいあさ}コーヒーを[飲]{の}みます。\nI drink coffee every morning.\n\n[明日]{あした}、[本]{ほん}を[買]{か}います。\nI’ll buy a book tomorrow.", label:"One form for habits and plans"},
            "The ending ます makes a verb polite: this is the [[masu-form]]. It is the verb form to use with anyone you would speak to with です.",
            "Japanese verbs have two tenses: past and non-past. The non-past ます form covers **habits** (“I drink coffee every morning”) and the **future** (“I’ll buy a book tomorrow”). Time words such as [毎日]{まいにち} (every day), [明日]{あした} (tomorrow) and [今晩]{こんばん} (this evening) make the meaning clear.",
            {warn:"The ます form does **not** mean “I am doing it right now”. 「[今]{いま}テレビを[見]{み}ます」 sounds like “I’ll watch TV now”, not “I’m watching TV”. For actions in progress, Japanese uses ～ています, which Unit 3 teaches."},
            "As with です, the verb doesn’t change for the person: [飲]{の}みます can mean “I drink”, “you drink”, “she drinks” or “they drink”. The topic or the situation tells you who."
          ]},
        {h:"Four polite forms",
          body:[
            "Every verb has four polite forms. The ending changes; the front part (the [[masu-stem]]) stays the same.",
            {table:[
                ["", "Non-past", "Past"],
                ["Affirmative", "[食]{た}べます (eat, will eat)", "[食]{た}べました (ate)"],
                ["Negative", "[食]{た}べません (don’t eat, won’t eat)", "[食]{た}べませんでした (didn’t eat)"]
              ]}
          ]},
        {h:"The same endings for every verb",
          body:[
            "The same endings work for every verb in the language. Here are three more:",
            {table:[
                ["ます", "ません", "ました", "ませんでした"],
                ["[行]{い}きます", "[行]{い}きません", "[行]{い}きました", "[行]{い}きませんでした"],
                ["[見]{み}ます", "[見]{み}ません", "[見]{み}ました", "[見]{み}ませんでした"],
                ["します", "しません", "しました", "しませんでした"]
              ]},
            {ex:"[昨日]{きのう}は[映画]{えいが}を[見]{み}ました。\nI saw a movie yesterday.\n\n[肉]{にく}を[食]{た}べません。\nI don’t eat meat.\n\n[昨日]{きのう}は[勉強]{べんきょう}しませんでした。\nI didn’t study yesterday.", label:"In sentences"},
            "Notice ませんでした: the negative ません plus でした, the past of です. It is one of the few places where です appears inside a verb ending."
          ]},
        {h:"Your turn 1: the four forms of a verb",
          body:[
            "Write the other three polite forms of each verb (“don’t”, “did” and “didn’t”):",
            {ol:["[書]{か}きます (write)", "[起]{お}きます (get up)"]},
            "The answers are at the start of the next part."
          ]},
        {h:"を: the object of the verb",
          body:[
            "**Answers to Your turn 1.** (1) [書]{か}きません · [書]{か}きました · [書]{か}きませんでした. (2) [起]{お}きません · [起]{お}きました · [起]{お}きませんでした. Only the ending changes.",
            "The [[object-marker|particle を]] marks the **object**: the thing the action is done to. It is pronounced お, like the particle は is pronounced わ.",
            {table:[
                ["Japanese", "English"],
                ["パンを[食]{た}べます。", "I eat bread."],
                ["[水]{みず}を[飲]{の}みます。", "I drink water."],
                ["[手紙]{てがみ}を[書]{か}きます。", "I write a letter."],
                ["[日本語]{にほんご}を[勉強]{べんきょう}します。", "I study Japanese."]
              ]},
            "Only verbs that act on something take を. Verbs of movement such as [行]{い}きます (go), [来]{き}ます (come) and [帰]{かえ}ります (go home) take a destination with に or へ instead (a later lesson in this unit): 「✗ [学校]{がっこう}を[行]{い}きます」 is wrong; say [学校]{がっこう}に[行]{い}きます.",
            {tip:"The usual word order is the topic, then the time, then the object, and the verb last. 「[私]{わたし}は[毎朝]{まいあさ}パンを[食]{た}べます。」 Japanese word order is fairly free because particles show each word’s job, but the verb stays at the end."}
          ]},
        {h:"Your turn 2: sentences with を",
          body:[
            "Write in Japanese:",
            {ol:["“I read a book.” (read: [読]{よ}みます)", "“I don’t drink coffee.”", "“I studied Japanese yesterday.” (yesterday: [昨日]{きのう})"]},
            "The answers are at the start of the next part."
          ]},
        {h:"Asking and answering with verbs",
          body:[
            "**Answers to Your turn 2.** (1) [本]{ほん}を[読]{よ}みます。 (2) コーヒーを[飲]{の}みません。 (3) [昨日]{きのう}[日本語]{にほんご}を[勉強]{べんきょう}しました。 (「[昨日]{きのう}は…」 is also fine.)",
            "To ask a question, add か as usual: 「[明日]{あした}[来]{き}ますか。」 (“Are you coming tomorrow?”). Answer with the verb, not with そうです: 「はい、[来]{き}ます。」「いいえ、[来]{き}ません。」",
            "Question words work the same way, in the place of the answer: 「[何]{なに}を[食]{た}べますか。」「パンを[食]{た}べます。」 (“What will you eat?” “I’ll eat bread.”) Before を, 何 is read なに.",
            "[何]{なに}も with a negative verb means “nothing”: 「[昨日]{きのう}は[何]{なに}も[買]{か}いませんでした。」 (“I didn’t buy anything yesterday.”) A later lesson in this unit explains this も.",
            "Time words tell you whether the ます form means a habit or a plan, and whether you need the past:",
            {table:[
                ["Time word", "Meaning", "Example"],
                ["[毎日]{まいにち}, [毎朝]{まいあさ}", "every day, every morning", "[毎朝]{まいあさ}[走]{はし}ります。 I run every morning."],
                ["[今日]{きょう}, [今晩]{こんばん}", "today, this evening", "[今晩]{こんばん}[映画]{えいが}を[見]{み}ます。 I’ll see a movie this evening."],
                ["[明日]{あした}", "tomorrow", "[明日]{あした}[来]{き}ます。 I’ll come tomorrow."],
                ["[昨日]{きのう}, [今朝]{けさ}", "yesterday, this morning", "[今朝]{けさ}パンを[食]{た}べました。 I ate bread this morning."]
              ]},
            "These time words take no particle before the verb. A later lesson in this unit shows which time words need one.",
            {h:"Your turn 3"},
            "Answer each question about yourself with the verb, in a full sentence:",
            {ol:["[毎朝]{まいあさ}コーヒーを[飲]{の}みますか。", "[昨日]{きのう}テレビを[見]{み}ましたか。", "[明日]{あした}[日本語]{にほんご}を[勉強]{べんきょう}しますか。"]},
            "Model answers are at the start of the next part."
          ]},
        {h:"Check Your turn 3",
          body:[
            "**Answers to Your turn 3** (models; yours depend on your life): (1) はい、[飲]{の}みます。 / いいえ、[飲]{の}みません。 (2) はい、[見]{み}ました。 / いいえ、[見]{み}ませんでした。 (3) はい、[勉強]{べんきょう}します。 / いいえ、[勉強]{べんきょう}しません。 Check yours. You answered with the verb, not そうです, and the tense matches the question."
          ]},
        {h:"Common mistakes",
          body:[
            {table:[
                ["Mistake", "Better", "Why"],
                ["✗ [飲]{の}まないでした", "[飲]{の}みませんでした", "The polite past negative is ませんでした."],
                ["✗ [食]{た}べますでした", "[食]{た}べました", "The past is ました; です is not added."],
                ["✗ [昨日]{きのう}パンを[食]{た}べます。", "[昨日]{きのう}パンを[食]{た}べました。", "Yesterday needs the past."],
                ["✗ 「[来]{き}ますか。」「はい、そうです。」", "「はい、[来]{き}ます。」", "Answer a verb question with the verb."],
                ["✗ [学校]{がっこう}を[行]{い}きます。", "[学校]{がっこう}に[行]{い}きます。", "Movement verbs take a destination with に or へ, not を."],
                ["✗ [今]{いま}テレビを[見]{み}ます。 (for “I’m watching”)", "[今]{いま}テレビを[見]{み}ています。", "For an action in progress, use ～ています (Unit 3)."]
              ]}
          ]},
        {h:"Key words", body:["The Codex has the full tables: {{masu-verbs}}.", {terms:["masu-form", "masu-stem", "object-marker"]}]}
      ],
      try:[
        {id:"e3u2-l3-x1",
          type:"mcq",
          q:"Choose the sentence that means “I didn’t drink coffee yesterday.”",
          options:[
            {t:"[昨日]{きのう}はコーヒーを[飲]{の}みませんでした。", ok:true, why:"ませんでした is the polite past negative: didn’t drink."},
            {t:"[昨日]{きのう}はコーヒーを[飲]{の}みません。", why:"ません is non-past: “I don’t (or won’t) drink”. Yesterday needs the past."},
            {t:"[昨日]{きのう}はコーヒーを[飲]{の}みました。", why:"ました is past affirmative: “I drank coffee”. The sentence needs the negative."},
            {t:"[昨日]{きのう}はコーヒーを[飲]{の}まないでした。", why:"This form doesn’t exist. The polite past negative is ませんでした."}
          ],
          after:5},
        {id:"e3u2-l3-x11",
          after:5,
          type:"type",
          q:"Type the polite past of [読]{よ}みます (read): 「[昨日]{きのう}、[本]{ほん}を＿＿。」 (“I read a book yesterday.”)",
          answer:"よみました",
          accept:["読みました"],
          hint:"Keep よみ and change the ending for “did”.",
          hint2:"The polite past is the stem plus ました. The stem of よみます is よみ.",
          wrongs:[
            {v:"よみませんでした", why:"That means “didn’t read”. The sentence says she did read: ました."},
            {v:"よみます", why:"よみます is non-past: a habit or a plan. Yesterday needs the past, よみました."},
            {v:"よみましたです", why:"ました is already polite, so です is not added."},
            {v:"よみませんでした", why:"That means “didn’t read”. The sentence says the person did read."}
          ],
          why:"The past of ます is ました: [読]{よ}みます → [読]{よ}みました.",
          book:"On paper: write the verb in the gap."},
        {id:"e3u2-l3-x13",
          after:5,
          type:"mcq",
          say:"きのうは映画を見ました。",
          q:"Listen. What did the speaker do yesterday?",
          options:[
            {t:"Saw a movie", ok:true, why:"You heard 「きのうは[映画]{えいが}を[見]{み}ました。」 ました is the past: “saw”."},
            {t:"Will see a movie", why:"Listen to the ending: ました is past. The plan would be [見]{み}ます."},
            {t:"Didn’t see a movie", why:"“Didn’t see” would be [見]{み}ませんでした. The speaker said [見]{み}ました."},
            {t:"Read a book", why:"The speaker said えいが (a movie) and みました (saw)."}
          ],
          book:"In the app you hear: 「きのうは[映画]{えいが}を[見]{み}ました。」 What did the speaker do yesterday?"},
        {id:"e3u2-l3-x15",
          after:5,
          type:"sort",
          q:"Is each sentence about a habit or the future, or about the past?",
          buckets:["Habit or future", "Past"],
          items:[
            {t:"[明日]{あした}[本]{ほん}を[買]{か}います。", b:0, why:"ます with [明日]{あした} makes this a plan for tomorrow."},
            {t:"[昨日]{きのう}[本]{ほん}を[買]{か}いませんでした。", b:1, why:"ませんでした is the past negative: “didn’t buy”."},
            {t:"[毎日]{まいにち}[水]{みず}を[飲]{の}みます。", b:0, why:"ます with [毎日]{まいにち} makes this a habit."},
            {t:"[今朝]{けさ}テレビを[見]{み}ませんでした。", b:1, why:"ませんでした is the past negative: “didn’t watch” this morning."},
            {t:"[今晩]{こんばん}[日本語]{にほんご}を[勉強]{べんきょう}します。", b:0, why:"します with [今晩]{こんばん} makes this a plan for this evening."},
            {t:"[昨日]{きのう}[手紙]{てがみ}を[書]{か}きました。", b:1, why:"ました is the past: “wrote” yesterday."}
          ]},
        {id:"e3u2-l3-x12",
          after:6,
          type:"type",
          q:"Type the particle that marks the object: 「[毎晩]{まいばん}、[日本語]{にほんご}＿＿[勉強]{べんきょう}します。」 (“I study Japanese every evening.”)",
          answer:"を",
          hint:"It sounds like お, but it is a different kana.",
          hint2:"On a romaji keyboard, type *wo*.",
          wrongs:[
            {v:"お", why:"The object particle sounds like お, but it is always written を. On a keyboard, type *wo*."},
            {v:"が", why:"が marks the subject. [日本語]{にほんご} is the thing being studied, the object, so it takes を."},
            {v:"に", why:"に marks a time or a destination. The thing you study is the object: を."}
          ],
          why:"[日本語]{にほんご} is the object of [勉強]{べんきょう}します, so it takes を: [日本語]{にほんご}を[勉強]{べんきょう}します.",
          book:"On paper: write the missing particle in the gap."},
        {id:"e3u2-l3-x9",
          type:"type",
          q:"Type the polite form for “didn’t eat” ([食]{た}べます = eat): 「[今朝]{けさ}は[何]{なに}も＿＿。」 (“I didn’t eat anything this morning.”)",
          answer:["たべませんでした", "たべなかったです"],
          accept:["食べませんでした", "食べなかったです"],
          wrongs:[
            {v:"たべないでした", why:"The polite past negative is ません + でした. ない is a plain form, and it doesn’t combine with でした."},
            {v:"たべりませんでした", why:"The part before ます is たべ, and it stays the same: たべ + ませんでした. Nothing is added in between."},
            {v:"たべません", why:"That is non-past: “I don’t eat” or “I won’t eat”. This morning is in the past, so add でした."}
          ],
          why:"The part before ます is たべ, so the polite past negative is たべませんでした. (たべなかったです is also heard in conversation.) With [何]{なに}も, a negative verb means “nothing”.",
          after:8,
          hint:"Start from たべます. Which ending means “didn’t”?",
          hint2:"The polite past negative is ません + でした. Start from たべ.",
          book:"On paper: write the verb in the gap."},
        {id:"e3u2-l3-x14",
          after:8,
          type:"mcq",
          say:"あしたは来ません。",
          q:"Listen. Rodrigo is talking about tomorrow. What does he say?",
          options:[
            {t:"He won’t come tomorrow.", ok:true, why:"You heard 「あしたは[来]{き}ません。」 ません is the non-past negative: “won’t come”."},
            {t:"He will come tomorrow.", why:"That would be [来]{き}ます. He said [来]{き}ません, the negative."},
            {t:"He didn’t come yesterday.", why:"He said あした (tomorrow), and ません is non-past. “Didn’t come” would be [来]{き}ませんでした."},
            {t:"He is coming right now.", why:"The ます forms don’t mean “right now”, and this one is negative: [来]{き}ません."}
          ],
          book:"In the app you hear: 「あしたは[来]{き}ません。」 What does Rodrigo say?"},
        {id:"e3u2-l3-x16",
          after:8,
          type:"mcq",
          q:"Fumiko-san asks you 「[昨日]{きのう}、[買]{か}い[物]{もの}をしましたか。」 (“Did you go shopping yesterday?”). You didn’t. Which answer is right?",
          options:[
            {t:"いいえ、しませんでした。", ok:true, why:"いいえ, then the verb in the past negative: “No, I didn’t.”"},
            {t:"いいえ、ちがいます。", why:"ちがいます answers questions about nouns (“Is it X?”). A question about a verb is answered with the verb."},
            {t:"いいえ、しません。", why:"しません is non-past: “I don’t” or “I won’t”. The question is about yesterday, so use the past."},
            {t:"はい、しませんでした。", why:"はい (yes) doesn’t fit a “no” answer here. Start with いいえ."}
          ]}
      ],
      apply:{intro:"Use your own days. Short, true sentences are the best practice.",
        tasks:[
          {t:"Write five sentences about your day", how:["Write five sentences with ます forms: three about what you usually do ([毎朝]{まいあさ}…), one about yesterday (ました or ませんでした) and one about tomorrow.", "Use を in at least three of them.", "Model: 「[毎朝]{まいあさ}パンを[食]{た}べます。」「[毎日]{まいにち}[日本語]{にほんご}を[勉強]{べんきょう}します。」「[昨日]{きのう}テレビを[見]{み}ませんでした。」「[明日]{あした}[手紙]{てがみ}を[書]{か}きます。」", "Check yours. The verb comes last, and を follows the thing the action is done to. Use past forms for yesterday and ます for habits and plans."], write:"1… 2… 3… 4… 5…"},
          {t:"Questions for a friend", how:["Write three yes–no questions with verbs that you could ask a friend about their week.", "Write a short answer for each: one “yes” and two “no”.", "Model: 「[昨日]{きのう}[映画]{えいが}を[見]{み}ましたか。」「いいえ、[見]{み}ませんでした。」", "Check yours. Each question ends in か. The answer repeats the verb, and its tense matches the question."], write:"Question 1… Answer… Question 2… Answer… Question 3… Answer…"}
        ],
        proof:"Five sentences about your day with ます forms and を, and three questions with answers."},
      read:[
        {book:"taekim", where:"Essential Grammar, “Polite Form and Verb Stems”, section “Using 「～ます」 to make verbs polite”", note:"The ます stem and the polite verb forms."}
      ]},
    {id:"e3u2-l8",
      title:"Verb groups and the dictionary form",
      minutes:60,
      hook:{q:"[帰]{かえ}る means “to go home”. What is its polite ます form?", options:["かえます", "かえります", "かえるます", "かえりです"], answer:1, reveal:"**かえります ([帰]{かえ}ります).** [帰]{かえ}る looks like the verbs that simply drop る (たべる → たべます). But it belongs to the other big group, so る becomes り. かえます is a real word too, but it comes from a different verb, [変]{か}える (to change). This lesson shows you how to tell the groups apart. It also shows which few verbs break the pattern."},
      goals:[
        "Recognize the dictionary form of a verb and match it to its ます form",
        "Sort verbs into the three groups (godan, ichidan, irregular), including the common exceptions",
        "Change a dictionary form into its ます form for every group",
        "Learn new verbs with both forms and the group"
      ],
      learn:[
        {h:"The dictionary form",
          body:[
            {lead:"Every verb in the last lesson ended in ます. Dictionaries and word lists show verbs in a different form."},
            "This shorter form is the [[dictionary-form]]: the plain non-past form. It always ends in a sound from the う column (the *u* vowel): う, く, ぐ, す, つ, ぬ, ぶ, む or る. Here are the verbs you already know, in both forms:",
            {table:[
                ["ます form", "Dictionary form"],
                ["[飲]{の}みます", "[飲]{の}む (drink)"],
                ["[書]{か}きます", "[書]{か}く (write)"],
                ["[食]{た}べます", "[食]{た}べる (eat)"],
                ["[見]{み}ます", "[見]{み}る (see, watch)"],
                ["します", "する (do)"],
                ["[来]{き}ます", "[来]{く}る (come)"]
              ]}
          ]},
        {h:"Why you need the dictionary form",
          body:[
            "You need the dictionary form for three reasons. You look verbs up with it. Friends and family use it in casual speech (Units 3 and 5). And almost every other verb form is built from it.",
            "To go from the dictionary form to the ます form, you first need to know the verb’s [[verb-group|group]]. Look at the table again: [飲]{の}む changes its last sound (む → み), but [食]{た}べる just drops る. They are in different groups."
          ]},
        {h:"Three verb groups",
          body:[
            "There are three groups:",
            {table:[
                ["Group", "Other names in textbooks", "Examples"],
                ["[[godan-verb|Godan]] ([五段]{ごだん})", "Group 1, u-verbs", "[書]{か}く, [飲]{の}む, [買]{か}う, [帰]{かえ}る"],
                ["[[ichidan-verb|Ichidan]] ([一段]{いちだん})", "Group 2, ru-verbs", "[食]{た}べる, [見]{み}る, [起]{お}きる, [寝]{ね}る"],
                ["[[irregular-verb|Irregular]]", "Group 3", "する, [来]{く}る"]
              ]},
            {h:"How to tell"},
            {ol:["**する and くる** are irregular. So are verbs made of a noun + する: [勉強]{べんきょう}する (study), [料理]{りょうり}する (cook).", "**If the verb doesn’t end in る**, it is godan: [書]{か}く, [話]{はな}す, [待]{ま}つ, [読]{よ}む.", "**If it ends in る** and the sound before る is an **i-sound or e-sound** (み, き, べ, ね…), it is usually ichidan: [見]{み}る, [起]{お}きる, [食]{た}べる, [寝]{ね}る.", "**If it ends in る** after an a-, u- or o-sound, it is godan: [分]{わ}かる, [作]{つく}る, [乗]{の}る."]}
          ]},
        {h:"Your turn 1: sort the verbs",
          body:[
            "Sort each verb with the steps above: godan, ichidan or irregular? (None of them is an exception.)",
            {ol:["[読]{よ}む (read)", "[着]{き}る (wear)", "[作]{つく}る (make)", "[料理]{りょうり}する (cook)", "[開]{あ}ける (open)", "[待]{ま}つ (wait)"]},
            "The answers are at the start of the next part."
          ]},
        {h:"Check Your turn 1",
          body:[
            "**Answers to Your turn 1.** (1) godan: it doesn’t end in る. (2) ichidan: る after an i-sound (き). (3) godan: る after a u-sound (く). (4) irregular: noun + する. (5) ichidan: る after an e-sound (け). (6) godan: it doesn’t end in る."
          ]},
        {h:"The exceptions",
          body:[
            "Step 3 says “usually”, because some common verbs look ichidan but are godan. Learn these as a list:",
            {table:[
                ["Godan exception", "ます form"],
                ["[帰]{かえ}る (go home)", "[帰]{かえ}ります"],
                ["[入]{はい}る (enter)", "[入]{はい}ります"],
                ["[知]{し}る (get to know)", "[知]{し}ります (rare; Unit 3 teaches [知]{し}っています)"],
                ["[切]{き}る (cut)", "[切]{き}ります"],
                ["[走]{はし}る (run)", "[走]{はし}ります"],
                ["[要]{い}る (need)", "[要]{い}ります"]
              ]},
            {fig:"<svg viewBox=\"0 0 340 396\"><defs><marker id=\"e3u2ah\" viewBox=\"0 0 8 8\" refX=\"7\" refY=\"4\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto\"><path class=\"d-inkf\" d=\"M0 0 L8 4 L0 8z\"/></marker></defs><text x=\"170\" y=\"18\" text-anchor=\"middle\">Which group is this verb?</text><rect class=\"d-panel\" x=\"8\" y=\"30\" width=\"204\" height=\"48\" rx=\"8\" stroke-width=\"1.5\"/><text x=\"110\" y=\"50\" text-anchor=\"middle\">する or くる?</text><text class=\"s\" x=\"110\" y=\"68\" text-anchor=\"middle\">(also noun + する)</text><path class=\"d-ink\" d=\"M212 54 L232 54\" stroke-width=\"2\" marker-end=\"url(#e3u2ah)\"/><text class=\"s\" x=\"222\" y=\"46\" text-anchor=\"middle\">yes</text><rect class=\"d-rose\" x=\"236\" y=\"34\" width=\"96\" height=\"40\" rx=\"8\" stroke-width=\"2\"/><text x=\"284\" y=\"59\" text-anchor=\"middle\">Irregular</text><path class=\"d-ink\" d=\"M110 78 L110 104\" stroke-width=\"2\" marker-end=\"url(#e3u2ah)\"/><text class=\"s\" x=\"124\" y=\"96\">no</text><rect class=\"d-panel\" x=\"8\" y=\"108\" width=\"204\" height=\"62\" rx=\"8\" stroke-width=\"1.5\"/><text x=\"110\" y=\"128\" text-anchor=\"middle\">Ends in る, with an</text><text x=\"110\" y=\"146\" text-anchor=\"middle\">i- or e-sound before it?</text><text class=\"s\" x=\"110\" y=\"162\" text-anchor=\"middle\">(みる, たべる…)</text><path class=\"d-ink\" d=\"M212 139 L232 139\" stroke-width=\"2\" marker-end=\"url(#e3u2ah)\"/><text class=\"s\" x=\"222\" y=\"131\" text-anchor=\"middle\">no</text><rect class=\"d-lup\" x=\"236\" y=\"119\" width=\"96\" height=\"40\" rx=\"8\" stroke-width=\"2\"/><text x=\"284\" y=\"144\" text-anchor=\"middle\">Godan</text><path class=\"d-ink\" d=\"M110 170 L110 196\" stroke-width=\"2\" marker-end=\"url(#e3u2ah)\"/><text class=\"s\" x=\"124\" y=\"188\">yes</text><rect class=\"d-panel\" x=\"8\" y=\"200\" width=\"204\" height=\"62\" rx=\"8\" stroke-width=\"1.5\"/><text x=\"110\" y=\"220\" text-anchor=\"middle\">On the exception list?</text><text class=\"s\" x=\"110\" y=\"238\" text-anchor=\"middle\">かえる, はいる, しる,</text><text class=\"s\" x=\"110\" y=\"254\" text-anchor=\"middle\">きる (cut), はしる, いる (need)</text><path class=\"d-ink\" d=\"M212 231 L232 231\" stroke-width=\"2\" marker-end=\"url(#e3u2ah)\"/><text class=\"s\" x=\"222\" y=\"223\" text-anchor=\"middle\">yes</text><rect class=\"d-lup\" x=\"236\" y=\"211\" width=\"96\" height=\"40\" rx=\"8\" stroke-width=\"2\"/><text x=\"284\" y=\"236\" text-anchor=\"middle\">Godan</text><path class=\"d-ink\" d=\"M110 262 L110 288\" stroke-width=\"2\" marker-end=\"url(#e3u2ah)\"/><text class=\"s\" x=\"124\" y=\"280\">no</text><rect class=\"d-sage\" x=\"8\" y=\"292\" width=\"204\" height=\"40\" rx=\"8\" stroke-width=\"2\"/><text x=\"110\" y=\"317\" text-anchor=\"middle\">Ichidan</text><text class=\"s\" x=\"8\" y=\"356\">Godan: かく → かきます, かえる → かえります</text><text class=\"s\" x=\"8\" y=\"374\">Ichidan: たべる → たべます, みる → みます</text><text class=\"s\" x=\"8\" y=\"392\">Irregular: する → します, くる → きます</text></svg>", alt:"A flowchart. First question: is it する or くる (or noun + する)? Yes: irregular. No: does it end in る with an i- or e-sound before it? No: godan. Yes: is it on the exception list (かえる, はいる, しる, きる meaning cut, はしる, いる meaning need)? Yes: godan. No: ichidan.", cap:"Three questions sort almost every verb. The exception list is short: learn it by heart."}
          ]},
        {h:"Ichidan and irregular verbs to ます",
          body:[
            "**Ichidan:** take off る and add ます. [食]{た}べる → [食]{た}べます, [見]{み}る → [見]{み}ます, [起]{お}きる → [起]{お}きます.",
            "**Irregular:** する → します, [来]{く}る → [来]{き}ます. Notice that the kanji 来 is read く in the dictionary form and き in the ます form.",
            {ex:"[毎朝]{まいあさ}[七時]{しちじ}に[起]{お}きます。 I get up at seven every morning.\n[明日]{あした}、[友]{とも}だちが[来]{き}ます。 A friend is coming tomorrow.", label:"In sentences"},
            {h:"Your turn 2"},
            "Write the ます form of each verb:",
            {ol:["[着]{き}る (wear)", "[開]{あ}ける (open)", "[料理]{りょうり}する (cook)", "[来]{く}る (come)"]},
            "The answers are at the start of the next part."
          ]},
        {h:"Check Your turn 2",
          body:[
            "**Answers to Your turn 2.** (1) [着]{き}ます (2) [開]{あ}けます (3) [料理]{りょうり}します (4) [来]{き}ます. The first two are ichidan: drop る, add ます. The last two are irregular."
          ]},
        {h:"Godan verbs to ます",
          body:[
            "**Godan:** change the last sound from the う column to the い column of the same row (*u* → *i*, as in く → き), then add ます:",
            {table:[
                ["Ending", "Example"],
                ["う → います", "[買]{か}う → [買]{か}います"],
                ["く → きます", "[書]{か}く → [書]{か}きます"],
                ["ぐ → ぎます", "[泳]{およ}ぐ → [泳]{およ}ぎます"],
                ["す → します", "[話]{はな}す → [話]{はな}します"],
                ["つ → ちます", "[待]{ま}つ → [待]{ま}ちます"],
                ["ぬ → にます", "[死]{し}ぬ → [死]{し}にます (the only common ぬ verb)"],
                ["ぶ → びます", "[遊]{あそ}ぶ → [遊]{あそ}びます"],
                ["む → みます", "[読]{よ}む → [読]{よ}みます"],
                ["る → ります", "[帰]{かえ}る → [帰]{かえ}ります"]
              ]},
            "[行]{い}く is completely regular here: [行]{い}きます. Its one irregular form, the て-form, comes in Unit 3 ({{te-form}})."
          ]},
        {h:"Your turn 3: godan verbs to ます",
          body:[
            "Write the ます form of each godan verb:",
            {ol:["[会]{あ}う (meet)", "[持]{も}つ (hold, carry)", "[呼]{よ}ぶ (call)", "[休]{やす}む (rest)", "[入]{はい}る (enter)"]},
            "The answers are at the start of the next part."
          ]},
        {h:"Going backwards, and learning verbs in pairs",
          body:[
            "**Answers to Your turn 3.** (1) [会]{あ}います (2) [持]{も}ちます (3) [呼]{よ}びます (4) [休]{やす}みます (5) [入]{はい}ります: it is on the exception list, so る becomes り.",
            "From a ます form you can’t always tell the dictionary form. きます could be [来]{き}ます (come, from くる) or [着]{き}ます (wear, from the ichidan verb きる). かえります comes from [帰]{かえ}る (go home), but かえます comes from [変]{か}える (change). When you learn a new verb, learn its dictionary form and its ます form together, and look up new ます forms in a dictionary.",
            {tip:"For every new verb, write three things: the dictionary form, the ます form and the group. For example: [帰]{かえ}る · [帰]{かえ}ります · godan (exception). A few seconds of review on different days helps more than one long session."}
          ]},
        {h:"Common mistakes",
          body:[
            {table:[
                ["Mistake", "Better", "Why"],
                ["✗ [帰]{かえ}ます", "[帰]{かえ}ります", "[帰]{かえ}る is a godan exception."],
                ["✗ [見]{み}ります", "[見]{み}ます", "[見]{み}る is ichidan: drop る, add ます."],
                ["✗ [来]{く}ます", "[来]{き}ます", "くる is irregular: きます."],
                ["✗ [書]{か}くます", "[書]{か}きます", "ます never goes straight onto the dictionary form."],
                ["✗ [話]{はな}さます", "[話]{はな}します", "Godan verbs move to the い column before ます: す → し."]
              ]}
          ]},
        {h:"Key words",
          body:[
            "The Codex has the full tables: {{verb-groups}}.",
            {terms:["dictionary-form", "verb-group", "godan-verb", "ichidan-verb", "irregular-verb"]}
          ]}
      ],
      try:[
        {id:"e3u2-l3-x2",
          type:"sort",
          q:"Sort these dictionary forms into their verb groups.",
          buckets:["Godan", "Ichidan", "Irregular"],
          items:[
            {t:"[飲]{の}む", b:0, why:"It ends in む, not る, so it is godan: [飲]{の}みます."},
            {t:"[食]{た}べる", b:1, why:"る after an e-sound (べ): ichidan, [食]{た}べます."},
            {t:"[帰]{かえ}る", b:0, why:"It looks ichidan (え-sound before る) but is a godan exception: [帰]{かえ}ります."},
            {t:"[見]{み}る", b:1, why:"る after an i-sound (み): ichidan, [見]{み}ます."},
            {t:"する", b:2, why:"する is one of the two irregular verbs: します."},
            {t:"[来]{く}る", b:2, why:"くる is irregular: [来]{き}ます."},
            {t:"[起]{お}きる", b:1, why:"る after an i-sound (き): ichidan, [起]{お}きます."},
            {t:"[入]{はい}る", b:0, why:"It looks ichidan (い-sound before る) but is a godan exception: [入]{はい}ります."}
          ],
          after:5},
        {id:"e3u2-l8-x1",
          after:9,
          type:"type",
          q:"Type the ます form of [起]{お}きる (get up), in hiragana.",
          answer:"おきます",
          accept:["起きます"],
          hint:"Which group is it? Look at the sound before る.",
          hint2:"The sound before る is き, an i-sound, so おきる is ichidan: drop る and add ます.",
          wrongs:[
            {v:"おきります", why:"[起]{お}きる is ichidan (i-sound き before る), and not an exception. Drop る and add ます: おきます."},
            {v:"おきるます", why:"ます never goes straight onto the dictionary form. Drop る first."}
          ],
          why:"[起]{お}きる has an i-sound before る, so it is ichidan: drop る, add ます. おきます.",
          book:"On paper: write the ます form in hiragana."},
        {id:"e3u2-l3-x3",
          type:"match",
          q:"Match each dictionary form to its ます form.",
          pairs:[
            ["[書]{か}く", "かきます", "Godan: く becomes き, then ます."],
            ["[話]{はな}す", "はなします", "Godan: す becomes し, then ます."],
            ["[待]{ま}つ", "まちます", "Godan: つ becomes ち, then ます."],
            ["[買]{か}う", "かいます", "Godan: う becomes い, then ます."],
            ["[寝]{ね}る", "ねます", "Ichidan (e-sound before る): drop る, add ます."],
            ["[来]{く}る", "きます", "Irregular: くる becomes きます."]
          ],
          after:10},
        {id:"e3u2-l3-x4",
          type:"order",
          q:"Put the steps in order to make the ます form of [待]{ま}つ (to wait).",
          items:[
            {t:"Look at the last sound: つ.", why:"Start with the ending, because it tells you the group."},
            {t:"It isn’t る, so the verb is godan.", why:"Only verbs ending in る can be ichidan. Any other ending means godan."},
            {t:"Change つ to the い-column sound of its row: ち.", why:"Godan verbs move their last sound from the う column to the い column of the same row: [待]{ま}ち."},
            {t:"Add ます: [待]{ま}ちます.", why:"ます goes on last, after the stem."}
          ],
          after:10},
        {id:"e3u2-l3-x5",
          type:"mcq",
          q:"What is the ます form of [入]{はい}る (to enter)?",
          options:[
            {t:"[入]{はい}ります", ok:true, why:"[入]{はい}る is one of the godan exceptions, so る becomes り."},
            {t:"[入]{はい}ます", why:"This would be right for an ichidan verb, but [入]{はい}る is a godan exception."},
            {t:"[入]{はい}るます", why:"ます never goes straight onto the dictionary form. Change る to り first."},
            {t:"[入]{はい}れます", why:"This is a different form (the potential, “can enter”), taught at N4."}
          ],
          after:10},
        {id:"e3u2-l3-x8",
          type:"type",
          q:"Type the ます form of [帰]{かえ}る (go home), in hiragana.",
          answer:"かえります",
          accept:["帰ります"],
          wrongs:[
            {v:"かえます", why:"[帰]{かえ}る looks ichidan, but it is one of the godan exceptions, so る becomes り. (かえます is the ます form of a different verb, [変]{か}える, “change”.)"}
          ],
          why:"[帰]{かえ}る is a godan verb, even though it ends in -eru. The last sound moves from る to り, then ます: かえります.",
          after:10,
          hint:"Is [帰]{かえ}る on the exception list?",
          hint2:"かえる is a godan exception, so る moves to り before ます.",
          book:"On paper: write the ます form in hiragana."},
        {id:"e3u2-l8-x2",
          after:10,
          type:"type",
          q:"Type the ます form of [話]{はな}す (speak), in hiragana.",
          answer:"はなします",
          accept:["話します"],
          hint:"Godan: move the last sound from the う column to the い column of the same row.",
          hint2:"す is in the さ row: さ, し, す, せ, そ.",
          wrongs:[
            {v:"はなすます", why:"ます never goes straight onto the dictionary form. Change す to し first."},
            {v:"はなさます", why:"さ is in the あ column. Before ます, godan verbs use the い column of the same row: し."}
          ],
          why:"[話]{はな}す is godan, so す moves to the い-column sound of its row, し: はなします.",
          book:"On paper: write the ます form in hiragana."},
        {id:"e3u2-l8-x3",
          after:10,
          type:"mcq",
          say:"毎晩、本を読みます。",
          q:"Listen. Which dictionary form does the verb come from?",
          options:[
            {t:"[読]{よ}む (read)", ok:true, why:"You heard 「[毎晩]{まいばん}、[本]{ほん}を[読]{よ}みます。」 よみます comes from よむ: godan, む → み."},
            {t:"[呼]{よ}ぶ (call)", why:"よぶ would become よびます. You heard よみます."},
            {t:"[休]{やす}む (rest)", why:"やすむ would become やすみます. Listen to the start of the verb: よみます."},
            {t:"[寄]{よ}る (drop by)", why:"よる would become よります. You heard よみます, with み."}
          ],
          book:"In the app you hear: 「[毎晩]{まいばん}、[本]{ほん}を[読]{よ}みます。」 Which dictionary form does the verb come from?"},
        {id:"e3u2-l3-x7",
          type:"spot",
          q:"Cheska wrote about her day yesterday. Tap the verb forms that are **wrong**.",
          ask:"is wrong",
          parts:[
            "[昨日]{きのう}は[六時]{ろくじ}に",
            {t:"[起]{お}きました", flag:false, why:"Correct. [起]{お}きる is ichidan: [起]{お}きます → [起]{お}きました."},
            "。コーヒーを",
            {t:"[飲]{の}みました", flag:false, why:"Correct. [飲]{の}む is godan: む → み, [飲]{の}みました."},
            "。[朝]{あさ}、[日本語]{にほんご}を",
            {t:"[勉強]{べんきょう}しました", flag:false, why:"Correct. Noun + する: [勉強]{べんきょう}します → [勉強]{べんきょう}しました."},
            "。[五時]{ごじ}にうちに",
            {t:"[帰]{かえ}ました", flag:true, why:"Wrong. [帰]{かえ}る is a godan exception: [帰]{かえ}りました."},
            "。[夜]{よる}、テレビを",
            {t:"[見]{み}りました", flag:true, why:"Wrong. [見]{み}る is ichidan: drop る and add ました, [見]{み}ました."},
            "。[十一時]{じゅういちじ}に",
            {t:"[寝]{ね}ました", flag:false, why:"Correct. [寝]{ね}る is ichidan: [寝]{ね}ます → [寝]{ね}ました."},
            "。"
          ],
          after:10},
        {id:"e3u2-l8-x4",
          after:10,
          type:"mcq",
          say:"きのうは六時に帰りました。",
          q:"Listen. Which verb did you hear? Choose its dictionary form.",
          options:[
            {t:"[帰]{かえ}る (go home)", ok:true, why:"You heard 「きのうは[六時]{ろくじ}に[帰]{かえ}りました。」 かえりました comes from かえる, a godan exception."},
            {t:"[変]{か}える (change)", why:"かえる (change) is ichidan, so its past is かえました, without り. You heard かえりました."},
            {t:"[買]{か}う (buy)", why:"かう would become かいました. You heard かえりました."},
            {t:"[書]{か}く (write)", why:"かく would become かきました. You heard かえりました."}
          ],
          book:"In the app you hear: 「きのうは[六時]{ろくじ}に[帰]{かえ}りました。」 Which verb is it, in its dictionary form?"}
      ],
      apply:{intro:"Build a verb list you will use for the rest of the course.",
        tasks:[
          {t:"Build your verb list", how:["Make a list of ten verbs you would use every day (eat, drink, go, come, sleep, read, buy…).", "For each, write the dictionary form, the ます form and the group. Star any godan exceptions.", "Model: [食]{た}べる · [食]{た}べます · ichidan; [帰]{かえ}る · [帰]{かえ}ります · godan ★", "Check yours. Each ichidan verb ends in る after an i-sound or an e-sound.", "Each godan ます form has an い-column sound (the *i* vowel) before ます, and する and くる are marked irregular.", "Review the list briefly on three different days this week."], write:"[食]{た}べる / [食]{た}べます / ichidan… "},
          {t:"Look up three new verbs", how:["In a dictionary app or website (for example Jisho.org), look up three verbs you want to know, by their English meaning.", "Write down the dictionary form the dictionary gives you. Decide the group yourself, then check: Jisho.org shows the group in each entry, with labels such as “Godan verb” or “Ichidan verb”.", "Write the ます form of each."], write:"1… 2… 3…"}
        ],
        proof:"A ten-verb list with dictionary forms, ます forms and groups, and three new verbs you looked up."},
      read:[{book:"taekim", where:"Basic Grammar, “Verb Basics”", note:"Verb groups (Tae Kim calls them ru-verbs and u-verbs) and the dictionary form."}]},
    {id:"e3u2-l4",
      title:"に, へ and で: time, destination, place and means",
      minutes:60,
      hook:{q:"Which particle fits? 「[図書館]{としょかん}＿＿[勉強]{べんきょう}します。」 (“I study at the library.”)", options:["に", "で", "を", "へ"], answer:1, reveal:"**で.** Both に and で can translate as “at”, but they do different jobs. で marks the place where an action happens (studying). に marks where something simply is: 「[図書館]{としょかん}にいます。」 (“I’m at the library.”). Choosing between them is one of the first big particle decisions in Japanese. This lesson gives you a clear test for it."},
      goals:[
        "Use に for points in time, and know which time words take no particle",
        "Use に or へ for the place you are going to",
        "Use で for the place where an action happens",
        "Use で for the means: by bus, with chopsticks, in Japanese"
      ],
      learn:[
        {h:"Particles: the job labels of Japanese",
          body:[
            {lead:"English shows each word’s job mostly by word order and small words like “at”, “to” and “with”. Japanese puts a [[particle]] after the noun instead, like a label that says what the noun is doing."},
            "Because the labels travel with the nouns, Japanese word order is fairly free. The verb stays at the end, but the labeled pieces before it can move. A common, neutral order is the topic, then the time, the place, the people and the object, with the verb last.",
            {table:[
                ["Particle", "Core job", "Example"],
                ["を", "the object", "パンを[食]{た}べます。"],
                ["に", "a point in time; a destination", "[六時]{ろくじ}に[起]{お}きます。"],
                ["へ", "direction: toward", "[駅]{えき}へ[行]{い}きます。"],
                ["で", "the place of an action; the means", "[図書館]{としょかん}で[勉強]{べんきょう}します。"]
              ]},
            {ex:"[私]{わたし}は[土曜日]{どようび}にバスで[公園]{こうえん}へ[行]{い}きます。\nOn Saturday I’m going to the park by bus.", label:"Four particles in one sentence"},
            "In that sentence は marks the topic, に the time, で the means and へ the direction. Read it again and point to each label. The next lesson adds four more particles: と, も, から and まで."
          ]},
        {h:"に: a point in time",
          body:[
            "**Time.** に marks a specific point in time: clock times, dates, months, years.",
            {ex:"[六時]{ろくじ}に[起]{お}きます。 I get up at six.\n[三月]{さんがつ}に[日本]{にほん}へ[行]{い}きます。 I’m going to Japan in March.\n[土曜日]{どようび}に[会]{あ}いましょう。 Let’s meet on Saturday.", label:"に with time"},
            "With days of the week, に is normal, though people sometimes drop it in conversation.",
            "But **time words that are relative to now take no particle**: [今日]{きょう} (today), [明日]{あした} (tomorrow), [昨日]{きのう} (yesterday), [今]{いま} (now), [毎日]{まいにち} (every day), [毎朝]{まいあさ} (every morning), [来週]{らいしゅう} (next week), [先週]{せんしゅう} (last week).",
            {table:[
                ["With に", "No particle"],
                ["[六時]{ろくじ}に[起]{お}きます。", "[毎朝]{まいあさ}[起]{お}きます。"],
                ["[三月]{さんがつ}に[行]{い}きます。", "[来週]{らいしゅう}[行]{い}きます。"],
                ["[土曜日]{どようび}に[会]{あ}います。", "[明日]{あした}[会]{あ}います。"]
              ]},
            {h:"Your turn 1"},
            "Write に where it is needed, or ✗ where no particle is needed:",
            {ol:["[八時]{はちじ}＿[起]{お}きます。", "[明日]{あした}＿[行]{い}きます。", "[日曜日]{にちようび}＿[会]{あ}います。 ([日曜日]{にちようび}: Sunday)", "[毎日]{まいにち}＿[勉強]{べんきょう}します。"]},
            "The answers are at the start of the next part."
          ]},
        {h:"に and へ: where you are going",
          body:[
            "**Answers to Your turn 1.** (1) に: a clock time. (2) ✗: [明日]{あした} is relative to now. (3) に: a day of the week. (4) ✗: [毎日]{まいにち} is relative to now.",
            "**Destination.** With verbs of movement, に marks where you arrive: 「[学校]{がっこう}に[行]{い}きます。」「[日本]{にほん}に[来]{き}ました。」「うちに[帰]{かえ}ります。」",
            "The particle へ is pronounced **え**, another particle spelled in the old way (like は read わ and を read お). It marks the direction of movement: toward.",
            {ex:"[駅]{えき}へ[行]{い}きます。 I’m going to the station.\n[国]{くに}へ[帰]{かえ}ります。 I’m going back to my country.", label:"へ with movement"},
            "With [行]{い}きます, [来]{き}ます and [帰]{かえ}ります, に and へ are both correct, and in everyday speech the difference is small: へ stresses the direction, に the arrival point.",
            "But へ can only replace に when に shows direction. It can’t mark time or where something is:",
            {table:[
                ["Sentence", "へ instead of に?"],
                ["[駅]{えき}に[行]{い}きます。", "✓ [駅]{えき}へ[行]{い}きます。"],
                ["[六時]{ろくじ}に[起]{お}きます。", "✗ time takes に only"],
                ["[部屋]{へや}にいます。", "✗ where something is takes に only"]
              ]},
            "に has a third job, marking where something is, which you will meet with あります and います later in this unit.",
            {h:"Your turn 2"},
            "Write in Japanese:",
            {ol:["“I go to school.” (school: [学校]{がっこう})", "“I’ll go home at six.” (home: うち)", "“I came to Japan in April.” (April: [四月]{しがつ})"]},
            "The answers are at the start of the next part."
          ]},
        {h:"で: where the action happens",
          body:[
            "**Answers to Your turn 2.** (1) [学校]{がっこう}に[行]{い}きます。 (2) [六時]{ろくじ}にうちに[帰]{かえ}ります。 (3) [四月]{しがつ}に[日本]{にほん}に[来]{き}ました。 In each sentence, へ can replace the に of the destination, but not the に of the time.",
            "**Place of action.** で marks the place where you do something: study, eat, work, wait, play.",
            {ex:"[図書館]{としょかん}で[勉強]{べんきょう}します。 I study at the library.\nレストランで[昼]{ひる}ごはんを[食]{た}べます。 I have lunch at a restaurant.\n[駅]{えき}で[友]{とも}だちを[待]{ま}ちます。 I wait for a friend at the station.", label:"で for the place of an action"},
            "**The test for に or で:** is something **happening** there (an action verb), or is something simply **there** (あります, います)? Action: で. Being there: に.",
            "(あります and います, the verbs for “there is”, come later in this unit. For now, remember: an action verb takes で for its place.)",
            {fig:"<svg viewBox=\"0 0 340 300\"><text x=\"170\" y=\"18\" text-anchor=\"middle\">に or で? And から…まで</text><rect class=\"d-lup\" x=\"8\" y=\"30\" width=\"158\" height=\"150\" rx=\"10\" stroke-width=\"2\"/><text x=\"87\" y=\"54\" text-anchor=\"middle\">に: being there</text><rect class=\"d-panel\" x=\"24\" y=\"66\" width=\"126\" height=\"54\" rx=\"6\" stroke-width=\"1.5\"/><text x=\"87\" y=\"98\" text-anchor=\"middle\">ねこ</text><text x=\"87\" y=\"146\" text-anchor=\"middle\">へやに</text><text x=\"87\" y=\"166\" text-anchor=\"middle\">ねこがいます</text><rect class=\"d-sage\" x=\"174\" y=\"30\" width=\"158\" height=\"150\" rx=\"10\" stroke-width=\"2\"/><text x=\"253\" y=\"54\" text-anchor=\"middle\">で: doing there</text><rect class=\"d-panel\" x=\"190\" y=\"66\" width=\"126\" height=\"54\" rx=\"6\" stroke-width=\"1.5\"/><text x=\"253\" y=\"98\" text-anchor=\"middle\">ほんをよむ</text><text x=\"253\" y=\"146\" text-anchor=\"middle\">へやで</text><text x=\"253\" y=\"166\" text-anchor=\"middle\">ほんをよみます</text><text x=\"170\" y=\"208\" text-anchor=\"middle\">くじからごじまで</text><path class=\"d-ink\" d=\"M40 236 L300 236\" stroke-width=\"3\"/><circle class=\"d-inkf\" cx=\"40\" cy=\"236\" r=\"6\"/><circle class=\"d-inkf\" cx=\"300\" cy=\"236\" r=\"6\"/><text x=\"40\" y=\"262\" text-anchor=\"middle\">くじ</text><text class=\"s\" x=\"40\" y=\"280\" text-anchor=\"middle\">から (from)</text><text x=\"300\" y=\"262\" text-anchor=\"middle\">ごじ</text><text class=\"s\" x=\"300\" y=\"280\" text-anchor=\"middle\">まで (until)</text><text class=\"s\" x=\"170\" y=\"262\" text-anchor=\"middle\">also for places:</text><text class=\"s\" x=\"170\" y=\"280\" text-anchor=\"middle\">うちからえきまで</text></svg>", alt:"Left panel: に, being there. A cat in a room: へやに ねこがいます. Right panel: で, doing there. Reading a book in a room: へやで ほんをよみます. Below, a line from くじ (から, from) to ごじ (まで, until), with a note that から and まで also work for places: うちからえきまで.", cap:"The same room takes に when something is there, and で when something happens there."}
          ]},
        {h:"で: how you do it",
          body:[
            "**Means.** で also marks the means, tool or language: “by”, “with”, “in”.",
            {ex:"バスで[行]{い}きます。 I go by bus.\n[電車]{でんしゃ}で[行]{い}きます。 I go by train.\nはしで[食]{た}べます。 I eat with chopsticks.\n[日本語]{にほんご}で[話]{はな}します。 I speak in Japanese.", label:"で for means"},
            "Both uses of で can be in one sentence: 「[図書館]{としょかん}でパソコンで[書]{か}きます。」 (“I write on a computer at the library.”) The first で is the place, the second is the tool.",
            {warn:"“On foot” is not 「✗ [足]{あし}で」. Japanese says [歩]{ある}いて[行]{い}きます (“I go walking”), using the て-form you will learn in Unit 3."},
            {h:"Your turn 3"},
            "に or で?",
            {ol:["カフェ＿コーヒーを[飲]{の}みます。", "タクシー＿[帰]{かえ}ります。", "[部屋]{へや}＿テレビを[見]{み}ます。", "[日本]{にほん}＿[行]{い}きます。", "[日本語]{にほんご}＿[話]{はな}します。"]},
            "The answers are at the start of the next part."
          ]},
        {h:"Common mistakes",
          body:[
            "**Answers to Your turn 3.** (1) で: drinking is an action. (2) で: the taxi is the means. (3) で: watching is an action. (4) に (or へ): a destination. (5) で: the language you use.",
            {table:[
                ["Mistake", "Better", "Why"],
                ["✗ [図書館]{としょかん}に[勉強]{べんきょう}します。", "[図書館]{としょかん}で[勉強]{べんきょう}します。", "Studying is an action: で."],
                ["✗ [明日]{あした}に[行]{い}きます。", "[明日]{あした}[行]{い}きます。", "Time words relative to now take no particle."],
                ["✗ [六時]{ろくじ}へ[起]{お}きます。", "[六時]{ろくじ}に[起]{お}きます。", "Time takes に; へ is only for direction."],
                ["✗ [学校]{がっこう}を[行]{い}きます。", "[学校]{がっこう}に[行]{い}きます。", "A destination takes に or へ."],
                ["✗ バスに[行]{い}きます。 (for “by bus”)", "バスで[行]{い}きます。", "The means takes で."]
              ]}
          ]},
        {h:"Key words", body:["All the particles in this unit are summarized in the Codex: {{particles-o-ni-de}}.", {terms:["particle"]}]}
      ],
      try:[
        {id:"e3u2-l4-x1",
          type:"mcq",
          q:"「[毎朝]{まいあさ}[六時]{ろくじ}＿＿[起]{お}きます。」 (“I get up at six every morning.”)",
          options:[
            {t:"に", ok:true, why:"A clock time is a point in time, so it takes に. [毎朝]{まいあさ} takes no particle."},
            {t:"で", why:"で marks the place of an action or the means. A clock time takes に."},
            {t:"へ", why:"へ shows direction of movement. It can’t mark time."},
            {t:"を", why:"を marks the object of a verb. [起]{お}きる (get up) has no object, and [六時]{ろくじ} is a time."}
          ],
          after:2},
        {id:"e3u2-l4-x14",
          after:3,
          type:"type",
          q:"Amara is going home to Nigeria in August. Type a particle that marks where she is going: 「[八月]{はちがつ}にナイジェリア＿＿[帰]{かえ}ります。」",
          answer:["に", "へ"],
          hint:"Which particles mark a destination?",
          hint2:"A destination takes に, or へ (written へ, said “e”). Type one of them.",
          wrongs:[
            {v:"で", why:"で marks the place where an action happens. The place you go to takes に or へ."},
            {v:"を", why:"を marks the object of a verb. A destination takes に or へ."},
            {v:"え", why:"The particle sounds like え, but it is written へ."}
          ],
          why:"With [帰]{かえ}ります, the destination takes に or へ: ナイジェリアに[帰]{かえ}ります or ナイジェリアへ[帰]{かえ}ります. Both are correct.",
          book:"On paper: write a particle in the gap."},
        {id:"e3u2-l4-x9",
          type:"type",
          q:"Rodrigo is meeting a friend. Type the missing particle: 「[駅]{えき}＿＿[友]{とも}だちを[待]{ま}ちます。」 (“I’ll wait for my friend at the station.”)",
          answer:"で",
          wrongs:[
            {v:"に", why:"に marks where something simply is (with あります and います) or where you go. Waiting is an action, so the place takes で."},
            {v:"へ", why:"へ shows the direction of a movement. Waiting happens at a place, so で."}
          ],
          why:"Waiting is an action that happens at the station, so the place takes で: [駅]{えき}で[友]{とも}だちを[待]{ま}ちます.",
          after:3,
          hint:"Is waiting an action, or just being somewhere?",
          hint2:"Waiting is an action. The place where an action happens takes で.",
          book:"On paper: write the missing particle in the gap."},
        {id:"e3u2-l4-x15",
          after:3,
          type:"mcq",
          say:"図書館で日本語を勉強します。",
          q:"Listen. What does the speaker say?",
          options:[
            {t:"“I study Japanese at the library.”", ok:true, why:"You heard 「[図書館]{としょかん}で[日本語]{にほんご}を[勉強]{べんきょう}します。」 で marks the place of the action, and します is non-past."},
            {t:"“I go to the library.”", why:"There is no movement verb. The verb is べんきょうします, “study”, and で marks where it happens."},
            {t:"“I studied Japanese at the library.”", why:"Listen to the end: します is non-past. The past would be しました."},
            {t:"“There is a Japanese class at the library.”", why:"The verb is べんきょうします, “study”, so the speaker is doing the studying."}
          ],
          book:"In the app you hear: 「[図書館]{としょかん}で[日本語]{にほんご}を[勉強]{べんきょう}します。」 What does the speaker say?"},
        {id:"e3u2-l4-x12",
          after:5,
          type:"sort",
          q:"Which particle goes in the blank: に or で?",
          buckets:["に", "で"],
          items:[
            {t:"[公園]{こうえん}＿テニスをします。", b:1, why:"Playing tennis is an action, so the place takes で."},
            {t:"[九時]{くじ}＿[寝]{ね}ます。", b:0, why:"A clock time takes に."},
            {t:"[電車]{でんしゃ}＿[来]{き}ました。", b:1, why:"The train is the means of travel: で."},
            {t:"うち＿[帰]{かえ}ります。", b:0, why:"うち is the destination of [帰]{かえ}る: に (へ also works)."},
            {t:"ペン＿[書]{か}きます。", b:1, why:"The pen is the tool: で."},
            {t:"[土曜日]{どようび}＿[映画]{えいが}を[見]{み}ます。", b:0, why:"A day of the week is a point in time: に."},
            {t:"[大学]{だいがく}＿[日本語]{にほんご}を[勉強]{べんきょう}します。", b:1, why:"Studying is an action, so the place takes で."},
            {t:"[四月]{しがつ}＿[日本]{にほん}へ[行]{い}きます。", b:0, why:"A month is a point in time: に."}
          ]},
        {id:"e3u2-l4-x13",
          after:5,
          type:"type",
          q:"Type the particle: 「[毎朝]{まいあさ}、バス＿＿[大学]{だいがく}へ[行]{い}きます。」 (“Every morning I go to the university by bus.”)",
          answer:"で",
          hint:"The bus is how you travel.",
          hint2:"A way of traveling (by bus, by train or by bike) takes で.",
          wrongs:[
            {v:"に", why:"に would make the bus a destination. The bus is how you travel, the means: で."},
            {v:"と", why:"と means “with” after a person. A vehicle you travel by takes で."}
          ],
          why:"で marks the means of travel: バスで, “by bus”.",
          book:"On paper: write the missing particle in the gap."},
        {id:"e3u2-l4-x16",
          after:5,
          type:"mcq",
          say:"毎朝、電車で大学に行きます。",
          q:"Listen. How does the speaker get to the university?",
          options:[
            {t:"By train", ok:true, why:"You heard 「[毎朝]{まいあさ}、[電車]{でんしゃ}で[大学]{だいがく}に[行]{い}きます。」 でんしゃで means “by train”."},
            {t:"By bus", why:"The word before で is でんしゃ, “train”. A bus would be バス."},
            {t:"On foot", why:"Walking would be あるいて. The speaker said でんしゃで."},
            {t:"The speaker doesn’t go there.", why:"いきます is affirmative: the speaker goes every morning."}
          ],
          book:"In the app you hear: 「[毎朝]{まいあさ}、[電車]{でんしゃ}で[大学]{だいがく}に[行]{い}きます。」 How does the speaker get there?"}
      ],
      apply:{intro:"Turn the particles into sentences about your own week.",
        tasks:[
          {t:"Write your week with particles", how:["Write five sentences about your week. Use each of these at least once: に (time), に or へ (destination), で (place of action) and で (means).", "Circle every particle and write its job above it.", "Model: 「[月曜日]{げつようび}に[大学]{だいがく}へ[行]{い}きます。」「バスで[行]{い}きます。」「[図書館]{としょかん}で[本]{ほん}を[読]{よ}みます。」「[七時]{しちじ}にうちに[帰]{かえ}ります。」", "Check yours. Put に after clock times and days, but not after [明日]{あした} or [毎日]{まいにち}. Use で for the place of an action, and に or へ for where you go."], write:"[月曜日]{げつようび}に… …で… …へ…"},
          {t:"Spot に and で in real Japanese", how:["Find any short Japanese text: a sign, a store’s website, or a free graded reader.", "Copy two sentences with に and two with で, and say which job each one has (time, destination, place of action, means)."], write:"に: … (job) で: … (job)"}
        ],
        proof:"Five sentences about your week with the particles circled and their jobs named, and four particles you found in real Japanese."},
      read:[{book:"taekim", where:"Basic Grammar, “Particles used with verbs”", note:"を, に, へ and で with verbs."}]},
    {id:"e3u2-l9",
      title:"と, も, から and まで: with, too, from and until",
      minutes:55,
      hook:{q:"Mariya says 「[私]{わたし}は[学生]{がくせい}です。」 You are a student too. Which reply means “I’m a student too”?", options:["「[私]{わたし}も[学生]{がくせい}です。」", "「[私]{わたし}はも[学生]{がくせい}です。」", "「[私]{わたし}と[学生]{がくせい}です。」", "「[私]{わたし}は[学生]{がくせい}もです。」"], answer:0, reveal:"**「[私]{わたし}も[学生]{がくせい}です。」** The particle も means “too” or “also”, and it **replaces** は. It doesn’t stand next to it. と means “with” or “and”, which doesn’t fit here. This lesson teaches four small particles that you will use every day: と, も, から and まで."},
      goals:[
        "Use と for “with” after a person, and for “and” between nouns",
        "Use も for “too” in place of は, が and を, and after other particles",
        "Say “nothing”, “nobody” and “nowhere” with a question word, も and a negative verb",
        "Use から and まで for “from” and “until” with times and places"
      ],
      learn:[
        {h:"と: with someone, and between nouns",
          body:[
            "**と: with, and.** After a person, と means “with”: 「[友]{とも}だちと[映画]{えいが}を[見]{み}ます。」 (“I watch a movie with a friend.”). Between nouns, と means “and”, and it lists everything: 「パンとたまごを[買]{か}いました。」 (“I bought bread and eggs”, and nothing else).",
            "と joins **nouns only**. It can’t join verbs, adjectives or whole sentences: 「✗ [食]{た}べますと[飲]{の}みます」 is wrong. And “by myself” is ひとりで, with で, not と.",
            {ex:"[母]{はは}と[電話]{でんわ}で[話]{はな}しました。 I talked with my mother on the phone.\n[日曜日]{にちようび}と[月曜日]{げつようび}は[休]{やす}みです。 Sunday and Monday are days off.", label:"More with と"},
            {h:"Your turn 1"},
            "Write in Japanese:",
            {ol:["“I’ll go with Kaito.”", "“I bought bread and milk.” (milk: [牛乳]{ぎゅうにゅう})", "“I eat by myself.”"]},
            "The answers are at the start of the next part."
          ]},
        {h:"も: also, too",
          body:[
            "**Answers to Your turn 1.** (1) かいとさんと[行]{い}きます。 (2) パンと[牛乳]{ぎゅうにゅう}を[買]{か}いました。 (3) ひとりで[食]{た}べます。 Remember: “by myself” takes で, not と.",
            "**も: also, too.** も replaces は, が and を:",
            {table:[
                ["First sentence", "With も", "Meaning"],
                ["まりやさんは[学生]{がくせい}です。", "[私]{わたし}も[学生]{がくせい}です。", "I’m a student too. (も replaces は)"],
                ["[魚]{さかな}を[食]{た}べます。", "[肉]{にく}も[食]{た}べます。", "I eat meat too. (も replaces を)"],
                ["[駅]{えき}に[行]{い}きます。", "[銀行]{ぎんこう}にも[行]{い}きます。", "I’m going to the bank too. (も follows に)"]
              ]},
            "With other particles, such as に, で and と, も doesn’t replace them; it comes after them: [銀行]{ぎんこう}にも, [図書館]{としょかん}でも, [友]{とも}だちとも."
          ]},
        {h:"Your turn 2: add も",
          body:[
            "Rewrite each sentence with も, so that it means “too”:",
            {ol:["[私]{わたし}は[行]{い}きます。 (I’ll go too.)", "[魚]{さかな}を[食]{た}べます。 (I eat fish too, as well as other things.)", "[図書館]{としょかん}で[勉強]{べんきょう}します。 (I study at the library too.)"]},
            "The answers are at the start of the next part."
          ]},
        {h:"Nothing, nobody, nowhere",
          body:[
            "**Answers to Your turn 2.** (1) [私]{わたし}も[行]{い}きます。 も replaces は. (2) [魚]{さかな}も[食]{た}べます。 も replaces を. (3) [図書館]{としょかん}でも[勉強]{べんきょう}します。 も comes after で.",
            "With a question word and a negative verb, も makes “nothing” or “nobody”: 「[何]{なに}も[食]{た}べませんでした。」 (“I didn’t eat anything.”), 「だれもいません。」 (“Nobody is there.”).",
            {table:[
                ["Pattern", "Meaning", "Example"],
                ["[何]{なに}も + negative", "nothing", "[何]{なに}も[買]{か}いませんでした。 I didn’t buy anything."],
                ["だれも + negative", "nobody", "だれも[来]{き}ませんでした。 Nobody came."],
                ["どこにも / どこへも + negative", "nowhere", "どこにも[行]{い}きませんでした。 I didn’t go anywhere."]
              ]},
            "The verb must be negative. 「✗ [何]{なに}も[食]{た}べました」 doesn’t mean “I ate everything”: it is simply a mistake. (いません in 「だれもいません」 means “is not there”. A later lesson in this unit teaches it.)"
          ]},
        {h:"から and まで: from… until…",
          body:[
            "[[particle-kara-made|から]] means “from” and まで means “until” or “as far as”. They work for time and for places, together or alone.",
            {ex:"[九時]{くじ}から[五時]{ごじ}まで[働]{はたら}きます。 I work from nine to five.\n[駅]{えき}からうちまで[歩]{ある}きます。 I walk from the station to my home.\n[授業]{じゅぎょう}は[九時]{くじ}からです。 Class starts at nine (literally “is from nine”).\nこの[銀行]{ぎんこう}は[三時]{さんじ}までです。 This bank is open until three.", label:"から and まで"},
            "As the last two examples show, から and まで can go straight before です.",
            "With days, から…まで includes both ends: [月曜日]{げつようび}から[金曜日]{きんようび}まで means Monday to Friday, all five days.",
            {tip:"から has another meaning, “because”, which comes after a whole sentence, not a noun. Unit 3 teaches it."}
          ]},
        {h:"Your turn 3: from and until",
          body:[
            "Write in Japanese:",
            {ol:["“Class is from nine to twelve.” (class: [授業]{じゅぎょう}; nine o’clock: [九時]{くじ}; twelve o’clock: [十二時]{じゅうにじ})", "“I walk from the station to school.” (walk: [歩]{ある}きます)", "“The store is open until eight.” (store: [店]{みせ}; eight o’clock: [八時]{はちじ})"]},
            "The answers are at the start of the next part."
          ]},
        {h:"Putting it together: Yến’s weekend",
          body:[
            "**Answers to Your turn 3.** (1) [授業]{じゅぎょう}は[九時]{くじ}から[十二時]{じゅうにじ}までです。 (2) [駅]{えき}から[学校]{がっこう}まで[歩]{ある}きます。 (3) [店]{みせ}は[八時]{はちじ}までです。",
            "Yến wrote a few lines about her weekend for her Japanese practice:",
            {ex:"[土曜日]{どようび}は[十時]{じゅうじ}から[三時]{さんじ}まで[大学]{だいがく}で[勉強]{べんきょう}しました。それから、まりやさんと[駅]{えき}まで[歩]{ある}きました。[駅]{えき}でパンと[牛乳]{ぎゅうにゅう}を[買]{か}いました。[日曜日]{にちようび}は、どこにも[行]{い}きませんでした。\n\nOn Saturday I studied at the university from ten to three. Then I walked to the station with Mariya. At the station I bought bread and milk. On Sunday I didn’t go anywhere.", label:"A short diary"},
            "Follow the labels. から and まで give the span of time. で marks where she studied and where she shopped. と after まりやさん means “with”, and まで after [駅]{えき} means “as far as”. と between パン and [牛乳]{ぎゅうにゅう} means “and”. In the last sentence, どこにも with a negative verb means “nowhere”.",
            "Notice [土曜日]{どようび}は and [日曜日]{にちようび}は. With は, each day becomes a topic (“as for Saturday…”), which helps when you compare two days. に is usually dropped before this は."
          ]},
        {h:"Common mistakes",
          body:[
            {table:[
                ["Mistake", "Better", "Why"],
                ["✗ [私]{わたし}はも[行]{い}きます。", "[私]{わたし}も[行]{い}きます。", "も replaces は."],
                ["✗ [友]{とも}だちで[行]{い}きます。 (for “with a friend”)", "[友]{とも}だちと[行]{い}きます。", "A person you go with takes と."],
                ["✗ ひとりと[行]{い}きます。", "ひとりで[行]{い}きます。", "“By myself” is ひとりで."],
                ["✗ [食]{た}べますと[飲]{の}みます。", "[食]{た}べます。[飲]{の}みます。", "と joins nouns only, not verbs."],
                ["✗ [何]{なに}も[食]{た}べました。", "[何]{なに}も[食]{た}べませんでした。", "[何]{なに}も needs a negative verb."]
              ]}
          ]},
        {h:"Key words",
          body:["These particles are in the Codex with the others: {{particles-o-ni-de}}.", {terms:["particle-mo", "particle-kara-made"]}]}
      ],
      try:[
        {id:"e3u2-l4-x4",
          type:"mcq",
          q:"You want to say “I’m going to the movie theater with Mariya.” 「まりやさん＿＿[映画館]{えいがかん}へ[行]{い}きます。」",
          options:[
            {t:"と", ok:true, why:"と after a person means “with”."},
            {t:"が", why:"が would make Mariya the subject: “Mariya is going to the movie theater.” The sentence is about going with her."},
            {t:"で", why:"で marks a place of action or a means. A person you go with takes と."},
            {t:"を", why:"を marks an object. Mariya is the person you go with, not the object of [行]{い}く."}
          ],
          after:2},
        {id:"e3u2-l9-x1",
          after:2,
          type:"type",
          q:"Type the particle: 「[友]{とも}だち＿＿[映画]{えいが}を[見]{み}ました。」 (“I saw a movie with a friend.”)",
          answer:"と",
          hint:"Which particle means “with” after a person?",
          hint2:"After a person, “with” is the same particle that joins nouns as “and”.",
          wrongs:[
            {v:"で", why:"で marks a place or a means, and ひとりで means “by myself”. A person you do something with takes と."},
            {v:"が", why:"が would make your friend the subject: “My friend saw a movie.” For “with a friend”, use と."}
          ],
          why:"After a person, と means “with”: [友]{とも}だちと[映画]{えいが}を[見]{み}ました.",
          book:"On paper: write the missing particle in the gap."},
        {id:"e3u2-l4-x5",
          type:"mcq",
          q:"Mariya says 「[私]{わたし}はコーヒーを[飲]{の}みます。」. You drink coffee too, just like Mariya. What do you say?",
          options:[
            {t:"[私]{わたし}もコーヒーを[飲]{の}みます。", ok:true, why:"も replaces は: “I drink coffee too.”"},
            {t:"[私]{わたし}はもコーヒーを[飲]{の}みます。", why:"も replaces は; the two never stand together like this."},
            {t:"[私]{わたし}もはコーヒーを[飲]{の}みます。", why:"も replaces は, so は disappears."},
            {t:"[私]{わたし}はコーヒーも[飲]{の}みます。", why:"This is correct Japanese, but it means “I drink coffee too” in the sense of “as well as other drinks”. Here you want “I, like Mariya, drink coffee”, so も goes after [私]{わたし}."}
          ],
          after:3},
        {id:"e3u2-l4-x11",
          type:"type",
          q:"Mariya says 「[私]{わたし}はコーヒーを[飲]{の}みます。」 Kaito drinks coffee too. Type the missing particle in his reply: 「ぼく＿＿[飲]{の}みます。」 (ぼく means “I”; many men and boys use it in casual talk.)",
          answer:"も",
          wrongs:[
            {v:"はも", why:"も replaces は; the two never go together. Say ぼくも."},
            {v:"は", why:"ぼくは[飲]{の}みます is correct Japanese, but it doesn’t say “too”. For “me too”, も replaces は."}
          ],
          why:"も means “also, too”, and it replaces は: ぼくも[飲]{の}みます, “I drink it too”.",
          after:3,
          hint:"Which particle means “too”? What happens to は?",
          hint2:"The particle for “too” takes the place of は. Type one kana.",
          book:"On paper: write the missing particle in the gap."},
        {id:"e3u2-l9-x3",
          after:3,
          type:"mcq",
          say:"きのうは何も食べませんでした。",
          q:"Listen. What did the speaker eat yesterday?",
          options:[
            {t:"Nothing", ok:true, why:"You heard 「きのうは[何]{なに}も[食]{た}べませんでした。」 [何]{なに}も with a negative verb means “nothing”."},
            {t:"A little of everything", why:"なにも with a negative verb means “nothing”, not “everything”."},
            {t:"Something, but the speaker doesn’t say what", why:"なにも + たべませんでした is a clear “didn’t eat anything”."},
            {t:"The speaker will eat nothing tomorrow.", why:"The speaker said きのう (yesterday), and ませんでした is past."}
          ],
          book:"In the app you hear: 「きのうは[何]{なに}も[食]{た}べませんでした。」 What did the speaker eat yesterday?"},
        {id:"e3u2-l4-x8",
          type:"number",
          q:"A café sign says 「[月曜日]{げつようび}から[金曜日]{きんようび}まで」. [月曜日]{げつようび} is Monday and [金曜日]{きんようび} is Friday. On how many days a week is the café open?",
          answer:5,
          tol:0,
          unit:"days",
          why:"から…まで includes both ends: Monday, Tuesday, Wednesday, Thursday and Friday. That is 5 days.",
          wrongs:[
            {v:4, tol:0, why:"4 is Friday minus Monday, which counts the gaps between days. から…まで includes both Monday and Friday, so add one: 5."},
            {v:2, tol:0, why:"The sign names two days, but から…まで means the whole span from Monday to Friday: 5 days."}
          ],
          after:6},
        {id:"e3u2-l9-x2",
          after:6,
          type:"type",
          q:"Type the particle that means “from”: 「[東京]{とうきょう}＿＿[大阪]{おおさか}まで[新幹線]{しんかんせん}で[行]{い}きます。」 (“I’ll go from Tokyo to Osaka by bullet train.”)",
          answer:"から",
          hint:"まで is “until”. What is its partner?",
          hint2:"The partner of まで is a two-kana particle that means “from”.",
          wrongs:[
            {v:"まで", why:"まで means “until” or “as far as”, and it is already after [大阪]{おおさか}. The starting point takes から."},
            {v:"に", why:"に would mark Tokyo as a destination. The starting point takes から."}
          ],
          why:"から marks the start and まで the end: [東京]{とうきょう}から[大阪]{おおさか}まで, “from Tokyo to Osaka”.",
          book:"On paper: write the missing particle in the gap."},
        {id:"e3u2-l9-x4",
          after:6,
          type:"mcq",
          say:"うちから駅まで歩きます。",
          q:"Listen. What does the speaker say?",
          options:[
            {t:"“I walk from home to the station.”", ok:true, why:"You heard 「うちから[駅]{えき}まで[歩]{ある}きます。」 から comes after the starting point (うち) and まで after the end (えき)."},
            {t:"“I walk from the station to home.”", why:"から follows the starting point. You heard うちから, so the walk starts at home."},
            {t:"“I take the bus from home to the station.”", why:"The verb is あるきます, “walk”. A bus would be バスで."},
            {t:"“I walk to the station with my family.”", why:"There is no と in the sentence. うちから means “from home”."}
          ],
          book:"In the app you hear: 「うちから[駅]{えき}まで[歩]{ある}きます。」 What does the speaker say?"},
        {id:"e3u2-l9-x5",
          after:6,
          type:"match",
          q:"Match each sentence to its meaning.",
          pairs:[
            ["[私]{わたし}も[行]{い}きます。", "I’ll go too.", "も replaces は: “I, too”."],
            ["[友]{とも}だちと[行]{い}きます。", "I’ll go with a friend.", "と after a person: “with”."],
            ["ひとりで[行]{い}きます。", "I’ll go by myself.", "ひとりで: “alone, by myself”."],
            ["だれも[行]{い}きません。", "Nobody is going.", "だれも + a negative verb: “nobody”."],
            ["[駅]{えき}まで[行]{い}きます。", "I’ll go as far as the station.", "まで after a place: “as far as”."]
          ]},
        {id:"e3u2-l4-x7",
          type:"spot",
          q:"Rodrigo wrote about his weekend. Tap the particles that are **wrong**.",
          ask:"is wrong",
          parts:[
            "[土曜日]{どようび}",
            {t:"に", flag:false, why:"Correct. A day of the week normally takes に."},
            "、[友]{とも}だち",
            {t:"と", flag:false, why:"Correct. と after a person: with a friend."},
            "[公園]{こうえん}",
            {t:"に", flag:true, why:"Wrong. Playing tennis is an action, so the place takes で: [公園]{こうえん}でテニスをしました."},
            "テニスをしました。それから、バス",
            {t:"で", flag:false, why:"Correct. The bus is the means: で."},
            "うち",
            {t:"へ", flag:false, why:"Correct. へ shows direction with [帰]{かえ}る (に would also be fine)."},
            "[帰]{かえ}りました。[日曜日]{にちようび}はうち",
            {t:"で", flag:false, why:"Correct. Reading is an action, so the place takes で."},
            "[本]{ほん}",
            {t:"に", flag:true, why:"Wrong. [本]{ほん} is the object of [読]{よ}む, so it takes を: [本]{ほん}を[読]{よ}みました."},
            "[読]{よ}みました。"
          ],
          after:6}
      ],
      apply:{intro:"Use your own schedule and the people in your life.",
        tasks:[
          {t:"Your schedule", how:["Write four sentences about your week with から and まで: times, places, or both.", "Model: 「[授業]{じゅぎょう}は[九時]{くじ}から[十二時]{じゅうにじ}までです。」「うちから[駅]{えき}まで[歩]{ある}きます。」「[月曜日]{げつようび}から[金曜日]{きんようび}まで[働]{はたら}きます。」", "Check yours. から comes after the start, and まで after the end. から and まで can go straight before です."], write:"1… 2… 3… 4…"},
          {t:"People, things and “too”", how:["Write three sentences with と (two people you do things with, and one list of two things) and two sentences with も.", "Model: 「[母]{はは}と[買]{か}い[物]{もの}をします。」「パンとコーヒーを[買]{か}います。」「[私]{わたし}も[日本語]{にほんご}を[勉強]{べんきょう}します。」", "Check yours. と after a person means “with”, and と joins nouns only. も replaces は and を, but it comes after に, で and と."], write:"…と… …と… …も…"}
        ],
        proof:"Four schedule sentences with から and まで, and five sentences with と and も."},
      read:[
        {book:"taekim", where:"Basic Grammar, “Introduction to Particles”", note:"も, which replaces は."},
        {book:"taekim", where:"Basic Grammar, “Noun-related Particles”", note:"と for “and” between nouns."}
      ]},
    {id:"e3u2-l10",
      title:"Making plans: ～ませんか, ～ましょう and ～ましょうか",
      minutes:45,
      hook:{q:"Mariya says 「いっしょにお[昼]{ひる}を[食]{た}べませんか。」 The verb ends in ません. What is she doing?", options:["Inviting you to have lunch with her", "Saying that she won’t eat lunch", "Asking whether you skipped lunch", "Telling you not to eat lunch"], answer:0, reveal:"**She is inviting you.** ～ませんか looks negative, but with いっしょに (together) it is a friendly invitation: “Would you like to have lunch together?” It is like English “Won’t you join us?”. This lesson shows how to invite, agree, offer help and say no politely."},
      goals:[
        "Invite someone politely with ～ませんか",
        "Agree to a plan with いいですね and ～ましょう",
        "Suggest a time or place, or offer help, with ～ましょうか",
        "Say no politely with すみません、…はちょっと…"
      ],
      learn:[
        {h:"Two endings for making plans",
          body:[
            "Two endings built on the ます stem let you make plans with people:",
            {table:[
                ["Ending", "Meaning", "Example"],
                ["～ませんか", "Won’t you…? Would you like to…? (an invitation)", "いっしょに[映画]{えいが}を[見]{み}ませんか。"],
                ["～ましょう", "Let’s…", "[見]{み}ましょう。"],
                ["～ましょうか", "Shall we…? Shall I…? (a suggestion or an offer)", "[何時]{なんじ}に[会]{あ}いましょうか。"]
              ]},
            "All three are built on the ます stem, the part before ます: [見]{み}ます → [見]{み}ませんか, [見]{み}ましょう, [見]{み}ましょうか. They work the same way for every verb.",
            {h:"Your turn 1"},
            "Turn each sentence into an invitation with ～ませんか:",
            {ol:["いっしょにお[茶]{ちゃ}を[飲]{の}みます。", "[土曜日]{どようび}にテニスをします。", "いっしょに[公園]{こうえん}へ[行]{い}きます。"]},
            "The answers are at the start of the next part."
          ]},
        {h:"Inviting and agreeing",
          body:[
            "**Answers to Your turn 1.** (1) いっしょにお[茶]{ちゃ}を[飲]{の}みませんか。 (2) [土曜日]{どようび}にテニスをしませんか。 (3) いっしょに[公園]{こうえん}へ[行]{い}きませんか。",
            "～ませんか looks negative, but it is a friendly invitation, like English “Won’t you join us?”. It leaves the other person room to say no, so it is the polite way to invite someone. ～ましょう is more direct. Use it once the other person has agreed, or with people you know well.",
            "To accept, people often start with **いいですね** (“Sounds good”) and then use ～ましょう with the same verb: 「いいですね。[行]{い}きましょう。」",
            "How do you know ～ませんか is an invitation and not a real negative question (“Don’t you drink?”)? From the situation, and from words such as いっしょに (together) and a day or time. When someone suggests doing something with you, it is an invitation.",
            {h:"Your turn 2"},
            "Mariya invites you: 「[日曜日]{にちようび}、いっしょに[公園]{こうえん}へ[行]{い}きませんか。」 You would like to go. Write your reply.",
            "A model answer is at the start of the next part."
          ]},
        {h:"Shall we…? Shall I…?",
          body:[
            "**Answer to Your turn 2** (a model): 「いいですね。[行]{い}きましょう。」 Check yours. You agreed first (いいですね, or はい), and you used ～ましょう with the same verb, [行]{い}きます.",
            "Once you agree to a plan, you still need a time and a place. ～ましょうか asks the other person to decide with you: “Shall we…?”",
            {ex:"[何時]{なんじ}に[会]{あ}いましょうか。 What time shall we meet?\nどこで[会]{あ}いましょうか。 Where shall we meet?\n[駅]{えき}で[会]{あ}いましょうか。 Shall we meet at the station?", label:"Deciding together"},
            "Notice the particles from the last two lessons: に for the time, and で for the place where you meet, because meeting is an action.",
            "～ましょうか can also offer help: 「[荷物]{にもつ}を[持]{も}ちましょうか。」 (“Shall I carry your bags?”).",
            {h:"Your turn 3"},
            "Write in Japanese:",
            {ol:["“Shall we meet at the station?”", "“Shall I open the window?” (open: [開]{あ}けます; window: [窓]{まど})", "“Where shall we eat?”"]},
            "The answers are at the start of the next part."
          ]},
        {h:"Saying no without saying no",
          body:[
            "**Answers to Your turn 3.** (1) [駅]{えき}で[会]{あ}いましょうか。 (2) [窓]{まど}を[開]{あ}けましょうか。 (3) どこで[食]{た}べましょうか。",
            "To decline politely, Japanese speakers rarely say a flat no. A common pattern is to say sorry and leave the sentence unfinished: 「すみません、[土曜日]{どようび}はちょっと…。」 (“Sorry, Saturday is a little…”). The listener understands.",
            {ex:"かいと: 「[日曜日]{にちようび}、いっしょにテニスをしませんか。」\nチェスカ: 「すみません、[日曜日]{にちようび}はちょっと…。」\nかいと: 「そうですか。じゃあ、また[今度]{こんど}。」\n\nKaito: “Would you like to play tennis on Sunday?” Cheska: “Sorry, Sunday is a little…” Kaito: “I see. Another time, then.”", label:"A polite no"},
            "ちょっと means “a little”, and here it stands for a reason that is left unsaid. Kaito understands at once and doesn’t ask why. また[今度]{こんど} means “another time”, a kind way to close the topic."
          ]},
        {h:"A plan, start to finish",
          body:[
            "Here is a whole plan between Mariya and Yến, from the invitation to the meeting place:",
            {ex:"まりや: 「[土曜日]{どようび}、いっしょに[映画]{えいが}を[見]{み}ませんか。」\nイエン: 「いいですね。[見]{み}ましょう。」\nまりや: 「[何時]{なんじ}に[会]{あ}いましょうか。」\nイエン: 「[一時]{いちじ}はどうですか。」\nまりや: 「いいですよ。どこで[会]{あ}いましょうか。」\nイエン: 「[駅]{えき}の[前]{まえ}で[会]{あ}いましょう。」\nまりや: 「はい、そうしましょう。」\n\nMariya: “Would you like to see a movie together on Saturday?” Yến: “Sounds good. Let’s.” Mariya: “What time shall we meet?” Yến: “How about one o’clock?” Mariya: “Fine. Where shall we meet?” Yến: “Let’s meet in front of the station.” Mariya: “Yes, let’s do that.”", label:"Making a plan"},
            "Two new phrases: **X はどうですか** means “How about X?”, a soft way to suggest something. **そうしましょう** means “Let’s do that”: そう (that way) + しましょう (let’s do)."
          ]},
        {h:"Common mistakes",
          body:[
            {table:[
                ["Mistake", "Better", "Why"],
                ["✗ いっしょに[行]{い}きましょう。 (to someone you don’t know well, before they agree)", "いっしょに[行]{い}きませんか。", "～ませんか leaves room to say no."],
                ["✗ 「[行]{い}きませんか。」「はい、[行]{い}きません。」", "「いいですね。[行]{い}きましょう。」", "To accept, answer with ～ましょう, not ません."],
                ["✗ [荷物]{にもつ}を[持]{も}ちませんか。 (to offer help)", "[荷物]{にもつ}を[持]{も}ちましょうか。", "～ませんか invites the other person to do it. ～ましょうか offers."],
                ["✗ どこに[会]{あ}いましょうか。", "どこで[会]{あ}いましょうか。", "Meeting is an action, so the place takes で."],
                ["✗ いいえ、[行]{い}きません。 (to decline)", "すみません、ちょっと…。", "A flat no can sound cold."]
              ]}
          ]},
        {h:"Key words", body:["The Codex has all the ます endings: {{masu-verbs}}.", {terms:["mashou-masenka", "masu-stem"]}]}
      ],
      try:[
        {id:"e3u2-l3-x6",
          type:"mcq",
          q:"Rodrigo wants to invite a classmate at his language school, whom he doesn’t know well, to lunch, and leave her room to say no. What should he say?",
          options:[
            {t:"いっしょにお[昼]{ひる}を[食]{た}べませんか。", ok:true, why:"～ませんか is the polite invitation: “Would you like to have lunch together?”"},
            {t:"いっしょにお[昼]{ひる}を[食]{た}べましょう。", why:"～ましょう (“Let’s…”) is more direct and assumes she wants to. It fits once she has agreed, or with close friends."},
            {t:"いっしょにお[昼]{ひる}を[食]{た}べませんでしたか。", why:"This is past: “Didn’t you have lunch together?” It isn’t an invitation."},
            {t:"いっしょにお[昼]{ひる}を[食]{た}べました。", why:"This is a past statement: “We had lunch together.”"}
          ],
          after:2},
        {id:"e3u2-l10-x1",
          after:2,
          type:"type",
          q:"Type the ending that makes an invitation: 「いっしょにコーヒーを[飲]{の}み＿＿。」 (“Would you like to have coffee together?”)",
          answer:"ませんか",
          hint:"It looks negative, and it ends in a question particle.",
          hint2:"An invitation is a negative question: the ません ending plus the question particle か.",
          wrongs:[
            {v:"のみませんか", why:"Type only the ending: [飲]{の}み is already in the sentence."},
            {v:"ません", why:"[飲]{の}みません means “I don’t drink”. Add か to make the invitation: ませんか."},
            {v:"ましょう", why:"～ましょう (“Let’s”) is more direct and doesn’t ask. The English says “Would you like to…?”, so use ～ませんか."},
            {v:"ますか", why:"[飲]{の}みますか asks about a habit or a plan: “Do you drink coffee?” To invite, use ～ませんか."}
          ],
          why:"～ませんか is the polite invitation: いっしょにコーヒーを[飲]{の}みませんか。",
          book:"On paper: write the ending in the gap."},
        {id:"e3u2-l3-x10",
          type:"type",
          q:"Mariya invites Yến: 「[土曜日]{どようび}、いっしょに[映画]{えいが}を[見]{み}ませんか。」 Yến is happy to go. Type the missing ending: 「いいですね。[見]{み}＿＿。」 (“Sounds good. Let’s.”)",
          answer:"ましょう",
          wrongs:[
            {v:"みましょう", why:"Type only the ending: [見]{み} is already in the sentence."},
            {v:"ません", why:"[見]{み}ません means “I won’t watch it”, the opposite of what Yến means. To agree to a plan, use ～ましょう."},
            {v:"ませんか", why:"～ませんか is the invitation itself. Mariya has already invited her; to accept, Yến says ～ましょう, “let’s”."}
          ],
          why:"Once someone has invited you, ～ましょう agrees to the plan: [見]{み}ましょう, “let’s (see it)”.",
          after:2,
          hint:"Which ending means “let’s”?",
          hint2:"For “let’s”, ます changes to ましょう. Type it with a small ょ (sho = しょ).",
          book:"On paper: write the ending in the gap."},
        {id:"e3u2-l10-x3",
          after:2,
          type:"mcq",
          say:"土曜日、いっしょに映画を見ませんか。",
          q:"Listen. What is the speaker doing?",
          options:[
            {t:"Inviting you to see a movie on Saturday", ok:true, why:"You heard 「[土曜日]{どようび}、いっしょに[映画]{えいが}を[見]{み}ませんか。」 いっしょに and ～ませんか make an invitation."},
            {t:"Saying they won’t see a movie on Saturday", why:"The か at the end and いっしょに (together) make it an invitation, not a statement."},
            {t:"Asking whether you saw a movie on Saturday", why:"A question about the past would end in ましたか. ～ませんか invites."},
            {t:"Telling you that the movie is on Saturday", why:"The verb is みませんか, “won’t you see?”, an invitation."}
          ],
          book:"In the app you hear: 「[土曜日]{どようび}、いっしょに[映画]{えいが}を[見]{み}ませんか。」 What is the speaker doing?"},
        {id:"e3u2-l10-x2",
          after:3,
          type:"type",
          q:"Toby sees Fumiko-san carrying two heavy bags. Type the ending for his offer: 「[持]{も}ち＿＿。」 (“Shall I carry them?”)",
          answer:"ましょうか",
          hint:"An offer of help asks the other person: “Shall I…?”",
          hint2:"An offer (“Shall I…?”) is the “let’s” ending ましょう plus the question particle か.",
          wrongs:[
            {v:"ませんか", why:"～ませんか invites Fumiko-san to carry them herself. To offer to do it, use ～ましょうか."},
            {v:"ましょう", why:"～ましょう (“Let’s”) decides for her. ～ましょうか offers and lets her say yes or no."}
          ],
          why:"～ましょうか can offer help: [持]{も}ちましょうか, “Shall I carry them?”",
          book:"On paper: write the ending in the gap."},
        {id:"e3u2-l10-x7",
          after:3,
          type:"mcq",
          q:"Rodrigo and Mariya have agreed to have lunch together. Rodrigo wants to ask where they should meet. What does he say?",
          options:[
            {t:"どこで[会]{あ}いましょうか。", ok:true, why:"～ましょうか asks “Shall we…?”, and the place where you meet takes で."},
            {t:"どこに[会]{あ}いましょうか。", why:"Meeting is an action, so the place takes で, not に."},
            {t:"どこで[会]{あ}いませんか。", why:"～ませんか invites someone to do something. They have already agreed; now he asks where, with ～ましょうか."},
            {t:"どこで[会]{あ}いましたか。", why:"ました is past: “Where did you meet?”"}
          ]},
        {id:"e3u2-l10-x4",
          after:3,
          type:"mcq",
          say:"すみません、日曜日はちょっと…。",
          q:"Listen. Kaito answers an invitation for Sunday. What does he mean?",
          options:[
            {t:"Sunday doesn’t work for him.", ok:true, why:"You heard 「すみません、[日曜日]{にちようび}はちょっと…。」 Saying sorry, naming the day and leaving ちょっと unfinished is a polite no."},
            {t:"Sunday is fine.", why:"すみません and the unfinished ちょっと… show a polite refusal."},
            {t:"He can meet for a short time on Sunday.", why:"ちょっと means “a little”, but here it stands for an unsaid reason: it is a no."},
            {t:"He is asking what day it is.", why:"There is no question here. He is turning the invitation down."}
          ],
          book:"In the app you hear: 「すみません、[日曜日]{にちようび}はちょっと…。」 What does Kaito mean?"},
        {id:"e3u2-l10-x6",
          after:3,
          type:"sort",
          q:"What is each line doing?",
          buckets:["Inviting", "Agreeing", "Offering help", "Saying no politely"],
          items:[
            {t:"[明日]{あした}、[行]{い}きませんか。", b:0, why:"～ませんか makes this an invitation."},
            {t:"いいですね。[行]{い}きましょう。", b:1, why:"いいですね followed by ～ましょう agrees to the plan."},
            {t:"[荷物]{にもつ}を[持]{も}ちましょうか。", b:2, why:"～ましょうか with something you will do for the other person is an offer."},
            {t:"すみません、[明日]{あした}はちょっと…。", b:3, why:"Saying sorry with an unfinished ちょっと… is a polite no."},
            {t:"いっしょに[食]{た}べませんか。", b:0, why:"いっしょに with ～ませんか makes this an invitation."},
            {t:"[窓]{まど}を[開]{あ}けましょうか。", b:2, why:"This is an offer to do something for the other person."}
          ]},
        {id:"e3u2-l10-x5",
          after:4,
          type:"order",
          q:"Put Yến and Mariya’s conversation in order.",
          items:[
            {t:"「[金曜日]{きんようび}、いっしょに[買]{か}い[物]{もの}をしませんか。」", why:"The invitation comes first, with ～ませんか."},
            {t:"「いいですね。しましょう。」", why:"The other person accepts with ～ましょう."},
            {t:"「[何時]{なんじ}に[会]{あ}いましょうか。」", why:"Then they decide the time with ～ましょうか."},
            {t:"「[三時]{さんじ}はどうですか。」", why:"“How about three o’clock?” answers the question about time."},
            {t:"「はい、そうしましょう。」", why:"そうしましょう, “Let’s do that”, closes the plan."}
          ]}
      ],
      apply:{intro:"Write real invitations you might send. Keep them short and kind.",
        tasks:[
          {t:"Invite someone (on paper)", how:["Write a short invitation with ～ませんか to do something on a day of your choice.", "Write an answer that accepts with ～ましょう, and a second answer that declines politely with ちょっと….", "Model: 「[土曜日]{どようび}、いっしょに[昼]{ひる}ごはんを[食]{た}べませんか。」「いいですね。[食]{た}べましょう。」「すみません、[土曜日]{どようび}はちょっと…。」", "Check yours. Use ～ませんか for the invitation and the same verb with ～ましょう to accept. To decline, use すみません and an unfinished ちょっと….", "If you have a Japanese-speaking friend or a language partner who agrees, send them your invitation."], write:"Invitation… Accepting… Declining…"},
          {t:"Fix a time and a place", how:["Continue your accepted plan: write two questions with ～ましょうか, one about the time and one about the place, and an answer to each.", "Model: 「[何時]{なんじ}に[会]{あ}いましょうか。」「[十二時]{じゅうにじ}はどうですか。」「どこで[会]{あ}いましょうか。」「[駅]{えき}で[会]{あ}いましょう。」", "Check yours. に comes after the time, and で after the meeting place."], write:"Time… Place…"}
        ],
        proof:"An invitation with an acceptance and a polite refusal, and two questions that fix a time and a place."},
      read:[
        {book:"irodori", where:"Starter, topic “What I Like to Do”, Lesson 12 “Do you want to go for a drink together?”", note:"Invitations with ～ませんか, with audio."}
      ]},
    {id:"e3u2-l11",
      title:"あります and います: what is where",
      minutes:55,
      hook:{q:"Which verb fits? 「[公園]{こうえん}に[子]{こ}どもが＿＿。」 (“There are children in the park.”)", options:["います", "あります", "です", "します"], answer:0, reveal:"**います.** Japanese has two verbs for “there is” or “there are”. います is for people and animals, living things that move by themselves. あります is for things, plants and buildings. This lesson shows both, with the words for “on”, “under”, “in” and “next to”."},
      goals:[
        "Choose あります for things and います for people and animals",
        "Say that something new is somewhere (place に thing が) and where a known thing is (thing は place に)",
        "Use position words: [上]{うえ}, [下]{した}, [中]{なか}, [前]{まえ}, [後]{うし}ろ and [隣]{となり}",
        "Say what is not there and what you have, and use で for events"
      ],
      learn:[
        {h:"Two verbs for “there is”",
          body:[
            "Japanese has two verbs for “there is” or “is (somewhere)”: [[aru-iru|あります and います]]. The choice depends on what exists:",
            {table:[
                ["Verb", "Used for", "Example"],
                ["います (いる)", "people and animals: living things that move by themselves", "[公園]{こうえん}に[犬]{いぬ}がいます。 There is a dog in the park."],
                ["あります (ある)", "things, plants, buildings, and events", "[机]{つくえ}の[上]{うえ}に[本]{ほん}があります。 There is a book on the desk."]
              ]},
            {ex:"[部屋]{へや}にベッドがあります。 There is a bed in the room.\n[駅]{えき}に[銀行]{ぎんこう}があります。 There is a bank at the station.\n[庭]{にわ}にねこがいます。 There is a cat in the garden.", label:"あります or います"},
            "Plants take あります, even though they are alive: they don’t move by themselves. A person or animal you can’t see, such as a cat hiding in a box, still takes います.",
            {h:"Your turn 1"},
            "あります or います?",
            {ol:["[部屋]{へや}にテレビが＿。", "[部屋]{へや}にねこが＿。", "[公園]{こうえん}に[木]{き}が＿。 (a tree)", "うちに[母]{はは}が＿。 (my mother)"]},
            "The answers are at the start of the next part."
          ]},
        {h:"Something new, or where a known thing is",
          body:[
            "**Answers to Your turn 1.** (1) あります: a thing. (2) います: an animal. (3) あります: a plant. (4) います: a person.",
            "Two patterns, linked to は and が from earlier in this unit:",
            {ol:["**Place に thing が あります/います** introduces something new: 「[部屋]{へや}にねこがいます。」 (“There’s a cat in the room.”)", "**Thing は place に あります/います** says where a known thing is: 「ねこは[部屋]{へや}にいます。」 (“The cat is in the room.”)"]},
            "To ask where something is, use どこに: 「トイレはどこにありますか。」 The shorter 「トイレはどこですか。」 means the same.",
            {h:"Your turn 2"},
            {ol:["Rewrite so that the dog is the known topic: [公園]{こうえん}に[犬]{いぬ}がいます。", "Rewrite so that the bank is the known topic: [駅]{えき}に[銀行]{ぎんこう}があります。", "Ask where the restroom is, with あります."]},
            "The answers are at the start of the next part."
          ]},
        {h:"Check Your turn 2",
          body:[
            "**Answers to Your turn 2.** (1) [犬]{いぬ}は[公園]{こうえん}にいます。 (2) [銀行]{ぎんこう}は[駅]{えき}にあります。 (3) トイレはどこにありますか。"
          ]},
        {h:"Position words: on, under, in, next to",
          body:[
            "Positions use の + a position word + に: [机]{つくえ}の[上]{うえ}に (on the desk), [箱]{はこ}の[中]{なか}に (in the box), [駅]{えき}の[前]{まえ}に (in front of the station), [銀行]{ぎんこう}の[隣]{となり}に (next to the bank).",
            {table:[
                ["Word", "Example"],
                ["[上]{うえ} (on, above)", "[机]{つくえ}の[上]{うえ}"],
                ["[下]{した} (under, below)", "[机]{つくえ}の[下]{した}"],
                ["[中]{なか} (in, inside)", "[箱]{はこ}の[中]{なか}"],
                ["[前]{まえ} (in front of)", "[駅]{えき}の[前]{まえ}"],
                ["[後]{うし}ろ (behind)", "[家]{いえ}の[後]{うし}ろ"],
                ["[隣]{となり} (next to)", "[銀行]{ぎんこう}の[隣]{となり}"]
              ]},
            {fig:"<svg viewBox=\"0 0 340 262\"><text x=\"170\" y=\"18\" text-anchor=\"middle\">Position words with つくえ (desk)</text><circle class=\"d-gold\" cx=\"150\" cy=\"66\" r=\"16\" stroke-width=\"2\"/><text x=\"150\" y=\"71\" text-anchor=\"middle\">上</text><text class=\"s\" x=\"190\" y=\"62\">うえ: on, above</text><rect class=\"d-panel\" x=\"70\" y=\"88\" width=\"160\" height=\"80\" rx=\"8\" stroke-width=\"2\"/><rect class=\"d-sage\" x=\"110\" y=\"106\" width=\"80\" height=\"44\" rx=\"6\" stroke-width=\"2\"/><text x=\"150\" y=\"133\" text-anchor=\"middle\">中</text><text class=\"s\" x=\"150\" y=\"182\" text-anchor=\"middle\">なか: in, inside</text><rect class=\"d-lup\" x=\"248\" y=\"112\" width=\"70\" height=\"56\" rx=\"6\" stroke-width=\"2\"/><text x=\"283\" y=\"145\" text-anchor=\"middle\">隣</text><text class=\"s\" x=\"283\" y=\"186\" text-anchor=\"middle\">となり: next to</text><circle class=\"d-rose\" cx=\"150\" cy=\"214\" r=\"16\" stroke-width=\"2\"/><text x=\"150\" y=\"219\" text-anchor=\"middle\">下</text><text class=\"s\" x=\"190\" y=\"219\">した: under</text><text class=\"s\" x=\"170\" y=\"252\" text-anchor=\"middle\">まえ (in front of) and うしろ (behind) work the same way.</text></svg>", alt:"A desk drawn as a box. A ball above it is labeled 上, うえ: on, above. A drawer inside it is labeled 中, なか: in, inside. A box to its right is labeled 隣, となり: next to. A ball below it is labeled 下, した: under. A note says まえ (in front of) and うしろ (behind) work the same way.", cap:"The pattern is always the same: thing の position に."}
          ]},
        {h:"Your turn 3: where things are",
          body:[
            "Write in Japanese:",
            {ol:["“The phone is on the desk.” (phone: スマホ)", "“The bag is under the desk.”", "“The cat is next to the bag.”"]},
            "The answers are at the start of the next part."
          ]},
        {h:"Not there, and having things",
          body:[
            "**Answers to Your turn 3.** (1) スマホは[机]{つくえ}の[上]{うえ}にあります。 (2) かばんは[机]{つくえ}の[下]{した}にあります。 (3) ねこはかばんの[隣]{となり}にいます。 The cat takes います.",
            "The negatives are ありません and いません: 「[今]{いま}、まりやさんはいません。」 (“Mariya isn’t here now.”). In Unit 3 you’ll learn the plain negative of ある, which is irregular: ない (never ✗ あらない).",
            "The same verbs say what you **have**: 「[時間]{じかん}があります。」 (“I have time.”), 「[兄]{あに}がいます。」 (“I have an older brother.”), 「[車]{くるま}がありません。」 (“I don’t have a car.”).",
            "Events use あります, and the place of an event takes で, because something happens there: 「[駅]{えき}の[前]{まえ}でお[祭]{まつ}りがあります。」 (“There’s a festival in front of the station.”). More in {{existence-aru-iru}}."
          ]},
        {h:"に or で, one more time",
          body:[
            "Now that you know あります and います, here is the full test from the particles lesson. Is something **happening** at the place? Use で. Is something or someone simply **there**? Use に.",
            {table:[
                ["Simply there: に", "Happening there: で"],
                ["[部屋]{へや}にいます。 I’m in my room.", "[部屋]{へや}で[寝]{ね}ます。 I sleep in my room."],
                ["[図書館]{としょかん}に[本]{ほん}があります。 There are books in the library.", "[図書館]{としょかん}で[本]{ほん}を[読]{よ}みます。 I read books in the library."],
                [
                  "[駅]{えき}の[前]{まえ}にカフェがあります。 There’s a café in front of the station.",
                  "[駅]{えき}の[前]{まえ}でお[祭]{まつ}りがあります。 There’s a festival in front of the station."
                ]
              ]},
            "The last pair is the one surprise. An event takes で even with あります, because an event is something that happens."
          ]},
        {h:"Common mistakes",
          body:[
            {table:[
                ["Mistake", "Better", "Why"],
                ["✗ [部屋]{へや}でねこがいます。", "[部屋]{へや}にねこがいます。", "Being somewhere: に."],
                ["✗ [犬]{いぬ}があります。", "[犬]{いぬ}がいます。", "Animals take います."],
                ["✗ まりやさんはありません。", "まりやさんはいません。", "People take います, in the negative too."],
                ["✗ [机]{つくえ}[上]{うえ}にあります。", "[机]{つくえ}の[上]{うえ}にあります。", "Position words need の after the thing."],
                ["✗ [駅]{えき}の[前]{まえ}にお[祭]{まつ}りがあります。", "[駅]{えき}の[前]{まえ}でお[祭]{まつ}りがあります。", "An event happens, so its place takes で."]
              ]}
          ]},
        {h:"Key words", body:["More examples and position words are in the Codex: {{existence-aru-iru}}.", {terms:["aru-iru"]}]}
      ],
      try:[
        {id:"e3u2-l4-x10",
          type:"type",
          q:"Fumiko looks out of the window. Type the missing verb: 「あ、[庭]{にわ}にねこが＿＿よ。」 (“Oh, there’s a cat in the garden.”)",
          answer:"います",
          wrongs:[{v:"あります", why:"あります is for things, plants and events. A cat is an animal that moves by itself, so います."}],
          why:"People and animals, living things that move by themselves, take います: [庭]{にわ}にねこがいます.",
          after:1,
          hint:"Is a cat a thing, or a living thing that moves by itself?",
          hint2:"People and animals take います. Things and plants take あります.",
          book:"On paper: write the verb in the gap."},
        {id:"e3u2-l4-x6",
          type:"mcq",
          q:"Which sentence correctly says “There is a dog in the park”?",
          options:[
            {t:"[公園]{こうえん}に[犬]{いぬ}がいます。", ok:true, why:"Place に, the dog が, and います because a dog is an animal."},
            {t:"[公園]{こうえん}に[犬]{いぬ}があります。", why:"あります is for things, plants and events. Animals take います."},
            {t:"[公園]{こうえん}で[犬]{いぬ}がいます。", why:"Where something simply is takes に. で is for the place of an action."},
            {t:"[公園]{こうえん}に[犬]{いぬ}をいます。", why:"います has no object. The thing that exists takes が."}
          ],
          after:4},
        {id:"e3u2-l11-x2",
          after:5,
          type:"type",
          q:"Type the position word: 「かぎはかばんの＿＿にあります。」 (“The key is in the bag.”)",
          answer:"なか",
          accept:["中"],
          hint:"Which word means “in, inside”?",
          hint2:"The word for “in, inside” is written 中. Type its two-kana reading.",
          wrongs:[
            {v:"うえ", why:"うえ means “on” or “above”. The key is inside the bag: なか."},
            {v:"した", why:"した means “under”. The key is inside the bag: なか."}
          ],
          why:"[中]{なか} means “in, inside”: かばんの[中]{なか}に, “in the bag”.",
          book:"On paper: write the position word in the gap."},
        {id:"e3u2-l11-x3",
          after:5,
          type:"mcq",
          say:"かぎは机の上にあります。",
          q:"Listen. Where is the key?",
          options:[
            {t:"On the desk", ok:true, why:"You heard 「かぎは[机]{つくえ}の[上]{うえ}にあります。」 うえ means “on, above”."},
            {t:"Under the desk", why:"Under would be した. You heard うえ."},
            {t:"In the desk", why:"Inside would be なか. You heard うえ."},
            {t:"Next to the desk", why:"Next to would be となり. You heard うえ."}
          ],
          book:"In the app you hear: 「かぎは[机]{つくえ}の[上]{うえ}にあります。」 Where is the key?"},
        {id:"e3u2-l11-x5",
          after:5,
          type:"match",
          q:"Match each position word to its meaning.",
          pairs:[
            ["[上]{うえ}", "on, above", "[机]{つくえ}の[上]{うえ}: on the desk."],
            ["[下]{した}", "under, below", "[机]{つくえ}の[下]{した}: under the desk."],
            ["[中]{なか}", "in, inside", "[箱]{はこ}の[中]{なか}: in the box."],
            ["[前]{まえ}", "in front of", "[駅]{えき}の[前]{まえ}: in front of the station."],
            ["[隣]{となり}", "next to", "[銀行]{ぎんこう}の[隣]{となり}: next to the bank."]
          ]},
        {id:"e3u2-l11-x1",
          after:5,
          type:"type",
          q:"Type the verb: 「[今]{いま}、[冷蔵庫]{れいぞうこ}に[牛乳]{ぎゅうにゅう}が＿＿。」 (“There’s no milk in the fridge now.”)",
          answer:["ありません", "ないです"],
          hint:"Milk is a thing, and the sentence is negative.",
          hint2:"Milk is a thing, so use あります, and make it negative in the polite form.",
          wrongs:[
            {v:"いません", why:"いません is for people and animals. Milk is a thing: ありません."},
            {v:"あります", why:"あります says there *is* milk. The sentence says there is none: ありません."},
            {v:"いないです", why:"いない is for people and animals. Milk is a thing: ありません (or ないです)."},
            {v:"あらない", why:"This form doesn’t exist. The polite negative is ありません. (The plain negative of ある is ない, which Unit 3 teaches.)"}
          ],
          why:"Milk is a thing, so it takes ある. The polite negative is ありません. ないです is right too: you hear it a lot in conversation. Unit 3 shows where ない comes from.",
          book:"On paper: write the verb in the gap."},
        {id:"e3u2-l11-x4",
          after:5,
          type:"mcq",
          say:"すみません、今日は時間がありません。",
          q:"Listen. What is the speaker’s problem?",
          options:[
            {t:"They have no time today.", ok:true, why:"You heard 「すみません、[今日]{きょう}は[時間]{じかん}がありません。」 [時間]{じかん}がありません means “I don’t have time”."},
            {t:"They don’t know what time it is.", why:"That would be a question about the time. じかんがありません means “I have no time”."},
            {t:"Nobody is there today.", why:"“Nobody” would be だれもいません. The speaker said じかんがありません."},
            {t:"They had no time yesterday.", why:"The speaker said きょう (today), and ありません is non-past."}
          ],
          book:"In the app you hear: 「すみません、[今日]{きょう}は[時間]{じかん}がありません。」 What is the speaker’s problem?"},
        {id:"e3u2-l4-x2",
          type:"sort",
          q:"Which particle goes in the blank: に or で?",
          buckets:["に", "で"],
          items:[
            {t:"[図書館]{としょかん}＿[本]{ほん}を[読]{よ}みます。", b:1, why:"Reading is an action, so the place takes で."},
            {t:"[図書館]{としょかん}＿イエンさんがいます。", b:0, why:"います says where someone is, so the place takes に."},
            {t:"[十時]{じゅうじ}＿[寝]{ね}ます。", b:0, why:"A clock time takes に."},
            {t:"バス＿[駅]{えき}へ[行]{い}きます。", b:1, why:"The bus is the means of travel: で."},
            {t:"[机]{つくえ}の[上]{うえ}＿かぎがあります。", b:0, why:"あります says where something is: に."},
            {t:"レストラン＿[昼]{ひる}ごはんを[食]{た}べます。", b:1, why:"Eating is an action, so the place takes で."},
            {t:"はし＿[食]{た}べます。", b:1, why:"Chopsticks are the tool: で."},
            {t:"[三月]{さんがつ}＿[日本]{にほん}へ[行]{い}きます。", b:0, why:"A month is a point in time: に."}
          ],
          after:6},
        {id:"e3u2-l4-x3",
          type:"sort",
          q:"Each sentence uses に. Could へ replace it?",
          buckets:["Yes, へ also works", "No, only に"],
          items:[
            {t:"[駅]{えき}に[行]{い}きます。", b:0, why:"に shows the destination of [行]{い}く, so へ also works: [駅]{えき}へ[行]{い}きます."},
            {t:"[国]{くに}に[帰]{かえ}ります。", b:0, why:"A destination with [帰]{かえ}る: へ also works."},
            {t:"[日本]{にほん}に[来]{き}ました。", b:0, why:"A destination with [来]{く}る: へ also works."},
            {t:"[三時]{さんじ}に[来]{き}ます。", b:1, why:"Here に marks a time (three o’clock). へ can’t mark time."},
            {t:"[部屋]{へや}にいます。", b:1, why:"Here に marks where someone is. へ can’t do that."},
            {t:"[月曜日]{げつようび}に[会]{あ}いましょう。", b:1, why:"Monday is a time, so only に works."}
          ],
          after:6}
      ],
      apply:{intro:"Describe the place where you are and the things in your life.",
        tasks:[
          {t:"Map one room with あります and います", how:["Pick one room where you are now.", "Write five sentences with あります or います and a position word.", "If there is a person or a pet, use います for them.", "Model: 「[机]{つくえ}の[上]{うえ}にスマホがあります。」「[机]{つくえ}の[下]{した}にかばんがあります。」「ソファの[上]{うえ}にねこがいます。」", "Check yours. The place takes に and the thing takes が. Use あります for things and plants, and います for people and animals. Put の between the thing and the position word."], write:"…の[上]{うえ}に…があります。…の[中]{なか}に…"},
          {t:"What you have", how:["Write three sentences about what you have or don’t have: time, a car, brothers or sisters, a pet.", "Model: 「[今日]{きょう}は[時間]{じかん}があります。」「[車]{くるま}がありません。」「[兄]{あに}がいます。」", "Check yours. The thing you have takes が. People and pets take います."], write:"1… 2… 3…"}
        ],
        proof:"Five sentences describing a room with あります and います, and three sentences about what you have."},
      read:[
        {book:"irodori", where:"Starter, topic “Homes and Workplaces”, Lesson 7 “There are four rooms.”", note:"Saying what there is with あります and います, with audio."}
      ]},
    {id:"e3u2-l5",
      title:"い-adjectives: big, new, fun",
      minutes:55,
      hook:{q:"Which is the correct polite way to say “It was cold yesterday”?", options:["[昨日]{きのう}は[寒]{さむ}いでした。", "[昨日]{きのう}は[寒]{さむ}かったです。", "[昨日]{きのう}は[寒]{さむ}でした。", "[昨日]{きのう}は[寒]{さむ}いだったです。"], answer:1, reveal:"**[昨日]{きのう}は[寒]{さむ}かったです。** Adjectives that end in い carry their own tense: [寒]{さむ}い becomes [寒]{さむ}かった for the past, and です only adds politeness. 「[寒]{さむ}いでした」 is a very common mistake, because it looks like the noun pattern ([休]{やす}みでした). This lesson sorts out both kinds of adjective."},
      goals:[
        "Tell い-adjectives from な-adjectives by their dictionary form",
        "Use い-adjectives before a noun ([高]{たか}い[山]{やま}) and at the end of a sentence",
        "Make the four polite forms: present, negative, past and past negative",
        "Use the irregular いい correctly (よくない, よかった)",
        "Talk about things with とても, あまり～ない and どうですか"
      ],
      learn:[
        {h:"Two kinds of adjectives",
          body:[
            {lead:"Japanese adjectives come in two kinds. They mean the same sort of things (big, quiet, new, famous), but they change their endings in different ways."},
            {table:[
                ["", "[[i-adjective|い-adjectives]]", "[[na-adjective|な-adjectives]]"],
                ["Dictionary form", "ends in い: [高]{たか}い, [新]{あたら}しい", "no ending: [静]{しず}か, [有名]{ゆうめい}"],
                ["Before a noun", "[高]{たか}い[山]{やま} (a tall mountain)", "[静]{しず}かな[町]{まち} (a quiet town)"],
                ["End of a sentence", "[山]{やま}は[高]{たか}いです。", "[町]{まち}は[静]{しず}かです。"],
                ["How they change", "the adjective itself changes", "です changes, as with nouns"]
              ]},
            "Before a noun, い-adjectives come straight before it, and な-adjectives add な (that is where the name comes from). At the end of a sentence, there is **no な**: 「✗ [町]{まち}は[静]{しず}かなです」 is wrong."
          ]},
        {h:"Common adjectives of each kind",
          body:[
            {table:[
                ["い-adjectives", "な-adjectives"],
                ["[大]{おお}きい (big)", "[静]{しず}か (quiet)"],
                ["[新]{あたら}しい (new)", "[元気]{げんき} (well, lively)"],
                ["[高]{たか}い (tall; expensive)", "[有名]{ゆうめい} (famous)"],
                ["[安]{やす}い (cheap)", "[便利]{べんり} (convenient)"],
                ["おいしい (tasty)", "きれい (pretty; clean)"],
                ["[楽]{たの}しい (fun)", "[好]{す}き (liked)"]
              ]},
            "Dictionaries show な-adjectives without な. Learner dictionaries such as Jisho.org label them “na-adjective”; Japanese dictionaries call them [形容動詞]{けいようどうし}, and い-adjectives [形容詞]{けいようし}.",
            "This lesson teaches い-adjectives. The next lesson teaches な-adjectives."
          ]},
        {h:"い-adjectives before a noun and at the end",
          body:[
            "An い-adjective goes straight before a noun, with nothing in between:",
            {ex:"[高]{たか}い[山]{やま} a tall mountain\n[新]{あたら}しいかばん a new bag\nおいしいコーヒー good coffee", label:"Before a noun"},
            "At the end of a sentence, add です to be polite. Here です doesn’t mean “is”: the adjective already says “is tall” or “is new”. です only makes it polite.",
            {ex:"この[山]{やま}は[高]{たか}いです。 This mountain is tall.\nこのかばんは[新]{あたら}しいです。 This bag is new.", label:"At the end"},
            {h:"Your turn 1"},
            "Write in Japanese:",
            {ol:["a big bag", "cheap coffee", "“This book is interesting.” (interesting: おもしろい)", "“Japanese is fun.” (fun: [楽]{たの}しい)"]},
            "The answers are at the start of the next part."
          ]},
        {h:"Check Your turn 1",
          body:[
            "**Answers to Your turn 1.** (1) [大]{おお}きいかばん (2) [安]{やす}いコーヒー (3) この[本]{ほん}はおもしろいです。 (4) [日本語]{にほんご}は[楽]{たの}しいです。 Nothing goes between the adjective and the noun."
          ]},
        {h:"Four polite forms",
          body:[
            "い-adjectives change by themselves. Take off the final い and add the new ending. Then add です to be polite.",
            {table:[
                ["", "Form", "Meaning"],
                ["Present", "[高]{たか}いです", "is expensive"],
                ["Negative", "[高]{たか}くないです", "is not expensive"],
                ["Past", "[高]{たか}かったです", "was expensive"],
                ["Past negative", "[高]{たか}くなかったです", "was not expensive"]
              ]},
            "There is a second, slightly more formal set of negatives that uses ありません: [高]{たか}くありません (is not) and [高]{たか}くありませんでした (was not). Both sets are polite and correct."
          ]},
        {h:"The tense is in the adjective, not in です",
          body:[
            {key:"With い-adjectives, the tense is in the adjective. です never changes: it only adds politeness. So [高]{たか}かったです, never ✗ [高]{たか}いでした."},
            {ex:"このかばんは[安]{やす}いです。 This bag is cheap.\n[昨日]{きのう}は[暑]{あつ}かったです。 It was hot yesterday.\nテストは[難]{むずか}しくなかったです。 The test wasn’t difficult.", label:"In sentences"}
          ]},
        {h:"Your turn 2: forms of い-adjectives",
          body:[
            {ol:["Write the four polite forms of [安]{やす}い (cheap).", "Write in Japanese: “It was fun.”"]},
            "The answers are at the start of the next part."
          ]},
        {h:"Check Your turn 2",
          body:[
            "**Answers to Your turn 2.** (1) [安]{やす}いです · [安]{やす}くないです · [安]{やす}かったです · [安]{やす}くなかったです. (2) [楽]{たの}しかったです。"
          ]},
        {h:"いい: the one irregular い-adjective",
          body:[
            "いい (good) comes from an older word, よい, and every changed form is built on よ:",
            {table:[
                ["", "Form", "Meaning"],
                ["Present", "いいです", "is good"],
                ["Negative", "よくないです", "is not good"],
                ["Past", "よかったです", "was good"],
                ["Past negative", "よくなかったです", "was not good"]
              ]},
            "So 「✗ いくないです」 and 「✗ いかったです」 are wrong. The same is true for words that end in いい, such as かっこいい (cool, good-looking): かっこよくないです.",
            "よい itself is still used, especially in writing and formal speech: 「よい[天気]{てんき}です。」",
            {ex:"「[映画]{えいが}はどうでしたか。」\n「とてもよかったです。」\n“How was the movie?” “It was very good.”", label:"A very common exchange"}
          ]},
        {h:"とても, あまり and どうですか",
          body:[
            "**とても** means “very” and goes with positive sentences: 「とても[楽]{たの}しかったです。」",
            "**あまり** means “not very” and needs a **negative** ending: 「このカレーはあまり[辛]{から}くないです。」 (“This curry isn’t very spicy.”). 「✗ あまり[辛]{から}いです」 is wrong.",
            "**どうですか** asks “How is it?”, and どうでしたか asks “How was it?”:",
            {ex:"「[日本語]{にほんご}の[勉強]{べんきょう}はどうですか。」\n「[難]{むずか}しいです。でも、[楽]{たの}しいです。」\n“How are your Japanese studies going?” “They’re hard. But they’re fun.”", label:"どうですか"},
            "To answer a yes–no question about an adjective, repeat the adjective; そうです doesn’t fit here:",
            {table:[["Question", "Yes", "No"], ["[寒]{さむ}いですか。", "はい、[寒]{さむ}いです。", "いいえ、[寒]{さむ}くないです。"], ["おいしいですか。", "はい、おいしいです。", "いいえ、あまりおいしくないです。"]]}
          ]},
        {h:"Your turn 3: answer with とても and あまり",
          body:[
            "Answer each question in Japanese:",
            {ol:["「[今日]{きょう}は[寒]{さむ}いですか。」 (Yes.)", "「その[本]{ほん}はおもしろいですか。」 (Not very.)", "「[旅行]{りょこう}はどうでしたか。」 (How was the trip? It was very fun.)"]},
            "The answers are at the start of the next part."
          ]},
        {h:"Common mistakes",
          body:[
            "**Answers to Your turn 3.** (1) はい、[寒]{さむ}いです。 (2) いいえ、あまりおもしろくないです。 (3) とても[楽]{たの}しかったです。",
            {table:[
                ["Mistake", "Better", "Why"],
                ["✗ [寒]{さむ}いでした", "[寒]{さむ}かったです", "い-adjectives carry their own past."],
                ["✗ [寒]{さむ}かったでした", "[寒]{さむ}かったです", "The past is already in かった; です doesn’t change."],
                ["✗ いくないです", "よくないです", "いい changes on よ."],
                ["✗ [高]{たか}いじゃないです", "[高]{たか}くないです", "じゃないです is for nouns and な-adjectives."],
                ["✗ あまり[高]{たか}いです", "あまり[高]{たか}くないです", "あまり needs a negative."],
                ["✗ おいしいなコーヒー", "おいしいコーヒー", "い-adjectives take nothing before a noun."]
              ]}
          ]},
        {h:"Key words: adjectives in pairs",
          body:[
            "Many common adjectives come in pairs of opposites. Learning both at once halves the work, and the pairs make good flashcards:",
            {table:[
                ["Adjective", "Opposite"],
                ["[大]{おお}きい (big)", "[小]{ちい}さい (small)"],
                ["[高]{たか}い (expensive; tall)", "[安]{やす}い (cheap) or [低]{ひく}い (low)"],
                ["[新]{あたら}しい (new)", "[古]{ふる}い (old, of things)"],
                ["[暑]{あつ}い (hot, of weather)", "[寒]{さむ}い (cold, of weather)"],
                ["[好]{す}き (liked)", "きらい (disliked)"],
                ["にぎやか (lively)", "[静]{しず}か (quiet)"]
              ]},
            "Watch [高]{たか}い: it means “expensive” for prices and “tall” or “high” for height, so its opposite depends on the meaning. And [古]{ふる}い is for things, not people: for an older person, Japanese uses other words.",
            "The full tables are in the Codex: {{i-and-na-adjectives}}.",
            {terms:["i-adjective"]}
          ]}
      ],
      try:[
        {id:"e3u2-l5-x12",
          after:8,
          type:"type",
          q:"Type the polite negative of たかい (expensive): 「このかばんは＿＿。」 (“This bag isn’t expensive.”)",
          answer:["たかくないです", "たかくありません"],
          accept:["高くないです", "高くありません"],
          hint:"Drop the final い and add the negative ending, then です.",
          hint2:"Change the final い of たかい to くない, then add です to make it polite.",
          wrongs:[
            {v:"たかくない", why:"Almost: たかくない is the plain form. The question asks for polite, so add です: たかくないです."},
            {v:"たかいじゃないです", why:"じゃないです is the negative for nouns and な-adjectives. たかい is an い-adjective: たかくないです."},
            {v:"たかいではありません", why:"ではありません is for nouns and な-adjectives. たかい changes itself: たかくないです or たかくありません."},
            {v:"たかくないでした", why:"That mixes two forms and doesn’t exist. For the present, say たかくないです."}
          ],
          why:"い-adjectives change themselves: drop い, add くない, then です. たかくないです, or the slightly more formal たかくありません.",
          book:"On paper: write the negative in the gap."},
        {id:"e3u2-l5-x2",
          type:"mcq",
          q:"How do you say “The movie was interesting” politely?",
          options:[
            {t:"[映画]{えいが}はおもしろかったです。", ok:true, why:"おもしろい is an い-adjective: drop い, add かった, then です."},
            {t:"[映画]{えいが}はおもしろいでした。", why:"い-adjectives carry their own past. です doesn’t change: おもしろかったです."},
            {t:"[映画]{えいが}はおもしろでした。", why:"This treats おもしろい like a な-adjective. It is an い-adjective: おもしろかったです."},
            {t:"[映画]{えいが}はおもしろかったでした。", why:"The past is marked twice. Only the adjective changes: おもしろかったです."}
          ],
          after:8},
        {id:"e3u2-l5-x6",
          type:"order",
          q:"Put the steps in order to make the polite past negative of [高]{たか}い (expensive).",
          items:[
            {t:"Start from the dictionary form: [高]{たか}い", why:"Every form is built from the dictionary form."},
            {t:"Take off the final い: [高]{たか}", why:"い-adjectives drop their final い before a new ending."},
            {t:"Add くなかった: [高]{たか}くなかった", why:"くなかった is the past negative ending."},
            {t:"Add です to make it polite: [高]{たか}くなかったです", why:"です goes last and only adds politeness."}
          ],
          after:8},
        {id:"e3u2-l5-x9",
          type:"type",
          q:"Type the polite way to say “was cold” ([寒]{さむ}い = cold): 「[昨日]{きのう}はとても＿＿。」 (“It was very cold yesterday.”)",
          answer:"さむかったです",
          accept:["寒かったです"],
          wrongs:[
            {v:"さむかった", why:"Almost: さむかった is the plain past. The question asks for polite, so add です: さむかったです."},
            {v:"さむいでした", why:"With い-adjectives the tense is in the adjective, not in です: drop い, add かった, then です."},
            {v:"さむかったでした", why:"The past is already in さむかった. です only adds politeness, and it doesn’t change to でした here."},
            {v:"さむいです", why:"That is “is cold”. For yesterday, make the adjective past: さむかったです."}
          ],
          why:"さむい is an い-adjective. Drop い, add かった for the past, then add です to be polite: さむかったです.",
          after:8,
          hint:"Drop the final い. Which ending makes it past?",
          hint2:"Change the final い of さむい to かった, then add です to make it polite.",
          book:"On paper: write the adjective and です in the gap."},
        {id:"e3u2-l5-x3",
          type:"mcq",
          q:"What is the polite negative of いい (good)?",
          options:[
            {t:"よくないです", ok:true, why:"いい changes on its older form よい: よくないです."},
            {t:"いくないです", why:"いい is irregular: all its changed forms are built on よ."},
            {t:"いいじゃありません", why:"じゃありません is for nouns and な-adjectives. いい is an い-adjective."},
            {t:"いいないです", why:"い-adjectives drop the final い and add くない, and いい also changes to よ: よくないです."}
          ],
          after:8},
        {id:"e3u2-l5-x8",
          type:"mcq",
          q:"Which sentence means “This curry isn’t very spicy”?",
          options:[
            {t:"このカレーはあまり[辛]{から}くないです。", ok:true, why:"あまり + a negative means “not very”."},
            {t:"このカレーはあまり[辛]{から}いです。", why:"あまり needs a negative ending. Without one the sentence is wrong."},
            {t:"このカレーはとても[辛]{から}いです。", why:"とても [辛]{から}いです means “This curry is very spicy”: the opposite."},
            {t:"このカレーはあまり[辛]{から}いじゃないです。", why:"じゃないです is the negative for nouns and な-adjectives. [辛]{から}い is an い-adjective: [辛]{から}くないです."}
          ],
          after:11},
        {id:"e3u2-l5-x10",
          type:"type",
          q:"Yến asks Toby about a café near the station. He doesn’t think much of it. Type the polite negative of いい: 「あそこは、あまり＿＿。」 (“That place isn’t very good.”)",
          answer:["よくないです", "よくありません"],
          wrongs:[
            {v:"よくない", why:"Almost: よくない is the plain form. The question asks for polite, so add です: よくないです."},
            {v:"いくないです", why:"いい is irregular: every changed form is built on よ, from the older word よい. The negative is よくないです."},
            {v:"いいじゃないです", why:"じゃないです is for な-adjectives and nouns. いい is an い-adjective, and its negative is よくないです."}
          ],
          why:"いい changes on its older form よい: よくないです, or the slightly more formal よくありません. With あまり, a negative means “not very”.",
          after:11,
          hint:"いい changes on its older form, よい.",
          hint2:"Start from よい, not いい: change the final い to くない, then add です.",
          book:"On paper: write the negative in the gap."},
        {id:"e3u2-l5-x13",
          after:11,
          type:"mcq",
          say:"きのうはとても暑かったです。",
          q:"Listen. What was yesterday like?",
          options:[
            {t:"Very hot", ok:true, why:"You heard 「きのうはとても[暑]{あつ}かったです。」 とても means “very”, and あつかった is the past of あつい."},
            {t:"Not very hot", why:"“Not very” would be あまり + a negative: あまりあつくなかったです. You heard とても."},
            {t:"Very cold", why:"Cold would be さむかった. You heard あつかった."},
            {t:"It will be hot tomorrow.", why:"The speaker said きのう (yesterday), and かった is past."}
          ],
          book:"In the app you hear: 「きのうはとても[暑]{あつ}かったです。」 What was yesterday like?"},
        {id:"e3u2-l5-x14",
          after:11,
          type:"mcq",
          say:"テストはあまりむずかしくなかったです。",
          q:"Listen. How was the test?",
          options:[
            {t:"Not very difficult", ok:true, why:"You heard 「テストはあまりむずかしくなかったです。」 あまり + a negative means “not very”, and なかった is past."},
            {t:"Very difficult", why:"“Very” would be とても with a positive form. You heard あまり + くなかった."},
            {t:"It isn’t difficult, and it is tomorrow.", why:"なかった is past: the test is over."},
            {t:"Difficult, but fun", why:"The speaker only said あまりむずかしくなかった, “not very difficult”."}
          ],
          book:"In the app you hear: 「テストはあまりむずかしくなかったです。」 How was the test?"},
        {id:"e3u2-l5-x15",
          after:12,
          type:"match",
          q:"Match each い-adjective to its opposite.",
          pairs:[
            ["[大]{おお}きい (big)", "[小]{ちい}さい (small)", "These two are opposites in size."],
            ["[新]{あたら}しい (new)", "[古]{ふる}い (old, of things)", "These two are opposites for the age of things. For people, Japanese uses other words."],
            ["[暑]{あつ}い (hot, of weather)", "[寒]{さむ}い (cold, of weather)", "These two are opposites for the weather."],
            ["[高]{たか}い (expensive)", "[安]{やす}い (cheap)", "These two are opposites for prices. When [高]{たか}い means “tall”, its opposite is [低]{ひく}い."],
            ["[長]{なが}い (long)", "[短]{みじか}い (short)", "These two are opposites in length."]
          ]}
      ],
      apply:{intro:"Describe your own things and days. Keep it simple and true.",
        tasks:[
          {t:"Describe five things", how:["Write five sentences about things around you with い-adjectives.", "Use one adjective before a noun, make one sentence negative and one past.", "Model: 「[私]{わたし}のスマホは[新]{あたら}しいです。」「これは[古]{ふる}い[本]{ほん}です。」「このコーヒーはあまりおいしくないです。」「[昨日]{きのう}は[寒]{さむ}かったです。」", "Check yours. Nothing comes between the adjective and the noun. The past is in the adjective (かった), never いでした. Use あまり only with a negative."], write:"1… 2… 3… 4… 5…"},
          {t:"How was it?", how:["Think of something you did recently: a meal, a movie, a class, a trip.", "Write the question 「…はどうでしたか。」 and two answers: one with とても and one with あまり.", "Model: 「[映画]{えいが}はどうでしたか。」「とてもおもしろかったです。」「あまりよくなかったです。」", "Check yours. いい becomes よかった and よくなかった."], write:"…はどうでしたか。 …"}
        ],
        proof:"Five sentences with い-adjectives (one before a noun, one negative, one past), and a question with two answers."},
      read:[
        {book:"taekim", where:"Basic Grammar, “Adjectives”", note:"な-adjectives and い-adjectives, including the irregular いい."},
        {book:"irodori", where:"Starter, topic “Walking around Town”, Lesson 14 “It’s a big building, isn’t it.”", note:"Describing places with adjectives, with audio."}
      ]},
    {id:"e3u2-l12",
      title:"な-adjectives, and saying what you like",
      minutes:60,
      hook:{q:"Which sentence correctly says “The room is clean”?", options:["「[部屋]{へや}はきれいです。」", "「[部屋]{へや}はきれいなです。」", "「[部屋]{へや}はきれいいです。」", "「[部屋]{へや}はきれです。」"], answer:0, reveal:"**「[部屋]{へや}はきれいです。」** きれい ends in い, but it is a な-adjective: the い is part of the word. な-adjectives take な only before a noun (きれいな[部屋]{へや}), never at the end of a sentence. This lesson teaches the second kind of adjective, and how to say what you like."},
      goals:[
        "Use な-adjectives before nouns ([静]{しず}かな[町]{まち}) and at the end of a sentence, without な",
        "Make the four polite forms, which change like nouns",
        "Recognize look-alikes such as きれい and きらい, and the pre-noun forms [大]{おお}きな and [小]{ちい}さな",
        "Say what you like and dislike with [好]{す}き and きらい, softened with あまり",
        "Describe a place in a few sentences, joining two with ですが"
      ],
      learn:[
        {h:"な-adjectives before a noun and at the end",
          body:[
            {lead:"な-adjectives get their name from the な they take before a noun."},
            {ex:"[静]{しず}かな[町]{まち} a quiet town\n[有名]{ゆうめい}な[人]{ひと} a famous person\n[便利]{べんり}なアプリ a handy app", label:"Before a noun"},
            "At the end of a sentence there is **no な**: 「この[町]{まち}は[静]{しず}かです。」 「✗ [静]{しず}かなです」 is a mistake.",
            {table:[
                ["な-adjective", "Meaning"],
                ["[静]{しず}か", "quiet"],
                ["にぎやか", "lively, busy with people"],
                ["[元気]{げんき}", "well, lively"],
                ["[有名]{ゆうめい}", "famous"],
                ["[便利]{べんり}", "convenient, handy"],
                ["[親切]{しんせつ}", "kind"],
                ["[暇]{ひま}", "free, not busy"],
                ["きれい", "pretty; clean"]
              ]},
            {h:"Your turn 1"},
            "Write in Japanese:",
            {ol:["a convenient station", "a kind person", "“This room is quiet.”"]},
            "The answers are at the start of the next part."
          ]},
        {h:"Check Your turn 1",
          body:[
            "**Answers to Your turn 1.** (1) [便利]{べんり}な[駅]{えき} (2) [親切]{しんせつ}な[人]{ひと} (3) この[部屋]{へや}は[静]{しず}かです。 な before the noun, and no な before です."
          ]},
        {h:"Four polite forms: they change like nouns",
          body:[
            "な-adjectives don’t change themselves. Instead, です changes, exactly as it does after a noun such as [学生]{がくせい}:",
            {table:[
                ["", "Form", "Meaning"],
                ["Present", "[静]{しず}かです", "is quiet"],
                ["Negative", "[静]{しず}かではありません / じゃありません", "is not quiet"],
                ["Past", "[静]{しず}かでした", "was quiet"],
                ["Past negative", "[静]{しず}かではありませんでした / じゃありませんでした", "was not quiet"]
              ]},
            "As with nouns, you will also hear じゃないです (is not) and じゃなかったです (was not) in polite conversation.",
            {ex:"この[町]{まち}は[静]{しず}かです。 This town is quiet.\n[昔]{むかし}、この[町]{まち}は[有名]{ゆうめい}じゃありませんでした。 This town wasn’t famous in the past.\n[昨日]{きのう}は[暇]{ひま}でした。 I was free yesterday.", label:"In sentences"},
            {fig:"<svg viewBox=\"0 0 340 384\"><text x=\"170\" y=\"18\" text-anchor=\"middle\">Four polite forms</text><rect class=\"d-rose\" x=\"8\" y=\"30\" width=\"158\" height=\"34\" rx=\"8\" stroke-width=\"2\"/><text x=\"87\" y=\"52\" text-anchor=\"middle\">い: たかい</text><rect class=\"d-sage\" x=\"174\" y=\"30\" width=\"158\" height=\"34\" rx=\"8\" stroke-width=\"2\"/><text x=\"253\" y=\"52\" text-anchor=\"middle\">な: しずか</text><rect class=\"d-panel\" x=\"8\" y=\"72\" width=\"158\" height=\"54\" rx=\"6\" stroke-width=\"1.5\"/><text class=\"s\" x=\"18\" y=\"90\">present</text><text x=\"87\" y=\"114\" text-anchor=\"middle\">たかいです</text><rect class=\"d-panel\" x=\"174\" y=\"72\" width=\"158\" height=\"54\" rx=\"6\" stroke-width=\"1.5\"/><text class=\"s\" x=\"184\" y=\"90\">present</text><text x=\"253\" y=\"114\" text-anchor=\"middle\">しずかです</text><rect class=\"d-panel\" x=\"8\" y=\"134\" width=\"158\" height=\"54\" rx=\"6\" stroke-width=\"1.5\"/><text class=\"s\" x=\"18\" y=\"152\">negative</text><text x=\"87\" y=\"176\" text-anchor=\"middle\">たかくないです</text><rect class=\"d-panel\" x=\"174\" y=\"134\" width=\"158\" height=\"54\" rx=\"6\" stroke-width=\"1.5\"/><text class=\"s\" x=\"184\" y=\"152\">negative</text><text x=\"253\" y=\"176\" text-anchor=\"middle\">しずかじゃありません</text><rect class=\"d-panel\" x=\"8\" y=\"196\" width=\"158\" height=\"54\" rx=\"6\" stroke-width=\"1.5\"/><text class=\"s\" x=\"18\" y=\"214\">past</text><text x=\"87\" y=\"238\" text-anchor=\"middle\">たかかったです</text><rect class=\"d-panel\" x=\"174\" y=\"196\" width=\"158\" height=\"54\" rx=\"6\" stroke-width=\"1.5\"/><text class=\"s\" x=\"184\" y=\"214\">past</text><text x=\"253\" y=\"238\" text-anchor=\"middle\">しずかでした</text><rect class=\"d-panel\" x=\"8\" y=\"258\" width=\"158\" height=\"74\" rx=\"6\" stroke-width=\"1.5\"/><text class=\"s\" x=\"18\" y=\"276\">past negative</text><text x=\"87\" y=\"308\" text-anchor=\"middle\">たかくなかったです</text><rect class=\"d-panel\" x=\"174\" y=\"258\" width=\"158\" height=\"74\" rx=\"6\" stroke-width=\"1.5\"/><text class=\"s\" x=\"184\" y=\"276\">past negative</text><text x=\"253\" y=\"300\" text-anchor=\"middle\">しずかじゃ</text><text x=\"253\" y=\"320\" text-anchor=\"middle\">ありませんでした</text><text class=\"s\" x=\"87\" y=\"356\" text-anchor=\"middle\">the adjective changes</text><text class=\"s\" x=\"253\" y=\"356\" text-anchor=\"middle\">です changes</text><text class=\"s\" x=\"170\" y=\"378\" text-anchor=\"middle\">いい → よくない, よかった, よくなかった</text></svg>", alt:"Two columns. Left, the い-adjective たかい: たかいです, たかくないです, たかかったです, たかくなかったです; the adjective itself changes. Right, the な-adjective しずか: しずかです, しずかじゃありません, しずかでした, しずかじゃありませんでした; です changes. A note at the bottom: いい becomes よくない, よかった, よくなかった.", cap:"い-adjectives change their own ending. な-adjectives keep their shape and let です change, like nouns."},
            {h:"Your turn 2"},
            "Write the four polite forms of [暇]{ひま} (free, not busy). Use じゃありません for the negatives.",
            "The answers are at the start of the next part."
          ]},
        {h:"Look-alikes: きれい, きらい and friends",
          body:[
            "**Answers to Your turn 2.** [暇]{ひま}です · [暇]{ひま}じゃありません · [暇]{ひま}でした · [暇]{ひま}じゃありませんでした. They work exactly like [学生]{がくせい}です in the first lesson.",
            "A few な-adjectives end in い, which makes them look like い-adjectives. The most common are **きれい** (pretty; clean), **きらい** ([嫌]{きら}い, disliked) and **[有名]{ゆうめい}** (famous). They follow the な pattern:",
            {table:[["✗ Wrong", "✓ Right"], ["きれくないです", "きれいじゃありません"], ["きれかったです", "きれいでした"], ["きれい[部屋]{へや}", "きれいな[部屋]{へや}"]]},
            "There is no rule you can see from the outside, so learn these few by heart. When in doubt, look the word up: a dictionary will say “na-adjective”.",
            {h:"[大]{おお}きな and [小]{ちい}さな"},
            "[大]{おお}きい and [小]{ちい}さい are い-adjectives, but you will also see [大]{おお}きな and [小]{ちい}さな before nouns: [大]{おお}きな[家]{いえ} (a big house). These are special pre-noun forms, not な-adjectives: you can’t say 「✗ [大]{おお}きです」. At the end of a sentence, always use [大]{おお}きいです."
          ]},
        {h:"[好]{す}き and きらい: likes and dislikes",
          body:[
            "[好]{す}き (liked) and きらい (disliked) are な-adjectives, and the thing you like or dislike takes **が**, not を:",
            {ex:"[私]{わたし}はねこが[好]{す}きです。 I like cats.\nチェスカさんは[料理]{りょうり}がきらいです。 Cheska doesn’t like cooking.\n[好]{す}きな[食]{た}べ[物]{もの}は[何]{なん}ですか。 What’s your favorite food?", label:"が with すき and きらい"},
            "きらい is a strong word, like “hate” in some contexts. To be gentle, many people say あまり[好]{す}きじゃありません (“I don’t like it much”) instead.",
            "In a negative sentence you will often hear は instead of が: 「[魚]{さかな}はあまり[好]{す}きじゃありません。」 The は sets fish apart from other foods (“Fish, I don’t like much”). Both are correct: が simply says what you don’t like, and は adds that contrast.",
            {h:"Your turn 3"},
            "Write three sentences about yourself: one thing you like, one thing you don’t like much, and the question “What’s your favorite food?”",
            "A model answer is at the start of the next part."
          ]},
        {h:"Describing a place",
          body:[
            "**Answer to Your turn 3** (a model; yours will be different): 「[私]{わたし}は[音楽]{おんがく}が[好]{す}きです。」「[私]{わたし}は[魚]{さかな}があまり[好]{す}きじゃありません。」「[好]{す}きな[食]{た}べ[物]{もの}は[何]{なん}ですか。」 Check yours. が comes after the thing you like, and あまり goes with a negative. な comes before the noun in [好]{す}きな[食]{た}べ[物]{もの}.",
            "Now you can describe a place with both kinds of adjectives. Here is a short description of a town:",
            {ex:"[私]{わたし}の[町]{まち}は[小]{ちい}さいです。でも、とてもにぎやかです。[駅]{えき}の[前]{まえ}に[新]{あたら}しいカフェがあります。コーヒーは[安]{やす}くないですが、おいしいです。\nMy town is small. But it’s very lively. There’s a new café in front of the station. The coffee isn’t cheap, but it’s good.", label:"Describing a place"},
            "In the last sentence, が after です means “but”, joining two sentences. It is a polite, very common way to contrast two facts.",
            "To join two adjectives (“cheap and tasty”) you need the て-form, [安]{やす}くて, which Unit 3 teaches ({{te-form}})."
          ]},
        {h:"Common mistakes",
          body:[
            {table:[
                ["Mistake", "Better", "Why"],
                ["✗ [町]{まち}は[静]{しず}かなです", "[町]{まち}は[静]{しず}かです", "No な at the end of a sentence."],
                ["✗ [静]{しず}か[町]{まち}", "[静]{しず}かな[町]{まち}", "な-adjectives need な before a noun."],
                ["✗ [元気]{げんき}くないです", "[元気]{げんき}じゃありません", "な-adjectives change like nouns."],
                ["✗ きれくないです", "きれいじゃありません", "きれい is a な-adjective."],
                ["✗ ねこを[好]{す}きです", "ねこが[好]{す}きです", "The thing you like takes が."],
                ["✗ [大]{おお}きです", "[大]{おお}きいです", "[大]{おお}きな is only for before a noun."]
              ]}
          ]},
        {h:"Key words, and what comes next",
          body:[
            "You have now met the core of N5 grammar for polite sentences: nouns with です, questions, pointing words, verbs with ます, eight particles, あります and います, and two kinds of adjectives. The full tables are in {{i-and-na-adjectives}} and the other Codex entries for this unit.",
            "Unit 3 builds on all of this: the て-form, requests and permission, ～ています, plain forms, counters, numbers and dates. Unit 4 teaches the N5 kanji and vocabulary you have been reading with furigana.",
            "The words in these lessons will come back again and again. A short daily review in the Kanji Lab keeps them fresh, and it is normal to need several reviews before a word sticks.",
            {lab:"kl-n5-vocab", t:"Practice: N5 vocabulary, a little every day"},
            {lab:"kl-n5", t:"Practice: the N5 kanji you have been reading with furigana"},
            {terms:["na-adjective"]}
          ]}
      ],
      try:[
        {id:"e3u2-l5-x5",
          type:"mcq",
          q:"Which phrase means “a quiet room”?",
          options:[
            {t:"[静]{しず}かな[部屋]{へや}", ok:true, why:"Before a noun, a な-adjective takes な."},
            {t:"[静]{しず}か[部屋]{へや}", why:"な is missing. [静]{しず}か is a な-adjective, so it needs な before [部屋]{へや}."},
            {t:"[静]{しず}かい[部屋]{へや}", why:"[静]{しず}か isn’t an い-adjective, so there is no い to add."},
            {t:"[静]{しず}かの[部屋]{へや}", why:"の joins two nouns. [静]{しず}か is a な-adjective, so it takes な."}
          ],
          after:2},
        {id:"e3u2-l5-x4",
          type:"match",
          q:"Match each Japanese phrase to its meaning.",
          pairs:[
            ["[静]{しず}かでした", "was quiet", "A な-adjective with でした is the past."],
            ["[静]{しず}かじゃありません", "is not quiet", "A な-adjective with じゃありません is the present negative."],
            ["[静]{しず}かじゃありませんでした", "was not quiet", "A な-adjective with じゃありませんでした is the past negative."],
            ["[静]{しず}かな[町]{まち}", "a quiet town", "Before a noun, a な-adjective takes な."],
            ["[町]{まち}は[静]{しず}かです。", "The town is quiet.", "At the end of a sentence there is no な: [静]{しず}かです."]
          ],
          after:3},
        {id:"e3u2-l5-x11",
          type:"type",
          q:"Type the missing ending, the past negative of a な-adjective: 「[昔]{むかし}、この[町]{まち}は[有名]{ゆうめい}＿＿。」 (“In the past, this town wasn’t famous.”)",
          answer:["じゃありませんでした", "ではありませんでした", "じゃなかったです", "ではなかったです"],
          wrongs:[
            {v:"くなかったです", why:"く endings are for い-adjectives. [有名]{ゆうめい} is a な-adjective, so it changes like a noun: じゃありませんでした."},
            {v:"じゃありません", why:"That is the present, “isn’t famous”. For the past, add でした: じゃありませんでした."},
            {v:"でした", why:"でした says it *was* famous. For “wasn’t”, use じゃありませんでした."}
          ],
          why:"な-adjectives change like nouns: [有名]{ゆうめい}じゃありませんでした, or ではありませんでした in writing. じゃなかったです is also common in polite conversation.",
          after:3,
          hint:"な-adjectives change like nouns. What is the past of じゃありません?",
          hint2:"な-adjectives change like nouns: じゃありません + でした, or ではありませんでした.",
          book:"On paper: write the ending in the gap."},
        {id:"e3u2-l5-x1",
          type:"sort",
          q:"Sort these adjectives: い-adjective or な-adjective?",
          buckets:["い-adjective", "な-adjective"],
          items:[
            {t:"[高]{たか}い", b:0, why:"This is an ordinary い-adjective: [高]{たか}くない, [高]{たか}かった."},
            {t:"[静]{しず}か", b:1, why:"It has no final い, so it is a な-adjective: [静]{しず}かな[町]{まち}."},
            {t:"きれい", b:1, why:"This is a look-alike: it ends in い, but it is a な-adjective: きれいな[部屋]{へや}."},
            {t:"[新]{あたら}しい", b:0, why:"This is an ordinary い-adjective: [新]{あたら}しくない."},
            {t:"[有名]{ゆうめい}", b:1, why:"This is a な-adjective: [有名]{ゆうめい}な[人]{ひと}."},
            {t:"[寒]{さむ}い", b:0, why:"This is an ordinary い-adjective: [寒]{さむ}かった."},
            {t:"きらい", b:1, why:"This is a look-alike: きらい is a な-adjective, as in きらいな[食]{た}べ[物]{もの}."},
            {t:"[大]{おお}きい", b:0, why:"This is an い-adjective: [大]{おお}きくない. ([大]{おお}きな is a special pre-noun form, not a な-adjective.)"}
          ],
          after:3},
        {id:"e3u2-l12-x2",
          after:3,
          type:"type",
          q:"Type the polite past of きれい: 「[昨日]{きのう}の[海]{うみ}はとても＿＿。」 (“The sea was very beautiful yesterday.”)",
          answer:"きれいでした",
          accept:["綺麗でした"],
          hint:"きれい is a な-adjective, so it changes like a noun.",
          hint2:"な-adjectives change like nouns: add the past of です after きれい.",
          wrongs:[
            {v:"きれいだった", why:"きれいだった is the plain past (Unit 3). This sentence is polite, so use でした."},
            {v:"きれかったです", why:"かった is the past for い-adjectives. きれい is a な-adjective, so its past is きれいでした."},
            {v:"きれいかったです", why:"かった is for い-adjectives, and the い in きれい is part of the word. Say きれいでした."},
            {v:"きれいです", why:"That is the present. Yesterday needs the past: きれいでした."}
          ],
          why:"な-adjectives change like nouns: きれいです → きれいでした.",
          book:"On paper: write the past form in the gap."},
        {id:"e3u2-l5-x7",
          type:"spot",
          q:"Cheska wrote about a trip last week. Tap the adjective forms that are **wrong**.",
          ask:"is wrong",
          parts:[
            "[町]{まち}は",
            {t:"にぎやかでした", flag:false, why:"Correct. にぎやか (lively) is a な-adjective: にぎやかでした."},
            "。ホテルは",
            {t:"きれかったです", flag:true, why:"Wrong. きれい is a な-adjective, so its past is きれいでした."},
            "。でも、[部屋]{へや}は",
            {t:"[静]{しず}かくなかったです", flag:true, why:"Wrong. [静]{しず}か is a な-adjective: [静]{しず}かじゃありませんでした (or じゃなかったです)."},
            "。[食]{た}べ[物]{もの}は",
            {t:"おいしいでした", flag:true, why:"Wrong. おいしい is an い-adjective, so the past is おいしかったです."},
            "。[人]{ひと}は",
            {t:"[親切]{しんせつ}でした", flag:false, why:"Correct. [親切]{しんせつ} (kind) is a な-adjective: [親切]{しんせつ}でした."},
            "。[天気]{てんき}は",
            {t:"あまりよくなかったです", flag:false, why:"Correct. あまり + a negative, and いい becomes よくなかった."},
            "。"
          ],
          after:3},
        {id:"e3u2-l12-x1",
          after:5,
          type:"type",
          q:"Type the particle: 「かいとさんは[音楽]{おんがく}＿＿[好]{す}きです。」 (“Kaito likes music.”)",
          answer:"が",
          hint:"The thing someone likes doesn’t take を.",
          hint2:"With 好き, the thing someone likes takes が. Type one kana.",
          wrongs:[
            {v:"を", why:"[好]{す}き is a な-adjective, not a verb, so the thing you like takes が, not を."},
            {v:"に", why:"に marks a time or a destination. The thing you like takes が."},
            {v:"は", why:"は is possible when you contrast music with other things (“music, he likes”). For a plain statement of what someone likes, use が."}
          ],
          why:"With [好]{す}き and きらい, the thing someone likes or dislikes takes が: [音楽]{おんがく}が[好]{す}きです.",
          book:"On paper: write the missing particle in the gap."},
        {id:"e3u2-l12-x4",
          after:5,
          type:"mcq",
          say:"魚はあまり好きじゃありません。",
          q:"Listen. How does the speaker feel about fish?",
          options:[
            {t:"They don’t like it much.", ok:true, why:"You heard 「[魚]{さかな}はあまり[好]{す}きじゃありません。」 あまり + a negative means “not very”: a gentle way to say you don’t like something."},
            {t:"They like it very much.", why:"“Very much” would be とても or [大好]{だいす}き. You heard あまり…じゃありません."},
            {t:"They hate it.", why:"A strong dislike would be きらい. あまり[好]{す}きじゃありません is softer."},
            {t:"They like fish, but not meat.", why:"Meat isn’t mentioned. The speaker only said they don’t like fish much."}
          ],
          book:"In the app you hear: 「[魚]{さかな}はあまり[好]{す}きじゃありません。」 How does the speaker feel about fish?"},
        {id:"e3u2-l12-x5",
          after:5,
          type:"mcq",
          q:"Rodrigo wants to say “I like Japanese anime.” Which sentence is right?",
          options:[
            {t:"[日本]{にほん}のアニメが[好]{す}きです。", ok:true, why:"The thing you like takes が, and [好]{す}き takes です with no な at the end."},
            {t:"[日本]{にほん}のアニメを[好]{す}きです。", why:"[好]{す}き is a な-adjective, not a verb, so the thing you like takes が, not を."},
            {t:"[日本]{にほん}のアニメが[好]{す}きなです。", why:"な appears only before a noun. At the end of a sentence, say [好]{す}きです."},
            {t:"[日本]{にほん}のアニメが[好]{す}きいです。", why:"[好]{す}き is a な-adjective; there is no い to add."}
          ]},
        {id:"e3u2-l12-x3",
          after:5,
          type:"mcq",
          say:"この町は静かですが、とても便利です。",
          q:"Listen. What does the speaker say about the town?",
          options:[
            {t:"It’s quiet, but very convenient.", ok:true, why:"You heard 「この[町]{まち}は[静]{しず}かですが、とても[便利]{べんり}です。」 ですが joins two sentences with “but”."},
            {t:"It’s lively and very convenient.", why:"Lively would be にぎやか. The speaker said しずか, “quiet”."},
            {t:"It’s quiet, and not very convenient.", why:"The second half is とてもべんりです, “very convenient”, not a negative."},
            {t:"It was quiet in the past.", why:"Both halves use です, so they are about now."}
          ],
          book:"In the app you hear: 「この[町]{まち}は[静]{しず}かですが、とても[便利]{べんり}です。」 What does the speaker say about the town?"}
      ],
      apply:{intro:"Describe your own world with adjectives. Keep it simple and true.",
        tasks:[
          {t:"Describe your town and your home", how:["Write four sentences about where you live: two with い-adjectives and two with な-adjectives (for example [静]{しず}か, [便利]{べんり}, にぎやか, [大]{おお}きい, [新]{あたら}しい).", "Make one of them negative and one past, and use one adjective before a noun.", "Model: 「[私]{わたし}の[町]{まち}は[小]{ちい}さいですが、[便利]{べんり}です。」「[駅]{えき}の[前]{まえ}に[静]{しず}かなカフェがあります。」「[昔]{むかし}、この[町]{まち}はにぎやかじゃありませんでした。」「[昨日]{きのう}は[寒]{さむ}かったです。」", "Check yours. な comes only before a noun. な-adjectives change like nouns (でした, じゃありません), while い-adjectives change themselves (かった, くない)."], write:"[私]{わたし}の[町]{まち}は…です。…な…です。…"},
          {t:"Likes and dislikes", how:["Write three things you like with が[好]{す}きです and two things you don’t like much with あまり[好]{す}きじゃありません.", "Ask a friend, family member or language partner who agrees: 「[好]{す}きな[食]{た}べ[物]{もの}は[何]{なん}ですか。」 and note the answer.", "Check yours. Use が, not を, before [好]{す}き. Always use あまり with a negative."], write:"…が[好]{す}きです。…はあまり[好]{す}きじゃありません。"},
          {t:"Start a daily review habit", how:["Open the Kanji Lab and try the N5 vocabulary deck for a short session.", "Do the same tomorrow and the day after. Notice which words from this unit you already recognize.", "Note any word you keep forgetting; it will come back in the review until it sticks."], write:"Day 1… Day 2… Day 3… Words I keep forgetting…"}
        ],
        proof:"Four sentences about your town with both kinds of adjectives (one negative, one past, one before a noun), five likes and dislikes, and notes from three short Kanji Lab sessions."},
      read:[{book:"taekim", where:"Basic Grammar, “Adjectives”", note:"な-adjectives and い-adjectives, including the irregular いい."}]}
  ],
  checkpoint:["e3u2-q02", "e3u2-q05", "e3u2-q11", "e3u2-q15", "e3u2-q20", "e3u2-q24", "e3u2-q31", "e3u2-q36", "e3u2-q23", "e3u2-q37", "e3u2-q46", "e3u2-q38"],
  cpBank:[
    {id:"e3u2-cp01",
      lesson:"e3u2-l1",
      level:1,
      q:"Mariya is telling Fumiko about Rodrigo. How does she say “Rodrigo is Mexican”?",
      options:[
        {t:"「ロドリゴはさんメキシコ[人]{じん}です。」", why:"さん goes straight after the name: ロドリゴさん. The particle は comes after that."},
        {t:"「ロドリゴさんはメキシコ[人]{じん}ですか。」", why:"か at the end turns the sentence into a question: “Is Rodrigo Mexican?”"},
        {t:"「ロドリゴさんはメキシコ[人]{じん}です。」", ok:true, why:"X は Y です: the topic (ロドリゴさん) with は, then what he is, then です."},
        {t:"「ロドリゴさんをメキシコ[人]{じん}です。」", why:"を marks the object of a verb. The person the sentence is about is the topic, so it takes は."}
      ]},
    {id:"e3u2-cp02",
      lesson:"e3u2-l1",
      level:2,
      q:"Fumiko asks Yến 「[昨日]{きのう}は[休]{やす}みでしたか。」. Yến had classes yesterday. Which answer is right?",
      options:[
        {t:"「いいえ、[休]{やす}みじゃありません。」", why:"This is present: “It isn’t a day off.” For yesterday, add でした: じゃありませんでした."},
        {t:"「いいえ、[休]{やす}みじゃありませんでした。」", ok:true, why:"The past negative of a noun with です: じゃありません + でした. いいえ fits, because it was not a day off."},
        {t:"「いいえ、[休]{やす}みでした。」", why:"いいえ (no) and [休]{やす}みでした (it was a day off) contradict each other."},
        {t:"「いいえ、[休]{やす}みじゃありませんでしたです。」", why:"ありませんでした is already polite. Don’t add です after it."}
      ]},
    {id:"e3u2-cp03",
      lesson:"e3u2-l2",
      level:2,
      q:"Cheska calls down the stairs: 「トビーさん、[私]{わたし}のくつはどこですか。」 Her shoes are right next to Toby, by the front door. What does he say?",
      options:[
        {t:"「そこです。」", why:"そこ is near the listener. The shoes are next to Toby, the speaker, and far from Cheska."},
        {t:"「あそこです。」", why:"あそこ is far from both people. The shoes are right next to Toby."},
        {t:"「ここです。」", ok:true, why:"ここ is the place near the speaker. The shoes are next to Toby, so he says ここ."},
        {t:"「どこです。」", why:"どこ is the question word “where?”. It asks; it doesn’t answer."}
      ]},
    {id:"e3u2-cp04",
      lesson:"e3u2-l7",
      level:3,
      q:"One evening Fumiko asks 「だれがカレーを[作]{つく}りましたか。」 Kaito made it. What is the most natural answer?",
      options:[
        {t:"「ぼくは[作]{つく}りました。」", why:"With は, ぼく becomes the topic or a contrast (“I, at least, made it”), so it doesn’t simply answer だれ. The word that answers a question word takes が, like だれが."},
        {t:"「ぼくが[作]{つく}りました。」", ok:true, why:"ぼく answers だれ, so it is the new information and takes が. [作]{つく}りました is past, because the curry is already made."},
        {t:"「ぼくが[作]{つく}ります。」", why:"The non-past ます form means a habit or the future: “I will make it.” The curry is already made, so use the past."},
        {t:"「ぼくを[作]{つく}りました。」", why:"を marks the object, the thing made. This would mean that someone made Kaito."}
      ]},
    {id:"e3u2-cp05",
      lesson:"e3u2-l8",
      level:1,
      q:"Rodrigo is making ます forms. For which verb does he simply take off る and add ます?",
      options:[
        {t:"[走]{はし}る (to run)", why:"[走]{はし}る is on the list of godan exceptions, so it becomes [走]{はし}ります."},
        {t:"[起]{お}きる (to get up)", ok:true, why:"An i-sound (き) comes before る, and it isn’t an exception, so it is ichidan: [起]{お}きます."},
        {t:"[乗]{の}る (to ride, get on)", why:"An o-sound (の) comes before る, so it is godan: [乗]{の}ります."},
        {t:"[作]{つく}る (to make)", why:"A u-sound (く) comes before る, so it is godan: [作]{つく}ります."}
      ]},
    {id:"e3u2-cp06",
      lesson:"e3u2-l10",
      level:2,
      q:"Fumiko is cooking dinner for everyone. Cheska wants to offer to wash the dishes. What does she say?",
      options:[
        {t:"「お[皿]{さら}を[洗]{あら}いませんか。」", why:"～ませんか invites the other person: “Won’t you wash the dishes?” Cheska wants to do it herself."},
        {t:"「お[皿]{さら}を[洗]{あら}いますか。」", why:"This asks about Fumiko’s plans: “Will you wash the dishes?” It doesn’t offer anything."},
        {t:"「お[皿]{さら}を[洗]{あら}いました。」", why:"ました is past: “I washed the dishes.” Dinner isn’t even finished yet."},
        {t:"「お[皿]{さら}を[洗]{あら}いましょうか。」", ok:true, why:"～ましょうか can offer help: “Shall I wash the dishes?” Fumiko is still free to say yes or no."}
      ]},
    {id:"e3u2-cp07",
      lesson:"e3u2-l8",
      level:3,
      q:"Rodrigo wants to tell Mariya “I’ll come at seven tomorrow.” くる means “to come”. Which sentence is right?",
      options:[
        {t:"「[明日]{あした}、[七時]{しちじ}にくます。」", why:"くる is irregular: its ます form is きます, not くます."},
        {t:"「[明日]{あした}に、[七時]{しちじ}にきます。」", why:"Time words relative to now, such as [明日]{あした}, take no particle. Only the clock time takes に."},
        {t:"「[明日]{あした}、[七時]{しちじ}にきました。」", why:"ました is past: “I came.” For tomorrow, use the non-past ます."},
        {t:"「[明日]{あした}、[七時]{しちじ}にきます。」", ok:true, why:"くる is irregular, so it becomes きます. [明日]{あした} takes no particle, and the clock time [七時]{しちじ} takes に."}
      ]},
    {id:"e3u2-cp08",
      lesson:"e3u2-l4",
      level:2,
      q:"Cheska writes her reports in English. Which particle fills the gap? 「レポートは[英語]{えいご}＿＿[書]{か}きます。」",
      options:[
        {t:"で", ok:true, why:"で marks the means, tool or language: [英語]{えいご}で[書]{か}きます, “I write (them) in English”."},
        {t:"に", why:"に marks a point in time, a destination or where something is. A language you use takes で."},
        {t:"を", why:"を marks the object, the thing written. Here the reports are the topic, and English is the language they are written in."},
        {t:"と", why:"と means “with” after a person, or “and” between nouns. It can’t mark the language you use."}
      ]},
    {id:"e3u2-cp09",
      lesson:"e3u2-l11",
      level:3,
      q:"Toby points to a building far from both him and a visitor. How does he say “There’s a post office over there”?",
      options:[
        {t:"「あそこに[郵便局]{ゆうびんきょく}がいます。」", why:"います is for people and animals. A building takes あります."},
        {t:"「あれに[郵便局]{ゆうびんきょく}があります。」", why:"あれ means “that thing”. For a place, use あそこ."},
        {t:"「あそこで[郵便局]{ゆうびんきょく}があります。」", why:"で marks where something happens. A building that is simply there takes に."},
        {t:"「あそこに[郵便局]{ゆうびんきょく}があります。」", ok:true, why:"あそこ is a place far from both people; place に thing が あります introduces a building that is there."}
      ]},
    {id:"e3u2-cp10",
      lesson:"e3u2-l12",
      level:1,
      q:"[元気]{げんき} (healthy, well) is a な-adjective. Which is its polite negative?",
      options:[
        {t:"[元気]{げんき}くないです", why:"くない is the ending for い-adjectives. な-adjectives change like nouns."},
        {t:"[元気]{げんき}なじゃありません", why:"な appears only before a noun, not before じゃありません."},
        {t:"[元気]{げんき}じゃありません", ok:true, why:"な-adjectives change like nouns: [元気]{げんき}です → [元気]{げんき}じゃありません."},
        {t:"[元気]{げんき}じゃありませんでした", why:"This is the past negative: “wasn’t well”. The present negative stops at じゃありません."}
      ]},
    {id:"e3u2-cp11",
      lesson:"e3u2-l5",
      level:2,
      q:"Toby saw a movie yesterday, and it wasn’t good. How does he say so politely? 「[昨日]{きのう}の[映画]{えいが}は＿＿。」",
      options:[
        {t:"いくなかったです", why:"いい changes on よ in all its other forms, so the negative starts よく-, not いく-."},
        {t:"よくないでした", why:"い-adjectives carry their own past: ない becomes なかった, then add です."},
        {t:"いいじゃありませんでした", why:"じゃありませんでした is for nouns and な-adjectives. いい is an い-adjective."},
        {t:"よくなかったです", ok:true, why:"いい changes on よ: よくない (not good) → よくなかった (wasn’t good), plus です for politeness."}
      ]},
    {id:"e3u2-cp12",
      lesson:"e3u2-l12",
      level:3,
      q:"Cheska wants to say “My room is small, but it’s bright.” Which sentence is correct?",
      options:[
        {t:"「[部屋]{へや}は[小]{ちい}さいと[明]{あか}るいです。」", why:"と joins nouns only. To join two sentences with “but”, use ですが."},
        {t:"「[部屋]{へや}は[小]{ちい}さいですが、[明]{あか}るいです。」", ok:true, why:"が after です means “but” and joins two sentences: “It’s small, but it’s bright.”"},
        {t:"「[部屋]{へや}は[小]{ちい}さいでも、[明]{あか}るいです。」", why:"でも starts a new sentence: [小]{ちい}さいです。でも、[明]{あか}るいです。 To join the two in one sentence, use ですが."},
        {t:"「[部屋]{へや}は[小]{ちい}さいですが、[明]{あか}るくないです。」", why:"[明]{あか}るくないです means “it isn’t bright”, the opposite of what Cheska wants to say."}
      ]}
  ],
  codex:[
    {id:"japanese-sentence-basics",
      title:"Japanese sentence basics: は, です and の",
      aka:["X は Y です", "です", "the copula", "の (possessive)"],
      tags:["japanese", "grammar", "n5"],
      summary:"The first Japanese sentence pattern: a topic marked by は, a comment, and the polite copula です, with its negative and past forms, and の to join nouns.",
      levels:{starter:[
          "The most basic Japanese sentence says that one thing is another: 「まりやさんは[学生]{がくせい}です。」 (“Mariya is a student.”).",
          "It has three parts. **まりやさん** is the topic, what you are talking about. **は** is a particle that marks the topic; as a particle it is pronounced わ. **[学生]{がくせい}です** is the comment: です works like “is”, “am” or “are”, and it is polite.",
          "Some things English speakers find surprising: です is the same for I, you, she and they; there are no words for “a” and “the”; most nouns have no plural; and the verb part always comes last.",
          "Japanese also leaves out what is obvious. Once everyone knows you are talking about yourself, you drop [私]{わたし}は: 「はじめまして。まりやです。[学生]{がくせい}です。」",
          "Use さん after other people’s names, never after your own.",
          {key:"Topic + は + comment + です. Leave out the topic when it’s clear."}
        ],
        builder:[
          "**Four forms of です.** The ending carries the tense and the negative:",
          {table:[
              ["", "Present", "Past"],
              ["Affirmative", "[学生]{がくせい}です", "[学生]{がくせい}でした"],
              ["Negative", "[学生]{がくせい}ではありません / じゃありません", "[学生]{がくせい}ではありませんでした / じゃありませんでした"]
            ]},
          "ではありません is the most formal and suits writing. じゃ is the spoken short form of では. じゃないです and じゃなかったです are also polite and common in conversation. Don’t add です after ありません.",
          "**Questions.** Add か: 「[学生]{がくせい}ですか。」 Answer noun questions with はい、そうです or いいえ、ちがいます, or repeat the noun ({{question-sentences}}).",
          "**の joins two nouns.** The first noun describes the second: who owns it ([私]{わたし}の[本]{ほん}, my book), what kind it is ([日本語]{にほんご}の[先生]{せんせい}, a teacher of Japanese) or where it belongs ([大学]{だいがく}の[友]{とも}だち, a friend from university). The describing noun always comes first. You can chain の ([私]{わたし}の[友]{とも}だちの[名前]{なまえ}, my friend’s name) and drop the second noun when it is clear: 「[私]{わたし}のです。」 (“It’s mine.”).",
          "**Leaving things out.** After the first sentence, drop what is clear: 「まりやです。[学生]{がくせい}です。」 sounds natural; repeating [私]{わたし}は in every sentence does not.",
          "**Names and “you”.** さん goes after other people’s family or given names; [先生]{せんせい} replaces it for teachers and doctors. Instead of あなた, people usually say the listener’s name with さん.",
          {table:[
              ["Japanese", "English"],
              ["ふみこさんは[大家]{おおや}さんです。", "Fumiko-san is the landlady."],
              ["[昨日]{きのう}は[休]{やす}みでした。", "Yesterday was a day off."],
              ["イエンさんのかばんじゃありません。", "It isn’t Yến’s bag."]
            ]}
        ],
        pro:[
          "**Why は is read わ.** Over the centuries, Japanese changed how は sounded in the middle of words, and the particle came to be pronounced わ. The 1946 spelling reform ([現代]{げんだい}かなづかい, revised in 1986 as [現代]{げんだい}[仮名]{かな}[遣]{づか}い) wrote most words as they sound, but kept the particles は, へ and を in their old spelling. That is why the topic particle is written は and read わ.",
          "**です and だ.** です is the polite copula. Its plain partner is だ (「[学生]{がくせい}だ。」), used in casual speech and some writing; Unit 5 teaches it. Academic writing uses である ({{desu-masu-and-dearu}}).",
          "**は is not “=”.** X は Y です means “as for X, it’s Y”, which is looser than an equals sign. A famous example: at a restaurant, 「[私]{わたし}はうなぎです。」 means “I’ll have the eel”, not “I am an eel”. The topic sets the scene (my order), and the comment fills it in. Context decides.",
          "**Leaving things out.** Japanese drops any part of the sentence that the listener can recover: the topic, the object, even the noun after の. English needs “I”, “you” and “it” in almost every sentence; Japanese often has none. Learners usually sound more natural when they drop [私]{わたし}は after the first sentence.",
          "**Formality of negatives.** ではありません is the most formal. じゃありません and じゃないです are a little less formal, and about equal. All three are polite. In formal writing, use ではありません.",
          "**A trap with はい and いいえ.** はい means “that’s right” and いいえ “that’s not right”. To a negative question (「[昨日]{きのう}は[休]{やす}みじゃありませんでしたか。」 “Wasn’t yesterday a day off?”), はい usually confirms the negative: 「はい、[休]{やす}みじゃありませんでした。」 (“Right, it wasn’t.”). When the speaker is really checking a guess (“It was a day off, wasn’t it?”), answers vary, so listen to the whole answer, not just the first word. With a positive question, use いいえ before a negative answer."
        ]},
      related:["question-sentences", "particles-wa-ga", "i-and-na-adjectives", "desu-masu-and-dearu"],
      sources:[
        {t:"Japanese grammar (Wikipedia)", url:"https://en.wikipedia.org/wiki/Japanese_grammar"},
        {t:"IRODORI: Japanese for Life in Japan (The Japan Foundation)", url:"https://www.irodori.jpf.go.jp/en/about.html"}
      ],
      checked:"2026-11"},
    {id:"question-sentences",
      title:"Questions and pointing words: か, question words, これ・それ・あれ",
      aka:["か", "question words", "ko-so-a-do", "これ それ あれ どれ", "この その あの どの", "ここ そこ あそこ どこ"],
      tags:["japanese", "grammar", "n5"],
      summary:"How to ask yes–no questions with か, where question words go, how to answer, and the ko-so-a-do pointing words for things, nouns, places and directions.",
      levels:{starter:[
          "To ask a yes–no question in Japanese, add か to the end of the sentence. Nothing else moves: 「まりやさんは[学生]{がくせい}です。」 becomes 「まりやさんは[学生]{がくせい}ですか。」 In speech your voice rises a little at the end.",
          "Answer with はい (yes) or いいえ (no). For questions about nouns, short answers are はい、そうです and いいえ、ちがいます.",
          "Question words such as [何]{なん} (what), だれ (who) and どこ (where) go **exactly where the answer will go**: 「それは[何]{なん}ですか。」「これはペンです。」",
          "Pointing words come in families that start with こ, そ, あ and ど. こ is near me, そ is near you, あ is far from both of us, and ど asks “which?”. So これ is “this one”, それ “that one (near you)”, あれ “that one over there” and どれ “which one?”.",
          {key:"か makes a question; the question word stands where the answer goes; こ near me, そ near you, あ far, ど which."}
        ],
        builder:[
          {table:[
              ["Series", "Thing, or before a noun", "Place", "Polite direction"],
              ["こ (near me)", "これ / この", "ここ", "こちら"],
              ["そ (near you)", "それ / その", "そこ", "そちら"],
              ["あ (far from both)", "あれ / あの", "あそこ", "あちら"],
              ["ど (question)", "どれ / どの", "どこ", "どちら"]
            ]},
          "これ-words stand alone (「これは[本]{ほん}です。」). この-words need a noun after them (「この[本]{ほん}は[私]{わたし}のです。」). Don’t point at people with これ or あれ; say この[人]{ひと}, あの[人]{ひと}, or politely あの[方]{かた}. Introduce someone with 「こちらはさとうさんです。」",
          "When you and the listener stand side by side, これ is near both of you, それ a little away and あれ far away.",
          {table:[
              ["Question word", "Meaning"],
              ["[何]{なん} / [何]{なに}", "what"],
              ["だれ (polite: どなた)", "who"],
              ["どこ", "where"],
              ["いつ", "when"],
              ["どれ", "which one (of three or more)"],
              ["どの + noun", "which (noun)"],
              ["いくら", "how much (price)"]
            ]},
          "A question word as subject takes が: 「どれがイエンさんのかさですか。」 ({{particles-wa-ga}}).",
          "**Asking politely.** Start with すみません (excuse me), and use the polite partners where they exist: どなた for だれ, こちら, そちら and どちら for places and directions. Store and station staff use them with you all the time: 「お[手洗]{てあら}いはあちらです。」 (“The restrooms are over there.”).",
          "**Answers.** For nouns, そうです and ちがいます work. For verbs and adjectives, repeat the verb or adjective: 「[行]{い}きますか。」「はい、[行]{い}きます。」「[寒]{さむ}いですか。」「いいえ、[寒]{さむ}くないです。」"
        ],
        pro:[
          "**[何]{なん} or [何]{なに}?** 何 is usually read なん before です, だ and の ([何]{なん}ですか, [何]{なん}の[本]{ほん}) and with counters ([何時]{なんじ}, [何人]{なんにん}). Before particles such as を, が and も, it is read なに: [何]{なに}を[食]{た}べますか. A few words have both readings in use (for example 何で, なんで or なにで), so check a dictionary when you meet a new one. 「✗ [何]{なに}ですか」 is a common learner mistake.",
          "**どれ or どちら?** どれ chooses among three or more; for a choice between two, Japanese uses どちら (or casual どっち): 「コーヒーとお[茶]{ちゃ}と、どちらがいいですか。」 Unit 3 covers comparisons.",
          "**Talking about something just mentioned.** そ-words also point back to something the other person has just said, not only to things near them: 「[明日]{あした}は[休]{やす}みです。」「それはいいですね。」 (“Tomorrow’s a day off.” “That’s nice.”). あ-words point to something both speakers already know.",
          "**Negative questions.** In Japanese, はい and いいえ usually agree or disagree with the statement in the question. To 「パーティーに[行]{い}きませんでしたか。」 (“Didn’t you go to the party?”), someone who didn’t go answers 「はい、[行]{い}きませんでした。」 (“That’s right, I didn’t.”). This is a tendency, not an iron rule: when a negative question is really checking a guess (“You went, didn’t you?”), people often answer with the positive. And in the non-past, ～ませんか is usually an invitation, not a question about facts ({{masu-verbs}}).",
          "**Question marks.** Formal Japanese writing usually ends a か question with 。. ？ is common in casual writing, messages and for questions without か, such as rising casual questions (「[行]{い}く？」).",
          "**か alone and polite forms.** In polite speech, か after です or ます is normal. In casual speech, a bare か after a plain verb can sound rough, so people rely on rising intonation instead; Unit 5 explains casual questions."
        ]},
      related:["japanese-sentence-basics", "particles-wa-ga", "masu-verbs"],
      sources:[
        {t:"Japanese grammar: demonstratives (Wikipedia)", url:"https://en.wikipedia.org/wiki/Japanese_grammar"},
        {t:"Japanese particles (Wikipedia)", url:"https://en.wikipedia.org/wiki/Japanese_particles"}
      ],
      checked:"2026-11"},
    {id:"particles-wa-ga",
      title:"は and が: topic and subject",
      aka:["wa vs ga", "topic marker", "subject marker", "は vs が"],
      tags:["japanese", "grammar", "particles", "n5"],
      summary:"A beginner’s guide to the two particles that mark “who or what”: は for a topic already in the conversation, が for a subject that is new or important information.",
      levels:{starter:[
          "Japanese has two particles that can come after the “who” or “what” of a sentence: は and が. Learners meet them on day one and keep refining them for years, so it is fine to start simple.",
          "**は marks the topic**: something already known, which you are now saying something about. 「ふみこさんは[大家]{おおや}さんです。」 (“As for Fumiko-san, she’s the landlady.”) The new information comes **after** は.",
          "**が marks the subject when it is the new information**: the answer to “who?” or “which?”. 「ふみこさんが[大家]{おおや}さんです。」 (“Fumiko-san is the landlady”: she’s the one.) The new information comes **before** が.",
          "One rule never fails at this level: **a question word as the subject takes が**, never は. 「だれが[先生]{せんせい}ですか。」 And the word that answers it takes が too.",
          {key:"Known topic → は, news after it. Question word or its answer → が."}
        ],
        builder:[
          "Five uses of が and は that cover N5:",
          {table:[
              ["Use", "Example", "Note"],
              ["Question word as subject", "どれがまりやさんのですか。", "Never ✗ どれは"],
              ["Answer to that question", "これがまりやさんのです。", "The answer is the new information"],
              ["Something new that exists", "[部屋]{へや}にねこがいます。", "With あります and います"],
              ["Likes, dislikes, skills", "ねこが[好]{す}きです。", "With [好]{す}き, きらい, [上手]{じょうず}, わかる"],
              ["Known topic", "ねこは[部屋]{へや}にいます。", "は, then the new part"]
            ]},
          "Compare the two existence patterns. 「[部屋]{へや}にねこがいます。」 introduces a cat (“There’s a cat in the room”). Once the cat is known, it becomes the topic: 「ねこは[部屋]{へや}にいます。」 (“The cat is in the room.”).",
          "**は for contrast.** は can also contrast one thing with others: 「[魚]{さかな}は[食]{た}べます。」 suggests “Fish, I eat (but maybe not other things)”. You will notice this use more and more.",
          "**も replaces both.** 「[私]{わたし}も[学生]{がくせい}です。」 replaces は; 「[犬]{いぬ}もいます。」 replaces が.",
          "**Two common mistakes.** 「✗ だれは[来]{き}ますか」: a question word can’t be a topic, so it takes が. 「✗ ねこを[好]{す}きです」: [好]{す}き is not an action verb, so the thing you like takes が, not を.",
          {tip:"Ask where the new information is. If it comes before the particle, use が. If it comes after the particle, use は."}
        ],
        pro:[
          "Linguists describe several distinct uses of each particle. Two for が matter early:",
          {list:["**Exhaustive-listing が:** “X, and only X”. 「トビーさんが[来]{き}ました。」 in answer to “Who came?” means Toby is the one who came.", "**Neutral-description が:** reporting a whole new event or scene with nothing in it already known: 「あ、[雨]{あめ}が[降]{ふ}っています。」 (“Oh, it’s raining.”). Here there is no topic at all."]},
          "And two for は: the **thematic は** (a known topic) and the **contrastive は** (this one, as opposed to others). Contrastive は often appears with negatives: 「[肉]{にく}は[食]{た}べません。」 (“Meat, I don’t eat”, implying other things I do).",
          "**は stacks on other particles.** は can replace が and を, but it is added after other particles: [東京]{とうきょう}には (as for in Tokyo), [図書館]{としょかん}では (as for at the library), [友]{とも}だちとは. The same is true of も.",
          "**In clauses, が wins.** Inside a clause that describes a noun or gives a reason, the subject normally takes が even if it would be a topic in a main sentence: 「[私]{わたし}が[好]{す}きな[食]{た}べ[物]{もの}」 (“the food I like”). You will meet this pattern from Unit 5.",
          "**Don’t over-apply rules.** Real speakers choose は or が by what the listener knows and what they want to stress. When two sentences are both possible, they usually mean different things. Exercises in this course always give enough context for one answer.",
          "The Wikipedia example captures the core: 「[犬]{いぬ}がサンドを[食]{た}べている。」 answers “What’s going on?” (a new scene), while 「[犬]{いぬ}はサンドを[食]{た}べている。」 answers “What is the dog doing?” (the dog is already the topic)."
        ]},
      related:["japanese-sentence-basics", "question-sentences", "particles-o-ni-de"],
      sources:[
        {t:"Japanese grammar: topic and subject (Wikipedia)", url:"https://en.wikipedia.org/wiki/Japanese_grammar"},
        {t:"Japanese particles (Wikipedia)", url:"https://en.wikipedia.org/wiki/Japanese_particles"}
      ],
      checked:"2026-11"},
    {id:"particles-o-ni-de",
      title:"Particles を, に, で, へ, と, も, から and まで",
      aka:["case particles", "を に で", "particle of place", "particle of time"],
      tags:["japanese", "grammar", "particles", "n5"],
      summary:"The core N5 particles that label objects, times, places, directions, means and companions, with a clear test for に versus で and for when へ can replace に.",
      levels:{starter:[
          "A particle is a small word that comes **after** a noun and labels its job, like a sticker. English uses word order and words like “at”, “to” and “with”; Japanese uses particles.",
          {table:[
              ["Particle", "Job"],
              ["を (read お)", "the object: パンを[食]{た}べます"],
              ["に", "a point in time, a destination, where something is"],
              ["へ (read え)", "direction: toward"],
              ["で", "where an action happens; the means"],
              ["と", "with (a person); and (nouns)"],
              ["も", "also, too"],
              ["から / まで", "from; until"]
            ]},
          "Three particles keep an old spelling: は is read わ, へ is read え and を is read お. Because the particles carry the meaning, Japanese word order is fairly free, as long as the verb comes last.",
          "The trickiest pair is に and で, because both can mean “at”. Ask: is something **happening** there, or is something just **there**? If something happens there, use で (「[図書館]{としょかん}で[勉強]{べんきょう}します。」). If something is just there, use に (「[図書館]{としょかん}にいます。」).",
          {key:"Particles follow nouns. Action happens で; things exist に."}
        ],
        builder:[
          "**に for time** marks clock times, dates, months and years: [六時]{ろくじ}に, [三月]{さんがつ}に. Days of the week usually take に too. Time words relative to now take **no particle**: [今日]{きょう}, [明日]{あした}, [昨日]{きのう}, [今]{いま}, [毎日]{まいにち}, [来週]{らいしゅう}.",
          "**に or へ for destinations.** With [行]{い}く, [来]{く}る and [帰]{かえ}る, both are correct: [駅]{えき}に/へ[行]{い}きます. へ stresses direction. へ can’t mark time or where something is.",
          "**で for place and means.** [家]{いえ}で[晩]{ばん}ごはんを[食]{た}べます (place of action); バスで, はしで, [日本語]{にほんご}で (means). On foot is [歩]{ある}いて, not ✗ [足]{あし}で.",
          "**と** means “with” after a person, and “and” between nouns in a complete list: パンとたまご. It never joins verbs, adjectives or sentences.",
          "**も** replaces は, が and を ([私]{わたし}も, [肉]{にく}も) and follows other particles ([駅]{えき}にも, [友]{とも}だちとも). With a question word and a negative: [何]{なに}も[食]{た}べません (I don’t eat anything), だれもいません (nobody is there).",
          "**から** and **まで** mark the start and end of a span in time or space, and can stand before です: 「[授業]{じゅぎょう}は[九時]{くじ}からです。」 With days, the span includes both ends.",
          "**Existence.** Place に + thing が + あります (things, plants, events) or います (people, animals). See {{existence-aru-iru}}.",
          "**All together:** 「[土曜日]{どようび}に[友]{とも}だちとバスで[公園]{こうえん}へ[行]{い}きます。」 (time に, companion と, means で, direction へ)."
        ],
        pro:[
          "**を with movement.** With verbs of movement, を marks the space you move through or leave: 「[公園]{こうえん}を[散歩]{さんぽ}します。」 (I walk in the park), 「[道]{みち}を[渡]{わた}ります。」 (I cross the road), 「[家]{いえ}を[出]{で}ます。」 (I leave home). This is not an object in the English sense, but it is standard N5–N4 Japanese.",
          "**Verbs that take に for a person.** Some verbs mark the other person with に: 「[友]{とも}だちに[会]{あ}います。」 (I meet a friend), and verbs of giving, telling and asking mark the receiver with に. Learn these with the verb.",
          "**Exceptions to the action test.** A few verbs that look like actions mark the place with に, because they put you in a place or keep you there: [住]{す}む (live somewhere, 「[町]{まち}に[住]{す}んでいます」), [座]{すわ}る (sit down on or in something: いすに[座]{すわ}ります), [泊]{と}まる (stay overnight: ホテルに[泊]{と}まります). Learn the に with the verb. Events, on the other hand, use で even with あります: 「[駅]{えき}の[前]{まえ}でお[祭]{まつ}りがあります。」, because something happens there.",
          "**と versus や.** と lists everything: パンとたまご (bread and eggs, that’s all). や gives examples from a longer list: パンやたまご (bread, eggs and so on). や is N5 vocabulary too.",
          "**まで versus までに.** まで marks how long something continues (“until”): 「[五時]{ごじ}まで[働]{はたら}きます。」 までに marks a deadline (“by”): 「[五時]{ごじ}までに[来]{き}てください。」 Most course books teach it a little later (around N4), but it helps to know it early.",
          "**へ before の.** へ can keep its meaning before の, which に can’t do: [母]{はは}への[手紙]{てがみ} (a letter to my mother).",
          "**Days of the week.** Textbooks usually teach [日曜日]{にちようび}に with に, and that is always correct. In conversation people often drop it, especially when the day is the topic: 「[日曜日]{にちようび}は[休]{やす}みです。」"
        ]},
      related:["particles-wa-ga", "masu-verbs", "existence-aru-iru"],
      sources:[
        {t:"Japanese particles (Wikipedia)", url:"https://en.wikipedia.org/wiki/Japanese_particles"},
        {t:"IRODORI: Japanese for Life in Japan (The Japan Foundation)", url:"https://www.irodori.jpf.go.jp/en/about.html"}
      ],
      checked:"2026-11"},
    {id:"existence-aru-iru",
      title:"あります and います: there is, there are",
      aka:["ある and いる", "aru and iru", "existence verbs", "there is / there are", "position words"],
      tags:["japanese", "grammar", "verbs", "n5"],
      summary:"How to say that something exists, where it is, and what you have, with あります for things and events and います for people and animals, the two sentence patterns, and position words such as うえ (on) and まえ (in front of).",
      levels:{starter:[
          "English uses one phrase, “there is”, for everything. Japanese has two verbs, and the choice depends on **what** exists:",
          {table:[
              ["Verb", "Used for", "Example"],
              ["います (いる)", "people and animals", "[公園]{こうえん}に[犬]{いぬ}がいます。 (There’s a dog in the park.)"],
              ["あります (ある)", "things, plants, buildings, events", "[机]{つくえ}の[上]{うえ}に[本]{ほん}があります。 (There’s a book on the desk.)"]
            ]},
          "A simple test: can it move by itself? Then use います. A tree is alive, but it can’t walk away, so it takes あります: 「[公園]{こうえん}に[木]{き}があります。」",
          "The place takes に, and the thing that exists takes が. The negatives are ありません and いません: 「[今]{いま}、まりやさんはいません。」 (“Mariya isn’t here now.”)",
          "Like other verbs, they come at the end of the sentence and don’t change for one or many: 「[犬]{いぬ}がいます。」 can mean one dog or several.",
          "The same verbs say what you **have**: 「[時間]{じかん}があります。」 (I have time), 「[兄]{あに}がいます。」 (I have an older brother).",
          {key:"People and animals: います. Everything else: あります. Place に, thing が."}
        ],
        builder:[
          "**Two patterns.** Which one you use depends on whether the thing is new or already known (the は and が idea from {{particles-wa-ga}}):",
          {table:[
              ["Pattern", "Use", "Example"],
              ["Place に thing が あります/います", "introduces something new", "[部屋]{へや}にねこがいます。 (There’s a cat in the room.)"],
              ["Thing は place に あります/います", "says where a known thing is", "ねこは[部屋]{へや}にいます。 (The cat is in the room.)"]
            ]},
          "**Questions.** Ask what or who is there with が: 「[部屋]{へや}に[何]{なに}がありますか。」「だれがいますか。」 Ask where with は: 「[駅]{えき}はどこにありますか。」 For “nothing” and “nobody”, use も with the negative: [何]{なに}もありません, だれもいません.",
          "**Position words.** Use the place + の + a position word + に:",
          {table:[
              ["Position word", "Meaning", "Example"],
              ["[上]{うえ}", "on, above", "[机]{つくえ}の[上]{うえ}に"],
              ["[下]{した}", "under, below", "いすの[下]{した}に"],
              ["[中]{なか}", "in, inside", "[箱]{はこ}の[中]{なか}に"],
              ["[前]{まえ}", "in front of", "[駅]{えき}の[前]{まえ}に"],
              ["[後]{うし}ろ", "behind", "うちの[後]{うし}ろに"],
              ["[隣]{となり}", "next to", "[銀行]{ぎんこう}の[隣]{となり}に"]
            ]},
          "**A short cut with です.** When the topic is already known, 「トイレはどこにありますか。」 is often shortened to 「トイレはどこですか。」, and the answer to 「あそこです。」",
          "**Having.** 「[車]{くるま}がありません。」 (I don’t have a car), 「[子]{こ}どもがいます。」 (I have children). Family members and pets take います; things and time take あります.",
          "**Events** such as festivals, parties, tests and meetings take あります. Their place takes で, because something happens there, and their time takes に: 「[土曜日]{どようび}に[駅]{えき}の[前]{まえ}でお[祭]{まつ}りがあります。」 ({{particles-o-ni-de}})."
        ],
        pro:[
          "**Living or not is what counts, not the word.** The same word can take either verb. A live fish in a tank: 「[魚]{さかな}がいます。」 Fish for dinner in the fridge: 「[魚]{さかな}があります。」 Plants take あります, even though they are alive.",
          "**Three verbs that sound alike.** いる (be, exist) is ichidan: います. [要]{い}る (need) is godan: [要]{い}ります. [入]{はい}る (enter) is read はいる and is godan too. Don’t let the sound fool you ({{verb-groups}}).",
          "**ある’s irregular negative.** ある is a regular godan verb in the ます form (あります, ありません), but its plain negative is ない, never ✗ あらない. いる’s plain negative is the regular いない. Units 3 and 5 teach the plain forms ({{nai-and-ta-forms}}).",
          "**に versus で again.** The existence pattern is the clearest case of the に/で test: being somewhere takes に (「[図書館]{としょかん}にいます」), doing something there takes で (「[図書館]{としょかん}で[勉強]{べんきょう}します」). Events are the one twist: they take あります, but their place takes で, because an event is something that happens.",
          "**State, not action.** あります and います describe a state, so their non-past already means “now”: 「[今]{いま}、[部屋]{へや}にいます。」 (I’m in my room now). With action verbs, “now” needs ～ています (Unit 3).",
          "**Polite and humble partners.** In stores, offices and announcements you will hear more formal forms: ございます for あります (「トイレは[二階]{にかい}にございます。」), おります as a humble form of います, and いらっしゃいます as a respectful form for other people (「[先生]{せんせい}はいらっしゃいますか。」). You don’t need to use them yet; they belong to keigo ({{keigo-system}}).",
          "**Counting what exists.** To say how many, put the number and counter before the verb, with no particle: 「[犬]{いぬ}が[二匹]{にひき}います。」 (There are two dogs). Counters and their sound changes are in Unit 3."
        ]},
      related:["particles-o-ni-de", "particles-wa-ga", "verb-groups", "question-sentences"],
      sources:[
        {t:"Japanese particles (Wikipedia)", url:"https://en.wikipedia.org/wiki/Japanese_particles"},
        {t:"Japanese verb conjugation (Wikipedia)", url:"https://en.wikipedia.org/wiki/Japanese_verb_conjugation"}
      ],
      checked:"2026-11"},
    {id:"masu-verbs",
      title:"Polite verbs with ます, and ～ましょう・～ませんか",
      aka:["ます form", "masu-kei", "polite verbs", "ましょう", "ませんか"],
      tags:["japanese", "grammar", "verbs", "n5"],
      summary:"The polite verb forms ます, ません, ました and ませんでした, what the non-past covers, how to ask and answer, and how to invite, suggest and offer with ～ませんか, ～ましょう and ～ましょうか.",
      levels:{starter:[
          "Japanese verbs come at the end of the sentence. The polite ending **ます** is what you use with anyone you would speak to with です.",
          "Every verb has four polite forms: [食]{た}べます (eat, will eat), [食]{た}べません (don’t, won’t eat), [食]{た}べました (ate), [食]{た}べませんでした (didn’t eat).",
          "There are only two tenses: past and non-past. The non-past covers habits (「[毎朝]{まいあさ}コーヒーを[飲]{の}みます。」) and the future (「[明日]{あした}[行]{い}きます。」). It does not mean “I’m doing it right now”: that is ～ています (Unit 3).",
          "The same four endings work for every verb in the language. What differs from verb to verb is the part before ます, and that depends on the verb’s group.",
          "Like です, ます doesn’t change for the person: [食]{た}べます can mean I, you, she or they eat. The topic, or the situation, tells you who.",
          "To make plans with someone: ～ませんか (“Would you like to…?”), ～ましょう (“Let’s…”) and ～ましょうか (“Shall we…? / Shall I…?”).",
          {key:"ます, ません, ました, ませんでした: one stem, four polite endings."}
        ],
        builder:[
          {table:[["", "Non-past", "Past"], ["Affirmative", "[行]{い}きます", "[行]{い}きました"], ["Negative", "[行]{い}きません", "[行]{い}きませんでした"]]},
          "The part before ます is the **ます stem**: [行]{い}き, [食]{た}べ, し. To find it from the dictionary form, you need the verb’s group ({{verb-groups}}).",
          "**Questions and answers.** Add か: 「[来]{き}ますか。」 Answer with the verb, not そうです: 「はい、[来]{き}ます。」「いいえ、[来]{き}ません。」",
          "**Objects take を.** 「[本]{ほん}を[読]{よ}みます。」 Verbs of movement take a destination with に or へ instead.",
          "**Time words** make the tense clear: [毎日]{まいにち}, [明日]{あした}, [今晩]{こんばん}, [昨日]{きのう}, [先週]{せんしゅう}.",
          "**Word order.** A neutral order is the topic, then the time, the place and the object, with the verb last: 「[私]{わたし}は[毎朝]{まいあさ}うちでコーヒーを[飲]{の}みます。」 (“I drink coffee at home every morning.”). The particles show each word’s job, so the middle pieces can move, but the verb stays last.",
          "**Telling a story.** A string of short ました sentences is a natural way to describe your day: 「[七時]{しちじ}に[起]{お}きました。[朝]{あさ}ごはんを[食]{た}べました。[九時]{くじ}に[会社]{かいしゃ}に[行]{い}きました。」 Unit 3 shows how to join them with the て-form.",
          {table:[
              ["Ending", "Use", "Example"],
              ["～ませんか", "polite invitation", "いっしょに[昼]{ひる}ごはんを[食]{た}べませんか。"],
              ["～ましょう", "let’s (after agreeing, or with friends)", "ええ、[食]{た}べましょう。"],
              ["～ましょうか", "shall we / shall I (suggestion, offer)", "[何時]{なんじ}に[会]{あ}いましょうか。"]
            ]},
          "～ませんか leaves room to refuse, so it is the polite way to invite. To decline, Japanese speakers often apologize and trail off: 「すみません、[今日]{きょう}はちょっと…。」"
        ],
        pro:[
          "**Stem + に + movement verb (purpose).** The ます stem plus に before [行]{い}く, [来]{く}る or [帰]{かえ}る means “go to do”: 「[映画]{えいが}を[見]{み}に[行]{い}きます。」 (I’m going to see a movie), 「[昼]{ひる}ごはんを[食]{た}べに[帰]{かえ}ります。」 This is an N5 pattern built straight on the stem.",
          "**The stem is the base for much more.** ～たい (want to: [食]{た}べたい), ～ながら (while doing) and many compounds use it. Unit 3 starts with ～たい.",
          "**～ませんか is usually an invitation.** In the non-past, 「[食]{た}べませんか。」 is heard as “Won’t you have some?”, not as a question about facts. To ask “Don’t you eat meat?”, Japanese speakers usually use other patterns, which you will meet later. In the past, ～ませんでしたか is an ordinary negative question: 「[行]{い}きませんでしたか。」 (“Didn’t you go?”), and はい usually agrees with the negative: 「はい、[行]{い}きませんでした。」",
          "**～ましょう in instructions.** Textbooks, signs and teachers use ～ましょう as a gentle instruction to a group: 「[書]{か}きましょう。」 (“Let’s write”, meaning “please write”), 「ごみを[分]{わ}けましょう。」 (Let’s sort our garbage).",
          "**Non-past and “now”.** With verbs of state, the non-past can describe the present: あります, います, わかります (I understand). With action verbs, it means habit or future. For an action going on now, use ～ています.",
          "**ます is itself a verb ending.** ます conjugates: ません, ました, ませんでした, ましょう. It is not used inside most clauses that describe a noun; there Japanese uses plain forms, which Unit 5 teaches.",
          "**Politeness levels.** ます is [丁寧語]{ていねいご} ([[teineigo]]), the basic polite level. Above it is keigo for showing respect ({{keigo-system}}), which you need later for formal situations."
        ]},
      related:["verb-groups", "particles-o-ni-de", "te-form", "question-sentences"],
      sources:[
        {t:"Japanese verb conjugation (Wikipedia)", url:"https://en.wikipedia.org/wiki/Japanese_verb_conjugation"},
        {t:"IRODORI: Japanese for Life in Japan (The Japan Foundation)", url:"https://www.irodori.jpf.go.jp/en/about.html"}
      ],
      checked:"2026-11"},
    {id:"verb-groups",
      title:"Verb groups and the dictionary form",
      aka:["godan", "ichidan", "u-verbs", "ru-verbs", "group 1 group 2 group 3", "dictionary form"],
      tags:["japanese", "grammar", "verbs", "n5"],
      summary:"How to sort any Japanese verb into godan, ichidan or irregular from its dictionary form, the godan exceptions that look ichidan, and how each group makes its ます form.",
      levels:{starter:[
          "Dictionaries list verbs in the **dictionary form**, which always ends in a sound from the う column: う, く, ぐ, す, つ, ぬ, ぶ, む or る.",
          "Every verb belongs to one of three groups, and the group decides how it changes:",
          {list:["**Godan** (group 1, “u-verbs”): [書]{か}く, [飲]{の}む, [買]{か}う, [帰]{かえ}る. The last sound changes: [書]{か}く → [書]{か}きます.", "**Ichidan** (group 2, “ru-verbs”): [食]{た}べる, [見]{み}る, [起]{お}きる. る drops: [食]{た}べる → [食]{た}べます.", "**Irregular** (group 3): する → します, [来]{く}る → [来]{き}ます."]},
          "A quick test: a verb that doesn’t end in る is godan. A verb that ends in る after an i- or e-sound (み, き, べ, ね) is usually ichidan. A handful of common verbs break this rule and must be learned: [帰]{かえ}る, [入]{はい}る, [知]{し}る, [切]{き}る, [走]{はし}る, [要]{い}る are all godan.",
          {key:"Learn every new verb with its dictionary form, its ます form and its group."}
        ],
        builder:[
          {table:[
              ["Ending", "ます form", "Example"],
              ["う", "います", "[会]{あ}う → [会]{あ}います"],
              ["く", "きます", "[書]{か}く → [書]{か}きます"],
              ["ぐ", "ぎます", "[泳]{およ}ぐ → [泳]{およ}ぎます"],
              ["す", "します", "[話]{はな}す → [話]{はな}します"],
              ["つ", "ちます", "[待]{ま}つ → [待]{ま}ちます"],
              ["ぬ", "にます", "[死]{し}ぬ → [死]{し}にます"],
              ["ぶ", "びます", "[遊]{あそ}ぶ → [遊]{あそ}びます"],
              ["む", "みます", "[読]{よ}む → [読]{よ}みます"],
              ["る", "ります", "[帰]{かえ}る → [帰]{かえ}ります"]
            ]},
          "**Ichidan:** drop る, add ます: [見]{み}る → [見]{み}ます, [寝]{ね}る → [寝]{ね}ます.",
          "**Irregular:** する → します, and every noun + する verb follows it ([勉強]{べんきょう}する → [勉強]{べんきょう}します). [来]{く}る → [来]{き}ます: the kanji 来 is read く in the dictionary form and き in the ます form.",
          "**Same sound, different group.** Some pairs sound identical in the dictionary form but belong to different groups, so their ます forms differ:",
          {table:[
              ["Verb", "Group", "ます form"],
              ["[着]{き}る (wear)", "ichidan", "[着]{き}ます"],
              ["[切]{き}る (cut)", "godan", "[切]{き}ります"],
              ["[変]{か}える (change)", "ichidan", "[変]{か}えます"],
              ["[帰]{かえ}る (go home)", "godan", "[帰]{かえ}ります"],
              ["いる (be, exist)", "ichidan", "います"],
              ["[要]{い}る (need)", "godan", "[要]{い}ります"]
            ]},
          "Textbooks name the groups differently (godan and ichidan; groups 1, 2 and 3; u-verbs and ru-verbs), but the groups are the same.",
          "**Checking a group.** When a verb ends in いる or える and you aren’t sure, look it up. Dictionaries based on JMdict, such as Jisho.org, label each verb: “Ichidan verb”, or “Godan verb with ‘ru’ ending”. Write the group on your flashcard with the ます form, so you never have to guess twice."
        ],
        pro:[
          "**Why “five-step” and “one-step”?** In traditional Japanese grammar, a godan ([五段]{ごだん}) verb uses all five vowel columns of the kana table across its forms: [書]{か}か(ない), [書]{か}き(ます), [書]{か}く, [書]{か}け(ば), [書]{か}こ(う). An ichidan ([一段]{いちだん}) verb keeps one vowel before る in every form: [食]{た}べ(ない), [食]{た}べ(ます), [食]{た}べる. Ichidan verbs with an i-sound are called [上一段]{かみいちだん} and those with an e-sound [下一段]{しもいちだん}.",
          "**More godan look-alikes.** Beyond the six in the lessons, other common godan verbs that end in an i- or e-sound + る include [減]{へ}る (decrease), しゃべる (chat), [蹴]{け}る (kick), [滑]{すべ}る (slip), [握]{にぎ}る (grip) and [限]{かぎ}る (limit). A good dictionary marks every verb’s group: JMdict-based dictionaries such as Jisho.org show “Godan verb with ‘ru’ ending” or “Ichidan verb”.",
          "**Odd corners of the irregulars.** ある is godan and regular in the ます form (あります), but its plain negative is ない, not ✗ あらない. [行]{い}く is regular except in the て- and た-forms ([行]{い}って, [行]{い}った). Verbs like いらっしゃる and くださる (polite keigo verbs) have irregular ます forms (いらっしゃいます, くださいます); you will meet them with keigo.",
          "**Kanji compounds + する.** Most verbs made from a kanji noun use する: [勉強]{べんきょう}する, [料理]{りょうり}する, [散歩]{さんぽ}する. Some one-kanji + する verbs have their own patterns (for example [信]{しん}じる, which is ichidan); learn those individually.",
          "**Why the group matters later.** The group decides the ない-form ([書]{か}かない vs [食]{た}べない), the て-form ([書]{か}いて vs [食]{た}べて) and the potential form. Getting the group right now saves many mistakes in Units 3 and 5 ({{te-form}}, {{nai-and-ta-forms}})."
        ]},
      related:["masu-verbs", "te-form", "nai-and-ta-forms"],
      sources:[
        {t:"Japanese verb conjugation (Wikipedia)", url:"https://en.wikipedia.org/wiki/Japanese_verb_conjugation"},
        {t:"Japanese grammar: verb groups (Wikipedia)", url:"https://en.wikipedia.org/wiki/Japanese_grammar"}
      ],
      checked:"2026-11"},
    {id:"i-and-na-adjectives",
      title:"い-adjectives and な-adjectives",
      aka:["i-adjectives", "na-adjectives", "keiyoushi", "keiyoudoushi", "adjectival nouns"],
      tags:["japanese", "grammar", "adjectives", "n5"],
      summary:"The two kinds of Japanese adjective, how each one goes before a noun and makes its present, negative, past and past negative polite forms, the irregular いい, and the look-alikes きれい and きらい.",
      levels:{starter:[
          "Japanese has two kinds of adjective.",
          "**い-adjectives** end in い and change by themselves: [高]{たか}い (expensive) becomes [高]{たか}くない (not expensive) and [高]{たか}かった (was expensive). Add です to be polite: [高]{たか}かったです.",
          "**な-adjectives** don’t change. They add な before a noun ([静]{しず}かな[町]{まち}, a quiet town) and use です forms like a noun: [静]{しず}かです, [静]{しず}かじゃありません, [静]{しず}かでした.",
          "Both kinds can go before a noun: [新]{あたら}しい[本]{ほん} (a new book), [有名]{ゆうめい}な[人]{ひと} (a famous person). Only な-adjectives need な there, and neither kind takes な at the end of a sentence.",
          "One い-adjective is irregular: いい (good) changes on よ: よくない, よかった.",
          "A few な-adjectives end in い and fool learners: きれい (pretty, clean), きらい (disliked), [有名]{ゆうめい} (famous).",
          "Most adjective mistakes at this level come from mixing the two patterns, for example 「✗ [寒]{さむ}いでした」 instead of [寒]{さむ}かったです. Keep the two tables side by side until they feel automatic.",
          {key:"い-adjectives change themselves; な-adjectives let です change."}
        ],
        builder:[
          {table:[
              ["", "い-adjective", "な-adjective"],
              ["Before a noun", "[高]{たか}い[山]{やま}", "[静]{しず}かな[町]{まち}"],
              ["Present", "[高]{たか}いです", "[静]{しず}かです"],
              ["Negative", "[高]{たか}くないです / [高]{たか}くありません", "[静]{しず}かではありません / じゃありません"],
              ["Past", "[高]{たか}かったです", "[静]{しず}かでした"],
              ["Past negative", "[高]{たか}くなかったです / [高]{たか}くありませんでした", "[静]{しず}かではありませんでした / じゃありませんでした"]
            ]},
          "**Key mistake:** with い-adjectives the tense is in the adjective, so the past is [寒]{さむ}かったです, never ✗ [寒]{さむ}いでした.",
          "**No な at the end:** 「[町]{まち}は[静]{しず}かです。」, never ✗ [静]{しず}かなです.",
          "**いい:** いいです, よくないです, よかったです, よくなかったです; also in compounds such as かっこいい → かっこよくない.",
          "**Likes and dislikes:** [好]{す}き and きらい are な-adjectives, and the thing liked takes が: 「ねこが[好]{す}きです。」",
          "**とても and あまり:** とても (very) goes with positives; あまり (not very) needs a negative: 「あまり[辛]{から}くないです。」",
          "**Answers:** repeat the adjective: 「[寒]{さむ}いですか。」「いいえ、[寒]{さむ}くないです。」",
          "**Asking for an opinion:** どうですか (how is it?) and どうでしたか (how was it?) invite an adjective answer: 「テストはどうでしたか。」「[難]{むずか}しかったです。」",
          "**Learning tip:** learn adjectives in pairs of opposites ([大]{おお}きい/[小]{ちい}さい, [高]{たか}い/[安]{やす}い, [新]{あたら}しい/[古]{ふる}い, [暑]{あつ}い/[寒]{さむ}い), and note “な” on your flashcard for every な-adjective, especially the look-alikes きれい, きらい and [有名]{ゆうめい}, whose negatives are きれいじゃありません, きらいじゃありません and [有名]{ゆうめい}じゃありません."
        ],
        pro:[
          "**What the names mean.** Japanese school grammar calls い-adjectives [形容詞]{けいようし} and な-adjectives [形容動詞]{けいようどうし}. Many linguists call な-adjectives “adjectival nouns”, because they behave like nouns: the only difference is that nouns join another noun with の and な-adjectives with な. Some words can do both, and dictionaries mark them.",
          "**いい and よい.** いい is the everyday form of an older adjective よい, and all its changed forms come from よい: よくない, よかった, よければ. よい is still used in writing and formal speech.",
          "**[大]{おお}きな and [小]{ちい}さな.** These are not な-adjectives but a small class of pre-noun words ([連体詞]{れんたいし}) that only go before nouns. [大]{おお}きな[家]{いえ} and [大]{おお}きい[家]{いえ} both mean “a big house”, but only [大]{おお}きいです can end a sentence.",
          "**Adverbs.** い-adjectives become adverbs with く ([早]{はや}い → [早]{はや}く[起]{お}きます, get up early), and な-adjectives with に ([静]{しず}か → [静]{しず}かに[話]{はな}します, speak quietly).",
          "**Joining adjectives** uses the て-form: [安]{やす}くておいしい (cheap and tasty), [静]{しず}かできれい (quiet and pretty). Unit 3 teaches it ({{te-form}}).",
          "**Other い-shaped endings.** Several grammar endings conjugate exactly like い-adjectives: ない (not), ～たい (want to), ～らしい. Once you know [高]{たか}くない and [高]{たか}かった, you can already conjugate [食]{た}べたい → [食]{た}べたくない → [食]{た}べたかった.",
          "**The two negatives.** ～くないです and ～くありません are both polite. ～くありません is often described as a little more formal; ～くないです is very common in conversation. Both are correct."
        ]},
      related:["japanese-sentence-basics", "particles-wa-ga", "te-form"],
      sources:[
        {t:"Japanese adjectives (Wikipedia)", url:"https://en.wikipedia.org/wiki/Japanese_adjectives"},
        {t:"IRODORI: Japanese for Life in Japan (The Japan Foundation)", url:"https://www.irodori.jpf.go.jp/en/about.html"}
      ],
      checked:"2026-11"}
  ],
  terms:[
    {id:"particle", term:"Particle (じょし)", def:"A small word that comes after a noun or at the end of a sentence and shows its job: は (topic), を (object), に (time, destination), で (place of action) and so on. Japanese name: [助詞]{じょし}.", codex:"particles-o-ni-de"},
    {id:"topic-marker", term:"Topic marker は", def:"The particle は, pronounced わ, which marks what the sentence is about: 「まりやさんは[学生]{がくせい}です。」 (“As for Mariya, she’s a student.”).", codex:"particles-wa-ga"},
    {id:"subject-marker", term:"Subject marker が", def:"The particle が, which marks the subject when it is new or important information, for example after a question word: 「だれが[来]{き}ますか。」", codex:"particles-wa-ga"},
    {id:"object-marker", term:"Object marker を", def:"The particle を, pronounced お, which marks the thing an action is done to: 「パンを[食]{た}べます。」", codex:"particles-o-ni-de"},
    {id:"copula", term:"Copula (です, だ)", def:"The word that links a topic to what it is, like English “is”: です in polite speech, だ in plain speech. 「[学生]{がくせい}です。」 (“I’m a student.”).", codex:"japanese-sentence-basics"},
    {id:"i-adjective", term:"い-adjective", def:"An adjective that ends in い and changes its own ending: [高]{たか}い, [高]{たか}くない, [高]{たか}かった. Japanese name: [形容詞]{けいようし}.", codex:"i-and-na-adjectives"},
    {id:"na-adjective", term:"な-adjective", def:"An adjective that takes な before a noun ([静]{しず}かな[町]{まち}) and uses です forms like a noun: [静]{しず}かです, [静]{しず}かでした. Japanese name: [形容動詞]{けいようどうし}.", codex:"i-and-na-adjectives"},
    {id:"masu-form", term:"ます form", def:"The polite form of a verb, ending in ます, ません, ました or ませんでした: [食]{た}べます, [行]{い}きました.", codex:"masu-verbs"},
    {id:"masu-stem", term:"ます stem", def:"The part of a verb before ます: [行]{い}き in [行]{い}きます, [食]{た}べ in [食]{た}べます. Other endings such as ～ましょう and ～たい attach to it.", codex:"masu-verbs"},
    {id:"verb-group", term:"Verb group", def:"One of the three classes that decide how a Japanese verb changes: godan, ichidan and irregular (also called groups 1, 2 and 3).", codex:"verb-groups"},
    {id:"godan-verb", term:"Godan verb (ごだん, u-verb)", def:"A verb whose last sound moves across the vowel columns of its kana row: [書]{か}く → [書]{か}きます. Every verb that doesn’t end in る is godan, and so are some that do, such as [帰]{かえ}る.", codex:"verb-groups"},
    {id:"ichidan-verb", term:"Ichidan verb (いちだん, ru-verb)", def:"A verb that ends in る after an i- or e-sound and simply drops る before endings: [食]{た}べる → [食]{た}べます, [見]{み}る → [見]{み}ます.", codex:"verb-groups"},
    {id:"irregular-verb", term:"Irregular verb (する, くる)", def:"The two verbs that follow neither group: する (do) → します and [来]{く}る (come) → [来]{き}ます. Every noun + する verb, such as [勉強]{べんきょう}する, follows する.", codex:"verb-groups"},
    {id:"dictionary-form", term:"Dictionary form", def:"The plain non-past form of a verb, the one listed in dictionaries. It always ends in a sound from the う column: [書]{か}く, [食]{た}べる, する.", codex:"verb-groups"},
    {id:"question-particle-ka", term:"Question particle か", def:"The particle か at the end of a sentence, which turns a statement into a question without changing the word order: 「[学生]{がくせい}ですか。」", codex:"question-sentences"},
    {id:"sentence-final-particle", term:"Sentence-final particle", def:"A particle at the very end of a sentence that adds a question or a feeling: か (question), ね (checking agreement), よ (telling the listener something new).", codex:"question-sentences"},
    {id:"question-word", term:"Question word", def:"A word that asks for information, such as [何]{なん} (what), だれ (who), どこ (where), いつ (when), どれ (which one) and いくら (how much). In Japanese it goes in the same place as the answer.", codex:"question-sentences"},
    {id:"particle-no", term:"Particle の (joining nouns)", def:"The particle that joins two nouns, the first describing the second: [私]{わたし}の[本]{ほん} (my book), [日本語]{にほんご}の[先生]{せんせい} (a teacher of Japanese).", codex:"japanese-sentence-basics"},
    {id:"ko-so-a-do", term:"こそあど words (ko-so-a-do)", def:"The families of pointing words that start with こ (near the speaker), そ (near the listener), あ (far from both) and ど (the question): これ・それ・あれ・どれ, この・その・あの・どの, ここ・そこ・あそこ・どこ.", codex:"question-sentences"},
    {id:"aru-iru", term:"あります and います (ある, いる)", def:"The two verbs for “there is” and “is (somewhere)”: います (いる) for people and animals, あります (ある) for things, plants, buildings and events. They also say what you have: 「[時間]{じかん}があります。」", codex:"existence-aru-iru"},
    {id:"particle-kara-made", term:"から and まで (from, until)", def:"Particles that mark the start (から, “from”) and the end (まで, “until” or “as far as”) of a span of time or space: [九時]{くじ}から[五時]{ごじ}まで, [駅]{えき}からうちまで.", codex:"particles-o-ni-de"},
    {id:"particle-mo", term:"Particle も (also)", def:"The particle meaning “also” or “too”. It replaces は, が and を, and comes after other particles: [私]{わたし}も, [駅]{えき}にも.", codex:"particles-o-ni-de"},
    {id:"honorific-san", term:"さん (name suffix)", def:"The polite suffix added to other people’s names, for any gender: さとうさん, まりやさん. Never used with your own name.", codex:"japanese-sentence-basics"},
    {id:"mashou-masenka", term:"～ましょう and ～ませんか", def:"Polite endings for making plans: ～ませんか invites (“Would you like to…?”), ～ましょう suggests (“Let’s…”), and ～ましょうか offers or asks (“Shall I…? / Shall we…?”).", codex:"masu-verbs"}
  ],
  bank:[
    {id:"e3u2-q01",
      lesson:"e3u2-l1",
      level:1,
      q:"In 「ふみこさんは[大家]{おおや}さんです。」, how is the particle は pronounced?",
      options:[
        {t:"わ", ok:true, why:"As a topic particle, は is pronounced わ, a spelling kept from older Japanese."},
        {t:"は", why:"は keeps its normal sound inside words such as はな, but as a particle it is read わ."},
        {t:"え", why:"え is how the particle へ is read. The particle は is read わ."},
        {t:"お", why:"お is how the particle を is read. The particle は is read わ."}
      ]},
    {id:"e3u2-q02",
      lesson:"e3u2-l1",
      level:2,
      q:"Which is the most formal way to say “Mr. Satō is not a teacher”, the one you would choose in writing?",
      options:[
        {t:"さとうさんは[先生]{せんせい}ではありません。", ok:true, why:"ではありません is the full, most formal negative."},
        {t:"さとうさんは[先生]{せんせい}じゃありません。", why:"This is polite and common in speech, but じゃ is the spoken short form of では."},
        {t:"さとうさんは[先生]{せんせい}じゃないです。", why:"This is polite and common in conversation, but less formal than ではありません."},
        {t:"さとうさんは[先生]{せんせい}ではありませんです。", why:"A mistake: ありません is already polite, so です is not added."}
      ]},
    {id:"e3u2-q03",
      lesson:"e3u2-l1",
      level:2,
      q:"Which sentence means “Yesterday was a day off”?",
      options:[
        {t:"[昨日]{きのう}は[休]{やす}みでした。", ok:true, why:"でした is the past of です."},
        {t:"[昨日]{きのう}は[休]{やす}みです。", why:"です is present: “Yesterday is a day off” doesn’t fit."},
        {t:"[昨日]{きのう}は[休]{やす}みじゃありませんでした。", why:"This is the past negative: “Yesterday was not a day off.”"},
        {t:"[昨日]{きのう}は[休]{やす}みましたです。", why:"This mixes a verb ending with です. After a noun, the past is でした."}
      ]},
    {id:"e3u2-q04",
      lesson:"e3u2-l6",
      level:3,
      q:"At a party, someone asks you 「[学生]{がくせい}ですか。」. You are an office worker. Which answer is right?",
      options:[
        {t:"いいえ、ちがいます。[会社員]{かいしゃいん}です。", ok:true, why:"This starts with いいえ、ちがいます (“No, that’s not right”) and then gives the correct information."},
        {t:"はい、そうです。", why:"This says you are a student."},
        {t:"はい、[会社員]{かいしゃいん}です。", why:"はい agrees that you are a student, and then you say you are an office worker: the two parts clash. Start with いいえ."},
        {t:"いいえ、そうです。", why:"いいえ (no) and そうです (that’s right) contradict each other."}
      ]},
    {id:"e3u2-q05",
      lesson:"e3u2-l6",
      level:2,
      q:"How do you say “Yến’s teacher’s name”?",
      options:[
        {t:"イエンさんの[先生]{せんせい}の[名前]{なまえ}", ok:true, why:"Each describing noun comes before the noun it describes, joined by の: first Yến’s, then teacher’s, then name."},
        {t:"[名前]{なまえ}の[先生]{せんせい}のイエンさん", why:"This puts everything in reverse, like “the name of the teacher of Yến” word by word. In Japanese the describing noun comes first."},
        {t:"[先生]{せんせい}のイエンさんの[名前]{なまえ}", why:"This means “the name of Yến, who is the teacher” (roughly “teacher Yến’s name”). The teacher belongs to Yến, so イエンさん comes first."},
        {t:"イエンさん[先生]{せんせい}[名前]{なまえ}の", why:"の must go between each pair of nouns, not at the end."}
      ]},
    {id:"e3u2-q06",
      lesson:"e3u2-l1",
      level:3,
      q:"Cheska introduces herself at the university. Which line needs fixing?",
      options:[
        {t:"「チェスカさんです。」", ok:true, why:"Cheska is talking about herself, so no さん: 「チェスカです。」"},
        {t:"「はじめまして。」", why:"Correct: the standard opening for a first meeting."},
        {t:"「フィリピン[人]{じん}です。」", why:"Correct: “I’m Filipino.” The topic (I) is clear, so it is left out."},
        {t:"「よろしくおねがいします。」", why:"Correct: the standard way to close an introduction."}
      ]},
    {id:"e3u2-q07",
      lesson:"e3u2-l1",
      level:1,
      q:"Why do Japanese speakers usually say the person’s name with さん instead of あなた (“you”)?",
      options:[
        {t:"Using the name is more natural; あなた can sound distant or too direct face to face.", ok:true, why:"あなた is a real word, but using the listener’s name (with さん) is the natural polite choice."},
        {t:"あなた is a rude word that is never used.", why:"あなた is used, for example in writing addressed to readers. It is just less common in polite conversation than “you” is in English."},
        {t:"あなた means “they”, not “you”.", why:"あなた does mean “you”."},
        {t:"Japanese has no word for “you”.", why:"It has several, including あなた; people simply use them less."}
      ]},
    {id:"e3u2-q08",
      lesson:"e3u2-l6",
      level:1,
      q:"How do you turn 「チェスカさんはフィリピン[人]{じん}です。」 into a yes–no question?",
      options:[
        {t:"Add か at the end: チェスカさんはフィリピン[人]{じん}ですか。", ok:true, why:"か at the end makes a question. The word order stays the same."},
        {t:"Move です to the front: ですチェスカさんはフィリピン[人]{じん}。", why:"Japanese doesn’t move words to make questions."},
        {t:"Put か at the start: かチェスカさんはフィリピン[人]{じん}です。", why:"か is a sentence-final particle: it goes at the end."},
        {t:"Replace は with か: チェスカさんかフィリピン[人]{じん}です。", why:"は stays. か is added at the end of the sentence."}
      ]},
    {id:"e3u2-q09",
      lesson:"e3u2-l6",
      level:1,
      q:"Which sentence-final particle checks that the listener agrees, as in 「いい[天気]{てんき}です＿＿。」 (“Nice weather, isn’t it?”)?",
      options:[
        {t:"ね", ok:true, why:"ね invites agreement, like “isn’t it?”"},
        {t:"よ", why:"よ tells the listener something new: “…, you know.”"},
        {t:"か", why:"か asks a real question; it doesn’t assume the listener agrees."},
        {t:"の", why:"の here would join nouns or ask casually; it isn’t the agreement particle."}
      ]},
    {id:"e3u2-q10",
      lesson:"e3u2-l6",
      level:3,
      q:"You are Toby. Mariya points at an umbrella and asks you 「イエンさんのかさですか。」 (“Is it Yến’s umbrella?”). It is not Yến’s: it is yours, Toby’s. Which answer fits?",
      options:[
        {t:"いいえ、[私]{わたし}のです。", ok:true, why:"“No, it’s mine.” の without the second noun means “mine”."},
        {t:"はい、[私]{わたし}のです。", why:"はい agrees that it is Yến’s, and then you say it is yours (Toby’s): the parts clash."},
        {t:"いいえ、[私]{わたし}です。", why:"This means “No, it’s me.” Without の, [私]{わたし} is the person, not the owner."},
        {t:"いいえ、[私]{わたし}のかさじゃありません。", why:"This says “It isn’t my umbrella”, the opposite of what you mean."}
      ]},
    {id:"e3u2-q11",
      lesson:"e3u2-l2",
      level:2,
      q:"Your friend is holding a small box. You ask what it is: 「＿＿は[何]{なん}ですか。」",
      options:[
        {t:"それ", ok:true, why:"The box is near the listener, and it stands alone before は: それ."},
        {t:"これ", why:"これ is for things near the speaker. The box is in your friend’s hands."},
        {t:"あれ", why:"あれ is for things far from both of you."},
        {t:"その", why:"その needs a noun after it (その[箱]{はこ}). Alone, use それ."}
      ]},
    {id:"e3u2-q12",
      lesson:"e3u2-l2",
      level:1,
      q:"Which pointing word must be followed by a noun?",
      options:[
        {t:"この", ok:true, why:"この, その, あの and どの always need a noun: この[本]{ほん}."},
        {t:"これ", why:"これ stands alone: これは[本]{ほん}です。"},
        {t:"ここ", why:"ここ is a place word (here) and stands alone."},
        {t:"あれ", why:"あれ stands alone: あれは[駅]{えき}です。"}
      ]},
    {id:"e3u2-q13",
      lesson:"e3u2-l2",
      level:3,
      q:"Rodrigo is at a station and needs to find the restroom. What does he ask a member of staff?",
      options:[
        {t:"すみません、トイレはどこですか。", ok:true, why:"X は どこですか asks where X is."},
        {t:"すみません、トイレはどれですか。", why:"どれ asks “which one” among things you can see. For a place, use どこ."},
        {t:"すみません、トイレはだれですか。", why:"だれ asks “who”."},
        {t:"すみません、どこはトイレですか。", why:"Question words can’t be the topic with は, and the question word goes where the answer goes: トイレはどこですか."}
      ]},
    {id:"e3u2-q14",
      lesson:"e3u2-l2",
      level:2,
      q:"You see someone across the room and want to ask who they are. Which is natural and polite enough?",
      options:[
        {t:"あの[人]{ひと}はだれですか。", ok:true, why:"あの + [人]{ひと} points at a person respectfully."},
        {t:"あれはだれですか。", why:"Pointing at a person with あれ treats them like a thing and sounds rude."},
        {t:"あの[人]{ひと}は[何]{なん}ですか。", why:"[何]{なん} asks “what”. For a person, use だれ (or どなた)."},
        {t:"あの[人]{ひと}はどこですか。", why:"どこ asks where the person is, not who they are."}
      ]},
    {id:"e3u2-q15",
      lesson:"e3u2-l7",
      level:2,
      q:"Toby asks 「どれがイエンさんのかばんですか。」 Yến’s bag is on a shelf far from both of you. Which answer is right?",
      options:[
        {t:"「あれがイエンさんのかばんです。」", ok:true, why:"The word that answers a question word takes が, and a bag far from both people is あれ."},
        {t:"「どれがイエンさんのかばんです。」", why:"This repeats the question word. In the answer, the thing you point to replaces どれ."},
        {t:"「あれをイエンさんのかばんです。」", why:"を marks the object of a verb. This sentence has only です, so the answer word takes が."},
        {t:"「あのがイエンさんのかばんです。」", why:"あの needs a noun after it. On its own, use あれ."}
      ]},
    {id:"e3u2-q16",
      lesson:"e3u2-l7",
      level:1,
      q:"How is the kanji 何 read in 「それは何ですか。」? (The furigana is left out on purpose.)",
      options:[
        {t:"なん", ok:true, why:"Before です (and の), 何 is read なん."},
        {t:"なに", why:"なに is used before particles such as を and が, not before です."},
        {t:"なんで", why:"なんで is a different word (“why”, in casual speech)."},
        {t:"いつ", why:"いつ is a different question word, “when”."}
      ]},
    {id:"e3u2-q17",
      lesson:"e3u2-l7",
      level:3,
      q:"Rodrigo is in a clothing store holding a shirt he likes. He wants to know the price. What does he ask?",
      options:[
        {t:"このシャツはいくらですか。", ok:true, why:"The shirt is near him (この + noun), and いくら asks the price."},
        {t:"このシャツはどれですか。", why:"どれ asks “which one”; he already has the shirt."},
        {t:"そのシャツはいくらですか。", why:"その is for things near the listener. The shirt is in his own hands."},
        {t:"これシャツはいくらですか。", why:"これ can’t take a noun after it. Use この."}
      ]},
    {id:"e3u2-q18",
      lesson:"e3u2-l7",
      level:3,
      q:"Which question does 「ふみこさんが[大家]{おおや}さんです。」 answer most naturally?",
      options:[
        {t:"“Who is the landlady?”", ok:true, why:"が marks the new information, Fumiko-san, as the answer to “who?”."},
        {t:"“What does Fumiko-san do?”", why:"That question would be answered with は: 「ふみこさんは[大家]{おおや}さんです。」"},
        {t:"“Is Fumiko-san a student?”", why:"That would get はい or いいえ, and は."},
        {t:"“Where is Fumiko-san?”", why:"That would be answered with a place, for example あそこです."}
      ]},
    {id:"e3u2-q19",
      lesson:"e3u2-l2",
      level:2,
      q:"A salesclerk is holding a cup and tells you its price. Which sentence does she say?",
      options:[
        {t:"このカップは[千円]{せんえん}です。", ok:true, why:"The cup is near her, the speaker, and a noun follows: この."},
        {t:"そのカップは[千円]{せんえん}です。", why:"その is for things near the listener. The cup is in her own hands."},
        {t:"あのカップは[千円]{せんえん}です。", why:"あの is for things far from both people."},
        {t:"これカップは[千円]{せんえん}です。", why:"これ can’t be followed by a noun."}
      ]},
    {id:"e3u2-q20",
      lesson:"e3u2-l3",
      level:1,
      q:"What does the non-past ます form, such as [飲]{の}みます, cover?",
      options:[
        {t:"Habits and the future", ok:true, why:"「[毎朝]{まいあさ}[飲]{の}みます」 (habit) and 「[明日]{あした}[飲]{の}みます」 (future) both use it."},
        {t:"Only actions happening right now", why:"For actions in progress, Japanese uses ～ています (Unit 3)."},
        {t:"Only the past", why:"The past is ました."},
        {t:"Only the future", why:"It covers habits too: 「[毎朝]{まいあさ}コーヒーを[飲]{の}みます。」"}
      ]},
    {id:"e3u2-q21",
      lesson:"e3u2-l8",
      level:1,
      q:"Which group is [飲]{の}む (to drink)?",
      options:[
        {t:"Godan", ok:true, why:"It ends in む, not る, so it is godan: [飲]{の}みます."},
        {t:"Ichidan", why:"Only verbs ending in る can be ichidan."},
        {t:"Irregular", why:"Only する and くる (and noun + する verbs) are irregular."},
        {t:"It depends on the sentence", why:"A verb’s group never changes."}
      ]},
    {id:"e3u2-q22",
      lesson:"e3u2-l8",
      level:2,
      q:"What is the ます form of [見]{み}る (to see)?",
      options:[
        {t:"[見]{み}ます", ok:true, why:"[見]{み}る is ichidan (i-sound before る): drop る, add ます."},
        {t:"[見]{み}ります", why:"This treats [見]{み}る as godan. It is ichidan."},
        {t:"[見]{み}るます", why:"ます never attaches to the full dictionary form."},
        {t:"[見]{み}えます", why:"This is a different verb, [見]{み}える (to be visible)."}
      ]},
    {id:"e3u2-q23",
      lesson:"e3u2-l10",
      level:3,
      q:"Mariya asks Yến 「[日曜日]{にちようび}、いっしょにテニスをしませんか。」. Yến would like to go. What does she say?",
      options:[
        {t:"いいですね。しましょう。", ok:true, why:"She accepts and then uses ～ましょう (“Let’s”)."},
        {t:"はい、しません。", why:"This answers as if it were a negative question: “Right, I won’t.” ～ませんか here is an invitation."},
        {t:"いいですね。しませんでした。", why:"しませんでした is “didn’t do”, which makes no sense here."},
        {t:"すみません、[日曜日]{にちようび}はちょっと…。", why:"This is a polite refusal, but Yến wants to go."}
      ]},
    {id:"e3u2-q24",
      lesson:"e3u2-l8",
      level:2,
      q:"What is the ます form of [作]{つく}る (to make)?",
      options:[
        {t:"[作]{つく}ります", ok:true, why:"A u-sound (く) comes before る, so it is godan: る becomes り."},
        {t:"[作]{つく}ます", why:"This is the ichidan pattern. つくる has a u-sound before る, so it is godan."},
        {t:"[作]{つく}るます", why:"ます never goes straight onto the dictionary form. Change る to り first."},
        {t:"[作]{つく}れます", why:"This is a different form (the potential, “can make”), taught at N4."}
      ]},
    {id:"e3u2-q25",
      lesson:"e3u2-l3",
      level:1,
      q:"Which particle marks the object in 「パン＿＿[食]{た}べます。」?",
      options:[
        {t:"を", ok:true, why:"を (read お) marks the thing the action is done to."},
        {t:"が", why:"が marks a subject, not the object of [食]{た}べる."},
        {t:"に", why:"に marks a time, a destination or where something is."},
        {t:"で", why:"で marks the place of an action or the means."}
      ]},
    {id:"e3u2-q26",
      lesson:"e3u2-l3",
      level:3,
      q:"Rodrigo texts a friend 「[今]{いま}テレビを[見]{み}ます。」 to say “I’m watching TV right now.” What is the problem?",
      options:[
        {t:"The ます form means habit or future, not an action in progress; Japanese uses ～ています for that.", ok:true, why:"「[今]{いま}テレビを[見]{み}ます」 sounds like “I’ll watch TV now.” Unit 3 teaches [見]{み}ています."},
        {t:"[見]{み}る is godan, so it should be [見]{み}ります.", why:"[見]{み}る is ichidan: [見]{み}ます is the correct ます form."},
        {t:"テレビ needs が instead of を.", why:"テレビ is the object of [見]{み}る, so を is correct."},
        {t:"There is no problem.", why:"The sentence is grammatical, but it doesn’t mean “I’m watching right now”."}
      ]},
    {id:"e3u2-q27",
      lesson:"e3u2-l8",
      level:2,
      q:"What is the ます form of [来]{く}る (to come)?",
      options:[
        {t:"[来]{き}ます", ok:true, why:"くる is irregular: きます. The kanji 来 is read き here."},
        {t:"[来]{く}ます", why:"くる doesn’t just drop る; it becomes きます."},
        {t:"[来]{く}ります", why:"くる isn’t godan; it is one of the two irregular verbs."},
        {t:"[来]{こ}ます", why:"こ appears in other forms of [来]{く}る (Unit 3), not in the ます form."}
      ]},
    {id:"e3u2-q28",
      lesson:"e3u2-l8",
      level:3,
      q:"Rodrigo sees the word かえます in a message. Which dictionary form does it come from?",
      options:[
        {t:"[変]{か}える (to change)", ok:true, why:"[変]{か}える is ichidan: drop る and add ます, which gives かえます."},
        {t:"[帰]{かえ}る (to go home)", why:"[帰]{かえ}る is godan, so its ます form is かえります, with り."},
        {t:"[買]{か}う (to buy)", why:"[買]{か}う becomes かいます."},
        {t:"[書]{か}く (to write)", why:"[書]{か}く becomes かきます."}
      ]},
    {id:"e3u2-q29",
      lesson:"e3u2-l4",
      level:2,
      q:"「[台所]{だいどころ}＿＿[料理]{りょうり}をします。」 (“I cook in the kitchen.”)",
      options:[
        {t:"で", ok:true, why:"Cooking is an action, so the place where it happens takes で."},
        {t:"に", why:"に marks a time, a destination, or where something simply is. Cooking is an action: で."},
        {t:"を", why:"を marks the object. Here the object is [料理]{りょうり}; the kitchen is the place."},
        {t:"へ", why:"へ marks the direction of a movement. Cooking happens in the kitchen: で."}
      ]},
    {id:"e3u2-q30",
      lesson:"e3u2-l11",
      level:2,
      q:"「[公園]{こうえん}＿＿[犬]{いぬ}がいます。」",
      options:[
        {t:"に", ok:true, why:"います says where something is, so the place takes に."},
        {t:"で", why:"で is for the place of an action. Existence takes に."},
        {t:"へ", why:"へ shows direction of movement."},
        {t:"を", why:"を marks an object; います has none."}
      ]},
    {id:"e3u2-q31",
      lesson:"e3u2-l4",
      level:1,
      q:"Which time word needs に before a verb such as [起]{お}きます?",
      options:[
        {t:"[六時]{ろくじ} (six o’clock)", ok:true, why:"Clock times are points in time and take に: [六時]{ろくじ}に[起]{お}きます."},
        {t:"[明日]{あした} (tomorrow)", why:"Time words relative to now take no particle: [明日]{あした}[起]{お}きます."},
        {t:"[毎日]{まいにち} (every day)", why:"[毎日]{まいにち} takes no particle."},
        {t:"[今]{いま} (now)", why:"[今]{いま} takes no particle."}
      ]},
    {id:"e3u2-q32",
      lesson:"e3u2-l4",
      level:3,
      q:"Cheska tells her teacher that she goes home by bus. Which sentence is correct?",
      options:[
        {t:"バスでうちに[帰]{かえ}ります。", ok:true, why:"で marks the means (the bus), and に marks the destination (home)."},
        {t:"バスにうちで[帰]{かえ}ります。", why:"The particles are swapped: the bus is the means (で) and home is the destination (に)."},
        {t:"バスをうちに[帰]{かえ}ります。", why:"を marks an object; the bus is the means of travel."},
        {t:"バスとうちへ[帰]{かえ}ります。", why:"と means “with”: “I go home with the bus” doesn’t work in Japanese either."}
      ]},
    {id:"e3u2-q33",
      lesson:"e3u2-l4",
      level:1,
      q:"How is the particle へ pronounced?",
      options:[
        {t:"え", ok:true, why:"Like は (read わ) and を (read お), the particle へ keeps an old spelling and is read え."},
        {t:"へ", why:"へ keeps its normal sound in words, but as a particle it is read え."},
        {t:"わ", why:"わ is how the particle は is read."},
        {t:"に", why:"に is a different particle."}
      ]},
    {id:"e3u2-q34",
      lesson:"e3u2-l11",
      level:3,
      q:"Mariya wants to tell a friend “There’s a festival in front of the station.” Which sentence is correct?",
      options:[
        {t:"[駅]{えき}の[前]{まえ}でお[祭]{まつ}りがあります。", ok:true, why:"Events use あります, and the place of an event takes で, because something happens there."},
        {t:"[駅]{えき}の[前]{まえ}でお[祭]{まつ}りがいます。", why:"います is for people and animals. An event takes あります."},
        {t:"[駅]{えき}の[前]{まえ}をお[祭]{まつ}りがあります。", why:"を marks an object; here the station front is the place of the event."},
        {t:"[駅]{えき}の[前]{まえ}へお[祭]{まつ}りがあります。", why:"へ shows direction of movement; nothing is moving here."}
      ]},
    {id:"e3u2-q35",
      lesson:"e3u2-l9",
      level:2,
      q:"You eat fish, and you want to add “I eat meat too.” Which is correct?",
      options:[
        {t:"[肉]{にく}も[食]{た}べます。", ok:true, why:"も replaces を: “meat too”."},
        {t:"[肉]{にく}はも[食]{た}べます。", why:"も replaces は; the two don’t stand together."},
        {t:"[肉]{にく}と[食]{た}べます。", why:"と means “with”: “I eat with meat.”"},
        {t:"[肉]{にく}が[食]{た}べます。", why:"が would make meat the eater. The object of [食]{た}べる takes を, or も for “too”."}
      ]},
    {id:"e3u2-q36",
      lesson:"e3u2-l9",
      level:2,
      q:"Which sentence means “I work from nine to five”?",
      options:[
        {t:"[九時]{くじ}から[五時]{ごじ}まで[働]{はたら}きます。", ok:true, why:"から marks the start, まで the end."},
        {t:"[九時]{くじ}まで[五時]{ごじ}から[働]{はたら}きます。", why:"から and まで are swapped: “until nine, from five”."},
        {t:"[九時]{くじ}から[五時]{ごじ}に[働]{はたら}きます。", why:"に marks a point in time, not the end of a span. Use まで."},
        {t:"[九時]{くじ}で[五時]{ごじ}まで[働]{はたら}きます。", why:"で doesn’t mark a starting time. Use から."}
      ]},
    {id:"e3u2-q37",
      lesson:"e3u2-l11",
      level:3,
      q:"You live at Kamome House. A friend of Mariya’s calls and asks for her, but she has gone out. What do you say?",
      options:[
        {t:"すみません、[今]{いま}、まりやさんはいません。", ok:true, why:"People take います, so the negative is いません."},
        {t:"すみません、[今]{いま}、まりやさんはありません。", why:"ありません is for things. A person takes いません."},
        {t:"すみません、[今]{いま}、まりやさんにいません。", why:"に marks the place where someone is, not the person."},
        {t:"すみません、[今]{いま}、まりやさんをいません。", why:"いる has no object, so を can’t be used."}
      ]},
    {id:"e3u2-q38",
      lesson:"e3u2-l12",
      level:1,
      q:"Which of these is a な-adjective?",
      options:[
        {t:"きれい", ok:true, why:"It ends in い, but it is a な-adjective: きれいな[部屋]{へや}, きれいでした."},
        {t:"[寒]{さむ}い", why:"This is an い-adjective: [寒]{さむ}かった."},
        {t:"[新]{あたら}しい", why:"This is an い-adjective: [新]{あたら}しくない."},
        {t:"おいしい", why:"This is an い-adjective: おいしかった."}
      ]},
    {id:"e3u2-q39",
      lesson:"e3u2-l5",
      level:2,
      q:"How do you say “It was cheap” politely?",
      options:[
        {t:"[安]{やす}かったです。", ok:true, why:"[安]{やす}い is an い-adjective: drop い, add かった, then です."},
        {t:"[安]{やす}いでした。", why:"い-adjectives carry their own past; です doesn’t change."},
        {t:"[安]{やす}でした。", why:"This treats [安]{やす}い like a な-adjective."},
        {t:"[安]{やす}くないです。", why:"This is the present negative: “It isn’t cheap.”"}
      ]},
    {id:"e3u2-q40",
      lesson:"e3u2-l5",
      level:2,
      q:"What is the polite past of いい (good)?",
      options:[
        {t:"よかったです", ok:true, why:"いい changes on よ: よかった, then です."},
        {t:"いかったです", why:"いい is irregular: its changed forms use よ."},
        {t:"いいでした", why:"い-adjectives don’t use でした."},
        {t:"よくないです", why:"This is the present negative, “is not good”."}
      ]},
    {id:"e3u2-q41",
      lesson:"e3u2-l12",
      level:2,
      q:"How do you say “a famous person”?",
      options:[
        {t:"[有名]{ゆうめい}な[人]{ひと}", ok:true, why:"[有名]{ゆうめい} is a な-adjective, so it takes な before a noun."},
        {t:"[有名]{ゆうめい}い[人]{ひと}", why:"[有名]{ゆうめい} isn’t an い-adjective; there is no い to add."},
        {t:"[有名]{ゆうめい}の[人]{ひと}", why:"の joins nouns. A な-adjective takes な."},
        {t:"[有名]{ゆうめい}です[人]{ひと}", why:"です can’t go before a noun."}
      ]},
    {id:"e3u2-q42",
      lesson:"e3u2-l5",
      level:3,
      q:"A friend asks 「[日本語]{にほんご}はむずかしいですか。」. You think it isn’t very difficult. What do you say?",
      options:[
        {t:"いいえ、あまりむずかしくないです。", ok:true, why:"あまり with a negative means “not very difficult”."},
        {t:"いいえ、そうです。", why:"そうです doesn’t fit adjective questions, and いいえ + そうです contradict each other."},
        {t:"いいえ、あまりむずかしいです。", why:"あまり needs a negative ending."},
        {t:"はい、むずかしくないです。", why:"はい agrees that it is difficult, and then you say it isn’t: the parts clash."}
      ]},
    {id:"e3u2-q43",
      lesson:"e3u2-l12",
      level:2,
      q:"「ねこ＿＿[好]{す}きです。」 (“I like cats.”)",
      options:[
        {t:"が", ok:true, why:"With [好]{す}き and きらい, the thing liked takes が."},
        {t:"を", why:"[好]{す}き is a な-adjective, not an action verb, so it doesn’t take を."},
        {t:"で", why:"で marks the place of an action or the means."},
        {t:"に", why:"に marks time, destination or where something is."}
      ]},
    {id:"e3u2-q44",
      lesson:"e3u2-l12",
      level:3,
      q:"Cheska wrote 「ホテルはきれかったです。」 about her trip. How should she fix it?",
      options:[
        {t:"ホテルはきれいでした。", ok:true, why:"きれい is a な-adjective, so its past is きれいでした."},
        {t:"ホテルはきれいかったです。", why:"きれい isn’t an い-adjective, so it doesn’t take かった."},
        {t:"ホテルはきれいだったでした。", why:"The past is marked twice. Use きれいでした."},
        {t:"No change: it’s correct.", why:"きれい looks like an い-adjective, but it is a な-adjective."}
      ]},
    {id:"e3u2-q45",
      lesson:"e3u2-l12",
      level:1,
      q:"Which sentence has a mistake?",
      options:[
        {t:"[町]{まち}は[静]{しず}かなです。", ok:true, why:"This is the mistake: な is only used before a noun. At the end, say [静]{しず}かです."},
        {t:"[静]{しず}かな[町]{まち}です。", why:"Correct: な before the noun [町]{まち}."},
        {t:"[町]{まち}は[静]{しず}かです。", why:"Correct: no な at the end of a sentence."},
        {t:"[静]{しず}かな[町]{まち}でした。", why:"Correct: な before [町]{まち}, and でした for the past."}
      ]},
    {id:"e3u2-q46",
      lesson:"e3u2-l5",
      level:3,
      q:"A colleague asks 「[昨日]{きのう}のパーティーはどうでしたか。」. You enjoyed it a lot. What do you say?",
      options:[
        {t:"とても[楽]{たの}しかったです。", ok:true, why:"とても (very) goes with the past of [楽]{たの}しい: [楽]{たの}しかったです."},
        {t:"とても[楽]{たの}しいでした。", why:"い-adjectives carry their own past: [楽]{たの}しかったです."},
        {t:"あまり[楽]{たの}しかったです。", why:"あまり needs a negative, and it would mean “not very fun”."},
        {t:"とても[楽]{たの}しくなかったです。", why:"This says it wasn’t fun, the opposite of what you mean."}
      ]},
    {id:"e3u2-q47",
      lesson:"e3u2-l1",
      level:3,
      q:"Toby says 「[私]{わたし}はトビーです。[私]{わたし}は[学生]{がくせい}です。[私]{わたし}はオーストラリア[人]{じん}です。」 His grammar is correct. What would make it sound more natural?",
      options:[
        {t:"Leave out [私]{わたし}は after the first sentence, because the topic is already clear.", ok:true, why:"Japanese drops what is obvious. Repeating [私]{わたし}は in every sentence sounds heavy, like “As for me… As for me…”."},
        {t:"Add さん after トビー.", why:"さん is for other people’s names. Toby is talking about himself."},
        {t:"Change は to が in every sentence.", why:"He is the topic of each sentence, so は is right. The problem is only the repetition."},
        {t:"Change every です to でした.", why:"でした is the past. Toby is a student and Australian now, so です is right."}
      ]},
    {id:"e3u2-q48",
      lesson:"e3u2-l6",
      level:3,
      q:"Mariya says 「ロドリゴさんはメキシコ[人]{じん}ですね。」 Rodrigo is Mexican. What is the most natural reply?",
      options:[
        {t:"「はい、そうです。」", ok:true, why:"Mariya checks with ね, and Rodrigo agrees: “Yes, that’s right.”"},
        {t:"「いいえ、そうです。」", why:"いいえ (no) and そうです (that’s right) contradict each other."},
        {t:"「はい、ちがいます。」", why:"ちがいます means “that’s not right”, which doesn’t fit after はい, and Rodrigo is Mexican."},
        {t:"「はい、メキシコ[人]{じん}ですか。」", why:"か makes his reply a question. He should simply agree."}
      ]},
    {id:"e3u2-q49",
      lesson:"e3u2-l2",
      level:2,
      q:"At dinner, Cheska asks about the bowl right in front of Kaito, across the table from her: 「かいとさん、＿＿はカレーですか。」",
      options:[
        {t:"それ", ok:true, why:"The bowl is near the listener, Kaito, and no noun follows, so それ."},
        {t:"これ", why:"これ is for things near the speaker. The bowl is in front of Kaito."},
        {t:"あれ", why:"あれ is for things far from both people. The bowl is right in front of Kaito."},
        {t:"その", why:"The distance is right, but その needs a noun after it. Before は on its own, use それ."}
      ]},
    {id:"e3u2-q50",
      lesson:"e3u2-l7",
      level:3,
      q:"Rodrigo is holding a pair of shoes. He asks Toby 「これはだれのくつですか。」 They are Toby’s own shoes. What does Toby say?",
      options:[
        {t:"「それは[私]{わたし}のです。」", ok:true, why:"The shoes are in Rodrigo’s hands, near the listener, so それ. [私]{わたし}の means “mine”."},
        {t:"「これは[私]{わたし}のです。」", why:"Rodrigo is holding the shoes, so for Toby they are near the listener: それ."},
        {t:"「それはだれのです。」", why:"だれの is the question word. The answer replaces it with the owner: [私]{わたし}の."},
        {t:"「それは[私]{わたし}です。」", why:"Without の, this means “That is me.” “Mine” is [私]{わたし}の."}
      ]},
    {id:"e3u2-q51",
      lesson:"e3u2-l7",
      level:1,
      q:"What is どなた?",
      options:[
        {t:"A politer word for だれ (who), used by staff and in formal situations", ok:true, why:"「どなたですか。」 is a polite “Who is it, please?”."},
        {t:"A politer word for どこ (where)", why:"The politer word for どこ is どちら. どなた means “who”."},
        {t:"A word for “which one”, for two things", why:"That is どちら too. どなた asks about people."},
        {t:"A word for “when”, used in writing", why:"“When” is いつ. どなた asks about people."}
      ]},
    {id:"e3u2-q52",
      lesson:"e3u2-l3",
      level:2,
      q:"Which sentence means “I don’t watch TV” (as a habit)?",
      options:[
        {t:"テレビを[見]{み}ません。", ok:true, why:"ません is the non-past negative, which covers habits: “I don’t watch TV.”"},
        {t:"テレビを[見]{み}ませんでした。", why:"ませんでした is past: “I didn’t watch TV.”"},
        {t:"テレビを[見]{み}ます。", why:"This is affirmative: “I watch TV.”"},
        {t:"テレビが[見]{み}ません。", why:"The thing you watch is the object, so it takes を, not が."}
      ]},
    {id:"e3u2-q53",
      lesson:"e3u2-l3",
      level:3,
      q:"Kaito asks Rodrigo 「[明日]{あした}、テニスをしますか。」 Rodrigo isn’t going to play. What does he say?",
      options:[
        {t:"「いいえ、しません。」", ok:true, why:"A question about a verb is answered with the verb. しません is non-past, which fits tomorrow."},
        {t:"「いいえ、しませんでした。」", why:"しませんでした is past. The question is about tomorrow."},
        {t:"「いいえ、そうじゃありません。」", why:"A question about a verb is answered with the verb, not with そう."},
        {t:"「はい、しません。」", why:"はい doesn’t fit a “no” answer here. Start with いいえ."}
      ]},
    {id:"e3u2-q54",
      lesson:"e3u2-l3",
      level:1,
      q:"In [書]{か}きます, which part is the ます stem?",
      options:[
        {t:"[書]{か}き", ok:true, why:"The ます stem is everything before ます. Other endings, such as ません and ました, attach to it."},
        {t:"[書]{か}く", why:"[書]{か}く is the dictionary form, taught in the next lesson. The stem is the part before ます: [書]{か}き."},
        {t:"[書]{か}きま", why:"The stem stops before ます, not in the middle of it."},
        {t:"ます", why:"ます is the polite ending. The stem is the part in front of it."}
      ]},
    {id:"e3u2-q55",
      lesson:"e3u2-l8",
      level:3,
      q:"Kaito wants to say “I run every morning.” [走]{はし}る means “to run”. Which sentence is right?",
      options:[
        {t:"[毎朝]{まいあさ}[走]{はし}ります。", ok:true, why:"[走]{はし}る is a godan exception, so る becomes り: [走]{はし}ります."},
        {t:"[毎朝]{まいあさ}[走]{はし}ます。", why:"This treats [走]{はし}る as ichidan. It is on the exception list, so it is [走]{はし}ります."},
        {t:"[毎朝]{まいあさ}[走]{はし}るます。", why:"ます never goes straight onto the dictionary form."},
        {t:"[毎朝]{まいあさ}[走]{はし}りました。", why:"ました is past: “I ran.” A habit uses the non-past ます."}
      ]},
    {id:"e3u2-q56",
      lesson:"e3u2-l4",
      level:2,
      q:"Which sentence correctly says “I’ll go to Osaka tomorrow”?",
      options:[
        {t:"[明日]{あした}[大阪]{おおさか}へ[行]{い}きます。", ok:true, why:"[明日]{あした} takes no particle, and the destination takes へ (or に)."},
        {t:"[明日]{あした}に[大阪]{おおさか}へ[行]{い}きます。", why:"Time words relative to now, such as [明日]{あした}, take no particle."},
        {t:"[明日]{あした}[大阪]{おおさか}で[行]{い}きます。", why:"で marks the place of an action. A destination takes へ or に."},
        {t:"[明日]{あした}[大阪]{おおさか}を[行]{い}きます。", why:"を marks the object. A destination takes へ or に."}
      ]},
    {id:"e3u2-q57",
      lesson:"e3u2-l4",
      level:3,
      q:"Cheska says 「はしで[食]{た}べます。」 What does で show here?",
      options:[
        {t:"The tool she uses: chopsticks", ok:true, why:"で marks the means or tool: “I eat with chopsticks.”"},
        {t:"The place where she eats", why:"で can mark a place of action, but はし (chopsticks) is not a place. Here it is the tool."},
        {t:"The time when she eats", why:"Time takes に or no particle. はし is a tool."},
        {t:"The person she eats with", why:"A person you do something with takes と."}
      ]},
    {id:"e3u2-q58",
      lesson:"e3u2-l9",
      level:2,
      q:"Which sentence means “I bought bread and eggs” (and nothing else)?",
      options:[
        {t:"パンとたまごを[買]{か}いました。", ok:true, why:"と between nouns means “and”, and it lists everything."},
        {t:"パンもたまごを[買]{か}いました。", why:"も means “too”; it can’t join two nouns like this."},
        {t:"パンでたまごを[買]{か}いました。", why:"で marks a means: “I bought eggs with bread.”"},
        {t:"パンをたまごを[買]{か}いました。", why:"Two nouns in a list are joined with と, then を comes once at the end."}
      ]},
    {id:"e3u2-q59",
      lesson:"e3u2-l9",
      level:3,
      q:"Yến asks Kaito 「[昨日]{きのう}、[何]{なに}を[食]{た}べましたか。」 He was so busy that he ate nothing. What does he say?",
      options:[
        {t:"「[何]{なに}も[食]{た}べませんでした。」", ok:true, why:"[何]{なに}も with a negative verb means “nothing”: “I didn’t eat anything.”"},
        {t:"「[何]{なに}も[食]{た}べました。」", why:"[何]{なに}も needs a negative verb. With an affirmative verb it is a mistake."},
        {t:"「[何]{なに}を[食]{た}べませんでした。」", why:"[何]{なに}を asks “what?”. For “nothing”, use [何]{なに}も."},
        {t:"「だれも[食]{た}べませんでした。」", why:"だれも means “nobody”: “Nobody ate.” Kaito is talking about himself."}
      ]},
    {id:"e3u2-q60",
      lesson:"e3u2-l9",
      level:2,
      q:"「[授業]{じゅぎょう}は[一時]{いちじ}＿＿です。」 means “Class starts at one” (literally “is from one”). Which particle fits?",
      options:[
        {t:"から", ok:true, why:"から can go straight before です: [一時]{いちじ}からです, “is from one”."},
        {t:"まで", why:"まで means “until”: “Class is until one.”"},
        {t:"に", why:"に isn’t used before です like this. For the start time, say からです."},
        {t:"で", why:"で marks a place or a means, not a starting time."}
      ]},
    {id:"e3u2-q61",
      lesson:"e3u2-l9",
      level:3,
      q:"Rodrigo says 「ひとりと[映画]{えいが}を[見]{み}ました。」 He means “I saw a movie by myself.” How should he say it?",
      options:[
        {t:"「ひとりで[映画]{えいが}を[見]{み}ました。」", ok:true, why:"“By myself” is ひとりで, with で."},
        {t:"「ひとりも[映画]{えいが}を[見]{み}ました。」", why:"ひとりも goes with a negative verb and means “not even one person”."},
        {t:"「ひとりに[映画]{えいが}を[見]{み}ました。」", why:"に marks a time or a destination. “By myself” is ひとりで."},
        {t:"「ひとりを[映画]{えいが}を[見]{み}ました。」", why:"を marks the object, which is [映画]{えいが}. “By myself” is ひとりで."}
      ]},
    {id:"e3u2-q62",
      lesson:"e3u2-l10",
      level:1,
      q:"What does ～ませんか do in 「いっしょに[行]{い}きませんか。」?",
      options:[
        {t:"It invites the listener politely: “Would you like to go together?”", ok:true, why:"With いっしょに, ～ませんか is a friendly invitation that leaves room to say no."},
        {t:"It says that the speaker won’t go.", why:"That would be [行]{い}きません, without か. With か and いっしょに, it is an invitation."},
        {t:"It asks whether the listener went.", why:"A question about the past would be [行]{い}きましたか."},
        {t:"It orders the listener to go.", why:"～ませんか is soft and polite. It asks; it doesn’t order."}
      ]},
    {id:"e3u2-q63",
      lesson:"e3u2-l10",
      level:2,
      q:"Which ending offers to do something for someone (“Shall I…?”)?",
      options:[
        {t:"～ましょうか", ok:true, why:"～ましょうか suggests or offers: [持]{も}ちましょうか, “Shall I carry it?”"},
        {t:"～ませんか", why:"～ませんか invites the other person to do something."},
        {t:"～ましょう", why:"～ましょう (“Let’s”) doesn’t ask. It decides."},
        {t:"～ませんでした", why:"～ませんでした is the past negative: “didn’t”."}
      ]},
    {id:"e3u2-q64",
      lesson:"e3u2-l10",
      level:3,
      q:"A colleague you don’t know well invites you to lunch on Friday, but you are busy. Which reply is polite and natural?",
      options:[
        {t:"「すみません、[金曜日]{きんようび}はちょっと…。」", ok:true, why:"Saying sorry, naming the day and leaving ちょっと… unfinished is the usual polite way to say no."},
        {t:"「いいえ、[食]{た}べません。」", why:"A flat no like this can sound cold to someone you don’t know well."},
        {t:"「いいですね。[食]{た}べましょう。」", why:"This accepts the invitation, but you are busy."},
        {t:"「[金曜日]{きんようび}は[食]{た}べませんでした。」", why:"This is past: “I didn’t eat on Friday.” It doesn’t answer the invitation."}
      ]},
    {id:"e3u2-q65",
      lesson:"e3u2-l10",
      level:3,
      q:"Mariya and Yến have agreed to see a movie. Now Mariya asks about the time. Which question fits?",
      options:[
        {t:"「[何時]{なんじ}に[会]{あ}いましょうか。」", ok:true, why:"～ましょうか asks “shall we…?”, and the time takes に."},
        {t:"「[何時]{なんじ}に[会]{あ}いませんか。」", why:"～ませんか invites. They have already agreed; now they decide the time with ～ましょうか."},
        {t:"「[何時]{なんじ}に[会]{あ}いましたか。」", why:"ました is past: “What time did you meet?”"},
        {t:"「[何時]{なんじ}で[会]{あ}いましょうか。」", why:"A clock time takes に, not で."}
      ]},
    {id:"e3u2-q66",
      lesson:"e3u2-l10",
      level:1,
      q:"Which sentence is an invitation?",
      options:[
        {t:"[土曜日]{どようび}にテニスをしませんか。", ok:true, why:"～ませんか with a plan: “Would you like to play tennis on Saturday?”"},
        {t:"[土曜日]{どようび}にテニスをしません。", why:"Without か this is a statement: “I won’t play tennis on Saturday.”"},
        {t:"[土曜日]{どようび}にテニスをしましたか。", why:"This asks about the past: “Did you play tennis on Saturday?”"},
        {t:"[土曜日]{どようび}にテニスをしませんでした。", why:"This is a past statement: “I didn’t play tennis on Saturday.”"}
      ]},
    {id:"e3u2-q67",
      lesson:"e3u2-l11",
      level:2,
      q:"Which sentence means “I have an older sister”?",
      options:[
        {t:"[姉]{あね}がいます。", ok:true, why:"People take います, and the person you have takes が."},
        {t:"[姉]{あね}があります。", why:"あります is for things. A sister is a person: います."},
        {t:"[姉]{あね}をいます。", why:"います has no object. The person takes が."},
        {t:"[姉]{あね}はあります。", why:"A person takes います, not あります."}
      ]},
    {id:"e3u2-q68",
      lesson:"e3u2-l11",
      level:3,
      q:"Cheska is looking for her phone. Toby sees it under the sofa. What does he say?",
      options:[
        {t:"「スマホはソファの[下]{した}にありますよ。」", ok:true, why:"The known thing takes は, the place takes に, and a thing takes あります. の links the sofa and the position word."},
        {t:"「スマホはソファの[下]{した}にいますよ。」", why:"います is for people and animals. A phone is a thing: あります."},
        {t:"「スマホはソファの[下]{した}でありますよ。」", why:"で marks where something happens. Where a thing simply is takes に."},
        {t:"「スマホはソファ[下]{した}にありますよ。」", why:"A position word needs の after the thing: ソファの[下]{した}."}
      ]},
    {id:"e3u2-q69",
      lesson:"e3u2-l11",
      level:2,
      q:"Which question asks where the station is, using あります?",
      options:[
        {t:"[駅]{えき}はどこにありますか。", ok:true, why:"The known place takes は, どこ takes に, and a building takes あります."},
        {t:"[駅]{えき}はどこにいますか。", why:"います is for people and animals. A station takes あります."},
        {t:"[駅]{えき}はどこでありますか。", why:"Where something simply is takes に, not で."},
        {t:"どこは[駅]{えき}にありますか。", why:"The station is the topic, and どこ stands where the answer goes."}
      ]},
    {id:"e3u2-q70",
      lesson:"e3u2-l5",
      level:2,
      q:"Which phrase means “a new phone”?",
      options:[
        {t:"[新]{あたら}しいスマホ", ok:true, why:"An い-adjective goes straight before the noun."},
        {t:"[新]{あたら}しなスマホ", why:"な is for な-adjectives. [新]{あたら}しい is an い-adjective and keeps its い."},
        {t:"[新]{あたら}しいのスマホ", why:"の joins two nouns. An い-adjective needs nothing before a noun."},
        {t:"[新]{あたら}しくスマホ", why:"く is used in the negative and other forms, not before a noun."}
      ]},
    {id:"e3u2-q71",
      lesson:"e3u2-l5",
      level:3,
      q:"Toby asks 「[昨日]{きのう}の[映画]{えいが}はどうでしたか。」 Rodrigo thought it wasn’t very interesting. What does he say?",
      options:[
        {t:"「あまりおもしろくなかったです。」", ok:true, why:"あまり + a negative means “not very”, and くなかった is the past negative."},
        {t:"「あまりおもしろかったです。」", why:"あまり needs a negative ending."},
        {t:"「とてもおもしろくないでした。」", why:"い-adjectives carry their own past: くなかったです. And とても means “very”."},
        {t:"「あまりおもしろいじゃなかったです。」", why:"じゃなかった is for nouns and な-adjectives. おもしろい is an い-adjective."}
      ]},
    {id:"e3u2-q72",
      lesson:"e3u2-l12",
      level:2,
      q:"Before a noun, you will see [大]{おお}きな as well as [大]{おお}きい. How do you say “a big house” with this form?",
      options:[
        {t:"[大]{おお}きな[家]{いえ}", ok:true, why:"[大]{おお}きな is a special form used only before a noun. It means the same as [大]{おお}きい[家]{いえ}."},
        {t:"[大]{おお}きいな[家]{いえ}", why:"[大]{おお}きい is an い-adjective; it never takes な. The special form is [大]{おお}きな."},
        {t:"[大]{おお}きの[家]{いえ}", why:"の joins two nouns. The special form is [大]{おお}きな."},
        {t:"[大]{おお}きです[家]{いえ}", why:"です can’t come before a noun, and [大]{おお}きです is not a form."}
      ]}
  ]});
