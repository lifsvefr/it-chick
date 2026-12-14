/* Japanese Foundations · Unit 9 (e3u9) · N3 grammar I */
/* N3 furigana rule (JFOUND_BRIEF §2): furigana on kanji above N4 and on irregular readings. */
ICA.addUnit({
  id:"e3u9",
  track:"e3",
  n:9,
  title:"N3 grammar I",
  icon:"🎯",
  blurb:"Saying why and what for (～ために, ～ように), how habits and abilities change (～ようにする, ～ようになる), who made a decision (～ことにする, ～ことになる), where you are in an action (～ところ, ～たばかり), what you expect, conclude and think is right (～はず, ～わけ, ～べき), wishes and causes (～てほしい, ～ばいい, ～おかげで, ～せいで, ～ば～ほど), and five compound particles: について, に[対]{たい}して, として, にとって and によって.",
  goals:[
    "Say “in order to” and “so that” with ～ために and ～ように, and choose between them",
    "Describe efforts and changes with ～ようにする and ～ようになる",
    "Report your own decisions with ～ことにする and decisions made for you with ～ことになる",
    "Say where you are in an action with ～るところ, ～ているところ and ～たところ, and use ～たばかり for things that happened recently",
    "Express expectations with ～はず, conclusions with ～わけだ, and what is right with ～べき",
    "Say what you want others to do (～てほしい), give advice and wishes with ～ばいい, credit or blame a cause (～おかげで, ～せいで), and say “the more…, the more…” (～ば～ほど)",
    "Use について, に[対]{たい}して, として, にとって and によって, and keep them apart"
  ],
  read:[
    {
      book:"taekim",
      where:"Essential Grammar: “Using する and なる with the に particle” (ようにする, ようになる, ことにする, ことになる); Special Expressions: “Hypothesizing and Concluding” (わけ), “Time-specific actions” (～たばかり), “Using 「方」 and 「よる」” and “Expressing Amounts” (～ば～ほど); Advanced Topics: “Things that should be a certain way” (はず, べき)"
    },
    {
      book:"irodori",
      where:"Elementary 2, Lessons 1, 9, 10, 14, 16, 17 and 18, and Pre-Intermediate, Lessons 1, 7, 11, 12, 14, 16 and 18",
      note:"Each lesson’s Read section names the exact lessons. Several patterns in this unit (～わけ, ～べき, ～おかげで, ～せいで, ～ば～ほど and most compound particles) are not in IRODORI; the lessons here teach them fully."
    }
  ],
  lessons:[
    {
      id:"e3u9-l1",
      title:"In order to, and so that: ～ために and ～ように",
      minutes:55,
      read:[
        {
          book:"irodori",
          where:"Elementary 2, Lessons 10 “What kind of clothes should I wear?” (V-るように、～ / V-ないように、～), 14 “Will you cut my bangs a little shorter?” (Nのために、～) and 18 “I am thinking about starting my own company in the future.” (V-るために、～)",
          note:"Each pattern in an everyday situation, with audio."
        }
      ],
      hook:{
        q:"Cheska practices every day. She wants to say: “I practice every day so that I can speak Japanese.” Which word fits? 「日本語が話せる（　）、毎日[練習]{れんしゅう}しています。」",
        options:["ために", "ように", "ことに", "ところ"],
        answer:1,
        reveal:"**ように.** Both ために and ように can mean “in order to” or “so that”, so ために is a very natural guess. But 話せる is a potential form, “can speak”. Being able to do something is a state you can’t simply decide to be in, and states like that take ように. This lesson gives you a two-question test for choosing between them. The next lesson builds two more patterns on ように: ～ようにする (making an effort) and ～ようになる (a change)."
      },
      goals:[
        "Use ～ために for a goal you act on, and noun + のために for “for” someone or something",
        "Use ～ように with potential forms, ない-forms and verbs like 分かる and [間]{ま}に[合]{あ}う",
        "Choose between ために and ように with a two-question test",
        "Read ため as “because of” in notices"
      ],
      learn:[
        {
          h:"Two ways to say “in order to”",
          body:[
            {
              lead:"English has “in order to” and “so that”. Japanese has [[tame-ni|～ために]] and [[you-ni|～ように]]. They look like translations of each other, but they divide the work differently."
            },
            "～ために joins a **goal** to the action you take to reach it. ～ように joins a **result you hope for** to the action that should help it happen. The difference is in the first half: is it something a person sets out to do, or a state that comes about?",
            {
              table:[
                ["Pattern", "Example", "Meaning"],
                ["～ために", "家を買うために、お金を[貯]{た}めています。", "I’m saving money (in order) to buy a house."],
                ["～ように", "後ろの人にも聞こえるように、大きい[声]{こえ}で話します。", "I speak loudly so that the people at the back can hear too."]
              ]
            },
            "Buying a house is an action you decide to do. Being heard is not something you do: it happens, if your voice is loud enough. That is the heart of the choice, and the rest of the lesson builds on it.",
            "Both patterns come at the end of the first half of the sentence, after a plain-form verb, and they are usually followed by a comma. The second half is the action you take."
          ]
        },
        {
          h:"～ために: a goal you act on",
          body:[
            "To build ～ために, use the [[dictionary-form]] of a verb, or a noun + の.",
            {
              table:[
                ["Before ために", "Example", "Meaning"],
                ["verb (dictionary form)", "日本の大学で勉強するために、日本語を習っています。", "I’m learning Japanese in order to study at a university in Japan."],
                ["noun + の", "[健康]{けんこう}のために、毎朝歩いています。", "I walk every morning for my health."],
                ["person + の", "家族のために、[一生懸命]{いっしょうけんめい}[働]{はたら}いています。", "I work hard for my family."]
              ]
            },
            "Two conditions make ために work. First, the verb before it is a **volitional** action: something a person chooses to do, such as 買う, 習う, 行く or 作る. Second, the **same person** does both halves: I study, and I learn Japanese."
          ]
        },
        {
          h:"のために, ためには, and ため as “because”",
          body:[
            "With a noun, のために has two common meanings: a purpose ([健康]{けんこう}のために, for my health) and a beneficiary, the person or thing you do it for (家族のために, for my family).",
            "Add は to say what a goal requires: 大学に入るためには、試験を[受]{う}けなければなりません (To get into university, you have to take an exam).",
            {
              warn:"In news, notices and announcements, ため can also mean “because of”: [事故]{じこ}のため、電車が[遅]{おく}れています (Trains are delayed because of an accident). If the first half is a cause rather than a goal, read ため as “because”. Lesson 8 of this unit puts this ため next to おかげで and せいで."
            }
          ]
        },
        {
          h:"Your turn 1",
          body:[
            "Join each goal to the action with ために. Write the first half of the sentence, up to ために.",
            {
              ol:[
                "Goal: [車]{くるま}を買う. Action: お金を[貯]{た}めています。",
                "Goal: 家族 (for my family). Action: [料理]{りょうり}を作ります。",
                "Goal: 日本の大学に入る. Action: 毎日勉強しています。",
                "Goal: [試験]{しけん} (for the exam). Action: [単語]{たんご}を[覚]{おぼ}えています。"
              ]
            },
            "The answers are at the start of the next part."
          ]
        },
        {
          h:"～ように: so that something happens",
          body:[
            "**Answers to Your turn 1.** 1 車を買うために、お金を[貯]{た}めています。 2 家族のために、[料理]{りょうり}を作ります。 3 日本の大学に入るために、毎日勉強しています。 4 [試験]{しけん}のために、[単語]{たんご}を[覚]{おぼ}えています。 Verbs go straight before ために; nouns take の.",
            "To build ～ように, use the dictionary form or the ない-form of a verb. ように is used when the first half is **not** something the subject simply does at will:",
            {
              list:[
                "**Potential forms** (can do): 読める, 話せる, 食べられる",
                "**Verbs that happen to you** rather than verbs you do: 分かる (understand), 見える (be visible), 聞こえる (be audible), [間]{ま}に[合]{あ}う (be in time), [治]{なお}る (get better), なる (become)",
                "**ない-forms**: [忘]{わす}れない (not forget), [遅]{おく}れない (not be late), [風邪]{かぜ}をひかない (not catch a cold)",
                "**A different subject** in each half: you act so that someone else can do or know something"
              ]
            }
          ]
        },
        {
          h:"ように in sentences",
          body:[
            {
              ex:"子どもにも分かるように、やさしい[言葉]{ことば}で[説明]{せつめい}しました。\nI explained in simple words so that even children could understand.\n\n電車に[間]{ま}に[合]{あ}うように、早く家を出ました。\nI left home early so that I would be in time for the train.\n\n[忘]{わす}れないように、カレンダーに書いておきます。\nI’ll write it on the calendar so that I don’t forget.\n\n[風邪]{かぜ}をひかないように、[暖]{あたた}かくして[寝]{ね}てください。\nKeep warm when you go to bed, so that you don’t catch a cold.",
              label:"～ように"
            },
            "In each example the first half is a result you hope for, and the second half is what you do to help it happen. You can’t decide to understand, to be in time or not to forget; you can only act so that it happens."
          ]
        },
        {
          h:"～ないように: so that it doesn’t happen",
          body:[
            "The negative purpose is the most common use of ように in daily life. Make the [[nai-form|ない-form]] (Unit 3, Lesson 5) and add ように.",
            {
              table:[
                ["Dictionary form", "ない-form + ように", "Meaning"],
                ["[忘]{わす}れる (forget)", "[忘]{わす}れないように", "so that I don’t forget"],
                ["[遅]{おく}れる (be late)", "[遅]{おく}れないように", "so that I’m not late"],
                ["[落]{お}とす (drop)", "[落]{お}とさないように", "so that I don’t drop it"],
                ["[風邪]{かぜ}をひく (catch a cold)", "[風邪]{かぜ}をひかないように", "so that I don’t catch a cold"]
              ]
            },
            {tip:"With ない-forms, ～ないように is the everyday choice. You may also meet ～ないために in writing, but if you are unsure, ～ないように is always safe."}
          ]
        },
        {
          h:"Your turn 2",
          body:[
            "Make the ～ないように form of each verb, in hiragana or with kanji.",
            {ol:["[間違]{まちが}える (make a mistake)", "[寝坊]{ねぼう}する (oversleep)", "[迷]{まよ}う (get lost)", "[割]{わ}る (break, of glass or plates)"]},
            "The answers are at the start of the next part."
          ]
        },
        {
          h:"Choosing: a two-question test",
          body:[
            "**Answers to Your turn 2.** 1 まちがえないように ([間違]{まちが}えないように: ichidan, drop る). 2 ねぼうしないように (する → しない). 3 まよわないように (う → わ, as in [迷]{まよ}わない). 4 わらないように (godan る → ら).",
            "When you are not sure, ask two questions about the first half of the sentence.",
            {
              fig:"<svg viewBox=\"0 0 340 380\"><defs><marker id=\"e3u9a1\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path class=\"d-inkf\" d=\"M0 0L10 5L0 10z\"/></marker></defs><text x=\"170\" y=\"20\" text-anchor=\"middle\">ために or ように?</text><rect class=\"d-panel\" x=\"16\" y=\"32\" width=\"308\" height=\"66\" rx=\"8\" stroke-width=\"1.5\"/><text x=\"170\" y=\"56\" text-anchor=\"middle\">Q1: Can the subject just do it?</text><text class=\"s\" x=\"170\" y=\"80\" text-anchor=\"middle\">yes: 買う, 習う, 行く · no: 読める, 分かる, ～ない</text><path class=\"d-ink\" d=\"M80 98V136\" stroke-width=\"2\" marker-end=\"url(#e3u9a1)\"/><text class=\"s\" x=\"88\" y=\"122\">yes</text><path class=\"d-ink\" d=\"M286 98V238\" stroke-width=\"2\" marker-end=\"url(#e3u9a1)\"/><text class=\"s\" x=\"294\" y=\"160\">no</text><rect class=\"d-panel\" x=\"16\" y=\"138\" width=\"210\" height=\"62\" rx=\"8\" stroke-width=\"1.5\"/><text x=\"121\" y=\"164\" text-anchor=\"middle\">Q2: Is it the same person</text><text x=\"121\" y=\"186\" text-anchor=\"middle\">in both halves?</text><path class=\"d-ink\" d=\"M80 200V238\" stroke-width=\"2\" marker-end=\"url(#e3u9a1)\"/><text class=\"s\" x=\"88\" y=\"224\">yes</text><path class=\"d-ink\" d=\"M200 200L240 238\" stroke-width=\"2\" marker-end=\"url(#e3u9a1)\"/><text class=\"s\" x=\"226\" y=\"214\">no</text><rect class=\"d-sage\" x=\"16\" y=\"240\" width=\"150\" height=\"62\" rx=\"8\" stroke-width=\"2\"/><text x=\"91\" y=\"266\" text-anchor=\"middle\">～ために</text><text class=\"s\" x=\"91\" y=\"288\" text-anchor=\"middle\">a goal you act on</text><rect class=\"d-lup\" x=\"184\" y=\"240\" width=\"140\" height=\"62\" rx=\"8\" stroke-width=\"2\"/><text x=\"254\" y=\"266\" text-anchor=\"middle\">～ように</text><text class=\"s\" x=\"254\" y=\"288\" text-anchor=\"middle\">so that it happens</text><text class=\"s\" x=\"16\" y=\"330\">家を買うために、お金をためます。</text><text class=\"s\" x=\"16\" y=\"354\">子どもにも分かるように、話します。</text><text class=\"s\" x=\"16\" y=\"376\">おくれないように、早く出ます。</text></svg>",
              alt:"A decision chart. Question 1: can the subject just do it? Examples of yes: 買う, 習う, 行く. Examples of no: 読める, 分かる, and ない-forms. If no, the arrow goes straight to ～ように. If yes, question 2 asks whether the same person does both halves. If yes, ～ために (a goal you act on). If no, ～ように (so that it happens). Examples underneath: 家を買うために、お金をためます; 子どもにも分かるように、話します; おくれないように、早く出ます.",
              cap:"Two questions about the first half of the sentence settle most choices between ために and ように."
            },
            {
              table:[
                ["", "～ために", "～ように"],
                ["Verb before it", "an action you choose: 買う, 行く", "a state or result: 読める, 分かる, ～ない"],
                ["Subjects", "the same in both halves", "often different"],
                ["After a noun", "のために (for)", "not used this way"],
                ["Feel", "a clear goal", "a hoped-for result"]
              ]
            },
            "Compare a minimal pair. 日本語を習うために日本に[来]{き}ました: I came to Japan to learn Japanese (a goal, my own action). 日本語が話せるように毎日[練習]{れんしゅう}しています: I practice every day so that I can speak Japanese (a result I hope for).",
            {
              tip:"Real speech is a little looser than the test. You will hear phrases like [上手]{じょうず}になるために, because many people feel that getting better is a goal they work on. The test gives you a safe, natural choice; it doesn’t make every other sentence wrong."
            }
          ]
        },
        {
          h:"Your turn 3",
          body:[
            "Choose ために or ように for each gap. For each one, say which question of the test decided it.",
            {
              ol:[
                "[留学]{りゅうがく}する（　）、アルバイトをしています。",
                "みんなに聞こえる（　）、マイクを使います。",
                "子どもが[一人]{ひとり}で読める（　）、ひらがなで書きました。",
                "新しいパソコンを買う（　）、お金を[貯]{た}めています。",
                "[遅]{おく}れない（　）、早く家を出ました。"
              ]
            },
            "The answers are at the start of the next part."
          ]
        },
        {
          h:"Checking your choices",
          body:[
            "**Answers to Your turn 3.** 1 ために (studying abroad is a goal the speaker acts on, and the same person does both halves). 2 ように (聞こえる, be audible, happens to the listeners; Question 1 is “no”). 3 ように (読める is a potential form, and the child reads while someone else writes). 4 ために (a goal, same person). 5 ように (a ない-form).",
            "If you got one wrong, look at the first half again and ask Question 1 out loud: “Can the subject just decide to do this?” Most mistakes come from potential forms such as 読める and 話せる, which look like actions but describe what someone is able to do."
          ]
        },
        {
          h:"Common mistakes",
          body:[
            {
              table:[
                ["✗ Mistake", "✓ Correct", "Why"],
                ["はなせるために", "話せるように", "A potential form is a state, not an action you do: ように."],
                ["みえるために、おおきくかく", "見えるように、大きく書く", "見える happens to the reader: ように."],
                ["けんこうために", "[健康]{けんこう}のために", "A noun needs の before ために."],
                ["けんこうのようにあるく", "[健康]{けんこう}のために歩く", "Noun + のように means “like”, not “for”."],
                ["わすれるないように", "[忘]{わす}れないように", "Make the ない-form first: [忘]{わす}れる → [忘]{わす}れない."]
              ]
            },
            "The mistakes are written in hiragana so that you don’t learn a wrong form with kanji. The full reference, with the research behind the two-question test, is in {{purpose-you-ni-tame-ni}}."
          ]
        },
        {h:"Key words", body:[{terms:["tame-ni", "you-ni"]}]}
      ],
      try:[
        {
          id:"e3u9-l1-x9",
          after:1,
          type:"type",
          hint2:"Three kana: の, then ため, then に. (健康のために)",
          q:"Type the missing words: 「[健康]{けんこう}（　）、毎朝三十分歩いています。」 (“I walk for thirty minutes every morning for my health.”) Type it in hiragana (romaji works too: it turns into kana as you type).",
          answer:"のために",
          wrongs:[
            {v:"ために", why:"After a noun, ために needs の: [健康]{けんこう}のために."},
            {v:"のように", why:"Noun + のように means “like”: “like health”. For a purpose after a noun, use のために."},
            {v:"ように", why:"ように doesn’t follow a noun to mean “for”. A noun takes のために."}
          ],
          why:"Noun + のために gives a purpose: [健康]{けんこう}のために, “for my health”.",
          hint:"[健康]{けんこう} is a noun. What does a noun need before ために?",
          book:"Write the missing words: 健康（けんこう）（　）、毎朝三十分歩いています。(I walk for thirty minutes every morning for my health.)"
        },
        {
          id:"e3u9-l1-x1",
          after:5,
          type:"mcq",
          q:"Cheska is giving a talk in a large room. She says: 「後ろの[席]{せき}の人にも見える（　）、字を大きく書きます。」 Which word fits the gap?",
          options:[
            {
              t:"ように",
              ok:true,
              why:"見える (be visible) is not something the people at the back do on purpose; it happens if the writing is big enough. And the subjects differ: they see, she writes."
            },
            {
              t:"ために",
              why:"ために needs an action the subject chooses, done by the same person in both halves. 見える happens to the people at the back, so ように fits."
            },
            {t:"のために", why:"のために follows a noun ([健康]{けんこう}のために). After a verb, の is not used, and the meaning here needs ように anyway."},
            {
              t:"ようになる",
              why:"～ようになる describes a change over time and ends a clause or sentence. Here the first half is the purpose of writing big: ように."
            }
          ]
        },
        {
          id:"e3u9-l1-x11",
          after:8,
          type:"type",
          q:"Rodrigo has an early shift tomorrow. Type the ない-form + ように of [寝坊]{ねぼう}する (oversleep): 「[明日]{あした}は（　）、[目覚]{めざ}まし[時計]{どけい}を二つかけます。」",
          answer:"ねぼうしないように",
          accept:["寝坊しないように"],
          hint:"The ない-form of する is しない.",
          hint2:"[寝坊]{ねぼう} + しない + ように.",
          wrongs:[
            {v:"ねぼうするないように", why:"ない replaces する: [寝坊]{ねぼう}しない. Then add ように."},
            {v:"ねぼうしないために", why:"You may meet ～ないために in writing, but oversleeping isn’t something you choose, and the safe, natural choice for “so that I don’t” is ～ないように: [寝坊]{ねぼう}しないように."},
            {v:"ねぼうしないで", why:"～ないで means “without doing” or starts a request. “So that I don’t” is ～ないように."}
          ],
          why:"[寝坊]{ねぼう}する → [寝坊]{ねぼう}しない → [寝坊]{ねぼう}しないように: “so that I don’t oversleep, I’ll set two alarm clocks.”",
          book:"Write the ない-form + ように of 寝坊（ねぼう）する (oversleep): 明日は（　）、目覚まし時計を二つかけます。"
        },
        {
          id:"e3u9-l1-x2",
          after:10,
          type:"sort",
          q:"Choose the word for each gap, using the two-question test.",
          buckets:["ために", "ように"],
          items:[
            {t:"家を買う（　）、お金を[貯]{た}めています。", b:0, why:"買う is an action you choose, and the same person saves and buys: ために."},
            {t:"[留学]{りゅうがく}する（　）、アルバイトをしています。", b:0, why:"Studying abroad is a goal the speaker acts on, and the same person does both: ために."},
            {t:"[健康]{けんこう}の（　）、毎朝歩いています。", b:0, why:"After noun + の, only ために works: [健康]{けんこう}のために (for my health)."},
            {t:"子どもが[一人]{ひとり}で読める（　）、ひらがなで書きました。", b:1, why:"読める is a potential form, and the child reads while the adult writes: ように."},
            {t:"道が分かる（　）、地図を送ります。", b:1, why:"分かる (understand, know) happens to you; you can’t choose to understand: ように."},
            {t:"電車に[間]{ま}に[合]{あ}う（　）、タクシーに[乗]{の}りました。", b:1, why:"[間]{ま}に[合]{あ}う (be in time) is a result, not an action: ように."}
          ]
        },
        {
          id:"e3u9-l1-x8",
          after:10,
          type:"type",
          hint2:"Three kana, the same word as in ～ないように, but without ない.",
          q:"Yến wrote a notice for the house so that Sōta can read it too. Type the missing word: 「そうたくんにも読める（　）、ひらがなで書きました。」",
          answer:"ように",
          wrongs:[
            {v:"ために", why:"読める is a potential form: a state, not an action anyone chooses. A result you hope for takes ように."},
            {v:"ことに", why:"ことに belongs to ～ことにする (decide), which comes in Lesson 3. “So that” is ように."}
          ],
          why:"The first half is a result Yến hopes for (Sōta being able to read it), and the second half is what she does to help it happen, so ように. Potential forms like 読める take ように.",
          hint:"Is 読める an action someone chooses, or something they are able to do?",
          book:"Write the missing word: そうたくんにも読める（　）、ひらがなで書きました。(Yến wrote a notice so that Sōta can read it too.)"
        },
        {
          id:"e3u9-l1-x12",
          after:10,
          type:"mcq",
          say:"電車に間に合うように、早く家を出ました。",
          q:"Listen. Why did the speaker leave home early?",
          options:[
            {t:"To be in time for the train", ok:true, why:"[間]{ま}に[合]{あ}うように: “so that I would be in time”. Being in time is a result, so ように."},
            {t:"Because the train had already left", why:"Nothing in the sentence says the train left. ように gives a hoped-for result: being in time."},
            {t:"To meet someone at the station", why:"No one else is mentioned. The aim is [間]{ま}に[合]{あ}う, to be in time for the train."},
            {t:"Because the trains were delayed", why:"That would be a cause, such as [遅]{おく}れているので. ように gives a purpose."}
          ],
          why:"You heard: [電車]{でんしゃ}に[間]{ま}に[合]{あ}うように、[早]{はや}く[家]{いえ}を[出]{で}ました。 (I left home early so that I would be in time for the train.)",
          book:"In the app you hear: 電車に間に合うように、早く家を出ました。(でんしゃにまにあうように、はやくいえをでました。) Why did the speaker leave home early?"
        },
        {
          id:"e3u9-l1-x13",
          after:10,
          type:"mcq",
          say:"日本の大学に入るために、毎日勉強しています。",
          q:"Listen. What is the speaker’s goal?",
          options:[
            {
              t:"To get into a university in Japan",
              ok:true,
              why:"[入]{はい}るために: the goal is entering a Japanese university, and studying every day is the action."
            },
            {t:"To teach at a university in Japan", why:"[入]{はい}る means “enter, get into”, not “teach”."},
            {t:"To study less every day", why:"The speaker studies every day (毎日勉強しています) in order to reach the goal."},
            {
              t:"To help a friend get into university",
              why:"The same person does both halves with ために: the speaker studies, and the speaker wants to get in."
            }
          ],
          why:"You heard: [日本]{にほん}の[大学]{だいがく}に[入]{はい}るために、[毎日]{まいにち}[勉強]{べんきょう}しています。 (I study every day in order to get into a university in Japan.)",
          book:"In the app you hear: 日本の大学に入るために、毎日勉強しています。(にほんのだいがくにはいるために、まいにちべんきょうしています。) What is the speaker’s goal?"
        }
      ],
      apply:{
        intro:"Keep these notes for yourself. Short, real sentences about your own life are the fastest way to make these patterns stick.",
        tasks:[
          {
            t:"Goals and hoped-for results",
            how:[
              "Write three sentences with ～ために about real goals, two with a verb and one with a noun + のために.",
              "Write three sentences with ～ように: one with a potential form, one with a verb like 分かる or [間]{ま}に[合]{あ}う, and one with a ない-form.",
              "Model: 日本で[働]{はたら}くために、日本語を勉強しています。家族のために、[料理]{りょうり}を[習]{なら}っています。漢字が読めるように、毎日[練習]{れんしゅう}しています。[忘]{わす}れないように、スマホにメモします。",
              "Check yours. ために follows a verb you choose to do, or a noun + の. ように follows a potential form, a ない-form or a verb that happens to you. With ために, the same person does both halves. A comma comes after ために or ように."
            ],
            write:"〜ために… 〜ように…"
          },
          {
            t:"Run the test on your sentences",
            how:[
              "Beside each of your six sentences, write whether the answer to each question is yes or no, for example “Q1 no, Q2 yes”.",
              "If a ために sentence has “no” anywhere, change it to ように and read both versions aloud.",
              "Model: 漢字が読めるように (Q1 is no, because 読める is a potential form, so the answer is ように)."
            ],
            write:"1 Q1… Q2… 2 …"
          }
        ],
        proof:"Six purpose sentences about your own goals, each with the two-question test marked beside it."
      }
    },
    {
      id:"e3u9-l6",
      title:"Making an effort and changing: ～ようにする and ～ようになる",
      minutes:55,
      read:[
        {
          book:"taekim",
          where:"Essential Grammar, “Using する and なる with the に particle”, section “Using 「なる」 and 「する」 with verbs”",
          note:"ようになる for changes (with potential verbs) and ようにする for making an effort; the same section covers ことになる and ことにする, which come in Lesson 3."
        },
        {
          book:"irodori",
          where:"Elementary 2, Lessons 16 “Do not panic in case of an earthquake.” (V-ないようにしてください) and 17 “I can speak Japanese better than before.” (V-（られ）るようになりました)",
          note:"Each pattern in an everyday situation, with audio."
        }
      ],
      hook:{
        q:"Rodrigo tells a friend: 「[最近]{さいきん}、毎朝六時に起きるようになりました。」 What is he saying?",
        options:[
          "He has started getting up at six: it’s a change in his life",
          "He is trying hard to get up at six",
          "He will get up at six tomorrow",
          "He wants to get up at six, but can’t"
        ],
        answer:0,
        reveal:"**It’s a change.** ～ようになりました reports that something new has become true: “I’ve started getting up at six every morning”, perhaps because of a new job. If he were making an effort, he would say 起きるようにしています (“I make a point of getting up at six”). The verb before ように is the same; the last word, なる or する, tells you whether it is a change or an effort. This lesson teaches both."
      },
      goals:[
        "Describe efforts and habits with ～ようにする and ～ようにしている",
        "Give polite instructions with ～ようにしてください",
        "Describe changes in ability or habit with ～ようになる, and say “stopped doing” with ～なくなる",
        "Recognize ように in reported requests, wishes and “as”"
      ],
      learn:[
        {
          h:"する and なる after ように",
          body:[
            {
              lead:"In Lesson 1, ように meant “so that”. Add する (do, make) or なる (become) after it, and you get two everyday patterns about habits and change."
            },
            {
              table:[
                ["Pattern", "Who is in control?", "Meaning", "Example"],
                ["～ようにする", "you: an effort you make", "make a point of, make sure to", "毎日歩くようにしています。"],
                ["～ようになる", "nobody: a change that came about", "come to, become able to", "[泳]{およ}げるようになりました。"]
              ]
            },
            "The same pair, する and なる, comes back in Lesson 3 with こと (～ことにする, ～ことになる), so learn the idea now: する is something you steer, なる is something that happens."
          ]
        },
        {
          h:"～ようにする: making a point of it",
          body:[
            "Add する to ように and you get [[you-ni-suru|～ようにする]]: “make sure to”, “try to”, “make a point of”. It describes an effort you keep making, not a single action.",
            {
              ex:"毎日三十分は歩くようにしています。\nI make sure I walk for at least thirty minutes every day.\n\n夜は[遅]{おそ}くまでスマホを見ないようにしています。\nI try not to look at my phone late at night.\n\nこれからは気をつけるようにします。\nI’ll be careful from now on.",
              label:"～ようにする"
            },
            "～ようにしている (with ている) is the most common form: it describes a habit you keep up. ～ようにします is a promise about the future, often in apologies, as in the last example."
          ]
        },
        {
          h:"～ようにしてください: please make sure",
          body:[
            "～ようにしてください is a polite instruction: “please make sure to”. It is softer than a direct ～てください, and very common in notices, at work and at school.",
            {
              ex:"[明日]{あした}は八時までに[来]{く}るようにしてください。\nPlease make sure you come by eight tomorrow.\n\n[貴重品]{きちょうひん}は[置]{お}いていかないようにしてください。\nPlease make sure you don’t leave valuables behind.",
              label:"～ようにしてください"
            },
            "In stores, offices and schools, you will often see the short written form ～ようにお[願]{ねが}いします: [携帯電話]{けいたいでんわ}はマナーモードにするようにお[願]{ねが}いします (Please make sure your phone is on silent)."
          ]
        },
        {
          h:"Your turn 1",
          body:[
            "Write each habit or instruction with ～ようにしています or ～ようにしてください.",
            {
              ol:[
                "A habit: 毎日[野菜]{やさい}を食べる.",
                "A habit: [寝]{ね}る前にスマホを見ない.",
                "A habit: [一日]{いちにち}に二リットル水を飲む.",
                "An instruction to a new colleague: [遅]{おく}れない."
              ]
            },
            "The answers are at the start of the next part."
          ]
        },
        {
          h:"～ようになる: a change over time",
          body:[
            "**Answers to Your turn 1.** 1 毎日[野菜]{やさい}を食べるようにしています。 2 [寝]{ね}る前にスマホを見ないようにしています。 3 [一日]{いちにち}に二リットル水を飲むようにしています。 4 [遅]{おく}れないようにしてください。 The verb before ように stays in the dictionary form or the ない-form; only する at the end changes.",
            "Add なる and you get [[you-ni-naru|～ようになる]]: “come to”, “reach the point where”. It describes a change: something that wasn’t true before is true now. It is used with verbs; for adjectives and nouns you already know ～くなる and ～になる ([寒]{さむ}くなる, [静]{しず}かになる, 医者になる).",
            "With a **potential form**, it means “become able to”:",
            {
              ex:"一年[練習]{れんしゅう}して、[泳]{およ}げるようになりました。\nAfter a year of practice, I can swim now.\n\n日本に[来]{き}てから、[納豆]{なっとう}が食べられるようになりました。\nSince coming to Japan, I’ve become able to eat natto.",
              label:"Became able to"
            }
          ]
        },
        {
          h:"Started and stopped: ようになる and なくなる",
          body:[
            "With an ordinary verb, ～ようになる means that a habit or situation has started:",
            {
              ex:"[最近]{さいきん}、父はよく運動するようになりました。\nRecently my father has started exercising regularly.\n\nこのアプリで、駅の[混]{こ}み[具合]{ぐあい}が分かるようになりました。\nWith this app, you can now see how crowded the station is.",
              label:"Started to"
            },
            "To say that something **stopped**, use ～なくなる with the ない-form: drop the い of ない and add くなる. [最近]{さいきん}、テレビを見なくなりました (I’ve stopped watching TV recently). [納豆]{なっとう}が[嫌]{きら}いじゃなくなりました (I don’t dislike natto anymore). ～ないようになる also exists, but ～なくなる is the everyday way.",
            {
              table:[
                ["Before", "Now", "Pattern"],
                ["[泳]{およ}げなかった", "[泳]{およ}げる", "[泳]{およ}げるようになった"],
                ["あまり[料理]{りょうり}しなかった", "毎日[料理]{りょうり}する", "毎日[料理]{りょうり}するようになった"],
                ["よくテレビを見た", "テレビを見ない", "テレビを見なくなった"]
              ]
            }
          ]
        },
        {
          h:"Your turn 2",
          body:[
            "Each line tells you what was true before and what is true now. Write one sentence with ～ようになりました or ～なくなりました.",
            {ol:["前は[自転車]{じてんしゃ}に[乗]{の}れなかった。今は[乗]{の}れる。", "前はコーヒーを飲まなかった。今は毎朝飲む。", "前はよくゲームをした。今はしない。", "前は漢字が読めなかった。今は少し読める。"]},
            "The answers are at the start of the next part."
          ]
        },
        {
          h:"Effort or change?",
          body:[
            "**Answers to Your turn 2.** 1 [自転車]{じてんしゃ}に[乗]{の}れるようになりました。 2 毎朝コーヒーを飲むようになりました。 3 ゲームをしなくなりました。 4 漢字が少し読めるようになりました。 For 1 and 4 the potential form goes before ように; for 3 the ない-form becomes なく.",
            {key:"～ようにする: you make an effort (your choice). ～ようになる: a change comes about (a result)."},
            "～ようにする and ～ようになる look alike, but the difference is who is in control. 早く[寝]{ね}るようにしています: I make a point of going to bed early (my effort). 早く[寝]{ね}るようになりました: I’ve started going to bed early (a change, perhaps because of a new job).",
            {tip:"Listen for the last verb: している or します means an effort; なった or なりました means a change. The verb before ように can be exactly the same."}
          ]
        },
        {
          h:"Your turn 3",
          body:[
            "Translate into Japanese. Use polite forms.",
            {
              ol:[
                "I try not to eat sweets. ([甘]{あま}いもの)",
                "I’ve become able to read hiragana.",
                "Please make sure you don’t forget your umbrella. ([傘]{かさ})"
              ]
            },
            "The answers are at the start of the next part."
          ]
        },
        {
          h:"Other ように you will meet",
          body:[
            "**Answers to Your turn 3.** 1 [甘]{あま}いものを食べないようにしています。 2 ひらがなが読めるようになりました。 3 [傘]{かさ}を[忘]{わす}れないようにしてください。 In 2, を is also heard (ひらがなを読める), but が is the textbook choice with potential forms.",
            "Three more uses of ように are worth recognizing now.",
            "**Reported requests and instructions.** ～ように言う, ～ように[頼]{たの}む and ～ように[伝]{つた}える report what someone told or asked someone to do. They are softer than quoting the command itself.",
            {
              ex:"医者にお[酒]{さけ}を飲まないように言われました。\nThe doctor told me not to drink alcohol.\n\n[部長]{ぶちょう}に[資料]{しりょう}を送るように[頼]{たの}まれました。\nMy manager asked me to send the documents.\n\nトビーさんに、[明日]{あした}電話するように[伝]{つた}えてください。\nPlease tell Toby to call tomorrow.",
              label:"Requests"
            }
          ]
        },
        {
          h:"Wishes, and ように meaning “as”",
          body:[
            "**Wishes and prayers.** ～ますように on its own, at the end of a sentence, is a wish: [合格]{ごうかく}しますように (I hope I pass; may I pass). You will see it written on wooden prayer plaques ([絵馬]{えま}) at shrines and on New Year cards.",
            "**“As”.** ように also comes from ようだ (“like”, Unit 7, Lesson 6): 前にも言ったように (as I said before), [次]{つぎ}のように (as follows). Here it means “in the way that”, not “so that”."
          ]
        },
        {
          h:"Common mistakes",
          body:[
            {
              table:[
                ["✗ Mistake", "✓ Correct", "Why"],
                ["およげるになりました", "[泳]{およ}げるようになりました", "A verb needs よう before になる."],
                ["みないようになった", "見なくなった", "～ないようになる exists, but the everyday way to say “stopped doing” is ～なくなる."],
                ["およげるようにしました (meaning “I can swim now”)", "[泳]{およ}げるようになりました", "A new ability is a change: なる, not する."],
                ["あるくようになっています (meaning “I make a point of walking”)", "歩くようにしています", "Your own effort is する: ～ようにしている."]
              ]
            },
            "The mistakes are written in hiragana so that you don’t learn a wrong form with kanji. The full reference is in {{purpose-you-ni-tame-ni}}."
          ]
        },
        {h:"Key words", body:[{terms:["you-ni-suru", "you-ni-naru"]}]}
      ],
      try:[
        {
          id:"e3u9-l6-x14",
          after:2,
          type:"mcq",
          say:"明日は八時までに来るようにしてください。",
          q:"Listen. What is the speaker asking?",
          options:[
            {
              t:"To make sure to come by eight tomorrow",
              ok:true,
              why:"～ようにしてください is a polite “please make sure”: [来]{く}るようにしてください, “make sure you come”, by eight."
            },
            {t:"Not to come before eight tomorrow", why:"There is no negative in the sentence: [来]{く}るように, not [来]{こ}ないように."},
            {t:"To come at eight every day from tomorrow", why:"までに means “by (a deadline)”, and the sentence is about tomorrow only."},
            {t:"Whether the listener can come at eight", why:"This is not a question. ～てください asks the listener to do something."}
          ],
          why:"You heard: [明日]{あした}は[八時]{はちじ}までに[来]{く}るようにしてください。 (Please make sure you come by eight tomorrow.)",
          book:"In the app you hear: 明日は八時までに来るようにしてください。(あしたははちじまでにくるようにしてください。) What is the speaker asking?"
        },
        {
          id:"e3u9-l1-x6",
          after:2,
          type:"order",
          q:"Build the polite instruction “Please make sure you don’t forget your passport” from [忘]{わす}れる. Put the steps in order.",
          items:[
            {t:"Start with the verb: パスポートを[忘]{わす}れる.", why:"First the plain verb and its object."},
            {t:"Make the ない-form: [忘]{わす}れない.", why:"“Don’t forget” needs the negative, and ichidan [忘]{わす}れる drops る and adds ない."},
            {t:"Add ように: [忘]{わす}れないように.", why:"ない-forms take ように, “so that… not”."},
            {t:"Add して: [忘]{わす}れないようにして.", why:"ようにする in the て-form, ready for a request."},
            {t:"Add ください: パスポートを[忘]{わす}れないようにしてください。", why:"Last, ください makes it a polite instruction."}
          ]
        },
        {
          id:"e3u9-l1-x4",
          after:5,
          type:"mcq",
          q:"When Cheska arrived in Japan, she couldn’t read a newspaper. Now, a year later, she can. How does she say this?",
          options:[
            {t:"新聞が読めるようになりました。", ok:true, why:"Potential form + ようになりました describes a change in ability: “I’ve become able to read newspapers.”"},
            {
              t:"新聞が読めるようにしました。",
              why:"～ようにする means making an effort or arranging things so that something is possible. It doesn’t describe a change that came about over a year."
            },
            {t:"新聞が読めるようにしています。", why:"～ようにしている is an effort you keep up: “I make sure I can read newspapers.” Cheska is describing a change."},
            {t:"新聞が読めるになりました。", why:"A verb can’t go straight before になる. It needs よう: 読めるようになりました."}
          ]
        },
        {
          id:"e3u9-l1-x10",
          after:5,
          type:"type",
          hint2:"Start with よう, then the past of なる: よう + に + なりました.",
          q:"Three months ago Rodrigo couldn’t swim. He practiced, and now he can. Type the ending that describes the change: 「三か月[練習]{れんしゅう}して、[泳]{およ}げる（　）。」",
          answer:["ようになりました", "ようになった"],
          wrongs:[
            {v:"ようにしました", why:"～ようにする is a deliberate effort (“I made a point of…”). Being able to swim is a change that came about: ～ようになる."},
            {v:"になりました", why:"A verb needs よう before になる: [泳]{およ}げるようになりました. Plain になる follows nouns and な-adjectives."},
            {v:"ことになりました", why:"～ことになる reports a decision or an arrangement (Lesson 3 of this unit), not a new ability."}
          ],
          why:"Potential form + ようになる describes a new ability: [泳]{およ}げるようになりました, “now I can swim”.",
          book:"Write the ending that describes the change: 三か月練習して、泳（およ）げる（　）。(Three months ago Rodrigo couldn’t swim. He practiced, and now he can.)",
          hint:"Is this an effort he keeps up, or a change that came about?"
        },
        {
          id:"e3u9-l1-x7",
          after:7,
          type:"mcq",
          q:"Rodrigo moved into a shared house with a big kitchen. He didn’t plan it, but now he cooks every day. Which sentence describes this change?",
          options:[
            {t:"毎日料理するようになりました。", ok:true, why:"～ようになる describes a new habit that came about, without stressing a decision or an effort."},
            {t:"毎日料理するようにしました。", why:"～ようにする stresses a deliberate effort: “I made a point of cooking”. Rodrigo didn’t plan it, so ～ようになる fits."},
            {t:"毎日料理するようにしてください。", why:"This is an instruction to someone else: “Please make sure you cook every day.”"},
            {t:"毎日料理しなくなりました。", why:"～なくなる says a habit has stopped. Rodrigo has started cooking, the opposite."}
          ]
        },
        {
          id:"e3u9-l6-x11",
          after:7,
          type:"type",
          hint2:"よう + に + しています: a habit you keep up on purpose.",
          q:"Mariya wants to get better at listening, so she has made it a habit. Type the ending: 「毎日、英語のニュースを聞く（　）。」 (“I make a point of listening to the news in English every day.”)",
          answer:["ようにしています", "ようにしている"],
          hint:"A habit you keep up on purpose: ように + する, in the ～ている form.",
          wrongs:[
            {v:"ようになりました", why:"～ようになる reports a change that came about. Mariya’s habit is her own effort: ～ようにしています."},
            {v:"ようにしてください", why:"～ようにしてください asks someone else to make sure. Mariya is talking about her own habit."},
            {v:"ためにしています", why:"ために needs a second half (the action you take). A habit you keep up is ～ようにしている."}
          ],
          why:"～ようにしている is an effort you keep up: 聞くようにしています, “I make a point of listening”.",
          book:"Write the ending: 毎日、英語のニュースを聞く（　）。(I make a point of listening to the news in English every day.)"
        },
        {
          id:"e3u9-l6-x12",
          after:7,
          type:"type",
          hint2:"Drop the い of しない and add くなりました: しなく + なりました. Type only the part after し.",
          q:"Kaito used to play games every night. Since he started night shifts, he doesn’t anymore. Type the ending: 「[最近]{さいきん}、ゲームをし（　）。」 (“Recently I’ve stopped playing games.”)",
          answer:["なくなりました", "なくなった"],
          hint:"“Stopped” is the ない-form with くなる: しない → しなく + なる.",
          wrongs:[
            {v:"ないようにしています", why:"This is a deliberate effort: “I try not to play”. Kaito didn’t decide it; it just happened."},
            {v:"ないになりました", why:"ない works like an い-adjective: drop い and add くなる: しなくなりました."},
            {v:"なくにしました", why:"Use なる for a change: しなくなりました."}
          ],
          why:"～なくなる is the everyday way to say a habit has stopped: ゲームをしなくなりました.",
          book:"Write the ending: 最近、ゲームをし（　）。(Recently I’ve stopped playing games.)"
        },
        {
          id:"e3u9-l6-x13",
          after:7,
          type:"mcq",
          say:"最近、日本語の新聞が読めるようになりました。",
          q:"Listen. What has changed for the speaker?",
          options:[
            {t:"They can now read Japanese newspapers.", ok:true, why:"読めるようになりました: potential form + ようになる, “I’ve become able to read”."},
            {t:"They have started delivering newspapers.", why:"読める is “can read”, not “deliver”."},
            {t:"They make a point of reading the paper.", why:"An effort would be 読むようにしています. You heard ようになりました: a change."},
            {t:"They have stopped reading newspapers.", why:"Stopping would be 読まなくなりました. You heard 読めるようになりました."}
          ],
          why:"You heard: [最近]{さいきん}、[日本語]{にほんご}の[新聞]{しんぶん}が[読]{よ}めるようになりました。 (Recently I’ve become able to read Japanese newspapers.)",
          book:"In the app you hear: 最近、日本語の新聞が読めるようになりました。(さいきん、にほんごのしんぶんがよめるようになりました。) What has changed for the speaker?"
        },
        {
          id:"e3u9-l1-x3",
          after:10,
          type:"match",
          q:"Match each sentence with its meaning.",
          pairs:[
            ["[野菜]{やさい}を食べるようにしています。", "I make a point of eating vegetables.", "～ようにしている: an effort you keep up."],
            ["[野菜]{やさい}が食べられるようになりました。", "I’ve become able to eat vegetables.", "Potential + ようになる: “become able to”."],
            ["[野菜]{やさい}を食べるようになりました。", "I’ve started eating vegetables.", "Ordinary verb + ようになる: a new habit."],
            ["[野菜]{やさい}を食べるように言われました。", "I was told to eat vegetables.", "～ように言う reports an instruction; here in the passive, “I was told”."],
            ["[野菜]{やさい}を食べなくなりました。", "I’ve stopped eating vegetables.", "～なくなる: a habit has stopped."]
          ]
        },
        {
          id:"e3u9-l1-x5",
          after:11,
          type:"spot",
          q:"Rodrigo wrote about his running. Tap each mistake with ために, ように, ようにする or ようになる.",
          ask:"is wrong",
          parts:[
            "去年から、[健康]{けんこう}の",
            {t:"ように", flag:true, why:"After a noun + の, “for” is のために: [健康]{けんこう}のために. Noun + のように means “like”."},
            "、毎朝走る",
            {t:"ようにしています", flag:false, why:"Fine: ～ようにしている describes a habit he keeps up on purpose."},
            "。[最初]{さいしょ}は五分しか走れませんでしたが、今は三十分走れる",
            {t:"ようになりました", flag:false, why:"Fine: potential + ようになりました, a change in ability."},
            "。来年はマラソンに出る",
            {t:"ために", flag:false, why:"Fine: entering a marathon is a goal he acts on, and he is the subject of both halves."},
            "、[週末]{しゅうまつ}も[練習]{れんしゅう}しています。夜は車からよく見える",
            {t:"ために", flag:true, why:"見える (be visible) is not an action he does; drivers see him if his clothes are bright. Use ように: よく見えるように."},
            "、明るい色の服を着ています。"
          ]
        }
      ],
      apply:{
        intro:"Keep these notes for yourself. Then-and-now sentences are a good way to see how far you have come.",
        tasks:[
          {
            t:"Then and now",
            how:[
              "Think of how your life has changed in the last few years. Write four sentences with ～ようになりました: two with potential forms (things you can do now) and two with ordinary verbs (new habits).",
              "Write one sentence with ～なくなりました about something you have stopped doing.",
              "Then write three habits you keep up with ～ようにしています, including one with ～ないようにしています.",
              "Model: ひらがなが読めるようになりました。毎朝[散歩]{さんぽ}するようになりました。[夜]{よる}、テレビを見なくなりました。[寝]{ね}る前にコーヒーを飲まないようにしています。",
              "Check yours. A new ability uses the potential form + ようになる, and a habit that stopped uses ～なくなる. Your own effort uses ～ようにしている. The verb before ように is in the dictionary form or the ない-form."
            ],
            write:"前は…。今は…ようになりました。"
          },
          {
            t:"Find ように in the wild",
            how:[
              "Look at Japanese notices: a station or library website, a product manual, or the rules page of a gym or store.",
              "Copy two examples of ～ようにしてください or ～ないようにしてください and translate them.",
              "Model: [貴重品]{きちょうひん}は[置]{お}いていかないようにしてください。 = Please make sure you don’t leave valuables behind.",
              "Check yours. Is it ～ように (do it) or ～ないように (don’t do it)? Who should make the effort?"
            ],
            write:"〜ようにしてください = Please make sure…"
          }
        ],
        proof:"Four “then and now” sentences, one stopped habit, three habits you keep up, and two translated instructions from real notices."
      }
    },
    {
      id:"e3u9-l2",
      title:"Decisions and rules: ～ことにする and ～ことになる",
      minutes:55,
      read:[
        {book:"taekim", where:"“Using する and なる with the に particle”, section “Using 「なる」 and 「する」 with verbs” (～ことにする, ～ことになる)"},
        {
          book:"irodori",
          where:"Pre-Intermediate, Lessons 1 “What is futsal again?” (V-ることになった) and 12 “I need an ambulance.” (V-ることにする)",
          note:"Each pattern in an everyday situation, with audio."
        }
      ],
      hook:{
        q:"A colleague tells you: 「来月から[大阪]{おおさか}の[支社]{ししゃ}で[働]{はたら}くことになりました。」 (I’m going to be working at the Osaka branch from next month.) Who most likely made this decision?",
        options:["She did, entirely on her own", "Most likely her company", "You, the person she is talking to", "Nobody yet: it is only an idea"],
        answer:1,
        reveal:"**Most likely her company.** ～ことになりました means “it has been decided that…” or “it has turned out that…”: the decision is presented as coming from outside the speaker, here probably her employer. If she had decided by herself, the usual choice would be ～ことにしました, “I decided to…”. People do sometimes use ～ことになりました for their own decisions, to announce them modestly. This lesson shows when, and adds two forms for rules that hold over time: ～ことにしている and ～ことになっている."
      },
      goals:[
        "Say what you decided with ～ことにする, and what was decided for you with ～ことになる",
        "Use ～ことになりました for modest announcements of your own news",
        "Describe personal rules with ～ことにしている and official rules or arrangements with ～ことになっている"
      ],
      learn:[
        {
          h:"Who decided?",
          body:[
            {
              lead:"English “decide” and “it was decided” are easy to tell apart. Japanese does the same job with two tiny verbs after こと: する (do, make) and なる (become)."
            },
            "You met the pair する and なる in Lesson 2: ～ようにする (you steer) and ～ようになる (it changed). こと works the same way. こと turns a verb into “the matter of doing it”, and then:",
            {
              table:[
                ["Pattern", "Literal idea", "Meaning"],
                ["～ことにする", "make it the matter of doing", "I (we) decide to"],
                ["～ことになる", "it becomes the matter of doing", "it is decided; it turns out that"],
                ["noun + にする", "make it X", "choose X, go with X"]
              ]
            },
            "You know the last row from ordering: コーヒーにします (I’ll have coffee), それにしよう (let’s go with that), Unit 6, Lesson 3, on the volitional form (Codex: {{volitional-form}}). ～ことにする makes a whole action the choice.",
            "Both patterns take the dictionary form or the ない-form before こと: 行くことにした, 行かないことにした."
          ]
        },
        {
          h:"～ことにする: I decided",
          body:[
            "[[koto-ni-suru|～ことにする]] reports a decision by the speaker (or by “we”, a group the speaker belongs to). The past ～ことにしました is the most common form: “I decided to”, “I’ve decided to”.",
            {
              ex:"来年、大学院に[進]{すす}むことにしました。\nI’ve decided to go on to graduate school next year.\n\n[今日]{きょう}は早く[寝]{ね}ることにします。\nI think I’ll go to bed early today. (deciding now)\n\nもうお[酒]{さけ}は飲まないことにしました。\nI’ve decided not to drink alcohol anymore.",
              label:"ことにする"
            },
            "The non-past ～ことにします often means you are deciding right now, as you speak: [今日]{きょう}は早く[寝]{ね}ることにします sounds like “Right, I’ll go to bed early today.”",
            "Compare this with つもり ([[tsumori]], Unit 6, Lesson 4). つもりです describes an intention you hold; ～ことにしました reports the moment a choice was made. They often appear together: 日本で[働]{はたら}くことにしました。来年から仕事を[探]{さが}すつもりです (I’ve decided to work in Japan. I intend to start looking for a job next year)."
          ]
        },
        {
          h:"Your turn 1",
          body:[
            "Write each decision with ～ことにしました, or with ～ことにします if you are deciding right now.",
            {
              ol:[
                "You’ve made up your mind: 毎朝走る.",
                "You’ve made up your mind: もうお[菓子]{かし}は食べない.",
                "You’ve made up your mind: 来年、日本に[留学]{りゅうがく}する.",
                "Deciding as you speak: [今日]{きょう}は家で勉強する."
              ]
            },
            "The answers are at the start of the next part."
          ]
        },
        {
          h:"～ことになる: it was decided, it turned out",
          body:[
            "**Answers to Your turn 1.** 1 毎朝走ることにしました。 2 もうお[菓子]{かし}は食べないことにしました。 3 来年、日本に[留学]{りゅうがく}することにしました。 4 [今日]{きょう}は家で勉強することにします。 The verb before こと stays in the dictionary form or the ない-form; only する changes.",
            "[[koto-ni-naru|～ことになる]] presents a decision or arrangement as something that came about. It was decided by other people (a company, a school, a group) or by circumstances.",
            {
              ex:"来月から[大阪]{おおさか}の[支社]{ししゃ}で[働]{はたら}くことになりました。\nI’m going to be working at the Osaka branch from next month. (the company decided)\n\n[次]{つぎ}の[会議]{かいぎ}は木曜日にすることになりました。\nIt’s been decided that the next meeting will be on Thursday.\n\n雨のため、運動会は来週に[延期]{えんき}することになりました。\nBecause of the rain, it’s been decided to postpone the sports day until next week.",
              label:"ことになる"
            }
          ]
        },
        {
          h:"Modest announcements",
          body:[
            "There is one important extra use. People often announce their **own** decisions with ～ことになりました, especially big personal news. This sounds modest. The news is presented as the way things worked out, not as “I, I, I”.",
            {
              ex:"[実]{じつ}は、[結婚]{けっこん}することになりました。\nActually, we’re getting married.\n\nこのたび、国へ帰ることになりました。\nI’m going back to my home country.",
              label:"Modest announcements"
            },
            "So ～ことになりました doesn’t prove that someone else decided. But for a personal resolution, such as starting to run or giving up sweets, ～ことにしました is the natural choice, and it is what textbooks recommend for “I decided”."
          ]
        },
        {
          h:"Your turn 2",
          body:[
            "ことにした or ことになった? Write the ending that fits the context in parentheses.",
            {
              ol:[
                "来月から[夜勤]{やきん}をする（　）。 (The manager told me.)",
                "[今年]{ことし}はマラソンに出る（　）。 (I made up my mind after the New Year.)",
                "雨なので、[花火大会]{はなびたいかい}は中止する（　）。 (The organizers announced it.)",
                "[週末]{しゅうまつ}は[友達]{ともだち}と[映画]{えいが}を見に行く（　）。 (We talked and chose this together.)"
              ]
            },
            "The answers are at the start of the next part."
          ]
        },
        {
          h:"Rules and routines: ～ことにしている, ～ことになっている",
          body:[
            "**Answers to Your turn 2.** 1 ことになった (the manager decided). 2 ことにした (your own decision). 3 ことになった (decided by the organizers, because of the rain). 4 ことにした (“we” decided: a group you belong to counts as the speaker).",
            "Add ～ている and both patterns describe something that holds over time.",
            {
              table:[
                ["Pattern", "Meaning", "Example"],
                ["～ことにしている", "a personal rule: I make it a rule to", "毎朝三十分歩くことにしています。\nI make it a rule to walk for thirty minutes every morning."],
                [
                  "～ことになっている",
                  "an official rule, custom or arrangement: is supposed to",
                  "この[寮]{りょう}では、夜十時からは[静]{しず}かにすることになっています。\nIn this dormitory, you’re supposed to be quiet from ten at night."
                ]
              ]
            }
          ]
        },
        {
          h:"Rules in everyday sentences",
          body:[
            {
              ex:"[寝]{ね}る前は、スマホを見ないことにしています。\nI make it a rule not to look at my phone before bed.\n\n[会議]{かいぎ}は三時に始まることになっています。\nThe meeting is scheduled to start at three.\n\nこの[事務所]{じむしょ}では、入る前に[靴]{くつ}を[脱]{ぬ}ぐことになっています。\nIn this office, you’re supposed to take your shoes off before you go in.",
              label:"Rules and arrangements"
            }
          ]
        },
        {
          h:"Four patterns in one picture",
          body:[
            {
              fig:"<svg viewBox=\"0 0 340 282\"><text x=\"170\" y=\"22\" text-anchor=\"middle\">こと + する / なる</text><text class=\"s\" x=\"118\" y=\"48\" text-anchor=\"middle\">one decision</text><text class=\"s\" x=\"252\" y=\"48\" text-anchor=\"middle\">a rule that holds</text><text class=\"s\" x=\"10\" y=\"104\">I decide</text><text class=\"s\" x=\"10\" y=\"120\">(する)</text><text class=\"s\" x=\"10\" y=\"208\">it is decided</text><text class=\"s\" x=\"10\" y=\"224\">(なる)</text><rect class=\"d-lup\" x=\"74\" y=\"60\" width=\"122\" height=\"96\" rx=\"8\" stroke-width=\"2\"/><text x=\"135\" y=\"98\" text-anchor=\"middle\">ことにした</text><text class=\"s\" x=\"135\" y=\"122\" text-anchor=\"middle\">I decided to</text><rect class=\"d-lup\" x=\"206\" y=\"60\" width=\"126\" height=\"96\" rx=\"8\" stroke-width=\"2\"/><text x=\"269\" y=\"98\" text-anchor=\"middle\">ことにしている</text><text class=\"s\" x=\"269\" y=\"122\" text-anchor=\"middle\">my own rule</text><rect class=\"d-sage\" x=\"74\" y=\"166\" width=\"122\" height=\"96\" rx=\"8\" stroke-width=\"2\"/><text x=\"135\" y=\"204\" text-anchor=\"middle\">ことになった</text><text class=\"s\" x=\"135\" y=\"228\" text-anchor=\"middle\">it was decided</text><rect class=\"d-sage\" x=\"206\" y=\"166\" width=\"126\" height=\"96\" rx=\"8\" stroke-width=\"2\"/><text x=\"269\" y=\"204\" text-anchor=\"middle\">ことになっている</text><text class=\"s\" x=\"269\" y=\"228\" text-anchor=\"middle\">the rule, the plan</text></svg>",
              alt:"A two-by-two grid. Rows: I decide (する) and it is decided (なる). Columns: one decision and a rule that holds. ことにした: I decided to. ことにしている: my own rule. ことになった: it was decided. ことになっている: the rule, the plan.",
              cap:"Two choices make four patterns: who decides (する or なる), and whether it is one decision (～た) or a rule that holds (～ている)."
            },
            "～ことになっている is how Japanese explains rules politely without naming who made them: the rule simply exists. You will see it on websites, in school and workplace rules, and when someone explains a schedule."
          ]
        },
        {
          h:"Your turn 3",
          body:[
            "Write three sentences: two of your own rules with ～ことにしています, and one rule at a place you know (home, work, school, a gym) with ～ことになっています.",
            "A model answer is at the start of the next part."
          ]
        },
        {
          h:"Checking your rules",
          body:[
            "**A model answer for Your turn 3.** [寝]{ね}る前は、コーヒーを飲まないことにしています。[週末]{しゅうまつ}は、[必]{かなら}ず[両親]{りょうしん}に電話することにしています。うちのアパートでは、ごみは月曜日と木曜日に出すことになっています。",
            "Check yours. Your own rule uses ～ことにしている, and a rule made by others uses ～ことになっている. The verb before こと is in the dictionary form or the ない-form. A place takes では (うちのアパートでは).",
            "One more relative to know: with a **noun**, there is no こと. Just put に before する or なる: コーヒーにします (I’ll have coffee), [会議]{かいぎ}は[来週]{らいしゅう}になりました (The meeting has been moved to next week)."
          ]
        },
        {
          h:"Common mistakes",
          body:[
            {
              table:[
                ["✗ Mistake", "✓ Correct", "Why"],
                ["いくことをしました", "行くことにしました", "The pattern is ことにする, with に."],
                [
                  "いったことにしました (meaning “decided to go”)",
                  "行くことにしました",
                  "For “decided to go”, use the dictionary form. (～たことにする exists, but it means “pretend that”: 行ったことにする, treat it as if I went.)"
                ],
                ["まいあさはしることにしました (about your long-standing habit)", "毎朝走ることにしています", "A rule you keep up uses ～ている: ことにしている."],
                ["ここではくつをぬぐことにしています (explaining the office rule)", "ここでは[靴]{くつ}を[脱]{ぬ}ぐことになっています", "A rule made by others is ことになっている."]
              ]
            },
            "The mistakes are written in hiragana so that you don’t learn a wrong form with kanji. The full comparison is in {{koto-ni-suru-naru}}."
          ]
        },
        {h:"Key words", body:[{terms:["koto-ni-suru", "koto-ni-naru", "tsumori"]}]}
      ],
      try:[
        {
          id:"e3u9-l2-x1",
          after:1,
          type:"mcq",
          q:"Aoi has made up her own mind to start running every morning. She tells a friend about her new resolution: 「[明日]{あした}から毎朝走る（　）。」",
          options:[
            {t:"ことにしました", ok:true, why:"～ことにしました reports a decision Aoi made herself."},
            {
              t:"ことになりました",
              why:"～ことになりました presents the decision as coming from outside (a coach, a doctor, circumstances). For a personal resolution, use ～ことにしました."
            },
            {t:"ようになりました", why:"～ようになりました reports a change that came about. Aoi is announcing a decision she has just made."},
            {t:"ようにしています", why:"～ようにしています is an effort she already keeps up. She is starting tomorrow, so this is a new decision: ことにしました."}
          ]
        },
        {
          id:"e3u9-l2-x9",
          after:4,
          type:"type",
          hint2:"Kaito chose this himself, so the verb is する, in the past: こと + に + しました.",
          q:"Kaito has made up his own mind: no more energy drinks on night shifts. He tells his friends: 「もうエナジードリンクは飲まない（　）。」 Type the ending.",
          answer:["ことにした", "ことにしました"],
          wrongs:[
            {v:"ことになった", why:"～ことになる presents a decision as made by others or by circumstances. Kaito decided this himself: ～ことにした."},
            {v:"ことになりました", why:"～ことになりました presents a decision as made for Kaito, by others or by circumstances. Kaito made up his own mind, so ～ことにしました. (People do use ことになりました for their own news to sound modest, but not for a personal choice like this one.)"},
            {v:"ことをした", why:"The pattern is ことにする, with に."},
            {v:"ことをしました", why:"The pattern is ことにする, with に: ことにしました."}
          ],
          why:"～ことにした reports a decision the speaker made. With the ない-form before こと, it is a decision not to do something: “I’ve decided not to drink them anymore.”",
          book:"Write the ending: もうエナジードリンクは飲まない（　）。(Kaito has made up his own mind: no more energy drinks on night shifts.)",
          hint:"Who made the decision?"
        },
        {
          id:"e3u9-l2-x8",
          after:4,
          type:"type",
          hint2:"The talk was arranged for Toby, so the verb is なる, in the past: こと + に + なりました.",
          q:"Toby’s professor has arranged for him to give a talk at a conference in Tokyo. Toby didn’t ask for it. Type the ending: 「来月、東京の[学会]{がっかい}で[発表]{はっぴょう}する（　）。」",
          answer:["ことになりました", "ことになった"],
          wrongs:[
            {v:"ことにしました", why:"～ことにする means Toby decided it himself. The talk was arranged for him, so ～ことになりました."},
            {v:"ようになりました", why:"～ようになる describes a change in ability or habit (Lesson 2), not an arrangement."}
          ],
          why:"～ことになる presents a decision as something that came about, here arranged by Toby’s professor. It also sounds modest, as if he isn’t boasting.",
          hint:"Who arranged the talk: Toby, or someone else?",
          book:"Write the ending: 来月、東京の学会（がっかい）で発表（はっぴょう）する（　）。(Toby’s professor has arranged for him to give a talk at a conference in Tokyo.)"
        },
        {
          id:"e3u9-l2-x11",
          after:4,
          type:"mcq",
          say:"雨なので、試合は来週にすることになりました。",
          q:"Listen. Who most likely decided to move the match?",
          options:[
            {
              t:"The organizers, because of the rain",
              ok:true,
              why:"～ことになりました presents the decision as coming from outside: here the organizers, because of the rain."
            },
            {t:"The speaker, on their own", why:"The speaker’s own choice would usually be ～ことにしました. You heard ことになりました."},
            {t:"Nobody: the match will go ahead today", why:"The match is moving to next week (来週にする)."},
            {t:"The listener", why:"Nothing suggests the listener decided. ～ことになりました reports an outside decision."}
          ],
          why:"You heard: [雨]{あめ}なので、[試合]{しあい}は[来週]{らいしゅう}にすることになりました。 (Because of the rain, it’s been decided to move the match to next week.)",
          book:"In the app you hear: 雨なので、試合は来週にすることになりました。(あめなので、しあいはらいしゅうにすることになりました。) Who most likely decided to move the match?"
        },
        {
          id:"e3u9-l2-x2",
          after:8,
          type:"sort",
          q:"Sort by the ending that fits. Who decided, and is it one decision or a rule that holds?",
          buckets:["～ことにした", "～ことになった", "～ことにしている", "～ことになっている"],
          items:[
            {t:"もうお[菓子]{かし}は食べない（　）。 (my own choice)", b:0, why:"One decision by the speaker: ことにした."},
            {t:"来年、[留学]{りゅうがく}する（　）。 (I chose it)", b:0, why:"The speaker decided: ことにした."},
            {t:"[大阪]{おおさか}に[転勤]{てんきん}する（　）。 (my company decided)", b:1, why:"Decided by the company: ことになった."},
            {t:"[試合]{しあい}は中止する（　）。 (the organizers decided)", b:1, why:"Decided by other people because of circumstances: ことになった."},
            {t:"夜はメールを見ない（　）。 (my own rule)", b:2, why:"A personal rule that holds over time: ことにしている."},
            {t:"ここでは[靴]{くつ}を[脱]{ぬ}ぐ（　）。 (the office rule)", b:3, why:"An official rule: ことになっている."}
          ]
        },
        {
          id:"e3u9-l2-x13",
          after:8,
          type:"type",
          hint2:"こと + に + なっています: a rule that others made and that still holds.",
          q:"A dorm manager explains the rules to a new student. Type the ending: 「この[寮]{りょう}では、ごみは月曜日に出す（　）。」 (“In this dorm, garbage is supposed to go out on Mondays.”)",
          answer:["ことになっています", "ことになっている"],
          hint:"A rule made by others, which holds over time: なる + ている.",
          wrongs:[
            {v:"ことにしています", why:"～ことにしている is your own personal rule. A dorm rule made by others is ～ことになっている."},
            {v:"ことになりました", why:"～ことになりました reports one decision that was just made. A rule that holds is ～ことになっています."},
            {v:"ようになっています", why:"～ようになっている describes how something works or a change that came about. A rule is ～ことになっている."}
          ],
          why:"～ことになっている explains a rule or arrangement without naming who made it: ごみは月曜日に出すことになっています.",
          book:"Write the ending: この寮（りょう）では、ごみは月曜日に出す（　）。(In this dorm, garbage is supposed to go out on Mondays.)"
        },
        {
          id:"e3u9-l2-x12",
          after:10,
          type:"mcq",
          say:"寝る前は、スマホを見ないことにしています。",
          q:"Listen. What is the speaker telling you about?",
          options:[
            {t:"A rule they set for themselves", ok:true, why:"～ことにしています is a personal rule: “I make it a rule not to look at my phone before bed.”"},
            {t:"A rule their family made", why:"A rule made by others would be ～ことになっています. You heard ことにしています."},
            {t:"Something they decided just now", why:"A decision made now would be ～ことにします. ～ことにしている is a rule that holds."},
            {t:"A habit they have stopped", why:"Stopping would be 見なくなりました. Here the speaker keeps a rule not to look."}
          ],
          why:"You heard: [寝]{ね}る[前]{まえ}は、スマホを[見]{み}ないことにしています。 (I make it a rule not to look at my phone before bed.)",
          book:"In the app you hear: 寝る前は、スマホを見ないことにしています。(ねるまえは、スマホをみないことにしています。) What is the speaker telling you about?"
        }
      ],
      apply:{
        intro:"These patterns are everywhere in real conversation and in messages. Keep your notes for yourself.",
        tasks:[
          {
            t:"A decisions diary",
            how:[
              "Write three things you decided recently, big or small, with ～ことにしました.",
              "Write one thing that was decided for you (by work, school, family or the weather) with ～ことになりました.",
              "Add one sentence with つもり about how you will carry out one of your decisions.",
              "Model: [今年]{ことし}は毎日日本語を勉強することにしました。来月から[夜]{よる}も[働]{はたら}くことになりました。[朝]{あさ}、三十分勉強するつもりです。",
              "Check yours. Your own decision uses ことにした, and an outside decision uses ことになった. The verb before こと is in the dictionary form or the ない-form. つもり follows the dictionary form too."
            ],
            write:"～ことにしました… ～ことになりました… ～つもりです…"
          },
          {
            t:"Your rules and theirs",
            how:[
              "Write two more personal rules with ～ことにしています.",
              "Write two rules or arrangements at your home, workplace, school or a place you know, with ～ことになっています.",
              "Check yours. Each sentence shows by its ending whose rule it is. A place takes では."
            ],
            write:"～ことにしています… ～では～ことになっています…"
          }
        ],
        proof:"Four or five decision sentences, one つもり sentence, and four sentences about rules."
      }
    },
    {
      id:"e3u9-l7",
      title:"About to, in the middle, just did: ～ところ and ～たばかり",
      minutes:55,
      read:[
        {
          book:"taekim",
          where:"“Special Expressions with Generic Nouns”, section “Using 「ところ」 as an abstract place”",
          note:"ところ for a point in time: 行くところ (about to go), 終わったところ (just finished)."
        },
        {book:"taekim", where:"Special Expressions, “Time-specific actions”, section “Expressing what just happened with 「～ばかり」”"},
        {
          book:"irodori",
          where:"Pre-Intermediate, Lesson 16 “I was able to take lots of good photos.” (V-たところだ); Elementary 2, Lesson 1 “I just came to Japan last week.” (V-たばかりです)",
          note:"Each pattern in an everyday situation, with audio."
        }
      ],
      hook:{
        q:"A friend calls Toby to ask where he is. He says: 「今、ちょうど駅に着いたところ。」 Where is he in his journey?",
        options:[
          "He has just this moment arrived at the station",
          "He is about to arrive at the station",
          "He is on the train",
          "He arrived at the station hours ago"
        ],
        answer:0,
        reveal:"**He has just this moment arrived.** ところ means “place”, but after a verb it marks a point in time. The verb form before it picks the point: 着いたところ (た-form) is the moment just after arriving. 着くところ would be “just about to arrive”, and [乗]{の}っているところ “in the middle of riding”. This lesson teaches all three, plus “almost” and ～たばかり, which also means “just did” but works differently."
      },
      goals:[
        "Describe the moment of an action with ～るところ, ～ているところ and ～たところ",
        "Say “almost happened” with ～るところだった",
        "Use ～たばかり for something that happened only a short time ago, and tell it from ～たところ",
        "Tell ～たばかり (just did) from ～てばかりいる (does nothing but)"
      ],
      learn:[
        {
          h:"～ところ: the exact moment",
          body:[
            "[所]{ところ} means “place”. In grammar it is usually written in kana, ところ, and it can mark a **point in time**: where you are in an action. The verb form before it says which point.",
            {
              table:[
                ["Form", "Point in time", "Example"],
                ["dictionary form + ところ", "just about to", "これから出かけるところです。\nI’m just about to go out."],
                ["～ている + ところ", "right in the middle of", "今、[晩]{ばん}ご飯を作っているところです。\nI’m making dinner right now."],
                ["～た + ところ", "have just done", "ちょうど今、駅に着いたところです。\nI’ve just this moment arrived at the station."]
              ]
            },
            {
              fig:"<svg viewBox=\"0 0 340 232\"><defs><marker id=\"e3u9a3\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path class=\"d-inkf\" d=\"M0 0L10 5L0 10z\"/></marker></defs><text x=\"170\" y=\"22\" text-anchor=\"middle\">One action, three moments: たべる</text><path class=\"d-ink\" d=\"M14 112H326\" stroke-width=\"2\" marker-end=\"url(#e3u9a3)\"/><text class=\"s\" x=\"320\" y=\"132\" text-anchor=\"end\">time</text><rect class=\"d-gold\" x=\"118\" y=\"96\" width=\"104\" height=\"32\" rx=\"6\" stroke-width=\"2\"/><text class=\"s\" x=\"170\" y=\"117\" text-anchor=\"middle\">eating</text><path class=\"d-ink\" d=\"M108 88V108\" stroke-width=\"2\" marker-end=\"url(#e3u9a3)\"/><text x=\"108\" y=\"56\" text-anchor=\"middle\">たべる</text><text x=\"108\" y=\"74\" text-anchor=\"middle\">ところ</text><path class=\"d-ink\" d=\"M170 88V94\" stroke-width=\"2\"/><text x=\"170\" y=\"56\" text-anchor=\"middle\">たべている</text><text x=\"170\" y=\"74\" text-anchor=\"middle\">ところ</text><path class=\"d-ink\" d=\"M232 88V108\" stroke-width=\"2\" marker-end=\"url(#e3u9a3)\"/><text x=\"244\" y=\"56\" text-anchor=\"middle\">たべた</text><text x=\"244\" y=\"74\" text-anchor=\"middle\">ところ</text><text class=\"s\" x=\"108\" y=\"160\" text-anchor=\"middle\">about to</text><text class=\"s\" x=\"170\" y=\"178\" text-anchor=\"middle\">in the middle</text><text class=\"s\" x=\"244\" y=\"160\" text-anchor=\"middle\">just finished</text><text class=\"s\" x=\"170\" y=\"214\" text-anchor=\"middle\">いま, ちょうど and これから often come with ところ</text></svg>",
              alt:"A timeline with a box labeled eating. An arrow before the box: たべるところ, about to. An arrow at the middle of the box: たべているところ, in the middle. An arrow just after the box: たべたところ, just finished. A note: いま, ちょうど and これから often come with ところ.",
              cap:"The verb form before ところ moves the moment: before the action (dictionary form), during it (～ている) or just after it (～た)."
            }
          ]
        },
        {
          h:"On the phone: ところ and time words",
          body:[
            "～ところ is often an answer to “what are you doing?” or “can you talk?”, so it comes with time words: 今 (now), ちょうど (just, exactly), これから (from now). It ends in です or だ: [寝]{ね}るところです, [寝]{ね}ているところだ, [寝]{ね}たところです.",
            {
              ex:"A：もしもし、今、[大丈夫]{だいじょうぶ}？\nB：ごめん、今、電車を[降]{お}りるところなの。あとで電話するね。\nA: Hello, is now OK?\nB: Sorry, I’m just about to get off the train. I’ll call you later.",
              label:"On the phone"
            }
          ]
        },
        {
          h:"Your turn 1",
          body:[
            "It’s seven in the evening, and a friend calls to ask what you are doing. Answer with ところです.",
            {
              ol:[
                "You are just about to eat dinner. ([晩]{ばん}ご飯を食べる)",
                "You are in the middle of taking a bath. (お[風呂]{ふろ}に入っている)",
                "You have just this moment gotten home. (家に帰った)",
                "You are just about to go to bed. ([寝]{ね}る)"
              ]
            },
            "The answers are at the start of the next part."
          ]
        },
        {
          h:"～ところだった: it almost happened",
          body:[
            "**Answers to Your turn 1.** 1 （今から）[晩]{ばん}ご飯を食べるところです。 2 （今）お[風呂]{ふろ}に入っているところです。 3 （ちょうど今）家に帰ったところです。 4 （これから）[寝]{ね}るところです。 The time words in parentheses are natural but optional.",
            "The dictionary form + ところだった (polite ところでした) means something **almost** happened, but didn’t. It often comes with もう少しで (a little more and…) or あぶなく (nearly).",
            {
              ex:"もう少しで電車に[乗]{の}り[遅]{おく}れるところでした。\nI very nearly missed the train.\n\nあぶなく大事なメールを[消]{け}すところだった。\nI nearly deleted an important email.",
              label:"ところだった"
            },
            "Be careful with the tense here. The verb before ところ stays in the dictionary form; only だった shows the past. [乗]{の}り[遅]{おく}れたところでした would mean “I had just missed it”: it really happened."
          ]
        },
        {
          h:"Your turn 2",
          body:[
            "Write each near miss with ～ところでした.",
            {
              ol:[
                "もう少しで / [財布]{さいふ}を[落]{お}とす (drop my wallet)",
                "あぶなく / [階段]{かいだん}で[転]{ころ}ぶ (fall on the stairs)",
                "もう少しで / [約束]{やくそく}を[忘]{わす}れる (forget a promise)"
              ]
            },
            "The answers are at the start of the next part."
          ]
        },
        {
          h:"～たばかり: only just (it feels)",
          body:[
            "**Answers to Your turn 2.** 1 もう少しで[財布]{さいふ}を[落]{お}とすところでした。 2 あぶなく[階段]{かいだん}で[転]{ころ}ぶところでした。 3 もう少しで[約束]{やくそく}を[忘]{わす}れるところでした。 The verb stays in the dictionary form; only でした shows the past.",
            "[[bakari|～たばかり]] follows the た-form, like ～たところ, and also means “just did”. The difference is in **how** recent it is. ～たところ points at the moment straight after an action: seconds or minutes. ～たばかり says that, **to the speaker**, only a short time has passed. That can be minutes, but it can also be weeks or months.",
            {
              ex:"先月買ったばかりのスマホが[壊]{こわ}れました。\nMy phone, which I only bought last month, broke.\n\n日本に[来]{き}たばかりなので、まだ[友達]{ともだち}がいません。\nI’ve only just come to Japan, so I don’t have any friends yet.\n\nさっき食べたばかりなのに、もうお[腹]{なか}がすきました。\nI only just ate, but I’m already hungry.",
              label:"たばかり"
            }
          ]
        },
        {
          h:"たところ or たばかり?",
          body:[
            "Notice what ばかり can do that ところ can’t. It works like a noun: before another noun with の (買ったばかりのスマホ), and with なので, なのに and だから to explain or complain.",
            {
              table:[
                ["", "～たところ", "～たばかり"],
                ["How long ago?", "right this moment", "a short time, as the speaker feels it"],
                ["With 先月, 先週…", "✗", "✓ 先週[引]{ひ}っ[越]{こ}してきたばかりです"],
                ["Before a noun", "✗", "✓ [焼]{や}いたばかりのパン"],
                ["Right now", "✓ 今、着いたところです", "✓ 今、着いたばかりです"]
              ]
            },
            "The last row is a real overlap. For something that has just this moment happened, both are natural. ところ focuses on the timing (“I’m at the point just after arriving”). ばかり focuses on how fresh it is."
          ]
        },
        {
          h:"Your turn 3",
          body:[
            "ところ or ばかり? Write the word that fits. If both are natural, say so.",
            {ol:["先週、日本に[来]{き}た（　）です。", "ちょうど今、駅に着いた（　）です。", "これは[昨日]{きのう}買った（　）の[靴]{くつ}です。", "[入社]{にゅうしゃ}した（　）なので、まだ仕事がよく分かりません。"]},
            "The answers are at the start of the next part."
          ]
        },
        {
          h:"Don’t mix up ～たばかり and ～てばかり",
          body:[
            "**Answers to Your turn 3.** 1 ばかり (last week is too long ago for ところ). 2 Both: ところ points at the moment, ばかり at how fresh it feels. 3 ばかり (only ばかり goes before a noun with の). 4 ばかり (ばかりなので gives a reason).",
            "ばかり has another meaning: “nothing but”, “only”. After a noun, or after a て-form with いる, it describes too much of one thing. 弟はゲームばかりしています (My brother does nothing but play games), 兄は[遊]{あそ}んでばかりいます (My brother does nothing but have fun). The form tells you which: た + ばかり is “just did”; て + ばかりいる is “does nothing but”.",
            {
              ex:"弟はゲームばかりしています。\nMy younger brother does nothing but play games.\n\n雨の日は家で[寝]{ね}てばかりいます。\nOn rainy days I just lie around at home.\n\nさっき食べたばかりです。\nI only just ate.",
              label:"Nothing but, or only just?"
            },
            "In casual speech, ばかり often becomes ばっかり or ばっか: ゲームばっかり, 食べたばっか."
          ]
        },
        {
          h:"Common mistakes",
          body:[
            {
              table:[
                ["✗ Mistake", "✓ Correct", "Why"],
                ["せんげつきたところです", "先月[来]{き}たばかりです", "たところ is only for “this very moment”."],
                ["かったところのかばん", "買ったばかりのかばん", "ばかり, not ところ, can modify a noun this way."],
                ["のりおくれたところでした (meaning “almost missed”)", "[乗]{の}り[遅]{おく}れるところでした", "“Almost” uses the dictionary form + ところだった."],
                ["たべてばかりです (meaning “just ate”)", "食べたばかりです", "て + ばかり means “nothing but”."]
              ]
            },
            "The mistakes are written in hiragana so that you don’t learn a wrong form with kanji. The full comparison is in {{tokoro-and-bakari}}."
          ]
        },
        {h:"Key words", body:[{terms:["ru-tokoro", "te-iru-tokoro", "ta-tokoro", "bakari"]}]}
      ],
      try:[
        {
          id:"e3u9-l2-x4",
          after:1,
          type:"mcq",
          q:"Your friend calls just as you are putting your shoes on to go out. She asks if you are at home. You say: 「うん、でも今ちょうど（　）。」",
          options:[
            {t:"出かけるところ", ok:true, why:"Dictionary form + ところ: you are just about to go out."},
            {t:"出かけたところ", why:"～たところ means you have just gone out. You are still at home."},
            {t:"出かけているところ", why:"出かけている means “is out”, so this doesn’t fit someone who is still at home."},
            {t:"出かけたばかり", why:"～たばかり means you went out a short time ago. You haven’t left yet."}
          ]
        },
        {
          id:"e3u9-l7-x13",
          after:1,
          type:"mcq",
          say:"ごめん、今ご飯を作っているところなの。",
          q:"Listen. A friend has just called. What is the speaker doing?",
          options:[
            {t:"Cooking a meal right now", ok:true, why:"～ているところ: right in the middle of doing something. The speaker is making a meal."},
            {t:"About to start cooking", why:"“About to” would be 作るところ, with the dictionary form. You heard 作っているところ."},
            {t:"Has just finished cooking", why:"“Just finished” would be 作ったところ, with the た-form."},
            {t:"Eating out at a restaurant", why:"作る means “make”. The speaker is making the meal, not eating out."}
          ],
          why:"You heard: ごめん、[今]{いま}ご[飯]{はん}を[作]{つく}っているところなの。 (Sorry, I’m in the middle of making dinner.)",
          book:"In the app you hear: ごめん、今ご飯を作っているところなの。(ごめん、いまごはんをつくっているところなの。) What is the speaker doing?"
        },
        {
          id:"e3u9-l2-x10",
          after:1,
          type:"type",
          hint2:"One word, three kana. The dictionary form 出かける comes just before it.",
          q:"Mariya is putting on her shoes by the door when a roommate asks her for help. Type the missing word: 「ごめん、今から出かける（　）なの。」 (“Sorry, I’m just about to go out.”)",
          answer:"ところ",
          wrongs:[
            {v:"ばかり", why:"ばかり follows a た-form and means “only just did”. For “just about to”, use the dictionary form + ところ."},
            {v:"はず", why:"はず is an expectation (Lesson 5). The moment just before an action is ところ."}
          ],
          why:"Dictionary form + ところ is the moment just before an action: 出かけるところ, “just about to go out”.",
          hint:"The moment just before an action.",
          book:"Write the missing word: ごめん、今から出かける（　）なの。(Sorry, I’m just about to go out.)"
        },
        {
          id:"e3u9-l2-x7",
          after:3,
          type:"mcq",
          q:"Yến says: 「もう少しで大事な[書類]{しょるい}を[捨]{す}てるところでした。」 What happened?",
          options:[
            {t:"She very nearly threw away an important document, but didn’t.", ok:true, why:"Dictionary form + ところだった: it almost happened."},
            {t:"She had just thrown away an important document.", why:"That would be [捨]{す}てたところでした, with the た-form before ところ."},
            {t:"She was in the middle of throwing it away.", why:"That would be [捨]{す}てているところでした."},
            {t:"She decided to throw it away.", why:"That would be [捨]{す}てることにしました."}
          ]
        },
        {
          id:"e3u9-l7-x11",
          after:3,
          type:"type",
          hint2:"ところ + でした (or the casual だった). Type both parts.",
          q:"Cheska ran and caught the last bus just as the doors were closing. Type the ending: 「もう少しで[最終]{さいしゅう}バスに[乗]{の}り[遅]{おく}れる（　）。」 (“I very nearly missed the last bus.”)",
          answer:["ところでした", "ところだった"],
          hint:"“Almost” is the dictionary form + ところ in the past.",
          wrongs:[
            {v:"ところです", why:"ところです would mean “I’m just about to miss it”. It almost happened in the past: ところでした."},
            {v:"ばかりでした", why:"ばかり follows a た-form and means “only just did”. “Almost” is ところでした."},
            {v:"はずでした", why:"～はずでした means “was supposed to”, as if she was expected to miss the bus. “Almost” is ところでした."}
          ],
          why:"Dictionary form + ところでした: it almost happened, but didn’t. [乗]{の}り[遅]{おく}れるところでした, “I nearly missed it.”",
          book:"Write the ending: もう少しで最終（さいしゅう）バスに乗り遅れる（　）。(I very nearly missed the last bus.)"
        },
        {
          id:"e3u9-l2-x5",
          after:6,
          type:"mcq",
          q:"Toby bought a phone last month, and it has already broken. Which word fits the gap? 「先月買った（　）のスマホが[壊]{こわ}れました。」",
          options:[
            {t:"ばかり", ok:true, why:"～たばかり covers a period that feels short to the speaker, and it can come before a noun with の."},
            {t:"ところ", why:"～たところ is only for the moment straight after an action, and it isn’t used before a noun like this."},
            {t:"ことにした", why:"～ことにした means “decided to”, and it doesn’t follow the past 買った."},
            {t:"ようになった", why:"～ようになる describes a change in ability or habit. It doesn’t follow the past 買った, and it doesn’t fit the meaning."}
          ]
        },
        {
          id:"e3u9-l7-x14",
          after:6,
          type:"type",
          hint2:"Three kana. It follows the た-form 買った and means “only just”.",
          q:"Rodrigo’s new shoes are already falling apart. Type the missing word: 「この[靴]{くつ}は先週買った（　）なのに、もう[壊]{こわ}れた。」 (“I only bought these shoes last week, and they’re already broken.”)",
          answer:"ばかり",
          hint:"Last week feels recent to Rodrigo, and the word goes before なのに.",
          wrongs:[
            {v:"ところ", why:"～たところ is only for the moment straight after an action. Last week is too long ago, and ところ doesn’t take なのに like this."},
            {v:"はず", why:"はず is an expectation. “Only just bought” is ～たばかり."}
          ],
          why:"～たばかりなのに: “even though I only just…”. ばかり works like a noun, so it takes なのに, and it fits a time that feels short to the speaker, such as last week.",
          book:"Write the missing word: この靴（くつ）は先週買った（　）なのに、もう壊（こわ）れた。(I only bought these shoes last week, and they’re already broken.)"
        },
        {
          id:"e3u9-l7-x12",
          after:6,
          type:"mcq",
          say:"引っ越してきたばかりなので、この町のことはよく分かりません。",
          q:"Listen. Why doesn’t the speaker know the town well?",
          options:[
            {t:"They only moved here recently.", ok:true, why:"～たばかりなので: “because I’ve only just moved here”. ばかり gives a reason with なので."},
            {t:"They are about to move away.", why:"“About to” would be [引]{ひ}っ[越]{こ}すところ. You heard [引]{ひ}っ[越]{こ}してきたばかり."},
            {t:"They never go out.", why:"Nothing is said about going out. The reason is the recent move."},
            {t:"They have lived here for many years.", why:"ばかり says only a short time has passed since the move."}
          ],
          why:"You heard: [引]{ひ}っ[越]{こ}してきたばかりなので、この[町]{まち}のことはよく[分]{わ}かりません。 (I’ve only just moved here, so I don’t know this town well.)",
          book:"In the app you hear: 引っ越してきたばかりなので、この町のことはよく分かりません。(ひっこしてきたばかりなので、このまちのことはよくわかりません。) Why doesn’t the speaker know the town well?"
        },
        {
          id:"e3u9-l2-x3",
          after:8,
          type:"match",
          q:"Match each sentence with its meaning.",
          pairs:[
            ["食べるところです", "I’m just about to eat.", "Dictionary form + ところ: the moment before the action."],
            ["食べているところです", "I’m in the middle of eating.", "～ている + ところ: during the action."],
            ["食べたところです", "I’ve just this moment finished eating.", "～た + ところ: straight after the action."],
            ["食べたばかりです", "I ate not long ago (and it still feels recent).", "～たばかり: the speaker feels little time has passed."],
            ["食べてばかりいます", "I do nothing but eat.", "～てばかりいる: nothing but, too much of one thing."]
          ]
        },
        {
          id:"e3u9-l2-x6",
          after:9,
          type:"spot",
          q:"Rodrigo is messaging a new friend. Tap each phrase that is **wrong**.",
          ask:"is wrong",
          parts:[
            "はじめまして！三か月前に日本に",
            {t:"[来]{き}たところ", flag:true, why:"Three months ago is not “this very moment”. Use ～たばかり: 三か月前に日本に[来]{き}たばかりなので…"},
            "なので、まだ日本語が[下手]{へた}です。今、",
            {t:"[宿題]{しゅくだい}をしているところ", flag:false, why:"Fine: ～ているところ for something he is in the middle of right now."},
            "です。来週から、[週末]{しゅうまつ}は[図書館]{としょかん}に",
            {t:"通うことをしました", flag:true, why:"The pattern is ～ことにする: 通うことにしました."},
            "。学校では、[授業]{じゅぎょう}中は英語を",
            {t:"使わないことになっています", flag:false, why:"Fine: a school rule, so ～ことになっている."},
            "。"
          ]
        }
      ],
      apply:{
        intro:"Timing words make your messages sound natural. Keep your notes for yourself.",
        tasks:[
          {
            t:"Three moments of your day",
            how:[
              "Imagine a friend messages you at three times today. Write your reply each time with ところ: これから～ところ、今～ているところ、ちょうど～たところ.",
              "Model: これから出かけるところ！ / 今、[洗濯]{せんたく}しているところ。 / ちょうど家に着いたところだよ。",
              "Check yours. “About to” uses the dictionary form, “in the middle” uses ～ている, and “just did” uses ～た. Each sentence ends in ところ (+ だ, です or だよ)."
            ],
            write:"これから～ところ… 今～ているところ… ちょうど～たところ…"
          },
          {
            t:"Fresh news and near misses",
            how:[
              "Write one sentence with ～たばかりなので and one with ～たばかりなのに about your own life.",
              "Write one near miss with もう少しで～ところでした.",
              "Model: 日本語の勉強を始めたばかりなので、まだ漢字が読めません。[昨日]{きのう}[洗]{あら}ったばかりなのに、もう車が[汚]{きたな}い。もう少しで電車に[乗]{の}り[遅]{おく}れるところでした。",
              "Check yours. ばかり follows the た-form, and ところでした follows the dictionary form."
            ],
            write:"～たばかりなので… ～たばかりなのに… もう少しで～ところでした。"
          }
        ],
        proof:"Three ところ replies, two ばかり sentences and one near miss."
      }
    },
    {
      id:"e3u9-l3",
      title:"Two kinds of “should”: ～はず and ～べき",
      minutes:55,
      read:[
        {
          book:"taekim",
          where:"Advanced Topics, “Things that should be a certain way” (sections “Using 「はず」 to describe an expectation” and “Using 「べき」 to describe actions one should do”)",
          note:"Tae Kim explains that べき can’t be used for suggestions like “you should go to the doctor”, and that すべき is the short form of するべき."
        },
        {
          book:"irodori",
          where:"Pre-Intermediate, Lesson 18 “I would be happy if you would allow me to work there.” (S（plain-form）はずだ)",
          note:"はず in a job-interview setting, with audio. IRODORI doesn’t teach べき."
        }
      ],
      hook:{
        q:"English “should” has two jobs. In “The train should arrive at three”, it means “I expect it to”. Which Japanese sentence says that?",
        options:["電車は三時に着くはずです。", "電車は三時に着くべきです。", "電車は三時に着くつもりです。", "電車は三時に着くところです。"],
        answer:0,
        reveal:"**着くはずです.** はず is for what you have good reason to expect. べき is the other “should”. It means what ought to be done, as in “you should keep your promises”. A train has no duties, so 着くべき sounds odd. つもり is a person’s intention, and ところ marks the moment of an action. This lesson untangles はず and べき. The next lesson adds a third word, わけ, which says that something follows logically."
      },
      goals:[
        "Use ～はず for what you expect from what you know, with its forms for nouns and adjectives",
        "Use ～はずがない (no way) and ～はずだった (was supposed to)",
        "Use ～べき and ～べきではない for what ought (not) to be done, and know when it sounds too strong",
        "Choose between はず, べき, つもり and ～たほうがいい"
      ],
      learn:[
        {
          h:"Two kinds of “should”",
          body:[
            {lead:"English “should” has two different jobs, and Japanese gives each its own word."},
            {
              table:[
                ["Word", "Question it answers", "Example"],
                ["はず", "What do I expect, from what I know?", "電車は三時に着くはずです。\nThe train should arrive at three."],
                ["べき", "What is the right thing to do?", "[約束]{やくそく}は[守]{まも}るべきです。\nYou should keep your promises."]
              ]
            },
            "はず is about **facts**: you reason from a schedule, a memory or what you know about someone. べき is about **values**: what you think is right. The next lesson adds a third word, わけ, which says that something follows from the facts.",
            "Both behave like nouns: they follow plain forms, and they end in です or だ (or である in writing). In these grammar uses they are usually written in kana, though you will sometimes see the kanji [筈]{はず}."
          ]
        },
        {
          h:"～はず: what you have reason to expect",
          body:[
            "[[hazu|～はず]] says that, from what you know, something should be the case. It is your judgment, based on facts, schedules or memory, but you haven’t checked yet.",
            {
              table:[
                ["Before はず", "Form", "Example"],
                ["verb", "plain form", "着くはず, 着いたはず, [来]{こ}ないはず"],
                ["い-adjective", "plain form", "安いはず"],
                ["な-adjective", "な", "[静]{しず}かなはず"],
                ["noun", "の", "休みのはず"]
              ]
            }
          ]
        },
        {
          h:"はず in sentences",
          body:[
            {
              ex:"電車は三時に着くはずです。\nThe train should arrive at three. (that’s the schedule)\n\n[鍵]{かぎ}はかばんに入れたはずです。\nI’m sure I put the key in my bag. (from memory)\n\nイエンさんは四年も日本の会社で[働]{はたら}いていたから、日本語が[上手]{じょうず}なはずです。\nYến worked at a company in Japan for four years, so her Japanese must be good.\n\n[今日]{きょう}は日曜日だから、銀行は休みのはずです。\nIt’s Sunday today, so the bank should be closed.",
              label:"はず"
            },
            "はず is about expectation, not intention. For your own plans, use つもり ([[tsumori]], Unit 6, Lesson 4): [明日]{あした}は早く起きるつもりです (I intend to get up early tomorrow). はず about yourself means a schedule or a fact you are relying on: [明日]{あした}は九時に出発するはずです (We’re supposed to leave at nine tomorrow)."
          ]
        },
        {
          h:"Your turn 1",
          body:[
            "Attach はず to each word. Watch the form: noun, な-adjective, い-adjective or verb.",
            {ol:["雨 (noun: “It should be rainy”)", "[静]{しず}か (な-adjective)", "高い (い-adjective)", "着いた (verb, past)"]},
            "The answers are at the start of the next part."
          ]
        },
        {
          h:"はずがない: there’s no way",
          body:[
            "**Answers to Your turn 1.** 1 雨のはず (a noun takes の). 2 [静]{しず}かなはず (a な-adjective keeps な). 3 高いはず (an い-adjective attaches directly). 4 着いたはず (any plain verb form attaches directly).",
            "**No way.** To say that something can’t be true, put the negative on the whole judgment: ～はずがない (or ～はずはない). It is strong: “there’s no way”, “it can’t be”.",
            {
              ex:"あの[優]{やさ}しい人が、そんなことを言うはずがありません。\nThere’s no way someone that kind would say a thing like that.\n\nこんなに[難]{むずか}しい問題が、[一日]{いちにち}でできるはずがない。\nThere’s no way anyone can do such a hard problem in a day.",
              label:"はずがない"
            },
            "Compare the weaker ～ないはず: トビーさんは[来]{こ}ないはずです (I expect Toby isn’t coming) is a calm expectation. トビーさんが[来]{く}るはずがありません (there’s no way Toby is coming) rules it out."
          ]
        },
        {
          h:"はずだった: it was supposed to",
          body:[
            "**Was supposed to.** The past ～はずだった (～はずでした) describes an expectation that didn’t come true. It is very common with が or のに after it.",
            {
              ex:"[荷物]{にもつ}は[昨日]{きのう}[届]{とど}くはずでしたが、まだ[来]{き}ません。\nThe parcel was supposed to arrive yesterday, but it hasn’t come yet.\n\n三時に着くはずだったのに、[事故]{じこ}で一時間[遅]{おく}れた。\nWe were supposed to arrive at three, but we were an hour late because of an accident.",
              label:"はずだった"
            },
            {
              tip:"こんなはずじゃなかった (this isn’t how it was supposed to go) is a set phrase you will hear in dramas when plans fall apart. Apart from set phrases like this, use はずがない (no way) or ないはず (I expect not) for the negative. You mostly see はずじゃない in questions that confirm something, such as ～はずじゃないですか (Isn’t it supposed to…?)."
            }
          ]
        },
        {
          h:"Your turn 2",
          body:[
            "Choose はずです, はずがありません or はずでした for each gap.",
            {
              ol:[
                "[会議]{かいぎ}は二時に始まる（　）。 (That’s the schedule.)",
                "あの[真面目]{まじめ}な人が、うそをつく（　）。 (You can’t believe it.)",
                "バスは十時に[来]{く}る（　）が、まだ[来]{き}ません。 (It’s now 10:20.)",
                "トビーさんは五年も日本語を勉強しているから、この漢字が読める（　）。 (You expect so.)"
              ]
            },
            "The answers are at the start of the next part."
          ]
        },
        {
          h:"～べき: what ought to be done",
          body:[
            "**Answers to Your turn 2.** 1 はずです (an expectation from the schedule). 2 はずがありません (ruling it out). 3 はずでした (an expectation that didn’t come true). 4 はずです (an expectation from what you know about him).",
            "[[beki|～べき]] says what is right or proper: “should”, “ought to”. Put the dictionary form before it. With する, both するべき and すべき are used.",
            {
              table:[
                ["Meaning", "Form", "Example"],
                ["should", "dictionary form + べきだ", "[約束]{やくそく}は[守]{まも}るべきです。"],
                ["should (する)", "するべき / すべき", "もっと[練習]{れんしゅう}するべきだ。 / もっと[練習]{れんしゅう}すべきだ。"],
                ["should not", "dictionary form + べきではない", "人の[悪口]{わるぐち}を言うべきではありません。(You shouldn’t say unkind things about people.)"],
                ["should have", "dictionary form + べきだった", "もっと早く[予約]{よやく}するべきだった。"]
              ]
            }
          ]
        },
        {
          h:"べき in sentences",
          body:[
            {
              ex:"[約束]{やくそく}は[守]{まも}るべきです。\nYou should keep your promises.\n\n[若]{わか}いうちに、いろいろな[経験]{けいけん}をするべきだと思います。\nI think people should have all kinds of experiences while they’re young.\n\nもっと早く[予約]{よやく}するべきだった。\nI should have booked earlier.",
              label:"べき"
            }
          ]
        },
        {
          h:"べき is strong",
          body:[
            "The negative is べきではない, “should not”. Textbooks teach this form; avoid ✗ ～ないべきです.",
            {
              warn:"べき is strong. It states a duty or a principle, so it is mostly used about yourself, about people in general, or in opinions. Said directly to someone, especially a superior, it can sound like a lecture. For friendly advice, use ～たほうがいい from Unit 6, Lesson 13: 病院に行ったほうがいいですよ (You’d better see a doctor). Tae Kim notes that べき doesn’t fit a suggestion like “you should go to the doctor”; it sounds more like “you are supposed to”."
            },
            "Softening helps when you give an opinion: ～べきだと思います (I think we should) is far more common in polite speech than a bare ～べきです."
          ]
        },
        {
          h:"Your turn 3",
          body:[
            "Write each idea with べき. Then rewrite number 4 as kind advice to a friend.",
            {
              ol:[
                "Should: [約束]{やくそく}を[守]{まも}る (as your opinion, with と思います)",
                "Should not: 人の[悪口]{わるぐち}を言う",
                "Should have: もっと早く[予約]{よやく}する (your regret)",
                "Your friend has had a cough for a week: 病院に行く"
              ]
            },
            "The answers are at the start of the next part."
          ]
        },
        {
          h:"はず or べき?",
          body:[
            "**Answers to Your turn 3.** 1 [約束]{やくそく}は[守]{まも}るべきだと思います。 2 人の[悪口]{わるぐち}を言うべきではありません。 3 もっと早く[予約]{よやく}するべきでした。(すべきでした is also fine.) 4 病院に行ったほうがいいよ。 (病院に行くべきだよ would sound like a lecture.)",
            {
              table:[
                ["", "はず", "べき"],
                ["About", "facts: what you expect", "values: what is right"],
                ["Before it", "plain forms; noun + の; な-adjective + な", "dictionary form only (する: するべき or すべき)"],
                ["“No way” / “should not”", "～はずがない", "～べきではない"],
                ["Past", "～はずだった: was supposed to (but didn’t)", "～べきだった: should have (but didn’t)"]
              ]
            },
            "Both pasts describe something that didn’t happen. ～はずだった is about a plan or expectation (the parcel was supposed to come); ～べきだった is about what was right (I should have booked earlier). Your own plans use つもり."
          ]
        },
        {
          h:"Common mistakes",
          body:[
            {
              table:[
                ["✗ Mistake", "✓ Correct", "Why"],
                ["やすみなはずです", "休みのはずです", "Nouns take の before はず."],
                ["やすいなはずです", "安いはずです", "い-adjectives attach directly."],
                ["いかないべきです", "行くべきではありません", "The negative is べきではない."],
                ["くるはずではない (meaning “no way”)", "[来]{く}るはずがない", "“No way” is はずがない."],
                ["あしたははやくおきるはずです (as a resolution)", "[明日]{あした}は早く起きるつもりです", "はず is expectation; つもり is intention."],
              ]
            },
            "The mistakes are written in hiragana so that you don’t learn a wrong form with kanji. The full comparison, with わけ, is in {{hazu-wake-beki}}."
          ]
        },
        {h:"Key words", body:[{terms:["hazu", "beki"]}]}
      ],
      try:[
        {
          id:"e3u9-l3-x11",
          after:2,
          type:"mcq",
          say:"鍵はかばんに入れたはずです。",
          q:"Listen. What is the speaker saying about the key?",
          options:[
            {
              t:"They’re sure they put it in their bag, from memory.",
              ok:true,
              why:"入れたはずです: an expectation based on memory. The speaker hasn’t checked yet."
            },
            {t:"They ought to put it in their bag.", why:"“Ought to” would be べき. はず is what you expect from what you know."},
            {t:"They have just put it in their bag.", why:"“Just did” would be 入れたところです. You heard 入れたはずです."},
            {t:"They plan to put it in their bag.", why:"A plan would be 入れるつもりです. はず is an expectation, not an intention."}
          ],
          why:"You heard: [鍵]{かぎ}はかばんに[入]{い}れたはずです。 (I’m sure I put the key in my bag.)",
          book:"In the app you hear: 鍵はかばんに入れたはずです。(かぎはかばんにいれたはずです。) What is the speaker saying about the key?"
        },
        {
          id:"e3u9-l3-x1",
          after:2,
          type:"mcq",
          q:"It’s Sunday, and you expect the bank to be closed. Choose the ending: 「[今日]{きょう}は日曜日だから、銀行は休み（　）。」",
          options:[
            {t:"のはずです", ok:true, why:"An expectation from what you know, and a noun (休み) takes の before はず."},
            {t:"なはずです", why:"な is for な-adjectives. 休み is a noun, so it takes の: 休みのはずです."},
            {t:"のべきです", why:"べき is about what ought to be done, and it follows a verb’s dictionary form, not a noun with の."},
            {t:"べきです", why:"べき means “ought to”. A bank being closed on Sunday is an expectation, not a duty."}
          ]
        },
        {
          id:"e3u9-l3-x8",
          after:4,
          type:"type",
          hint2:"Two parts: の, then はず. (休みのはず)",
          q:"Tomorrow is a public holiday. Type the missing words: 「[明日]{あした}は[祝日]{しゅくじつ}だから、[郵便局]{ゆうびんきょく}は休み（　）です。」 (“Tomorrow is a holiday, so the post office should be closed.”)",
          answer:"のはず",
          wrongs:[
            {v:"なはず", why:"な before はず is only for な-adjectives. 休み is a noun, so it takes の."},
            {v:"はず", why:"A noun needs の before はず: 休みのはず."},
            {v:"のべき", why:"べき is about what ought to be done. You are saying what you expect, so はず."}
          ],
          why:"はず is an expectation based on what you know. After a noun it takes の: 休みのはずです.",
          hint:"休み is a noun. What does a noun need before はず?",
          book:"Write the missing words: 明日は祝日（しゅくじつ）だから、郵便局（ゆうびんきょく）は休み（　）です。(Tomorrow is a holiday, so the post office should be closed.)"
        },
        {
          id:"e3u9-l3-x13",
          after:5,
          type:"type",
          hint2:"はず + が + ない (or ありません in polite speech).",
          q:"A friend says a T-shirt at your usual cheap store costs ¥10,000. You don’t believe it. Type the ending: 「あの店で、Tシャツが一万円もする（　）。」 (“There’s no way a T-shirt costs ¥10,000 at that store.”)",
          answer:["はずがない", "はずがありません", "はずはない", "はずはありません"],
          hint:"“No way” puts the negative on the whole judgment.",
          wrongs:[
            {v:"はずじゃない", why:"For “there’s no way”, the negative goes after が: はずがない. はずじゃない is mostly used in set phrases and questions."},
            {v:"しないはず", why:"The verb is already there (する). “No way” is はずがない after the verb."},
            {v:"はずだ", why:"はずだ says you expect it to cost ¥10,000, the opposite of what you mean."}
          ],
          why:"～はずがない rules something out from what you know: 一万円もするはずがない, “there’s no way it costs that much”.",
          book:"Write the ending: あの店で、Tシャツが一万円もする（　）。(There’s no way a T-shirt costs ¥10,000 at that store.)"
        },
        {
          id:"e3u9-l3-x2",
          after:5,
          type:"mcq",
          q:"A parcel was supposed to arrive yesterday, but it hasn’t. Choose the ending: 「[荷物]{にもつ}は[昨日]{きのう}[届]{とど}く（　）が、まだ[来]{き}ません。」",
          options:[
            {t:"はずでした", ok:true, why:"～はずだった (～はずでした) is an expectation that didn’t come true."},
            {t:"べきでした", why:"～べきだった means “should have (done the right thing)”, a regret about duty. A parcel arriving isn’t a duty."},
            {t:"つもりでした", why:"つもり is a person’s intention. A parcel can’t intend anything; this is an expectation: はず."},
            {t:"ところでした", why:"Dictionary form + ところでした means “almost”: the parcel almost arrived. That isn’t what happened."}
          ]
        },
        {
          id:"e3u9-l3-x5",
          after:11,
          type:"spot",
          q:"Cheska wrote these notes for a debate. Tap each phrase that is **wrong** in form.",
          ask:"is wrong",
          parts:[
            "このレストランは駅から[遠]{とお}いので、",
            {t:"安いなはず", flag:true, why:"い-adjectives attach directly to はず: 安いはず."},
            "です。でも、味はいい",
            {t:"はず", flag:false, why:"Fine: an い-adjective + はず."},
            "です。店の人はもっと[宣伝]{せんでん}",
            {t:"すべき", flag:false, why:"Fine: すべき is a standard short form of するべき."},
            "だと思います。でも、[値段]{ねだん}は",
            {t:"上げないべき", flag:true, why:"The negative of べき is べきではない: 上げるべきではない."},
            "です。それに、月曜日は",
            {t:"休みのはず", flag:false, why:"Fine: a noun takes の before はず."},
            "です。"
          ]
        },
        {
          id:"e3u9-l3-x6",
          after:11,
          type:"mcq",
          q:"A friend has had a cough for two weeks, and he hates going to the doctor. You want to suggest, kindly, that he sees a doctor. Which is the best choice?",
          options:[
            {t:"病院に行ったほうがいいよ。", ok:true, why:"～たほうがいい is the usual way to give friendly advice."},
            {t:"病院に行くべきだよ。", why:"べき states a duty or principle. To a friend with a cough it can sound like a lecture, not a kind suggestion."},
            {t:"病院に行くはずだよ。", why:"はず is an expectation: “you’re expected to go (by some plan)”. It isn’t advice."},
            {t:"病院に行くことにしたよ。", why:"This says “I’ve decided to go to the hospital”: your own decision, not advice."}
          ]
        },
        {
          id:"e3u9-l3-x12",
          after:11,
          type:"mcq",
          say:"約束は守るべきだと思います。",
          q:"Listen. What kind of statement is this?",
          options:[
            {t:"An opinion about what is right", ok:true, why:"べきだと思います: “I think one should keep promises”, a principle softened with と思います."},
            {t:"An expectation about a schedule", why:"An expectation would use はず. べき is about what is right."},
            {t:"A decision the speaker has just made", why:"A decision would be ～ことにしました."},
            {t:"A request to the listener to promise something", why:"No request is made; the speaker states a general principle."}
          ],
          why:"You heard: [約束]{やくそく}は[守]{まも}るべきだと[思]{おも}います。 (I think promises should be kept.)",
          book:"In the app you hear: 約束は守るべきだと思います。(やくそくはまもるべきだとおもいます。) What kind of statement is this?"
        },
        {
          id:"e3u9-l3-x9",
          after:11,
          type:"type",
          hint2:"Type 言う in hiragana (いう), then べき.",
          q:"Type the missing words for “You shouldn’t say that kind of thing” (言う = say): 「そんなことは（　）ではありません。」",
          answer:"いうべき",
          accept:["言うべき"],
          wrongs:[
            {v:"いわないべき", why:"The negative goes on べき, not on the verb: 言うべきではありません."},
            {v:"ゆうべき", why:"Close. 言う sounds like ゆう, but it is written いう: 言うべき."},
            {v:"いうはず", why:"言うはずではありません doesn’t mean “shouldn’t”. はず is about expectations; what ought (not) to be done is べき."}
          ],
          why:"べき takes the dictionary form, and its negative is べきではない: 言うべきではありません, “you shouldn’t say it”.",
          hint:"べき follows the dictionary form, and the sentence already has ではありません.",
          book:"Write the missing words for “You shouldn’t say that kind of thing” (言う = say): そんなことは（　）ではありません。"
        }
      ],
      apply:{
        intro:"Keep these notes for yourself. Try to use real facts from your own week.",
        tasks:[
          {
            t:"Expectations",
            how:[
              "Write three はず sentences about things you expect today or this week, from schedules, plans or memory: ～から、～はずです。",
              "Write one ～はずだったのに sentence about something that didn’t go to plan.",
              "Model: [今日]{きょう}は金曜日だから、[図書館]{としょかん}は八時まで開いているはずです。[荷物]{にもつ}は[昨日]{きのう}[届]{とど}くはずだったのに、まだ[来]{き}ません。",
              "Check yours. Before はず, use noun + の, な-adjective + な, or a plain form. はず is about facts, not your own intentions (use つもり for those)."
            ],
            write:"～から、～はずです… ～はずだったのに…"
          },
          {
            t:"Your opinions",
            how:[
              "Write three opinions with ～べきだと思います and one with ～べきではないと思います, about your town, school, work or the internet.",
              "Rewrite one of them as friendly advice to a friend with ～たほうがいいよ.",
              "Model: 町にもっと[公園]{こうえん}を作るべきだと思います。SNSで人の[悪口]{わるぐち}を書くべきではないと思います。 → (to a friend) SNSは少し休んだほうがいいよ。",
              "Check yours. べき follows the dictionary form, and the negative is べきではない. と思います softens an opinion. Advice to a friend uses ～たほうがいい."
            ],
            write:"～べきだと思います… ～べきではないと思います… ～たほうがいいよ。"
          }
        ],
        proof:"Four はず sentences and four opinions with べき, one rewritten as friendly advice."
      }
    },
    {
      id:"e3u9-l8",
      title:"That explains it: ～わけ, ～わけがない and ～わけではない",
      minutes:50,
      read:[
        {
          book:"taekim",
          where:"Special Expressions, “Hypothesizing and Concluding”, section “Coming to a conclusion with 「わけ」”",
          note:"Covers わけ for conclusions anyone could reach from the facts, ～わけがない and ～わけにはいかない."
        }
      ],
      hook:{
        q:"A friend says: 「[一日]{いちにち}に二時間勉強しています。」 You answer: 「じゃあ、一週間で十四時間勉強するわけですね。」 What does わけ add?",
        options:[
          "“That’s what follows from what you said”",
          "“You should study fourteen hours”",
          "“I expect so, but I’m not sure”",
          "“You’re about to study”"
        ],
        answer:0,
        reveal:"**It follows.** わけ presents a conclusion that anyone could draw from the facts on the table: two hours a day means fourteen hours a week. It isn’t advice (that would be べき), and it isn’t a guess about something unchecked (that would be はず). This lesson shows the three everyday uses of わけだ and its two negatives, which mean very different things."
      },
      goals:[
        "Use ～わけだ to draw a conclusion, to say “no wonder”, and to sum up",
        "Tell ～わけがない (no way) from ～わけではない (it’s not that)",
        "Choose between はず, わけ and べき, and recognize where はず and わけ overlap"
      ],
      learn:[
        {
          h:"～わけ: it follows",
          body:[
            "[[wake|～わけ]] (sometimes written [訳]{わけ}) means “reason, meaning, the way things are”. As ～わけだ (～わけです), it presents a conclusion that **follows naturally** from facts that are already on the table, facts the listener could connect too.",
            {
              table:[
                ["Before わけ", "Form", "Example"],
                ["verb", "plain form", "[働]{はたら}くわけ, [働]{はたら}いたわけ"],
                ["い-adjective", "plain form", "[寒]{さむ}いわけ"],
                ["な-adjective", "な", "[上手]{じょうず}なわけ"],
                ["noun", "な, or という", "学生なわけ, 学生というわけ"]
              ]
            },
            "Notice the noun row. With はず a noun takes の (学生のはず), but with わけ it takes な (学生なわけ). In writing you will also see ～であるわけだ."
          ]
        },
        {
          h:"Three uses of わけだ",
          body:[
            {
              table:[
                ["Use", "Example", "Meaning"],
                [
                  "a conclusion that follows",
                  "[一日]{いちにち}に二時間勉強するなら、一週間で十四時間勉強するわけですね。",
                  "If you study two hours a day, that means fourteen hours a week."
                ],
                ["“no wonder”: finding the reason", "[窓]{まど}が開いていたのか。どうりで[寒]{さむ}いわけだ。", "Oh, the window was open. No wonder it’s cold."],
                ["summing up: “so you mean…”", "つまり、来月から東京で[働]{はたら}くわけですね。", "So that means you’ll be working in Tokyo from next month."]
              ]
            },
            "In the “no wonder” use, notice the order. You already know the fact (it’s cold). You discover the reason (the window). わけだ says “that explains it”. Words like どうりで (no wonder) and それで (that’s why) often come first."
          ]
        },
        {
          h:"Your turn 1",
          body:[
            "Finish each sentence with わけだ or わけですね.",
            {ol:["[一日]{いちにち}に千円使うなら、一か月で三万円使う（　）。", "エアコンが[壊]{こわ}れているのか。どうりで[暑]{あつ}い（　）。", "A：来月、国に帰ります。 B：じゃあ、しばらく会えなくなる（　）。"]},
            "The answers are at the start of the next part."
          ]
        },
        {
          h:"Worked example: that explains it",
          body:[
            "**Answers to Your turn 1.** 1 使うわけだ (or わけです): a conclusion that follows from the numbers. 2 [暑]{あつ}いわけだ: you knew it was hot and have found the reason. 3 会えなくなるわけですね: you sum up what your friend just said.",
            {
              ex:"A：トビーさんは日本の大学院で勉強しているんですよ。\nB：そうなんですか。それで日本語が[上手]{じょうず}なわけですね。\nA: Toby’s doing a master’s degree at a Japanese university, you know.\nB: Really? So that’s why his Japanese is so good.",
              label:"Worked example: that explains it"
            },
            "Is はず possible here? Yes, in this one use: どうりで[寒]{さむ}いはずだ is also natural for “no wonder it’s cold”. This is a real overlap. The difference shows elsewhere: only はず predicts something you haven’t checked (電車は三時に着くはずです), and only わけ sums up what someone has just told you (つまり、～わけですね).",
            "In written Japanese you will also meet ～わけである, the written form of ～わけだ, when a writer draws a conclusion from their own explanation. Sentence endings like this matter a lot in reports ({{sentence-endings-japanese}})."
          ]
        },
        {
          h:"わけがない and わけではない",
          body:[
            "Two negatives of わけ look similar but mean very different things.",
            {
              table:[
                ["Pattern", "Meaning", "Example"],
                ["～わけがない", "no way, it can’t be", "そんなに[簡単]{かんたん}に[直]{なお}せるわけがない。\nThere’s no way it can be fixed that easily."],
                ["～わけではない", "it’s not (necessarily) that…", "日本料理が[嫌]{きら}いなわけではありません。\nIt’s not that I dislike Japanese food."]
              ]
            },
            "**～わけがない** is close to ～はずがない, and in most sentences both are natural. Some speakers feel わけがない is a little more emotional and conversational, and はずがない a little more like a judgment from facts, but the meanings overlap heavily.",
            "**～わけではない** is a partial negation: it denies a conclusion the listener might draw, without denying everything. It often comes before an explanation with ただ (it’s just that) or が."
          ]
        },
        {
          h:"Saying “it’s not that…”",
          body:[
            {
              ex:"日本料理が[嫌]{きら}いなわけではありません。ただ、生の魚が[苦手]{にがて}なんです。\nIt’s not that I dislike Japanese food. It’s just that I’m not good with raw fish.\n\nいつも[暇]{ひま}なわけではないけど、[今日]{きょう}は時間がある。\nIt’s not as if I’m always free, but today I have time.",
              label:"わけではない"
            },
            "Unit 10 looks at partial negation in more depth, with [[wake-de-wa-nai|～わけではない]] and ～ことはない. You may also meet ～わけにはいかない, “I can’t very well…”: [明日]{あした}は大事な試験だから、休むわけにはいきません (I have an important exam tomorrow, so I can’t very well take the day off)."
          ]
        },
        {
          h:"Your turn 2",
          body:[
            "わけがない or わけではない? Write the ending that fits.",
            {
              ol:[
                "毎日[忙]{いそが}しい（　）。[週末]{しゅうまつ}は[暇]{ひま}です。 (It’s not that I’m busy every day.)",
                "こんなに[難]{むずか}しい問題、子どもに分かる（　）。 (No way a child could understand it.)",
                "日本の[映画]{えいが}が[嫌]{きら}いな（　）。ただ、[字幕]{じまく}が[速]{はや}すぎるんです。 (It’s not that I dislike them.)",
                "あの[優]{やさ}しい[先輩]{せんぱい}が[怒]{おこ}る（　）。 (There’s no way she’d get angry.)"
              ]
            },
            "The answers are at the start of the next part."
          ]
        },
        {
          h:"はず or わけ?",
          body:[
            "**Answers to Your turn 2.** 1 わけではありません (a partial denial: some days, not every day). 2 わけがない (ruling it out; はずがない also works). 3 わけではありません (correcting a wrong impression, followed by ただ). 4 わけがない (はずがない also works).",
            "はず and わけ both reason from facts, so they meet in some sentences. Here is how they differ.",
            {
              table:[
                ["", "はず", "わけ"],
                ["Looks", "ahead: something not yet checked", "back: makes sense of facts already known"],
                ["Typical use", "電車は三時に着くはずです。", "それで日本語が[上手]{じょうず}なわけですね。"],
                ["Summing up what someone said", "✗", "✓ つまり、～わけですね"],
                ["“No wonder”", "✓ どうりで[寒]{さむ}いはずだ", "✓ どうりで[寒]{さむ}いわけだ"],
                ["“No way”", "✓ ～はずがない", "✓ ～わけがない"]
              ]
            }
          ]
        },
        {
          h:"Your turn 3",
          body:[
            "Translate into Japanese.",
            {
              ol:[
                "It’s not that I don’t like sports. (スポーツが[嫌]{きら}い)",
                "There’s no way he knows. (知っている)",
                "So that means you’re moving to Osaka? (つまり、[大阪]{おおさか}に[引]{ひ}っ[越]{こ}す)"
              ]
            },
            "The answers are at the start of the next part."
          ]
        },
        {
          h:"Which one? はず, わけ, べき",
          body:[
            "**Answers to Your turn 3.** 1 スポーツが[嫌]{きら}いなわけではありません。 2 [彼]{かれ}が知っているわけがありません。 (はずがありません also works; you can leave out [彼]{かれ}が if it is clear.) 3 つまり、[大阪]{おおさか}に[引]{ひ}っ[越]{こ}すわけですか。",
            {
              fig:"<svg viewBox=\"0 0 340 330\"><defs><marker id=\"e3u9a4\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path class=\"d-inkf\" d=\"M0 0L10 5L0 10z\"/></marker></defs><text x=\"170\" y=\"22\" text-anchor=\"middle\">Facts, conclusions and values</text><rect class=\"d-panel\" x=\"10\" y=\"40\" width=\"104\" height=\"80\" rx=\"8\" stroke-width=\"1.5\"/><text class=\"s\" x=\"62\" y=\"66\" text-anchor=\"middle\">what I know</text><text class=\"s\" x=\"62\" y=\"84\" text-anchor=\"middle\">(schedule,</text><text class=\"s\" x=\"62\" y=\"100\" text-anchor=\"middle\">memory)</text><path class=\"d-ink\" d=\"M116 80H150\" stroke-width=\"2\" marker-end=\"url(#e3u9a4)\"/><rect class=\"d-lup\" x=\"154\" y=\"40\" width=\"176\" height=\"80\" rx=\"8\" stroke-width=\"2\"/><text x=\"242\" y=\"68\" text-anchor=\"middle\">はず</text><text class=\"s\" x=\"242\" y=\"88\" text-anchor=\"middle\">an expectation,</text><text class=\"s\" x=\"242\" y=\"104\" text-anchor=\"middle\">not checked yet</text><rect class=\"d-panel\" x=\"10\" y=\"136\" width=\"104\" height=\"80\" rx=\"8\" stroke-width=\"1.5\"/><text class=\"s\" x=\"62\" y=\"162\" text-anchor=\"middle\">facts on</text><text class=\"s\" x=\"62\" y=\"180\" text-anchor=\"middle\">the table</text><text class=\"s\" x=\"62\" y=\"196\" text-anchor=\"middle\">(what I see)</text><path class=\"d-ink\" d=\"M116 176H150\" stroke-width=\"2\" marker-end=\"url(#e3u9a4)\"/><rect class=\"d-sage\" x=\"154\" y=\"136\" width=\"176\" height=\"80\" rx=\"8\" stroke-width=\"2\"/><text x=\"242\" y=\"164\" text-anchor=\"middle\">わけ</text><text class=\"s\" x=\"242\" y=\"184\" text-anchor=\"middle\">it follows; that</text><text class=\"s\" x=\"242\" y=\"200\" text-anchor=\"middle\">explains it</text><rect class=\"d-panel\" x=\"10\" y=\"232\" width=\"104\" height=\"80\" rx=\"8\" stroke-width=\"1.5\"/><text class=\"s\" x=\"62\" y=\"262\" text-anchor=\"middle\">what I think</text><text class=\"s\" x=\"62\" y=\"280\" text-anchor=\"middle\">is right</text><path class=\"d-ink\" d=\"M116 272H150\" stroke-width=\"2\" marker-end=\"url(#e3u9a4)\"/><rect class=\"d-gold\" x=\"154\" y=\"232\" width=\"176\" height=\"80\" rx=\"8\" stroke-width=\"2\"/><text x=\"242\" y=\"260\" text-anchor=\"middle\">べき</text><text class=\"s\" x=\"242\" y=\"280\" text-anchor=\"middle\">what ought to</text><text class=\"s\" x=\"242\" y=\"296\" text-anchor=\"middle\">be done</text></svg>",
              alt:"Three rows. What I know, such as a schedule or memory, leads to はず: an expectation, not checked yet. Facts on the table, what I see, lead to わけ: it follows; that explains it. What I think is right leads to べき: what ought to be done.",
              cap:"はず and わけ both reason from facts: はず looks ahead to something not yet confirmed, わけ makes sense of what is already known. べき is about values, not facts."
            },
            "The three words of Lessons 5 and 6 let you show **how** you know something and **why** you think it, which makes your Japanese sound much more natural."
          ]
        },
        {
          h:"Common mistakes",
          body:[
            {
              table:[
                ["✗ Mistake", "✓ Correct", "Why"],
                ["がくせいのわけだ", "学生なわけだ", "With わけ, a noun takes な (or という), not の."],
                ["きらいなわけがない (meaning “it’s not that I dislike it”)", "[嫌]{きら}いなわけではない", "わけがない = no way; わけではない = it’s not that."],
                ["でんしゃはさんじにつくわけです (a prediction)", "電車は三時に着くはずです", "A prediction you haven’t checked is はず."]
              ]
            },
            "The mistakes are written in hiragana so that you don’t learn a wrong form with kanji. The full comparison is in {{hazu-wake-beki}}."
          ]
        },
        {h:"Key words", body:[{terms:["wake", "hazu", "beki"]}]}
      ],
      try:[
        {
          id:"e3u9-l3-x10",
          after:3,
          type:"type",
          hint2:"Two kana. It is the word that follows a fact you’ve worked out: “that means…”.",
          q:"Sōta tells his mother he reads ten pages every day. Megumi works it out: 「[一日]{いちにち}十ページなら、一週間で七十ページ読む（　）だね。」 (“Ten pages a day, so that means seventy pages a week.”) Type the missing word.",
          answer:"わけ",
          wrongs:[
            {
              v:"はず",
              why:"はず is what you expect but can’t check yet, like a bus that should come at ten. Megumi is working out what follows from what Sōta just told her: わけ."
            },
            {v:"べき", why:"べき is what ought to be done. Megumi isn’t saying he should read seventy pages, only working out what follows."}
          ],
          why:"わけ states what follows from a fact: “that means…”. It is common when you sum something up or work it out: 七十ページ読むわけだね.",
          hint:"Megumi is working out what follows from what Sōta just told her.",
          book:"Write the missing word: 一日十ページなら、一週間で七十ページ読む（　）だね。(Ten pages a day, so that means seventy pages a week.)"
        },
        {
          id:"e3u9-l3-x7",
          after:3,
          type:"mcq",
          q:"The room is freezing. Then you notice the heating is switched off. What do you say?",
          options:[
            {
              t:"どうりで[寒]{さむ}いわけだ。",
              ok:true,
              why:"You knew it was cold and have just found the reason: わけだ, “no wonder”. (どうりで[寒]{さむ}いはずだ is also natural here.)"
            },
            {t:"どうりで[寒]{さむ}いべきだ。", why:"べき is about what ought to be done. Coldness isn’t a duty."},
            {t:"どうりで[寒]{さむ}いはずがない。", why:"はずがない means “there’s no way it’s cold”, the opposite of what you mean."},
            {t:"どうりで[寒]{さむ}いところだ。", why:"ところ marks the moment of an action. It doesn’t say “no wonder”."}
          ]
        },
        {
          id:"e3u9-l8-x13",
          after:3,
          type:"mcq",
          say:"それで日本語が上手なわけですね。",
          q:"Listen. A colleague has just told you something about Toby. What are you hearing?",
          options:[
            {
              t:"Someone realizing why Toby’s Japanese is good",
              ok:true,
              why:"それで～わけですね: “so that’s why…”. A new fact explains something already known."
            },
            {t:"Someone saying Toby’s Japanese ought to be better", why:"“Ought to” would be べき. わけ makes sense of facts."},
            {t:"Someone guessing Toby’s Japanese will be good", why:"A guess you haven’t checked would be はず."},
            {t:"Someone saying Toby’s Japanese isn’t that good", why:"That would be [上手]{じょうず}なわけではありません. You heard [上手]{じょうず}なわけですね."}
          ],
          why:"You heard: それで[日本語]{にほんご}が[上手]{じょうず}なわけですね。 (So that’s why his Japanese is so good.)",
          book:"In the app you hear: それで日本語が上手なわけですね。(それでにほんごがじょうずなわけですね。) What are you hearing?"
        },
        {
          id:"e3u9-l3-x4",
          after:5,
          type:"mcq",
          q:"A friend offers you sushi, and you don’t want it. You explain: “It’s not that I dislike Japanese food. It’s just raw fish I can’t handle.” 「日本料理が[嫌]{きら}いな（　）。ただ、生の魚が[苦手]{にがて}なんです。」",
          options:[
            {
              t:"わけではありません",
              ok:true,
              why:"～わけではない denies a conclusion your friend might draw (that you dislike all Japanese food) without denying everything."
            },
            {t:"わけがありません", why:"～わけがない means “there’s no way”. “There’s no way I dislike Japanese food” doesn’t fit the explanation that follows."},
            {t:"はずがありません", why:"～はずがない also means “there’s no way”. You are not ruling something out; you are correcting a wrong impression."},
            {t:"べきではありません", why:"～べきではない means “shouldn’t”, and it follows a verb’s dictionary form. It doesn’t fit here."}
          ]
        },
        {
          id:"e3u9-l8-x14",
          after:5,
          type:"mcq",
          say:"いつも暇なわけではありません。",
          q:"Listen. What does the speaker mean?",
          options:[
            {t:"They aren’t always free.", ok:true, why:"～わけではない is a partial denial: “It’s not that I’m always free.”"},
            {t:"They are never free.", why:"A full denial would be [暇]{ひま}じゃない or [暇]{ひま}なわけがない. わけではない denies only part."},
            {t:"They are always free.", why:"ではありません makes it negative: it’s not that they are always free."},
            {t:"They should be free more often.", why:"“Should” would use べき. わけ is about what follows from facts."}
          ],
          why:"You heard: いつも[暇]{ひま}なわけではありません。 (It’s not that I’m always free.)",
          book:"In the app you hear: いつも暇なわけではありません。(いつもひまなわけではありません。) What does the speaker mean?"
        },
        {
          id:"e3u9-l8-x11",
          after:7,
          type:"type",
          hint2:"わけ + では + ない (or the casual じゃない).",
          q:"Ana thinks her roommate Min dislikes cooking, because Min always buys bento. Min explains: 「[料理]{りょうり}が[嫌]{きら}いな（　）。ただ、時間がないの。」 (“It’s not that I dislike cooking. It’s just that I don’t have time.”) Type the missing words.",
          answer:["わけではない", "わけじゃない", "わけではありません", "わけじゃありません"],
          hint:"A partial denial, followed by ただ.",
          wrongs:[
            {v:"わけがない", why:"～わけがない means “there’s no way”. She is correcting a wrong idea, not ruling something out: わけではない."},
            {v:"はずがない", why:"～はずがない means “there’s no way”. For “it’s not that…”, use わけではない."},
            {v:"わけだ", why:"わけだ would mean “that’s why I dislike it”. She needs the negative: わけではない."}
          ],
          why:"～わけではない denies a conclusion someone might draw, and ただ gives the real reason: [嫌]{きら}いなわけではない。ただ、時間がないの。",
          book:"Write the missing words: 料理（りょうり）が嫌（きら）いな（　）。ただ、時間がないの。(It’s not that I dislike cooking. It’s just that I don’t have time.)"
        },
        {
          id:"e3u9-l8-x12",
          after:7,
          type:"type",
          hint2:"わけ + が + ない. In casual speech, わけない works too.",
          q:"An ad promises fluent Japanese in one week. Rodrigo laughs: 「一週間で[上手]{じょうず}になる（　）よ。」 (“There’s no way you get good in a week.”) Type the missing words, using わけ.",
          answer:["わけがない", "わけない", "わけはない"],
          hint:"“No way” with わけ: わけ + が + ない.",
          wrongs:[
            {v:"わけではない", why:"～わけではない is a partial denial, “it’s not that…”. For “no way”, use わけがない."},
            {v:"はずがない", why:"はずがない means the same, and it is natural, but this item asks for the form with わけ: わけがない."},
            {v:"わけだ", why:"わけだ says it follows that you get good, the opposite of what Rodrigo means."}
          ],
          why:"～わけがない rules something out: [上手]{じょうず}になるわけがないよ, “there’s no way”. In casual speech, が is often dropped (わけないよ), and わけはない works too, just like はずはない.",
          book:"Write the missing words, using わけ: 一週間で上手（じょうず）になる（　）よ。(There’s no way you get good in a week.)"
        },
        {
          id:"e3u9-l3-x3",
          after:9,
          type:"sort",
          q:"はず, わけ or べき? The context is in parentheses.",
          buckets:["はず", "わけ", "べき"],
          items:[
            {t:"[鍵]{かぎ}はかけた（　）です。 (I remember doing it.)", b:0, why:"An expectation from memory: はず."},
            {t:"電車はもう着いた（　）です。 (I expect so; I haven’t checked.)", b:0, why:"An expectation you haven’t checked yet: はず."},
            {t:"つまり、会社をやめる（　）ですか。 (Checking what a colleague means.)", b:1, why:"“So you mean…?”: わけ restates the conclusion of what was said."},
            {t:"つまり、来月から休む（　）ですね。 (Summing up what a friend said.)", b:1, why:"Summing up what you have just heard: つまり～わけですね."},
            {t:"[約束]{やくそく}は[守]{まも}る（　）です。 (A principle.)", b:2, why:"What ought to be done: べき."},
            {t:"もっと勉強する（　）でした。 (My regret.)", b:2, why:"Should have: べきだった."}
          ]
        }
      ],
      apply:{
        intro:"わけ shows that you are following the conversation. Keep your notes for yourself.",
        tasks:[
          {
            t:"That explains it",
            how:[
              "Write two short exchanges: someone tells you a fact, and you answer with それで～わけですね or どうりで～わけだ.",
              "Write one つまり～わけですね that sums up something a friend told you.",
              "Model: A：かいとさんの家は、そば[屋]{や}なんですよ。 B：それで[料理]{りょうり}が[上手]{じょうず}なわけですね。 / A：来月から[大阪]{おおさか}です。 B：つまり、[引]{ひ}っ[越]{こ}すわけですね。",
              "Check yours. The new reason comes first, and the fact you already knew comes with わけ. Nouns and な-adjectives take な before わけ."
            ],
            write:"A：… B：それで～わけですね。"
          },
          {
            t:"Correct a wrong impression",
            how:[
              "Think of something people often get wrong about you. Write it with ～わけではありません, then give the real reason with ただ.",
              "Model: 日本料理が[嫌]{きら}いなわけではありません。ただ、生の魚が[苦手]{にがて}なんです。",
              "Check yours. わけではない means “it’s not that”, while わけがない would mean “no way”."
            ],
            write:"～わけではありません。ただ、～んです。"
          }
        ],
        proof:"Three わけ exchanges and one sentence that corrects a wrong impression."
      }
    },
    {
      id:"e3u9-l4",
      title:"Wishes and hopes: ～てほしい and ～ばいい",
      minutes:55,
      read:[
        {
          book:"taekim",
          where:"“Desire and Suggestions”, section “Indicating things you want or want done using 「[欲]{ほ}しい」”",
          note:"ほしい with the て-form for things you want done. Tae Kim points to “Making Requests” for polite ways to ask."
        },
        {
          book:"irodori",
          where:"Pre-Intermediate, Lessons 7 “I hope I can become friends with many people.” (ways to state a hope with ～ば) and 11 “This is a scam email.” (V-てほしいんですが); Elementary 2, Lesson 10 “What kind of clothes should I wear?” (【interrogative】V-ばいいですか？)",
          note:"With audio. IRODORI doesn’t teach おかげで, せいで or ～ば～ほど."
        }
      ],
      hook:{
        q:"Mariya needs her professor to read her report. Which is the best thing to say to him?",
        options:["レポートを読んでほしいです。", "レポートを読んでいただけませんか。", "レポートを読みたいです。", "レポートを読めばいいです。"],
        answer:1,
        reveal:"**読んでいただけませんか.** ～てほしいです means “I want you to read it”: it is a real Japanese pattern, but said to a professor it sounds like a demand. A polite request uses ～ていただけませんか. 読みたい is about Mariya herself, and 読めばいい gives advice. This lesson teaches ～てほしい for wishes about other people, and ～ばいい for advice and hopes, and shows when to use each."
      },
      goals:[
        "Say what you want someone else to do, or not do, with ～てほしい and ～ないでほしい",
        "Know why ～てほしい is not a polite request, and what to use instead",
        "Use ～ばいい for “all you need to do” and for hopes, ～といいですね for good wishes, and ～ばいいのに for wishes against reality"
      ],
      learn:[
        {
          h:"Wanting someone else to do something: ～てほしい",
          body:[
            {
              lead:"You know ～たい for what you want to do and ほしい for things you want (Unit 3, Lesson 6). Put ほしい after a て-form, and you can say what you want **someone else** to do."
            },
            "Build [[te-hoshii|～てほしい]] from the て-form of the other person’s action + ほしい. The person you want to act takes に. ほしい is an い-adjective, so it conjugates like one: ほしかった, ほしくない.",
            {
              table:[
                ["You want", "Pattern", "Example"],
                ["to do it yourself", "ます stem + たい", "[手伝]{てつだ}いたい (I want to help)"],
                ["a thing", "noun が ほしい", "時間がほしい (I want time)"],
                ["someone else to do it", "person に + て-form + ほしい", "[友達]{ともだち}に[手伝]{てつだ}ってほしい (I want my friend to help)"],
                ["someone not to do it", "person に + ない-form + でほしい", "弟に[部屋]{へや}に入らないでほしい (I don’t want my brother to come into my room)"]
              ]
            }
          ]
        },
        {
          h:"Wishes about people, weather and events",
          body:[
            {
              ex:"母にはいつまでも元気でいてほしいです。\nI want my mother to stay well forever.\n\n[友達]{ともだち}に、もっと早く[連絡]{れんらく}してほしかった。\nI wish my friend had gotten in touch sooner.\n\n子どもには、うそをつかないでほしい。\nI don’t want my children to tell lies.\n\n早く春が[来]{き}てほしいなあ。\nI wish spring would hurry up and come.",
              label:"てほしい"
            },
            "The last example shows that the “other” doesn’t have to be a person. For weather, seasons and events, the thing takes が: 雨がやんでほしい (I want the rain to stop)."
          ]
        },
        {
          h:"Someone else’s wish: ほしがる, with を",
          body:[
            "In Unit 7, Lesson 10 you met ～たがる for what a third person wants to do. ほしい changes the same way: ほしがる, usually ほしがっている. With ほしがる, the thing wanted takes を, not が.",
            {
              table:[
                ["Whose wish", "Pattern", "Example"],
                ["yours", "noun が ほしい", "私は新しいゲームがほしいです。(I want a new game.)"],
                ["someone else’s", "noun を ほしがっている", "弟は新しいゲームをほしがっています。(My brother wants a new game.)"],
                ["someone else’s, about an action", "person に + て-form + ほしがっている", "チェスカさんは[両親]{りょうしん}に[来]{き}てほしがっています。(Cheska wants her parents to come.)"]
              ]
            },
            "You can also report it: ～てほしいと言っています (says she wants …)."
          ]
        },
        {
          h:"Your turn 1",
          body:[
            "Write each wish with ～てほしい or ～ないでほしい.",
            {
              ol:[
                "You want your older sister to go to bed earlier. (姉 / 早く[寝]{ね}る)",
                "You don’t want your roommate to do laundry late at night. (ルームメイト / [夜]{よる}[遅]{おそ}く[洗濯]{せんたく}する)",
                "You want the rain to stop. (雨 / やむ)",
                "You want your parents to come to Japan. ([両親]{りょうしん} / 日本に[来]{く}る)"
              ]
            },
            "The answers are at the start of the next part."
          ]
        },
        {
          h:"～てほしい is a wish, not a request",
          body:[
            "**Answers to Your turn 1.** 1 姉に早く[寝]{ね}てほしい（です）。 2 ルームメイトに[夜]{よる}[遅]{おそ}く[洗濯]{せんたく}しないでほしい（です）。 3 雨がやんでほしい（です）。 4 [両親]{りょうしん}に日本に[来]{き}てほしい（です）。 People take に; the rain takes が. For [来]{く}る the て-form is [来]{き}て.",
            "～てほしいです tells someone what you want. Said directly to the person who has to act, it can sound like a demand, especially to a teacher, a customer or a boss. To **ask** politely, use the request forms from Unit 6, Lesson 9, on favors (Codex: {{giving-and-receiving}}):",
            {
              table:[
                ["Situation", "Natural choice"],
                ["to a friend", "ちょっと[手伝]{てつだ}ってくれない？"],
                ["polite", "[手伝]{てつだ}っていただけませんか。"],
                ["very polite, formal", "[確認]{かくにん}していただきたいのですが…"]
              ]
            }
          ]
        },
        {
          h:"Asking gently",
          body:[
            "The last row, ～ていただきたい, is the humble partner of ～てほしい; with のですが it becomes a soft, indirect request. Among friends and family, ～てほしいんだけど… is a common, gentle way to ask: ちょっと[手伝]{てつだ}ってほしいんだけど (I’d like you to help a bit, if that’s OK).",
            {
              tip:"～てほしい is perfect for talking **about** people to someone else, and for wishes that can’t be requests at all: [両親]{りょうしん}には[長生]{ながい}きしてほしい (I want my parents to live long)."
            }
          ]
        },
        {
          h:"～ばいい: all you need to do",
          body:[
            "[[ba-ii|～ばいい]] is the ば-form ([[conditional-ba]], Unit 6, Lesson 5) + いい: literally “if you do X, it’s good”. It has two everyday jobs and a useful extension.",
            {
              table:[
                ["Use", "Example", "Meaning"],
                ["“all you need to do”, advice", "分からないときは、先生に聞けばいいですよ。", "If you don’t understand, just ask the teacher."],
                ["asking what to do", "この紙に名前を書けばいいですか。", "Do I just write my name on this form?"],
                ["a hope", "[明日]{あした}、[晴]{は}れればいいなあ。", "I hope it’s sunny tomorrow."],
                ["a wish against reality, or a complaint: ～ばいいのに", "もっと早く[寝]{ね}ればいいのに。", "You should just go to bed earlier, honestly."]
              ]
            },
            "You met the advice question どうすればいいですか in Unit 6, Lesson 5. ～ばいい in answers works the same way: it suggests that one easy step is enough."
          ]
        },
        {
          h:"Hopes for others, and wishes against reality",
          body:[
            "For **hopes about other people**, Japanese very often uses と instead of ば: 早く元気になるといいですね (I hope you get well soon), 試験、[合格]{ごうかく}するといいね (I hope you pass). ～たらいい is also common. These overlap a lot; ～といいですね is the most usual when wishing someone well.",
            "**～ばいいのに** adds のに (“even though”, Unit 7, Lesson 13, [[noni]]): it wishes for something that isn’t so. About yourself it is a wish: 私にも兄弟がいればいいのに (I wish I had brothers and sisters). Said about the listener it often sounds like a mild complaint, so use it with care.",
            "The past version is the regret you met in Unit 6, Lesson 5: もっと早く出ればよかった (I should have left earlier)."
          ]
        },
        {
          h:"Your turn 2",
          body:[
            "Make the ば-form + いい (or と + いい for number 4).",
            {
              ol:[
                "Advice: ここを[押]{お}す (just press here)",
                "Asking: どこで[降]{お}りる (where should I get off?)",
                "A hope: [明日]{あした}[晴]{は}れる (I hope it’s sunny tomorrow)",
                "Wishing a friend well: [試験]{しけん}に[合格]{ごうかく}する (I hope you pass)"
              ]
            },
            "The answers are at the start of the next part."
          ]
        },
        {
          h:"Wish, request, advice or hope?",
          body:[
            "**Answers to Your turn 2.** 1 ここを[押]{お}せばいいですよ。 2 どこで[降]{お}りればいいですか。 3 [明日]{あした}[晴]{は}れればいいなあ。 4 [試験]{しけん}に[合格]{ごうかく}するといいですね。 Godan verbs change the last sound to the え row + ば ([押]{お}す → [押]{お}せば); ichidan verbs swap る for れば ([降]{お}りる → [降]{お}りれば).",
            {
              table:[
                ["You want to…", "Use", "Example"],
                ["say what you want someone to do", "～てほしい", "もっと休んでほしい。"],
                ["ask someone politely", "～ていただけませんか", "[確認]{かくにん}していただけませんか。"],
                ["say one easy step is enough", "～ばいい", "ここを[押]{お}せばいいですよ。"],
                ["wish someone well", "～といいですね", "[合格]{ごうかく}するといいですね。"],
                ["wish things were different", "～ばいいのに", "駅がもっと近ければいいのに。"]
              ]
            }
          ]
        },
        {
          h:"Your turn 3",
          body:[
            "What would you say? Write one sentence for each situation.",
            {
              ol:[
                "Ask your teacher politely to check your essay. ([作文]{さくぶん}を見る)",
                "A new resident asks how to pay the rent. Tell her it’s enough to ask Mrs. Satō. (さとうさんに聞く)",
                "Your friend leaves on a trip tomorrow. Wish her a good time. ([旅行]{りょこう}が楽しい)"
              ]
            },
            "The answers are at the start of the next part."
          ]
        },
        {
          h:"Checking your choices",
          body:[
            "**Answers to Your turn 3.** 1 [作文]{さくぶん}を見ていただけませんか。 (A request, not ～てほしいです.) 2 さとうさんに聞けばいいですよ。 3 [旅行]{りょこう}、楽しいといいですね。 (い-adjectives work with といい too.)",
            "Check yours. To ask someone to do something, use a request form. ～てほしい states your own wish. ～ばいい gives an easy step or a hope, and ～といいですね is the usual good wish for someone else."
          ]
        },
        {
          h:"Common mistakes",
          body:[
            {
              table:[
                ["✗ Mistake", "✓ Correct", "Why"],
                ["おとうとはあたらしいゲームがほしいです", "弟は新しいゲームをほしがっています", "For a third person, use ほしがっている, and the thing wanted takes を."],
                ["せんせい、かくにんしてほしいです (as a request)", "先生、[確認]{かくにん}していただけませんか", "～てほしい states your wish; to ask, use a request form."],
                ["ともだちにてつだうほしい", "[友達]{ともだち}に[手伝]{てつだ}ってほしい", "ほしい follows the て-form."],
                ["ここをおすばいい", "ここを[押]{お}せばいい", "Make the ば-form first: [押]{お}す → [押]{お}せば."]
              ]
            },
            "The mistakes are written in hiragana so that you don’t learn a wrong form with kanji. The full comparison is in {{wishes-and-causes}}."
          ]
        },
        {h:"Key words", body:[{terms:["te-hoshii", "ba-ii"]}]}
      ],
      try:[
        {
          id:"e3u9-l4-x14",
          after:1,
          type:"mcq",
          say:"弟に早く帰ってきてほしいです。",
          q:"Listen. Who should come home early?",
          options:[
            {
              t:"The speaker’s younger brother",
              ok:true,
              why:"弟に + ～てほしい: the person who should act takes に. The speaker wants the brother to come home early."
            },
            {t:"The speaker", why:"Wanting to go home yourself would be 帰りたい. ～てほしい is about someone else."},
            {t:"The speaker’s older brother", why:"弟 is a younger brother. An older brother is 兄."},
            {t:"Nobody: the brother is already home", why:"The speaker wants him to come home, so he isn’t home yet."}
          ],
          why:"You heard: [弟]{おとうと}に[早]{はや}く[帰]{かえ}ってきてほしいです。 (I want my younger brother to come home early.)",
          book:"In the app you hear: 弟に早く帰ってきてほしいです。(おとうとにはやくかえってきてほしいです。) Who should come home early?"
        },
        {
          id:"e3u9-l4-x1",
          after:1,
          type:"mcq",
          q:"Your roommate plays loud music late at night. In a calm talk, you say: “I’d like you not to play music late at night.” Which sentence says that?",
          options:[
            {t:"夜[遅]{おそ}くに音楽をかけないでほしいです。", ok:true, why:"ない-form + でほしい: you want the other person not to do something."},
            {t:"夜[遅]{おそ}くに音楽をかけたくないです。", why:"～たくない is about yourself: “I don’t want to play music.” The person playing it is your roommate."},
            {
              t:"夜[遅]{おそ}くに音楽がほしくないです。",
              why:"Noun + がほしい is about wanting a thing. This says “I don’t want music”, not what you want your roommate to do."
            },
            {t:"夜[遅]{おそ}くに音楽をかけないでほしがっています。", why:"～てほしがっている describes a third person’s wish. For your own wish, use ～てほしい."}
          ]
        },
        {
          id:"e3u9-l4-x8",
          after:1,
          type:"type",
          hint2:"The て-form of 食べる: drop る and add て.",
          q:"Megumi wants Sōta to eat more vegetables. Type the missing form of 食べる: 「そうた、もっと[野菜]{やさい}を（　）ほしいな。」",
          answer:"たべて",
          accept:["食べて"],
          wrongs:[
            {v:"たべたい", why:"～たい is for what you want to do yourself. To want someone else to do something, use the て-form + ほしい."},
            {v:"たべる", why:"ほしい joins the て-form here: 食べてほしい."}
          ],
          why:"To want someone else to do something, use the て-form + ほしい: もっと[野菜]{やさい}を食べてほしい, “I want you to eat more vegetables”.",
          hint:"Wanting someone else to act: the て-form + ほしい.",
          book:"Write the missing form of 食べる: そうた、もっと野菜（やさい）を（　）ほしいな。(Megumi wants Sōta to eat more vegetables.)"
        },
        {
          id:"e3u9-l4-x12",
          after:5,
          type:"type",
          hint2:"Three parts: ない + で + ほしい.",
          q:"A sign at the library asks people not to talk loudly, and Cheska agrees with it. Type the missing words: 「[図書館]{としょかん}では、大きい[声]{こえ}で話さ（　）。」 (“I’d like people not to talk loudly in the library.”)",
          answer:["ないでほしい", "ないでほしいです"],
          hint:"The ない-form is already started: 話さ… Add ない, then でほしい.",
          wrongs:[
            {v:"なくてほしい", why:"For “I don’t want you to”, ない + で + ほしい: 話さないでほしい."},
            {v:"たくない", why:"～たくない is about yourself (“I don’t want to talk”). Cheska means other people: ～ないでほしい."},
            {v:"ないでください", why:"～ないでください is a request to the listener. Cheska is stating a wish about people in general: ～ないでほしい."}
          ],
          why:"ない-form + でほしい: you want others not to do something. 話さないでほしい, “I’d like people not to talk”.",
          book:"Write the missing words: 図書館では、大きい声で話さ（　）。(I’d like people not to talk loudly in the library.)"
        },
        {
          id:"e3u9-l4-x5",
          after:5,
          type:"mcq",
          q:"You need your manager to check a document. Which is the most polite and safest way to ask?",
          options:[
            {
              t:"この[書類]{しょるい}を[確認]{かくにん}していただけませんか。",
              ok:true,
              why:"～ていただけませんか is a polite request from Unit 6, Lesson 9, and suitable for a manager."
            },
            {
              t:"この[書類]{しょるい}を[確認]{かくにん}してほしいです。",
              why:"～てほしいです states your wish directly. To a manager it can sound like a demand rather than a request."
            },
            {
              t:"この[書類]{しょるい}を[確認]{かくにん}したいです。",
              why:"～たい is about yourself: “I want to check this document.” Your manager is the one who should check it."
            },
            {t:"この[書類]{しょるい}を[確認]{かくにん}してほしがっています。", why:"～てほしがっている describes a third person’s wish, not your own request."}
          ]
        },
        {
          id:"e3u9-l4-x13",
          after:7,
          type:"mcq",
          say:"明日、晴れればいいなあ。",
          q:"Listen. What is the speaker doing?",
          options:[
            {t:"Hoping for good weather tomorrow", ok:true, why:"～ばいいなあ is a hope: “I hope it’s sunny tomorrow.”"},
            {t:"Regretting yesterday’s weather", why:"Regret would be ～ばよかった. You heard ～ばいいなあ, about tomorrow."},
            {
              t:"Telling someone what to do tomorrow",
              why:"Advice would be addressed to someone, often with ですよ. なあ is the speaker talking to themselves."
            },
            {t:"Asking whether it will be sunny", why:"This is not a question. なあ shows a hope or a feeling."}
          ],
          why:"You heard: [明日]{あした}、[晴]{は}れればいいなあ。 (I hope it’s sunny tomorrow.)",
          book:"In the app you hear: 明日、晴れればいいなあ。(あした、はれればいいなあ。) What is the speaker doing?"
        },
        {
          id:"e3u9-l4-x3",
          after:7,
          type:"match",
          q:"Match each sentence with what the speaker is doing.",
          pairs:[
            ["分からなければ、聞けばいいですよ。", "giving advice: that’s all you need to do", "～ばいい: one easy step is enough."],
            ["[明日]{あした}、[晴]{は}れればいいなあ。", "hoping for something in the future", "～ばいい + なあ: a hope."],
            ["もっと早く言えばよかった。", "regretting something in the past", "～ばよかった: “I should have…”"],
            ["もっと早く言えばいいのに。", "wishing things were different, with a mild complaint", "～ばいいのに: wishing for what isn’t so."],
            ["どうすればいいですか。", "asking what to do", "The advice question from Unit 6, Lesson 5."]
          ]
        },
        {
          id:"e3u9-l4-x11",
          after:9,
          type:"type",
          hint2:"Two parts after 出せ: ば + いい.",
          q:"Rodrigo has filled in a form at the city office. He asks where to hand it in: 「この[書類]{しょるい}は、どこに出せ（　）ですか。」 Type the missing words.",
          answer:["ばいい", "ばよい"],
          hint:"Asking what you should do: ば-form + いい + ですか. The ば-form is started for you: 出せ…",
          wrongs:[
            {v:"ばよかった", why:"～ばよかった is regret about the past. Rodrigo is asking what to do now: ～ばいいですか."},
            {v:"てほしい", why:"ほしい follows a て-form (出して), and Rodrigo isn’t wishing for something; he is asking what to do."},
            {v:"るべき", why:"べき follows the dictionary form (出すべき), and it sounds stiff in a question like this. Asking what to do is ～ばいいですか."}
          ],
          why:"～ばいいですか asks what you should do: どこに出せばいいですか, “Where should I hand this in?”",
          book:"Write the missing words: この書類（しょるい）は、どこに出せ（　）ですか。(Where should I hand this form in?)"
        }
      ],
      apply:{
        intro:"These patterns are about people and feelings, so they are best practiced with your own life. Keep your notes for yourself.",
        tasks:[
          {
            t:"Wishes for people you care about",
            how:[
              "Write three kind wishes about people in your life with ～てほしい.",
              "Write two hopes for a friend with ～といいですね, such as for an exam, a trip or a new job.",
              "Write one ～ばいいのに about your town or your life.",
              "Model: 家族にはいつも元気でいてほしい。[友達]{ともだち}にもっと[連絡]{れんらく}してほしい。新しい仕事が楽しいといいですね。駅がもっと近ければいいのに。",
              "Check yours. The person who should act takes に, and ほしい follows the て-form. Use ～といいですね for good wishes and ～ばいいのに for things that are not so."
            ],
            write:"～てほしい… ～といいですね… ～ばいいのに…"
          },
          {
            t:"Give easy advice",
            how:[
              "A new person in your town asks you three questions (where to buy cheap food, how to get to the station, where to throw away batteries). Answer each with ～ばいいですよ.",
              "Model: 駅前のスーパーに行けばいいですよ。[三番]{さんばん}のバスに[乗]{の}ればいいですよ。[市]{し}の[窓口]{まどぐち}に聞けばいいですよ。",
              "Check yours. Each verb is in the ば-form: the え row + ば for godan verbs, れば for ichidan verbs, すれば for する and [来]{く}れば for [来]{く}る."
            ],
            write:"～ばいいですよ。"
          }
        ],
        proof:"Six wishes and hopes, and three pieces of easy advice with ～ばいい."
      }
    },
    {
      id:"e3u9-l9",
      title:"Thanks to, because of, the more: おかげで, せいで and ～ば～ほど",
      minutes:55,
      read:[
        {
          book:"taekim",
          where:"Special Expressions, “Expressing Amounts”, section “Using 「ほど」 to express the extent of something”",
          note:"Includes ～ば～ほど with verbs and い-adjectives, and the rare な-adjective form with なら."
        }
      ],
      hook:{
        q:"A friend “helped” Kaito decorate a cake, and it collapsed. Kaito says, half-laughing: 「[君]{きみ}のおかげで、[全部]{ぜんぶ}だめになったよ。」 How does this sound?",
        options:["Sincerely grateful", "Sarcastic: a playful complaint", "Neutral: he is just stating the cause", "An apology"],
        answer:1,
        reveal:"**Sarcastic.** おかげで usually means “thanks to”, for good results, so “gratitude” is the natural first guess. With a bad result, though, it turns ironic: “thanks a lot for that”. A Japan Foundation teaching column describes this ironic おかげで as half-joking, while せいで, the word for openly blaming a cause, is a stronger criticism. This lesson covers both, plus ～せいか (perhaps because) and “the more…, the more…” (～ば～ほど)."
      },
      goals:[
        "Credit a cause for a good result with おかげで, and blame a cause with せいで (and guess at one with せいか)",
        "Choose between から, ので, ために, おかげで and せいで for causes",
        "Say “the more…, the more…” with ～ば～ほど, for verbs and adjectives"
      ],
      learn:[
        {
          h:"Credit: ～おかげで",
          body:[
            "[[okage-de|～おかげで]] means “thanks to”. It gives a cause and shows that you are grateful for the good result. The word おかげ originally meant divine grace or protection, which is why it carries a feeling of thanks.",
            {
              table:[
                ["Before おかげで", "Form", "Example"],
                ["noun", "の", "先生のおかげで"],
                ["verb", "plain form", "[薬]{くすり}を飲んだおかげで"],
                ["い-adjective", "plain form", "駅が近いおかげで"],
                ["な-adjective", "な", "[静]{しず}かなおかげで"]
              ]
            }
          ]
        },
        {
          h:"おかげで in sentences, and おかげさまで",
          body:[
            {
              ex:"先生のおかげで、試験に[合格]{ごうかく}できました。\nThanks to my teacher, I was able to pass the exam.\n\n[薬]{くすり}を飲んだおかげで、[熱]{ねつ}が下がりました。\nThanks to the medicine, my fever went down.\n\n駅が近いおかげで、[通勤]{つうきん}が楽です。\nThanks to the station being close, my commute is easy.\n\n[合格]{ごうかく}できたのは、先生のおかげです。\nIt’s thanks to my teacher that I passed.",
              label:"おかげで"
            },
            "**おかげさまで** is a set phrase. When someone asks お元気ですか, answering はい、おかげさまで (Yes, thank you) politely thanks them for their concern, even if they did nothing in particular. It is used for good news about yourself: おかげさまで、[無事]{ぶじ}に[卒業]{そつぎょう}できました."
          ]
        },
        {
          h:"Blame: ～せいで, and ～せいか",
          body:[
            "[[sei-de|～せいで]] means “because of”, for a **bad** result, and it puts the blame on the cause. It attaches exactly like おかげで: noun + の, plain forms, な-adjective + な.",
            {
              ex:"[雪]{ゆき}のせいで、電車が[遅]{おく}れました。\nThe train was late because of the snow.\n\n[寝]{ね}る前にコーヒーを飲んだせいで、ゆうべは[眠]{ねむ}れませんでした。\nBecause I drank coffee before bed, I couldn’t sleep last night.\n\n私のせいで、チームが[負]{ま}けてしまいました。\nThe team lost because of me.",
              label:"せいで"
            },
            "The second and third examples show that you can blame yourself, too; the Japan Foundation’s teaching notes give self-criticism as a normal use of せいで. The noun せい also appears in ～のせいにする, “blame it on”: 人のせいにしないでください (Don’t blame other people).",
            "**～せいか** (“perhaps because”) is softer: you suspect a cause but aren’t sure. [疲]{つか}れているせいか、[最近]{さいきん}よく[頭]{あたま}が[痛]{いた}くなる (Maybe because I’m tired, I often get headaches lately)."
          ]
        },
        {
          h:"Your turn 1",
          body:[
            "Join each cause to its result with おかげで or せいで. Watch the form before it: noun + の, or a plain verb.",
            {ol:["[先輩]{せんぱい}のアドバイス → うまくいきました。", "台風 → 電車が止まりました。", "毎日歩いた → 元気になりました。", "[寝坊]{ねぼう}した → [授業]{じゅぎょう}に[遅]{おく}れました。"]},
            "The answers are at the start of the next part."
          ]
        },
        {
          h:"Choosing a word for “because”",
          body:[
            "**Answers to Your turn 1.** 1 [先輩]{せんぱい}のアドバイスのおかげで、うまくいきました。 2 台風のせいで、電車が止まりました。 3 毎日歩いたおかげで、元気になりました。 4 [寝坊]{ねぼう}したせいで、[授業]{じゅぎょう}に[遅]{おく}れました。 Nouns take の; verbs go straight before おかげで and せいで.",
            "Japanese has several ways to give a cause. They differ in how the speaker feels about the result.",
            {
              fig:"<svg viewBox=\"0 0 340 300\"><defs><marker id=\"e3u9a5\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path class=\"d-inkf\" d=\"M0 0L10 5L0 10z\"/></marker><marker id=\"e3u9a6\" viewBox=\"0 0 10 10\" refX=\"1\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path class=\"d-inkf\" d=\"M10 0L0 5L10 10z\"/></marker></defs><text x=\"170\" y=\"22\" text-anchor=\"middle\">How do you feel about the result?</text><path class=\"d-ink\" d=\"M24 60H316\" stroke-width=\"2\" marker-start=\"url(#e3u9a6)\" marker-end=\"url(#e3u9a5)\"/><text class=\"s\" x=\"24\" y=\"48\">bad result</text><text class=\"s\" x=\"316\" y=\"48\" text-anchor=\"end\">good result</text><text class=\"s\" x=\"170\" y=\"48\" text-anchor=\"middle\">no feeling</text><rect class=\"d-rose\" x=\"10\" y=\"78\" width=\"100\" height=\"72\" rx=\"8\" stroke-width=\"2\"/><text x=\"60\" y=\"106\" text-anchor=\"middle\">せいで</text><text class=\"s\" x=\"60\" y=\"126\" text-anchor=\"middle\">blame</text><text class=\"s\" x=\"60\" y=\"142\" text-anchor=\"middle\">せいか: maybe</text><rect class=\"d-panel\" x=\"120\" y=\"78\" width=\"100\" height=\"72\" rx=\"8\" stroke-width=\"1.5\"/><text x=\"170\" y=\"104\" text-anchor=\"middle\">から・ので</text><text class=\"s\" x=\"170\" y=\"124\" text-anchor=\"middle\">neutral</text><text class=\"s\" x=\"170\" y=\"140\" text-anchor=\"middle\">ために: formal</text><rect class=\"d-sage\" x=\"230\" y=\"78\" width=\"100\" height=\"72\" rx=\"8\" stroke-width=\"2\"/><text x=\"280\" y=\"106\" text-anchor=\"middle\">おかげで</text><text class=\"s\" x=\"280\" y=\"126\" text-anchor=\"middle\">thanks</text><rect class=\"d-gold\" x=\"10\" y=\"176\" width=\"320\" height=\"104\" rx=\"8\" stroke-width=\"2\"/><text x=\"24\" y=\"202\">おかげで + a bad result</text><text class=\"s\" x=\"24\" y=\"224\">sarcastic, half-joking:</text><text class=\"s\" x=\"24\" y=\"242\">きみの おかげで ぜんぶ だめに なった</text><text class=\"s\" x=\"24\" y=\"262\">milder than せいで</text><path class=\"d-ink\" d=\"M280 150C280 170 200 170 170 176\" stroke-width=\"1.5\" fill=\"none\" marker-end=\"url(#e3u9a5)\"/></svg>",
              alt:"A scale from bad result to good result. On the bad side, せいで: blame; せいか: maybe. In the middle, から and ので: neutral; ために: formal. On the good side, おかげで: thanks. Below, an arrow from おかげで to a box: おかげで with a bad result is sarcastic or half-joking, as in きみの おかげで ぜんぶ だめに なった, and milder than せいで.",
              cap:"から and ので give a cause with no feeling attached. おかげで and せいで always add the speaker’s evaluation: thanks or blame."
            }
          ]
        },
        {
          h:"Neutral, thanks or blame",
          body:[
            {
              table:[
                ["Word", "Feeling", "Example"],
                ["から, ので", "neutral", "[雪]{ゆき}が[降]{ふ}ったので、電車が[遅]{おく}れました。"],
                ["ために", "neutral, formal (news, notices)", "[大雪]{おおゆき}のために、電車が[遅]{おく}れています。"],
                ["おかげで", "good result, thanks", "先生のおかげで[合格]{ごうかく}できました。"],
                ["せいで", "bad result, blame", "[雪]{ゆき}のせいで電車が[遅]{おく}れました。"]
              ]
            },
            "から and ので are the neutral words from Units 3 and 5 (～ので is Unit 5, Lesson 12). ために as a cause is the formal ため you met in Lesson 1.",
            "Choose by the result and your attitude. If you don’t want to blame or thank anyone, ので is always safe. Using おかげで for a plainly bad result, without a joking tone, sounds strange: ✗ 台風のおかげで、家が[壊]{こわ}れました (unless you mean it sarcastically)."
          ]
        },
        {
          h:"The more…, the more…: ～ば～ほど",
          body:[
            "[[ba-hodo|～ば～ほど]] says that as one thing increases, so does another. Say the word twice: first in the ば-form, then in its plain form + ほど.",
            {
              table:[
                ["Word type", "Pattern", "Example"],
                ["verb", "ば-form + dictionary form + ほど", "[練習]{れんしゅう}すればするほど"],
                ["い-adjective", "～ければ + ～いほど", "新しければ新しいほど"],
                ["な-adjective", "～なら + ～なほど (less common)", "[静]{しず}かなら[静]{しず}かなほど"],
                ["な-adjective or noun, formal", "～であればあるほど", "有名であればあるほど"]
              ]
            }
          ]
        },
        {
          h:"～ば～ほど in sentences",
          body:[
            {
              ex:"日本語は、勉強すればするほど[面白]{おもしろ}くなります。\nThe more you study Japanese, the more interesting it gets.\n\n[野菜]{やさい}は、新しければ新しいほどおいしい。\nThe fresher vegetables are, the better they taste.\n\n考えれば考えるほど、分からなくなりました。\nThe more I thought about it, the less I understood.\n\n話は[短]{みじか}ければ[短]{みじか}いほどいい。\nThe shorter a speech is, the better.",
              label:"ば～ほど"
            }
          ]
        },
        {
          h:"Your turn 2",
          body:[
            "Make the ～ば～ほど form of each word.",
            {ol:["食べる", "安い", "考える", "[便利]{べんり} (formal: ～であればあるほど)"]},
            "The answers are at the start of the next part."
          ]
        },
        {
          h:"Shorter forms and variants",
          body:[
            "**Answers to Your turn 2.** 1 食べれば食べるほど. 2 安ければ安いほど. 3 考えれば考えるほど. 4 [便利]{べんり}であればあるほど (or [便利]{べんり}なら[便利]{べんり}なほど, less common). The second word is always in its plain, non-past form.",
            "The first part can be dropped, leaving just ～ほど: 考えるほど分からなくなる means the same as the full pattern. You may also hear ～たら～ほど (歩いたら歩くほど), which Tae Kim mentions as a possible variant for verbs; ば is the usual textbook form.",
            "ほど on its own is also a word for degree (“to the extent that”, “as… as”); Unit 10 covers it with くらい ([[hodo-kurai]])."
          ]
        },
        {
          h:"Your turn 3",
          body:[
            "Write three sentences about your own life: one that thanks someone or something with おかげで, one that blames something with せいで (yourself is fine), and one with ～ば～ほど about learning Japanese.",
            "A model answer is at the start of the next part."
          ]
        },
        {
          h:"Checking your sentences",
          body:[
            "**A model answer for Your turn 3.** ルームメイトのおかげで、日本の[料理]{りょうり}が作れるようになりました。[昨日]{きのう}、[遅]{おそ}くまでゲームをしたせいで、[今日]{きょう}は[眠]{ねむ}いです。漢字は、[練習]{れんしゅう}すればするほど[面白]{おもしろ}くなります。",
            "Check yours. おかげで goes with a good result, and せいで with a bad one. Nouns take の before both. In ～ば～ほど, the ば-form comes first, then the plain form + ほど."
          ]
        },
        {
          h:"Common mistakes",
          body:[
            {
              table:[
                ["✗ Mistake", "✓ Correct", "Why"],
                ["あめのおかげで、しあいがちゅうしになってざんねんです", "雨のせいで、[試合]{しあい}が中止になって[残念]{ざんねん}です", "A bad result you regret: せいで (or neutral ので)."],
                ["せんせいおかげで", "先生のおかげで", "Nouns take の."],
                ["たかいほどたかければ", "高ければ高いほど", "The ば-form comes first, then ほど."],
                ["れんしゅうすればしたほど", "[練習]{れんしゅう}すればするほど", "The second verb is in the dictionary form."]
              ]
            },
            "The mistakes are written in hiragana so that you don’t learn a wrong form with kanji. The full comparison is in {{wishes-and-causes}}."
          ]
        },
        {h:"Key words", body:[{terms:["okage-de", "sei-de", "ba-hodo"]}]}
      ],
      try:[
        {
          id:"e3u9-l4-x9",
          after:2,
          type:"type",
          hint2:"Four kana. It thanks a cause for a good result.",
          q:"Type the missing word: 「よく[寝]{ね}た（　）、[風邪]{かぜ}が[治]{なお}りました。」 (“Thanks to a good sleep, my cold got better.”)",
          answer:"おかげで",
          wrongs:[{v:"せいで", why:"せいで blames a cause for a bad result. Getting better is good news, so おかげで."}],
          why:"おかげで credits a cause for a good result. After a verb it takes the plain form: よく[寝]{ね}たおかげで.",
          hint:"Getting better is a good result.",
          book:"Write the missing word: よく寝（ね）た（　）、風邪（かぜ）が治（なお）りました。(Thanks to a good sleep, my cold got better.)"
        },
        {
          id:"e3u9-l4-x7",
          after:2,
          type:"mcq",
          q:"Yến says: 「[疲]{つか}れているせいか、[最近]{さいきん}よく[頭]{あたま}が[痛]{いた}くなる。」 What does she mean?",
          options:[
            {
              t:"Maybe because she’s tired, she often gets headaches lately.",
              ok:true,
              why:"～せいか gives a cause the speaker suspects but isn’t sure of."
            },
            {
              t:"Thanks to being tired, she often gets headaches lately.",
              why:"“Thanks to” is おかげで. せいか points to a cause of a bad result, with doubt."
            },
            {t:"She gets headaches so that she can rest.", why:"A purpose would use ように or ために. せいか gives a cause."},
            {
              t:"She is definitely tired because of her headaches.",
              why:"The cause is tiredness, not the headaches, and か adds doubt: “perhaps because”."
            }
          ]
        },
        {
          id:"e3u9-l9-x11",
          after:2,
          type:"mcq",
          say:"雪のせいで、電車が遅れました。",
          q:"Listen. How does the speaker feel about the cause?",
          options:[
            {t:"They blame the snow for the delay.", ok:true, why:"せいで gives the cause of a bad result and puts the blame on it."},
            {t:"They are grateful for the snow.", why:"Thanks would be おかげで. You heard せいで."},
            {t:"They have no feeling about it either way.", why:"A neutral cause would be ので or から. せいで adds blame."},
            {t:"They aren’t sure the snow was the cause.", why:"A guess would be せいか. You heard せいで."}
          ],
          why:"You heard: [雪]{ゆき}のせいで、[電車]{でんしゃ}が[遅]{おく}れました。 (The train was late because of the snow.)",
          book:"In the app you hear: 雪のせいで、電車が遅れました。(ゆきのせいで、でんしゃがおくれました。) How does the speaker feel about the cause?"
        },
        {
          id:"e3u9-l4-x2",
          after:5,
          type:"sort",
          q:"おかげで or せいで? Look at the result in each sentence.",
          buckets:["おかげで", "せいで"],
          items:[
            {t:"先生が[手伝]{てつだ}ってくれた（　）、レポートが早く終わりました。", b:0, why:"A good result, with thanks to the teacher: おかげで."},
            {t:"毎日[練習]{れんしゅう}した（　）、[上手]{じょうず}になりました。", b:0, why:"A good result of your own effort: おかげで."},
            {t:"新しいエアコンの（　）、夏も[快適]{かいてき}です。", b:0, why:"A good result: おかげで."},
            {t:"台風の（　）、[飛行機]{ひこうき}が[欠航]{けっこう}になりました。", b:1, why:"A bad result, blamed on the typhoon: せいで."},
            {t:"夜[遅]{おそ}くまでゲームをした（　）、[授業]{じゅぎょう}中に[眠]{ねむ}くなりました。", b:1, why:"A bad result you blame on yourself: せいで."},
            {t:"[隣]{となり}の工事の（　）、ゆうべは[眠]{ねむ}れませんでした。", b:1, why:"A bad result blamed on the building work: せいで."}
          ]
        },
        {
          id:"e3u9-l9-x13",
          after:5,
          type:"type",
          hint2:"Three kana. It blames a cause for a bad result.",
          q:"Aoi had to cancel her trip, and she is disappointed. Type the missing words: 「台風の（　）、[旅行]{りょこう}に行けませんでした。」 (“I couldn’t go on my trip because of the typhoon.”)",
          answer:"せいで",
          hint:"A bad result, and Aoi blames the cause.",
          wrongs:[
            {v:"おかげで", why:"おかげで credits a cause for a good result. With a bad result it sounds sarcastic. Aoi is simply disappointed: せいで."},
            {v:"ので", why:"ので doesn’t follow a noun + の like this (台風なので would be needed), and it is neutral. For blame, use 台風のせいで."},
            {v:"せいか", why:"せいか means “perhaps because”. Aoi knows the typhoon was the cause: せいで."}
          ],
          why:"Noun + のせいで: the cause of a bad result, with blame. 台風のせいで、[旅行]{りょこう}に行けませんでした.",
          book:"Write the missing words: 台風の（　）、旅行（りょこう）に行けませんでした。(I couldn’t go on my trip because of the typhoon.)"
        },
        {
          id:"e3u9-l4-x4",
          after:7,
          type:"mcq",
          q:"Fill the gap to say “The more you practice, the better you get.” 「[練習]{れんしゅう}（　）、[上手]{じょうず}になります。」",
          options:[
            {t:"すればするほど", ok:true, why:"The ば-form first (すれば), then the dictionary form + ほど (するほど)."},
            {t:"すればしたほど", why:"The second verb stays in the dictionary form: するほど."},
            {t:"するほどすれば", why:"The order is reversed. The ば-form comes first: すればするほど."},
            {t:"すれば[練習]{れんしゅう}ほど", why:"ほど follows a verb or adjective here, not the noun [練習]{れんしゅう}. Repeat the verb: すればするほど."}
          ]
        },
        {
          id:"e3u9-l4-x10",
          after:9,
          type:"type",
          hint2:"The same verb again, in the dictionary form: 読む.",
          q:"Type the missing word for “The more I read this book, the more interesting it gets”: 「この本は、読めば（　）ほど[面白]{おもしろ}い。」",
          answer:"よむ",
          accept:["読む"],
          wrongs:[
            {v:"よめば", why:"The ば-form comes only once. The second verb is the dictionary form: 読めば読むほど."},
            {v:"よんだ", why:"After the ば-form, repeat the verb in the dictionary form, not the past: 読めば読むほど."}
          ],
          why:"～ば～ほど: the ば-form, then the same verb in the dictionary form, then ほど: 読めば読むほど, “the more I read”.",
          hint:"Repeat the verb: first the ば-form, then the dictionary form.",
          book:"Write the missing word for “The more I read this book, the more interesting it gets”: この本は、読めば（　）ほど面白（おもしろ）い。"
        },
        {
          id:"e3u9-l9-x12",
          after:9,
          type:"type",
          hint2:"広い → drop い → 広 + ければ.",
          q:"Kaito is looking at apartments: “The bigger the room, the better.” Type the ば-form of 広い (big, spacious): 「[部屋]{へや}は（　）広いほどいい。」",
          answer:"ひろければ",
          accept:["広ければ"],
          hint:"い-adjectives: drop い, add ければ.",
          wrongs:[
            {v:"ひろいば", why:"The ば-form of an い-adjective is ～ければ: 広ければ."},
            {v:"ひろくて", why:"The pattern needs the ば-form first: 広ければ広いほど."},
            {v:"ひろかったら", why:"～ば～ほど uses the ば-form: 広ければ広いほど."}
          ],
          why:"い-adjective ば-form: 広い → 広ければ. Then the plain form + ほど: 広ければ広いほどいい, “the bigger, the better”.",
          book:"Write the ば-form of 広い (ひろい, big): 部屋は（　）広いほどいい。(The bigger the room, the better.)"
        },
        {
          id:"e3u9-l9-x14",
          after:9,
          type:"mcq",
          say:"練習すればするほど、上手になります。",
          q:"Listen. What does the speaker say about practice?",
          options:[
            {t:"The more you practice, the better you get.", ok:true, why:"～ば～ほど: as one thing grows, so does the other."},
            {t:"You only need to practice once.", why:"“All you need to do” would be ～ばいい. You heard すればするほど."},
            {t:"You should practice more.", why:"Advice would be ～たほうがいい or べき. This is a general statement."},
            {t:"Practice doesn’t help.", why:"[上手]{じょうず}になります: you get better."}
          ],
          why:"You heard: [練習]{れんしゅう}すればするほど、[上手]{じょうず}になります。 (The more you practice, the better you get.)",
          book:"In the app you hear: 練習すればするほど、上手になります。(れんしゅうすればするほど、じょうずになります。) What does the speaker say about practice?"
        },
        {
          id:"e3u9-l4-x6",
          after:12,
          type:"spot",
          q:"Cheska wrote a short diary entry. Tap each phrase that is **wrong**.",
          ask:"is wrong",
          parts:[
            "[今日]{きょう}は雨の",
            {t:"おかげで", flag:true, why:"The result (a canceled match) is bad, and Cheska is disappointed. Use せいで, or neutral ので: 雨のせいで."},
            "、[試合]{しあい}が中止になって[残念]{ざんねん}だった。でも、[友達]{ともだち}が電話をくれた",
            {t:"おかげで", flag:false, why:"Fine: a good result (feeling better) thanks to a friend."},
            "、元気が出た。[友達]{ともだち}には、また[試合]{しあい}を",
            {t:"見に[来]{き}てほしい", flag:false, why:"Fine: Cheska wants her friend to come and watch: ～てほしい."},
            "。[練習]{れんしゅう}は",
            {t:"するほどすれば", flag:true, why:"The order is reversed. The ば-form comes first, then the dictionary form + ほど: すればするほど."},
            "、[上手]{じょうず}になると思う。"
          ]
        }
      ],
      apply:{
        intro:"Thanks and blame make your Japanese sound warm and human. Keep your notes for yourself.",
        tasks:[
          {
            t:"A thank-you message",
            how:[
              "Think of someone who helped you recently.",
              "Write a short message of thanks in Japanese with ～のおかげで.",
              "Model: さとうさん、[先日]{せんじつ}はありがとうございました。さとうさんのおかげで、[区役所]{くやくしょ}の[手続]{てつづ}きが[無事]{ぶじ}に終わりました。[本当]{ほんとう}に[助]{たす}かりました。",
              "Check yours. Write the person + のおかげで, then a good result. End with a polite line such as ありがとうございました.",
              "You don’t have to send it, but if the person reads Japanese, it would make a lovely surprise."
            ],
            write:"～さんのおかげで…"
          },
          {
            t:"“The more…” slogans",
            how:[
              "Write three ～ば～ほど sentences about learning Japanese or a hobby, one with an い-adjective. Say them aloud.",
              "Model: 聞けば聞くほど、[耳]{みみ}が[慣]{な}れます。[単語]{たんご}は[短]{みじか}ければ[短]{みじか}いほど[覚]{おぼ}えやすい。",
              "Check yours. The ば-form comes first, then the same word in the plain form + ほど."
            ],
            write:"～ば～ほど…"
          }
        ],
        proof:"A thank-you message with おかげで and three ～ば～ほど sentences."
      }
    },
    {
      id:"e3u9-l5",
      title:"Compound particles (1): について and にたいして",
      minutes:50,
      hook:{
        q:"A neighbor tells Toby: 「[息子]{むすこ}に[対]{たい}して[説明]{せつめい}しました。」 What does she mean?",
        options:["“I explained it to my son”", "“I explained about my son”", "“I explained instead of my son”", "“My son explained it”"],
        answer:0,
        reveal:"**I explained it to my son.** に[対]{たい}して marks the person an action is aimed at: the son is the listener. “I explained about my son” would be [息子]{むすこ}について[説明]{せつめい}しました: there, the son is the topic. Both are compound particles, a particle plus a frozen verb, and they work like English prepositions. This lesson teaches these two; the next lesson adds three more."
      },
      goals:[
        "Recognize compound particles: に or と + a verb in its て-form, working like one particle",
        "Use について for the topic of talking, thinking and researching, and についての before a noun",
        "Use に[対]{たい}して for the target of an attitude or action, and ～のに[対]{たい}して for contrasts"
      ],
      learn:[
        {
          h:"Particles built from verbs",
          body:[
            {
              lead:"English uses prepositions like “about”, “toward”, “as” and “for”. Japanese often uses compound particles: に or と followed by the て-form of a verb, frozen into one unit."
            },
            "Linguists call these **compound particles** ([複合助詞]{ふくごうじょし}). They feel like single particles: you don’t conjugate the verb inside them, and most are written in kana. Here are the five every N3 learner needs. This lesson teaches the first two, について and に[対]{たい}して; the next lesson adds the other three.",
            {
              table:[
                ["Particle", "Built from", "Core meaning"],
                ["について", "に + つく (attach)", "about (a topic)"],
                ["に[対]{たい}して", "に + [対]{たい}する (face)", "toward, against; in contrast to"],
                ["として", "と + する", "as (a role or status)"],
                ["にとって", "に + とる (take)", "for, from the point of view of"],
                ["によって", "に + よる (depend on)", "depending on; by means of; because of; by"]
              ]
            },
            "Only に[対]{たい}して is normally written with a kanji. The others are written in kana, because the original verb meanings have faded."
          ]
        },
        {
          h:"Before a noun",
          body:[
            "Because they end in a て-form, these particles can’t go straight before a noun. Each has a noun-modifying form:",
            {
              table:[
                ["Particle", "Before a noun", "Example"],
                ["について", "についての", "[環境]{かんきょう}についての本 (a book about the environment)"],
                ["に[対]{たい}して", "に[対]{たい}する (or に[対]{たい}しての)", "子どもに[対]{たい}する[愛情]{あいじょう} (love for children)"]
              ]
            },
            "The next lesson gives the noun forms of the other three."
          ]
        },
        {
          h:"について: about",
          body:[
            "[[ni-tsuite|について]] marks the **topic or content** of talking, thinking, writing, asking, researching and learning.",
            {
              ex:"日本の[歴史]{れきし}について[調]{しら}べています。\nI’m researching Japanese history.\n\nこの問題について、どう思いますか。\nWhat do you think about this problem?\n\n[将来]{しょうらい}について、[両親]{りょうしん}と話しました。\nI talked with my parents about my future.\n\n[環境]{かんきょう}についての本を読みました。\nI read a book about the environment.",
              label:"について"
            },
            "について goes with verbs of speaking, thinking and knowing: 話す, 考える, [調]{しら}べる, 知る, 聞く, 書く. It doesn’t go with feelings like [好]{す}き or [嫌]{きら}い, which take が: 日本の音楽が[好]{す}きです, not ✗ 日本の音楽について[好]{す}きです."
          ]
        },
        {
          h:"Polite and formal relatives",
          body:[
            "In very polite speech and business emails, について becomes につきまして: [会議]{かいぎ}の[日程]{にってい}につきまして、ご[連絡]{れんらく}いたします (I’m writing regarding the meeting schedule). See {{keigo-system}} for more.",
            "Notices and reports often use a more formal relative, ～に[関]{かん}して (に[関]{かん}する before a noun): [事故]{じこ}に[関]{かん}して、[説明]{せつめい}がありました (There was an explanation regarding the accident). Unit 10 teaches it."
          ]
        },
        {
          h:"Your turn 1",
          body:[
            "Write each sentence in Japanese with について or についての.",
            {
              ol:[
                "I talked with my friends about the trip. ([旅行]{りょこう})",
                "I bought a book about Japanese history. ([歴史]{れきし})",
                "What do you think about this plan? ([計画]{けいかく})"
              ]
            },
            "The answers are at the start of the next part."
          ]
        },
        {
          h:"に[対]{たい}して: toward, against",
          body:[
            "**Answers to Your turn 1.** 1 [友達]{ともだち}と[旅行]{りょこう}について話しました。 2 日本の[歴史]{れきし}についての本を買いました。 3 この[計画]{けいかく}について、どう思いますか。 In 2, the particle comes before a noun (本), so it needs の.",
            "[[ni-taishite|に[対]{たい}して]] comes from [対]{たい}する, “to face”. It marks the **target** that an attitude, feeling or action is aimed at, often a person.",
            {
              ex:"先生に[対]{たい}して[失礼]{しつれい}なことを言ってはいけません。\nYou mustn’t say rude things to your teacher.\n\nお[客様]{きゃくさま}に[対]{たい}しては、[丁寧]{ていねい}な[言葉]{ことば}を使います。\nWith customers, we use polite language.\n\n新しい[規則]{きそく}に[対]{たい}して、[反対]{はんたい}の意見が多く出ています。\nMany objections have been raised to the new rules.",
              label:"にたいして: the target"
            },
            "It goes naturally with attitudes and reactions: 親切だ (kind), [厳]{きび}しい (strict), [失礼]{しつれい}だ (rude), [反対]{はんたい}する (oppose), [抗議]{こうぎ}する (protest), 答える (answer)."
          ]
        },
        {
          h:"～のに[対]{たい}して: whereas",
          body:[
            "**In contrast.** After a plain form + の, ～のに[対]{たい}して sets two facts against each other. This use is common in writing.",
            {ex:"兄は[背]{せ}が高いのに[対]{たい}して、弟は[低]{ひく}い。\nMy older brother is tall, whereas my younger brother is short.", label:"にたいして: whereas"},
            "Look at what comes before it. A noun + に[対]{たい}して is a target (先生に[対]{たい}して, toward the teacher). A plain form + のに[対]{たい}して is a contrast (高いのに[対]{たい}して, whereas it is high). Don’t confuse ～のに[対]{たい}して with the のに (“even though”) of Unit 7, Lesson 13: the に[対]{たい}して after it tells you which one it is."
          ]
        },
        {
          h:"Your turn 2",
          body:[
            "について or に[対]{たい}して? Write the particle for each gap.",
            {
              ol:[
                "日本の[文化]{ぶんか}（　）[調]{しら}べています。",
                "あの店員はお[客]{きゃく}さん（　）とても親切です。",
                "[将来]{しょうらい}（　）よく考えてください。",
                "新しいルール（　）、[反対]{はんたい}する人が多い。",
                "[昨日]{きのう}の[会議]{かいぎ}（　）[報告]{ほうこく}します。"
              ]
            },
            "The answers are at the start of the next part."
          ]
        },
        {
          h:"について or に[対]{たい}して?",
          body:[
            "**Answers to Your turn 2.** 1 について (research is about content). 2 に[対]{たい}して (kindness aimed at the customers). 3 について (thinking about a topic). 4 に[対]{たい}して (opposing a target). 5 について (a report on what happened).",
            "について gives the **content**; に[対]{たい}して gives the **target**. A well-known pair from Japanese usage guides makes the difference clear: [息子]{むすこ}について[説明]{せつめい}する is “explain about my son” (he is the content), while [息子]{むすこ}に[対]{たい}して[説明]{せつめい}する is “explain to my son” (he is the person you are explaining to).",
            "With a few verbs, such as 答える, both are possible with a small difference: [生徒]{せいと}の[疑問]{ぎもん}について答える (answer on the content of the students’ questions) and [生徒]{せいと}の[疑問]{ぎもん}に[対]{たい}して答える (answer in response to the questions). With research verbs only について works: ✗ [歴史]{れきし}に[対]{たい}して[調]{しら}べる."
          ]
        },
        {
          h:"Your turn 3",
          body:[
            "Write two contrasts with ～のに[対]{たい}して.",
            {
              ol:[
                "In Ana’s hometown, summers are hot. In Min’s hometown, summers are cool. (アナさんの町 / ミンさんの町 / 夏 / [暑]{あつ}い / [涼]{すず}しい)",
                "Your older sister likes mornings. You like nights. (姉は[朝]{あさ}が[好]{す}き / [私]{わたし}は[夜]{よる}が[好]{す}き)"
              ]
            },
            "A model answer is at the start of the next part."
          ]
        },
        {
          h:"Checking your contrasts",
          body:[
            "**A model answer for Your turn 3.** 1 アナさんの町は夏が[暑]{あつ}いのに[対]{たい}して、ミンさんの町は[涼]{すず}しい。 2 姉は[朝]{あさ}が[好]{す}きなのに[対]{たい}して、[私]{わたし}は[夜]{よる}が[好]{す}きだ。",
            "Check yours. Use a plain form + の + に[対]{たい}して, and keep な before の with な-adjectives ([好]{す}きなのに[対]{たい}して). The two halves describe opposite things. The pattern is most common in writing, where the sentence usually ends in the plain form; in polite speech, end it with です or ます."
          ]
        },
        {
          h:"Common mistakes",
          body:[
            {
              table:[
                ["✗ Mistake", "✓ Correct", "Why"],
                ["にほんのぶんかにたいしてしらべました", "日本の[文化]{ぶんか}について[調]{しら}べました", "Research is about content: について."],
                ["かんきょうについてほん", "[環境]{かんきょう}についての本", "Before a noun, について needs の."],
                ["にほんのおんがくについてすきです", "日本の音楽が[好]{す}きです", "Feelings like [好]{す}き take が, not について."],
                ["こどもにたいしてあいじょう", "子どもに[対]{たい}する[愛情]{あいじょう}", "に[対]{たい}して can’t go straight before a noun: use に[対]{たい}する (に[対]{たい}しての is also possible)."]
              ]
            },
            "The mistakes are written in hiragana so that you don’t learn a wrong form with kanji. The full table is in {{compound-particles}}."
          ]
        },
        {h:"Key words", body:[{terms:["ni-tsuite", "ni-taishite"]}]}
      ],
      try:[
        {
          id:"e3u9-l5-x1",
          after:2,
          type:"mcq",
          q:"Aoi is writing a report on Japan’s aging society. Choose the particle: 「日本の[高齢化]{こうれいか}（　）レポートを書いています。」",
          options:[
            {t:"についての", ok:true, why:"The aging society is the content of the report, and before a noun (レポート) について becomes についての."},
            {t:"について", why:"について ends in a て-form, so it can’t go straight before the noun レポート. Add の."},
            {t:"に[対]{たい}する", why:"に[対]{たい}する marks a target that an attitude or action is aimed at. A report is about its content: についての."},
            {t:"に[対]{たい}して", why:"に[対]{たい}して marks a target, and before a noun it would become に[対]{たい}する. The report is about its content: についての."}
          ]
        },
        {
          id:"e3u9-l5-x15",
          after:3,
          type:"mcq",
          say:"このアプリについて、どう思いますか。",
          q:"Listen. What is the speaker asking?",
          options:[
            {t:"Your opinion about an app", ok:true, why:"について gives the topic: “What do you think about this app?”"},
            {t:"How to download an app", why:"どう思いますか asks what you think, not how to do something."},
            {t:"Whether you are kind to app users", why:"Kindness aimed at someone would use に[対]{たい}して. について gives a topic."},
            {t:"Who made the app", why:"Asking who made it would use だれが作りましたか."}
          ],
          why:"You heard: このアプリについて、どう[思]{おも}いますか。 (What do you think about this app?)",
          book:"In the app you hear: このアプリについて、どう思いますか。(このアプリについて、どうおもいますか。) What is the speaker asking?"
        },
        {
          id:"e3u9-l5-x11",
          after:3,
          type:"type",
          hint2:"に + ついて: the content or topic of the report.",
          q:"Cheska has written a report on Japanese festivals. Type the missing particle: 「日本の[祭]{まつ}り（　）、レポートを書きました。」 (“I wrote a report about Japanese festivals.”)",
          answer:"について",
          hint:"The festivals are the topic of the report.",
          wrongs:[
            {v:"にたいして", why:"に[対]{たい}して marks a target that an attitude or reaction is aimed at. A report is about its content: について."},
            {v:"についての", why:"についての goes straight before a noun. Here a comma and the verb phrase follow, so について."},
            {v:"を", why:"レポートを already has を. The festivals are the topic: について."}
          ],
          why:"について marks the content of writing, talking and research: 日本の[祭]{まつ}りについて、レポートを書きました.",
          book:"Write the missing particle: 日本の祭（まつ）り（　）、レポートを書きました。(I wrote a report about Japanese festivals.)"
        },
        {
          id:"e3u9-l5-x16",
          after:6,
          type:"mcq",
          say:"子どもに対して、厳しすぎると思います。",
          q:"Listen. What is the speaker’s opinion?",
          options:[
            {t:"Someone is too strict with children.", ok:true, why:"に[対]{たい}して marks the target of an attitude: too strict toward children."},
            {t:"Children are too strict.", why:"The children are the target (に[対]{たい}して), not the ones who are strict."},
            {t:"Rules about children are too strict.", why:"No rules are mentioned. に[対]{たい}して points at the children as the target."},
            {
              t:"Children should be stricter with themselves.",
              why:"The speaker says someone is too strict (すぎる) with them, not that they should be stricter."
            }
          ],
          why:"You heard: [子]{こ}どもに[対]{たい}して、[厳]{きび}しすぎると[思]{おも}います。 (I think you’re too strict with children.)",
          book:"In the app you hear: 子どもに対して、厳しすぎると思います。(こどもにたいして、きびしすぎるとおもいます。) What is the speaker’s opinion?"
        },
        {
          id:"e3u9-l5-x12",
          after:8,
          type:"type",
          hint2:"に + [対]{たい}して: the target of an attitude.",
          q:"Type the missing particle: 「[店員]{てんいん}は、お[客]{きゃく}さん（　）[丁寧]{ていねい}な[言葉]{ことば}を使います。」 (“Store staff use polite language with customers.”)",
          answer:["にたいして", "にたいし"],
          accept:["に対して", "に対し"],
          hint:"The customers are the people the polite manner is aimed at.",
          wrongs:[
            {v:"について", why:"について would make the customers the topic: “use polite language about customers”. They are the target: に[対]{たい}して."},
            {v:"にとって", why:"にとって needs an evaluation (important, hard) and comes in the next lesson. A manner aimed at someone is に[対]{たい}して."},
            {v:"にたいする", why:"に[対]{たい}する goes straight before a noun. Here the verb phrase follows: に[対]{たい}して."}
          ],
          why:"に[対]{たい}して marks the target of an attitude or action: お[客]{きゃく}さんに[対]{たい}して[丁寧]{ていねい}な[言葉]{ことば}を使う.",
          book:"Write the missing particle: 店員（てんいん）は、お客（きゃく）さん（　）丁寧（ていねい）な言葉を使います。(Store staff use polite language with customers.)"
        },
        {
          id:"e3u9-l5-x13",
          after:8,
          type:"type",
          hint2:"の + に + [対]{たい}して.",
          q:"Type the missing words for “whereas”: 「夏は[昼]{ひる}が長い（　）、冬は[短]{みじか}い。」 (“Days are long in summer, whereas they are short in winter.”)",
          answer:["のにたいして", "のにたいし"],
          accept:["のに対して", "のに対し"],
          hint:"A plain form + の + に[対]{たい}して.",
          wrongs:[
            {v:"にたいして", why:"After a plain form like 長い, you need の first: 長いのに[対]{たい}して."},
            {v:"のに", why:"のに alone means “even though”, which doesn’t fit a simple contrast. Add に[対]{たい}して: “whereas”."},
            {v:"について", why:"について means “about”. A contrast between two facts is ～のに[対]{たい}して."}
          ],
          why:"～のに[対]{たい}して sets two facts side by side: [昼]{ひる}が長いのに[対]{たい}して、冬は[短]{みじか}い.",
          book:"Write the missing words for “whereas”: 夏は昼（ひる）が長い（　）、冬は短（みじか）い。"
        },
        {
          id:"e3u9-l5-x14",
          after:8,
          type:"sort",
          q:"について or に[対]{たい}して? Sort each phrase by the particle that fits the gap.",
          buckets:["について", "に[対]{たい}して"],
          items:[
            {t:"[試験]{しけん}の[結果]{けっか}（　）話す", b:0, why:"Talking about a topic: について."},
            {t:"この町の[歴史]{れきし}（　）[調]{しら}べる", b:0, why:"Research is about content: について."},
            {t:"[留学]{りゅうがく}（　）[質問]{しつもん}する", b:0, why:"The topic of the questions: について."},
            {t:"子ども（　）[優]{やさ}しい", b:1, why:"Kindness aimed at children: に[対]{たい}して."},
            {t:"[値上]{ねあ}げ（　）[抗議]{こうぎ}する", b:1, why:"Protesting against a target: に[対]{たい}して."},
            {t:"[目上]{めうえ}の人 (people above you)（　）[失礼]{しつれい}だ", b:1, why:"Rudeness aimed at someone: に[対]{たい}して."}
          ]
        }
      ],
      apply:{
        intro:"について and に[対]{たい}して appear in almost every notice and news story. Keep your notes for yourself.",
        tasks:[
          {
            t:"Topics and targets",
            how:[
              "Write two sentences with について about things you like reading or talking about, one of them with についての + a noun.",
              "Write two sentences with に[対]{たい}して about how people treat each other at work, at school or online.",
              "Model: 私はよく[料理]{りょうり}について[友達]{ともだち}と話します。[宇宙]{うちゅう}についての本が[好]{す}きです。あの先生は学生に[対]{たい}して[厳]{きび}しいです。SNSでは、知らない人に[対]{たい}して[失礼]{しつれい}なことを書く人がいます。",
              "Check yours. Use について for content (talk, think, read, research) and に[対]{たい}して for a target (kind, strict, rude, oppose). Before a noun, they become についての and に[対]{たい}する."
            ],
            write:"～について… ～に[対]{たい}して…"
          },
          {
            t:"Two places, one contrast",
            how:[
              "Compare your hometown with a place you have visited, in two sentences with ～のに[対]{たい}して.",
              "Model: 私の町は冬が長いのに[対]{たい}して、この町は冬が[短]{みじか}い。",
              "Check yours. Use the plain form + のに[対]{たい}して, and make sure the two halves contrast."
            ],
            write:"～のに[対]{たい}して、～。"
          }
        ],
        proof:"Four sentences with について and に[対]{たい}して, and two contrasts with ～のに[対]{たい}して."
      }
    },
    {
      id:"e3u9-l10",
      title:"Compound particles (2): として, にとって and によって",
      minutes:60,
      read:[
        {
          book:"taekim",
          where:"Special Expressions, “Using 「方」 and 「よる」”, sections “Using 「によって」 to express dependency” and “Indicating a source of information using 「によると」”"
        },
        {
          book:"taekim",
          where:"Special Expressions, “Hypothesizing and Concluding”, section “Making hypotheses with 「とする」”",
          note:"The end of the section shows として ([観客]{かんきゃく}として, “as a spectator”) and としては, as well as ～としても (Unit 10)."
        },
        {
          book:"irodori",
          where:"Pre-Intermediate, Lesson 14 “I’m troubled about a friend.” (Nにとって) and Elementary 2, Lesson 9 “What do people do on Coming-of-Age Day?” (Nによって)",
          note:"With audio. The other compound particles are not in IRODORI."
        }
      ],
      hook:{
        q:"Which particle fills the gap? 「この本は[留学生]{りゅうがくせい}（　）、とても[役]{やく}に立ちます。」 (This book is very useful for international students.)",
        options:["について", "に[対]{たい}して", "にとって", "として"],
        answer:2,
        reveal:"**にとって.** English uses “for” here, but Japanese has no single word for “for”. にとって means “for, from the point of view of”. It goes with words that judge or evaluate, like [役]{やく}に立つ (useful), 大切 (important) or [難]{むずか}しい (difficult). について means “about”, に[対]{たい}して “toward”, and として “as (a role)”. This lesson adds three of these compound particles to the two from Lesson 9, and gives you a table for choosing among all five."
      },
      goals:[
        "Use として for a role, and としては for “for a…”",
        "Use にとって with evaluations, and know why it can’t go with action verbs",
        "Use によって for “depending on”, means and causes, and recognize によっては, による and によると",
        "Choose between all five compound particles, and use their forms before nouns"
      ],
      learn:[
        {
          h:"Three more compound particles",
          body:[
            {
              lead:"Lesson 9 taught について (about) and に[対]{たい}して (toward). This lesson adds the other three: として (as), にとって (for) and によって (depending on, by)."
            },
            {
              table:[
                ["Particle", "Before a noun", "Example"],
                ["について", "についての", "[環境]{かんきょう}についての本 (a book about the environment)"],
                ["に[対]{たい}して", "に[対]{たい}する (に[対]{たい}しての)", "子どもに[対]{たい}する[愛情]{あいじょう} (love for children)"],
                ["として", "としての", "親としての[責任]{せきにん} (responsibility as a parent)"],
                ["にとって", "にとっての", "私にとってのふるさと (what home means to me)"],
                ["によって", "による", "台風による[被害]{ひがい} (damage caused by the typhoon)"]
              ]
            }
          ]
        },
        {
          h:"として: as (a role)",
          body:[
            "[[to-shite|として]] gives the **role, status or capacity** in which someone or something acts.",
            {
              ex:"[通訳]{つうやく}として[働]{はたら}いています。\nI work as an interpreter.\n\n[交換留学生]{こうかんりゅうがくせい}として日本に[来]{き}ました。\nI came to Japan as an exchange student.\n\n[趣味]{しゅみ}として[絵]{え}を[描]{か}いています。\nI paint as a hobby.",
              label:"として"
            }
          ]
        },
        {
          h:"としては and としての",
          body:[
            "**としては** adds a comparison with what you would expect from that role: “for a…”, “as far as… goes”.",
            {
              ex:"一年目の学生としては、とても[上手]{じょうず}です。\nFor a first-year student, she is very good.\n\n私としては、来週のほうがいいです。\nAs for me, next week would be better.",
              label:"としては"
            },
            "Before a noun, として becomes としての: 親としての[責任]{せきにん} (my responsibility as a parent). You will also see として in Unit 10’s [[to-shite-mo|～としても]] (even if), which is a different pattern built from the same pieces."
          ]
        },
        {
          h:"Your turn 1",
          body:[
            "Translate with として or としては.",
            {
              ol:[
                "I came to Japan as a tourist. ([観光客]{かんこうきゃく})",
                "I teach English as a volunteer. (ボランティア)",
                "For a beginner, she speaks very well. ([初心者]{しょしんしゃ})"
              ]
            },
            "The answers are at the start of the next part."
          ]
        },
        {
          h:"にとって: for, from someone’s point of view",
          body:[
            "**Answers to Your turn 1.** 1 [観光客]{かんこうきゃく}として日本に[来]{き}ました。 2 ボランティアとして英語を教えています。 3 [初心者]{しょしんしゃ}としては、とても[上手]{じょうず}に話します。",
            "[[ni-totte|にとって]] gives the **point of view from which something is judged**. The noun is usually a person or group, and the predicate is an evaluation: 大切, 大事, [必要]{ひつよう}, [難]{むずか}しい, [便利]{べんり}, [役]{やく}に立つ, 問題だ.",
            {
              ex:"私にとって、家族が[一番]{いちばん}大切です。\nFor me, my family is the most important thing.\n\nこの漢字は[初心者]{しょしんしゃ}にとって[難]{むずか}しい。\nThis kanji is hard for beginners.\n\n[留学生]{りゅうがくせい}にとって、アルバイトの[情報]{じょうほう}は大事だ。\nFor international students, information about part-time jobs is important.",
              label:"にとって"
            }
          ]
        },
        {
          h:"What にとって can’t do",
          body:[
            "**The limit.** にとって introduces a judgment, so it can’t go with action verbs or with stating your own opinion. Say 私はその意見に[賛成]{さんせい}です (I agree with that opinion), not ✗ 私にとって、その意見に[賛成]{さんせい}です. And for kindness shown to someone, use に[対]{たい}して.",
            {
              table:[
                ["Sentence", "Particle", "Why"],
                ["私にとって大切な人", "にとって", "important, from my point of view"],
                ["私に[対]{たい}して親切な人", "に[対]{たい}して", "kind, aimed at me"],
                ["[留学生]{りゅうがくせい}にとって[便利]{べんり}なアプリ", "にとって", "convenient, judged from the students’ side"],
                ["[留学生]{りゅうがくせい}として[来]{き}た人", "として", "came in the role of a student"]
              ]
            }
          ]
        },
        {
          h:"Your turn 2",
          body:[
            "にとって, に[対]{たい}して or として? Write the particle for each gap.",
            {
              ol:[
                "この[辞書]{じしょ}は[初心者]{しょしんしゃ}（　）使いやすい。",
                "[通訳]{つうやく}（　）[国際会議]{こくさいかいぎ}に出ました。",
                "あの人は[誰]{だれ}（　）も[丁寧]{ていねい}です。",
                "私（　）、この町は[第二]{だいに}のふるさとです。"
              ]
            },
            "The answers are at the start of the next part."
          ]
        },
        {
          h:"によって: depending on, by means of, because of",
          body:[
            "**Answers to Your turn 2.** 1 にとって (easy to use, judged from the beginners’ side). 2 として (the role). 3 に[対]{たい}して (politeness aimed at anyone: [誰]{だれ}に[対]{たい}しても). 4 にとって (what the town means to me).",
            "[[ni-yotte|によって]] comes from よる, “depend on, be based on”. You met one use in Unit 7, Lesson 2: the creator of a work in a passive sentence ({{passive-form}}). It has three more.",
            {
              table:[
                ["Meaning", "Example", "Translation"],
                ["depending on", "国によって、[習慣]{しゅうかん}が[違]{ちが}います。", "Customs differ from country to country."],
                [
                  "by means of (formal)",
                  "インターネットによって、世界中の人と[簡単]{かんたん}に話せるようになった。",
                  "The internet has made it easy to talk with people all over the world."
                ],
                ["because of (formal, news)", "台風によって、多くの家が[壊]{こわ}れました。", "Many houses were destroyed by the typhoon."],
                ["by (creator, Unit 7, Lesson 2)", "この[絵]{え}はピカソによって[描]{か}かれました。", "This picture was painted by Picasso."]
              ]
            }
          ]
        },
        {
          h:"によっては, による and によると",
          body:[
            "**によっては** means “in some cases, depending on”: 店によっては、カードが使えません (Some stores don’t take cards). It picks out some members of a group, not all.",
            "Before a noun, によって becomes による: 台風による[被害]{ひがい} (damage from the typhoon), AIによる[翻訳]{ほんやく} (machine translation by AI).",
            "In everyday speech, “by means of” is usually just で: 電話で話す, バスで行く. によって for means and causes is typical of writing and the news.",
            {
              tip:"Don’t confuse によって with によると, “according to”, which gives a source of information: [天気予報]{てんきよほう}によると、[明日]{あした}は雨だそうです (According to the forecast, it’s going to rain tomorrow). It often ends with ～そうだ or ～らしい from Unit 7, Lessons 5 and 6."
            }
          ]
        },
        {
          h:"Your turn 3",
          body:[
            "Write one sentence for each.",
            {
              ol:[
                "Something that differs from person to person, with によって [違]{ちが}う.",
                "Damage caused by an earthquake, with による + a noun. ([地震]{じしん}, [被害]{ひがい})",
                "What the news says about tomorrow’s weather, with によると."
              ]
            },
            "A model answer is at the start of the next part."
          ]
        },
        {
          h:"Which one? A contrast picture",
          body:[
            "**A model answer for Your turn 3.** 1 人によって、[好]{す}きな食べ物が[違]{ちが}います。 2 [地震]{じしん}による[被害]{ひがい}は大きかったです。 3 ニュースによると、[明日]{あした}は[雪]{ゆき}が[降]{ふ}るそうです。 Check yours. Use によって with a verb of difference, による straight before a noun, and によると with そうだ or らしい.",
            {
              fig:"<svg viewBox=\"0 0 340 360\"><defs><marker id=\"e3u9a7\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path class=\"d-inkf\" d=\"M0 0L10 5L0 10z\"/></marker></defs><text x=\"170\" y=\"22\" text-anchor=\"middle\">Five ways to relate to a noun X</text><circle class=\"d-gold\" cx=\"44\" cy=\"190\" r=\"30\" stroke-width=\"2\"/><text x=\"44\" y=\"195\" text-anchor=\"middle\">X</text><path class=\"d-ink\" d=\"M74 180L126 66\" stroke-width=\"1.5\" marker-end=\"url(#e3u9a7)\"/><path class=\"d-ink\" d=\"M76 184L126 128\" stroke-width=\"1.5\" marker-end=\"url(#e3u9a7)\"/><path class=\"d-ink\" d=\"M76 190H126\" stroke-width=\"1.5\" marker-end=\"url(#e3u9a7)\"/><path class=\"d-ink\" d=\"M76 196L126 252\" stroke-width=\"1.5\" marker-end=\"url(#e3u9a7)\"/><path class=\"d-ink\" d=\"M74 200L126 314\" stroke-width=\"1.5\" marker-end=\"url(#e3u9a7)\"/><rect class=\"d-lup\" x=\"130\" y=\"40\" width=\"200\" height=\"52\" rx=\"8\" stroke-width=\"2\"/><text x=\"142\" y=\"62\">について</text><text class=\"s\" x=\"142\" y=\"80\">X is what you talk about</text><rect class=\"d-rose\" x=\"130\" y=\"102\" width=\"200\" height=\"52\" rx=\"8\" stroke-width=\"2\"/><text x=\"142\" y=\"124\">にたいして</text><text class=\"s\" x=\"142\" y=\"142\">X is the target you face</text><rect class=\"d-sage\" x=\"130\" y=\"164\" width=\"200\" height=\"52\" rx=\"8\" stroke-width=\"2\"/><text x=\"142\" y=\"186\">として</text><text class=\"s\" x=\"142\" y=\"204\">X is the role you play</text><rect class=\"d-panel\" x=\"130\" y=\"226\" width=\"200\" height=\"52\" rx=\"8\" stroke-width=\"1.5\"/><text x=\"142\" y=\"248\">にとって</text><text class=\"s\" x=\"142\" y=\"266\">X is whose view judges</text><rect class=\"d-lup\" x=\"130\" y=\"288\" width=\"200\" height=\"52\" rx=\"8\" stroke-width=\"2\"/><text x=\"142\" y=\"310\">によって</text><text class=\"s\" x=\"142\" y=\"328\">it depends on, or comes from, X</text></svg>",
              alt:"A noun X in a circle with five arrows to five boxes. について: X is what you talk about. にたいして: X is the target you face. として: X is the role you play. にとって: X is whose view judges. によって: it depends on, or comes from, X.",
              cap:"The same noun can take any of the five, with a different relation each time: 先生について (about the teacher), 先生に[対]{たい}して (toward the teacher), 先生として (as a teacher), 先生にとって (for the teacher), 先生によって (depending on the teacher)."
            }
          ]
        },
        {
          h:"Five particles side by side",
          body:[
            {
              table:[
                ["Particle", "Typical predicates", "Example"],
                ["について", "talk, think, research, write, ask", "[歴史]{れきし}について[調]{しら}べる"],
                ["に[対]{たい}して", "attitudes, reactions: kind, strict, oppose, answer", "先生に[対]{たい}して[失礼]{しつれい}だ"],
                ["として", "roles: work, come, use", "[通訳]{つうやく}として[働]{はたら}く"],
                ["にとって", "evaluations: important, hard, useful", "私にとって大切だ"],
                ["によって", "differ, change; formal means and causes", "国によって[違]{ちが}う"]
              ]
            },
            "When two seem possible, ask what the noun **is** in the sentence: the content, the target, the role, the judge, or the thing everything depends on."
          ]
        },
        {
          h:"Common mistakes",
          body:[
            {
              table:[
                ["✗ Mistake", "✓ Correct", "Why"],
                ["わたしにとって、そのいけんにさんせいです", "私はその意見に[賛成]{さんせい}です", "にとって needs an evaluation, not an action or opinion."],
                ["わたしにとってしんせつなひと (meaning “kind to me”)", "私に[対]{たい}して親切な人", "Kindness aimed at someone: に[対]{たい}して."],
                ["たいふうによってのひがい", "台風による[被害]{ひがい}", "Before a noun, によって becomes による."],
                ["つうやくにとってはたらく", "[通訳]{つうやく}として[働]{はたら}く", "A role is として."]
              ]
            },
            "The mistakes are written in hiragana so that you don’t learn a wrong form with kanji. Compound particles are everywhere in news, notices and N3 reading passages, so learning to spot them will make reading much easier. The full table, with more on overlaps, is in {{compound-particles}}."
          ]
        },
        {
          h:"Review the unit",
          body:[
            "You have now met every pattern in this unit. A one-page map of all of them is in {{n3-grammar-patterns-1}}: cover the example column and make your own example for each pattern. Forgetting some of them is normal; short, regular review brings them back.",
            {lab:"kl-n3", t:"Practice: the N3 kanji, including many from this unit such as [対]{たい}, [調]{しら}べる, [違]{ちが}う and [経験]{けいけん}"},
            {lab:"kl-n3-vocab", t:"Practice: N3 vocabulary, with many of the words in this unit’s examples"}
          ]
        },
        {h:"Key words", body:[{terms:["to-shite", "ni-totte", "ni-yotte"]}]}
      ],
      try:[
        {
          id:"e3u9-l5-x4",
          after:1,
          type:"mcq",
          q:"Choose the particle: 「[交換留学生]{こうかんりゅうがくせい}（　）日本に[来]{き}ました。」 (I came to Japan as an exchange student.)",
          options:[
            {t:"として", ok:true, why:"として gives the role or status in which you came."},
            {
              t:"にとって",
              why:"にとって gives the point of view of a judgment, and it needs an evaluation such as 大切 or [難]{むずか}しい, not an action like coming."
            },
            {t:"について", why:"について gives the topic of talking or thinking. Coming to Japan isn’t “about” being a student."},
            {t:"によって", why:"によって means “depending on” or “by means of”. You didn’t come by means of being a student."}
          ]
        },
        {
          id:"e3u9-l5-x8",
          after:2,
          type:"type",
          hint2:"と + して: in the role of.",
          q:"Type the missing particle: 「チェスカさんは[大学院生]{だいがくいんせい}（　）日本に[来]{き}ました。」 (“Cheska came to Japan as a graduate student.”)",
          answer:"として",
          wrongs:[
            {v:"について", why:"について means “about”, a topic you talk or write about. A role or status is として."},
            {v:"にとって", why:"にとって means “for, from someone’s point of view”, before an evaluation. A role is として."}
          ],
          why:"として gives a role or status: [大学院生]{だいがくいんせい}として, “as a graduate student”.",
          hint:"A role or status.",
          book:"Write the missing particle: チェスカさんは大学院生（だいがくいんせい）（　）日本に来ました。(Cheska came to Japan as a graduate student.)"
        },
        {
          id:"e3u9-l10-x12",
          after:4,
          type:"mcq",
          say:"私にとって、家族が一番大切です。",
          q:"Listen. What is the speaker saying?",
          options:[
            {
              t:"Family is the most important thing to them.",
              ok:true,
              why:"にとって + an evaluation (大切): “For me, my family is the most important thing.”"
            },
            {
              t:"They are the most important person in their family.",
              why:"The family is what is important; 私にとって gives the speaker’s point of view."
            },
            {t:"They are kind to their family.", why:"Kindness aimed at someone would use に[対]{たい}して and 親切."},
            {t:"They work for their family.", why:"Working for someone would be 家族のために[働]{はたら}く."}
          ],
          why:"You heard: [私]{わたし}にとって、[家族]{かぞく}が[一番]{いちばん}[大切]{たいせつ}です。 (For me, my family is the most important thing.)",
          book:"In the app you hear: 私にとって、家族が一番大切です。(わたしにとって、かぞくがいちばんたいせつです。) What is the speaker saying?"
        },
        {
          id:"e3u9-l5-x9",
          after:5,
          type:"type",
          hint2:"に + とって: a judgment from someone’s point of view.",
          q:"Type the missing particle: 「[留学生]{りゅうがくせい}（　）、日本の銀行の[手続]{てつづ}きは[大変]{たいへん}です。」 (“For international students, bank procedures in Japan are hard work.”)",
          answer:["にとって", "にとっては"],
          wrongs:[
            {
              v:"にたいして",
              why:"に[対]{たい}して is for actions and attitudes aimed at someone (kind to, strict with). A judgment from someone’s point of view takes にとって."
            },
            {v:"について", why:"について means “about”. Here you judge how hard something is for a group of people: にとって."}
          ],
          why:"にとって + an evaluation (hard, important, easy) means “for, from the point of view of”: [留学生]{りゅうがくせい}にとって[大変]{たいへん}. にとっては, with は, is also fine: it makes the group a topic of contrast (“for international students, at least”).",
          hint:"A judgment (hard work) from a group’s point of view.",
          book:"Write the missing particle: 留学生（りゅうがくせい）（　）、日本の銀行の手続（てつづ）きは大変です。(For international students, bank procedures in Japan are hard work.)"
        },
        {
          id:"e3u9-l5-x3",
          after:5,
          type:"sort",
          q:"にとって or に[対]{たい}して?",
          buckets:["にとって", "に[対]{たい}して"],
          items:[
            {t:"子ども（　）、この本は少し[難]{むずか}しい。", b:0, why:"An evaluation (difficult) from the children’s point of view: にとって."},
            {t:"私（　）大切な人", b:0, why:"Important, judged from my point of view: にとって."},
            {t:"[留学生]{りゅうがくせい}（　）、[部屋]{へや}を[探]{さが}すのは[大変]{たいへん}だ。", b:0, why:"Hard, from the students’ point of view: にとって."},
            {t:"子ども（　）親切な先生", b:1, why:"Kindness aimed at the children: に[対]{たい}して."},
            {t:"[目上]{めうえ}の人 (people above you)（　）[失礼]{しつれい}な[態度]{たいど}", b:1, why:"A rude attitude aimed at someone: に[対]{たい}して."},
            {t:"新しい[制度]{せいど}（　）、[反対]{はんたい}の[声]{こえ}が上がっている。", b:1, why:"Objections aimed at the new system: に[対]{たい}して marks the target."}
          ]
        },
        {
          id:"e3u9-l5-x6",
          after:8,
          type:"mcq",
          q:"A sign at a tourist office says: 「店によっては、カードが使えません。」 What does it mean?",
          options:[
            {t:"Some stores don’t accept cards.", ok:true, why:"によっては means “in some cases, depending on”: it picks out some stores, not all."},
            {t:"No stores accept cards.", why:"によっては doesn’t cover the whole group. “No stores” would be どの店でもカードが使えません."},
            {t:"Because of the stores, cards can’t be used.", why:"によっては isn’t a cause here. It means “depending on the store”."},
            {t:"You can’t use cards to pay for stores.", why:"The stores are the variable (“depending on the store”), not the thing being paid for."}
          ]
        },
        {
          id:"e3u9-l5-x7",
          after:8,
          type:"mcq",
          q:"Choose the form before the noun: 「[地震]{じしん}（　）[被害]{ひがい}は大きかった。」 (The damage from the earthquake was severe.)",
          options:[
            {t:"による", ok:true, why:"Before a noun, によって becomes による."},
            {t:"によって", why:"によって is a て-form, so it links to a verb or a clause, not straight to a noun such as [被害]{ひがい}."},
            {t:"にとる", why:"にとって comes from とる, but its form before a noun is にとっての, and it means “for”, not “caused by”."},
            {t:"によるの", why:"による goes straight before the noun, with no の."}
          ]
        },
        {
          id:"e3u9-l5-x10",
          after:8,
          type:"type",
          hint2:"に + よって: it varies from one person to the next.",
          q:"Type the missing particle: 「人（　）、考え方が[違]{ちが}います。」 (“Ways of thinking differ from person to person.”)",
          answer:["によって", "により"],
          wrongs:[
            {v:"にとって", why:"にとって is “for, from someone’s point of view”, before an evaluation. “Depending on” is によって."},
            {v:"について", why:"について means “about”. For things that vary from one person (or country, or store) to the next, use によって."}
          ],
          why:"によって with a verb like [違]{ちが}う or [変]{か}わる means “depending on”: 人によって[違]{ちが}う, “it differs from person to person”. (により is the more formal, written form.)",
          hint:"Something that varies from one person to the next.",
          book:"Write the missing particle: 人（　）、考え方が違（ちが）います。(Ways of thinking differ from person to person.)"
        },
        {
          id:"e3u9-l10-x11",
          after:8,
          type:"mcq",
          say:"店によって、値段が違います。",
          q:"Listen. What does the speaker say about prices?",
          options:[
            {t:"They differ from store to store.", ok:true, why:"によって + [違]{ちが}う: “depending on the store, the price differs”."},
            {t:"The stores set them all the same.", why:"[違]{ちが}います means they are different."},
            {t:"Some stores don’t show prices.", why:"Nothing is said about showing prices. によって goes with a verb of difference."},
            {t:"According to the store, prices will rise.", why:"“According to” would be によると, often with そうだ. You heard によって."}
          ],
          why:"You heard: [店]{みせ}によって、[値段]{ねだん}が[違]{ちが}います。 (Prices differ from store to store.)",
          book:"In the app you hear: 店によって、値段が違います。(みせによって、ねだんがちがいます。) What does the speaker say about prices?"
        },
        {
          id:"e3u9-l5-x2",
          after:11,
          type:"match",
          q:"Match each sentence with the particle that fills the gap.",
          pairs:[
            ["[通訳]{つうやく}（　）[働]{はたら}いています。 (I work as an interpreter.)", "として", "A role: として."],
            ["この町の[歴史]{れきし}（　）[調]{しら}べています。 (I’m researching this town’s history.)", "について", "The content of research: について."],
            ["私（　）、この写真は[宝物]{たからもの}です。 (To me, this photo is a treasure.)", "にとって", "An evaluation from my point of view: にとって."],
            ["国（　）、[習慣]{しゅうかん}が[違]{ちが}います。 (Customs differ from country to country.)", "によって", "Depending on: によって."],
            ["お[客様]{きゃくさま}（　）、[丁寧]{ていねい}に話してください。 (Please speak politely to customers.)", "に対して", "The target of your manner: に[対]{たい}して."]
          ]
        },
        {
          id:"e3u9-l5-x5",
          after:12,
          type:"spot",
          q:"Cheska wrote part of a report. Tap each phrase that is **wrong**.",
          ask:"is wrong",
          parts:[
            "私は日本の[文化]{ぶんか}",
            {t:"に[対]{たい}して[調]{しら}べました", flag:true, why:"Research is about content, so use について: 日本の[文化]{ぶんか}について[調]{しら}べました."},
            "。[習慣]{しゅうかん}は[地方]{ちほう}",
            {t:"によって[違]{ちが}います", flag:false, why:"Fine: によって for “depending on”."},
            "。外国人",
            {t:"にとって、日本の電車はとても[便利]{べんり}です", flag:false, why:"Fine: にとって with an evaluation (convenient)."},
            "。でも、[地震]{じしん}",
            {t:"による[被害]{ひがい}", flag:false, why:"Fine: によって becomes による before a noun."},
            "も多いです。私",
            {
              t:"にとって、[防災]{ぼうさい}の[教育]{きょういく}に[賛成]{さんせい}です",
              flag:true,
              why:"にとって needs an evaluation, not a statement of your own opinion. Use は: 私は、[防災]{ぼうさい}の[教育]{きょういく}に[賛成]{さんせい}です."
            },
            "。"
          ]
        }
      ],
      apply:{
        intro:"Compound particles are easiest to learn in real texts. Keep your notes for yourself.",
        tasks:[
          {
            t:"Hunt them in the news",
            how:[
              "Open a Japanese news site for learners or a short news article and find three compound particles from Lessons 9 and 10.",
              "Copy each phrase with the noun before it and the word after it, and write which meaning it has.",
              "Model: 台風による[被害]{ひがい} (による: caused by); 外国人に[対]{たい}する[説明会]{せつめいかい} (に[対]{たい}する: aimed at); [地域]{ちいき}によっては (によっては: in some areas).",
              "Check yours. Is the noun the content, the target, the role, the judge, or the thing everything depends on?"
            ],
            write:"～について… ～によって…"
          },
          {
            t:"Five sentences about you",
            how:[
              "Write one sentence about yourself with each particle: について for what you like reading about, に[対]{たい}して for how you treat someone, として for a role you have, にとって for what is important to you, and によって for something that differs by person or place.",
              "Model: [宇宙]{うちゅう}についての本をよく読みます。[後輩]{こうはい}に[対]{たい}して、[優]{やさ}しくしたいです。ボランティアとして、日本語を教えています。私にとって、[友達]{ともだち}は大切です。[季節]{きせつ}によって、[気分]{きぶん}が[変]{か}わります。",
              "Check yours with the contrast table, and use the noun forms (についての, に[対]{たい}する, としての, にとっての, による) before a noun."
            ],
            write:"～について… ～に[対]{たい}して… ～として… ～にとって… ～によって…"
          },
          {
            t:"Review the whole unit",
            how:[
              "Read {{n3-grammar-patterns-1}} and cover the example column. Make your own example for each pattern.",
              "Model: ～ために → 日本で[働]{はたら}くために、日本語を勉強しています。",
              "Then do a short session of the Kanji Lab’s N3 kanji or N3 vocabulary deck. Little and often works better than long sessions."
            ],
            write:"[今日]{きょう}の[復習]{ふくしゅう}…"
          }
        ],
        proof:"Three compound particles copied from a real text with their meanings, five sentences of your own, and your own examples for the unit’s patterns."
      }
    }
  ],
  checkpoint:["e3u9-q03", "e3u9-q07", "e3u9-q11", "e3u9-q15", "e3u9-q20", "e3u9-q24", "e3u9-q27", "e3u9-q30", "e3u9-q34", "e3u9-q38", "e3u9-q42", "e3u9-q45"],
  cpBank:[
    {
      id:"e3u9-cp01",
      lesson:"e3u9-l1",
      level:1,
      q:"Rodrigo has a cold. Which word fits? 「早く[風邪]{かぜ}が[治]{なお}る（　）、[薬]{くすり}を飲んで[寝]{ね}ました。」",
      options:[
        {t:"ために", why:"[治]{なお}る (get better) isn’t something you can just do at will. The two-question test sends it to ように."},
        {t:"ことに", why:"～ことにする reports a decision. ことに alone can’t join a hoped-for result to an action."},
        {t:"ところ", why:"ところ marks a moment in an action (about to, in the middle, just after), not a purpose."},
        {t:"ように", ok:true, why:"The first half is a result he hopes for, not an action he chooses, so ように: “so that my cold gets better quickly”."}
      ]
    },
    {
      id:"e3u9-cp02",
      lesson:"e3u9-l6",
      level:2,
      q:"At a shrine, Mariya writes on a wooden plaque ([絵馬]{えま}): 「[留学]{りゅうがく}できますように」. What has she written?",
      options:[
        {
          t:"News: she has become able to study abroad",
          why:"That would be [留学]{りゅうがく}できるようになりました, a change that has happened. ～ますように on its own is a wish."
        },
        {
          t:"A wish: “May I be able to study abroad”",
          ok:true,
          why:"～ますように at the end of a sentence is a wish or prayer, the kind people write on [絵馬]{えま} at shrines."
        },
        {
          t:"An announcement: it has been decided that she will go",
          why:"That would be [留学]{りゅうがく}することになりました: a decision presented as the way things worked out."
        },
        {t:"A promise to herself to make more effort", why:"A promise or effort is ～ようにします. ～ますように on a plaque is a wish."}
      ]
    },
    {
      id:"e3u9-cp03",
      lesson:"e3u9-l5",
      level:2,
      q:"Mariya writes: 「[汐浦]{しおうら}は店が多いのに[対]{たい}して、[潮島]{しおじま}は店が少ない。」 What does she mean?",
      options:[
        {
          t:"Shioura has many stores, whereas Shiojima has few",
          ok:true,
          why:"After a plain form + の, ～のに[対]{たい}して sets two facts against each other: “whereas”."
        },
        {
          t:"Shiojima has few stores because Shioura has so many",
          why:"のに[対]{たい}して puts two facts side by side. It doesn’t say that one causes the other."
        },
        {t:"Shioura’s stores are aimed at people from Shiojima", why:"に[対]{たい}して can mark a target, but after a plain form + の it means “whereas”."},
        {t:"Shiojima has about as many stores as Shioura", why:"多い and 少ない are opposites: the sentence contrasts the two places."}
      ]
    },
    {
      id:"e3u9-cp04",
      lesson:"e3u9-l2",
      level:1,
      q:"Toby says 「毎朝、新聞を読むことにしています。」 What does he mean?",
      options:[
        {t:"It’s a rule he set himself, and he keeps it", ok:true, why:"～ことにしている is a rule or routine the speaker decided on and keeps up."},
        {t:"It’s a rule his school set for students", why:"A rule made by others is ～ことになっている."},
        {t:"He made the decision just this morning", why:"One decision is ～ことにした. ～ことにしている is a rule that holds."},
        {t:"He is just about to read the paper", why:"That would be 読むところです, the moment just before an action."}
      ]
    },
    {
      id:"e3u9-cp05",
      lesson:"e3u9-l2",
      level:3,
      q:"Mariya has made up her mind to apply for an exchange program, and she plans to write the essay next week. Which pair fits? 「[交換留学]{こうかんりゅうがく}に[申]{もう}し[込]{こ}む（ A ）。来週、作文を書く（ B ）です。」",
      options:[
        {t:"A: ことになりました · B: はず", why:"ことになりました presents the choice as made by others or by circumstances, and はず is an expectation, not a plan."},
        {t:"A: ようにしました · B: つもり", why:"～ようにする is an effort to make something happen. A one-time choice is ～ことにする."},
        {t:"A: ことにしました · B: はず", why:"A is right, but はず about your own action means a schedule you rely on. For a plan you hold, use つもり."},
        {t:"A: ことにしました · B: つもり", ok:true, why:"～ことにしました reports the moment she made the choice; つもりです describes the plan she now holds."}
      ]
    },
    {
      id:"e3u9-cp06",
      lesson:"e3u9-l10",
      level:1,
      q:"A sign by an old bridge says 「この[橋]{はし}は、町の人たちによって作られました。」 What does によって mean here?",
      options:[
        {t:"“depending on”: it differs by person", why:"によって can mean “depending on”, but with a passive verb (作られました) it names who did it."},
        {
          t:"“by”: the people of the town built it",
          ok:true,
          why:"In a passive sentence, によって marks who made or did something: built by the townspeople."
        },
        {t:"“for”: it was built for the townspeople", why:"“For someone” would be のために. によって here names the builders."},
        {t:"“according to”: the townspeople say so", why:"“According to” is によると, which gives a source of information."}
      ]
    },
    {
      id:"e3u9-cp07",
      lesson:"e3u9-l8",
      level:2,
      q:"Fumiko learns that Toby taught English at a school in Japan for two years. She says 「それで日本語が[上手]{じょうず}なわけね。」 What is she doing?",
      options:[
        {
          t:"Predicting that his Japanese will turn out to be good",
          why:"A prediction you haven’t checked is はず. Fumiko already knows his Japanese is good."
        },
        {t:"Saying that his Japanese ought to be good", why:"What ought to be is べき. わけ draws a conclusion from facts."},
        {
          t:"Making sense of what she knew, now she has the reason",
          ok:true,
          why:"わけだ says “that explains it”: a new fact (two years in Japan) makes sense of a known one (his good Japanese)."
        },
        {t:"Saying his Japanese isn’t really that good", why:"That would be the partial negation [上手]{じょうず}なわけではない. わけね agrees with the conclusion."}
      ]
    },
    {
      id:"e3u9-cp08",
      lesson:"e3u9-l3",
      level:3,
      q:"Ten minutes ago Rodrigo saw Toby get on the airport bus. Mariya asks if Toby is home. What does Rodrigo say?",
      options:[
        {t:"「家にいないはずがないよ。」", why:"This is a double negative: “There’s no way he isn’t home”, so he must be home. That is the opposite."},
        {t:"「家にいるべきじゃないよ。」", why:"べき is about what is right, not about what the facts show."},
        {t:"「家にいるはずがないよ。」", ok:true, why:"～はずがない rules something out from the facts: Toby left for the airport, so “there’s no way he’s home”."},
        {t:"「家にいるわけだよ。」", why:"～わけだ draws the conclusion that he **is** home: the opposite of what Rodrigo saw."}
      ]
    },
    {
      id:"e3u9-cp09",
      lesson:"e3u9-l10",
      level:3,
      q:"A city newsletter says: 「[市]{し}は外国人[住民]{じゅうみん}（ A ）、ごみの出し方（ B ）[説明会]{せつめいかい}を開いた。」 Which pair fits?",
      options:[
        {
          t:"A: について · B: に[対]{たい}して",
          why:"This is the wrong way round. について gives the content (how to put out garbage); に[対]{たい}して the target (the residents)."
        },
        {t:"A: にとって · B: について", why:"にとって gives a point of view for a judgment, such as 大切 or [難]{むずか}しい. It can’t mark who an action is aimed at."},
        {t:"A: として · B: について", why:"として gives a role (“as foreign residents”). The residents are the people the meeting is for."},
        {
          t:"A: に[対]{たい}して · B: について",
          ok:true,
          why:"に[対]{たい}して marks the target (the residents); について gives the content (the garbage rules), as written reports do."
        }
      ]
    },
    {
      id:"e3u9-cp10",
      lesson:"e3u9-l4",
      level:2,
      q:"A visitor asks Toby how to get to the city office. Which reply gives friendly, simple advice?",
      options:[
        {t:"「三[番]{ばん}のバスに[乗]{の}るべきです。」", why:"べき states a duty. Said to a stranger as advice, it sounds like a lecture."},
        {t:"「三[番]{ばん}のバスに[乗]{の}ればいいですよ。」", ok:true, why:"～ばいい says that one easy step is all you need: “You just need to take the No. 3 bus.”"},
        {t:"「三[番]{ばん}のバスに[乗]{の}ってほしいです。」", why:"～てほしい tells your own wish about what someone does. It isn’t advice."},
        {t:"「三[番]{ばん}のバスに[乗]{の}るはずです。」", why:"はず is an expectation from facts: “He’s supposed to take the No. 3 bus.”"}
      ]
    },
    {
      id:"e3u9-cp11",
      lesson:"e3u9-l4",
      level:2,
      q:"Cheska’s friend has a job interview tomorrow. How does Cheska wish her well?",
      options:[
        {t:"「うまくいくはずがないですね。」", why:"～はずがない means “there’s no way”: “There’s no way it will go well.”"},
        {t:"「うまくいけばいいのに。」", why:"～ばいいのに wishes for something that isn’t so. Said to the listener, it can sound like a complaint."},
        {t:"「うまくいくといいですね。」", ok:true, why:"～といいですね is the usual way to hope something goes well for someone else."},
        {t:"「うまくいってほしがっています。」", why:"～てほしがっている describes a third person’s wish. It isn’t what you say to wish someone well."}
      ]
    },
    {
      id:"e3u9-cp12",
      lesson:"e3u9-l4",
      level:3,
      q:"The festival is tomorrow, and it is raining. Rodrigo wants the rain to stop. Which particle fits? 「[明日]{あした}までに雨（　）やんでほしいなあ。」",
      options:[
        {t:"に", why:"With ～てほしい, the person you want to act usually takes に. For weather and events, the thing takes が."},
        {t:"が", ok:true, why:"For weather, seasons and events, the thing takes が: 雨がやんでほしい, “I want the rain to stop”."},
        {t:"を", why:"やむ (to stop, of rain) has no object, so it can’t take を."},
        {t:"で", why:"で marks a place or a means. The rain is the thing that should stop."}
      ]
    }
  ],
  codex:[
    {
      id:"purpose-you-ni-tame-ni",
      title:"Purpose: ～ように and ～ために (with ～ようにする, ～ようになる)",
      aka:["purpose", "so that", "in order to", "～ように", "～ために", "～のために", "～ようにする", "～ようになる", "you ni", "tame ni"],
      tags:["japanese", "grammar", "n3"],
      summary:"Two ways to say “so that” and “in order to”: ために for the aim of a deliberate action, ように for a result you hope to bring about; plus ～ようにする (make a point of) and ～ようになる (come to, become able to).",
      levels:{
        starter:[
          "Japanese has two common ways to give a purpose, and the choice depends on the verb before them.",
          "**～ために** (in order to) follows an action that a person does **on purpose**, and the same person does both parts: [留学]{りゅうがく}するために、お金をためています (I’m saving money in order to study abroad). With a noun, use のために: [健康]{けんこう}のために歩いています (I walk for my health).",
          "**～ように** (so that) follows a **state or result** you hope to bring about, which you can’t simply do: a potential form, a ない-form, or a verb like 見える or 分かる. 後ろの人にも見えるように、大きく書きます (I’ll write it big so that the people at the back can see). [忘]{わす}れないように、メモします (I’ll make a note so I don’t forget).",
          "Two patterns grow from ように. **～ようにする** means “make a point of doing”: 毎日[野菜]{やさい}を食べるようにしています. **～ようになる** reports a change: [泳]{およ}げるようになりました (I can swim now)."
        ],
        builder:[
          {
            table:[
              ["Before it", "Choose", "Example"],
              ["noun", "のために", "家族のために"],
              ["deliberate action, same person", "ために", "[合格]{ごうかく}するために勉強する"],
              ["potential form", "ように", "読めるように"],
              ["ない-form", "ように", "[遅]{おく}れないように"],
              ["verb for something that happens (分かる, 見える, [治]{なお}る, [間]{ま}に[合]{あ}う)", "ように", "[間]{ま}に[合]{あ}うように"],
              ["a different person in the second half", "usually ように", "子どもが読めるように、ふりがなをつける"]
            ]
          },
          "**Real overlaps.** With なる, both appear: 医者になるために (a goal you work toward) is standard, and both [上手]{じょうず}になるように and [上手]{じょうず}になるために are common. Use ように for negative purposes; a past ～なかったために is usually a cause.",
          "**ために as a cause.** After a past form or a state, ために means “because of” (formal): [事故]{じこ}のために電車が[遅]{おく}れています. Context decides with nouns.",
          "**Other ように.** “Like” (noun + のように, Unit 7), “as follows” ([次]{つぎ}のように), reported requests (～ように言う), and wishes (～ますように).",
          "**～ようにする and ～ようにしている** describe a continuing effort or making sure: [遅]{おく}れないようにしてください. Not the same as ～てみる (try and see) or ～ようとする (attempt at one moment).",
          "**～ようになる** follows verbs, often potential forms: 読めるようになった, 毎朝歩くようになった. For “no longer”, use ～なくなる. With adjectives, just なる: [上手]{じょうず}になった."
        ],
        pro:[
          "**Volitional and non-volitional verbs.** Textbooks describe the choice like this: [意志動詞]{いしどうし} (volitional verbs) take ために, and [無意志動詞]{むいしどうし} (non-volitional verbs, including potentials) take ように, with the same subject in both halves for ために. Umeoka and Iori (2000) show that this holds as a general principle but that the boundary is fuzzy, and that dictionaries rarely mark which verbs are which. Their pair [間]{ま}に[合]{あ}う (non-volitional) and [遅刻]{ちこく}する (volitional) shows that the line isn’t always intuitive.",
          "**ように with another person’s action.** 子どもが食べるように、パンを[机]{つくえ}の上に[置]{お}いた is natural: ように presents the child’s eating as an event the speaker arranged, not as the child’s will. When the other person’s will matters, a causative + ために is used: 子どもに食べさせるために.",
          "**Negatives.** The same study treats ✗ [花瓶]{かびん}を[割]{わ}らないために as unacceptable for purpose: ～ないために tends to be read as a cause, as in メンバーが[全員]{ぜんいん}[来]{こ}なかったために、[試合]{しあい}に出られなかった. You will still meet ～ないために for purpose in real writing, but ように is the safe choice.",
          "**Purpose のに.** A third purpose pattern, dictionary form + のに, goes with 使う, [必要]{ひつよう}だ, [便利]{べんり}だ and いい: このはさみは紙を切るのに使います (I use these scissors for cutting paper). It is different from the “even though” のに of Unit 7 ([[noni]]).",
          "**ように in commands.** Teachers, notices and announcements use ～ように as an indirect order: [廊下]{ろうか}は走らないように (No running in the hallways). In reported speech, ～ように言う／[頼]{たの}む／[伝]{つた}える report requests and instructions.",
          "**Gradual change.** ～ようになってきた adds a sense of a change still in progress: 日本語が少し話せるようになってきた (I’m gradually becoming able to speak a little Japanese)."
        ]
      },
      related:["koto-ni-suru-naru", "appearance-sou-you-rashii", "potential-form", "quoting-to-iu", "wishes-and-causes", "n3-grammar-patterns-1"],
      sources:[
        {
          t:"梅岡巳香・庵功雄 (2000) 「「ために」と「ように」に関する一考察」『一橋大学留学生センター紀要』3 (repository PDF)",
          url:"https://hermes-ir.lib.hit-u.ac.jp/hermes/ir/re/8584/ryugaku0000301030.pdf"
        },
        {
          t:"Tae Kim’s Guide to Learning Japanese: Using する and なる with the に particle (～ようにする, ～ようになる)",
          url:"https://guidetojapanese.org/learn/grammar/surunaru"
        }
      ],
      checked:"2026-11"
    },
    {
      id:"koto-ni-suru-naru",
      title:"Decisions: ～ことにする and ～ことになる",
      aka:["decide", "it was decided", "～ことにする", "～ことになる", "～ことにしている", "～ことになっている", "koto ni suru", "koto ni naru", "にする"],
      tags:["japanese", "grammar", "n3"],
      summary:"Saying who made a decision: ～ことにする (I decide), ～ことになる (it was decided, it turned out), and their ～ている forms for personal rules and official arrangements.",
      levels:{
        starter:[
          "こと turns a verb into “the matter of doing it”. Add する (do) or なる (become), and you can say who made a decision.",
          "**～ことにする**: the speaker decides. 来年、[留学]{りゅうがく}することにしました (I’ve decided to study abroad next year). もうお[酒]{さけ}は飲まないことにしました (I’ve decided not to drink anymore).",
          "**～ことになる**: the decision comes from outside, from other people or circumstances. 来月から[大阪]{おおさか}で[働]{はたら}くことになりました (I’m going to be working in Osaka from next month: the company decided).",
          "People also announce big personal news with ～ことになりました, to sound modest: [結婚]{けっこん}することになりました (We’re getting married).",
          "Add ～ている for things that hold over time. **～ことにしている** is your own rule: 毎朝歩くことにしています. **～ことになっている** is an official rule or plan: [会議]{かいぎ}は三時に始まることになっています."
        ],
        builder:[
          {
            table:[
              ["Pattern", "Who decides", "Time", "Example"],
              ["～ことにした", "the speaker", "one decision", "[引]{ひ}っ[越]{こ}すことにした"],
              ["～ことになった", "others, circumstances (or modest)", "one decision", "[転勤]{てんきん}することになった"],
              ["～ことにしている", "the speaker", "a personal rule", "[寝]{ね}る前はスマホを見ないことにしている"],
              ["～ことになっている", "a rule, custom or plan", "holds over time", "[靴]{くつ}を[脱]{ぬ}ぐことになっている"]
            ]
          },
          "**Form.** Dictionary form or ない-form + ことにする/なる: 行くことにした, 行かないことにした. With a noun, just にする: コーヒーにします (I’ll have coffee), それにしよう (let’s go with that).",
          "**Deciding now.** The non-past ～ことにします often means you are deciding as you speak: じゃあ、[今日]{きょう}は帰ることにします.",
          "**Choosing.** For a personal resolution (giving up sweets, starting to run), ～ことにしました is the natural choice; guides for teachers advise it for decisions you made yourself. ～ことになりました is for decisions made by others, or for modest announcements of big news.",
          "**With つもり.** ～ことにした reports the moment of choosing; つもり describes the intention you then hold: 日本で[働]{はたら}くことにしました。来年から仕事を[探]{さが}すつもりです.",
          "**Rules without a rule-maker.** ～ことになっている lets you explain rules politely without saying who made them, which is common in schools, offices and websites."
        ],
        pro:[
          "**Literal meanings.** Tae Kim glosses ～ことにする as “I did toward the event of…”, and ～ことになる as “it’s been decided that…”. The same contrast between する and なる runs through ～ようにする and ～ようになる, and through noun + にする (choose) and noun + になる (become).",
          "**The modest ことになる.** A reference site for Japanese teachers lists two meanings: plans decided regardless of the speaker’s will, and a way to state one’s own decision indirectly ([婉曲]{えんきょく}的に). It adds that for stating a decision you made yourself, ～ことにする is the form to use. In practice, you will hear ～ことになりました in speeches, letters and workplace announcements (このたび、[退職]{たいしょく}することになりました) even when the speaker chose.",
          "**Other uses of ことになる.** It also states a logical consequence, “that means”, “it amounts to”: [三回]{さんかい}休むと、試験を[受]{う}けられないことになる (If you miss three times, that means you can’t take the exam). This is close to ～わけだ ({{hazu-wake-beki}}).",
          "**Other uses of ことにする.** With a past form, ～たことにする means “treat as if”, “pretend”: 聞かなかったことにします (I’ll pretend I didn’t hear that). [今日]{きょう}の話はなかったことにしてください (Please forget we had this conversation).",
          "**ことになっている and [予定]{よてい}.** Both describe arrangements. ～ことになっている stresses that it is the rule or the agreed plan; [予定]{よてい}だ ({{volitional-form}}) simply says it is scheduled.",
          "**In textbooks.** The Japan Foundation’s free Irodori Pre-Intermediate course practices ～ことになった (Lesson 1) and ～ことにする (Lesson 12) in everyday situations."
        ]
      },
      related:["purpose-you-ni-tame-ni", "volitional-form", "tokoro-and-bakari", "hazu-wake-beki", "n3-grammar-patterns-1"],
      sources:[
        {
          t:"Tae Kim’s Guide to Learning Japanese: Using する and なる with the に particle (～ことにする, ～ことになる)",
          url:"https://guidetojapanese.org/learn/grammar/surunaru"
        },
        {
          t:"【JLPT N4】文法・例文：〜ことになる (nihongokyoshi-net.com, a reference site for Japanese teachers)",
          url:"https://nihongokyoshi-net.com/2019/05/02/jlptn4-grammar-kotoninaru/"
        },
        {
          t:"IRODORI Pre-Intermediate (The Japan Foundation): table of contents with grammar points by lesson (PDF)",
          url:"https://www.irodori.jpf.go.jp/assets/data/pre-intermediate/pdf/ZZ_contents_en.pdf"
        }
      ],
      checked:"2026-11"
    },
    {
      id:"tokoro-and-bakari",
      title:"Timing: ～ところ and ～たばかり",
      aka:["about to", "in the middle of", "have just", "just did", "～ところ", "～るところ", "～ているところ", "～たところ", "～ところだった", "～たばかり", "～てばかり", "tokoro", "bakari"],
      tags:["japanese", "grammar", "n3"],
      summary:"Pinning down the moment of an action: ～るところ (about to), ～ているところ (in the middle of), ～たところ (have just), ～ところだった (almost), and ～たばかり (only a short time ago, as the speaker feels it).",
      levels:{
        starter:[
          "ところ means “place”, but in grammar it can mark a point in time: where you are in an action. The verb form before it chooses the point.",
          "**Dictionary form + ところ**: about to. これから出かけるところです (I’m just about to go out).",
          "**～ている + ところ**: in the middle of. 今、[晩]{ばん}ご飯を作っているところです (I’m making dinner right now).",
          "**～た + ところ**: have just. ちょうど今、駅に着いたところです (I’ve just this moment arrived at the station).",
          "**～たばかり** also means “just did”, but it is about how recent it **feels**: it can be minutes or months. 先月買ったばかりのスマホが[壊]{こわ}れました (My phone, which I only bought last month, broke).",
          "Don’t confuse it with **～てばかりいる**, “do nothing but”: [遊]{あそ}んでばかりいる (does nothing but play)."
        ],
        builder:[
          {
            table:[
              ["Pattern", "Meaning", "Example"],
              ["～るところだ", "just about to", "[寝]{ね}るところだ"],
              ["～ているところだ", "in the middle of", "[寝]{ね}ているところだ"],
              ["～たところだ", "have just", "[寝]{ね}たところだ"],
              ["～るところだった", "almost (but didn’t)", "[乗]{の}り[遅]{おく}れるところだった"],
              ["～たばかりだ", "only a short time ago (subjective)", "[来]{き}たばかりだ"],
              ["noun / ～てばかりいる", "nothing but", "ゲームばかり, [遊]{あそ}んでばかりいる"]
            ]
          },
          "**Time words.** ところ often comes with 今, ちょうど and これから, and is common as an answer to “what are you doing?” or “can you talk?”.",
          "**たところ or たばかり?** ～たところ points objectively at the moment just after an action. ～たばかり adds the speaker’s feeling that little time has passed, so it works with 先週 or 先月, and it carries a reason or a complaint: [来]{き}たばかりなので (because I’ve only just come), 買ったばかりなのに (even though I only just bought it). For “just this moment”, both are natural.",
          "**Forms.** ～たばかり works like a noun: ～たばかりの + noun, ～たばかりだ, ～たばかりなので, ～たばかりなのに. ～たところ isn’t used before a noun in this sense.",
          "**Almost.** The verb before ところだった stays in the dictionary form: もう少しで[忘]{わす}れるところだった (I nearly forgot). ～たところだった would mean “had just done”."
        ],
        pro:[
          "**Research on ～たばかり.** Nakamura (1999) reviews earlier accounts: ～たところ marks the time just after an action, while ～たばかり adds psychological immediacy, the speaker’s feeling that not enough time has passed to move on. In the examples he collected and had native speakers judge, most ～たばかり examples (102 of 141) came before a noun, as in ～たばかりの + noun, and several of the rest came with のに, けど or が, often with a negative judgment. He notes that textbooks rarely teach these patterns.",
          "**ところ + particles.** ～ところに / ～ところへ (just when): 出かけようとしたところに、電話がかかってきた (Just as I was about to go out, the phone rang). ～ているところを (while someone was in the middle of): [寝]{ね}ているところを起こされた (I was woken up while I was sleeping).",
          "**Another ～たところ.** In formal writing, ～たところ also means “when I did X, (I found that)…”, reporting a result: [調]{しら}べたところ、[原因]{げんいん}が分かった (When we investigated, we found the cause). Many textbooks teach it at N2.",
          "**Casual forms.** In speech, ばかり often becomes ばっかり or ばっか: 食べたばっかり, ゲームばっか.",
          "**More ばかり patterns.** ～ばかりでなく (not only… but also) works like ～だけでなく ([[dake-de-naku]], Unit 10). ～たばかりに (just because, with regret) is N2.",
          "**In textbooks.** Irodori Pre-Intermediate practices ～たところだ in Lesson 16; Tae Kim covers ところ as an abstract place and ～ばかり for recent actions."
        ]
      },
      related:["koto-ni-suru-naru", "te-form", "nai-and-ta-forms", "n3-grammar-patterns-1"],
      sources:[
        {
          t:"Tae Kim’s Guide to Learning Japanese: Special Expressions with Generic Nouns (ところ as an abstract place)",
          url:"https://guidetojapanese.org/learn/grammar/genericnouns"
        },
        {t:"Tae Kim’s Guide: Time-specific actions (～ばかり for what just happened)", url:"https://guidetojapanese.org/learn/grammar/timeactions"}
      ],
      checked:"2026-11"
    },
    {
      id:"hazu-wake-beki",
      title:"Expectation, conclusion and duty: ～はず, ～わけ, ～べき",
      aka:[
        "should",
        "expected to",
        "no wonder",
        "that means",
        "ought to",
        "～はず",
        "～はずがない",
        "～はずだった",
        "～わけ",
        "～わけだ",
        "～わけがない",
        "～わけではない",
        "～わけにはいかない",
        "～べき",
        "～べきではない",
        "hazu",
        "wake",
        "beki"
      ],
      tags:["japanese", "grammar", "n3"],
      summary:"Three N3 words for reasoning and values: はず (what you expect from what you know), わけ (what follows, what explains it), べき (what ought to be done), with their negatives.",
      levels:{
        starter:[
          "English “should” covers two ideas, and Japanese splits them.",
          "**はず** is for what you have good reason to expect: 電車は三時に着くはずです (The train should arrive at three). [鍵]{かぎ}はかばんに入れたはずです (I’m sure I put the key in my bag).",
          "**べき** is for what ought to be done: [約束]{やくそく}は[守]{まも}るべきです (You should keep your promises). It is strong, so for friendly advice use ～たほうがいい.",
          "**わけ** says that something follows from the facts, or that a fact explains something: [窓]{まど}が開いていた。どうりで[寒]{さむ}いわけだ (The window was open. No wonder it’s cold). つまり、来月から東京で[働]{はたら}くわけですね (So that means you’ll be working in Tokyo from next month).",
          "Each has a useful negative: はずがない (no way), べきではない (shouldn’t), and わけではない (it’s not that…)."
        ],
        builder:[
          {
            table:[
              ["Form", "Meaning", "Example"],
              ["plain + はずだ", "should, is expected to", "休みのはずだ / [静]{しず}かなはずだ"],
              ["～はずがない", "there’s no way", "そんなはずがない"],
              ["～はずだった", "was supposed to (but)", "着くはずだったのに"],
              ["～わけだ", "it follows; no wonder; so you mean", "それで[上手]{じょうず}なわけだ"],
              ["～わけがない", "there’s no way", "分かるわけがない"],
              ["～わけではない", "it’s not (necessarily) that", "[嫌]{きら}いなわけではない"],
              ["dictionary form + べきだ", "ought to (する: すべき)", "[謝]{あやま}るべきだ"],
              ["～べきではない", "ought not to", "言うべきではない"],
              ["～べきだった", "should have", "[予約]{よやく}するべきだった"]
            ]
          },
          "**Attaching.** All three work like nouns. はず and わけ take plain forms, な after な-adjectives; nouns take の before はず, but な (or という) before わけ: 休みのはず, 休みなわけ. べき follows only the dictionary form.",
          "**はず or わけ?** はず predicts something not yet checked. わけ makes sense of facts already on the table, or sums up what someone said (つまり～わけですね). In the “no wonder” use they overlap: どうりで[寒]{さむ}いわけだ / [寒]{さむ}いはずだ.",
          "**はずがない or わけがない?** Both mean “no way”, and both are usually natural. わけがない can feel a little more emotional and conversational.",
          "**べき and politeness.** べき states a duty or a principle. Used about people in general, or in opinions (～べきだと思います), it is fine; aimed at a listener, especially a superior, it can sound preachy."
        ],
        pro:[
          "**はず and intention.** はず reports a judgment based on facts, so it isn’t used for your own intentions; use つもり. About yourself it signals an external plan: [明日]{あした}は九時に出発するはずだ (we’re supposed to leave at nine).",
          "**Negatives of はず.** Tae Kim notes that the expected negative is ～はずがない or ～はずはない, and that はずじゃない is mainly used when confirming something positively (～はずじゃないか？, “shouldn’t it be…?”). Set phrases such as こんなはずじゃなかった (this isn’t how it was supposed to be) are the main exception.",
          "**More わけ.** Tae Kim defines わけ as “meaning; reason; can be deduced”, used for conclusions anyone could reach from the information given, and distinguishes it from the explanatory の ([[n-desu]]). He also covers ～わけにはいかない (can’t possibly, a stronger and more formal “must not”: 今度は[負]{ま}けるわけにはいかない) and わけない meaning “easy”. Other common phrases: というわけで (and so, that’s how), [申]{もう}し[訳]{わけ}ない (I’m terribly sorry), 言い[訳]{わけ} (an excuse).",
          "**Partial negation.** ～わけではない and ～ことはない are taught together in Unit 10 ({{partial-negation}}).",
          "**べき in detail.** べき comes from the classical auxiliary べし. With する, both するべき and すべき are standard; Tae Kim notes the short form applies to する only. Before a noun, べき modifies directly: するべきこと (things you should do), 注意すべき[点]{てん} (points to watch). Written Japanese also has べく (in order to) and べからず (must not), seen on old-style signs. Tae Kim defines べき as “not absolute, but strongly recommended” and warns that it can’t be used for suggestions like “you should go to the doctor”.",
          "**In writing.** Reports use ～はずである, ～わけである and ～べきである; ～べきだ is common in opinion essays. See {{sentence-endings-japanese}}."
        ]
      },
      related:["koto-ni-suru-naru", "volitional-form", "explaining-n-desu", "appearance-sou-you-rashii", "n3-grammar-patterns-1"],
      sources:[
        {
          t:"Tae Kim’s Guide to Learning Japanese: Things that should be a certain way (はず, べき, べく, べからず)",
          url:"https://guidetojapanese.org/learn/grammar/should"
        },
        {t:"Tae Kim’s Guide: Hypothesizing and Concluding (わけ, ～わけがない, ～わけにはいかない)", url:"https://guidetojapanese.org/learn/grammar/reasoning"}
      ],
      checked:"2026-11"
    },
    {
      id:"wishes-and-causes",
      title:"Wishes and causes: ～てほしい, ～ばいい, おかげで, せいで, ～ば～ほど",
      aka:[
        "want someone to",
        "I hope",
        "I wish",
        "thanks to",
        "because of",
        "the more the more",
        "～てほしい",
        "～ないでほしい",
        "～ばいい",
        "～ばいいのに",
        "おかげで",
        "おかげさまで",
        "せいで",
        "せいか",
        "～ば～ほど",
        "okage de",
        "sei de"
      ],
      tags:["japanese", "grammar", "n3"],
      summary:"Wishing others would act (～てほしい), advice and hopes (～ばいい, ～といい, ～ばいいのに), crediting or blaming a cause (おかげで, せいで, せいか), and “the more…, the more…” (～ば～ほど).",
      levels:{
        starter:[
          "**～てほしい** says what you want someone else to do: [友達]{ともだち}に[手伝]{てつだ}ってほしい (I want my friend to help). The negative is ～ないでほしい. It states a wish; to ask politely, use ～ていただけませんか.",
          "**～ばいい** has two jobs: advice (“all you need to do is”): 分からなければ、聞けばいいですよ; and hopes: [明日]{あした}[晴]{は}れればいいなあ. For wishing someone well, ～といいですね is the most common: 早く元気になるといいですね.",
          "**おかげで** (thanks to) gives a cause of a good result, with thanks: 先生のおかげで[合格]{ごうかく}できました. **せいで** (because of) gives a cause of a bad result, with blame: [雪]{ゆき}のせいで電車が[遅]{おく}れました. For no feeling either way, use から or ので.",
          "**～ば～ほど** means “the more…, the more…”: [練習]{れんしゅう}すればするほど[上手]{じょうず}になる."
        ],
        builder:[
          {
            table:[
              ["Pattern", "Form", "Example"],
              ["～てほしい", "person に + て-form + ほしい", "弟に早く帰ってきてほしい"],
              ["～ないでほしい", "ない-form + でほしい", "うそをつかないでほしい"],
              ["～ばいい", "ば-form + いい", "ここを[押]{お}せばいい"],
              ["～ばいいのに", "ば-form + いいのに", "もっと休めばいいのに"],
              ["おかげで", "noun + の, a plain form, or な-adjective + な", "駅が近いおかげで"],
              ["せいで", "noun + の, a plain form, or な-adjective + な", "[寝]{ね}不足のせいで"],
              ["～ば～ほど", "ば-form + plain form + ほど", "高ければ高いほど"]
            ]
          },
          "**～てほしい.** The person who should act takes に; for weather and events, が: 雨がやんでほしい. For a third person, ～てほしがっている. Among friends, ～てほしいんだけど is a gentle way to ask.",
          "**Advice and hopes.** ～ばいい, ～といい and ～たらいい overlap; ～といいですね is the usual good wish. ～ばいいのに wishes for what isn’t so; aimed at the listener it can sound like a complaint. ～ばよかった is regret (Unit 6).",
          "**おかげで and せいで.** Both carry the speaker’s evaluation; から and ので are neutral, and ために (because of) is neutral and formal. おかげで with a bad result is sarcastic. おかげさまで is a polite set reply about your own good news.",
          "**～ば～ほど.** Verbs: すればするほど; い-adjectives: 安ければ安いほど; な-adjectives, less often: [簡単]{かんたん}なら[簡単]{かんたん}なほど, or [簡単]{かんたん}であればあるほど. The first part can be dropped: 考えるほど分からなくなる."
        ],
        pro:[
          "**Evaluation in cause expressions.** The Japan Foundation’s teaching column on expressing reasons describes おかげで as used for a benefit, often with gratitude, and also for a disadvantage with criticism or sarcasm, which is milder than せいで. せいで always marks a disadvantage and blame, and can be self-critical: [寝]{ね}る前にコーヒーを飲んだせいで、ゆうべは[眠]{ねむ}れなかった. から and ので are the neutral choices.",
          "**More forms.** ～おかげだ and ～せいだ end a sentence: [合格]{ごうかく}できたのは先生のおかげだ. ～せいか and ～おかげか hedge the cause (“perhaps because”). ～のせいにする means “blame it on”.",
          "**～てほしい and its neighbors.** ～てもらいたい is close in meaning to ～てほしい, and ～ていただきたい is its humble, more polite form, common in announcements: [列]{れつ}に[並]{なら}んでいただきたいと思います. Both ～ないでほしい and ～てほしくない are used for “I don’t want you to”. Tae Kim notes that ～てほしい is not used very often as a request, and points to request forms instead.",
          "**～ばいいのに and ～たらいいのに.** Both express a wish against reality. About other people they can sound like criticism, so they are best used with close friends or about situations: 駅がもっと近ければいいのに.",
          "**～ば～ほど details.** Tae Kim describes the pattern with verbs and い-adjectives, notes ～たら～ほど as possible for verbs, and says the な-adjective version with なら is rarely seen, although many textbooks teach it alongside ～であればあるほど. With nouns, ～であればあるほど is used: 有名であればあるほど[忙]{いそが}しくなる. ほど alone, for degree (“to the extent that”), is covered in Unit 10 ({{degree-hodo-kurai}})."
        ]
      },
      related:["giving-and-receiving", "conditionals-to-ba-tara-nara", "purpose-you-ni-tame-ni", "degree-hodo-kurai", "n3-grammar-patterns-1"],
      sources:[
        {
          t:"国際交流基金『日本語教育通信』文法を楽しく「表現意図 -理由-」(Japan Foundation teaching column on おかげで, せいで, から, ので)",
          url:"https://www.jpf.go.jp/j/project/japanese/teach/tsushin/grammar/201612.html"
        },
        {
          t:"Tae Kim’s Guide to Learning Japanese: Desire and Suggestions (欲しい with the て-form)",
          url:"https://www.guidetojapanese.org/learn/grammar/desire"
        },
        {t:"Tae Kim’s Guide: Expressing Amounts (ほど and ～ば～ほど)", url:"https://guidetojapanese.org/learn/grammar/amount"}
      ],
      checked:"2026-11"
    },
    {
      id:"compound-particles",
      title:"Compound particles: について, にたいして, として, にとって, によって",
      aka:[
        "compound particles",
        "fukugou joshi",
        "複合助詞",
        "about",
        "toward",
        "as",
        "for",
        "depending on",
        "について",
        "に対して",
        "にたいして",
        "として",
        "にとって",
        "によって",
        "による",
        "によっては"
      ],
      tags:["japanese", "grammar", "n3", "particles"],
      summary:"Five particles built from a particle + a verb’s て-form: について (about), に[対]{たい}して (toward, against; whereas), として (as), にとって (for, from the point of view of) and によって (depending on, by, because of), with their noun-modifying forms.",
      levels:{
        starter:[
          "Some Japanese “particles” are really a particle plus a frozen verb. They work like English prepositions.",
          "**について** (about): the topic of talking, thinking or research. [歴史]{れきし}について[調]{しら}べる (research history).",
          "**に[対]{たい}して** (toward, against): the target of an attitude or action. 先生に[対]{たい}して[失礼]{しつれい}だ (rude to the teacher). It also means “whereas”.",
          "**として** (as): a role. [通訳]{つうやく}として[働]{はたら}く (work as an interpreter).",
          "**にとって** (for): the point of view of a judgment. 私にとって大切だ (important to me).",
          "**によって** (depending on, by means of, because of): 国によって[違]{ちが}う (differs from country to country).",
          "Before a noun they change: についての, に[対]{たい}する, としての, にとっての, による."
        ],
        builder:[
          {
            table:[
              ["Particle", "Noun relates as", "Goes with", "Before a noun"],
              ["について", "content", "speak, think, research", "についての"],
              ["に[対]{たい}して", "target; contrast", "attitudes, reactions", "に[対]{たい}する"],
              ["として", "role", "work, come, use", "としての"],
              ["にとって", "judge (viewpoint)", "evaluations", "にとっての"],
              ["によって", "what it depends on; means; cause", "differ, change; formal", "による"]
            ]
          },
          "**Content or target?** [息子]{むすこ}について[説明]{せつめい}する: explain about my son. [息子]{むすこ}に[対]{たい}して[説明]{せつめい}する: explain to my son. Research verbs take only について.",
          "**Viewpoint or target?** 私にとって大切な人 (important to me) vs 私に[対]{たい}して親切な人 (kind to me). にとって needs an evaluation; ✗ 私にとって[賛成]{さんせい}です.",
          "**Role or viewpoint?** [留学生]{りゅうがくせい}として (in the role of a student) vs [留学生]{りゅうがくせい}にとって (for students, from their point of view).",
          "**Useful extras.** としては (for a…, as far as… goes); によっては (in some cases); によると (according to, a source); ～のに[対]{たい}して (whereas). In everyday speech, “by means of” is usually で."
        ],
        pro:[
          "**What the research shows.** Sugimura compared native speakers and Chinese-speaking learners choosing between について, に[対]{たい}して and にとって. Native speakers chose consistently for each type of predicate; intermediate learners split their choices, and について remained hard even for advanced learners (except with 考える). The study follows earlier work: について keeps a sense of closeness to its object and suits thinking, speaking and research; に[対]{たい}して marks a target with a sense of direction or counter-action, and suits opposing and responding; にとって marks the standpoint of an evaluation, usually a person.",
          "**Overlaps.** Some predicates accept two particles with a small difference: [生徒]{せいと}の[疑問]{ぎもん}について／に[対]{たい}して答える. Evaluative words that also describe an effect, such as [有害]{ゆうがい}だ (harmful), accept にとって and, a little less naturally, に[対]{たい}して, while [難]{むずか}しすぎる accepts only にとって (Yokota 2006, cited by Sugimura).",
          "**Formal and written variants.** に[関]{かん}して / に[関]{かん}する (about; more formal than について), において / における (in, at), に[対]{たい}し and により (written forms without て), につき (per: [一人]{ひとり}につき千円, ¥1,000 per person; also “due to” on notices), につきまして (polite について). The Academic Japanese track lists more ([[fukugou-joshi]]).",
          "**として in more patterns.** として～ない with “one” means “not a single”: [誰一人]{だれひとり}として[来]{こ}なかった (not a single person came). Tae Kim presents として as と + する, alongside ～としたら and ～としても (Unit 10).",
          "**によって and the passive.** For the creator of a work, the passive uses によって rather than に ({{passive-form}}). For causes in the news, によって and により are common: 大雨により、運転を[見合]{みあ}わせています."
        ]
      },
      related:["passive-form", "particles-o-ni-de", "keigo-system", "reading-kanji-compounds", "n3-grammar-patterns-1"],
      sources:[
        {
          t:"杉村泰「日本語の複合助詞「について」「に対して」「にとって」の選択──日本語母語話者と中国人日本語学習者の比較──」『名古屋大学人文学研究論集』2 (repository PDF)",
          url:"https://nagoya.repo.nii.ac.jp/record/27802/files/jouhunu_2_147.pdf"
        },
        {t:"Tae Kim’s Guide to Learning Japanese: Using 「方」 and 「よる」 (によって, によると)", url:"https://guidetojapanese.org/learn/grammar/comparison"}
      ],
      checked:"2026-11"
    },
    {
      id:"n3-grammar-patterns-1",
      title:"N3 grammar patterns I at a glance",
      aka:["N3 grammar", "JLPT N3 grammar", "N3 grammar list", "N3 patterns"],
      tags:["japanese", "grammar", "n3", "jlpt"],
      summary:"A one-page map of the N3 grammar in Unit 9: purpose and change, decisions, timing, expectation and duty, wishes and causes, and five compound particles.",
      levels:{
        starter:[
          "N3 is the middle of the JLPT’s five levels. The official description says that at N3 you can understand everyday written materials with specific content, grasp newspaper headlines, and follow everyday conversations at near-natural speed.",
          "N3 grammar is mostly **patterns**: ready-made combinations that join ideas, built on forms you learned at N5 and N4 (dictionary, ない, た, て and potential forms).",
          "This unit covers the first half: why you do something (ように, ために), how things change (ようにする, ようになる), who decides (ことにする, ことになる), when exactly (ところ, ばかり), how you know (はず, わけ, べき), wishes and causes (てほしい, ばいい, おかげで, せいで, ば～ほど) and compound particles (について, に[対]{たい}して, として, にとって, によって). Unit 10 continues.",
          "The JLPT publishes no official grammar list, so N3 lists differ between textbooks ({{jlpt-overview}})."
        ],
        builder:[
          {
            table:[
              ["Pattern", "Meaning", "Example"],
              ["～ために", "in order to", "[留学]{りゅうがく}するために"],
              ["～ように", "so that", "[忘]{わす}れないように"],
              ["～ようにする", "make a point of", "毎日歩くようにしている"],
              ["～ようになる", "come to; become able to", "読めるようになった"],
              ["～ことにする", "decide to", "やめることにした"],
              ["～ことになる", "it is decided", "[転勤]{てんきん}することになった"],
              ["～ところ", "about to; in the middle of; just did", "出かけるところだ"],
              ["～たばかり", "only just", "[来]{き}たばかりだ"],
              ["～はず", "should (expectation)", "着くはずだ"],
              ["～わけ", "it follows; no wonder", "それで[寒]{さむ}いわけだ"],
              ["～べき", "ought to", "[守]{まも}るべきだ"],
              ["～てほしい", "want someone to", "[来]{き}てほしい"],
              ["～ばいい", "all you need to do; I hope", "聞けばいい"],
              ["おかげで / せいで", "thanks to; because of", "[雪]{ゆき}のせいで"],
              ["～ば～ほど", "the more…, the more", "すればするほど"],
              ["について, に[対]{たい}して, として, にとって, によって", "about, toward, as, for, depending on", "国によって[違]{ちが}う"]
            ]
          },
          "The details are in {{purpose-you-ni-tame-ni}}, {{koto-ni-suru-naru}}, {{tokoro-and-bakari}}, {{hazu-wake-beki}}, {{wishes-and-causes}} and {{compound-particles}}.",
          "**Using the table.** Cover the example column, read the pattern and its meaning, and make an example of your own. Then check the form in the lesson."
        ],
        pro:[
          "**Near neighbors.** The pairs that cause most mistakes, and that tests like to check: ために vs ように (deliberate action vs hoped-for result), ようにする vs ようになる (effort vs change), ことにする vs ことになる, たところ vs たばかり (and てばかり), はず vs べき (expectation vs duty), わけがない vs わけではない, おかげで vs せいで, にとって vs に[対]{たい}して, and について vs に[対]{たい}して.",
          "**Real overlaps.** Some choices are open: [上手]{じょうず}になるために／ように, ～たところ／～たばかり for “this very moment”, どうりで～わけだ／～はずだ, ～はずがない／～わけがない, and a few predicates with について or に[対]{たい}して. When native speakers accept both, the choice is about nuance, not right and wrong.",
          "**Edges of the list.** Because there is no official list, several patterns here (～ように, ～ことにする, ～ことになる, ～ところ, ～はず, ～てほしい) appear at N4 in some textbooks and reference sites, and in the Japan Foundation’s Irodori Pre-Intermediate course. This track teaches them at N3 with fuller contrasts. Don’t worry if your textbook draws the line elsewhere.",
          "**Practice.** Irodori Pre-Intermediate (free from the Japan Foundation) practices several of these patterns in everyday situations, with audio: ～ことになった (Lesson 1), ～てほしいんですが (Lesson 11), ～ことにする (Lesson 12), にとって (Lesson 14), ～たところだ (Lesson 16) and ～はずだ (Lesson 18). For kanji and vocabulary at this level, the Kanji Lab has N3 decks."
        ]
      },
      related:[
        "n4-grammar-patterns",
        "n5-grammar-patterns",
        "jlpt-overview",
        "purpose-you-ni-tame-ni",
        "koto-ni-suru-naru",
        "tokoro-and-bakari",
        "hazu-wake-beki",
        "wishes-and-causes",
        "compound-particles"
      ],
      sources:[
        {
          t:"JLPT (Japan Foundation and JEES): N1–N5 Summary of Linguistic Competence Required for Each Level",
          url:"https://www.jlpt.jp/e/about/levelsummary.html"
        },
        {
          t:"IRODORI Pre-Intermediate (The Japan Foundation): table of contents with grammar points by lesson (PDF)",
          url:"https://www.irodori.jpf.go.jp/assets/data/pre-intermediate/pdf/ZZ_contents_en.pdf"
        }
      ],
      checked:"2026-11"
    }
  ],
  terms:[
    {
      id:"tame-ni",
      term:"～ために (in order to; because of)",
      def:"Dictionary form or noun + の + ために: in order to, for the sake of, when the same person does a deliberate action ([留学]{りゅうがく}するために、[健康]{けんこう}のために). After a past form or a state it means “because of” (formal).",
      codex:"purpose-you-ni-tame-ni"
    },
    {
      id:"you-ni",
      term:"～ように (so that)",
      def:"Dictionary form or ない-form + ように: so that a hoped-for result comes about, usually after potential forms, ない-forms and verbs for things that happen by themselves ([忘]{わす}れないように、見えるように).",
      codex:"purpose-you-ni-tame-ni"
    },
    {
      id:"you-ni-suru",
      term:"～ようにする (make a point of)",
      def:"Dictionary form or ない-form + ようにする: make an ongoing effort to do, or to make sure of, something (毎日歩くようにしています; [遅]{おく}れないようにしてください).",
      codex:"purpose-you-ni-tame-ni"
    },
    {
      id:"you-ni-naru",
      term:"～ようになる (come to, become able to)",
      def:"Verb + ようになる: a change in habit or ability has come about ([泳]{およ}げるようになりました). For “no longer”, ～なくなる is usual.",
      codex:"purpose-you-ni-tame-ni"
    },
    {
      id:"koto-ni-suru",
      term:"～ことにする (decide to)",
      def:"Dictionary form or ない-form + ことにする: the speaker decides ([留学]{りゅうがく}することにしました). ～ことにしている: a personal rule.",
      codex:"koto-ni-suru-naru"
    },
    {
      id:"koto-ni-naru",
      term:"～ことになる (it is decided)",
      def:"Dictionary form or ない-form + ことになる: a decision or arrangement presented as coming from others or circumstances ([転勤]{てんきん}することになりました); also used modestly for one’s own big news. ～ことになっている: an official rule or plan.",
      codex:"koto-ni-suru-naru"
    },
    {
      id:"ru-tokoro",
      term:"～るところ (about to)",
      def:"Dictionary form + ところだ: just about to do something (これから出かけるところです). With だった it means “almost (but didn’t)”.",
      codex:"tokoro-and-bakari"
    },
    {
      id:"te-iru-tokoro",
      term:"～ているところ (in the middle of)",
      def:"～ている + ところだ: right in the middle of doing something (今、[晩]{ばん}ご飯を作っているところです).",
      codex:"tokoro-and-bakari"
    },
    {
      id:"ta-tokoro",
      term:"～たところ (have just)",
      def:"た-form + ところだ: have just this moment done something (ちょうど今、着いたところです). Only for the moment straight after an action.",
      codex:"tokoro-and-bakari"
    },
    {
      id:"bakari",
      term:"～ばかり (just did; nothing but)",
      def:"After a た-form, “only a short time ago”, as the speaker feels it (先月買ったばかりのスマホ). After a noun, or in ～てばかりいる, “nothing but” (ゲームばかりしている).",
      codex:"tokoro-and-bakari"
    },
    {
      id:"hazu",
      term:"～はず (should, is expected to)",
      def:"Plain form (noun + の, な-adjective + な) + はずだ: what you expect from what you know (着くはずです). ～はずがない: there’s no way. ～はずだった: was supposed to.",
      codex:"hazu-wake-beki"
    },
    {
      id:"wake",
      term:"～わけ (it follows; no wonder)",
      def:"Plain form + わけだ: a conclusion that follows from known facts, a reason that explains something (どうりで[寒]{さむ}いわけだ), or a summing-up (つまり～わけですね). ～わけがない: no way; ～わけではない: it’s not that.",
      codex:"hazu-wake-beki"
    },
    {
      id:"beki",
      term:"～べき (ought to)",
      def:"Dictionary form + べきだ (する: するべき or すべき): what ought to be done. Negative: ～べきではない; past: ～べきだった (should have). Strong; for friendly advice, use ～たほうがいい.",
      codex:"hazu-wake-beki"
    },
    {
      id:"te-hoshii",
      term:"～てほしい (want someone to)",
      def:"Person に + て-form + ほしい: you want someone else to do something ([手伝]{てつだ}ってほしい); ～ないでほしい: you want them not to. A wish, not a polite request.",
      codex:"wishes-and-causes"
    },
    {
      id:"ba-ii",
      term:"～ばいい (all you need to do; I hope)",
      def:"ば-form + いい: advice that one step is enough (聞けばいいですよ), a hope ([晴]{は}れればいいなあ), or, with のに, a wish against reality (～ばいいのに).",
      codex:"wishes-and-causes"
    },
    {
      id:"okage-de",
      term:"おかげで (thanks to)",
      def:"Noun + の, or a plain form, + おかげで: gives the cause of a good result, with thanks (先生のおかげで). With a bad result it is sarcastic. おかげさまで: a polite set reply.",
      codex:"wishes-and-causes"
    },
    {
      id:"sei-de",
      term:"せいで (because of, to blame)",
      def:"Noun + の, or a plain form, + せいで: gives the cause of a bad result and blames it ([雪]{ゆき}のせいで). ～せいか: perhaps because.",
      codex:"wishes-and-causes"
    },
    {
      id:"ba-hodo",
      term:"～ば～ほど (the more…, the more…)",
      def:"The same word twice: ば-form, then plain form + ほど ([練習]{れんしゅう}すればするほど、安ければ安いほど).",
      codex:"wishes-and-causes"
    },
    {
      id:"ni-tsuite",
      term:"について (about)",
      def:"Noun + について: the topic or content of talking, thinking, writing or research ([歴史]{れきし}について[調]{しら}べる). Before a noun: についての.",
      codex:"compound-particles"
    },
    {
      id:"ni-taishite",
      term:"にたいして (toward, against; whereas)",
      def:"Noun + に[対]{たい}して: the target of an attitude, feeling or action (先生に[対]{たい}して[失礼]{しつれい}だ); after ～の, “whereas”. Before a noun: に[対]{たい}する.",
      codex:"compound-particles"
    },
    {
      id:"to-shite",
      term:"として (as)",
      def:"Noun + として: in the role, status or capacity of ([通訳]{つうやく}として[働]{はたら}く). としては: for a… Before a noun: としての.",
      codex:"compound-particles"
    },
    {
      id:"ni-totte",
      term:"にとって (for, to)",
      def:"Noun + にとって: the point of view from which something is judged, with evaluations such as 大切 or [難]{むずか}しい (私にとって大切だ). Not used with action verbs. Before a noun: にとっての.",
      codex:"compound-particles"
    },
    {
      id:"ni-yotte",
      term:"によって (depending on; by; because of)",
      def:"Noun + によって: depending on (国によって[違]{ちが}う), by means of or because of (formal), and the creator in a passive. によっては: in some cases. Before a noun: による.",
      codex:"compound-particles"
    }
  ],
  bank:[
    {
      id:"e3u9-q01",
      lesson:"e3u9-l1",
      level:1,
      q:"Choose the word for the gap: 「家族の（　）、毎日[働]{はたら}いています。」 (I work every day for my family.)",
      options:[
        {t:"ために", ok:true, why:"Noun + のために means “for (the sake of)”: 家族のために."},
        {t:"ように", why:"Noun + のように means “like”: “I work like my family”. That isn’t the meaning here."},
        {t:"ことに", why:"ことに follows a verb in ～ことにする, not a noun + の."},
        {t:"ところ", why:"ところ marks a moment in an action; it doesn’t mean “for”."}
      ]
    },
    {
      id:"e3u9-q02",
      lesson:"e3u9-l1",
      level:2,
      q:"Choose the word for the gap: 「電車に[間]{ま}に[合]{あ}う（　）、タクシーで駅へ行きました。」",
      options:[
        {t:"ように", ok:true, why:"[間]{ま}に[合]{あ}う (be in time) is a result, not an action you choose, so ように: “so that I would be in time”."},
        {t:"ために", why:"ために needs an action the subject chooses to do. Being in time is a result, so ように fits."},
        {t:"のために", why:"のために follows a noun. After a verb there is no の, and a result like being in time takes ように."},
        {t:"ないように", why:"This would mean “so that I wouldn’t be in time”, the opposite of why you take a taxi."}
      ]
    },
    {
      id:"e3u9-q03",
      lesson:"e3u9-l1",
      level:2,
      q:"Rodrigo studies kanji every day. His goal is being able to read the newspaper. Choose the word: 「新聞が読める（　）、毎日漢字を勉強しています。」",
      options:[
        {t:"ように", ok:true, why:"読める is a potential form, a state rather than an action, so ように: “so that I can read”."},
        {t:"ために", why:"ために follows an action you choose. A potential form such as 読める takes ように."},
        {t:"のために", why:"のために follows a noun. After a verb there is no の, and the potential form needs ように anyway."},
        {t:"ないように", why:"読めるないように isn’t a form: ない would replace る (読めないように), and it would mean “so that I can’t read”."}
      ]
    },
    {
      id:"e3u9-q04",
      lesson:"e3u9-l6",
      level:1,
      q:"What does ～ようにしています express, as in 毎日[野菜]{やさい}を食べるようにしています?",
      options:[
        {t:"An effort or habit you keep up on purpose", ok:true, why:"“I make a point of eating vegetables every day.”"},
        {t:"A change that came about by itself", why:"That is ～ようになる: 食べるようになりました (I’ve started eating them)."},
        {t:"A polite instruction to someone else", why:"That is ～ようにしてください: 食べるようにしてください."},
        {t:"A goal you act on", why:"A goal with an action after it is ～ために: [野菜]{やさい}を食べるために…"}
      ]
    },
    {
      id:"e3u9-q05",
      lesson:"e3u9-l6",
      level:2,
      q:"Kaito’s doctor told him to sleep more. Kaito says: 「医者に、もっと[寝]{ね}る（　）言われました。」 Choose the word.",
      options:[
        {t:"ように", ok:true, why:"～ように言う reports an instruction; in the passive, ～ように言われる means “was told to”."},
        {t:"ために", why:"ために gives a purpose. “I was told in order to sleep more” isn’t the meaning; a reported instruction uses ように."},
        {t:"ことに", why:"～ことに言われる is not a pattern. Reported instructions use ～ように言う."},
        {t:"ところ", why:"ところ marks a moment in an action, not the content of an instruction."}
      ]
    },
    {
      id:"e3u9-q06",
      lesson:"e3u9-l6",
      level:3,
      q:"Cheska couldn’t ride a bicycle as a child. At twenty-nine she took lessons in Shioura, and now she can. Which sentence describes this?",
      options:[
        {t:"自転車に[乗]{の}れるようになりました。", ok:true, why:"Potential form + ようになる: a change in ability, “I’ve become able to ride a bike”."},
        {
          t:"自転車に[乗]{の}れるようにしました。",
          why:"～ようにする means making an effort or arranging things so that something is possible. It doesn’t report the change in her ability."
        },
        {t:"自転車に[乗]{の}れるようにしてください。", why:"This asks someone else to make sure they can ride a bike. It doesn’t describe Cheska."},
        {t:"自転車に[乗]{の}るようにしています。", why:"This means “I make a point of riding my bike”, a habit she keeps up, not a new ability."}
      ]
    },
    {
      id:"e3u9-q07",
      lesson:"e3u9-l6",
      level:3,
      q:"Yến used to drink coffee every day. Recently she has lost interest and doesn’t drink it anymore. She didn’t decide this; it just happened. Which sentence fits?",
      options:[
        {t:"[最近]{さいきん}、コーヒーを飲まなくなりました。", ok:true, why:"～なくなる is the everyday way to say a habit has stopped by itself."},
        {
          t:"[最近]{さいきん}、コーヒーを飲まないようにしています。",
          why:"This is a deliberate effort: “I try not to drink coffee”. Yến made no effort; she just lost interest."
        },
        {t:"[最近]{さいきん}、コーヒーが飲めるようになりました。", why:"This says she has become able to drink coffee, the opposite direction."},
        {
          t:"[最近]{さいきん}、コーヒーが飲めなくなりました。",
          why:"This says she can no longer drink it, for example for health reasons. She still could; she just doesn’t want to."
        }
      ]
    },
    {
      id:"e3u9-q08",
      lesson:"e3u9-l6",
      level:2,
      q:"A notice at a sports center says: 「[貴重品]{きちょうひん}は[置]{お}いていかないようにしてください。」 What does it ask?",
      options:[
        {t:"Please don’t leave valuables behind.", ok:true, why:"ない-form + ようにしてください: a polite “please make sure not to”."},
        {t:"Please leave your valuables here.", why:"That would be [置]{お}いていってください, without the negative."},
        {t:"Valuables can no longer be left here.", why:"That would be ～[置]{お}いていけなくなりました, a change. ～ようにしてください is an instruction."},
        {
          t:"Valuables are left here so that they are safe.",
          why:"The sentence asks you to do something; it doesn’t describe what happens to valuables."
        }
      ]
    },
    {
      id:"e3u9-q09",
      lesson:"e3u9-l1",
      level:3,
      q:"On a station display you read: 「[事故]{じこ}のため、電車が[遅]{おく}れています。」 What does it mean?",
      options:[
        {t:"Trains are delayed because of an accident.", ok:true, why:"In notices and announcements, noun + のため often means “because of”."},
        {
          t:"Trains are delayed in order to cause an accident.",
          why:"ため can mean “in order to”, but an accident is not a goal. Here it gives a cause."
        },
        {
          t:"Trains are delayed for the accident victims’ benefit.",
          why:"のために can mean “for the benefit of” a person, but an accident is not someone you help."
        },
        {t:"Trains are delayed so that there will be no accident.", why:"“So that there will be no accident” would be [事故]{じこ}が起きないように."}
      ]
    },
    {
      id:"e3u9-q10",
      lesson:"e3u9-l2",
      level:1,
      q:"What does ～ことにする tell you about a decision?",
      options:[
        {t:"The speaker made it.", ok:true, why:"～ことにする reports the speaker’s own decision: [留学]{りゅうがく}することにしました (I’ve decided to study abroad)."},
        {t:"Other people or circumstances made it.", why:"That is ～ことになる."},
        {t:"It is an official rule.", why:"That is ～ことになっている."},
        {t:"Nobody made it: it is a change that came about.", why:"A change that came about is ～ようになる, from Lesson 2."}
      ]
    },
    {
      id:"e3u9-q11",
      lesson:"e3u9-l2",
      level:2,
      q:"Toby’s friend from his English-teaching days now works for a company, and it has told him he will move to its Fukuoka office. The friend tells Toby: 「来月から[福岡]{ふくおか}に[転勤]{てんきん}する（　）。」",
      options:[
        {t:"ことになりました", ok:true, why:"The company decided, so ～ことになりました: “it’s been decided that I’ll transfer”."},
        {t:"ことにしました", why:"～ことにしました says that the friend decided himself. His company made the decision."},
        {t:"ようになりました", why:"～ようになりました reports a change in ability or habit, not an arrangement made by a company."},
        {t:"ようにしました", why:"～ようにしました is an effort the speaker makes. The transfer was decided for him."}
      ]
    },
    {
      id:"e3u9-q12",
      lesson:"e3u9-l2",
      level:2,
      q:"Yến has her own rule: she doesn’t eat after nine at night. She says: 「夜九時を[過]{す}ぎたら食べない（　）。」",
      options:[
        {t:"ことにしています", ok:true, why:"A personal rule that holds over time: ～ことにしている."},
        {t:"ことになっています", why:"～ことになっている is an official rule or arrangement, made by others. This is her own rule."},
        {t:"ようになっています", why:"～ようになっている describes how a system works or a change that has come about, not a personal rule."},
        {t:"ことになりました", why:"～ことになりました is one decision made by others. Her rule is her own, and it holds over time."}
      ]
    },
    {
      id:"e3u9-q13",
      lesson:"e3u9-l7",
      level:1,
      q:"Which word makes the sentence mean “The meeting is just about to start”? 「これから[会議]{かいぎ}が始まる（　）です。」",
      options:[
        {t:"ところ", ok:true, why:"Dictionary form + ところ: just about to."},
        {t:"ように", why:"ように needs する or なる after it, or a second half of the sentence. It doesn’t mean “about to”."},
        {t:"ばかり", why:"ばかり after a dictionary form doesn’t mean “about to”."},
        {t:"ことに", why:"ことに needs する or なる after it, and it is about decisions."}
      ]
    },
    {
      id:"e3u9-q14",
      lesson:"e3u9-l7",
      level:2,
      q:"A friend calls and asks if you are free to talk. You are busy cooking at this moment. You say: 「ごめん、今料理を（　）。」",
      options:[
        {t:"しているところ", ok:true, why:"～ているところ: right in the middle of doing something."},
        {t:"したところ", why:"～たところ means you have just finished cooking, so you would be free."},
        {t:"するところ", why:"Dictionary form + ところ means you are about to start, not busy right now."},
        {t:"したばかり", why:"～たばかり means you cooked a short time ago; it doesn’t say you are busy now."}
      ]
    },
    {
      id:"e3u9-q15",
      lesson:"e3u9-l7",
      level:2,
      q:"Which sentence is natural?",
      options:[
        {t:"先週[引]{ひ}っ[越]{こ}してきたばかりです。", ok:true, why:"～たばかり works for a period that feels short to the speaker, even a week."},
        {t:"先週[引]{ひ}っ[越]{こ}してきたところです。", why:"～たところ is only for the moment straight after an action. Last week is too long ago."},
        {t:"先週[引]{ひ}っ[越]{こ}してくるところです。", why:"Dictionary form + ところ means “about to”, which clashes with 先週 (last week)."},
        {t:"先週[引]{ひ}っ[越]{こ}してきてばかりいます。", why:"～てばかりいる means “does nothing but”, which doesn’t fit a single move."}
      ]
    },
    {
      id:"e3u9-q16",
      lesson:"e3u9-l7",
      level:3,
      q:"Toby was leaving for the airport when he saw his passport still on the table. He grabbed it just in time. He says: 「もう少しでパスポートを（　）。」",
      options:[
        {t:"[忘]{わす}れるところでした", ok:true, why:"Dictionary form + ところでした: it almost happened, but didn’t."},
        {t:"[忘]{わす}れたところでした", why:"With the た-form, this would mean “I had just forgotten it”, not “I nearly forgot”."},
        {t:"[忘]{わす}れたばかりでした", why:"～たばかり means it happened a short time before; he didn’t actually forget it."},
        {t:"[忘]{わす}れることにしました", why:"This means “I decided to forget it”."}
      ]
    },
    {
      id:"e3u9-q17",
      lesson:"e3u9-l7",
      level:1,
      q:"What does 「弟はゲームをしてばかりいます。」 mean?",
      options:[
        {t:"My younger brother only plays games.", ok:true, why:"て-form + ばかりいる: he does nothing but play games, too much of one thing."},
        {t:"My younger brother has just played a game.", why:"“Just did” is ～たばかり, with the た-form: ゲームをしたばかりです."},
        {t:"My younger brother is about to play a game.", why:"“About to” is dictionary form + ところ: するところです."},
        {t:"My younger brother has decided to play games.", why:"A decision would be ゲームをすることにしました."}
      ]
    },
    {
      id:"e3u9-q18",
      lesson:"e3u9-l2",
      level:3,
      q:"On your first day at a new office, a colleague tells you: 「ここでは、入る前に名前を書くことになっています。」 What is he telling you?",
      options:[
        {
          t:"Writing your name first is the rule here.",
          ok:true,
          why:"～ことになっている: an official rule or arrangement. Here you write your name before going in."
        },
        {t:"He has decided to write his name before going in.", why:"His own decision would be ～ことにしました, and he is explaining a rule to you."},
        {t:"He makes a point of writing his name.", why:"His own effort would be 書くようにしています. ～ことになっている is a rule made by others."},
        {t:"People have recently become able to write their names.", why:"A change would be ～ようになりました."}
      ]
    },
    {
      id:"e3u9-q19",
      lesson:"e3u9-l3",
      level:1,
      q:"How does a noun such as 休み attach to はず?",
      options:[
        {t:"With の: 休みのはず", ok:true, why:"Nouns take の before はず."},
        {t:"With な: 休みなはず", why:"な is for な-adjectives ([静]{しず}かなはず). 休み is a noun."},
        {t:"With だ: 休みだはず", why:"だ doesn’t come before はず."},
        {t:"Directly: 休みはず", why:"A noun can’t attach directly; it needs の."}
      ]
    },
    {
      id:"e3u9-q20",
      lesson:"e3u9-l3",
      level:2,
      q:"The store opens at ten, and it is now eleven. You say: 「もう十一時だから、店は開いている（　）です。」",
      options:[
        {t:"はず", ok:true, why:"An expectation from what you know (the opening time): はず."},
        {t:"べき", why:"べき is about what ought to be done. A store being open isn’t a duty here."},
        {t:"ところ", why:"ところ marks a moment in an action; it doesn’t give your expectation."},
        {t:"ばかり", why:"ばかり after ～ている doesn’t express an expectation."}
      ]
    },
    {
      id:"e3u9-q21",
      lesson:"e3u9-l3",
      level:1,
      q:"How do you say “should not say” with べき?",
      options:[
        {t:"言うべきではない", ok:true, why:"The negative goes on the end: dictionary form + べきではない."},
        {t:"言わないべきだ", why:"Textbooks don’t use ない + べき. The negative is べきではない."},
        {t:"言うべきない", why:"べき works like a noun, so its negative is ではない (or じゃない), not ない alone."},
        {t:"言ったべきではない", why:"べき follows the dictionary form, not the た-form."}
      ]
    },
    {
      id:"e3u9-q22",
      lesson:"e3u9-l3",
      level:2,
      q:"Your team has practiced hard all year. You say, confidently: “There’s no way we’ll lose.” 「あんなに[練習]{れんしゅう}したんだから、[負]{ま}ける（　）。」",
      options:[
        {t:"はずがない", ok:true, why:"～はずがない: there’s no way."},
        {t:"はずだ", why:"This says “we should lose”, the opposite of what you mean."},
        {t:"べきだ", why:"This says “we ought to lose”, which makes no sense here."},
        {t:"ところだ", why:"[負]{ま}けるところだ means “we are just about to lose”, the opposite of your confidence."}
      ]
    },
    {
      id:"e3u9-q23",
      lesson:"e3u9-l8",
      level:2,
      q:"A classmate says: 「[明日]{あした}から一週間、国に帰ります。」 You sum up: “So that means you’ll miss next week’s classes.” 「じゃあ、来週の[授業]{じゅぎょう}は休む（　）ね。」",
      options:[
        {t:"わけです", ok:true, why:"わけ sums up a conclusion that follows from what you’ve just heard."},
        {t:"べきです", why:"べき says what someone ought to do. You are drawing a conclusion, not giving advice."},
        {t:"はずがありません", why:"This means “there’s no way you’ll miss them”, the opposite of the conclusion."},
        {t:"ところでした", why:"Dictionary form + ところでした means “almost”, which doesn’t fit."}
      ]
    },
    {
      id:"e3u9-q24",
      lesson:"e3u9-l8",
      level:3,
      q:"Kaito has always been a great cook. Today he tells you his family runs a soba restaurant. You say: “So that’s why you’re such a good cook!” 「それで料理が[上手]{じょうず}な（　）ね。」",
      options:[
        {t:"わけです", ok:true, why:"You knew the fact (he cooks well) and have just learned the reason: わけだ, “that explains it”."},
        {t:"べきです", why:"べき would say he ought to be a good cook, as a duty."},
        {t:"ところです", why:"ところ marks the moment of an action; it doesn’t explain a reason."},
        {t:"ようにします", why:"～ようにする is making an effort, and it follows a verb, not an adjective with な."}
      ]
    },
    {
      id:"e3u9-q25",
      lesson:"e3u9-l8",
      level:2,
      q:"Choose the ending: “It’s not that I have no money, but I don’t want to buy it now.” 「お金がない（　）が、今は買いたくない。」",
      options:[
        {t:"わけではない", ok:true, why:"～わけではない denies a conclusion the listener might draw, without denying everything."},
        {t:"わけがない", why:"～わけがない means “there’s no way I have no money”, which doesn’t lead into “but I don’t want to buy it”."},
        {t:"はずだ", why:"This would mean “I expect I have no money”."},
        {t:"べきだ", why:"べき follows the dictionary form of a verb and means “ought to”."}
      ]
    },
    {
      id:"e3u9-q26",
      lesson:"e3u9-l3",
      level:3,
      q:"Rodrigo didn’t book a hotel for the festival weekend. He never planned to, and now every hotel is full. He regrets it: 「もっと早く[予約]{よやく}する（　）。」",
      options:[
        {t:"べきだった", ok:true, why:"～べきだった: should have (done the right thing), a regret."},
        {t:"はずだった", why:"～はずだった means “was supposed to”, an expectation or plan that didn’t happen. Rodrigo never planned to book."},
        {t:"ところだった", why:"Dictionary form + ところだった means “almost booked”, which isn’t what happened."},
        {t:"つもりだった", why:"～つもりだった means “I intended to”. Rodrigo never planned to book."}
      ]
    },
    {
      id:"e3u9-q27",
      lesson:"e3u9-l3",
      level:2,
      q:"Mariya is talking about her own plan: “I intend to study abroad next year.” 「来年、[留学]{りゅうがく}する（　）です。」",
      options:[
        {t:"つもり", ok:true, why:"つもり is a person’s own intention."},
        {t:"はず", why:"はず is an expectation based on facts, not a statement of your own intention."},
        {t:"べき", why:"べき says what ought to be done, a duty, not a personal plan."},
        {t:"ところ", why:"Dictionary form + ところ is the moment just before an action, not a plan for next year."}
      ]
    },
    {
      id:"e3u9-q28",
      lesson:"e3u9-l4",
      level:1,
      q:"In ～てほしい, which particle usually marks the person you want to do the action?",
      options:[
        {t:"に", ok:true, why:"[友達]{ともだち}に[手伝]{てつだ}ってほしい: the person who should act takes に."},
        {t:"を", why:"を marks the object of the action, not the person you want to act."},
        {t:"で", why:"で marks a place or a means."},
        {t:"と", why:"と means “with” or “and” here, not the person who should act."}
      ]
    },
    {
      id:"e3u9-q29",
      lesson:"e3u9-l4",
      level:2,
      q:"Complete the wish: “I want my parents to stay well forever.” 「[両親]{りょうしん}にはいつまでも元気で（　）。」",
      options:[
        {t:"いてほしい", ok:true, why:"いる in the て-form + ほしい: you want someone else to be or do something."},
        {t:"いたい", why:"～たい is about yourself: “I want to stay well”."},
        {t:"いてほしがる", why:"～てほしがる describes a third person’s wish, not your own."},
        {t:"いるほしい", why:"ほしい follows the て-form, not the dictionary form."}
      ]
    },
    {
      id:"e3u9-q30",
      lesson:"e3u9-l4",
      level:3,
      q:"Mariya needs her professor to write a recommendation letter. What should she say to the professor?",
      options:[
        {t:"[推薦状]{すいせんじょう}を書いていただけませんか。", ok:true, why:"A polite request with ～ていただけませんか suits a professor."},
        {t:"[推薦状]{すいせんじょう}を書いてほしいです。", why:"～てほしいです states her wish directly. To a professor it can sound like a demand."},
        {t:"[推薦状]{すいせんじょう}を書きたいです。", why:"～たい is about herself: “I want to write a recommendation letter”."},
        {t:"[推薦状]{すいせんじょう}を書いてほしがっています。", why:"～てほしがっている describes a third person’s wish."}
      ]
    },
    {
      id:"e3u9-q31",
      lesson:"e3u9-l9",
      level:2,
      q:"Choose the word: 「[友達]{ともだち}が[手伝]{てつだ}ってくれた（　）、[引]{ひ}っ[越]{こ}しが早く終わりました。」",
      options:[
        {t:"おかげで", ok:true, why:"A good result, with thanks to the friend: おかげで."},
        {t:"せいで", why:"せいで blames a cause for a bad result. Finishing early is good."},
        {t:"のに", why:"のに means “even though”, which contradicts the good result."},
        {t:"ように", why:"ように gives a purpose (“so that”), not a cause."}
      ]
    },
    {
      id:"e3u9-q32",
      lesson:"e3u9-l9",
      level:3,
      q:"Building work next door kept Rodrigo awake all night, and he is annoyed. Which word puts the blame on the building work? 「[隣]{となり}の工事の（　）、ぜんぜん[眠]{ねむ}れなかった。」",
      options:[
        {t:"せいで", ok:true, why:"せいで gives the cause of a bad result and blames it."},
        {t:"おかげで", why:"おかげで means “thanks to”. With a bad result it sounds sarcastic or half-joking, not a plain complaint."},
        {t:"ために", why:"Noun + のために can give a cause, but it is neutral and formal: it doesn’t blame."},
        {t:"ように", why:"Noun + のように means “like”, not “because of”."}
      ]
    },
    {
      id:"e3u9-q33",
      lesson:"e3u9-l9",
      level:1,
      q:"A neighbor asks you 「お元気ですか。」 Which reply politely thanks them for their concern?",
      options:[
        {t:"はい、おかげさまで。", ok:true, why:"おかげさまで is the set phrase for this: “Yes, thank you (for asking)”."},
        {t:"はい、せいで。", why:"せいで blames a cause and can’t stand alone as a reply."},
        {t:"はい、おかげで。", why:"おかげで needs a cause before it (先生のおかげで). The set reply is おかげさまで."},
        {t:"はい、ばいい。", why:"ばいい follows a ば-form and gives advice or a hope."}
      ]
    },
    {
      id:"e3u9-q34",
      lesson:"e3u9-l9",
      level:2,
      q:"How do you say “the cheaper, the better” with 安い?",
      options:[
        {t:"安ければ安いほどいい", ok:true, why:"い-adjective: ば-form (～ければ), then the plain form + ほど."},
        {t:"安いば安いほどいい", why:"The ば-form of an い-adjective is ～ければ, not ～いば."},
        {t:"安ければ安ければほどいい", why:"The second word is in the plain form: 安いほど."},
        {t:"安いほど安ければいい", why:"The order is reversed: the ば-form comes first."}
      ]
    },
    {
      id:"e3u9-q35",
      lesson:"e3u9-l4",
      level:2,
      q:"You ask a passer-by for directions: “How do I get to the station?” 「駅までどうやって行け（　）ですか。」",
      options:[
        {t:"ばいい", ok:true, why:"どうやって～ばいいですか asks what you should do."},
        {t:"てほしい", why:"ほしい follows a て-form (行って), and “want someone to” doesn’t fit a request for directions."},
        {t:"ばよかった", why:"～ばよかった is regret about the past: “I should have gone”."},
        {t:"ばいいのに", why:"～ばいいのに is a wish against reality, and it can’t be a question asking for directions."}
      ]
    },
    {
      id:"e3u9-q36",
      lesson:"e3u9-l4",
      level:3,
      q:"Your friend only told you about the party after it had ended. You say: 「もっと早く言ってくれればよかったのに。」 What do you mean?",
      options:[
        {t:"I wish you had told me sooner.", ok:true, why:"～ばよかったのに: a wish about the past, often with a mild complaint."},
        {t:"Thank you for telling me so early.", why:"Thanks would use ありがとう. ～ばよかったのに expresses regret."},
        {t:"Tell me early next time, or else.", why:"The sentence is about the past (よかった), not an instruction for next time."},
        {t:"I’m glad you told me early.", why:"They didn’t tell you early; のに shows the wish didn’t come true."}
      ]
    },
    {
      id:"e3u9-q37",
      lesson:"e3u9-l10",
      level:1,
      q:"Which compound particle means “about”, giving the topic of talking, thinking or research?",
      options:[
        {t:"について", ok:true, why:"について marks the topic or content: [歴史]{れきし}について話す."},
        {t:"として", why:"として means “as”, a role."},
        {t:"にとって", why:"にとって means “for, from the point of view of”, with evaluations."},
        {t:"によって", why:"によって means “depending on”, “by means of” or “because of”."}
      ]
    },
    {
      id:"e3u9-q38",
      lesson:"e3u9-l5",
      level:2,
      q:"Choose the form before the noun: 「[環境]{かんきょう}（　）本を読みました。」 (I read a book about the environment.)",
      options:[
        {t:"についての", ok:true, why:"Before a noun, について becomes についての."},
        {t:"について", why:"について ends in a て-form, so it can’t go straight before a noun: add の."},
        {t:"に[対]{たい}する", why:"に[対]{たい}する marks a target of an attitude, not the content of a book."},
        {t:"に[対]{たい}しての", why:"に[対]{たい}しての also marks a target. A book is about its content: についての."}
      ]
    },
    {
      id:"e3u9-q39",
      lesson:"e3u9-l10",
      level:2,
      q:"Choose the particle: 「[留学生]{りゅうがくせい}（　）、アルバイトの[情報]{じょうほう}は大切だ。」 (For international students, information about part-time jobs is important.)",
      options:[
        {t:"にとって", ok:true, why:"An evaluation (大切) from the students’ point of view: にとって."},
        {t:"に[対]{たい}して", why:"に[対]{たい}して marks the target of an attitude or action, not the point of view of a judgment."},
        {t:"として", why:"として gives a role (“as international students”), which doesn’t fit an evaluation like this."},
        {t:"について", why:"について gives the topic of talking or thinking. The sentence judges importance from the students’ side."}
      ]
    },
    {
      id:"e3u9-q40",
      lesson:"e3u9-l10",
      level:2,
      q:"Kaito works at a convenience store as a part-timer. Choose the particle: 「アルバイト（　）[働]{はたら}いています。」",
      options:[
        {t:"として", ok:true, why:"として gives the role in which someone acts."},
        {t:"にとって", why:"にとって needs an evaluation, and it can’t go with an action like working."},
        {t:"について", why:"について means “about”; he isn’t working “about” a part-timer."},
        {t:"によって", why:"によって means “depending on” or “by means of”."}
      ]
    },
    {
      id:"e3u9-q41",
      lesson:"e3u9-l10",
      level:2,
      q:"Choose the particle: 「大西先生は学生（　）とても親切です。」 (Professor Ōnishi is very kind to her students.)",
      options:[
        {t:"にたいして", ok:true, why:"Kindness is an attitude aimed at someone: にたいして (written に[対]{たい}して) marks the target."},
        {t:"にとって", why:"にとって gives the point of view of an evaluation. For kindness aimed at someone, use に[対]{たい}して."},
        {t:"として", why:"として means “as”: “kind as a student”, which isn’t the meaning."},
        {t:"によって", why:"によって means “depending on”: “kind depending on the student”, which isn’t the meaning."}
      ]
    },
    {
      id:"e3u9-q42",
      lesson:"e3u9-l10",
      level:3,
      q:"A notice at a bus stop says: 「日によっては、バスが三十分以上[遅]{おく}れることがあります。」 What does it mean?",
      options:[
        {
          t:"On some days, the bus is over 30 minutes late.",
          ok:true,
          why:"によっては means “depending on”, “in some cases”: on some days, not every day."
        },
        {t:"Every day, the bus is over 30 minutes late.", why:"によっては picks out some members of a group (some days), not every one."},
        {t:"The bus is never more than 30 minutes late.", why:"～ことがあります says that it sometimes happens. The notice warns about delays."},
        {t:"The date makes the bus late.", why:"によっては isn’t a cause here; it means “depending on the day”."}
      ]
    },
    {
      id:"e3u9-q43",
      lesson:"e3u9-l10",
      level:1,
      q:"Choose the particle: 「[季節]{きせつ}（　）海の色が[変]{か}わります。」 (The color of the sea changes with the seasons.)",
      options:[
        {
          t:"によって",
          ok:true,
          why:"によって means “depending on”, and it goes naturally with verbs of change and difference such as [変]{か}わる and [違]{ちが}う."
        },
        {t:"にとって", why:"にとって gives the point of view of an evaluation, not what something depends on."},
        {t:"について", why:"について gives a topic, “about the seasons”, which doesn’t fit [変]{か}わる here."},
        {t:"として", why:"として gives a role: “as a season”."}
      ]
    },
    {
      id:"e3u9-q44",
      lesson:"e3u9-l10",
      level:1,
      q:"What does によると mean, as in [天気予報]{てんきよほう}によると、[明日]{あした}は雨だそうです?",
      options:[
        {t:"according to (a source of information)", ok:true, why:"によると gives the source, often with ～そうだ or ～らしい at the end."},
        {t:"depending on", why:"That is によって."},
        {t:"in the role of", why:"That is として."},
        {t:"from the point of view of", why:"That is にとって."}
      ]
    },
    {
      id:"e3u9-q45",
      lesson:"e3u9-l10",
      level:3,
      q:"Cheska is writing a report on her research. Which sentence is correct?",
      options:[
        {t:"日本の[祭]{まつ}りについて[調]{しら}べました。", ok:true, why:"Research is about content, so について."},
        {t:"日本の[祭]{まつ}りに[対]{たい}して[調]{しら}べました。", why:"に[対]{たい}して marks the target of an attitude or reaction. With research verbs, only について works."},
        {t:"日本の[祭]{まつ}りにとって[調]{しら}べました。", why:"にとって needs an evaluation, not an action like researching."},
        {t:"日本の[祭]{まつ}りとして[調]{しら}べました。", why:"として gives a role: “researched as a festival”, which isn’t the meaning."}
      ]
    },
    {
      id:"e3u9-q46",
      lesson:"e3u9-l1",
      level:1,
      q:"Which sentence uses ために correctly?",
      options:[
        {t:"パソコンを買うために、お金を[貯]{た}めています。", ok:true, why:"Buying a computer is a goal the speaker acts on, and the same person does both halves: ために."},
        {t:"先生の話がよく聞こえるために、前に[座]{すわ}りました。", why:"聞こえる (be audible) happens to you, so it takes ように: 聞こえるように."},
        {t:"[健康]{けんこう}ために、毎日歩いています。", why:"A noun needs の before ために: [健康]{けんこう}のために."},
        {t:"漢字が読めるために、毎日[練習]{れんしゅう}します。", why:"読める is a potential form, a state: 読めるように."}
      ]
    },
    {
      id:"e3u9-q47",
      lesson:"e3u9-l1",
      level:2,
      q:"Choose the words for the gap: 「[約束]{やくそく}を[忘]{わす}れ（　）、カレンダーに書きました。」 (I wrote it on the calendar so that I wouldn’t forget the appointment.)",
      options:[
        {t:"ないように", ok:true, why:"[忘]{わす}れない + ように: “so that I don’t forget”."},
        {t:"るように", why:"[忘]{わす}れるように would mean “so that I forget”, the opposite."},
        {t:"ないのに", why:"のに means “even though”: “even though I don’t forget, I wrote it down”. For “so that I don’t”, use ～ないように."},
        {t:"るために", why:"Forgetting isn’t a goal you act on, and the meaning needs a negative."}
      ]
    },
    {
      id:"e3u9-q48",
      lesson:"e3u9-l6",
      level:2,
      q:"Aoi didn’t plan it, but since moving near the beach she jogs every morning. Which sentence describes this?",
      options:[
        {t:"毎朝走るようになりました。", ok:true, why:"～ようになる: a new habit that came about."},
        {t:"毎朝走るようにしています。", why:"This stresses her own effort (“I make a point of running”). The question says it just happened."},
        {t:"毎朝走れるようにしてください。", why:"This is an instruction to someone else."},
        {t:"毎朝走らなくなりました。", why:"～なくなる says a habit has stopped, the opposite."}
      ]
    },
    {
      id:"e3u9-q49",
      lesson:"e3u9-l2",
      level:1,
      q:"Kenji wants to tell his colleagues, modestly, that he is getting married. Which sentence fits?",
      options:[
        {t:"[実]{じつ}は、[結婚]{けっこん}することになりました。", ok:true, why:"～ことになりました presents big personal news modestly, as the way things worked out."},
        {t:"[実]{じつ}は、[結婚]{けっこん}するようになりました。", why:"～ようになる is for a change in ability or habit, not a one-time event like a wedding."},
        {t:"[実]{じつ}は、[結婚]{けっこん}することにしています。", why:"～ことにしている is a personal rule that holds over time, not news."},
        {t:"[実]{じつ}は、[結婚]{けっこん}することになっています。", why:"～ことになっている is a rule or a fixed arrangement. For an announcement, use ～ことになりました."}
      ]
    },
    {
      id:"e3u9-q50",
      lesson:"e3u9-l2",
      level:1,
      q:"At a café, Mariya chooses what to drink. Which particle fits? 「私はアイスティー（　）します。」",
      options:[
        {t:"に", ok:true, why:"Noun + にする: “I’ll have, I’ll go with”. With a noun there is no こと."},
        {t:"を", why:"アイスティーをします would mean “I do iced tea”. Choosing is にする."},
        {t:"が", why:"が marks a subject. For “I’ll have…”, use にする."},
        {t:"ことに", why:"ことに follows a verb, not a noun. With a noun, just に: アイスティーにします."}
      ]
    },
    {
      id:"e3u9-q51",
      lesson:"e3u9-l7",
      level:1,
      q:"Which sentence means “I’m in the middle of writing a report”?",
      options:[
        {t:"今、レポートを書いているところです。", ok:true, why:"～ている + ところ: right in the middle of an action."},
        {t:"今、レポートを書くところです。", why:"Dictionary form + ところ means “just about to write”."},
        {t:"今、レポートを書いたところです。", why:"た-form + ところ means “have just finished writing”."},
        {t:"今、レポートを書いてばかりいます。", why:"～てばかりいる means “do nothing but write reports”."}
      ]
    },
    {
      id:"e3u9-q52",
      lesson:"e3u9-l3",
      level:1,
      q:"How does the な-adjective [静]{しず}か attach to はず?",
      options:[
        {t:"[静]{しず}かなはず", ok:true, why:"な-adjectives keep な before はず."},
        {t:"[静]{しず}かのはず", why:"の is for nouns (休みのはず). [静]{しず}か is a な-adjective."},
        {t:"[静]{しず}かだはず", why:"だ doesn’t come before はず."},
        {t:"[静]{しず}かいはず", why:"[静]{しず}か is not an い-adjective; it keeps な."}
      ]
    },
    {
      id:"e3u9-q53",
      lesson:"e3u9-l8",
      level:2,
      q:"Which sentence means “It’s not that I can’t cook”?",
      options:[
        {t:"[料理]{りょうり}ができないわけではありません。", ok:true, why:"～わけではない is a partial denial: “it’s not that…”."},
        {t:"[料理]{りょうり}ができないわけがありません。", why:"～わけがない means “there’s no way”: “There’s no way I can’t cook.”"},
        {t:"[料理]{りょうり}ができないはずです。", why:"This is an expectation: “I expect I can’t cook.”"},
        {t:"[料理]{りょうり}ができないべきではありません。", why:"べき follows the dictionary form, and this doesn’t make sense."}
      ]
    },
    {
      id:"e3u9-q54",
      lesson:"e3u9-l8",
      level:2,
      q:"How does the noun 休み attach to わけ?",
      options:[
        {t:"休みなわけ", ok:true, why:"With わけ, a noun takes な (or という): 休みなわけ."},
        {t:"休みのわけ", why:"の is how a noun attaches to はず (休みのはず). With the grammar わけ, nouns take な."},
        {t:"休みだわけ", why:"だ doesn’t come before わけ; it changes to な."},
        {t:"休みわけ", why:"A noun can’t attach directly; it needs な."}
      ]
    },
    {
      id:"e3u9-q55",
      lesson:"e3u9-l8",
      level:1,
      q:"A friend says: 「来年は一年、[留学]{りゅうがく}します。」 Which reply sums up what she said?",
      options:[
        {t:"つまり、来年は日本にいないわけですね。", ok:true, why:"つまり～わけですね draws the conclusion that follows from what you just heard."},
        {t:"つまり、来年は日本にいないべきですね。", why:"べき says what ought to be. You are drawing a conclusion."},
        {t:"つまり、来年は日本にいないところですね。", why:"ところ marks the moment of an action."},
        {t:"つまり、来年は日本にいないことにしますね。", why:"～ことにする reports your own decision, not a conclusion about her."}
      ]
    },
    {
      id:"e3u9-q56",
      lesson:"e3u9-l4",
      level:2,
      q:"Your roommate always leaves her dishes in the sink. You tell a friend: “I want her to wash the dishes.” 「ルームメイトにお[皿]{さら}を[洗]{あら}って（　）。」",
      options:[
        {t:"ほしい", ok:true, why:"て-form + ほしい: you want someone else to do something."},
        {t:"ほしがっている", why:"～てほしがっている describes a third person’s wish, not your own."},
        {t:"たい", why:"たい follows the ます stem, and it is about yourself: [洗]{あら}いたい."},
        {t:"ばいい", why:"ばいい follows the ば-form ([洗]{あら}えばいい), and it gives advice."}
      ]
    },
    {
      id:"e3u9-q57",
      lesson:"e3u9-l9",
      level:2,
      q:"Kaito’s friend spilled coffee on his laptop. Kaito says, smiling: 「[君]{きみ}のおかげで、パソコンが[壊]{こわ}れたよ。」 How does it sound?",
      options:[
        {t:"Sarcastic, half-joking", ok:true, why:"おかげで with a bad result is ironic: “thanks a lot”. It is milder than せいで."},
        {t:"Sincerely grateful", why:"The result is bad, so real thanks doesn’t fit."},
        {t:"Completely neutral", why:"Neutral would be ので. おかげで always carries a feeling."},
        {t:"A polite set greeting", why:"The set phrase is おかげさまで, used about your own good news."}
      ]
    },
    {
      id:"e3u9-q58",
      lesson:"e3u9-l9",
      level:1,
      q:"Fill the gap for “The more I think, the less I understand”: 「考えれば（　）ほど、分からなくなる。」",
      options:[
        {t:"考える", ok:true, why:"The second word is the dictionary form: 考えれば考えるほど."},
        {t:"考えた", why:"After the ば-form, repeat the verb in the dictionary form, not the past."},
        {t:"考えれば", why:"The ば-form comes only once."},
        {t:"考えて", why:"The second verb isn’t a て-form: 考えるほど."}
      ]
    },
    {
      id:"e3u9-q59",
      lesson:"e3u9-l5",
      level:1,
      q:"Choose the form before the noun: 「日本の[文化]{ぶんか}（　）本を読んでいます。」 (I’m reading a book about Japanese culture.)",
      options:[
        {t:"についての", ok:true, why:"Before a noun, について becomes についての."},
        {t:"について", why:"について can’t go straight before a noun: add の."},
        {t:"に[対]{たい}する", why:"に[対]{たい}する marks a target, not the content of a book."},
        {t:"についてな", why:"な doesn’t join a particle to a noun. Use の: についての本."}
      ]
    },
    {
      id:"e3u9-q60",
      lesson:"e3u9-l5",
      level:2,
      q:"Choose the form before the noun: 「[上司]{じょうし}（　）[失礼]{しつれい}な[態度]{たいど}」 (a rude attitude toward the boss)",
      options:[
        {t:"に[対]{たい}する", ok:true, why:"A target before a noun: に[対]{たい}して becomes に[対]{たい}する."},
        {t:"に[対]{たい}して", why:"に[対]{たい}して ends in a て-form, so it can’t go straight before the noun [失礼]{しつれい}な[態度]{たいど}."},
        {t:"についての", why:"についての gives the content (“an attitude about the boss”). Rudeness is aimed at someone."},
        {t:"について", why:"について gives a topic and can’t go before a noun without の."}
      ]
    },
    {
      id:"e3u9-q61",
      lesson:"e3u9-l5",
      level:2,
      q:"What does this sentence mean? 「兄は外で[遊]{あそ}ぶのが[好]{す}きなのに[対]{たい}して、弟は家で本を読むのが[好]{す}きだ。」",
      options:[
        {
          t:"My older brother likes playing outside, whereas my younger brother likes reading at home.",
          ok:true,
          why:"～のに[対]{たい}して after a plain form sets two facts against each other."
        },
        {
          t:"My older brother likes playing outside even though my younger brother reads at home.",
          why:"のに alone can mean “even though”, but のに[対]{たい}して is a contrast, “whereas”."
        },
        {
          t:"My older brother likes playing outside with my younger brother.",
          why:"The sentence contrasts the two brothers; they don’t play together."
        },
        {
          t:"My older brother is kind to my younger brother, who reads at home.",
          why:"に[対]{たい}して can mark a target, but after a plain form + の it means “whereas”."
        }
      ]
    },
    {
      id:"e3u9-q62",
      lesson:"e3u9-l5",
      level:2,
      q:"Which predicate goes with について, not に[対]{たい}して?",
      options:[
        {t:"[調]{しら}べる (research)", ok:true, why:"Research is about content, so only について works with it."},
        {t:"親切だ (kind)", why:"Kindness is aimed at someone: に[対]{たい}して."},
        {t:"[反対]{はんたい}する (oppose)", why:"Opposing has a target: に[対]{たい}して."},
        {t:"[厳]{きび}しい (strict)", why:"Strictness is aimed at someone: に[対]{たい}して."}
      ]
    },
    {
      id:"e3u9-q63",
      lesson:"e3u9-l5",
      level:1,
      q:"In a polite business email, what does について often become?",
      options:[
        {t:"につきまして", ok:true, why:"につきまして is the polite form of について: [日程]{にってい}につきまして (regarding the schedule)."},
        {t:"に[対]{たい}しまして", why:"This is not the polite form of について; に[対]{たい}して has a different meaning (toward)."},
        {t:"についてです", why:"です after a particle phrase doesn’t make it more polite in the middle of a sentence."},
        {t:"についての", why:"についての is the form before a noun, not a polite form."}
      ]
    }
  ]
});
