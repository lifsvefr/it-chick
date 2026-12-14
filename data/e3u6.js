/* Japanese Foundations · Unit 6 (e3u6) · N4 grammar I */
ICA.addUnit({
  id:"e3u6",
  track:"e3",
  n:6,
  title:"N4 grammar I",
  icon:"🧭",
  blurb:"Saying what you can do (the potential form and ～ことができる). Saying what you will do (the volitional form, ～ようと[思]{おも}う, つもり and [予定]{よてい}). Saying what happens if (と, ば, たら and なら, with a guide for choosing). Saying who gives what to whom, and who does whom a favor (あげる, くれる, もらう and their ～て forms). Saying what you must or don’t have to do, plus ～てしまう and ～ておく. Then guessing with ～かもしれない and ～でしょう, trying things out with ～てみる, and giving advice with ～たほうがいい.",
  goals:[
    "Build the potential form of any verb, use ～ことができる, and recognize ら[抜]{ぬ}き forms such as [見]{み}れる in speech",
    "Build the volitional form, and talk about plans with ～ようと[思]{おも}う and つもり",
    "Build and use the conditionals と, ば, たら and なら, and choose between them with a step-by-step guide",
    "Describe giving, receiving and favors with あげる, くれる and もらう, from the right point of view",
    "Say what you must and don’t have to do, from formal ～なければなりません to casual ～なきゃ",
    "Use ～てしまう for finishing and for regret, and ～ておく for doing things in advance",
    "Guess with ～かもしれない and ～でしょう, try things out with ～てみる, and give advice with ～たほうがいい and ～ないほうがいい"
  ],
  lessons:[
    {
      id:"e3u6-l1",
      title:"The potential form: “can” in one verb",
      minutes:55,
      hook:{
        q:"You want to say “I can eat [納豆]{なっとう}” in a test or a formal email. Which form of [食]{た}べる (eat) do textbooks use for “can eat”?",
        options:["[食]{た}べれる", "[食]{た}べられる", "[食]{た}べける", "[食]{た}べできる"],
        answer:1,
        reveal:"**[食]{た}べられる.** You will often hear [食]{た}べれる in conversation, so it is a very sensible guess. It is a spoken shortcut with the ら dropped. Textbooks, tests and careful writing use the full form, [食]{た}べられる. This lesson shows how to build the “can” form of every verb. The next lesson explains when the short spoken version is fine."
      },
      goals:[
        "Build the potential form of godan and ichidan verbs, and of する and [来]{く}る",
        "Conjugate potential verbs as ichidan verbs: [書]{か}けます, 書けない, 書けた",
        "Tell ability (what a person can do) from possibility (what a situation allows)"
      ],
      learn:[
        {
          h:"Two ways to say “can”",
          body:[
            {
              lead:"Japanese has two main ways to say that you can do something: a special verb form, the potential form, and the longer phrase ～ことができる."
            },
            "The [[potential-form]] changes the verb itself. [話]{はな}す (speak) becomes 話せる (can speak), and 食べる (eat) becomes 食べられる (can eat). The phrase [[koto-ga-dekiru|～ことができる]] keeps the dictionary form and adds “the thing of doing it is possible”: 話すことができる.",
            {
              table:[
                ["Way", "Example", "Meaning"],
                ["potential form", "[日本語]{にほんご}が話せます。", "I can speak Japanese."],
                ["～ことができる", "日本語を話すことができます。", "I can speak Japanese."]
              ]
            },
            "Both mean the same. The potential form is shorter and far more common in conversation. ～ことができる sounds a little more formal, and you see it in notices, rules and writing.",
            "This lesson builds the potential form, the everyday way. The next lesson adds ～ことができる and the particles that go with “can”."
          ]
        },
        {
          h:"Ability and possibility",
          body:[
            "“Can” covers two ideas, in Japanese as in English. One is **ability**: what a person is able to do. The other is **possibility**: what the situation allows.",
            {
              ex:"イエンさんは[漢字]{かんじ}が[読]{よ}めます。\nYến can read kanji. (ability)\n\n[私]{わたし}は[泳]{およ}げません。\nI can’t swim. (ability)\n\nこの[店]{みせ}ではカードが[使]{つか}えます。\nYou can use a card in this store. (possibility)\n\n[駅]{えき}まで[歩]{ある}いて[行]{い}けます。\nYou can walk to the station. (possibility)",
              label:"Ability and possibility"
            }
          ]
        },
        {
          h:"Godan verbs: move to the え row and add る",
          body:[
            "For [[godan-verb|godan verbs]], change the last kana from its う-row sound to the matching え-row sound, then add る. く becomes け, む becomes め, う becomes え, and so on.",
            {
              table:[
                ["Dictionary form", "Potential form", "Meaning"],
                ["[書]{か}く", "書ける", "can write"],
                ["行く", "行ける", "can go"],
                ["[泳]{およ}ぐ", "[泳]{およ}げる", "can swim"],
                ["話す", "話せる", "can speak"],
                ["[待]{ま}つ", "[待]{ま}てる", "can wait"]
              ]
            }
          ]
        },
        {
          h:"Potential forms of verbs ending in ぶ, む, る and う",
          body:[
            "The same move works for every other godan ending: ぶ becomes べ, む becomes め, る becomes れ, and う becomes え. Then add る.",
            {
              table:[
                ["Dictionary form", "Potential form", "Meaning"],
                ["[遊]{あそ}ぶ", "[遊]{あそ}べる", "can play"],
                ["読む", "読める", "can read"],
                ["[帰]{かえ}る", "[帰]{かえ}れる", "can go home"],
                ["[買]{か}う", "[買]{か}える", "can buy"]
              ]
            },
            "Watch verbs ending in う: the え-row partner of う is え, so [買]{か}う becomes [買]{か}える and [会]{あ}う (meet) becomes [会]{あ}える. And good news: 行く, the exception in the て-form, is regular here: 行ける."
          ]
        },
        {
          h:"The godan pattern on one card",
          body:[
            {
              fig:"<svg viewBox=\"0 0 340 380\"><defs><marker id=\"e3u6a1\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path class=\"d-inkf\" d=\"M0 0L10 5L0 10z\"/></marker></defs><text x=\"170\" y=\"20\" text-anchor=\"middle\">Godan potential: う row → え row + る</text><text class=\"s\" x=\"62\" y=\"44\" text-anchor=\"middle\">last kana</text><text class=\"s\" x=\"200\" y=\"44\" text-anchor=\"middle\">potential ending</text><rect class=\"d-lup\" x=\"30\" y=\"52\" width=\"64\" height=\"300\" rx=\"8\" stroke-width=\"2\"/><rect class=\"d-sage\" x=\"160\" y=\"52\" width=\"80\" height=\"300\" rx=\"8\" stroke-width=\"2\"/><text x=\"62\" y=\"80\" text-anchor=\"middle\">う</text><text x=\"200\" y=\"80\" text-anchor=\"middle\">える</text><text x=\"62\" y=\"112\" text-anchor=\"middle\">く</text><text x=\"200\" y=\"112\" text-anchor=\"middle\">ける</text><text x=\"62\" y=\"144\" text-anchor=\"middle\">ぐ</text><text x=\"200\" y=\"144\" text-anchor=\"middle\">げる</text><text x=\"62\" y=\"176\" text-anchor=\"middle\">す</text><text x=\"200\" y=\"176\" text-anchor=\"middle\">せる</text><text x=\"62\" y=\"208\" text-anchor=\"middle\">つ</text><text x=\"200\" y=\"208\" text-anchor=\"middle\">てる</text><text x=\"62\" y=\"240\" text-anchor=\"middle\">ぬ</text><text x=\"200\" y=\"240\" text-anchor=\"middle\">ねる</text><text x=\"62\" y=\"272\" text-anchor=\"middle\">ぶ</text><text x=\"200\" y=\"272\" text-anchor=\"middle\">べる</text><text x=\"62\" y=\"304\" text-anchor=\"middle\">む</text><text x=\"200\" y=\"304\" text-anchor=\"middle\">める</text><text x=\"62\" y=\"336\" text-anchor=\"middle\">る</text><text x=\"200\" y=\"336\" text-anchor=\"middle\">れる</text><path class=\"d-ink\" d=\"M100 76H152M100 108H152M100 140H152M100 172H152M100 204H152M100 236H152M100 268H152M100 300H152M100 332H152\" stroke-width=\"1.5\" marker-end=\"url(#e3u6a1)\"/><text class=\"s\" x=\"250\" y=\"80\">かう</text><text class=\"s\" x=\"250\" y=\"112\">かく</text><text class=\"s\" x=\"250\" y=\"144\">およぐ</text><text class=\"s\" x=\"250\" y=\"176\">はなす</text><text class=\"s\" x=\"250\" y=\"208\">まつ</text><text class=\"s\" x=\"250\" y=\"240\">しぬ</text><text class=\"s\" x=\"250\" y=\"272\">あそぶ</text><text class=\"s\" x=\"250\" y=\"304\">よむ</text><text class=\"s\" x=\"250\" y=\"336\">かえる</text></svg>",
              alt:"Two columns. On the left, the last kana of godan verbs: う, く, ぐ, す, つ, ぬ, ぶ, む, る. Arrows lead to the right column of potential endings: える, ける, げる, せる, てる, ねる, べる, める, れる. Example verbs beside them: かう, かく, およぐ, はなす, まつ, しぬ, あそぶ, よむ, かえる.",
              cap:"Every godan verb follows the same move: the last kana slides from the う row to the え row of the kana table, and る is added."
            },
            "Say a few pairs aloud: [書]{か}く, 書ける; [読]{よ}む, 読める; [待]{ま}つ, [待]{ま}てる. The rhythm helps the rule stick."
          ]
        },
        {
          h:"Your turn 1",
          body:[
            "Write the potential form of each godan verb in hiragana. Then say it aloud.",
            {
              ol:[
                "[飲]{の}む (drink)",
                "[使]{つか}う (use)",
                "[走]{はし}る (run; ます-form [走]{はし}ります)",
                "[急]{いそ}ぐ (hurry)",
                "[持]{も}つ (hold, carry)",
                "[呼]{よ}ぶ (call)"
              ]
            },
            "The answers are at the start of the next part."
          ]
        },
        {
          h:"Ichidan verbs: る → られる",
          body:[
            "**Answers to Your turn 1.** 1 のめる ([飲]{の}める), 2 つかえる ([使]{つか}える: う → え), 3 はしれる ([走]{はし}れる), 4 いそげる ([急]{いそ}げる), 5 もてる ([持]{も}てる), 6 よべる ([呼]{よ}べる). Each last kana moved to the え row, and る was added.",
            "For [[ichidan-verb|ichidan verbs]], drop る and add られる.",
            {
              table:[
                ["Dictionary form", "Potential form", "Meaning"],
                ["食べる", "食べられる", "can eat"],
                ["[見]{み}る", "見られる", "can see, can watch"],
                ["[起]{お}きる", "[起]{お}きられる", "can get up"],
                ["[着]{き}る", "[着]{き}られる", "can wear"],
                ["[教]{おし}える", "[教]{おし}えられる", "can teach"]
              ]
            }
          ]
        },
        {
          h:"する and くる",
          body:[
            "The two [[irregular-verb|irregular verbs]] need learning by heart:",
            {
              table:[["Dictionary form", "Potential form", "Note"], ["する", "できる", "a different verb altogether"], ["[来]{く}る", "[来]{こ}られる", "read こられる"]]
            },
            "できる also replaces する in compound verbs: [勉強]{べんきょう}する → [勉強]{べんきょう}できる, [運転]{うんてん}する (drive) → [運転]{うんてん}できる. (The next lesson shows できる straight after a noun: [運転]{うんてん}ができます, “I can drive”.)",
            "As with the て-form, the group decides everything, and the ます-form tells you the group. 見ます has lost its る, so 見る is ichidan: 見られる. [帰]{かえ}ります keeps a り, so [帰]{かえ}る is godan: [帰]{かえ}れる. If you need a reminder, see {{verb-groups}}."
          ]
        },
        {
          h:"Your turn 2",
          body:[
            "Check each ます-form to find the group. Then write the potential form in hiragana.",
            {
              ol:[
                "[起]{お}きる ([起]{お}きます, get up)",
                "[帰]{かえ}る ([帰]{かえ}ります, go home)",
                "[借]{か}りる ([借]{か}ります, borrow)",
                "[入]{はい}る ([入]{はい}ります, enter)",
                "[来]{く}る (come)",
                "[運転]{うんてん}する (drive)"
              ]
            },
            "The answers are at the start of the next part."
          ]
        },
        {
          h:"Potential verbs are ichidan verbs",
          body:[
            "**Answers to Your turn 2.** 1 おきられる (ichidan: る → られる). 2 かえれる (godan, because of [帰]{かえ}ります: る → れる). 3 かりられる (ichidan: [借]{か}ります has simply lost る). 4 はいれる (godan, like [帰]{かえ}る). 5 こられる. 6 うんてんできる ([運転]{うんてん}できる). If you mixed up 2 and 3, compare their ます-forms again: [帰]{かえ}ります keeps a り, [借]{か}ります does not.",
            "Here is a piece of good news. Every potential verb, whatever group it came from, is itself an ichidan verb: it conjugates by dropping る. So you already know all its forms.",
            {
              table:[
                ["Form", "From 書く", "From 食べる"],
                ["polite", "書けます", "食べられます"],
                ["polite negative", "書けません", "食べられません"],
                ["polite past", "書けました", "食べられました"],
                ["plain negative", "書けない", "食べられない"],
                ["plain past", "書けた", "食べられた"],
                ["て-form", "書けて", "食べられて"]
              ]
            }
          ]
        },
        {
          h:"Potential verbs in sentences",
          body:[
            {
              ex:"[昨日]{きのう}の[夜]{よる}は、あまり[寝]{ね}られませんでした。\nI couldn’t sleep much last night.\n\nやっと[自転車]{じてんしゃ}に[乗]{の}れた！\nI could finally ride a bike! (casual)\n\n[明日]{あした}のパーティーに[来]{こ}られますか。\nCan you come to the party tomorrow?",
              label:"Potential verbs in sentences"
            },
            {
              tip:"Practice potential forms in pairs: 書く → 書ける → 書けません. Saying the negative out loud is useful, because “I can’t…” is one of the things you will need most."
            }
          ]
        },
        {
          h:"Worked example: a job interview",
          body:[
            {
              ex:"[面接官]{めんせつかん}：[何語]{なにご}が話せますか。\nオルワ：[英語]{えいご}とフランス語が話せます。日本語も[少]{すこ}し話せます。\n[面接官]{めんせつかん}：[車]{くるま}の[運転]{うんてん}はできますか。\nオルワ：はい、できます。\n[面接官]{めんせつかん}：[土曜日]{どようび}も[来]{こ}られますか。\nオルワ：すみません、[土曜日]{どようび}は[来]{こ}られません。\n\nInterviewer: Which languages can you speak?\nOluwa: I can speak English and French. I can speak a little Japanese too.\nInterviewer: Can you drive?\nOluwa: Yes, I can.\nInterviewer: Can you also come on Saturdays?\nOluwa: I’m sorry, I can’t come on Saturdays.",
              label:"Worked example: a job interview"
            },
            "Notice how the answers reuse the verb from the question: 話せますか → 話せます, できますか → できます. That is the natural way to say yes or no in Japanese. Notice also that the interviewer, who is at the workplace, asks [来]{こ}られますか (can you come here?)."
          ]
        },
        {
          h:"Your turn 3",
          body:[
            "Say each sentence in polite Japanese with a potential verb. Write it down, then read it aloud. The verb you need is given.",
            {
              ol:[
                "I can’t swim. ([泳]{およ}ぐ)",
                "I couldn’t buy a ticket. ([切符]{きっぷ}, ticket; [買]{か}う)",
                "Can you eat raw fish? ([生]{なま}の[魚]{さかな}, raw fish; [食]{た}べる)",
                "I can come on Sunday. ([日曜日]{にちようび}; [来]{く}る)"
              ]
            },
            "The answers are at the start of the next part."
          ]
        },
        {
          h:"Common mistakes",
          body:[
            "**Answers to Your turn 3.** 1 [泳]{およ}げません。 2 [切符]{きっぷ}が[買]{か}えませんでした。 3 [生]{なま}の[魚]{さかな}が[食]{た}べられますか。 4 [日曜日]{にちようび}は[来]{こ}られます。 (は adds “on Sunday, at least”; [日曜日]{にちようび}に[来]{こ}られます is fine too.) In 2 and 3, が marks what you can or can’t do. The next lesson explains が and を with potential verbs.",
            {
              table:[
                ["✗ Mistake", "✓ Correct", "Why"],
                ["書けれる", "書ける", "Godan: just え row + る. Don’t add れ twice."],
                ["[帰]{かえ}られる", "[帰]{かえ}れる", "[帰]{かえ}る is godan ([帰]{かえ}ります): え row + る."],
                ["すられる, するできる", "できる", "The potential of する is できる."],
                ["きられる (for “can come”)", "[来]{こ}られる", "Read こられる, not き."]
              ]
            },
            "One more thing to watch for later: the ichidan potential 食べられる looks exactly like the passive “is eaten”. Unit 7 teaches the passive ({{passive-form}}); context almost always tells you which is meant.",
            "Potential forms take practice. If they feel slow at first, that is normal: say a few aloud each day, and they will start to come by themselves."
          ]
        },
        {h:"Key words", body:[{terms:["potential-form"]}]}
      ],
      try:[
        {
          id:"e3u6-l1-x1",
          after:2,
          type:"mcq",
          q:"話す (speak) is a godan verb. What is its potential form?",
          options:[
            {t:"話せる", ok:true, why:"す moves to the え row (せ) and る is added."},
            {t:"話される", why:"This is the passive (“is spoken”), which Unit 7 teaches. The potential of a godan verb is え row + る: 話せる."},
            {t:"話すられる", why:"られる is for ichidan verbs, and it replaces る. 話す is godan: 話せる."},
            {t:"話しれる", why:"し is the い-row sound (as in 話します). The potential uses the え row: せ."}
          ]
        },
        {
          id:"e3u6-l1-x11",
          after:3,
          type:"type",
          q:"Type the potential form of [会]{あ}う (meet). Type it in hiragana (romaji works too: it turns into kana as you type).",
          answer:"あえる",
          accept:["会える"],
          hint:"う moves to the え row, then add る.",
          hint2:"The え-row partner of う is え.",
          wrongs:[
            {v:"あわれる", why:"That is the passive (“is met”), which Unit 7 teaches. The potential of a godan verb is え row + る: あえる."},
            {v:"あいれる", why:"い is the い-row sound (as in [会]{あ}います). The potential uses the え row: え."},
            {v:"あえれる", why:"There is only one る: う → え, then る. No extra れ."}
          ],
          why:"[会]{あ}う ends in う, and the え-row partner of う is え: [会]{あ}える, “can meet”.",
          book:"Write the potential form of 会う (あう, meet) in hiragana."
        },
        {
          id:"e3u6-l1-x12",
          after:4,
          type:"mcq",
          say:"私は泳げます。",
          q:"Listen. What does the speaker say?",
          options:[
            {
              t:"I can swim.",
              ok:true,
              why:"You heard: [私]{わたし}は[泳]{およ}げます。 [泳]{およ}げる is the potential of [泳]{およ}ぐ: ぐ moves to the え row (げ) and る is added."
            },
            {t:"I swim.", why:"That would be [泳]{およ}ぎます, with ぎ. You heard げ, the え-row sound of the potential: [泳]{およ}げます."},
            {t:"I can’t swim.", why:"That would end in ません: [泳]{およ}げません. You heard げます."},
            {t:"Let’s swim.", why:"That would be [泳]{およ}ぎましょう. You heard [泳]{およ}げます, “can swim”."}
          ],
          book:"In the app you hear: 私は泳げます。(わたしはおよげます。) What does the speaker say?"
        },
        {
          id:"e3u6-l1-x13",
          after:6,
          type:"type",
          say:"起きる",
          q:"Listen to a verb in its dictionary form. Type its potential form in hiragana.",
          answer:"おきられる",
          accept:["起きられる"],
          hint2:"The ます-form is [起]{お}きます. Which group is that?",
          wrongs:[
            {v:"おきれる", why:"That is the short spoken form without ら. The next lesson explains it. Textbooks and writing use the full form: おきられる."},
            {v:"おきける", why:"That treats the verb as godan. [起]{お}きる is ichidan ([起]{お}きます), so drop る and add られる."},
            {v:"おけれる", why:"Ichidan verbs keep their stem: [起]{お}き + られる."}
          ],
          why:"You heard [起]{お}きる (get up). It is ichidan ([起]{お}きます), so る → られる: [起]{お}きられる.",
          book:"In the app you hear a verb: 起きる (おきる, get up). Write its potential form in hiragana."
        },
        {
          id:"e3u6-l1-x2",
          after:7,
          type:"sort",
          q:"Sort these verbs by how their potential form is made. (Check the ます-form if you are unsure of the group.)",
          buckets:["え row + る (godan)", "る → られる (ichidan)", "becomes できる"],
          items:[
            {t:"書く (write)", b:0, why:"Godan: く → け + る: 書ける."},
            {t:"[帰]{かえ}る (go home)", b:0, why:"Godan, because the ます-form is [帰]{かえ}ります. る → れ + る: [帰]{かえ}れる. This is standard, not ら[抜]{ぬ}き."},
            {t:"[泳]{およ}ぐ (swim)", b:0, why:"Godan: ぐ → げ + る: [泳]{およ}げる."},
            {t:"見る (see)", b:1, why:"Ichidan (見ます): 見られる."},
            {t:"[起]{お}きる (get up)", b:1, why:"Ichidan ([起]{お}きます): [起]{お}きられる."},
            {t:"[教]{おし}える (teach)", b:1, why:"Ichidan ([教]{おし}えます): [教]{おし}えられる."},
            {t:"する (do)", b:2, why:"The irregular する has the potential できる."},
            {t:"[勉強]{べんきょう}する (study)", b:2, why:"Compound する verbs follow する: [勉強]{べんきょう}できる."}
          ]
        },
        {
          id:"e3u6-l1-x3",
          after:7,
          type:"match",
          q:"Match each verb with its potential form, written in hiragana.",
          pairs:[
            ["行く (go)", "いける", "Godan: く → け + る. 行く has no exception here."],
            ["[待]{ま}つ (wait)", "まてる", "Godan: つ → て + る."],
            ["[買]{か}う (buy)", "かえる", "Godan: う → え + る. (In kana it looks like [帰]{かえ}る, but it is a different word.)"],
            ["[着]{き}る (wear)", "きられる", "Ichidan ([着]{き}ます): る → られる."],
            ["[来]{く}る (come)", "こられる", "Irregular: [来]{こ}られる, read こ."]
          ]
        },
        {
          id:"e3u6-l1-x4",
          after:9,
          type:"order",
          q:"Put the steps for saying “I can’t swim” politely with [泳]{およ}ぐ in order.",
          items:[
            {t:"Check the group: the ます-form is [泳]{およ}ぎます, so [泳]{およ}ぐ is godan.", why:"The group comes first, because it decides the rule."},
            {t:"Godan rule: ぐ moves to the え row and る is added: [泳]{およ}げる.", why:"Second: build the potential form."},
            {t:"[泳]{およ}げる is now an ichidan verb: drop る.", why:"Every potential verb is ichidan, so it conjugates by dropping る."},
            {t:"Add ません: [泳]{およ}げません.", why:"Last: the polite negative ending."}
          ]
        },
        {
          id:"e3u6-l1-x8",
          after:9,
          type:"type",
          q:"Rodrigo is honest with his Japanese teacher: “I still can’t write kanji very well.” Type the potential in hiragana, polite negative: 「[漢字]{かんじ}はまだあまり___。」 (書く, write)",
          answer:"かけません",
          wrongs:[
            {v:"かかれません", why:"書かれる is the passive (“is written”). For a godan verb, the potential moves to the え row and adds る: 書ける, so 書けません."},
            {v:"かきません", why:"That just means “I don’t write”. “Can’t” needs the potential: 書けません."},
            {v:"かけれません", why:"There is no extra れ. 書く is godan: く → け + る = 書ける, polite negative 書けません."}
          ],
          why:"書く → え row け + る → 書ける, which works like an ichidan verb: 書けます, 書けません.",
          accept:["書けません"],
          book:"Write the polite negative potential of 書く (かく, write) in hiragana: 「漢字はまだあまり___。」",
          hint2:"え row + る, then ません."
        },
        {
          id:"e3u6-l1-x9",
          after:10,
          type:"type",
          q:"Rodrigo works some evenings, so Fumiko asks whether he can come to Sunday dinner. Type the potential in hiragana, polite form: 「ロドリゴさん、[日曜日]{にちようび}の[晩]{ばん}ご[飯]{はん}に___か。」 ([来]{く}る, come)",
          answer:["こられます", "こられません"],
          wrongs:[
            {v:"これます", why:"これる is a short spoken form without ら (the next lesson explains it). The standard potential is [来]{こ}られる."},
            {v:"きられます", why:"In the potential, [来]{く}る is read こ: [来]{こ}られます."},
            {v:"くられます", why:"[来]{く}る changes its vowel: こ + られる = こられる."}
          ],
          why:"[来]{く}る is irregular: potential [来]{こ}られる, polite [来]{こ}られます.",
          book:"Write the polite potential of 来る (くる, come) in hiragana: 「ロドリゴさん、日曜日の晩ご飯に___か。」"
        }
      ],
      apply:{
        intro:"Keep these notes for yourself. A little practice every day works better than one long session.",
        tasks:[
          {
            t:"Write your “can and can’t” list",
            how:[
              "Write five things you can do and three things you can’t do yet, each as a polite potential sentence.",
              "Use at least two godan verbs, two ichidan verbs and one する verb (with できる).",
              "Model: [自転車]{じてんしゃ}に[乗]{の}れます。[納豆]{なっとう}は[食]{た}べられません。[料理]{りょうり}できます。[朝]{あさ}[早]{はや}く[起]{お}きられません。",
              "Check yours. Godan verbs end in the え row + る (読める), and ichidan verbs end in られる (食べられる). する becomes できる, and [来]{く}る becomes [来]{こ}られる, read こ.",
              "Check each form in a dictionary that lists verb forms, such as Jisho.org (“Show inflections” lists the potential)."
            ],
            write:"できること… まだできないこと…"
          },
          {
            t:"Say your day in “can”",
            how:[
              "Look around you and pick three things you could do right now, and one you can’t.",
              "Say each aloud: ここで[本]{ほん}が[読]{よ}めます。[今]{いま}は[寝]{ね}られません。",
              "Write the four sentences down and check the group of each verb with its ます-form."
            ],
            write:"…が～ます。…は～ません。"
          }
        ],
        proof:"Eight “can and can’t” sentences with their forms checked, and four sentences about what you can do right now."
      },
      read:[
        {
          book:"taekim",
          where:"Essential Grammar, “Potential Form” (section “Rules for creating potential form”)",
          note:"The rules for godan and ichidan verbs, and the exceptions する → できる and [来]{く}る → [来]{こ}られる."
        }
      ]
    },
    {
      id:"e3u6-l7",
      title:"Using “can”: particles, ～ことができる and spoken short forms",
      minutes:55,
      hook:{
        q:"A sign in a museum says: 「[館内]{かんない}では[写真]{しゃしん}をとることができません。」 What does it tell visitors?",
        options:["Photography is not allowed inside.", "You can take photos inside.", "Photos are on sale inside.", "You must take photos inside."],
        answer:0,
        reveal:"**Photography is not allowed inside.** ～ことができません is a formal way to say “can’t”, and on signs it often means “is not allowed”. In the last lesson you built the potential form, the everyday “can”. This lesson adds ～ことができる, the particles that go with “can”, the short forms people use in speech, and a few verbs that already mean “can”."
      },
      goals:[
        "Use が (or を) and other particles with potential verbs",
        "Say “can” with ～ことができる and with noun + ができる",
        "Recognize ら[抜]{ぬ}き forms such as [見]{み}れる in speech, and use 見られる in writing",
        "Tell 見える and [聞]{き}こえる from 見られる and 聞ける"
      ],
      learn:[
        {
          h:"Particles: が or を?",
          body:[
            {lead:"In the last lesson you built the potential form. Now you will use it in sentences, and meet two more ways to say “can”."},
            "With a potential verb, the thing you can do is often marked with が instead of を. Both are used today.",
            {ex:"[日本語]{にほんご}が[話]{はな}せます。\n日本語を話せます。\nBoth: I can speak Japanese.", label:"が or を"},
            "Many textbooks teach が first, and it is correct in sentences like these, so use が when you are not sure. を is also very common, especially in conversation. You don’t need to correct anyone who uses it."
          ]
        },
        {
          h:"Other particles stay the same",
          body:[
            "Other particles do not change. A place stays a place, a person stays a person:",
            {
              ex:"[一人]{ひとり}で[病院]{びょういん}へ[行]{い}けます。\nI can go to the hospital on my own.\n\n[週末]{しゅうまつ}は[友達]{ともだち}に[会]{あ}えません。\nI can’t meet my friends on the weekend.",
              label:"Other particles stay"
            },
            "In negative sentences, は is common for contrast: [肉]{にく}は[食]{た}べられませんが、[魚]{さかな}は食べられます (I can’t eat meat, but I can eat fish)."
          ]
        },
        {
          h:"Your turn 1",
          body:[
            "Write the missing particle for each gap. Use が for the thing you can do, unless two things are being contrasted (then は).",
            {
              ol:[
                "[私]{わたし}はピアノ___ひけます。 (I can play the piano.)",
                "[日曜日]{にちようび}は[図書館]{としょかん}___[行]{い}けません。 (I can’t go to the library on Sunday.)",
                "[肉]{にく}___[食]{た}べられませんが、[魚]{さかな}は[食]{た}べられます。 (I can’t eat meat, but I can eat fish.)",
                "このカード___[電車]{でんしゃ}に[乗]{の}れます。 (You can ride trains with this card.)"
              ]
            },
            "The answers are at the start of the next part."
          ]
        },
        {
          h:"～ことができる",
          body:[
            "**Answers to Your turn 1.** 1 が (を is also heard in speech). 2 へ or に: a place you go to keeps its particle. 3 は: it contrasts meat with fish. 4 で: the card is the means.",
            "To build ～ことができる, take the [[dictionary-form]], add こと (“the act of”), and then ができる. Inside the こと part, the object keeps its normal を.",
            {
              ex:"[漢字]{かんじ}を書くことができます。\nI can write kanji.\n\nこのカードで[電車]{でんしゃ}に[乗]{の}ることができます。\nYou can ride trains with this card.\n\n[館内]{かんない}では[写真]{しゃしん}をとることができません。\nPhotography is not permitted inside the building. (a notice)",
              label:"～ことができる"
            }
          ]
        },
        {
          h:"When to use ～ことができる",
          body:[
            "Notice the last example. In notices and announcements, ～ことができません sounds polite and official, so you will see it often on signs, websites and rules.",
            "～ことができる also helps when you are not sure of a potential form. It works with almost every verb, because it uses the dictionary form, which you already know. (The exceptions are verbs like [分]{わ}かる that already mean “can”; see later in this lesson.) Just don’t mix the two: ✗ 書けることができる says “can” twice."
          ]
        },
        {
          h:"Noun + ができる",
          body:[
            "できる also works straight after a noun with が. Use it for skills and activities: [運転]{うんてん}ができます (I can drive), テニスができます (I can play tennis), [日本語]{にほんご}ができます (I can speak Japanese).",
            {
              key:"Potential form: short and everyday. ～ことができる: a little more formal, common in writing and notices. Noun + ができる: “can do” a skill or activity, such as [料理]{りょうり}ができる (can cook)."
            }
          ]
        },
        {
          h:"Your turn 2",
          body:[
            "Rewrite sentences 1–3 with ～ことができる. Write sentence 4 with noun + ができる.",
            {ol:["[日本語]{にほんご}が[話]{はな}せます。", "ここで[泳]{およ}げます。", "カードが[使]{つか}えません。", "I can cook. ([料理]{りょうり})"]},
            "The answers are at the start of the next part."
          ]
        },
        {
          h:"Spoken short forms without ら",
          body:[
            "**Answers to Your turn 2.** 1 [日本語]{にほんご}を[話]{はな}すことができます。 2 ここで[泳]{およ}ぐことができます。 3 カードを[使]{つか}うことができません。 4 [料理]{りょうり}ができます。 In 1 and 3, が became を, because the object of the verb keeps を inside the こと part.",
            "In conversation, many people drop the ら from the potential of ichidan verbs and [来]{く}る: [見]{み}れる for 見られる, 食べれる for 食べられる, [来]{こ}れる for [来]{こ}られる. These are called [[ra-nuki-kotoba|ら[抜]{ぬ}き[言葉]{ことば}]] (*ra-nuki kotoba*, “words with the ら removed”).",
            "They are extremely common in speech, and many linguists describe them as a natural change in the language. But textbooks, the JLPT and careful writing use the full forms with ら. Learn the full forms first, and recognize the short ones when you hear them. The Academic Japanese track compares written words ([書]{か}き[言葉]{ことば}) and spoken words ([話]{はな}し[言葉]{ことば}) in {{written-vs-spoken-japanese}}.",
            {
              warn:"Godan potentials such as [帰]{かえ}れる, [走]{はし}れる and [入]{はい}れる are **not** ら[抜]{ぬ}き. They come from godan verbs ([帰]{かえ}ります), so る → れる is the standard rule. Only verbs that take られる (ichidan verbs and [来]{く}る) can lose a ら."
            }
          ]
        },
        {
          h:"みえる and きこえる",
          body:[
            "Two pairs of verbs deserve a special note. 見える (be visible) and [聞]{き}こえる (be audible) describe what reaches your eyes or ears on its own, without effort. 見られる and 聞ける mean that you are able to watch or listen, because the situation allows it.",
            {
              table:[
                ["Verb", "Meaning", "Example"],
                ["見える", "is visible, can see", "[窓]{まど}から[山]{やま}が見えます。\nI can see the mountains from the window."],
                ["見られる", "can watch (it is possible)", "この[映画]{えいが}はネットで見られます。\nYou can watch this movie online."],
                ["聞こえる", "is audible, can hear", "[隣]{となり}の[部屋]{へや}から[音楽]{おんがく}が聞こえます。\nI can hear music from the next room."],
                ["聞ける", "can listen; can ask", "このアプリでラジオが聞けます。\nYou can listen to the radio with this app."]
              ]
            }
          ]
        },
        {
          h:"Verbs that already mean “can”",
          body:[
            "Some verbs have no potential form, because they already contain the idea of “can”. 分かる (understand) is the most common: 日本語が分かります means “I understand Japanese”. There is no form ✗ わかれる meaning “can understand”. (分かれる, read わかれる, is a different verb: “split, divide”.)"
          ]
        },
        {
          h:"Your turn 3",
          body:[
            "Write each sentence in polite Japanese. Choose between 見える and 見られる, or 聞こえる and 聞ける.",
            {
              ol:[
                "I can see the sea from my room. ([海]{うみ}, sea)",
                "You can watch old movies at this library. ([古]{ふる}い, old)",
                "I can hear birds in the morning. ([鳥]{とり}の[声]{こえ}, birdsong)",
                "Write the careful written forms of the spoken [来]{こ}れる and [起]{お}きれる."
              ]
            },
            "The answers are at the start of the next part."
          ]
        },
        {
          h:"Common mistakes",
          body:[
            "**Answers to Your turn 3.** 1 [部屋]{へや}から[海]{うみ}が[見]{み}えます。 (the view reaches your eyes by itself) 2 この[図書館]{としょかん}では[古]{ふる}い[映画]{えいが}が[見]{み}られます。 (the library makes it possible) 3 [朝]{あさ}、[鳥]{とり}の[声]{こえ}が[聞]{き}こえます。 4 [来]{こ}られる, [起]{お}きられる.",
            {
              table:[
                ["✗ Mistake", "✓ Correct", "Why"],
                ["食べれる (in writing)", "食べられる", "Ichidan: る → られる. The short form is spoken ら[抜]{ぬ}き."],
                ["書くができる", "書くことができる", "A verb needs こと before ができる."],
                ["話せることができる", "話せる or 話すことができる", "Use one “can”, not two."],
                ["わかれる (= can understand)", "分かる", "分かる already means “can understand”."],
                [
                  "[窓]{まど}から[山]{やま}が[見]{み}られます (for a view that is just there)",
                  "[窓]{まど}から[山]{やま}が[見]{み}えます",
                  "A view that reaches your eyes takes 見える."
                ]
              ]
            }
          ]
        },
        {h:"Key words", body:[{terms:["koto-ga-dekiru", "ra-nuki-kotoba"]}]}
      ],
      try:[
        {
          id:"e3u6-l7-x1",
          after:1,
          type:"type",
          q:"Type the particle that marks where you go: 「[一人]{ひとり}で[病院]{びょういん}___[行]{い}けます。」 (I can go to the hospital on my own.)",
          answer:["へ", "に"],
          hint:"A place stays a place, even with a potential verb.",
          wrongs:[
            {v:"が", why:"が marks the thing you can do, such as [日本語]{にほんご}が[話]{はな}せる. A place you go to keeps へ or に."},
            {v:"を", why:"を marks an object. A destination takes へ or に: [病院]{びょういん}へ[行]{い}けます."},
            {v:"で", why:"で marks where an action happens or the means. The place you go to takes へ or に."}
          ],
          why:"Other particles don’t change with a potential verb: the destination keeps へ or に, as with [行]{い}く.",
          book:"Write the particle: 「一人で病院___行けます。」 (I can go to the hospital on my own.)"
        },
        {
          id:"e3u6-l1-x5",
          after:3,
          type:"mcq",
          q:"Rewrite [漢字]{かんじ}が書けます (I can write kanji) with ～ことができる.",
          options:[
            {t:"[漢字]{かんじ}を書くことができます。", ok:true, why:"Dictionary form + こと + ができます, and the object of 書く keeps を inside the こと part."},
            {t:"[漢字]{かんじ}を書くができます。", why:"A verb can’t go straight before ができる. It needs こと: 書くことができます."},
            {t:"[漢字]{かんじ}を書けることができます。", why:"This says “can” twice: the potential 書ける and ～ことができる. Use the dictionary form 書く."},
            {t:"[漢字]{かんじ}を書きことができます。", why:"こと follows the dictionary form (書く), not the ます stem (書き)."}
          ]
        },
        {
          id:"e3u6-l1-x10",
          after:4,
          type:"type",
          q:"A library notice says: “You can borrow up to five books.” Type the two missing words in hiragana: 「本は[五冊]{ごさつ}まで[借]{か}りる___できます。」",
          answer:"ことが",
          wrongs:[{v:"ことを", why:"できる takes が, not を: ～ことができる."}, {v:"のが", why:"In this pattern the noun is always こと: [借]{か}りることができます."}],
          why:"Dictionary form + ことができる: [借]{か}りることができます, “can borrow”. It is a little more formal than the potential [借]{か}りられます, so it suits rules and notices.",
          accept:["ことが"],
          book:"Write the two missing words in hiragana: 「本は五冊まで借りる___できます。」 (You can borrow up to five books.)",
          hint2:"The noun is always こと, and できる takes が."
        },
        {
          id:"e3u6-l1-x6",
          after:7,
          type:"spot",
          q:"Cheska is writing a polite email to her Japanese teacher. Tap each form that should be changed for careful writing.",
          ask:"should change",
          parts:[
            "[先生]{せんせい}、[明日]{あした}の[授業]{じゅぎょう}には",
            {t:"[出]{で}れます", flag:true, why:"ら[抜]{ぬ}き: 出る (attend, go out) is ichidan (出ます), so the written potential is 出られます."},
            "。でも、[朝]{あさ}[早]{はや}く",
            {t:"[起]{お}きれない", flag:true, why:"ら[抜]{ぬ}き: [起]{お}きる is ichidan, so the written form is [起]{お}きられない (polite: [起]{お}きられません)."},
            "ので、[少]{すこ}し[遅]{おく}れます。[宿題]{しゅくだい}は[全部]{ぜんぶ}",
            {t:"できました", flag:false, why:"No mistake: the past of できる, the potential of する."},
            "。[今]{いま}は[漢字]{かんじ}が[百]{ひゃく}ぐらい",
            {t:"[読]{よ}めます", flag:false, why:"No mistake: 読める is the standard potential of the godan verb 読む."},
            "。[授業]{じゅぎょう}の[後]{あと}は、[七時]{しちじ}まで[教室]{きょうしつ}に",
            {
              t:"[残]{のこ}れます",
              flag:false,
              why:"No mistake: [残]{のこ}る (stay behind) is godan ([残]{のこ}ります), so [残]{のこ}れる is the standard potential, not ら[抜]{ぬ}き."
            },
            "。"
          ]
        },
        {
          id:"e3u6-l1-x7",
          after:8,
          type:"mcq",
          q:"Kaito is reading in his room when he notices a strange sound from the room next door. He wasn’t trying to listen. How does he say “I can hear a strange sound”?",
          options:[
            {t:"[変]{へん}な[音]{おと}が聞こえます。", ok:true, why:"聞こえる is for sounds that reach your ears on their own."},
            {
              t:"[変]{へん}な[音]{おと}が聞けます。",
              why:"聞ける means you are able to listen because the situation allows it, as with an app or a concert ticket. For a sound that just reaches you, use 聞こえる."
            },
            {t:"[変]{へん}な[音]{おと}が聞かれます。", why:"聞かれる is the passive of 聞く (“is asked”, “is heard by someone”), not “can hear”."},
            {t:"[変]{へん}な[音]{おと}が聞きられます。", why:"There is no such form. 聞く is godan, so its potential is 聞ける, and for sounds that reach you, 聞こえる."}
          ]
        },
        {
          id:"e3u6-l7-x2",
          after:8,
          type:"type",
          q:"Ana’s new apartment has a big window. She says: “I can see Mount Fuji from my room.” Type the verb in hiragana, polite form: 「[部屋]{へや}から[富士山]{ふじさん}が___。」",
          answer:"みえます",
          accept:["見えます"],
          hint2:"Which verb is for a view that reaches your eyes by itself?",
          wrongs:[
            {
              v:"みられます",
              why:"[見]{み}られる means you are able to watch because the situation allows it, as with a movie online. A view that is just there takes [見]{み}える."
            },
            {
              v:"みれます",
              why:"That is the spoken short form of [見]{み}られる, and it has the wrong meaning here. A view that is just there takes [見]{み}えます."
            },
            {v:"みます", why:"[見]{み}ます means “I look” or “I watch”. “Can see” for a view is [見]{み}えます."}
          ],
          why:"[見]{み}える is for what reaches your eyes on its own: [部屋]{へや}から[富士山]{ふじさん}が[見]{み}えます.",
          book:"Write the verb in hiragana: 「部屋から富士山が___。」 (I can see Mount Fuji from my room.)"
        },
        {
          id:"e3u6-l7-x3",
          after:8,
          type:"mcq",
          say:"窓から海が見えます。",
          q:"Listen. What is the speaker saying?",
          options:[
            {
              t:"I can see the sea from the window.",
              ok:true,
              why:"You heard: [窓]{まど}から[海]{うみ}が[見]{み}えます。 [見]{み}える is for a view that reaches your eyes by itself."
            },
            {t:"I saw the sea from the window.", why:"That would be [見]{み}ました, in the past. You heard [見]{み}えます."},
            {t:"Please look at the sea from the window.", why:"That would be [見]{み}てください. You heard [見]{み}えます, “can be seen”."},
            {t:"I want to see the sea from the window.", why:"That would be [見]{み}たいです. You heard [見]{み}えます."}
          ],
          book:"In the app you hear: 窓から海が見えます。(まどからうみがみえます。) What is the speaker saying?"
        },
        {
          id:"e3u6-l7-x4",
          after:8,
          type:"type",
          say:"このアプリでラジオが聞けます。",
          q:"Listen. Type the verb at the end of the sentence in hiragana, exactly as you hear it.",
          answer:"きけます",
          accept:["聞けます"],
          wrongs:[
            {v:"きこえます", why:"Listen again: the speaker says きけます. 聞こえる would be for a sound that reaches you by itself."},
            {v:"ききます", why:"Listen again: the speaker says きけます, with け, the potential."},
            {v:"きかれます", why:"That is the passive. You heard きけます, the potential of [聞]{き}く."}
          ],
          why:"You heard: このアプリでラジオが[聞]{き}けます。 “You can listen to the radio with this app.” [聞]{き}ける means you are able to listen because the app allows it.",
          book:"In the app you hear: このアプリでラジオが聞けます。 Write the verb at the end in hiragana."
        }
      ],
      apply:{
        intro:"Keep these notes for yourself.",
        tasks:[
          {
            t:"Rewrite your list in a formal style",
            how:[
              "Take three sentences from your “can and can’t” list in the last lesson.",
              "Rewrite each with ～ことができる, as you might in a job application.",
              "Model: [自転車]{じてんしゃ}に[乗]{の}れます。 → [自転車]{じてんしゃ}に[乗]{の}ることができます。 [日本語]{にほんご}が[話]{はな}せます。 → [日本語]{にほんご}を[話]{はな}すことができます。",
              "Check yours. The verb before こと is in the dictionary form, and が for the object has become を. Each sentence has only one “can”."
            ],
            write:"…ことができます。"
          },
          {
            t:"Listen for ら[抜]{ぬ}き",
            how:[
              "Watch or listen to something in casual Japanese: a drama, a vlog, a podcast or friends talking.",
              "Each time you hear a potential form, note it. Was it a full form (見られる) or a ら[抜]{ぬ}き form (見れる)?",
              "For each ら[抜]{ぬ}き form you note, write the full written form next to it."
            ],
            write:"見れる → 見られる …"
          },
          {
            t:"Read a sign or rules page",
            how:[
              "Find a Japanese notice or rules page online, for example a museum, library or park page with 「ご[利用]{りよう}について」 or 「[注意]{ちゅうい}[事項]{じこう}」.",
              "Look for ～ことができます and ～ことができません, and translate three of them."
            ],
            write:"[館内]{かんない}では…ことができません = …"
          }
        ],
        proof:"Three sentences rewritten with ～ことができる, a short list of ら[抜]{ぬ}き forms you heard with their written forms, and three notice sentences translated."
      },
      read:[
        {
          book:"taekim",
          where:"Essential Grammar, “Potential Form” (sections “Potential forms do not have direct objects” and “Are 「見える」 and 「聞こえる」 exceptions?”)",
          note:"Tae Kim recommends が or は rather than を with potential verbs, and calls the shortened ～れる forms of ru-verbs common but slang. (This lesson notes that を is also common in speech.)"
        }
      ]
    },
    {
      id:"e3u6-l2",
      title:"The volitional form: let’s, shall I? and I’ll",
      minutes:55,
      hook:{
        q:"In a comic, a character alone in his room yawns and says 「よし、[寝]{ね}よう。」 Who is he talking to?",
        options:[
          "His friend: he is inviting him to sleep",
          "Himself: he is deciding to go to bed",
          "His mother: he is asking permission",
          "Nobody: [寝]{ね}よう is a question"
        ],
        answer:1,
        reveal:"**Himself.** [寝]{ね}よう is the volitional form of [寝]{ね}る (go to bed). To a friend it can mean “let’s go to bed”, but said alone it is a decision: “Right, I’ll go to bed.” One form covers “let’s”, “shall I?” and “I’ll…”. This lesson shows how to build it and how to use it with friends."
      },
      goals:[
        "Build the volitional form of godan and ichidan verbs, and of する and [来]{く}る",
        "Use the volitional form for casual “let’s”, “shall I?” and decisions made to yourself, and match it to polite ～ましょう"
      ],
      learn:[
        {
          h:"One form, three jobs",
          body:[
            {
              lead:"The [[volitional-form]] is the plain, casual partner of ～ましょう. It shows the speaker’s will: what you suggest doing, offer to do, or decide to do."
            },
            {
              table:[
                ["Job", "Example", "Meaning"],
                ["“let’s” (to a friend)", "[一緒]{いっしょ}に[帰]{かえ}ろう。", "Let’s go home together."],
                ["“shall I?” (an offer, with か)", "[荷物]{にもつ}、[持]{も}とうか。", "Shall I carry your bag?"],
                ["“I’ll…” (a decision, to yourself)", "そろそろ[寝]{ね}よう。", "I think I’ll go to bed now."]
              ]
            },
            "You already know the polite versions from Unit 2: ～ましょう (let’s), ～ましょうか (shall I?, shall we?) and ～ませんか (won’t you…?). See [[mashou-masenka]] if you need a reminder. The volitional form is what friends and family use instead. It is also the base for ～ようと[思]{おも}う (I’m thinking of doing), in the next lesson, and for ～ようとする (try hard to do), later in this unit.",
            "The volitional form has no past tense, because you can only decide or suggest something now. In everyday Japanese it has no negative either: to say “let’s not”, people use other patterns, such as [行]{い}くのはやめよう (let’s not go; literally “let’s stop the going”)."
          ]
        },
        {
          h:"Godan verbs: move to the お row and add う",
          body:[
            "For godan verbs, change the last kana to the matching お-row sound and add う. In the potential form (Lesson 1) the last kana moved to the え row. Here it moves to the お row.",
            {
              table:[
                ["Dictionary form", "Volitional", "Meaning"],
                ["[書]{か}く", "書こう", "let’s write"],
                ["行く", "行こう", "let’s go"],
                ["[泳]{およ}ぐ", "[泳]{およ}ごう", "let’s swim"],
                ["[話]{はな}す", "話そう", "let’s talk"],
                ["[待]{ま}つ", "[待]{ま}とう", "let’s wait"]
              ]
            }
          ]
        },
        {
          h:"Volitional forms of verbs ending in ぶ, む, る and う",
          body:[
            "The other godan endings follow the same move to the お row: ぶ becomes ぼ, む becomes も, る becomes ろ, and う becomes お. Then add う.",
            {
              table:[
                ["Dictionary form", "Volitional", "Meaning"],
                ["[遊]{あそ}ぶ", "[遊]{あそ}ぼう", "let’s play"],
                ["[飲]{の}む", "[飲]{の}もう", "let’s drink"],
                ["[帰]{かえ}る", "[帰]{かえ}ろう", "let’s go home"],
                ["[買]{か}う", "[買]{か}おう", "let’s buy"]
              ]
            },
            "In speech, the う lengthens the vowel before it: 行こう sounds like “ikō”, with a long o, just like ありがとう."
          ]
        },
        {
          h:"The five rows of a godan verb",
          body:[
            "This is a good moment to see the whole system. A godan verb runs through all five vowel rows of the kana table, and each row feeds a different form:",
            {
              fig:"<svg viewBox=\"0 0 340 330\"><text x=\"170\" y=\"20\" text-anchor=\"middle\">One godan verb, five rows: かく</text><text class=\"s\" x=\"40\" y=\"46\" text-anchor=\"middle\">row</text><text class=\"s\" x=\"110\" y=\"46\" text-anchor=\"middle\">kana</text><text class=\"s\" x=\"240\" y=\"46\" text-anchor=\"middle\">form it builds</text><rect class=\"d-panel\" x=\"16\" y=\"56\" width=\"308\" height=\"50\" rx=\"8\" stroke-width=\"1.5\"/><text x=\"40\" y=\"86\" text-anchor=\"middle\">あ</text><rect class=\"d-lup\" x=\"88\" y=\"64\" width=\"44\" height=\"34\" rx=\"6\" stroke-width=\"2\"/><text x=\"110\" y=\"86\" text-anchor=\"middle\">か</text><text x=\"150\" y=\"78\">かかない</text><text class=\"s\" x=\"150\" y=\"96\">ない-form: doesn’t write</text><rect class=\"d-panel\" x=\"16\" y=\"112\" width=\"308\" height=\"50\" rx=\"8\" stroke-width=\"1.5\"/><text x=\"40\" y=\"142\" text-anchor=\"middle\">い</text><rect class=\"d-lup\" x=\"88\" y=\"120\" width=\"44\" height=\"34\" rx=\"6\" stroke-width=\"2\"/><text x=\"110\" y=\"142\" text-anchor=\"middle\">き</text><text x=\"150\" y=\"134\">かきます</text><text class=\"s\" x=\"150\" y=\"152\">ます-form: writes (polite)</text><rect class=\"d-panel\" x=\"16\" y=\"168\" width=\"308\" height=\"50\" rx=\"8\" stroke-width=\"1.5\"/><text x=\"40\" y=\"198\" text-anchor=\"middle\">う</text><rect class=\"d-gold\" x=\"88\" y=\"176\" width=\"44\" height=\"34\" rx=\"6\" stroke-width=\"2\"/><text x=\"110\" y=\"198\" text-anchor=\"middle\">く</text><text x=\"150\" y=\"190\">かく</text><text class=\"s\" x=\"150\" y=\"208\">dictionary form: writes</text><rect class=\"d-panel\" x=\"16\" y=\"224\" width=\"308\" height=\"50\" rx=\"8\" stroke-width=\"1.5\"/><text x=\"40\" y=\"254\" text-anchor=\"middle\">え</text><rect class=\"d-sage\" x=\"88\" y=\"232\" width=\"44\" height=\"34\" rx=\"6\" stroke-width=\"2\"/><text x=\"110\" y=\"254\" text-anchor=\"middle\">け</text><text x=\"150\" y=\"246\">かける ・ かけば</text><text class=\"s\" x=\"150\" y=\"264\">potential ・ ば: Lesson 5</text><rect class=\"d-panel\" x=\"16\" y=\"280\" width=\"308\" height=\"50\" rx=\"8\" stroke-width=\"1.5\"/><text x=\"40\" y=\"310\" text-anchor=\"middle\">お</text><rect class=\"d-rose\" x=\"88\" y=\"288\" width=\"44\" height=\"34\" rx=\"6\" stroke-width=\"2\"/><text x=\"110\" y=\"310\" text-anchor=\"middle\">こ</text><text x=\"150\" y=\"302\">かこう</text><text class=\"s\" x=\"150\" y=\"320\">volitional: let’s write</text></svg>",
              alt:"Five rows for the godan verb かく. あ row: か gives かかない, the ない-form. い row: き gives かきます, the ます-form. う row: く gives かく, the dictionary form. え row: け gives かける, the potential, and かけば, the ば conditional. お row: こ gives かこう, the volitional.",
              cap:"The five vowel rows of a godan verb. Japanese school grammar names these stems differently, but the idea is the same: each row is the base for a family of forms. (Verbs ending in う use わ for the あ row: かわない.)"
            }
          ]
        },
        {
          h:"Your turn 1",
          body:[
            "Write the volitional form of each godan verb in hiragana. Say each one aloud, with a long ō at the end.",
            {
              ol:[
                "[会]{あ}う (meet)",
                "[立]{た}つ (stand up)",
                "[急]{いそ}ぐ (hurry)",
                "[遊]{あそ}ぶ (play, hang out)",
                "[作]{つく}る (make)",
                "[出]{だ}す (take out; send)"
              ]
            },
            "The answers are at the start of the next part."
          ]
        },
        {
          h:"Ichidan verbs: る → よう",
          body:[
            "**Answers to Your turn 1.** 1 あおう ([会]{あ}おう), 2 たとう ([立]{た}とう), 3 いそごう ([急]{いそ}ごう), 4 あそぼう ([遊]{あそ}ぼう), 5 つくろう ([作]{つく}ろう), 6 だそう ([出]{だ}そう). The last kana moved to the お row, and う was added.",
            "For ichidan verbs, drop る and add よう.",
            {
              table:[
                ["Dictionary form", "Volitional", "Meaning"],
                ["[食]{た}べる", "食べよう", "let’s eat"],
                ["[見]{み}る", "見よう", "let’s watch"],
                ["[寝]{ね}る", "[寝]{ね}よう", "let’s go to bed; I’ll go to bed"],
                ["[始]{はじ}める", "[始]{はじ}めよう", "let’s begin"]
              ]
            }
          ]
        },
        {
          h:"する and くる",
          body:[
            "The irregular verbs are short:",
            {table:[["Dictionary form", "Volitional", "Note"], ["する", "しよう", "[勉強]{べんきょう}しよう, [掃除]{そうじ}しよう"], ["[来]{く}る", "[来]{こ}よう", "read こよう"]]},
            {
              tip:"Notice that [来]{く}る uses こ in three forms you now know: [来]{こ}ない (Unit 3), [来]{こ}られる (Lesson 1) and [来]{こ}よう. It uses き in [来]{き}ます, [来]{き}て and [来]{き}た."
            }
          ]
        },
        {
          h:"Your turn 2",
          body:[
            "Check the group, then write the volitional form in hiragana.",
            {
              ol:[
                "[起]{お}きる ([起]{お}きます, get up)",
                "[帰]{かえ}る ([帰]{かえ}ります, go home)",
                "[来]{く}る (come)",
                "[掃除]{そうじ}する (clean)",
                "[始]{はじ}める ([始]{はじ}めます, begin)"
              ]
            },
            "The answers are at the start of the next part."
          ]
        },
        {
          h:"Talking with friends: “let’s” and “shall I?”",
          body:[
            "**Answers to Your turn 2.** 1 おきよう (ichidan). 2 かえろう (godan: [帰]{かえ}ります). 3 こよう. 4 そうじしよう. 5 はじめよう (ichidan).",
            "Between friends and family, the volitional form replaces ～ましょう. Adding よ makes a suggestion more eager (“come on, let’s…”); adding か turns it into an offer or a question.",
            {
              table:[
                ["Polite", "Casual", "Meaning"],
                ["行きましょう。", "行こう。 / 行こうよ。", "Let’s go."],
                ["[手伝]{てつだ}いましょうか。", "[手伝]{てつだ}おうか。", "Shall I help?"],
                ["[何]{なに}を食べましょうか。", "何食べようか。", "What shall we eat?"],
                ["行きませんか。", "行かない？", "Won’t you come? / Do you want to go?"]
              ]
            }
          ]
        },
        {
          h:"Making plans with a friend",
          body:[
            {ex:"ロドリゴ：[週末]{しゅうまつ}、[映画]{えいが}を見に行かない？\nかいと：いいね。何を見ようか。\nロドリゴ：[新]{あたら}しいアニメはどう？\nかいと：うん、それにしよう。", label:"Making plans with a friend"},
            "In the last line, それにしよう means “let’s go with that” (literally “let’s make it that”). ～にする means “decide on”, and you will hear it whenever people choose food, times or places.",
            "Use these casual forms with friends, family and people younger than you who you know well. With a teacher, a boss or someone you have just met, use ～ましょう and ～ませんか. Unit 5 explains when casual speech fits ({{casual-conversation}})."
          ]
        },
        {
          h:"Your turn 3",
          body:[
            "Rewrite each polite sentence as you would say it to a close friend.",
            {
              ol:[
                "[一緒]{いっしょ}に[昼]{ひる}ご[飯]{はん}を[食]{た}べましょう。",
                "[窓]{まど}を[開]{あ}けましょうか。",
                "[明日]{あした}、[何時]{なんじ}に[会]{あ}いましょうか。",
                "[映画]{えいが}を[見]{み}に[行]{い}きませんか。"
              ]
            },
            "The answers are at the start of the next part."
          ]
        },
        {
          h:"Common mistakes",
          body:[
            "**Answers to Your turn 3.** 1 [一緒]{いっしょ}に[昼]{ひる}ご[飯]{はん}[食]{た}べよう。 2 [窓]{まど}、[開]{あ}けようか。 3 [明日]{あした}、[何時]{なんじ}に[会]{あ}おうか。 4 [映画]{えいが}[見]{み}に[行]{い}かない？ In casual speech を is often dropped, as in 1 and 4, but keeping it is fine too.",
            {
              table:[
                ["✗ Mistake", "✓ Correct", "Why"],
                ["食べろう", "食べよう", "Ichidan verbs take よう."],
                ["[帰]{かえ}よう", "[帰]{かえ}ろう", "[帰]{かえ}る is godan ([帰]{かえ}ります): お row + う."],
                ["すろう", "しよう", "The volitional of する is しよう."],
                ["きよう (for “let’s come”)", "[来]{こ}よう", "[来]{く}る uses こ here, not き."],
                ["行こうです", "行きましょう", "The volitional form has no polite version with です. Use ～ましょう."]
              ]
            },
            "If you still mix up the お row and the え row, that is normal at this stage. The volitional (お row) says what you will do; the potential (え row) says what you can do. Short daily practice sorts them out."
          ]
        },
        {h:"Key words", body:[{terms:["volitional-form"]}]}
      ],
      try:[
        {
          id:"e3u6-l2-x1",
          after:2,
          type:"mcq",
          q:"[帰]{かえ}る (go home) is a godan verb ([帰]{かえ}ります). What is its volitional form?",
          options:[
            {t:"[帰]{かえ}ろう", ok:true, why:"Godan: る moves to the お row (ろ) and う is added."},
            {t:"[帰]{かえ}よう", why:"よう is for ichidan verbs. [帰]{かえ}る only looks like one; its ます-form [帰]{かえ}ります shows it is godan."},
            {t:"[帰]{かえ}りよう", why:"The volitional doesn’t use the ます stem. Godan: お row + う: [帰]{かえ}ろう."},
            {t:"[帰]{かえ}れよう", why:"[帰]{かえ}れ is the え row, used for the potential [帰]{かえ}れる. The volitional uses the お row."}
          ]
        },
        {
          id:"e3u6-l2-x12",
          after:5,
          type:"type",
          say:"遊ぶ",
          q:"Listen to a verb in its dictionary form. Type its volitional form in hiragana.",
          answer:"あそぼう",
          accept:["遊ぼう"],
          hint2:"The verb ends in ぶ. What is its お-row partner?",
          wrongs:[
            {v:"あそびよう", why:"よう is for ichidan verbs, and the volitional doesn’t use the ます stem. [遊]{あそ}ぶ is godan: ぶ → ぼ + う."},
            {v:"あそぼお", why:"The long ō sound is written with う: [遊]{あそ}ぼう."},
            {v:"あそべる", why:"That is the potential (え row + る), “can play”. The volitional uses the お row: [遊]{あそ}ぼう."}
          ],
          why:"You heard [遊]{あそ}ぶ (play). Godan: ぶ moves to the お row (ぼ) and う is added: [遊]{あそ}ぼう.",
          book:"In the app you hear a verb: 遊ぶ (あそぶ, play). Write its volitional form in hiragana."
        },
        {
          id:"e3u6-l2-x13",
          after:5,
          type:"type",
          q:"Mariya sits down at her desk and says to herself: “Right, I’ll begin.” Type the volitional of [始]{はじ}める (begin) in hiragana: 「よし、___。」",
          answer:"はじめよう",
          accept:["始めよう"],
          hint2:"[始]{はじ}めます shows the group: drop る and add よう.",
          wrongs:[
            {v:"はじめろう", why:"ろう would treat it as godan. [始]{はじ}める is ichidan ([始]{はじ}めます): drop る and add よう."},
            {v:"はじめましょう", why:"That is the polite “let’s”. Talking to herself, Mariya uses the plain volitional: [始]{はじ}めよう."},
            {v:"はじめよ", why:"The ending is よう, with a long ō: [始]{はじ}めよう."}
          ],
          why:"Ichidan: [始]{はじ}める → [始]{はじ}め + よう. Said to yourself, the volitional is a decision: “Right, I’ll begin.”",
          book:"Write the volitional of 始める (はじめる, begin) in hiragana: 「よし、___。」"
        },
        {
          id:"e3u6-l2-x2",
          after:6,
          type:"match",
          q:"Match each verb with its volitional form, written in hiragana.",
          pairs:[
            ["書く (write)", "かこう", "Godan: く → こ + う."],
            ["[待]{ま}つ (wait)", "まとう", "Godan: つ → と + う."],
            ["見る (watch)", "みよう", "Ichidan: る → よう."],
            ["する (do)", "しよう", "Irregular: しよう."],
            ["[来]{く}る (come)", "こよう", "Irregular: [来]{こ}よう, read こ."]
          ]
        },
        {
          id:"e3u6-l2-x3",
          after:6,
          type:"sort",
          q:"Sort these forms: volitional (let’s, I’ll) or potential (can)?",
          buckets:["Volitional", "Potential"],
          items:[
            {t:"書こう", b:0, why:"お row + う: “let’s write”."},
            {t:"書ける", b:1, why:"え row + る: “can write”."},
            {t:"[泳]{およ}ごう", b:0, why:"お row + う: “let’s swim”."},
            {t:"[泳]{およ}げる", b:1, why:"え row + る: “can swim”."},
            {t:"見よう", b:0, why:"Ichidan + よう: “let’s watch”."},
            {t:"見られる", b:1, why:"Ichidan + られる: “can watch”."},
            {t:"[来]{こ}よう", b:0, why:"The volitional of [来]{く}る."},
            {t:"[来]{こ}られる", b:1, why:"The potential of [来]{く}る."}
          ]
        },
        {
          id:"e3u6-l2-x4",
          after:8,
          type:"mcq",
          q:"Your roommate Kaito is struggling with three heavy shopping bags. You want to offer, casually, to carry one. What do you say?",
          options:[
            {t:"[一]{ひと}つ[持]{も}とうか。", ok:true, why:"Volitional + か is a casual offer: “Shall I carry one?”"},
            {t:"[一]{ひと}つ[持]{も}てる？", why:"[持]{も}てる is the potential: “Can you carry one?” That asks about Kaito’s ability rather than offering help."},
            {t:"[一]{ひと}つ[持]{も}ちたい。", why:"～たい says what you want. It sounds as if you want a bag for yourself, not that you are offering help."},
            {t:"[一]{ひと}つ[持]{も}つつもり。", why:"つもり states a plan. It doesn’t offer anything or ask Kaito whether he would like help."}
          ]
        },
        {
          id:"e3u6-l2-x9",
          after:8,
          type:"type",
          q:"Kaito and his friends have been walking for an hour. He suggests: “Shall we take a short break?” Type the casual volitional in hiragana: 「ちょっと___か。」 ([休]{やす}む, rest)",
          answer:"やすもう",
          wrongs:[
            {v:"やすみよう", why:"よう is for ichidan verbs. 休む is godan: move to the お row and add う: 休もう."},
            {v:"やすもお", why:"The long お sound is written with う: 休もう."},
            {v:"やすみましょう", why:"That is the polite “let’s”. Kaito is with friends, so the plain volitional 休もう fits."}
          ],
          why:"休む → お row も + う → 休もう. With か it becomes a casual suggestion: ちょっと休もうか。",
          accept:["休もう"],
          hint2:"休む is godan: む → も, then add う.",
          book:"Write the casual volitional of 休む (やすむ, rest) in hiragana: 「ちょっと___か。」"
        },
        {
          id:"e3u6-l2-x14",
          after:9,
          type:"mcq",
          say:"荷物、持とうか。",
          q:"Listen. What is the speaker doing?",
          options:[
            {
              t:"Offering to carry a bag",
              ok:true,
              why:"You heard: [荷物]{にもつ}、[持]{も}とうか。 The volitional + か is a casual offer: “Shall I carry your bag?”"
            },
            {t:"Asking someone to carry a bag", why:"That would be [持]{も}ってくれない？ or [持]{も}ってください. You heard [持]{も}とうか, an offer."},
            {t:"Saying she can carry the bag", why:"That would be the potential, [持]{も}てる. You heard [持]{も}とう, the volitional."},
            {t:"Saying she carried the bag", why:"That would be the past, [持]{も}った. You heard [持]{も}とうか."}
          ],
          book:"In the app you hear: 荷物、持とうか。(にもつ、もとうか。) What is the speaker doing?"
        }
      ],
      apply:{
        intro:"Plans are easy to practice, because you make them every day. Keep these notes for yourself.",
        tasks:[
          {
            t:"Talk yourself through your evening",
            how:[
              "Tonight, say your next actions to yourself in the volitional form as you do them: [晩]{ばん}ごはんを[作]{つく}ろう。お[風呂]{ふろ}に[入]{はい}ろう。[寝]{ね}よう。",
              "Write down five that you used.",
              "Check yours. Godan verbs end in the お row + う ([作]{つく}ろう), and ichidan verbs end in よう ([寝]{ね}よう). する is しよう, and [来]{く}る is [来]{こ}よう."
            ],
            write:"[作]{つく}ろう、…"
          },
          {
            t:"Turn polite invitations into casual ones",
            how:[
              "Write three polite invitations or offers with ～ませんか, ～ましょう and ～ましょうか.",
              "Rewrite each as you would say it to a close friend: ～ない？, the volitional, and the volitional + か.",
              "Model: [行]{い}きませんか → [行]{い}かない？ [食]{た}べましょう → [食]{た}べよう。 [手伝]{てつだ}いましょうか → [手伝]{てつだ}おうか。",
              "Check yours. ～ませんか has become ～ない？, ～ましょう has become the volitional, and ～ましょうか has become the volitional + か.",
              "Read both versions aloud, and notice how the casual ones are shorter."
            ],
            write:"行きませんか → 行かない？ …"
          }
        ],
        proof:"A note with five volitional forms from your evening, and three invitations or offers in both polite and casual form."
      },
      read:[
        {
          book:"taekim",
          where:"Essential Grammar, “Desire and Suggestions”, sections “Making a motion to do something using the volitional form (casual)” and “(polite)”",
          note:"The conjugation rules for ～よう and ～おう, the exceptions しよう and こよう, and the polite ～ましょう."
        }
      ]
    },
    {
      id:"e3u6-l8",
      title:"Talking about plans: ～ようとおもう, つもり and よてい",
      minutes:55,
      hook:{
        q:"Yến says: 「[来年]{らいねん}、[日本語]{にほんご}の[試験]{しけん}を[受]{う}けるつもりです。」 How sure is she about this plan?",
        options:[
          "She has decided: it is her firm plan.",
          "She is only wishing.",
          "She is guessing what someone else will do.",
          "The test has been canceled."
        ],
        answer:0,
        reveal:"**She has decided.** つもり marks a firm personal plan. Japanese has several ways to say “I’m going to”, from a soft wish (～たい) to a fixed schedule ([予定]{よてい}). This lesson teaches ～ようと[思]{おも}う, つもり and [予定]{よてい}, and how to choose between them."
      },
      goals:[
        "Say what you intend to do with ～ようと[思]{おも}います and ～ようと[思]{おも}っています",
        "Talk about plans with つもり, and about schedules with [予定]{よてい}",
        "Choose between ～たい, ～ようと[思]{おも}う, つもり and [予定]{よてい}"
      ],
      learn:[
        {
          h:"～ようとおもう: saying what you intend",
          body:[
            {lead:"In the last lesson you built the volitional form. Now you will use it to tell people about your plans."},
            "To tell someone about your intention, put the volitional form before と[思]{おも}います: “I think I’ll…”, “I’m thinking of…”. This is the same [[to-omou|と思う]] for thoughts that Unit 5 teaches.",
            {
              ex:"[今日]{きょう}は[早]{はや}く[寝]{ね}ようと[思]{おも}います。\nI think I’ll go to bed early today.\n\n[来年]{らいねん}、[日本]{にほん}で[働]{はたら}こうと[思]{おも}っています。\nI’m thinking of working in Japan next year.\n\n[夏休]{なつやす}みは[何]{なに}をしようと[思]{おも}っていますか。\nWhat are you thinking of doing over summer vacation?",
              label:"～ようとおもう"
            }
          ]
        },
        {
          h:"Two endings: おもいます and おもっています",
          body:[
            "There are two endings:",
            {
              list:[
                "**～ようと[思]{おも}います**: an intention you state now, often one you have just decided.",
                "**～ようと[思]{おも}っています**: an intention you have had for a while and still have. It is also the form to use for **other people**: あおいさんは[車]{くるま}を[買]{か}おうと[思]{おも}っています (Aoi is thinking of buying a car). ✗ あおいさんは車を[買]{か}おうと[思]{おも}います sounds wrong, because you can’t state someone else’s thoughts directly."
              ]
            }
          ]
        },
        {
          h:"The past, and a look-alike",
          body:[
            "The past, ～ようと[思]{おも}いました, often comes before “but”: [行]{い}こうと[思]{おも}いましたが、[雨]{あめ}で行けませんでした (I meant to go, but I couldn’t because of the rain).",
            {
              warn:"Don’t confuse ～ようと[思]{おも}う with the dictionary form + と[思]{おも}う. 行こうと[思]{おも}います means “I intend to go”. 行くと[思]{おも}います means “I think (someone) will go”: a guess, not a plan."
            }
          ]
        },
        {
          h:"Your turn 1",
          body:[
            "Write each sentence in Japanese with the volitional form + と[思]{おも}っています.",
            {
              ol:[
                "I’m thinking of buying a new smartphone. ([新]{あたら}しいスマホ)",
                "I’m thinking of studying kanji every day. ([毎日]{まいにち}; [勉強]{べんきょう}する)",
                "Aoi is thinking of moving next year. ([来年]{らいねん}; [引]{ひ}っ[越]{こ}す, move house)",
                "What are you thinking of doing on the weekend? ([週末]{しゅうまつ})"
              ]
            },
            "The answers are at the start of the next part."
          ]
        },
        {
          h:"つもり: a firmer plan",
          body:[
            "**Answers to Your turn 1.** 1 [新]{あたら}しいスマホを[買]{か}おうと[思]{おも}っています。 2 [毎日]{まいにち}[漢字]{かんじ}を[勉強]{べんきょう}しようと[思]{おも}っています。 3 あおいさんは[来年]{らいねん}[引]{ひ}っ[越]{こ}そうと[思]{おも}っています。 (For someone else, always ～と[思]{おも}っています.) 4 [週末]{しゅうまつ}は[何]{なに}をしようと[思]{おも}っていますか。",
            "[[tsumori|つもり]] is a noun meaning “intention”. Put the dictionary form or the ない-form before it, and です after it.",
            {
              ex:"[来年]{らいねん}、[大学院]{だいがくいん}に[入]{はい}るつもりです。\nI intend to go on to graduate school next year.\n\n[今年]{ことし}はお[酒]{さけ}を[飲]{の}まないつもりです。\nI intend not to drink alcohol this year.\n\n[仕事]{しごと}をやめるつもりはありません。\nI have no intention of quitting my job.",
              label:"つもり"
            },
            "～つもりはありません (“have no intention of”) is stronger than ～ないつもりです. It firmly rules something out."
          ]
        },
        {
          h:"つもり changes like a noun",
          body:[
            "Because つもり is a noun, it changes like one: plain つもりだ, past つもりでした. The past often means a plan that didn’t happen: [電話]{でんわ}するつもりでしたが、[忘]{わす}れてしまいました (I meant to call, but I forgot). You will meet ～てしまいました in Lesson 11."
          ]
        },
        {
          h:"よてい: schedules",
          body:[
            "[予定]{よてい} (plan, schedule) is different: it is something arranged or scheduled, not only your own wish. It also follows the dictionary form, or a noun with の.",
            {
              ex:"[電車]{でんしゃ}は[三時]{さんじ}に[着]{つ}く[予定]{よてい}です。\nThe train is due to arrive at three.\n\n[来週]{らいしゅう}は[出張]{しゅっちょう}の[予定]{よてい}です。\nI’m scheduled to go on a business trip next week.",
              label:"よてい (schedule)"
            }
          ]
        },
        {
          h:"Your turn 2",
          body:[
            "Fill each gap with つもり or [予定]{よてい}.",
            {
              ol:[
                "[飛行機]{ひこうき}は[十時]{じゅうじ}に[着]{つ}く___です。 (The plane is due at ten.)",
                "[今年]{ことし}はタバコを[吸]{す}わない___です。 (I intend not to smoke this year.)",
                "[授業]{じゅぎょう}は[九時]{くじ}に[始]{はじ}まる___です。 (Class is scheduled to start at nine.)",
                "[仕事]{しごと}をやめる___はありません。 (I have no intention of quitting my job.)"
              ]
            },
            "The answers are at the start of the next part."
          ]
        },
        {
          h:"Putting it together: talking about plans",
          body:[
            "**Answers to Your turn 2.** 1 [予定]{よてい}: a plane has a schedule, not an intention. 2 つもり: your own firm plan. 3 [予定]{よてい}: a class is scheduled. 4 つもり: ～つもりはありません firmly rules something out.",
            "Here is how these patterns sound together in a polite conversation between two roommates.",
            {
              ex:"イエン：[夏休]{なつやす}みは何をしますか。\nまりや：[北]{きた}の[方]{ほう}へ[旅行]{りょこう}に[行]{い}こうと[思]{おも}っています。イエンさんは？\nイエン：[国]{くに}へ[帰]{かえ}るつもりです。もう[飛行機]{ひこうき}を[予約]{よやく}しました。[八月]{はちがつ}[三日]{みっか}に[出発]{しゅっぱつ}する[予定]{よてい}です。\nまりや：いいですね。じゃあ、その[前]{まえ}に[一度]{いちど}、[一緒]{いっしょ}に[食事]{しょくじ}しませんか。\nイエン：ええ、そうしましょう。\n\nYến: What are you doing over summer vacation?\nMariya: I’m thinking of traveling up north. And you, Yến?\nYến: I intend to go back to my country. I’ve already booked the flight; I’m due to leave on August 3.\nMariya: Sounds good. Then shall we have a meal together once before that?\nYến: Yes, let’s do that.",
              label:"Worked example: summer plans"
            }
          ]
        },
        {
          h:"How sure is each speaker?",
          body:[
            "Look at how certain each speaker is. Mariya’s trip is still an idea, so she uses ～ようと[思]{おも}っています. Yến has decided, so つもりです; and her flight has a date, so [予定]{よてい}です. Mariya’s invitation uses polite ～ませんか, and Yến accepts with ～ましょう.",
            "Between close friends the same exchange would use the volitional form directly: 「[一緒]{いっしょ}にごはん[食]{た}べない？」「うん、そうしよう。」"
          ]
        },
        {
          h:"Which one? ～たい, ～ようとおもう, つもり and よてい",
          body:[
            "These four express different degrees of “I’m going to”. There are real overlaps, especially between ～ようと[思]{おも}っています and つもりです, which are often both fine. As a rough guide:",
            {
              table:[
                ["Pattern", "How sure", "Example"],
                ["～たい", "a wish", "[日本]{にほん}へ[行]{い}きたいです。\nI want to go to Japan."],
                ["～ようと[思]{おも}う", "an intention, softly stated", "日本へ行こうと[思]{おも}っています。\nI’m thinking of going to Japan."],
                ["つもり", "a firm personal plan", "日本へ行くつもりです。\nI intend to go to Japan."],
                ["[予定]{よてい}", "arranged or scheduled", "日本へ行く[予定]{よてい}です。\nI’m scheduled to go to Japan."]
              ]
            },
            "Only people have intentions. For a train, a meeting or an event, use [予定]{よてい}, not つもり or ～ようと[思]{おも}う."
          ]
        },
        {
          h:"Your turn 3",
          body:[
            "Write about your own plans: one sentence each with ～たいです, ～ようと[思]{おも}っています, ～つもりです and ～[予定]{よてい}です. Choose real things: a trip, a class, a purchase, a habit.",
            "A model answer is at the start of the next part."
          ]
        },
        {
          h:"Common mistakes",
          body:[
            "**Model answer to Your turn 3.** [日本]{にほん}へ[行]{い}きたいです。 [来年]{らいねん}、[日本語]{にほんご}の[学校]{がっこう}に[入]{はい}ろうと[思]{おも}っています。 [毎日]{まいにち}、[漢字]{かんじ}を[五]{いつ}つ[覚]{おぼ}えるつもりです。 [来週]{らいしゅう}の[金曜日]{きんようび}に[試験]{しけん}を[受]{う}ける[予定]{よてい}です。 **Check yours.** The volitional comes before と[思]{おも}って, and the dictionary form comes before つもり and [予定]{よてい}. The [予定]{よてい} sentence is about something already arranged.",
            {
              table:[
                ["✗ Mistake", "✓ Correct", "Why"],
                ["行こうつもりです", "行くつもりです", "つもり follows the dictionary form."],
                ["まりやさんは行こうと[思]{おも}います", "まりやさんは行こうと[思]{おも}っています", "For other people, use ～と[思]{おも}っています."],
                [
                  "[電車]{でんしゃ}は[三時]{さんじ}に[着]{つ}くつもりです",
                  "[電車]{でんしゃ}は[三時]{さんじ}に[着]{つ}く[予定]{よてい}です",
                  "Only people have intentions. For a schedule, use [予定]{よてい}."
                ],
                ["[行]{い}くと[思]{おも}います (meaning “I intend to go”)", "[行]{い}こうと[思]{おも}います", "The dictionary form + と[思]{おも}う is a guess, not a plan."]
              ]
            },
            {
              tip:"Many teachers advise not asking a teacher or a boss 「～つもりですか」 directly, because asking about a superior’s intentions can sound blunt. 「～ますか」 or 「～[予定]{よてい}ですか」 is safer: [明日]{あした}の[会議]{かいぎ}に[出]{で}ますか。"
            }
          ]
        },
        {h:"Key words", body:[{terms:["tsumori", "to-omou"]}]}
      ],
      try:[
        {
          id:"e3u6-l2-x10",
          after:0,
          type:"type",
          q:"Type the missing verb in hiragana: “I’m thinking of going to bed early tonight.” 「[今夜]{こんや}は[早]{はや}く___と[思]{おも}っています。」 ([寝]{ね}る, go to bed)",
          answer:"ねよう",
          wrongs:[
            {v:"ねろう", why:"[寝]{ね}る is ichidan: drop る and add よう: [寝]{ね}よう. ろう would treat it as godan."},
            {v:"ねましょう", why:"The polite ましょう isn’t used before と[思]{おも}う. Use the plain volitional: [寝]{ね}よう."}
          ],
          why:"Ichidan: [寝]{ね}る → [寝]{ね} + よう → [寝]{ね}ようと[思]{おも}っています, “I’m thinking of going to bed”.",
          accept:["寝よう"],
          hint2:"[寝]{ね}ます shows the group: ichidan.",
          book:"Write the volitional of 寝る (ねる, go to bed) in hiragana: 「今夜は早く___と思っています。」"
        },
        {
          id:"e3u6-l2-x7",
          after:0,
          type:"order",
          q:"Put the pieces in order to say “I’m thinking of studying” ([勉強]{べんきょう}する).",
          items:[
            {t:"[勉強]{べんきょう}し", why:"The verb stem comes first: する → し."},
            {t:"よう", why:"する + よう makes the volitional しよう."},
            {t:"と", why:"と marks what you think (the quoted thought)."},
            {t:"[思]{おも}って", why:"The て-form of [思]{おも}う, ready for います."},
            {t:"います", why:"～と[思]{おも}っています: an intention you have had for a while."}
          ]
        },
        {
          id:"e3u6-l2-x5",
          after:1,
          type:"mcq",
          q:"How do you say “Aoi is thinking of buying a car”?",
          options:[
            {t:"あおいさんは車を[買]{か}おうと[思]{おも}っています。", ok:true, why:"Volitional + と[思]{おも}っています is used for someone else’s intention."},
            {t:"あおいさんは車を[買]{か}おうと[思]{おも}います。", why:"～と[思]{おも}います states your own thoughts now. For other people, use ～と[思]{おも}っています."},
            {
              t:"あおいさんは車を[買]{か}うと[思]{おも}っています。",
              why:"With the dictionary form, this means “Aoi thinks (someone) will buy a car”, a guess rather than her plan. The intention needs the volitional [買]{か}おう."
            },
            {t:"あおいさんは車を[買]{か}おうつもりです。", why:"つもり follows the dictionary form: [買]{か}うつもりです. The volitional form can’t go before つもり."}
          ]
        },
        {
          id:"e3u6-l8-x1",
          after:2,
          type:"type",
          say:"週末は映画を見ようと思っています。",
          q:"Listen. Type the verb form that comes just before と, in hiragana.",
          answer:"みよう",
          accept:["見よう"],
          wrongs:[
            {v:"みる", why:"Listen again: the speaker says みよう, the volitional. [見]{み}ると[思]{おも}う would be a guess, not a plan."},
            {v:"みれる", why:"That would be a spoken “can see”. You heard みよう, “I’ll watch”."},
            {v:"みましょう", why:"ましょう isn’t used before と[思]{おも}う. You heard the plain volitional: みよう."}
          ],
          why:"You heard: [週末]{しゅうまつ}は[映画]{えいが}を[見]{み}ようと[思]{おも}っています。 “I’m thinking of watching a movie on the weekend.”",
          book:"In the app you hear: 週末は映画を見ようと思っています。 Write the verb form before と in hiragana."
        },
        {
          id:"e3u6-l2-x6",
          after:4,
          type:"spot",
          q:"Before she came to Japan, Cheska wrote about her plans. Tap each form that is **wrong**.",
          ask:"is wrong",
          parts:[
            "[今年]{ことし}の[秋]{あき}、日本へ",
            {t:"行くつもりです", flag:false, why:"No mistake: dictionary form + つもりです."},
            "。[向]{む}こうでは[日本語]{にほんご}を",
            {t:"[習]{なら}おうと[思]{おも}っています", flag:false, why:"No mistake: [習]{なら}う (learn) is godan, so う → お + う: [習]{なら}おう."},
            "。[毎日]{まいにち}、[新]{あたら}しい[漢字]{かんじ}を[五]{いつ}つ",
            {t:"[覚]{おぼ}えろうと[思]{おも}います", flag:true, why:"[覚]{おぼ}える (memorize) is ichidan ([覚]{おぼ}えます), so it takes よう: [覚]{おぼ}えようと[思]{おも}います."},
            "。[週末]{しゅうまつ}は[山]{やま}に",
            {t:"[登]{のぼ}ろうと[思]{おも}っています", flag:false, why:"No mistake: [登]{のぼ}る (climb) is godan ([登]{のぼ}ります): [登]{のぼ}ろう."},
            "。[弟]{おとうと}は[一緒]{いっしょ}に",
            {t:"[行]{い}こうと[思]{おも}います", flag:true, why:"With 弟は as the topic, this is about her brother’s intention, not her own. For someone else, use ～と[思]{おも}っています: [弟]{おとうと}は[一緒]{いっしょ}に[行]{い}こうと[思]{おも}っています."},
            "。"
          ]
        },
        {
          id:"e3u6-l2-x11",
          after:4,
          type:"type",
          q:"Rodrigo has decided to take a Japanese test next year. Type the verb in hiragana: 「[来年]{らいねん}、日本語の[試験]{しけん}を___つもりです。」 ([受]{う}ける, take an exam)",
          answer:"うける",
          wrongs:[
            {v:"うけよう", why:"つもり is a noun, so the dictionary form comes before it: [受]{う}けるつもりです. The volitional goes with と[思]{おも}う."},
            {v:"うけます", why:"The ます-form doesn’t go before a noun. Use the dictionary form: [受]{う}けるつもり."}
          ],
          why:"Dictionary form + つもりです states a firm personal plan: [受]{う}けるつもりです.",
          accept:["受ける"],
          hint2:"つもり is a noun, so the verb before it is in the dictionary form.",
          book:"Write the verb in hiragana: 「来年、日本語の試験を___つもりです。」 (受ける, うける, take an exam)"
        },
        {
          id:"e3u6-l2-x8",
          after:6,
          type:"mcq",
          q:"How do you say “The train is due to arrive at three”?",
          options:[
            {
              t:"電車は三時に[着]{つ}く[予定]{よてい}です。",
              ok:true,
              why:"[予定]{よてい} is for schedules and arrangements, and a train has a schedule, not a will of its own."
            },
            {t:"電車は三時に[着]{つ}くつもりです。", why:"つもり is a person’s intention. A train can’t intend anything, so this sounds like a joke."},
            {t:"電車は三時に[着]{つ}こうと[思]{おも}っています。", why:"～ようと[思]{おも}う is also a person’s intention. For a schedule, use [予定]{よてい}."},
            {t:"電車は三時に[着]{つ}きたいです。", why:"～たい is a wish, and only people have wishes. Use [予定]{よてい}."}
          ]
        },
        {
          id:"e3u6-l8-x2",
          after:9,
          type:"mcq",
          say:"夏休みは国へ帰るつもりです。",
          q:"Listen. What does the speaker say about summer vacation?",
          options:[
            {
              t:"She intends to go back to her country.",
              ok:true,
              why:"You heard: [夏休]{なつやす}みは[国]{くに}へ[帰]{かえ}るつもりです。 Dictionary form + つもりです: a firm personal plan."
            },
            {
              t:"She wants to go back to her country, but she can’t.",
              why:"That would need [帰]{かえ}りたい and [帰]{かえ}れません. You heard [帰]{かえ}るつもりです, a plan."
            },
            {t:"She went back to her country.", why:"That would be the past, [帰]{かえ}りました. You heard つもりです, a plan for the future."},
            {
              t:"Her flight home has been booked by her company.",
              why:"You heard つもり, her own intention. Nothing in the sentence says who booked a flight."
            }
          ],
          book:"In the app you hear: 夏休みは国へ帰るつもりです。(なつやすみはくにへかえるつもりです。) What does the speaker say?"
        }
      ],
      apply:{
        intro:"Keep these notes for yourself.",
        tasks:[
          {
            t:"Write about three plans",
            how:[
              "Write one sentence each about a wish (～たいです), an intention (～ようと[思]{おも}っています) and a firm plan (～つもりです).",
              "Add one schedule sentence with [予定]{よてい}: a class, a meeting or a trip that is already arranged.",
              "Add one thing you have no intention of doing, with ～つもりはありません.",
              "Model: [日本]{にほん}へ[行]{い}きたいです。[料理]{りょうり}を[習]{なら}おうと[思]{おも}っています。[毎朝]{まいあさ}[走]{はし}るつもりです。[来月]{らいげつ}[引]{ひ}っ[越]{こ}す[予定]{よてい}です。[車]{くるま}を[買]{か}うつもりはありません。",
              "Check yours. The volitional comes before と[思]{おも}って, and the dictionary form or the ない-form comes before つもり. [予定]{よてい} is for something already arranged. The sentence about another person uses ～と[思]{おも}っています."
            ],
            write:"～たいです。～ようと[思]{おも}っています。～つもりです。～[予定]{よてい}です。"
          },
          {
            t:"Ask a friend about plans",
            how:[
              "Write three questions you could ask a friend or classmate: 「[週末]{しゅうまつ}は[何]{なに}をしようと[思]{おも}っていますか。」「[夏休]{なつやす}みはどこへ[行]{い}く[予定]{よてい}ですか。」",
              "Write how you would answer each one yourself.",
              "Read the questions and answers aloud."
            ],
            write:"…ようと[思]{おも}っていますか。…[予定]{よてい}ですか。"
          }
        ],
        proof:"Five plan sentences, from wish to schedule, with one thing you have no intention of doing, and three questions about plans with your own answers."
      },
      read:[
        {
          book:"taekim",
          where:"Essential Grammar, “Desire and Suggestions”, sections “Making a motion to do something using the volitional form (casual)” and “(polite)”",
          note:"A reminder of the volitional forms that go before と[思]{おも}う in this lesson."
        }
      ]
    },
    {
      id:"e3u6-l3",
      title:"If and when (1): と and ば",
      minutes:60,
      hook:{
        q:"A ticket machine has a sign: 「このボタンを[押]{お}すと、[切符]{きっぷ}が[出]{で}ます。」 What does it tell you?",
        options:[
          "Press this button and a ticket comes out.",
          "Please don’t press this button.",
          "If a ticket comes out, press this button.",
          "You pressed this button, and a ticket came out."
        ],
        answer:0,
        reveal:"**Press this button and a ticket comes out.** と here means “whenever”: the result follows every time, as with a machine. Japanese has four ways to say “if” or “when”: と, ば, たら and なら. This lesson teaches と and ば. The next lesson adds たら and なら."
      },
      goals:[
        "Use と for results that always or naturally follow, and know that it can’t end in a request or a plan",
        "Use ば for conditions, including advice questions such as どうすればいいですか",
        "Build the と and ば forms of verbs, adjectives and nouns",
        "Say “I wish I had…” with ～ばよかった"
      ],
      learn:[
        {
          h:"Four ways to say “if”",
          body:[
            {lead:"English has “if” and “when”. Japanese has four conditional forms, and none of them matches “if” exactly."},
            {
              table:[
                ["Form", "Built from", "Core idea"],
                ["と", "dictionary or ない-form + と\n[押]{お}すと", "Whenever X happens, Y follows: natural, automatic results."],
                ["ば", "the ば-form\n[押]{お}せば", "If X (is true), Y. The focus is on the condition."],
                ["たら", "past form + ら\n[押]{お}したら", "If or once X has happened, Y. The most flexible."],
                ["なら", "plain form or noun + なら\n[押]{お}すなら", "If (it is the case that) X. It takes up a topic."]
              ]
            }
          ]
        },
        {
          h:"Overlaps, and もし",
          body:[
            "Many sentences accept two or three of these with almost no change in meaning. That is a real feature of Japanese, not a gap in your knowledge. The differences that matter show up at the edges: what kind of sentence follows, and which event comes first in time. This lesson teaches と and ば. The next lesson adds たら and なら, and the one after that shows the overlaps and gives you a guide for choosing.",
            "You will often see もし (“if by any chance”) at the start of a conditional sentence. もし doesn’t make a condition by itself. It adds a feeling of “suppose”. It goes most naturally with たら, ば and なら: もし[時間]{じかん}があったら…, “if by any chance you have time…”."
          ]
        },
        {
          h:"と: whenever, automatically",
          body:[
            "Build [[conditional-to|と]] from the plain non-past: the dictionary form or the ない-form, then と. い-adjectives add と directly; nouns and な-adjectives need だ first.",
            {
              table:[
                ["Word", "と form", "Meaning"],
                ["[押]{お}す (press)", "[押]{お}すと", "if or when you press"],
                ["ない (there isn’t)", "ないと", "without, if there isn’t"],
                ["[寒]{さむ}い (cold)", "[寒]{さむ}いと", "when it is cold"],
                ["[雨]{あめ} (rain)", "雨だと", "when it rains"]
              ]
            },
            "と says that Y follows X every time, or as a natural result: laws of nature, habits, machines, directions."
          ]
        },
        {
          h:"と in action",
          body:[
            {
              ex:"[春]{はる}になると、[暖]{あたた}かくなります。\nWhen spring comes, it gets warm.\n\nこのボタンを[押]{お}すと、[切符]{きっぷ}が[出]{で}ます。\nWhen you press this button, a ticket comes out.\n\nまっすぐ[行]{い}くと、[右]{みぎ}に[銀行]{ぎんこう}があります。\nIf you go straight ahead, there’s a bank on the right.\n\n[眼鏡]{めがね}がないと、[何]{なに}も[見]{み}えません。\nWithout my glasses, I can’t see anything.",
              label:"と: natural results"
            }
          ]
        },
        {
          h:"What can’t follow と",
          body:[
            {
              warn:"The part after と describes what happens. It can’t be a request, an invitation, an offer or your own plan. ✗ [駅]{えき}に[着]{つ}くと、[電話]{でんわ}してください。 Use たら instead (the next lesson teaches it): [駅]{えき}に[着]{つ}いたら、電話してください (Call me when you get to the station)."
            },
            "With a past ending, ～と、～た tells a story: “when I did X, I found Y”. [窓]{まど}を[開]{あ}けると、[雪]{ゆき}が[降]{ふ}っていました (When I opened the window, it was snowing). The verb before と stays in the non-past even here: ✗ [開]{あ}けたと."
          ]
        },
        {
          h:"Your turn 1",
          body:[
            "Join each pair into one sentence with と. Then say what it means in English.",
            {
              ol:[
                "[右]{みぎ}に[曲]{ま}がる / [郵便局]{ゆうびんきょく}があります。",
                "[冬]{ふゆ}になる / [寒]{さむ}くなります。",
                "[眼鏡]{めがね}がない / [字]{じ}が[読]{よ}めません。",
                "[雨]{あめ}だ / [道]{みち}が[混]{こ}みます。"
              ]
            },
            "The answers are at the start of the next part."
          ]
        },
        {
          h:"ば: building the form",
          body:[
            "**Answers to Your turn 1.** 1 [右]{みぎ}に[曲]{ま}がると、[郵便局]{ゆうびんきょく}があります。 (If you turn right, there’s a post office.) 2 [冬]{ふゆ}になると、[寒]{さむ}くなります。 (When winter comes, it gets cold.) 3 [眼鏡]{めがね}がないと、[字]{じ}が[読]{よ}めません。 (Without my glasses, I can’t read the letters.) 4 [雨]{あめ}だと、[道]{みち}が[混]{こ}みます。 (When it rains, the roads get crowded.) A noun needs だ before と.",
            "The ば-form ([[conditional-ba]]) has its own conjugation. For godan verbs it uses the え row again, as the potential form did.",
            {
              table:[
                ["Word type", "Rule", "Examples"],
                ["godan verb", "え row + ば", "[書]{か}けば, [行]{い}けば, [待]{ま}てば, [買]{か}えば"],
                ["ichidan verb", "る → れば", "[食]{た}べれば, 見れば"],
                ["する, [来]{く}る", "すれば, [来]{く}れば", "[来]{く}れば is read くれば"],
                ["い-adjective", "い → ければ", "[高]{たか}ければ; いい → よければ"],
                ["negative", "ない → なければ", "行かなければ, 食べなければ"],
                ["noun, な-adjective", "なら (formal: であれば)", "[学生]{がくせい}なら, [静]{しず}かなら"]
              ]
            }
          ]
        },
        {
          h:"Your turn 2",
          body:[
            "Write the ば-form of each word in hiragana.",
            {ol:["[飲]{の}む (drink)", "[見]{み}る (see)", "する (do)", "[来]{く}る (come)", "[安]{やす}い (cheap)", "いい (good)", "[行]{い}かない (not go)"]},
            "The answers are at the start of the next part."
          ]
        },
        {
          h:"ば: the condition itself",
          body:[
            "**Answers to Your turn 2.** 1 のめば (godan: え row + ば). 2 みれば (ichidan: る → れば). 3 すれば. 4 くれば (read く). 5 やすければ. 6 よければ (いい changes to よ). 7 いかなければ (ない → なければ).",
            "ば puts the spotlight on the condition: if X is true, Y. It is common for general conditions, for what is needed to get a result, and for advice.",
            {
              ex:"[薬]{くすり}を[飲]{の}めば、よくなりますよ。\nIf you take the medicine, you’ll get better.\n\n[急]{いそ}げば、[間]{ま}に[合]{あ}います。\nIf you hurry, you’ll make it.\n\n[安]{やす}ければ、[買]{か}います。\nIf it’s cheap, I’ll buy it.\n\nどうすればいいですか。\nWhat should I do? (literally: if I do what, will it be good?)",
              label:"ば"
            }
          ]
        },
        {
          h:"Requests after ば",
          body:[
            "Can a request follow ば? It depends on the condition. When the ば part is a **state**, such as ある, いる, [分]{わ}かる, an adjective or a ない-form, a request or invitation is fine: [時間]{じかん}があれば、[来]{き}てください (If you have time, please come). 分からなければ、[聞]{き}いてください (If you don’t understand, please ask). よければ、どうぞ (Help yourself, if you like).",
            "When the ば part is an **action**, such as arriving or going, and the same person then does the request, invitation or plan, most speakers find the sentence unnatural: ✗ [駅]{えき}に[着]{つ}けば、電話してください. Use たら instead: [駅]{えき}に[着]{つ}いたら、電話してください.",
            "This limit is softer when the two parts have different people: あなたが行けば、[私]{わたし}も行きます (If you go, I’ll go too) is natural. Grammars describe these details in different ways, so when you are unsure whether a request or plan can follow ば, use たら."
          ]
        },
        {
          h:"Regret: ～ばよかった",
          body:[
            "ば also expresses regret: もっと[早]{はや}く[起]{お}きればよかった (I wish I’d gotten up earlier; literally “if I had gotten up earlier, it would have been good”).",
            "You will also hear ば in the set question どうすればいいですか (What should I do?), literally “if I do what, will it be good?”."
          ]
        },
        {
          h:"Your turn 3",
          body:[
            "Write each sentence in Japanese with ば.",
            {
              ol:[
                "If you read this book, you’ll understand. ([読]{よ}む; [分]{わ}かる)",
                "If the weather is good, let’s walk. ([天気]{てんき}; [歩]{ある}く)",
                "If you don’t go now, you’ll be late. ([今]{いま}; [遅]{おく}れる)",
                "I wish I’d studied more. (もっと; [勉強]{べんきょう}する)"
              ]
            },
            "The answers are at the start of the next part."
          ]
        },
        {
          h:"Common mistakes",
          body:[
            "**Answers to Your turn 3.** 1 この[本]{ほん}を[読]{よ}めば、[分]{わ}かります。 2 [天気]{てんき}がよければ、[歩]{ある}きましょう。 (The condition is a state, so an invitation can follow.) 3 [今]{いま}[行]{い}かなければ、[遅]{おく}れます。 4 もっと[勉強]{べんきょう}すればよかった。",
            {
              table:[
                ["✗ Mistake", "✓ Correct", "Why"],
                ["[着]{つ}くと、電話してください", "[着]{つ}いたら、電話してください", "No requests after と."],
                ["高いければ", "高ければ", "い → ければ: drop the い."],
                ["いいければ", "よければ", "いい changes to よ: よければ, よかったら."],
                ["きれば (for “if … comes”)", "[来]{く}れば", "[来]{く}る keeps く in the ば-form, not き."],
                ["[開]{あ}けたと、…", "[開]{あ}けると、…", "と follows the non-past, even in stories."]
              ]
            },
            "Conditionals are one of the hardest parts of N4, and even advanced learners hesitate. Start with と for machines and directions, and learn a few ば phrases whole: どうすればいいですか, よければ, [時間]{じかん}があれば."
          ]
        },
        {h:"Key words", body:[{terms:["conditional-to", "conditional-ba"]}]}
      ],
      try:[
        {
          id:"e3u6-l3-x10",
          after:2,
          type:"type",
          q:"A notice on a hot-water dispenser. Type the particle in hiragana: 「このボタンを[押]{お}す___、お[湯]{ゆ}が出ます。」 (“When you press this button, hot water comes out.”)",
          answer:"と",
          wrongs:[
            {v:"なら", why:"なら takes something as given and adds advice or an opinion. For a result that follows automatically every time, use と."},
            {v:"ば", why:"ば doesn’t follow the dictionary form; the verb changes: [押]{お}せば. After [押]{お}す, the particle is と."}
          ],
          why:"Dictionary form + と: whenever A happens, B follows automatically. Machines and instructions are typical uses.",
          accept:["と"],
          book:"Write the particle: 「このボタンを押す___、お湯が出ます。」 (When you press this button, hot water comes out.)"
        },
        {
          id:"e3u6-l3-x12",
          after:3,
          type:"mcq",
          say:"このボタンを押すと、ドアが開きます。",
          q:"Listen. What does the speaker say?",
          options:[
            {
              t:"When you press this button, the door opens.",
              ok:true,
              why:"You heard: このボタンを[押]{お}すと、ドアが[開]{あ}きます。 と: the result follows automatically, every time."
            },
            {
              t:"Please press this button to open the door.",
              why:"That would need a request, ～てください, and a request can’t follow と. You heard a fact about what happens."
            },
            {t:"When I pressed this button, the door opened.", why:"The sentence ends in the non-past, [開]{あ}きます: it describes what always happens."},
            {t:"If the door opens, press this button.", why:"The order is the other way round: pressing comes first, then the door opens."}
          ],
          book:"In the app you hear: このボタンを押すと、ドアが開きます。(このボタンをおすと、ドアがあきます。) What does the speaker say?"
        },
        {
          id:"e3u6-l3-x1",
          after:6,
          type:"mcq",
          q:"What is the ば-form of 行く (go)?",
          options:[
            {t:"行けば", ok:true, why:"Godan: く moves to the え row (け) and ば is added."},
            {t:"行ければ", why:"This is a real form, but of the potential 行ける: “if (you) can go”. The plain ば-form is 行けば."},
            {t:"行くば", why:"ば doesn’t attach to the dictionary form. The last kana moves to the え row first: 行けば."},
            {t:"行ったば", why:"ば doesn’t follow the past. You may be thinking of たら: 行ったら."}
          ]
        },
        {
          id:"e3u6-l3-x9",
          after:6,
          type:"type",
          q:"Rodrigo would like to go to the gym more, but it is far away. Type the ば-form of [近]{ちか}い (near) in hiragana: 「ジムがもっと___、[毎日]{まいにち}行くんですが。」 (“If the gym were closer, I’d go every day.”)",
          answer:"ちかければ",
          wrongs:[
            {v:"ちかいば", why:"ば doesn’t attach to the dictionary form. For い-adjectives, い → ければ: [近]{ちか}ければ."},
            {v:"ちかかったら", why:"That is the たら form. It is also natural here, but this item practices ば: い → ければ."}
          ],
          why:"い-adjective: drop い, add ければ: [近]{ちか}い → [近]{ちか}ければ. ば puts the spotlight on the condition that is missing.",
          accept:["近ければ"],
          hint2:"Drop the final い, then add ければ.",
          book:"Write the ば-form of 近い (ちかい, near) in hiragana: 「ジムがもっと___、毎日行くんですが。」"
        },
        {
          id:"e3u6-l3-x13",
          after:6,
          type:"type",
          q:"Type the ば-form of [来]{く}る (come) in hiragana: 「[明日]{あした}[早]{はや}く___、[会]{あ}えますよ。」 (If you come early tomorrow, we can meet.)",
          answer:"くれば",
          hint2:"[来]{く}る keeps く in the ば-form.",
          wrongs:[
            {v:"きれば", why:"The ば-form of [来]{く}る keeps the reading く: [来]{く}れば."},
            {v:"これば", why:"こ is the reading in [来]{こ}ない and [来]{こ}られる. In the ば-form it is く: [来]{く}れば."},
            {v:"くるば", why:"ば doesn’t attach to the dictionary form. る → れば: [来]{く}れば."},
            {v:"きたら", why:"きたら is the たら-form, which you will meet in Lesson 6. Here you need the ば-form: る → れば, and 来る keeps く: [来]{く}れば."}
          ],
          why:"[来]{く}る → [来]{く}れば, read くれば.",
          book:"Write the ば-form of 来る (くる, come) in hiragana: 「明日早く___、会えますよ。」"
        },
        {
          id:"e3u6-l3-x14",
          after:8,
          type:"type",
          say:"急げば、間に合います。",
          q:"Listen. Type the ば-form at the start of the sentence, in hiragana.",
          answer:"いそげば",
          accept:["急げば"],
          wrongs:[
            {v:"いそいだら", why:"Listen again: the speaker uses ば, not たら: いそげば."},
            {v:"いそぐと", why:"Listen again: the speaker says いそげば, with げ from the え row."},
            {v:"いそげる", why:"That is the potential. You heard いそげば, with ば."}
          ],
          why:"You heard: [急]{いそ}げば、[間]{ま}に[合]{あ}います。 “If you hurry, you’ll make it.” Godan: ぐ → げ + ば.",
          book:"In the app you hear: 急げば、間に合います。 Write the ば-form at the start in hiragana."
        },
        {
          id:"e3u6-l3-x15",
          after:9,
          type:"sort",
          q:"Sort these sentences: natural or not natural?",
          buckets:["Natural", "Not natural"],
          items:[
            {t:"[時間]{じかん}があれば、[来]{き}てください。", b:0, why:"The condition, [時間]{じかん}がある, is a state, so a request after ば is fine."},
            {t:"[分]{わ}からなければ、[聞]{き}いてください。", b:0, why:"A ない-form is a state too, so a request can follow."},
            {t:"このボタンを[押]{お}すと、[切符]{きっぷ}が[出]{で}ます。", b:0, why:"A machine’s automatic result: a typical use of と."},
            {t:"[安]{やす}ければ、[買]{か}います。", b:0, why:"The condition is an adjective (a state), so a plan can follow ば."},
            {t:"[駅]{えき}に[着]{つ}くと、[電話]{でんわ}してください。", b:1, why:"No requests after と."},
            {
              t:"[駅]{えき}に[着]{つ}けば、[電話]{でんわ}してください。",
              b:1,
              why:"Arriving is an action, and the same person then calls. Most speakers find a request after this ば unnatural; the next lesson gives the natural form, [着]{つ}いたら."
            }
          ]
        }
      ],
      apply:{
        intro:"Conditionals become natural through lots of small, real examples. Keep these notes for yourself.",
        tasks:[
          {
            t:"Write a “how to” for a machine or an app",
            how:[
              "Choose something you use every day: a kettle, a ticket machine, a phone app.",
              "Write three steps with と: このボタンを[押]{お}すと、～。",
              "Model: このボタンを[押]{お}すと、お[湯]{ゆ}が[出]{で}ます。[青]{あお}いボタンを[押]{お}すと、[止]{と}まります。",
              "Check yours. The verb before と is in the dictionary form or the ない-form. Each result happens by itself, and no request (～てください) follows と."
            ],
            write:"～と、～ます。"
          },
          {
            t:"Three regrets and two conditions",
            how:[
              "Write three small regrets with ～ばよかった: something you wish you had done this week.",
              "Write two conditions with ば about your plans: [時間]{じかん}があれば、～。[天気]{てんき}がよければ、～。",
              "Model: もっと[早]{はや}く[寝]{ね}ればよかった。[傘]{かさ}を[持]{も}っていけばよかった。[時間]{じかん}があれば、[映画]{えいが}を[見]{み}ます。",
              "Check yours. Godan verbs use the え row + ば, ichidan verbs change る to れば, and いい becomes よければ. A request or a plan follows only a state (ある, いい, an adjective or a ない-form)."
            ],
            write:"…ばよかった。…ば、…。"
          }
        ],
        proof:"Three と sentences about a machine or app, three regrets with ～ばよかった, and two conditions with ば."
      },
      read:[
        {
          book:"taekim",
          where:"Essential Grammar, “Conditionals” (the page is headed “How to say ‘if’ in Japanese”; sections “Expressing natural consequence using 「と」” and “General conditionals using 「ば」”)",
          note:"Tae Kim’s explanation of the four conditionals. He says ば “focuses on the conditional part” and たら “focuses on what happens after the condition”."
        }
      ]
    },
    {
      id:"e3u6-l9",
      title:"If and when (2): たら and なら",
      minutes:55,
      hook:{
        q:"A friend says to you: 「[駅]{えき}に[着]{つ}いたら、[電話]{でんわ}してね。」 When should you call?",
        options:[
          "Before you leave for the station",
          "Once you have arrived at the station",
          "Only if you never get to the station",
          "Every time you pass a station"
        ],
        answer:1,
        reveal:"**Once you have arrived.** ～たら here means “when” or “once”, not “if”: your friend is sure you will arrive. Japanese doesn’t split “if” and “when” the way English does. Instead it has four forms, と, ば, たら and なら, which overlap a lot but differ at the edges. You met と and ば in the last lesson. This lesson teaches たら and なら, and the next one gives you a guide for choosing."
      },
      goals:[
        "Build the たら and なら forms of verbs, adjectives and nouns",
        "Use たら for “if” and for “once”, and for past surprises",
        "Use なら to pick up a topic or what someone has just said, and when the result comes first"
      ],
      learn:[
        {
          h:"たら: building the form",
          body:[
            {lead:"In the last lesson you met と and ば. たら is the most flexible of the four."},
            "[[conditional-tara|たら]] is the easiest to build: take the plain past (the [[ta-form]]) and add ら.",
            {
              table:[
                ["Word", "Past", "たら form"],
                ["[書]{か}く", "書いた", "書いたら"],
                ["[行]{い}く", "行った", "行ったら"],
                ["[食]{た}べる", "食べた", "食べたら"],
                ["する / [来]{く}る", "した / [来]{き}た", "したら / [来]{き}たら (きたら)"],
                ["[高]{たか}い / いい", "高かった / よかった", "高かったら / よかったら"],
                ["[雨]{あめ} / [静]{しず}か", "雨だった / [静]{しず}かだった", "雨だったら / [静]{しず}かだったら"],
                ["行かない", "行かなかった", "行かなかったら"]
              ]
            }
          ]
        },
        {
          h:"Your turn 1",
          body:[
            "Write the たら form of each word in hiragana.",
            {
              ol:[
                "[読]{よ}む (read)",
                "[起]{お}きる (get up)",
                "[来]{く}る (come)",
                "[寒]{さむ}い (cold)",
                "[暇]{ひま} (free, not busy)",
                "[休]{やす}み (a day off)",
                "[行]{い}かない (not go)"
              ]
            },
            "The answers are at the start of the next part."
          ]
        },
        {
          h:"たら: if, and once",
          body:[
            "**Answers to Your turn 1.** 1 よんだら. 2 おきたら. 3 きたら (from [来]{き}た). 4 さむかったら. 5 ひまだったら. 6 やすみだったら. 7 いかなかったら. Each one is the plain past + ら.",
            "The “past” in the form doesn’t make the condition past. It means that X is complete before Y happens. That gives たら three uses:",
            {
              ex:"雨だったら、[家]{いえ}で[映画]{えいが}を[見]{み}ましょう。\nIf it rains, let’s watch a movie at home. (if)\n\n[十時]{じゅうじ}になったら、[出]{で}かけましょう。\nLet’s go out when it gets to ten. (once: ten o’clock will surely come)\n\n[家]{いえ}に[帰]{かえ}ったら、[荷物]{にもつ}が[届]{とど}いていました。\nWhen I got home, a package had arrived. (past: what I found)",
              label:"Three uses of たら"
            }
          ]
        },
        {
          h:"Requests and offers after たら",
          body:[
            "たら has none of the limits on requests and plans that と and ば have: requests, invitations, offers and plans can all follow it. That is why, in conversation, たら is the safest choice when you are unsure.",
            {
              tip:"よかったら (“if it’s good for you”) is a set phrase for a gentle offer or invitation: よかったら、[一緒]{いっしょ}に行きませんか (Would you like to come with us?). よければ is a slightly more formal version."
            }
          ]
        },
        {
          h:"Your turn 2",
          body:[
            "Write each sentence in Japanese with たら.",
            {
              ol:[
                "If it’s sunny tomorrow, let’s go to the beach. ([晴]{は}れる; [海]{うみ})",
                "Please call me once you get home. ([家]{いえ}に[着]{つ}く; [電話]{でんわ}する)",
                "When I got to the station, the train had already left. ([電車]{でんしゃ}はもう[出]{で}ていました)",
                "If you like, please take one. (よかったら; [一]{ひと}つ)"
              ]
            },
            "The answers are at the start of the next part."
          ]
        },
        {
          h:"なら: building the form",
          body:[
            "**Answers to Your turn 2.** 1 [明日]{あした}[晴]{は}れたら、[海]{うみ}へ[行]{い}きましょう。 2 [家]{いえ}に[着]{つ}いたら、[電話]{でんわ}してください。 3 [駅]{えき}に[着]{つ}いたら、[電車]{でんしゃ}はもう[出]{で}ていました。 4 よかったら、[一]{ひと}つどうぞ。",
            "[[conditional-nara|なら]] follows the plain form of a verb or い-adjective. Nouns and な-adjectives take なら directly, with no だ: [学生]{がくせい}なら, [静]{しず}かなら (✗ 学生だなら)."
          ]
        },
        {
          h:"なら: taking up what someone said",
          body:[
            "なら takes something as given, often something the other person has just said. Then it adds advice, an opinion or an offer about it. It is like “if that’s so…” or “if it’s X you’re talking about…”.",
            {
              ex:"A：[週末]{しゅうまつ}、[大阪]{おおさか}へ行きます。\nB：[大阪]{おおさか}へ行くなら、[新幹線]{しんかんせん}が[便利]{べんり}ですよ。\nA: I’m going to Osaka on the weekend.\nB: If you’re going to Osaka, the bullet train is convenient.\n\nラーメンなら、[駅]{えき}の[前]{まえ}の[店]{みせ}がおいしいですよ。\nIf it’s ramen you want, the place in front of the station is good.\n\n[寒]{さむ}いなら、[窓]{まど}を[閉]{し}めましょうか。\n(Since you say you’re) cold, shall I close the window?",
              label:"なら"
            }
          ]
        },
        {
          h:"なら: the result can come first",
          body:[
            "なら has one more special power: the result can happen **before** the condition. With たら, the condition always comes first.",
            {
              fig:"<svg viewBox=\"0 0 340 222\"><defs><marker id=\"e3u6a3\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path class=\"d-inkf\" d=\"M0 0L10 5L0 10z\"/></marker></defs><text x=\"170\" y=\"20\" text-anchor=\"middle\">Which happens first?</text><text class=\"s\" x=\"16\" y=\"48\">りょこうに いくなら、ガイドブックを かいます。</text><path class=\"d-ink\" d=\"M16 92H324\" stroke-width=\"2\" marker-end=\"url(#e3u6a3)\"/><text class=\"s\" x=\"318\" y=\"110\" text-anchor=\"end\">time</text><rect class=\"d-gold\" x=\"24\" y=\"62\" width=\"128\" height=\"22\" rx=\"6\" stroke-width=\"2\"/><text class=\"s\" x=\"88\" y=\"78\" text-anchor=\"middle\">1 buy a guidebook</text><rect class=\"d-lup\" x=\"186\" y=\"62\" width=\"120\" height=\"22\" rx=\"6\" stroke-width=\"2\"/><text class=\"s\" x=\"246\" y=\"78\" text-anchor=\"middle\">2 the trip</text><text class=\"s\" x=\"16\" y=\"150\">りょこうに いったら、おみやげを かいます。</text><path class=\"d-ink\" d=\"M16 194H324\" stroke-width=\"2\" marker-end=\"url(#e3u6a3)\"/><text class=\"s\" x=\"318\" y=\"212\" text-anchor=\"end\">time</text><rect class=\"d-lup\" x=\"24\" y=\"164\" width=\"128\" height=\"22\" rx=\"6\" stroke-width=\"2\"/><text class=\"s\" x=\"88\" y=\"180\" text-anchor=\"middle\">1 the trip</text><rect class=\"d-gold\" x=\"186\" y=\"164\" width=\"120\" height=\"22\" rx=\"6\" stroke-width=\"2\"/><text class=\"s\" x=\"246\" y=\"180\" text-anchor=\"middle\">2 buy souvenirs</text></svg>",
              alt:"Two timelines. Top: りょこうに いくなら、ガイドブックを かいます. First, buy a guidebook; second, the trip. Bottom: りょこうに いったら、おみやげを かいます. First, the trip; second, buy souvenirs.",
              cap:"[旅行]{りょこう}に行くなら、ガイドブックを[買]{か}います: if I’m going on a trip, I’ll buy a guidebook (before I go). [旅行]{りょこう}に行ったら、おみやげを[買]{か}います: when I go on the trip, I’ll buy souvenirs (while I’m there)."
            }
          ]
        },
        {
          h:"Your turn 3",
          body:[
            "A friend says each thing below. Answer with なら and a piece of advice or an offer.",
            {ol:["[週末]{しゅうまつ}、[海]{うみ}へ[行]{い}きます。", "ギターを[習]{なら}いたいんです。", "[寒]{さむ}いです。", "[日本]{にほん}の[本]{ほん}を[読]{よ}みたいです。"]},
            "Model answers are at the start of the next part."
          ]
        },
        {
          h:"Common mistakes",
          body:[
            "**Model answers to Your turn 3.** 1 [海]{うみ}へ[行]{い}くなら、[帽子]{ぼうし}を[持]{も}っていってくださいね。 2 ギターなら、[駅]{えき}の[前]{まえ}の[教室]{きょうしつ}がいいですよ。 3 [寒]{さむ}いなら、エアコンをつけましょうか。 4 [日本]{にほん}の[本]{ほん}なら、この[図書館]{としょかん}にたくさんありますよ。 **Check yours.** なら comes straight after a noun, with no だ, and after the plain form of a verb or adjective. Your reply takes up what your friend said and adds advice, information or an offer.",
            {
              table:[
                ["✗ Mistake", "✓ Correct", "Why"],
                ["学生だなら", "学生なら", "Nouns take なら directly."],
                ["行ったら、ビザを[取]{と}ってください (meaning before going)", "行くなら、ビザを[取]{と}ってください", "When the result must come first, use なら."],
                ["くたら (for “if … comes”)", "[来]{き}たら", "[来]{く}る uses き here: [来]{き}た + ら."],
                ["いいかったら", "よかったら", "いい changes to よ: よかった + ら."]
              ]
            },
            "In conversation, たら is the safest choice when you are unsure. Add なら when you respond to what someone has just said."
          ]
        },
        {h:"Key words", body:[{terms:["conditional-tara", "conditional-nara"]}]}
      ],
      try:[
        {
          id:"e3u6-l3-x2",
          after:0,
          type:"match",
          q:"Match each word with its たら form, written in hiragana.",
          pairs:[
            ["書く (write)", "かいたら", "Past 書いた + ら."],
            ["[来]{く}る (come)", "きたら", "Past [来]{き}た (read きた) + ら."],
            ["する (do)", "したら", "Past した + ら."],
            ["高い (expensive)", "たかかったら", "Past 高かった + ら."],
            ["いい (good)", "よかったら", "いい changes to よ: よかった + ら."]
          ]
        },
        {
          id:"e3u6-l9-x2",
          after:2,
          type:"mcq",
          say:"家に帰ったら、荷物が届いていました。",
          q:"Listen. What happened?",
          options:[
            {
              t:"When the speaker got home, a package had arrived.",
              ok:true,
              why:"You heard: [家]{いえ}に[帰]{かえ}ったら、[荷物]{にもつ}が[届]{とど}いていました。 たら + a past ending: “when I did X, I found Y”."
            },
            {
              t:"The speaker will check for a package once she gets home.",
              why:"The sentence ends in the past, [届]{とど}いていました: it reports what she found."
            },
            {
              t:"If a package arrives, the speaker will go home.",
              why:"The order is the other way round: she got home first, then found the package."
            },
            {t:"The speaker sent a package before going home.", why:"[届]{とど}く means “arrive, be delivered”. The package came to her home."}
          ],
          book:"In the app you hear: 家に帰ったら、荷物が届いていました。(いえにかえったら、にもつがとどいていました。) What happened?"
        },
        {
          id:"e3u6-l9-x1",
          after:3,
          type:"type",
          q:"Type the たら form of なる (become) in hiragana: 「[十時]{じゅうじ}に___、[出]{で}かけましょう。」 (Let’s go out when it gets to ten.)",
          answer:"なったら",
          hint2:"Plain past なった + ら.",
          wrongs:[
            {v:"なると", why:"An invitation (～ましょう) can’t follow と. Use たら: なったら."},
            {v:"なれば", why:"なる is an action here, and an invitation follows. With たら it is natural: なったら."},
            {v:"なるなら", why:"なら would mean “if it is the case that it gets to ten”. Ten o’clock will surely come, so たら (once) fits."}
          ],
          why:"たら for “once”: ten o’clock will surely come, and an invitation can follow たら. なる → なった → なったら.",
          book:"Write the たら form of なる in hiragana: 「十時に___、出かけましょう。」"
        },
        {
          id:"e3u6-l3-x3",
          after:3,
          type:"mcq",
          q:"You want to tell a friend: “Call me once you’ve arrived at the station.” Which ending fits [駅]{えき}に___、電話してね。?",
          options:[
            {t:"[着]{つ}いたら", ok:true, why:"たら means “once X has happened”, and a request can follow it."},
            {t:"[着]{つ}くと", why:"と can’t be followed by a request such as 電話してね."},
            {
              t:"[着]{つ}けば",
              why:"[着]{つ}く is an action, and your friend would both arrive and call. Most speakers find a request after an action + ば unnatural when the same person does both. Use たら."
            },
            {
              t:"[着]{つ}くなら",
              why:"なら lets the result come first, so this suggests calling before arriving: “if you’re going to arrive…”. That isn’t what you mean."
            }
          ]
        },
        {
          id:"e3u6-l9-x3",
          after:3,
          type:"type",
          say:"よかったら、一緒に行きませんか。",
          q:"Listen. Type the set phrase at the start of the sentence, in hiragana.",
          answer:"よかったら",
          wrongs:[
            {v:"よければ", why:"よければ is a slightly more formal version of the same phrase, but you heard よかったら."},
            {v:"いいかったら", why:"いい changes to よ: よかったら."}
          ],
          why:"You heard: よかったら、[一緒]{いっしょ}に[行]{い}きませんか。 “Would you like to come with us?” よかったら makes an invitation gentle.",
          book:"In the app you hear: よかったら、一緒に行きませんか。 Write the set phrase at the start in hiragana."
        },
        {
          id:"e3u6-l3-x4",
          after:6,
          type:"mcq",
          q:"A colleague says 「[来週]{らいしゅう}、[大阪]{おおさか}へ[出張]{しゅっちょう}します。」 You want to recommend how to get there: “If you’re going to Osaka, the bullet train is convenient.” Which do you say?",
          options:[
            {
              t:"[大阪]{おおさか}へ行くなら、[新幹線]{しんかんせん}が[便利]{べんり}ですよ。",
              ok:true,
              why:"なら takes up what your colleague just said and gives advice about it. The advice (how to travel) applies before the trip."
            },
            {
              t:"[大阪]{おおさか}へ行ったら、[新幹線]{しんかんせん}が[便利]{べんり}ですよ。",
              why:"たら means “once you are in Osaka”, which doesn’t fit advice about how to get there."
            },
            {
              t:"[大阪]{おおさか}へ行くと、[新幹線]{しんかんせん}が[便利]{べんり}ですよ。",
              why:"と describes what always follows from going to Osaka. It doesn’t take up your colleague’s words as a topic for advice."
            },
            {
              t:"[大阪]{おおさか}へ行けば、[新幹線]{しんかんせん}が[便利]{べんり}ですよ。",
              why:"ば makes going to Osaka a condition for the train being convenient, which sounds odd. To respond to what someone said, use なら."
            }
          ]
        },
        {
          id:"e3u6-l3-x11",
          after:6,
          type:"type",
          q:"Rodrigo wants to send his mother some Japanese tea and asks you where to buy it. Type the missing word in hiragana: 「お[茶]{ちゃ}___、つばめ[通]{どお}りのお[店]{みせ}がいいですよ。」 (“If it’s tea you’re after, the store on Tsubame Street is good.”)",
          answer:["なら", "だったら"],
          wrongs:[
            {v:"と", why:"お[茶]{ちゃ}と would mean “tea and…” or “with tea”. To take up the topic Rodrigo raised, use なら."},
            {
              v:"たら",
              why:"A noun can’t take たら directly (that would be お[茶]{ちゃ}だったら). The usual way to take up a topic someone has raised is noun + なら."
            },
            {v:"だなら", why:"Nouns take なら directly, with no だ: お[茶]{ちゃ}なら."}
          ],
          why:"Noun + なら takes up what the other person mentioned (“if it’s tea you’re after”) and gives a recommendation, like ラーメンなら in the lesson. お[茶]{ちゃ}だったら also works.",
          accept:["なら", "だったら"],
          book:"Write the missing word in hiragana: 「お茶___、つばめ通りのお店がいいですよ。」 (If it’s tea you’re after, the store on Tsubame Street is good.)"
        },
        {
          id:"e3u6-l3-x8",
          after:7,
          type:"mcq",
          q:"Cheska tells you her plan: she will buy a guidebook **before** her trip. Which sentence does she say?",
          options:[
            {
              t:"[旅行]{りょこう}に[行]{い}くなら、ガイドブックを[買]{か}います。",
              ok:true,
              why:"With なら, the result (buying the guidebook) can happen before the condition (the trip)."
            },
            {t:"[旅行]{りょこう}に[行]{い}ったら、ガイドブックを[買]{か}います。", why:"With たら, the trip comes first: she would buy the guidebook once she is traveling."},
            {
              t:"[旅行]{りょこう}に[行]{い}くと、ガイドブックを[買]{か}います。",
              why:"With と this can only be a habit (“whenever I travel, I buy a guidebook”), with the buying after setting off. と can’t state a one-time plan. It also doesn’t put the buying first."
            },
            {
              t:"[旅行]{りょこう}に[行]{い}けば、ガイドブックを[買]{か}います。",
              why:"Going on a trip is an action, and Cheska does both things, so a plan after ば sounds unnatural here. ば doesn’t put the buying first either."
            }
          ]
        }
      ],
      apply:{
        intro:"Keep these notes for yourself.",
        tasks:[
          {
            t:"Plan a weekend with たら and なら",
            how:[
              "Write two plans that depend on the weather with たら: [晴]{は}れたら～。雨だったら～。",
              "Imagine a friend tells you three things (“I’m going to the sea”, “I’m hungry”, “I want to learn guitar”). Answer each with なら and a piece of advice or an offer.",
              "Write one “once” sentence with たら about something that will surely happen today.",
              "Model: [晴]{は}れたら、[公園]{こうえん}を[走]{はし}ります。[雨]{あめ}だったら、[家]{いえ}で[本]{ほん}を[読]{よ}みます。 A：[海]{うみ}へ[行]{い}くんです。 B：[海]{うみ}へ[行]{い}くなら、[水]{みず}をたくさん[持]{も}っていってね。 [仕事]{しごと}が[終]{お}わったら、[買]{か}い[物]{もの}に[行]{い}きます。",
              "Check yours. たら is the plain past + ら. Nouns take だったら or なら, never だなら. Each なら reply takes up what your friend said."
            ],
            write:"[晴]{は}れたら… 雨だったら… …なら、…"
          }
        ],
        proof:"Two weather plans with たら, three なら replies, and one “once” sentence about today."
      },
      read:[
        {
          book:"taekim",
          where:"Essential Grammar, “Conditionals” (the page is headed “How to say ‘if’ in Japanese”; sections “Past conditional using 「たら(ば)」” and “Contextual conditionals using 「なら(ば)」”)",
          note:"Tae Kim’s explanation of the four conditionals. He says ば “focuses on the conditional part” and たら “focuses on what happens after the condition”."
        }
      ]
    },
    {
      id:"e3u6-l10",
      title:"Choosing between と, ば, たら and なら",
      minutes:50,
      hook:{
        q:"Which endings fit? 「[窓]{まど}を[開]{あ}け___、[雪]{ゆき}が[降]{ふ}っていました。」 (When I opened the window, it was snowing.)",
        options:["ると or たら", "れば or るなら", "only るなら", "only れば"],
        answer:0,
        reveal:"**ると or たら.** For “when I did X, I found Y”, both と and たら work, but ば and なら don’t. Many sentences accept two or three of the four forms, and some accept only one. This lesson shows where they overlap and gives you a step-by-step guide for choosing."
      },
      goals:[
        "Recognize where two or three forms are equally natural, and choose with a step-by-step guide",
        "Avoid the combinations that sound wrong: no requests after と, and なら when the result must come first"
      ],
      learn:[
        {
          h:"The four forms side by side",
          body:[
            {lead:"You now know all four conditionals. This lesson puts them side by side, so you can choose between them."},
            {
              table:[
                ["Form", "Built from", "Core idea"],
                ["と", "dictionary or ない-form + と\n[押]{お}すと", "Whenever X happens, Y follows: natural, automatic results."],
                ["ば", "the ば-form\n[押]{お}せば", "If X (is true), Y. The focus is on the condition."],
                ["たら", "past form + ら\n[押]{お}したら", "If or once X has happened, Y. The most flexible."],
                ["なら", "plain form or noun + なら\n[押]{お}すなら", "If (it is the case that) X. It takes up a topic."]
              ]
            }
          ]
        },
        {
          h:"Real overlaps: when more than one is right",
          body:[
            "Here are three common situations where two or three forms are natural. Don’t let anyone tell you only one is correct in these.",
            {
              table:[
                ["Situation", "Natural choices", "Example"],
                ["A general truth", "と, ば, たら", "[春]{はる}になると / なれば / なったら、[暖]{あたた}かくなります。"],
                ["Asking for advice", "ば, たら (often と too)", "どうすればいいですか。\nどうしたらいいですか。\nどうするといいですか。"],
                ["A state, then a request", "ば, たら, なら", "[時間]{じかん}があれば / あったら / あるなら、[手伝]{てつだ}ってください。"]
              ]
            }
          ]
        },
        {
          h:"The small differences",
          body:[
            "In each row the meaning hardly changes. Here are the small differences. ば can sound a little more general or bookish. たら sounds a little more conversational and focused on the result. なら (in the last row) sounds like “if, as it seems, you have time”. The forms left out of each row are the ones that sound wrong. と can’t take the request in the last row, and なら doesn’t fit general truths or advice questions.",
            {
              key:"When several forms are possible, the choice is about style, not right and wrong. The rules that matter most are the limits: no requests or plans after と (or after an action with ば), and なら when the result comes first or you are taking up a topic."
            }
          ]
        },
        {
          h:"Your turn 1",
          body:[
            "For each sentence, list every form that sounds natural: と, ば, たら or なら.",
            {
              ol:[
                "[夏]{なつ}にな___、[海]{うみ}で[泳]{およ}げます。 (When summer comes, you can swim in the sea.)",
                "[質問]{しつもん}があ___、[聞]{き}いてください。 (If you have a question, please ask.)",
                "[駅]{えき}に[着]{つ}い___、メールしてね。 (Text me once you get to the station.)",
                "[旅行]{りょこう}に[行]{い}く___、[早]{はや}くホテルを[予約]{よやく}してください。 (If you’re going on a trip, book a hotel early.)"
              ]
            },
            "The answers are at the start of the next part."
          ]
        },
        {
          h:"Which one? A step-by-step guide",
          body:[
            "**Answers to Your turn 1.** 1 なると, なれば, なったら: a general truth. 2 あれば, あったら, あるなら: a state, then a request. Not と, because a request follows. 3 [着]{つ}いたら only: an action, then a request. 4 [行]{い}くなら only: the booking comes before the trip.",
            "When you need to choose, ask these questions in order. Stop at the first “yes”.",
            {
              ol:[
                "Are you taking up a topic, or something the other person just said (“if that’s so”, “if it’s X”)? Or must the result happen **before** the condition? → **なら**.",
                "Is it “once” or “when” for something that will surely happen (ten o’clock, getting home)? → **たら**.",
                "Does the result ask, invite, offer, or say what you will do? → **たら**. ば is fine too if the condition is a state (あれば, よければ, なければ). Never と.",
                "Does the result always or naturally follow (nature, habits, machines, directions)? → **と**. ば and たら are often fine too.",
                "Is it the past: “when I did X, I found Y”? → **たら** or **と**, not ば or なら.",
                "Still not sure, in conversation? → **たら** is the most widely usable."
              ]
            }
          ]
        },
        {
          h:"The guide as a flowchart",
          body:[
            {
              fig:"<svg viewBox=\"0 0 340 480\"><defs><marker id=\"e3u6a4\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path class=\"d-inkf\" d=\"M0 0L10 5L0 10z\"/></marker></defs><text x=\"170\" y=\"22\" text-anchor=\"middle\">Choosing と, ば, たら or なら</text><rect class=\"d-panel\" x=\"8\" y=\"36\" width=\"196\" height=\"64\" rx=\"8\" stroke-width=\"1.5\"/><text class=\"s\" x=\"16\" y=\"56\">1. A topic, or what someone</text><text class=\"s\" x=\"16\" y=\"72\">just said? Or must the</text><text class=\"s\" x=\"16\" y=\"88\">result happen first?</text><path class=\"d-ink\" d=\"M204 68H224\" stroke-width=\"2\" marker-end=\"url(#e3u6a4)\"/><text class=\"s\" x=\"214\" y=\"60\" text-anchor=\"middle\">yes</text><rect class=\"d-sage\" x=\"228\" y=\"46\" width=\"104\" height=\"44\" rx=\"8\" stroke-width=\"2\"/><text x=\"280\" y=\"73\" text-anchor=\"middle\">なら</text><path class=\"d-ink\" d=\"M106 100V114\" stroke-width=\"2\" marker-end=\"url(#e3u6a4)\"/><text class=\"s\" x=\"114\" y=\"112\">no</text><rect class=\"d-panel\" x=\"8\" y=\"118\" width=\"196\" height=\"50\" rx=\"8\" stroke-width=\"1.5\"/><text class=\"s\" x=\"16\" y=\"138\">2. “Once”, for something</text><text class=\"s\" x=\"16\" y=\"154\">that will surely happen?</text><path class=\"d-ink\" d=\"M204 143H224\" stroke-width=\"2\" marker-end=\"url(#e3u6a4)\"/><rect class=\"d-sage\" x=\"228\" y=\"121\" width=\"104\" height=\"44\" rx=\"8\" stroke-width=\"2\"/><text x=\"280\" y=\"148\" text-anchor=\"middle\">たら</text><path class=\"d-ink\" d=\"M106 168V182\" stroke-width=\"2\" marker-end=\"url(#e3u6a4)\"/><rect class=\"d-panel\" x=\"8\" y=\"186\" width=\"196\" height=\"64\" rx=\"8\" stroke-width=\"1.5\"/><text class=\"s\" x=\"16\" y=\"206\">3. Does the result ask,</text><text class=\"s\" x=\"16\" y=\"222\">invite, offer, or say what</text><text class=\"s\" x=\"16\" y=\"238\">you will do?</text><path class=\"d-ink\" d=\"M204 218H224\" stroke-width=\"2\" marker-end=\"url(#e3u6a4)\"/><rect class=\"d-sage\" x=\"228\" y=\"190\" width=\"104\" height=\"56\" rx=\"8\" stroke-width=\"2\"/><text x=\"280\" y=\"212\" text-anchor=\"middle\">たら</text><text class=\"s\" x=\"280\" y=\"228\" text-anchor=\"middle\">ば with states</text><text class=\"s\" x=\"280\" y=\"242\" text-anchor=\"middle\">never と</text><path class=\"d-ink\" d=\"M106 250V264\" stroke-width=\"2\" marker-end=\"url(#e3u6a4)\"/><rect class=\"d-panel\" x=\"8\" y=\"268\" width=\"196\" height=\"64\" rx=\"8\" stroke-width=\"1.5\"/><text class=\"s\" x=\"16\" y=\"288\">4. Does the result always</text><text class=\"s\" x=\"16\" y=\"304\">follow: nature, machines,</text><text class=\"s\" x=\"16\" y=\"320\">directions?</text><path class=\"d-ink\" d=\"M204 300H224\" stroke-width=\"2\" marker-end=\"url(#e3u6a4)\"/><rect class=\"d-sage\" x=\"228\" y=\"272\" width=\"104\" height=\"56\" rx=\"8\" stroke-width=\"2\"/><text x=\"280\" y=\"294\" text-anchor=\"middle\">と</text><text class=\"s\" x=\"280\" y=\"310\" text-anchor=\"middle\">ば, たら often</text><text class=\"s\" x=\"280\" y=\"324\" text-anchor=\"middle\">fine too</text><path class=\"d-ink\" d=\"M106 332V346\" stroke-width=\"2\" marker-end=\"url(#e3u6a4)\"/><rect class=\"d-panel\" x=\"8\" y=\"350\" width=\"196\" height=\"50\" rx=\"8\" stroke-width=\"1.5\"/><text class=\"s\" x=\"16\" y=\"370\">5. Past: “when I did X,</text><text class=\"s\" x=\"16\" y=\"386\">I found Y”?</text><path class=\"d-ink\" d=\"M204 375H224\" stroke-width=\"2\" marker-end=\"url(#e3u6a4)\"/><rect class=\"d-sage\" x=\"228\" y=\"353\" width=\"104\" height=\"44\" rx=\"8\" stroke-width=\"2\"/><text x=\"280\" y=\"380\" text-anchor=\"middle\">たら or と</text><path class=\"d-ink\" d=\"M106 400V414\" stroke-width=\"2\" marker-end=\"url(#e3u6a4)\"/><rect class=\"d-gold\" x=\"8\" y=\"418\" width=\"324\" height=\"50\" rx=\"8\" stroke-width=\"2\"/><text class=\"s\" x=\"170\" y=\"438\" text-anchor=\"middle\">Still not sure? In conversation,</text><text class=\"s\" x=\"170\" y=\"456\" text-anchor=\"middle\">たら is the most widely usable.</text></svg>",
              alt:"A flowchart with five questions in order. 1: a topic, what someone just said, or must the result happen first? Yes: なら. 2: once, for something that will surely happen? Yes: たら. 3: does the result ask, invite, offer or say what you will do? Yes: たら, or ば with states, never と. 4: does the result always follow, as with nature, machines or directions? Yes: と, with ば and たら often fine too. 5: past, when I did X I found Y? Yes: たら or と. At the bottom: still not sure? In conversation, たら is the most widely usable.",
              cap:"A guide, not a law: real Japanese has overlaps, and native speakers sometimes choose differently. But following these steps will keep you away from the combinations that sound wrong."
            }
          ]
        },
        {
          h:"Your turn 2",
          body:[
            "Use the guide. Write the conditional form of the verb in parentheses.",
            {
              ol:[
                "A：[明日]{あした}、[美術館]{びじゅつかん}に[行]{い}きます。 B：[美術館]{びじゅつかん}に___、[月曜日]{げつようび}は[休]{やす}みですよ。 ([行]{い}く)",
                "[仕事]{しごと}が___、[飲]{の}みに[行]{い}きませんか。 ([終]{お}わる)",
                "この[道]{みち}をまっすぐ___、[公園]{こうえん}に[出]{で}ます。 ([行]{い}く)",
                "[昨日]{きのう}[家]{いえ}に___、[母]{はは}から[手紙]{てがみ}が[来]{き}ていました。 ([帰]{かえ}る)"
              ]
            },
            "The answers are at the start of the next part."
          ]
        },
        {
          h:"Common mistakes",
          body:[
            "**Answers to Your turn 2.** 1 [行]{い}くなら: you take up what A said (step 1). 2 [終]{お}わったら: “once”, followed by an invitation (steps 2 and 3). 3 [行]{い}くと: directions (step 4); [行]{い}けば and [行]{い}ったら are fine too. 4 [帰]{かえ}ったら: “when I did X, I found Y” (step 5); [帰]{かえ}ると is fine too.",
            {
              table:[
                ["✗ Mistake", "✓ Correct", "Why"],
                ["[着]{つ}くと、[電話]{でんわ}してください", "[着]{つ}いたら、電話してください", "No requests after と."],
                ["[開]{あ}けたと、…", "[開]{あ}けると、…", "と follows the non-past, even in stories."],
                ["行ったら、ビザを[取]{と}ってください (meaning before going)", "行くなら、ビザを[取]{と}ってください", "When the result must come first, use なら."]
              ]
            },
            "Conditionals are one of the hardest parts of N4, and even advanced learners hesitate. You don’t have to master every nuance now, and native speakers sometimes choose differently too. Start with たら for everyday speech, add と for machines and directions, and なら for responding to what people say. ば will grow on you through set phrases like どうすればいいですか.",
            "The full comparison, with notes for later levels, is in {{conditionals-to-ba-tara-nara}}."
          ]
        },
        {
          h:"Your turn 3",
          body:[
            "Write a short note to a friend about a plan for the weekend. Use at least three of the four forms: と, ば, たら and なら.",
            "A model answer is at the start of the next part."
          ]
        },
        {
          h:"A model note",
          body:[
            "**Model answer to Your turn 3.** [今度]{こんど}の[土曜日]{どようび}、[晴]{は}れたら[山]{やま}に[登]{のぼ}ろうと[思]{おも}っています。[駅]{えき}から[北]{きた}へ[歩]{ある}くと、[登山口]{とざんぐち}があります。もし[一緒]{いっしょ}に[来]{く}るなら、[朝]{あさ}[七時]{しちじ}に[駅]{えき}で[会]{あ}いましょう。[雨]{あめ}だったら、[家]{いえ}で[映画]{えいが}を[見]{み}ます。",
            "**Check yours.** Use と for what you find or what happens by itself, たら before a plan or an invitation, and なら to take up your friend’s possible plan. There is no だ before なら, and no request after と."
          ]
        },
        {h:"Key words", body:[{terms:["conditional-to", "conditional-ba", "conditional-tara", "conditional-nara"]}]}
      ],
      try:[
        {
          id:"e3u6-l3-x5",
          after:1,
          type:"mcq",
          q:"Choose **all** the endings that sound natural: 「[春]{はる}に___、[桜]{さくら}が[咲]{さ}きます。」 (When spring comes, the cherry trees bloom.)",
          options:[
            {t:"なると", ok:true, why:"Natural. と is made for things that happen every time, like the seasons."},
            {t:"なれば", ok:true, why:"Natural. ば also works for general truths."},
            {t:"なったら", ok:true, why:"Natural. たら works too: once spring has come, the trees bloom."},
            {t:"なるなら", why:"なら takes up a topic or someone’s words (“if it’s the case that spring comes”). That doesn’t fit a law of nature."}
          ]
        },
        {
          id:"e3u6-l3-x6",
          after:4,
          type:"sort",
          q:"Sort these sentences: natural or not natural?",
          buckets:["Natural", "Not natural"],
          items:[
            {t:"[駅]{えき}に[着]{つ}いたら、[電話]{でんわ}してください。", b:0, why:"たら can be followed by a request."},
            {t:"[駅]{えき}に[着]{つ}くと、電話してください。", b:1, why:"No requests after と. Use [着]{つ}いたら."},
            {t:"時間があれば、[手伝]{てつだ}ってください。", b:0, why:"The condition 時間がある is a state, so a request after ば is fine."},
            {t:"[学生]{がくせい}なら、[半額]{はんがく}です。", b:0, why:"A noun takes なら directly: “If you are a student, it’s half price.”"},
            {t:"学生だなら、[半額]{はんがく}です。", b:1, why:"The form is wrong: nouns take なら without だ."},
            {t:"このボタンを[押]{お}すと、ドアが[開]{あ}きます。", b:0, why:"A machine’s automatic result: a typical use of と."},
            {t:"ドアを[開]{あ}けたと、[猫]{ねこ}がいました。", b:1, why:"と follows the non-past even in a story: ドアを[開]{あ}けると (or [開]{あ}けたら)、[猫]{ねこ}がいました."},
            {t:"[十時]{じゅうじ}になったら、[出]{で}かけましょう。", b:0, why:"たら for “once”: ten o’clock will surely come, and an invitation can follow."}
          ]
        },
        {
          id:"e3u6-l10-x1",
          after:4,
          type:"type",
          q:"Type the missing word in hiragana: 「[車]{くるま}を[運転]{うんてん}する___、お[酒]{さけ}を[飲]{の}んではいけません。」 (If you’re going to drive, you must not drink alcohol.)",
          answer:"なら",
          hint2:"Not drinking has to come before the driving. Which form lets the result come first?",
          wrongs:[
            {v:"と", why:"A rule like ～てはいけません can’t follow と, and と puts the driving first."},
            {
              v:"たら",
              why:"After the dictionary form you can’t add たら. And [運転]{うんてん}したら would mean “after you have driven”, which puts the driving first."
            },
            {v:"ば", why:"ば doesn’t follow the dictionary form: the verb itself changes ([運転]{うんてん}すれば). And it doesn’t let the result come first."}
          ],
          why:"なら lets the result come before the condition: don’t drink before you drive. [運転]{うんてん}するなら、お[酒]{さけ}を[飲]{の}んではいけません.",
          book:"Write the missing word in hiragana: 「車を運転する___、お酒を飲んではいけません。」"
        },
        {
          id:"e3u6-l10-x2",
          after:5,
          type:"type",
          q:"Type the ending in hiragana: 「[冷蔵庫]{れいぞうこ}を[開]{あ}け___、[何]{なに}もありませんでした。」 (When I opened the fridge, there was nothing in it.)",
          answer:["たら", "ると"],
          hint2:"Step 5 of the guide: “when I did X, I found Y”.",
          wrongs:[
            {v:"れば", why:"ば isn’t used for “when I did X, I found Y”. Use たら or と."},
            {v:"るなら", why:"なら takes up a topic or puts the result first. It doesn’t tell what you found. Use たら or と."},
            {v:"たと", why:"と follows the non-past, even in a story: [開]{あ}けると. Or use [開]{あ}けたら."}
          ],
          why:"For a past discovery, use たら or と: [開]{あ}けたら or [開]{あ}けると.",
          book:"Write the ending in hiragana: 「冷蔵庫を開け___、何もありませんでした。」"
        },
        {
          id:"e3u6-l3-x7",
          after:5,
          type:"spot",
          q:"Rodrigo and Cheska are making plans. Tap each conditional that is **wrong**.",
          ask:"is wrong",
          parts:[
            "ロドリゴ：[明日]{あした}、[雨]{あめ}が",
            {t:"[降]{ふ}ったら", flag:false, why:"No mistake: たら for “if”, followed by a question."},
            "、どうしますか。\nチェスカ：",
            {t:"雨なら", flag:false, why:"No mistake: noun + なら, taking up what Rodrigo just mentioned."},
            "、[家]{いえ}で[映画]{えいが}を[見]{み}ます。でも、[天気]{てんき}が",
            {t:"いいければ", flag:true, why:"いい changes to よ: 天気がよければ. (After a state like this, a wish such as ～たいです is fine.)"},
            "、[公園]{こうえん}へ行きたいです。\nロドリゴ：いいですね。[公園]{こうえん}へ",
            {t:"行くなら", flag:false, why:"No mistake: なら takes up Cheska’s plan, and making lunch happens before going."},
            "、お[弁当]{べんとう}を[作]{つく}りましょうか。\nチェスカ：ありがとう！じゃあ、[公園]{こうえん}に",
            {t:"[着]{つ}くと", flag:true, why:"A request (～てください) can’t follow と. Use [着]{つ}いたら."},
            "、電話してください。"
          ]
        },
        {
          id:"e3u6-l10-x3",
          after:7,
          type:"mcq",
          say:"旅行に行くなら、カメラを買います。",
          q:"Listen. When will the speaker buy a camera?",
          options:[
            {t:"Before the trip", ok:true, why:"You heard: [旅行]{りょこう}に[行]{い}くなら、カメラを[買]{か}います。 With なら, the result can come before the condition."},
            {t:"During the trip", why:"That would be [旅行]{りょこう}に[行]{い}ったら: once the trip has started. You heard [行]{い}くなら."},
            {t:"Only after coming home from the trip", why:"なら doesn’t put the buying after the trip. It lets the buying come first."},
            {t:"Only if the trip is canceled", why:"Nothing in the sentence is about canceling. なら means “if I’m going on a trip”."}
          ],
          book:"In the app you hear: 旅行に行くなら、カメラを買います。(りょこうにいくなら、カメラをかいます。) When will the speaker buy a camera?"
        },
        {
          id:"e3u6-l10-x4",
          after:7,
          type:"type",
          say:"窓を開けたら、雪が降っていました。",
          q:"Listen. Type the verb form just before the comma, in hiragana.",
          answer:"あけたら",
          accept:["開けたら"],
          wrongs:[
            {v:"あけると", why:"That would also be natural, but listen again: the speaker says あけたら."},
            {v:"あければ", why:"ば isn’t used for “when I did X, I found Y”. You heard あけたら."}
          ],
          why:"You heard: [窓]{まど}を[開]{あ}けたら、[雪]{ゆき}が[降]{ふ}っていました。 “When I opened the window, it was snowing.”",
          book:"In the app you hear: 窓を開けたら、雪が降っていました。 Write the verb form before the comma in hiragana."
        }
      ],
      apply:{
        intro:"Keep these notes for yourself.",
        tasks:[
          {
            t:"Collect set phrases",
            how:[
              "Learn these whole, as phrases: どうすればいいですか、よかったら、時間があれば、もし時間があったら.",
              "Say each one aloud in a short sentence of your own.",
              "Over the next week, note any conditional you see in a sign, a song or a show, and which of the four it is.",
              "Check yours. For each conditional you noticed, ask which step of the guide it matches."
            ],
            write:"どうすればいいですか… よかったら…"
          }
        ],
        proof:"Four set phrases said in your own sentences, and a short list of conditionals you noticed in real Japanese, each matched to a step of the guide."
      },
      read:[
        {
          book:"taekim",
          where:"Essential Grammar, “Conditionals” (the page is headed “How to say ‘if’ in Japanese”; section “How does 「もし」 fit into all of this?”)",
          note:"Tae Kim’s explanation of the four conditionals. He says ば “focuses on the conditional part” and たら “focuses on what happens after the condition”."
        }
      ]
    },
    {
      id:"e3u6-l4",
      title:"Giving and receiving: あげる, くれる and もらう",
      minutes:55,
      hook:{
        q:"Cheska’s friend gave her a book. Cheska tells you: 「[友達]{ともだち}が[本]{ほん}を___。」 Which verb fills the gap?",
        options:["あげました", "くれました", "もらいました", "やりました"],
        answer:1,
        reveal:"**くれました.** English has one verb, “give”, but Japanese has two, and the choice depends on direction. When something comes **to** you (or to someone on your side, like your family), the verb is くれる. When it goes away from you, or between other people, it is あげる. もらう (receive) needs a different sentence: [友達]{ともだち}に[本]{ほん}をもらいました. This lesson untangles all three. The next lesson uses them for favors."
      },
      goals:[
        "Choose あげる, くれる or もらう by the direction of the giving, from your point of view",
        "Mark the giver and the receiver with the right particles (は or が, に, から)",
        "Treat family and your own group as “your side” (ウチ) when choosing くれる"
      ],
      learn:[
        {
          h:"Three verbs, one event",
          body:[
            {
              lead:"Japanese describes giving from a point of view. The same event can be told with three different verbs, depending on whose side you take."
            },
            "Imagine that Yến gives Kaito a book. You can describe it from Yến’s side or from Kaito’s side:",
            {
              ex:"イエンさんはかいとさんに本をあげました。\nYến gave Kaito a book. (the giver’s side: [[ageru|あげる]])\n\nかいとさんはイエンさんに本をもらいました。\nKaito received a book from Yến. (the receiver’s side: [[morau|もらう]])",
              label:"One event, two views"
            }
          ]
        },
        {
          h:"When the receiver is you",
          body:[
            "Now imagine that **you** are Kaito. Something has come to you, and Japanese uses a third verb, [[kureru|くれる]]:",
            {ex:"イエンさんが本をくれました。\nYến gave me a book.\n\n[私]{わたし}はイエンさんに本をもらいました。\nI received a book from Yến.", label:"When the receiver is you"},
            "You usually don’t need to say [私]{わたし}に (to me) with くれる: the verb itself tells the listener that the book came to you."
          ]
        },
        {
          h:"The direction picture",
          body:[
            {
              fig:"<svg viewBox=\"0 0 340 300\"><defs><marker id=\"e3u6a5\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path class=\"d-inkf\" d=\"M0 0L10 5L0 10z\"/></marker></defs><text x=\"170\" y=\"20\" text-anchor=\"middle\">Which way is it going?</text><rect class=\"d-lup\" x=\"16\" y=\"34\" width=\"308\" height=\"80\" rx=\"10\" stroke-width=\"2\"/><text class=\"s\" x=\"28\" y=\"52\">others (ソト)</text><rect class=\"d-panel\" x=\"44\" y=\"66\" width=\"56\" height=\"30\" rx=\"6\" stroke-width=\"1.5\"/><text x=\"72\" y=\"86\" text-anchor=\"middle\">A</text><rect class=\"d-panel\" x=\"240\" y=\"66\" width=\"56\" height=\"30\" rx=\"6\" stroke-width=\"1.5\"/><text x=\"268\" y=\"86\" text-anchor=\"middle\">B</text><path class=\"d-ink\" d=\"M104 81H234\" stroke-width=\"2\" marker-end=\"url(#e3u6a5)\"/><text x=\"170\" y=\"74\" text-anchor=\"middle\">あげる</text><rect class=\"d-sage\" x=\"16\" y=\"196\" width=\"308\" height=\"64\" rx=\"10\" stroke-width=\"2\"/><text class=\"s\" x=\"28\" y=\"214\">me and my side (ウチ)</text><text x=\"170\" y=\"240\" text-anchor=\"middle\">わたし ・ かぞく</text><path class=\"d-ink\" d=\"M84 118V190\" stroke-width=\"2.5\" marker-end=\"url(#e3u6a5)\"/><text x=\"96\" y=\"152\">くれる</text><text class=\"s\" x=\"96\" y=\"170\">others → me</text><path class=\"d-ink\" d=\"M256 192V120\" stroke-width=\"2.5\" marker-end=\"url(#e3u6a5)\"/><text x=\"244\" y=\"152\" text-anchor=\"end\">あげる</text><text class=\"s\" x=\"244\" y=\"170\" text-anchor=\"end\">me → others</text><text class=\"s\" x=\"170\" y=\"282\" text-anchor=\"middle\">もらう: told from the receiver’s side, either way</text></svg>",
              alt:"Two areas. At the top, others (ソト), with person A giving to person B: あげる. At the bottom, me and my side (ウチ): わたし and かぞく. A downward arrow from others to me is labeled くれる, others to me. An upward arrow from me to others is labeled あげる, me to others. A note at the bottom: もらう is told from the receiver’s side, either way.",
              cap:"あげる goes outward or sideways; くれる comes inward, to you or your side. もらう tells the same events from the receiver’s side."
            }
          ]
        },
        {
          h:"あげる: giving away from you, or between others",
          body:[
            "Use あげる when you (or your side) give something to someone else, or when one person gives to another and neither is on your side. The giver is marked with は or が, the receiver with に, and the thing with を.",
            {
              ex:"[私]{わたし}はトビーさんにお[土産]{みやげ}をあげました。\nI gave Toby a souvenir.\n\n[母]{はは}の[誕生日]{たんじょうび}に、[花]{はな}をあげました。\nI gave my mother flowers for her birthday.\n\nチェスカさんはかいとさんにチョコレートをあげました。\nCheska gave Kaito some chocolate.",
              label:"あげる"
            }
          ]
        },
        {
          h:"Giving to your own family",
          body:[
            "The one thing you can’t do with あげる is give **to yourself**: ✗ [友達]{ともだち}が[私]{わたし}にあげました. Anything that comes to you takes くれる.",
            {
              tip:"Giving to your own family (like your mother in the second example) still uses あげる, because the gift goes away from you. Your family is on your side when **they receive from outsiders**, which is the next section."
            }
          ]
        },
        {
          h:"くれる: giving to you and your side",
          body:[
            "Use くれる when someone gives something to you, or to someone on your side: your family, and often your own group, team or company when you talk to outsiders. This idea of an inside group (ウチ) and an outside group (ソト) runs through Japanese, and you will meet it again with polite speech in Unit 7.",
            {
              ex:"[友達]{ともだち}が[誕生日]{たんじょうび}のプレゼントをくれました。\nMy friend gave me a birthday present.\n\n[隣]{となり}の[人]{ひと}が[弟]{おとうと}にお[菓子]{かし}をくれました。\nThe neighbor gave my little brother some candy.\n\nこれ、[父]{ちち}がくれた[時計]{とけい}です。\nThis is a watch my father gave me.",
              label:"くれる"
            }
          ]
        },
        {
          h:"Your side, and a common slip",
          body:[
            "In the second example, the candy went to your brother, not to you, but he is on your side, so くれる is natural. (You may sometimes hear あげる in sentences like this, when people tell a story from the outside. But くれる is what textbooks teach and what most speakers use.) In the third, くれた is the plain past in a [[noun-modifier-clause|noun-modifying clause]], a pattern from Unit 5.",
            {
              warn:"The opposite mistake is just as common: ✗ [私]{わたし}は[友達]{ともだち}に本をくれました. When you are the giver, the verb is あげる: [私]{わたし}は[友達]{ともだち}に本をあげました."
            }
          ]
        },
        {
          h:"Your turn 1",
          body:[
            "Fill each gap with あげました or くれました.",
            {
              ol:[
                "[私]{わたし}は[妹]{いもうと}にペンを___。",
                "[友達]{ともだち}が[私]{わたし}にお[土産]{みやげ}を___。",
                "アナさんはケンさんに[花]{はな}を___。",
                "[祖父]{そふ}が[時計]{とけい}を___。 ([祖父]{そふ}: my grandfather)"
              ]
            },
            "The answers are at the start of the next part."
          ]
        },
        {
          h:"もらう: receiving",
          body:[
            "**Answers to Your turn 1.** 1 あげました (you give, away from you). 2 くれました (it came to you). 3 あげました (between two other people). 4 くれました (it came to you; your grandfather is on your side, but he is the giver here).",
            "もらう means “receive” or “get”. The **receiver** is the subject, and the giver is marked with に or から.",
            {
              ex:"[私]{わたし}はロドリゴさんに本をもらいました。\nI got a book from Rodrigo.\n\nまりやさんは[先生]{せんせい}から[手紙]{てがみ}をもらいました。\nMariya received a letter from her teacher.\n\n[会社]{かいしゃ}からボーナスをもらいました。\nI got a bonus from the company.",
              label:"もらう"
            }
          ]
        },
        {
          h:"に or から?",
          body:[
            "With a person, に and から are both fine. With an organization, such as a company, a school or a city office, から is the usual choice, and it is what textbooks teach.",
            "くれる and もらう often describe the same event. Compare: [友達]{ともだち}が本をくれました (My friend gave me a book) and [友達]{ともだち}に本をもらいました (I got a book from my friend). The first starts from the friend; the second starts from you. Both are correct and common.",
            {
              key:"Find the giver and the receiver. If the receiver is you or your side, use くれる (giver が) or もらう (receiver は, giver に). Otherwise, use あげる (giver は, receiver に) or もらう."
            }
          ]
        },
        {
          h:"Your turn 2",
          body:[
            "Rewrite each sentence with もらいました. Start with the receiver.",
            {ol:["[友達]{ともだち}が[私]{わたし}にCDをくれました。", "[母]{はは}が[手紙]{てがみ}をくれました。", "アナさんはケンさんに[花]{はな}をあげました。"]},
            "The answers are at the start of the next part."
          ]
        },
        {
          h:"The same gift, told three ways",
          body:[
            "**Answers to Your turn 2.** 1 [私]{わたし}は[友達]{ともだち}にCDをもらいました。 2 [母]{はは}に[手紙]{てがみ}をもらいました。 (から works too.) 3 ケンさんはアナさんに[花]{はな}をもらいました。",
            "Every gift has a giver and a receiver. Before you choose a verb, ask two questions: who is the receiver, and is the receiver me or my side? If it is you or your side, use くれる (giver が) or もらう (receiver は, giver に). If it is someone else, use あげる (giver は, receiver に) or もらう.",
            {
              ex:"ケンさんは[私]{わたし}にケーキをくれました。\nKen gave me some cake.\n\n[私]{わたし}はケンさんにケーキをもらいました。\nI got some cake from Ken.\n\n[私]{わたし}はケンさんにケーキをあげました。\nI gave Ken some cake.",
              label:"Who gives, who receives?"
            }
          ]
        },
        {
          h:"Your turn 3",
          body:[
            "Write three true sentences about gifts in your own life: one with あげました, one with くれました and one with もらいました.",
            "A model answer is at the start of the next part."
          ]
        },
        {
          h:"Common mistakes",
          body:[
            "**Model answer to Your turn 3.** [誕生日]{たんじょうび}に[姉]{あね}がセーターをくれました。 [先月]{せんげつ}、[友達]{ともだち}に[本]{ほん}をあげました。 [会社]{かいしゃ}からボーナスをもらいました。 **Check yours.** Use くれる only for things coming to you or your side, and mark its giver with が. With もらう, the giver takes に or から, and an organization takes から.",
            {
              table:[
                ["✗ Mistake", "✓ Correct", "Why"],
                ["[友達]{ともだち}が[私]{わたし}に本をあげました", "[友達]{ともだち}が本をくれました", "Things that come to you take くれる."],
                ["[私]{わたし}は[友達]{ともだち}に本をくれました", "[私]{わたし}は[友達]{ともだち}に本をあげました", "When you give, use あげる."],
                ["[友達]{ともだち}が[私]{わたし}に[本]{ほん}をもらいました (meaning “I got a book from my friend”)", "[私]{わたし}は[友達]{ともだち}に[本]{ほん}をもらいました", "With もらう, the receiver is the subject."]
              ]
            },
            "If you mix up くれる and あげる at first, you are in good company: it is one of the most common N4 mistakes. Each time you describe a gift or a favor, ask yourself one question: is it coming to my side? If yes, くれる."
          ]
        },
        {h:"Key words", body:[{terms:["ageru", "kureru", "morau"]}]}
      ],
      try:[
        {
          id:"e3u6-l4-x10",
          after:3,
          type:"type",
          q:"You tell a friend that Toby gave Sōta, the Satōs’ grandson, a manga. Type the missing verb in hiragana, polite past: 「トビーさんはそうたくんにマンガを___。」",
          answer:"あげました",
          wrongs:[
            {v:"くれました", why:"くれる is only for giving toward the speaker or the speaker’s side. Here one person gives to another, so あげました."},
            {v:"もらいました", why:"With もらう the receiver is the subject: そうたくんはトビーさんにマンガをもらいました."}
          ],
          why:"Giving between two other people uses あげる, with the receiver marked に: トビーさんはそうたくんにマンガをあげました.",
          accept:["あげました"],
          book:"Write the verb in hiragana, polite past: 「トビーさんはそうたくんにマンガを___。」"
        },
        {
          id:"e3u6-l4-x1",
          after:6,
          type:"mcq",
          q:"Toby wants to say “My older sister gave me a scarf.” Which sentence is right?",
          options:[
            {t:"[姉]{あね}がマフラーをくれました。", ok:true, why:"The scarf came to Toby, so the verb is くれる, and the giver is marked with が."},
            {t:"[姉]{あね}がマフラーをあげました。", why:"あげる is for giving away from you or between others. Something that comes to you takes くれる."},
            {
              t:"[姉]{あね}がマフラーをもらいました。",
              why:"With もらう the subject is the receiver, so this says his sister received a scarf. For “I got it from my sister”, say [姉]{あね}にマフラーをもらいました."
            },
            {
              t:"[姉]{あね}がマフラーをやりました。",
              why:"やる is “give” to animals, plants or younger people, from your side. It can’t describe a gift coming to you."
            }
          ]
        },
        {
          id:"e3u6-l4-x12",
          after:6,
          type:"mcq",
          say:"父が時計をくれました。",
          q:"Listen. Who received the watch?",
          options:[
            {t:"The speaker", ok:true, why:"You heard: [父]{ちち}が[時計]{とけい}をくれました。 くれる means the gift came to the speaker."},
            {t:"The speaker’s father", why:"The father is the giver, marked with が. くれる tells you it came to the speaker."},
            {t:"Someone outside the family", why:"くれる is only for gifts coming to the speaker or the speaker’s side."},
            {t:"Nobody: the father bought it for himself", why:"くれました means he gave it, and it came to the speaker."}
          ],
          book:"In the app you hear: 父が時計をくれました。(ちちがとけいをくれました。) Who received the watch?"
        },
        {
          id:"e3u6-l4-x13",
          after:6,
          type:"order",
          q:"Put the pieces in order: “My friend gave me a birthday present.”",
          items:[
            {t:"[友達]{ともだち}が", why:"The giver comes first, marked with が."},
            {t:"[誕生日]{たんじょうび}の", why:"[誕生日]{たんじょうび}の describes the present, so it comes just before it."},
            {t:"プレゼントを", why:"The thing given, marked with を."},
            {t:"くれました", why:"The verb comes last. くれる: the present came to you."}
          ]
        },
        {
          id:"e3u6-l4-x2",
          after:8,
          type:"sort",
          q:"Sort these sentences: natural, or wrong direction?",
          buckets:["Natural", "Wrong direction"],
          items:[
            {t:"[友達]{ともだち}が[私]{わたし}に本をくれました。", b:0, why:"The book came to me: くれる."},
            {t:"[友達]{ともだち}が[私]{わたし}に本をあげました。", b:1, why:"あげる can’t describe something coming to me. Use くれました."},
            {t:"[私]{わたし}は[友達]{ともだち}に本をあげました。", b:0, why:"I gave it away: あげる."},
            {t:"[私]{わたし}は[友達]{ともだち}に本をくれました。", b:1, why:"くれる is for things coming to me or my side. When I give, use あげました."},
            {t:"[私]{わたし}は[友達]{ともだち}から本をもらいました。", b:0, why:"I received it: もらう, with the giver marked by から."},
            {t:"まりやさんはふみこさんに[花]{はな}をあげました。", b:0, why:"Between two other people: あげる."},
            {t:"先生が[弟]{おとうと}に[辞書]{じしょ}をくれました。", b:0, why:"My brother is on my side, so the gift coming to him takes くれる."}
          ]
        },
        {
          id:"e3u6-l4-x14",
          after:9,
          type:"type",
          q:"Type the verb in hiragana, polite past: 「[私]{わたし}は[友達]{ともだち}から[花]{はな}を___。」 (I got flowers from my friend.)",
          answer:"もらいました",
          hint2:"The receiver ([私]{わたし}) is the subject, and the giver takes から.",
          wrongs:[
            {v:"くれました", why:"With くれる the giver is the subject: [友達]{ともだち}が[花]{はな}をくれました. Here [私]{わたし}は is the subject, so もらいました."},
            {v:"あげました", why:"あげる would mean you gave the flowers. から marks where they came from, so もらいました."}
          ],
          why:"With もらう, the receiver is the subject and the giver takes に or から: [友達]{ともだち}から[花]{はな}をもらいました.",
          book:"Write the verb in hiragana: 「私は友達から花を___。」 (I got flowers from my friend.)"
        },
        {
          id:"e3u6-l4-x15",
          after:11,
          type:"type",
          say:"私は弟に本をあげました。",
          q:"Listen. Type the verb at the end of the sentence, in hiragana.",
          answer:"あげました",
          wrongs:[
            {v:"くれました", why:"Listen again: the speaker says あげました. The speaker is the giver, so it can’t be くれる."},
            {v:"もらいました", why:"Listen again: the speaker says あげました, “gave”."}
          ],
          why:"You heard: [私]{わたし}は[弟]{おとうと}に[本]{ほん}をあげました。 “I gave my little brother a book.” The gift goes away from the speaker, so あげる.",
          book:"In the app you hear: 私は弟に本をあげました。 Write the verb at the end in hiragana."
        }
      ],
      apply:{
        intro:"Gifts happen every day, so there is plenty to practice with. Keep these notes for yourself.",
        tasks:[
          {
            t:"Map the gifts in your life",
            how:[
              "Think of three things you have been given (a present, a meal, some advice) and three things you have given.",
              "Write each one twice: with くれる or あげる, and then with もらう. For example: [祖母]{そぼ}がセーターをくれました。[祖母]{そぼ}にセーターをもらいました。",
              "Check each sentence with the question: is it coming to my side?",
              "Check yours. Use くれる only for things that came to you or your side, and あげる for things you gave. Each もらう sentence marks the giver with に or から."
            ],
            write:"…がくれました。…にもらいました。…にあげました。"
          }
        ],
        proof:"Six gift sentences, each written two ways and checked for direction."
      },
      read:[
        {
          book:"taekim",
          where:"Essential Grammar, “Giving and Receiving” (sections “When to use 「あげる」”, “When to use 「くれる」” and “When to use 「もらう」”)",
          note:"Tae Kim’s guide to the three verbs."
        }
      ]
    },
    {
      id:"e3u6-l11",
      title:"Favors and polite giving: ～てあげる, ～てくれる and ～てもらう",
      minutes:60,
      hook:{
        q:"Toby writes in his diary: 「ふみこさんが[駅]{えき}まで[送]{おく}ってくれました。」 What does くれました add?",
        options:[
          "Fumiko did him a kindness, and he is grateful.",
          "Toby took Fumiko to the station.",
          "Fumiko had to go to the station.",
          "Nothing: it means the same as [送]{おく}りました."
        ],
        answer:0,
        reveal:"**A kindness, and Toby is grateful.** あげる, くれる and もらう also follow the て-form to describe favors, and the direction rules stay the same. This lesson teaches the favor patterns, how to ask for favors politely, and the polite versions of the three verbs."
      },
      goals:[
        "Recognize the polite forms さしあげる, くださる and いただく, and casual やる",
        "Describe favors with ～てあげる, ～てくれる and ～てもらう, and ask for favors politely",
        "Avoid offering help with ～てあげる to people above you"
      ],
      learn:[
        {
          h:"Favors: ～てあげる, ～てくれる, ～てもらう",
          body:[
            {lead:"In the last lesson, あげる, くれる and もらう moved things. Now they move favors."},
            "All three verbs combine with the [[te-form]] to describe favors: doing something for someone, or having someone do something for you. The direction rules stay exactly the same.",
            {
              table:[
                ["Pattern", "Meaning", "Example"],
                ["～てあげる", "do for someone else", "[妹]{いもうと}に[本]{ほん}を[読]{よ}んであげました。\nI read a book to my little sister."],
                ["～てくれる", "someone does for me", "トビーさんが[駅]{えき}まで[送]{おく}ってくれました。\nToby took me to the station."],
                ["～てもらう", "I have someone do", "まりやさんに[写真]{しゃしん}をとってもらいました。\nI had Mariya take a photo (of me)."]
              ]
            }
          ]
        },
        {
          h:"Particles in favors",
          body:[
            "With ～てもらう, the helper is marked with に: まりやさんに. With ～てあげる, use the particle the verb itself takes for the person: [妹]{いもうと}に読む (read to), [友達]{ともだち}を[手伝]{てつだ}う (help a friend). Verbs that hand something over, such as [買]{か}う or [作]{つく}る, can add the person with に: [妹]{いもうと}に本を[買]{か}ってあげました. Otherwise, use の: [友達]{ともだち}の[荷物]{にもつ}を[持]{も}ってあげました (I carried my friend’s bag as a favor)."
          ]
        },
        {
          h:"Adding gratitude",
          body:[
            "These patterns add feeling. ～てくれる and ～てもらう show that you are grateful. Compare:",
            {
              ex:"[母]{はは}が[弁当]{べんとう}を[作]{つく}ってくれました。\nMy mother made me a packed lunch. (warm: I’m grateful)\n\n母が[弁当]{べんとう}を[作]{つく}りました。\nMy mother made a packed lunch. (a plain fact)",
              label:"Adding gratitude"
            },
            "When someone does something for you, Japanese speakers usually add ～てくれる or ～てもらう. Leaving it out can sound cool or distant, as if you didn’t notice the kindness."
          ]
        },
        {
          h:"Your turn 1",
          body:[
            "Rewrite each sentence with ～てくれました or ～てあげました, to show the favor.",
            {
              ol:[
                "[母]{はは}が[弁当]{べんとう}を[作]{つく}りました。 (for me)",
                "[私]{わたし}は[妹]{いもうと}に[本]{ほん}を[読]{よ}みました。 (for her)",
                "[友達]{ともだち}が[写真]{しゃしん}をとりました。 (for me)",
                "[私]{わたし}はケンさんに[道]{みち}を[教]{おし}えました。 (for him)"
              ]
            },
            "The answers are at the start of the next part."
          ]
        },
        {
          h:"One favor, three sentences",
          body:[
            "**Answers to Your turn 1.** 1 [母]{はは}が[弁当]{べんとう}を[作]{つく}ってくれました。 2 [私]{わたし}は[妹]{いもうと}に[本]{ほん}を[読]{よ}んであげました。 3 [友達]{ともだち}が[写真]{しゃしん}をとってくれました。 4 [私]{わたし}はケンさんに[道]{みち}を[教]{おし}えてあげました。",
            {
              ex:"まりやさんは[私]{わたし}に[地図]{ちず}を[書]{か}いてくれました。\nMariya drew me a map. (from Mariya’s side, coming to me)\n\n[私]{わたし}はまりやさんに[地図]{ちず}を書いてもらいました。\nI had Mariya draw me a map. (from my side)\n\nまりやさんはイエンさんに[地図]{ちず}を書いてあげました。\nMariya drew Yến a map. (between two other people)",
              label:"Worked example: one favor, three sentences"
            },
            "The first two describe the same event and are both polite and grateful. ～てもらう can also suggest that you asked for the favor, while ～てくれる often suggests that the other person offered. Both are common, so don’t worry about choosing the perfect one."
          ]
        },
        {
          h:"Your turn 2",
          body:[
            "Rewrite each sentence with ～てもらいました. The helper takes に.",
            {
              ol:[
                "ケンさんが[日本語]{にほんご}を[教]{おし}えてくれました。",
                "[先輩]{せんぱい}が[荷物]{にもつ}を[持]{も}ってくれました。 ([先輩]{せんぱい}: an older student or colleague)",
                "[姉]{あね}が[髪]{かみ}を[切]{き}ってくれました。"
              ]
            },
            "The answers are at the start of the next part."
          ]
        },
        {
          h:"Asking for favors",
          body:[
            "**Answers to Your turn 2.** 1 ケンさんに[日本語]{にほんご}を[教]{おし}えてもらいました。 2 [先輩]{せんぱい}に[荷物]{にもつ}を[持]{も}ってもらいました。 3 [姉]{あね}に[髪]{かみ}を[切]{き}ってもらいました。",
            "To ask someone to do something for you, turn ～てくれる or ～てもらう into a question. From casual to most polite:",
            {
              table:[
                ["Request", "Style"],
                ["ちょっと[手伝]{てつだ}ってくれない？", "casual, to friends"],
                ["[手伝]{てつだ}ってくれませんか。", "polite"],
                ["[手伝]{てつだ}ってもらえませんか。", "polite (literally “can’t I have you help?”)"],
                ["[手伝]{てつだ}っていただけませんか。", "very polite: to a teacher, a boss, a stranger"]
              ]
            },
            "The negative question (～ませんか) is softer than the positive one (～ますか), because it leaves the other person room to say no. ～てもらえませんか uses the potential form of もらう from Lesson 1 of this unit."
          ]
        },
        {
          h:"A warning about ～てあげる",
          body:[
            {
              warn:"Be careful with ～てあげる when you speak **to** the person you are helping. 「[持]{も}ってあげましょうか」 (Shall I carry it for you, as a favor?) stresses the favor you are doing. This can sound condescending, especially to someone above you. To offer help, use ～ましょうか: 「[持]{も}ちましょうか」 (Shall I carry it?)."
            },
            "～てあげる is fine for talking about favors between other people, or about what you did for a friend or a younger family member."
          ]
        },
        {
          h:"Polite verbs: さしあげる, くださる and いただく",
          body:[
            "When someone above you is involved, such as a teacher, a boss or a customer, Japanese has polite versions of all three verbs. You will meet them often, even if at first you only need to understand them.",
            {
              table:[
                ["Plain", "Polite", "Example"],
                ["あげる", "さしあげる", "[先生]{せんせい}にお[土産]{みやげ}をさしあげました。\nI gave the teacher a souvenir."],
                ["くれる", "くださる", "先生が本をくださいました。\nThe teacher gave me a book."],
                ["もらう", "いただく", "先生に本をいただきました。\nI received a book from the teacher."]
              ]
            }
          ]
        },
        {
          h:"How the polite verbs work",
          body:[
            "くださる has an irregular ます-form: くださいます, not くださります. (The ください of ～てください is another form of the same verb.) いただく is the same verb as the いただきます you say before a meal.",
            "Because くださる is the polite くれる, it makes one more polite request: ～てくれませんか becomes ～てくださいませんか, as in [手伝]{てつだ}ってくださいませんか。 (Could you kindly help me?) It is about as polite as ～ていただけませんか, and both suit a teacher, a boss or a stranger.",
            "さしあげる and いただく lower yourself, and くださる raises the other person. These are kinds of [[keigo]] (polite language). You only need to recognize the two labels for now: さしあげる and いただく are humble language, [謙譲語]{けんじょうご}, and くださる is respectful language, [尊敬語]{そんけいご}. Unit 7 previews the common polite forms ({{polite-speech-basics}})."
          ]
        },
        {
          h:"やる for animals and plants",
          body:[
            "At the other end, やる means “give” to animals and plants: [犬]{いぬ}にえさをやる (feed the dog), [花]{はな}に[水]{みず}をやる (water the flowers). Some people also use it casually for younger family members. But used for people it can sound rough or look down on them, so it is safest to keep it for animals and plants. Many people now say あげる here too, as in [花]{はな}に水をあげる. You will hear both."
          ]
        },
        {
          h:"Your turn 3",
          body:[
            "Make each request more polite, step by step: write it with ～てくれませんか, ～てもらえませんか and ～ていただけませんか. Then say who you would use the last one with.",
            {ol:["[窓]{まど}を[開]{あ}ける (open the window)", "もう[一度]{いちど}[言]{い}う (say it once more)"]},
            "The answers are at the start of the next part."
          ]
        },
        {
          h:"Common mistakes",
          body:[
            "**Answers to Your turn 3.** 1 [窓]{まど}を[開]{あ}けてくれませんか。 → [開]{あ}けてもらえませんか。 → [開]{あ}けていただけませんか。 2 もう[一度]{いちど}[言]{い}ってくれませんか。 → [言]{い}ってもらえませんか。 → [言]{い}っていただけませんか。 Use ～ていただけませんか with a teacher, a boss, a customer or a stranger.",
            {
              table:[
                ["✗ Mistake", "✓ Correct", "Why"],
                ["母が[弁当]{べんとう}を[作]{つく}ってあげました (meaning for me)", "母が[弁当]{べんとう}を[作]{つく}ってくれました", "A favor coming to you takes ～てくれる."],
                ["先生に[持]{も}ってあげましょうか", "先生、[持]{も}ちましょうか", "Offer help with ～ましょうか, not ～てあげる."],
                ["[友達]{ともだち}に[手伝]{てつだ}ってあげました", "[友達]{ともだち}を[手伝]{てつだ}ってあげました", "[手伝]{てつだ}う takes を for the person helped."],
                ["くださります", "くださいます", "くださる has an irregular ます-form."]
              ]
            },
            "Favors are where Japanese shows feeling. When someone does something for you, add ～てくれる or ～てもらう, and your Japanese will sound warmer straight away."
          ]
        },
        {h:"Key words", body:[
          "**Recognize only.** You don’t need to learn these two labels for N4. They name the two kinds of polite verbs in this lesson, and Unit 7 comes back to them.",
          {
            table:[
              ["Word", "Meaning", "In this lesson"],
              ["[謙譲語]{けんじょうご}", "humble language: you lower yourself", "さしあげる, いただく"],
              ["[尊敬語]{そんけいご}", "respectful language: you raise the other person", "くださる"]
            ]
          }
        ]}
      ],
      try:[
        {
          id:"e3u6-l4-x5",
          after:1,
          type:"mcq",
          q:"Choose the particle: [私]{わたし}はまりやさん___[写真]{しゃしん}をとってもらいました。 (I had Mariya take my photo.)",
          options:[
            {t:"に", ok:true, why:"With ～てもらう, the person who does the favor is marked with に."},
            {t:"が", why:"が would make Mariya the subject, but the subject of もらう is the receiver of the favor, [私]{わたし}."},
            {t:"を", why:"を already marks the thing ([写真]{しゃしん}). The helper takes に."},
            {t:"で", why:"で marks places and means, not the person who helps you."}
          ]
        },
        {
          id:"e3u6-l4-x4",
          after:2,
          type:"mcq",
          q:"On a rainy day, your neighbor carried your heavy shopping home for you. Telling a friend later, you want to show you are grateful. Which sentence fits best?",
          options:[
            {t:"[隣]{となり}の[人]{ひと}が[荷物]{にもつ}を[持]{も}ってくれました。", ok:true, why:"～てくれる says someone did something for you, and it shows your gratitude."},
            {
              t:"[隣]{となり}の人が[荷物]{にもつ}を[持]{も}ちました。",
              why:"This is grammatical, but it is a plain fact: “The neighbor carried the bags.” It doesn’t show that it was a kindness to you."
            },
            {
              t:"[隣]{となり}の人が[荷物]{にもつ}を[持]{も}ってあげました。",
              why:"～てあげる is for favors going away from you. This says the neighbor carried bags for somebody else."
            },
            {
              t:"[隣]{となり}の人が[荷物]{にもつ}を[持]{も}ってもらいました。",
              why:"With ～てもらう the subject is the person who receives the favor, so this says the neighbor had someone carry the bags. You would need [隣]{となり}の人に[持]{も}ってもらいました."
            }
          ]
        },
        {
          id:"e3u6-l4-x9",
          after:2,
          type:"type",
          q:"Rodrigo tells a colleague: “Fumiko made rice balls for me.” Type the missing verb in hiragana, polite past: 「ふみこさんがおにぎりを[作]{つく}って___。」",
          answer:"くれました",
          wrongs:[
            {v:"あげました", why:"あげる is for giving away from you, or between other people. The favor comes to Rodrigo, so くれました."},
            {v:"もらいました", why:"With もらう the receiver is the subject and the giver takes に: ふみこさんに[作]{つく}ってもらいました. With ふみこさんが, use くれました."}
          ],
          why:"～てくれる: someone does a favor for you or your side, and the giver takes が: ふみこさんが[作]{つく}ってくれました.",
          accept:["くれました"],
          book:"Write the verb in hiragana, polite past: 「ふみこさんがおにぎりを作って___。」"
        },
        {
          id:"e3u6-l4-x11",
          after:4,
          type:"type",
          q:"Cheska asked Aoi to check her essay, and Aoi did. Cheska tells the teacher. Type the missing verb in hiragana, polite past: 「あおいさんに[作文]{さくぶん}を[見]{み}て___。」 (“I had Aoi look over my essay.”)",
          answer:"もらいました",
          wrongs:[
            {v:"くれました", why:"With くれる the giver is the subject and takes が: あおいさんが見てくれました. With あおいさんに, the receiver is the subject, so もらいました."},
            {v:"あげました", why:"あげる would mean Cheska did the favor for Aoi. Here Aoi did it for Cheska."}
          ],
          why:"～てもらう: the receiver (Cheska, left unsaid) is the subject, and the person who does the favor takes に: あおいさんに見てもらいました.",
          accept:["もらいました"],
          book:"Write the verb in hiragana, polite past: 「あおいさんに作文を見て___。」"
        },
        {
          id:"e3u6-l4-x6",
          after:4,
          type:"spot",
          q:"Rodrigo wrote about his birthday in his diary. Tap each verb that has the **wrong direction**.",
          ask:"has the wrong direction",
          parts:[
            "[昨日]{きのう}は[私]{わたし}の[誕生日]{たんじょうび}でした。かいとさんがケーキを",
            {t:"[作]{つく}ってくれました", flag:false, why:"No mistake: Kaito made it for Rodrigo, so ～てくれる."},
            "。チェスカさんは[私]{わたし}に[花]{はな}を",
            {t:"あげました", flag:true, why:"The flowers came to Rodrigo, so the verb is くれました."},
            "。メキシコの[妹]{いもうと}にはかわいいカードを",
            {t:"もらいました", flag:false, why:"No mistake: Rodrigo is the receiver, and the giver, his sister, is marked with に."},
            "。[夜]{よる}、[私]{わたし}はふみこさんにもケーキを[少]{すこ}し",
            {t:"くれました", flag:true, why:"Rodrigo gave some cake to Fumiko-san, so the verb is あげました."},
            "。母は[電話]{でんわ}で[歌]{うた}を",
            {t:"[歌]{うた}ってくれました", flag:false, why:"No mistake: his mother sang to him over the phone, a favor to him."},
            "。"
          ]
        },
        {
          id:"e3u6-l4-x7",
          after:6,
          type:"order",
          q:"Put the pieces in order to ask a stranger, very politely: “Could you take our photo?”",
          items:[
            {t:"[写真]{しゃしん}を", why:"The object comes first, before the verb."},
            {t:"とって", why:"The て-form of とる (take a photo) carries the action."},
            {t:"いただけ", why:"いただける, the potential of いただく, turns the favor into “could I receive it?”"},
            {t:"ませんか", why:"The negative question ending makes the request soft and polite."}
          ]
        },
        {
          id:"e3u6-l11-x1",
          after:6,
          type:"mcq",
          say:"写真をとってもらえませんか。",
          q:"Listen. What is the speaker doing?",
          options:[
            {
              t:"Asking someone to take a photo for her",
              ok:true,
              why:"You heard: [写真]{しゃしん}をとってもらえませんか。 ～てもらえませんか is a polite request: “Could you take a photo (for me)?”"
            },
            {t:"Offering to take someone’s photo", why:"An offer would be とりましょうか. ～てもらえませんか asks for a favor."},
            {t:"Saying she took a photo for someone", why:"That would be とってあげました. You heard a question: ～てもらえませんか."},
            {t:"Saying she can’t take photos", why:"That would be とれません. You heard ～てもらえませんか, a request."}
          ],
          book:"In the app you hear: 写真をとってもらえませんか。(しゃしんをとってもらえませんか。) What is the speaker doing?"
        },
        {
          id:"e3u6-l4-x8",
          after:7,
          type:"mcq",
          q:"Your teacher is carrying a heavy box down the hallway. How do you offer to help?",
          options:[
            {t:"[先生]{せんせい}、[持]{も}ちましょうか。", ok:true, why:"～ましょうか is the polite, natural way to offer help."},
            {t:"[先生]{せんせい}、[持]{も}ってあげましょうか。", why:"～てあげる stresses the favor you are doing, which can sound condescending to someone above you."},
            {t:"[先生]{せんせい}、[持]{も}ってくれませんか。", why:"This asks the teacher to carry something for you: the opposite of an offer."},
            {t:"[先生]{せんせい}、[持]{も}ってもらいましょうか。", why:"This means “Shall I have someone carry it?” It doesn’t offer your own help."}
          ]
        },
        {
          id:"e3u6-l4-x3",
          after:9,
          type:"match",
          q:"Match each plain form with its polite version.",
          pairs:[
            ["あげる", "さしあげる", "The humble version: you give to someone above you."],
            ["くれる", "くださる", "The respectful version: someone above you gives to you."],
            ["もらう", "いただく", "The humble version: you receive from someone above you."],
            ["～てくれませんか", "～てくださいませんか", "くださる’s ます-form is くださいます, so the request becomes ～てくださいませんか."],
            ["～てもらえませんか", "～ていただけませんか", "The potential of いただく is いただける: a very polite request."]
          ]
        },
        {
          id:"e3u6-l11-x2",
          after:9,
          type:"type",
          say:"先生が本をくださいました。",
          q:"Listen. Type the verb at the end of the sentence, in hiragana.",
          answer:"くださいました",
          wrongs:[
            {v:"くださりました", why:"くださる has an irregular ます-form: くださいます, くださいました."},
            {v:"くれました", why:"Same direction, but listen again: the speaker uses the respectful verb くださいました."},
            {v:"いただきました", why:"Listen again: the teacher is the subject (が), so the verb is くださいました."}
          ],
          why:"You heard: [先生]{せんせい}が[本]{ほん}をくださいました。 “The teacher gave me a book.” くださる is the respectful くれる.",
          book:"In the app you hear: 先生が本をくださいました。 Write the verb at the end in hiragana."
        }
      ],
      apply:{
        intro:"Favors happen every day. Keep these notes for yourself.",
        tasks:[
          {
            t:"A thank-you diary",
            how:[
              "Each evening for a week, write one sentence about something someone did for you, with ～てくれました.",
              "Add one sentence about something you did for someone, with ～てあげました (in your own diary, this is fine).",
              "Model: [今日]{きょう}、[同僚]{どうりょう}が[資料]{しりょう}をコピーしてくれました。[私]{わたし}は[弟]{おとうと}に[数学]{すうがく}を[教]{おし}えてあげました。",
              "Check yours. Use ～てくれました for favors to you, with the helper + が. Use ～てあげました only in your own diary, not to the person you helped. Check that each て-form is right ([作]{つく}って, [読]{よ}んで).",
              "At the end of the week, read them back. This is good practice, and a nice record too."
            ],
            write:"[今日]{きょう}、…が～てくれました。"
          },
          {
            t:"Practice asking for help",
            how:[
              "Write the same request four ways, from ～てくれない？ to ～ていただけませんか.",
              "Decide who you would say each one to: a sibling, a classmate, a colleague, a stranger, a teacher.",
              "Check yours. The negative questions (～ませんか) are softer. Use ～ていただけませんか for the teacher and the stranger, and ～てくれない？ only for the sibling or a close friend.",
              "Say the most polite one aloud until it feels smooth."
            ],
            write:"[手伝]{てつだ}ってくれない？ → … → [手伝]{てつだ}っていただけませんか。"
          }
        ],
        proof:"A week of thank-you sentences with ～てくれました, and one request in four levels of politeness."
      },
      read:[
        {
          book:"taekim",
          where:"Essential Grammar, “Giving and Receiving” (section “Asking favors with 「くれる」 or 「もらえる」”)",
          note:"The ～て versions of the three verbs, and requests with ～てくれる and ～てもらえる."
        }
      ]
    },
    {
      id:"e3u6-l5",
      title:"Must and don’t have to: ～なければならない and ～なくてもいい",
      minutes:60,
      hook:{
        q:"Your teacher says: 「[明日]{あした}は[学校]{がっこう}に[来]{こ}なくてもいいですよ。」 What does she mean?",
        options:[
          "You must come to school tomorrow.",
          "You must not come to school tomorrow.",
          "You don’t have to come to school tomorrow.",
          "You can’t come to school tomorrow."
        ],
        answer:2,
        reveal:"**You don’t have to come.** ～なくてもいい means “not doing is OK”. It isn’t a ban: you may still come if you want to. “Must”, “must not”, “don’t have to” and “may” are four separate patterns in Japanese, and they fit together neatly. This lesson builds “must” and “don’t have to”, and shows how all four fit together."
      },
      goals:[
        "Build ～なければなりません and ～なくてはいけません from the ない-form, and understand why they mean “must”",
        "Choose between formal, polite and casual ways to say “must”, including ～ないと and ～なきゃ",
        "Say “don’t have to” with ～なくてもいい, and tell it apart from “must not” (～てはいけない)"
      ],
      learn:[
        {
          h:"“Must” is a double negative",
          body:[
            {lead:"Japanese doesn’t have a single word for “must”. Instead it says “if you don’t do it, it won’t do”."},
            "Take [行]{い}かなければなりません (I must go). Break it into pieces:",
            {
              table:[
                ["Piece", "Meaning"],
                ["行かな(い)", "not go (the [[nai-form]])"],
                ["～ければ", "if (the ば-form from Lesson 5)"],
                ["なりません", "it won’t do, it’s not acceptable"]
              ]
            },
            "So 行かなければなりません is literally “if I don’t go, it won’t do”, which is to say “I must go”. Once you see this, the long form stops being frightening."
          ]
        },
        {
          h:"Building “must”",
          body:[
            "To build it, take the ない-form, drop the final い, and add ければ. Then add なりません or いけません.",
            {
              table:[
                ["Verb", "ない-form", "must"],
                ["行く", "行かない", "行かなければなりません"],
                ["[飲]{の}む", "[飲]{の}まない", "[飲]{の}まなければなりません"],
                ["[食]{た}べる", "食べない", "食べなければなりません"],
                ["する", "しない", "しなければなりません"],
                ["[来]{く}る", "[来]{こ}ない", "[来]{こ}なければなりません (こなければ)"]
              ]
            },
            {
              ex:"[毎日]{まいにち}、[薬]{くすり}を[飲]{の}まなければなりません。\nI have to take medicine every day.\n\n[明日]{あした}は[六時]{ろくじ}に[起]{お}きなければいけません。\nI have to get up at six tomorrow.\n\nこのレポートは[金曜日]{きんようび}までに[出]{だ}さなければなりません。\nThis report must be handed in by Friday.",
              label:"Saying “must”"
            }
          ]
        },
        {
          h:"A second shape: ～なくてはいけません",
          body:[
            "There is a second shape with the same meaning: the ない-form’s て-form, ～なくて, plus は and いけません: 行かなくてはいけません, literally “not going is not OK”.",
            {ex:"[宿題]{しゅくだい}をしなくてはいけません。\nI have to do my homework.\n\n[薬]{くすり}を[飲]{の}まなくてはいけません。\nI have to take my medicine.", label:"～なくてはいけません"}
          ]
        },
        {
          h:"Your turn 1",
          body:[
            "Write the polite “must” form of each verb with ～なければなりません.",
            {ol:["[書]{か}く (write)", "[待]{ま}つ (wait)", "[起]{お}きる (get up)", "[勉強]{べんきょう}する (study)", "[来]{く}る (come)"]},
            "The answers are at the start of the next part."
          ]
        },
        {
          h:"From formal to polite: four ways to say “must”",
          body:[
            "**Answers to Your turn 1.** 1 [書]{か}かなければなりません. 2 [待]{ま}たなければなりません. 3 [起]{お}きなければなりません. 4 [勉強]{べんきょう}しなければなりません. 5 [来]{こ}なければなりません (read こなければ). Each one starts from the ない-form: [書]{か}かない, [待]{ま}たない, [起]{お}きない, しない, [来]{こ}ない.",
            "Japanese speakers switch between several versions depending on the situation. You need to recognize all of them, and use two or three.",
            {
              table:[
                ["Form", "Style", "Example"],
                ["～なければなりません", "formal; rules, notices, writing", "[申込書]{もうしこみしょ}を出さなければなりません。\nYou must hand in the application form."],
                ["～なければいけません", "polite; very common in speech", "[今日]{きょう}は[早]{はや}く[帰]{かえ}らなければいけません。\nI have to go home early today."],
                ["～なくてはいけません\n～なくてはなりません", "polite; common", "[宿題]{しゅくだい}をしなくてはいけません。\nI have to do my homework."],
                ["～ないといけません", "polite; spoken", "もう行かないといけません。\nI have to go now."]
              ]
            }
          ]
        },
        {
          h:"Casual “must” with friends and family",
          body:[
            "With friends and family, people use shorter forms. Often the end (いけない) is dropped altogether.",
            {
              table:[
                ["Form", "Style", "Example"],
                ["～なきゃ(いけない)\n～なくちゃ(いけない)\n～ないと", "casual: friends and family", "もう[帰]{かえ}らなきゃ。 (I’ve got to go home now.)\n[宿題]{しゅくだい}、やらなくちゃ。 (I’ve got to do my homework.)\nそろそろ行かないと。 (I should get going soon: そろそろ means “soon, about time”.)"]
              ]
            }
          ]
        },
        {
          h:"ならない or いけない, and the casual forms",
          body:[
            "[[nakereba-naranai|～なければならない]] and ～なければいけない mean the same. Some textbooks say that ならない suits general rules and duties and いけない suits one person’s situation, but in everyday speech the difference is small. Use ～なければなりません in formal writing and either one in polite speech.",
            "The casual forms are contractions: ～なきゃ comes from ～なければ, and ～なくちゃ from ～なくては. In casual speech the end is often dropped altogether: もう[帰]{かえ}らなきゃ (I have to go home now), with いけない understood. These belong to [[casual-speech]]; Unit 5 explains contractions like these ([[contraction-casual]]).",
            {
              warn:"Don’t use ～なきゃ or ～なくちゃ in an email to a teacher, in a report or in a job interview. They are fine with friends, and in your own notes."
            }
          ]
        },
        {
          h:"Your turn 2",
          body:[
            "Say each sentence the way you would to a close friend, with ～なきゃ or ～なくちゃ.",
            {ol:["もう[帰]{かえ}らなければなりません。", "[宿題]{しゅくだい}をしなければいけません。", "[明日]{あした}は[早]{はや}く[起]{お}きなければなりません。"]},
            "The answers are at the start of the next part."
          ]
        },
        {
          h:"“Don’t have to”: ～なくてもいい",
          body:[
            "**Answers to Your turn 2.** 1 もう[帰]{かえ}らなきゃ。 2 [宿題]{しゅくだい}、しなくちゃ。 (or しなきゃ) 3 [明日]{あした}は[早]{はや}く[起]{お}きなきゃ。 Either ～なきゃ or ～なくちゃ is fine in each one.",
            "To say that something is **not necessary**, take the ない-form, change ない to なくて, and add もいいです: “even not doing it is fine”.",
            {
              ex:"[名前]{なまえ}は[書]{か}かなくてもいいです。\nYou don’t have to write your name.\n\n[明日]{あした}は[来]{こ}なくてもいいですよ。\nYou don’t need to come tomorrow.\n\n[急]{いそ}がなくても[大丈夫]{だいじょうぶ}です。\nThere’s no need to hurry.",
              label:"～なくてもいい"
            }
          ]
        },
        {
          h:"Answering “must I?”",
          body:[
            "[大丈夫]{だいじょうぶ}です (it’s all right) and かまいません (I don’t mind; a little more formal) can replace いいです. In casual speech, も is often dropped: [来]{こ}なくていいよ.",
            "～なくてもいいです is the usual “no” answer to a “must I?” question:",
            {
              ex:"A：[靴]{くつ}を[脱]{ぬ}がなければなりませんか。\nB：いいえ、[脱]{ぬ}がなくてもいいですよ。\nA: Do I have to take my shoes off?\nB: No, you don’t have to.",
              label:"Must I? No, you don’t have to"
            },
            "[[nakute-mo-ii|～なくてもいい]] is the negative partner of ～てもいい (may), which you learned in Unit 3 ({{requests-and-permission}})."
          ]
        },
        {
          h:"Four patterns in one picture",
          body:[
            "“May”, “must not”, “must” and “don’t have to” fit together in a neat square. One side asks whether you do the action or not. The other asks whether that is OK or not.",
            {
              fig:"<svg viewBox=\"0 0 340 290\"><text x=\"170\" y=\"20\" text-anchor=\"middle\">Doing or not doing: OK or not OK?</text><text class=\"s\" x=\"149\" y=\"48\" text-anchor=\"middle\">is OK (いい)</text><text class=\"s\" x=\"275\" y=\"48\" text-anchor=\"middle\">is not OK</text><text class=\"s\" x=\"44\" y=\"100\" text-anchor=\"middle\">doing</text><text class=\"s\" x=\"44\" y=\"116\" text-anchor=\"middle\">～て</text><text class=\"s\" x=\"44\" y=\"196\" text-anchor=\"middle\">not doing</text><text class=\"s\" x=\"44\" y=\"212\" text-anchor=\"middle\">～なくて</text><rect class=\"d-sage\" x=\"88\" y=\"60\" width=\"122\" height=\"90\" rx=\"8\" stroke-width=\"2\"/><text class=\"s\" x=\"149\" y=\"86\" text-anchor=\"middle\">～てもいい</text><text x=\"149\" y=\"108\" text-anchor=\"middle\">may</text><text class=\"s\" x=\"149\" y=\"132\" text-anchor=\"middle\">してもいい</text><rect class=\"d-rose\" x=\"214\" y=\"60\" width=\"122\" height=\"90\" rx=\"8\" stroke-width=\"2\"/><text class=\"s\" x=\"275\" y=\"86\" text-anchor=\"middle\">～てはいけない</text><text x=\"275\" y=\"108\" text-anchor=\"middle\">must not</text><text class=\"s\" x=\"275\" y=\"132\" text-anchor=\"middle\">してはいけない</text><rect class=\"d-sage\" x=\"88\" y=\"156\" width=\"122\" height=\"90\" rx=\"8\" stroke-width=\"2\"/><text class=\"s\" x=\"149\" y=\"182\" text-anchor=\"middle\">～なくてもいい</text><text x=\"149\" y=\"204\" text-anchor=\"middle\">don’t have to</text><text class=\"s\" x=\"149\" y=\"228\" text-anchor=\"middle\">しなくてもいい</text><rect class=\"d-rose\" x=\"214\" y=\"156\" width=\"122\" height=\"90\" rx=\"8\" stroke-width=\"2\"/><text class=\"s\" x=\"275\" y=\"182\" text-anchor=\"middle\">～なければならない</text><text x=\"275\" y=\"204\" text-anchor=\"middle\">must</text><text class=\"s\" x=\"275\" y=\"228\" text-anchor=\"middle\">しなければならない</text><text class=\"s\" x=\"170\" y=\"274\" text-anchor=\"middle\">いい = OK · いけない / ならない = not OK</text></svg>",
              alt:"A two-by-two square. Rows: doing (～て) and not doing (～なくて). Columns: is OK (いい) and is not OK. Doing is OK: ～てもいい, may, してもいい. Doing is not OK: ～てはいけない, must not, してはいけない. Not doing is OK: ～なくてもいい, don’t have to, しなくてもいい. Not doing is not OK: ～なければならない, must, しなければならない.",
              cap:"Each pattern combines “doing” or “not doing” with “OK” or “not OK”. Must is “not doing is not OK”."
            }
          ]
        },
        {
          h:"Must not, or don’t have to?",
          body:[
            "English speakers often mix up “must not” and “don’t have to”, because both contain a “not”. Japanese keeps them clearly apart:",
            {
              table:[
                ["Japanese", "English", "Meaning"],
                ["ここで[写真]{しゃしん}をとってはいけません。", "You must not take photos here.", "a ban: it is not allowed"],
                ["ここで[写真]{しゃしん}をとらなくてもいいです。", "You don’t have to take photos here.", "no need, but you may"]
              ]
            },
            {key:"～てはいけない: doing it is not OK (a ban). ～なくてもいい: not doing it is OK (no need). ～なければならない: not doing it is not OK (an obligation)."}
          ]
        },
        {
          h:"Your turn 3",
          body:[
            "Finish each sentence with ～てもいいです, ～てはいけません, ～なければなりません or ～なくてもいいです. The meaning is in parentheses.",
            {
              ol:[
                "[図書館]{としょかん}で[大]{おお}きい[声]{こえ}で[話]{はな}し___。 (must not)",
                "この[試験]{しけん}は[辞書]{じしょ}を[使]{つか}っ___。 (may)",
                "[明日]{あした}は[休]{やす}みだから、[会社]{かいしゃ}に[行]{い}か___。 (don’t have to)",
                "[飛行機]{ひこうき}に[乗]{の}る[前]{まえ}に、パスポートを[見]{み}せ___。 (must)"
              ]
            },
            "The answers are at the start of the next part."
          ]
        },
        {
          h:"Common mistakes",
          body:[
            "**Answers to Your turn 3.** 1 [話]{はな}してはいけません. 2 [使]{つか}ってもいいです. 3 [行]{い}かなくてもいいです. 4 [見]{み}せなければなりません. Notice that 1 and 3 both contain a “not” in English, but mean very different things.",
            {
              table:[
                ["✗ Mistake", "✓ Correct", "Why"],
                ["行かないければ", "行かなければ", "Drop い from ない, then add ければ."],
                ["きなければ (for “must come”)", "[来]{こ}なければ", "Like [来]{こ}ない, it uses こ, not き."],
                ["行かなくてはいいです", "行かなくてもいいです", "“Don’t have to” uses ても."],
                ["[写真]{しゃしん}をとらなくてもいいです (meaning “must not”)", "[写真]{しゃしん}をとってはいけません", "A ban is ～てはいけません."]
              ]
            },
            "If “must not” and “don’t have to” still blur together, look again at the square: one bans the action, the other only removes the need."
          ]
        },
        {h:"Key words", body:[{terms:["nakereba-naranai", "nakute-mo-ii"]}]}
      ],
      try:[
        {
          id:"e3u6-l5-x8",
          after:1,
          type:"order",
          q:"Put the steps for building “must come” from [来]{く}る in order.",
          items:[
            {t:"Make the ない-form: [来]{こ}ない (read こない).", why:"Start from the plain negative."},
            {t:"Drop the final い: [来]{こ}な.", why:"ない behaves like an い-adjective, so the い comes off before ければ."},
            {t:"Add ければ: [来]{こ}なければ.", why:"This is the ば-form of ない: “if (you) don’t come”."},
            {t:"Add なりません: [来]{こ}なければなりません.", why:"“If you don’t come, it won’t do”: you must come."}
          ]
        },
        {
          id:"e3u6-l5-x1",
          after:1,
          type:"mcq",
          q:"You have an early train tomorrow, so you have to get up at six. Which sentence says that?",
          options:[
            {t:"[明日]{あした}は六時に[起]{お}きなければなりません。", ok:true, why:"～なければなりません: “if I don’t get up, it won’t do”, which is to say, I must."},
            {t:"[明日]{あした}は六時に[起]{お}きなくてもいいです。", why:"～なくてもいい means “don’t have to”, the opposite of what you need."},
            {t:"[明日]{あした}は六時に[起]{お}きてはいけません。", why:"～てはいけません is a ban: “you must not get up at six”."},
            {t:"[明日]{あした}は六時に[起]{お}きないければなりません。", why:"The form is wrong: drop い from ない before adding ければ: [起]{お}きなければ."}
          ]
        },
        {
          id:"e3u6-l5-x9",
          after:4,
          type:"type",
          q:"Type the polite “must” form in hiragana, using ～なければ: “I have to write the report by Friday.” 「[金曜日]{きんようび}までにレポートを___。」 (書く, write)",
          answer:["かかなければなりません", "かかなければいけません"],
          wrongs:[
            {v:"かきなければなりません", why:"なければ attaches to the ない-form, not the ます stem: 書か(ない) → 書かなければ."},
            {v:"かかなくてもいいです", why:"That means “I don’t have to write it”, the opposite."},
            {v:"かかなければなりませんです", why:"ません is already polite, so です doesn’t follow it."}
          ],
          why:"Start from the ない-form 書かない, change ない to なければ, and add なりません (or いけません): 書かなければなりません, literally “if I don’t write it, it won’t do”.",
          accept:["書かなければなりません", "書かなければいけません"],
          hint2:"Start from the ない-form: 書かない.",
          book:"Write the polite “must” form of 書く in hiragana, with ～なければ: 「金曜日までにレポートを___。」"
        },
        {
          id:"e3u6-l5-x12",
          after:6,
          type:"mcq",
          say:"明日は六時に起きなきゃ。",
          q:"Listen. What does the speaker mean?",
          options:[
            {t:"I have to get up at six tomorrow.", ok:true, why:"You heard: [明日]{あした}は[六時]{ろくじ}に[起]{お}きなきゃ。 ～なきゃ is the casual “must”, from ～なければ."},
            {t:"I don’t have to get up at six tomorrow.", why:"That would be [起]{お}きなくてもいい. You heard [起]{お}きなきゃ, “must”."},
            {t:"I can’t get up at six tomorrow.", why:"That would be [起]{お}きられない. You heard [起]{お}きなきゃ."},
            {t:"I got up at six this morning.", why:"The speaker talks about [明日]{あした}, tomorrow, and says what she must do."}
          ],
          book:"In the app you hear: 明日は六時に起きなきゃ。(あしたはろくじにおきなきゃ。) What does the speaker mean?"
        },
        {
          id:"e3u6-l5-x13",
          after:6,
          type:"type",
          q:"You are chatting with a friend late at night. Type the casual “must” in hiragana: 「あ、もう___。」 (Oh, I have to go to bed now. [寝]{ね}る)",
          answer:["ねなきゃ", "ねなくちゃ", "ねないと"],
          accept:["寝なきゃ", "寝なくちゃ", "寝ないと"],
          hint2:"Start from the ない-form, [寝]{ね}ない.",
          wrongs:[
            {v:"ねらなきゃ", why:"[寝]{ね}る is ichidan: the ない-form is [寝]{ね}ない, so [寝]{ね}なきゃ."},
            {v:"ねなければなりません", why:"That is correct but formal. To a friend late at night, the casual [寝]{ね}なきゃ fits."},
            {v:"ねなくてもいい", why:"That means “I don’t have to go to bed”, the opposite."}
          ],
          why:"[寝]{ね}ない → [寝]{ね}なければ → casual [寝]{ね}なきゃ (or [寝]{ね}なくちゃ, [寝]{ね}ないと).",
          book:"Write the casual “must” of 寝る (ねる, go to bed) in hiragana: 「あ、もう___。」"
        },
        {
          id:"e3u6-l5-x10",
          after:8,
          type:"type",
          q:"Tomorrow is a day off. Mariya tells Toby: “You don’t have to get up early.” Type the missing part in hiragana: 「[明日]{あした}は[休]{やす}みだから、[早]{はや}く___いいよ。」 ([起]{お}きる, get up)",
          answer:["おきなくても", "おきなくて"],
          wrongs:[
            {v:"おきても", why:"[起]{お}きてもいい means “you may get up”: permission. “Don’t have to” starts from the ない-form: [起]{お}きなくてもいい."},
            {v:"おきらなくても", why:"[起]{お}きる is ichidan: drop る and add ない: [起]{お}きない → [起]{お}きなくても."},
            {v:"おきなければ", why:"なければ starts “must”. “Don’t have to” is ない → なくて + もいい."}
          ],
          why:"ない-form [起]{お}きない → なくて + もいい: [起]{お}きなくてもいいよ. In casual speech も is often dropped: [起]{お}きなくていいよ.",
          accept:["起きなくても", "起きなくて"],
          book:"Write the missing part in hiragana: 「明日は休みだから、早く___いいよ。」 (You don’t have to get up early.)"
        },
        {
          id:"e3u6-l5-x4",
          after:9,
          type:"mcq",
          q:"A: 「この[書類]{しょるい}にはんこを[押]{お}さなければなりませんか。」 (Do I have to stamp this form?) The answer is no, it isn’t necessary. B: 「いいえ、___。」",
          options:[
            {t:"[押]{お}さなくてもいいです", ok:true, why:"The answer to “must I?” is “you don’t have to”: ～なくてもいいです."},
            {t:"[押]{お}してはいけません", why:"This bans stamping (“you must not”). The question was only whether it is necessary."},
            {t:"[押]{お}さなければいけません", why:"This means “yes, you must”, which contradicts いいえ."},
            {t:"[押]{お}さないでください", why:"This is a request not to stamp it. It doesn’t answer whether stamping is necessary."}
          ]
        },
        {
          id:"e3u6-l5-x14",
          after:9,
          type:"type",
          say:"名前は書かなくてもいいです。",
          q:"Listen. Type the verb form just before もいいです, in hiragana.",
          answer:"かかなくて",
          accept:["書かなくて"],
          wrongs:[
            {v:"かいて", why:"Listen again: the speaker says かかなくて. [書]{か}いてもいい would be permission: “you may write”."},
            {v:"かかなければ", why:"That would start “must”. You heard かかなくて + もいいです: “don’t have to”."}
          ],
          why:"You heard: [名前]{なまえ}は[書]{か}かなくてもいいです。 “You don’t have to write your name.”",
          book:"In the app you hear: 名前は書かなくてもいいです。 Write the verb form before もいいです in hiragana."
        },
        {
          id:"e3u6-l5-x3",
          after:11,
          type:"sort",
          q:"Sort these sentences about a library by meaning.",
          buckets:["may", "must not", "must", "don’t have to"],
          items:[
            {t:"ここで[勉強]{べんきょう}してもいいです。", b:0, why:"～てもいい: doing it is OK."},
            {t:"[本]{ほん}を[三冊]{さんさつ}まで[借]{か}りてもいいです。", b:0, why:"～てもいい: you may borrow up to three books."},
            {t:"[中]{なか}で食べてはいけません。", b:1, why:"～てはいけません: a ban."},
            {t:"[大]{おお}きい[声]{こえ}で[話]{はな}してはいけません。", b:1, why:"～てはいけません: talking loudly is not allowed."},
            {t:"[本]{ほん}は[二週間]{にしゅうかん}で[返]{かえ}さなければなりません。", b:2, why:"～なければなりません: an obligation."},
            {t:"カードを[見]{み}せなくてはいけません。", b:2, why:"～なくてはいけません: “not showing it is not OK”, so you must."},
            {t:"[予約]{よやく}しなくてもいいです。", b:3, why:"～なくてもいい: no booking needed."},
            {t:"名前を[書]{か}かなくてもいいです。", b:3, why:"～なくてもいい: writing your name isn’t necessary."}
          ]
        }
      ],
      apply:{
        intro:"Rules and chores give you daily material for these patterns. Keep these notes for yourself.",
        tasks:[
          {
            t:"Write the rules of a place you know",
            how:[
              "Choose a place: your home, a gym, a library, a workplace or a club.",
              "Write two rules for each corner of the square: ～てもいいです, ～てはいけません, ～なければなりません and ～なくてもいいです.",
              "Model (a library): [飲]{の}み[物]{もの}を[飲]{の}んでもいいです。[電話]{でんわ}で[話]{はな}してはいけません。[本]{ほん}は[二週間]{にしゅうかん}で[返]{かえ}さなければなりません。[予約]{よやく}しなくてもいいです。",
              "Check yours. ～てもいい and ～てはいけない start from the て-form, while ～なければ and ～なくても start from the ない-form.",
              "Read them aloud. Check that the “must not” and “don’t have to” sentences really say different things."
            ],
            write:"…てもいいです。…てはいけません。…なければなりません。…なくてもいいです。"
          },
          {
            t:"Tomorrow’s to-do list",
            how:[
              "Write tomorrow’s tasks with ～なければなりません, and one or two with casual ～なきゃ, as you might say them to yourself.",
              "Model: [明日]{あした}は[九時]{くじ}までに[会社]{かいしゃ}に[行]{い}かなければなりません。[銀行]{ぎんこう}に[行]{い}かなきゃ。",
              "Check yours. Use ～なきゃ only in notes to yourself or to friends. [来]{く}る becomes [来]{こ}なければ."
            ],
            write:"[明日]{あした}は…なければなりません。…なきゃ。"
          }
        ],
        proof:"Eight rules sorted into may, must not, must and don’t have to, and a to-do list for tomorrow."
      },
      read:[
        {
          book:"taekim",
          where:"Essential Grammar, “Expressing ‘must’ or ‘have to’”",
          note:"The forms of “must” from ～なければならない to casual ～なきゃ, and “don’t have to”."
        }
      ]
    },
    {
      id:"e3u6-l12",
      title:"Finished, oops, and ready: ～てしまう and ～ておく",
      minutes:55,
      hook:{
        q:"A friend messages you: 「ケーキ、[全部]{ぜんぶ}[食]{た}べちゃった……。」 How does she feel?",
        options:[
          "She ate the whole cake, and she feels a bit guilty.",
          "She wants to eat the cake.",
          "She is planning to eat the cake later.",
          "She couldn’t eat any cake."
        ],
        answer:0,
        reveal:"**She ate it all, and she feels a bit guilty.** [食]{た}べちゃった is the casual form of [食]{た}べてしまった. ～てしまう says that an action is completely finished, and often that you regret it. This lesson teaches ～てしまう and its partner ～ておく, doing something in advance."
      },
      goals:[
        "Use ～てしまう for finishing completely and for regret, and recognize casual ～ちゃう",
        "Use ～ておく for doing something in advance or leaving something as it is, and recognize casual ～とく"
      ],
      learn:[
        {
          h:"～てしまう: completely finished",
          body:[
            "[[te-shimau|～てしまう]] is the て-form plus しまう, a godan verb that also means “put away”. It has two meanings, and very often both are present at once.",
            "**1. Completely finished.** The action is done, all of it.",
            {
              ex:"[宿題]{しゅくだい}はもうやってしまいました。\nI’ve already finished my homework.\n\nこの[本]{ほん}、[一日]{いちにち}で[読]{よ}んでしまいました。\nI read this whole book in a day.\n\n[今日]{きょう}、[全部]{ぜんぶ}やってしまおう。\nLet’s get it all done today.",
              label:"Finished"
            }
          ]
        },
        {
          h:"～てしまう: oops, and regret",
          body:[
            "**2. Regret, or something that happened without meaning to.** The speaker feels it was unfortunate.",
            {
              ex:"[電車]{でんしゃ}に[傘]{かさ}を[忘]{わす}れてしまいました。\nI left my umbrella on the train. (oops)\n\n[寝坊]{ねぼう}してしまいました。すみません。\nI overslept. I’m sorry.\n\nケーキを[全部]{ぜんぶ}食べてしまった……。\nI ate the whole cake… (and I wish I hadn’t)",
              label:"Regret"
            },
            "The last example shows both meanings together: the cake is completely gone, and the speaker regrets it. Context and tone tell you which feeling is stronger."
          ]
        },
        {
          h:"Your turn 1",
          body:[
            "Rewrite each sentence with ～てしまいました. Then say whether it means “finished”, “oops” or both.",
            {
              ol:[
                "[電車]{でんしゃ}で[寝]{ね}ました。 (fell asleep on the train)",
                "レポートを[全部]{ぜんぶ}[書]{か}きました。",
                "[友達]{ともだち}のカップを[割]{わ}りました。 ([割]{わ}る: break)",
                "[約束]{やくそく}を[忘]{わす}れました。 ([約束]{やくそく}: an appointment, a promise)"
              ]
            },
            "The answers are at the start of the next part."
          ]
        },
        {
          h:"Forms of しまう, and casual ちゃう",
          body:[
            "**Answers to Your turn 1.** 1 [寝]{ね}てしまいました: oops. 2 [書]{か}いてしまいました: finished, all of it. 3 [割]{わ}ってしまいました: oops. 4 [忘]{わす}れてしまいました: oops. If you said “both” for 2 (finished, and you are tired of it), that works too: context decides.",
            "しまう conjugates like any godan verb ending in う: しまいます, しまいました, しまった, しまおう. Only しまう changes; the て-form stays the same.",
            "In casual speech, ～てしまう shrinks to ～ちゃう, and ～でしまう (after verbs whose て-form ends in で) to ～じゃう. They conjugate as godan verbs too.",
            {
              table:[
                ["Full form", "Casual form"],
                ["食べてしまった", "食べちゃった"],
                ["[忘]{わす}れてしまった", "[忘]{わす}れちゃった"],
                ["[飲]{の}んでしまった", "[飲]{の}んじゃった"],
                ["[行]{い}ってしまう", "行っちゃう"]
              ]
            }
          ]
        },
        {
          h:"Your turn 2",
          body:[
            "Write the casual form with ～ちゃった or ～じゃった.",
            {ol:["[寝]{ね}てしまった", "[飲]{の}んでしまった", "[行]{い}ってしまった", "[買]{か}ってしまった"]},
            "The answers are at the start of the next part."
          ]
        },
        {
          h:"～ておく: doing it ahead",
          body:[
            "**Answers to Your turn 2.** 1 [寝]{ね}ちゃった. 2 [飲]{の}んじゃった (で → じゃう). 3 [行]{い}っちゃった. 4 [買]{か}っちゃった.",
            "[[te-oku|～ておく]] is the て-form plus おく (put, place), written in hiragana in this pattern. It means doing something now so that it is ready for later.",
            {
              ex:"[旅行]{りょこう}の[前]{まえ}に、ホテルを[予約]{よやく}しておきます。\nI’ll book the hotel before the trip.\n\n[会議]{かいぎ}の前に、[資料]{しりょう}を読んでおいてください。\nPlease read the materials before the meeting.\n\nお[客]{きゃく}さんが[来]{く}るから、[飲]{の}み[物]{もの}を[冷]{ひ}やしておこう。\nGuests are coming, so let’s chill some drinks.",
              label:"Doing it in advance"
            }
          ]
        },
        {
          h:"Leaving it as it is, and casual とく",
          body:[
            "It can also mean leaving something in a state on purpose: [窓]{まど}は[開]{あ}けておいてください (Please leave the window open). そのままにしておいてください (Please leave it as it is).",
            "おく is a godan verb ending in く, so its forms are おきます, おいて, おいた. In casual speech, ～ておく becomes ～とく and ～でおく becomes ～どく: [買]{か}っとく (I’ll buy it in advance), 読んどく (I’ll read it beforehand), やっとくね (I’ll get it done).",
            "Unit 7 teaches ～てある, which describes the state that results: [窓]{まど}が[開]{あ}けてある (the window has been opened and is open). ～ておく is the action done with a purpose. ～てある is the result you can see ([[te-aru]])."
          ]
        },
        {
          h:"Worked example: getting ready for a party",
          body:[
            {
              ex:"まりや：[明日]{あした}のパーティー、[飲]{の}み[物]{もの}は[買]{か}っておいた？\nトビー：うん、[買]{か}っといたよ。でも、ケーキを[頼]{たの}むのを[忘]{わす}れちゃった……。\nまりや：じゃあ、[今日]{きょう}[私]{わたし}が[頼]{たの}んでおくね。\nトビー：ありがとう！[助]{たす}かる。\n\nMariya: Did you buy the drinks for tomorrow’s party?\nToby: Yes, I got them. But I forgot to order the cake…\nMariya: Then I’ll order it today.\nToby: Thanks! That’s a big help.",
              label:"Worked example: getting ready for a party"
            },
            "The two friends mix full forms (Mariya’s [買]{か}っておいた and [頼]{たの}んでおく) and casual forms (Toby’s [買]{か}っといた and [忘]{わす}れちゃった), which is exactly how friends talk. In a message to a teacher, you would use the full forms throughout."
          ]
        },
        {
          h:"～ておく or ～てしまう?",
          body:[
            {
              tip:"～ておく and ～てしまう both often translate as English perfect tenses (“I’ve booked it”, “I’ve finished it”). Ask what the speaker cares about: being ready for later (～ておく) or the action being over, perhaps with regret (～てしまう)."
            }
          ]
        },
        {
          h:"Your turn 3",
          body:[
            "Write tonight’s to-do list: three things you will do in advance for tomorrow, with ～ておきます. Add one small thing that went wrong today, with ～てしまいました.",
            "A model answer is at the start of the next part."
          ]
        },
        {
          h:"Common mistakes",
          body:[
            "**Model answer to Your turn 3.** [明日]{あした}の[服]{ふく}を[出]{だ}しておきます。[弁当]{べんとう}を[作]{つく}っておきます。[電車]{でんしゃ}の[時間]{じかん}を[調]{しら}べておきます。[今日]{きょう}は[傘]{かさ}を[電車]{でんしゃ}に[忘]{わす}れてしまいました。 **Check yours.** Each て-form is right ([作]{つく}って, [調]{しら}べて), and おく and しまう are in hiragana. ～ておきます is for getting ready, and ～てしまいました for something that is over or went wrong.",
            {
              table:[
                ["✗ Mistake", "✓ Correct", "Why"],
                ["食べてしまうました", "食べてしまいました", "しまう conjugates: しまいます, しまいました."],
                ["読んどいてください (in a work email)", "読んでおいてください", "～とく is casual; write the full form."],
                ["[買]{か}ってしまいます (meaning “I’ll buy it in advance”)", "[買]{か}っておきます", "Getting ready for later is ～ておく."],
                ["[飲]{の}んちゃった", "[飲]{の}んじゃった", "After a て-form in で, the casual form is ～じゃう."]
              ]
            }
          ]
        },
        {h:"Key words", body:[{terms:["te-shimau", "te-oku"]}]}
      ],
      try:[
        {
          id:"e3u6-l5-x5",
          after:1,
          type:"mcq",
          q:"A friend messages you: 「[財布]{さいふ}を[落]{お}としてしまった……。」 What is she telling you?",
          options:[
            {t:"She dropped her wallet by accident, and she is upset about it.", ok:true, why:"～てしまう here shows regret about something unintended."},
            {t:"She dropped her wallet on purpose.", why:"～てしまう suggests the opposite: it happened without her meaning it to, and she regrets it."},
            {t:"She is going to drop her wallet.", why:"しまった is past: it has already happened."},
            {t:"She has to drop off her wallet somewhere.", why:"That would need ～なければならない. ～てしまう is about something finished or regretted."}
          ]
        },
        {
          id:"e3u6-l12-x1",
          after:1,
          type:"mcq",
          say:"傘を忘れちゃった。",
          q:"Listen. What happened?",
          options:[
            {
              t:"The speaker forgot her umbrella, and she is sorry about it.",
              ok:true,
              why:"You heard: [傘]{かさ}を[忘]{わす}れちゃった。 ～ちゃった is the casual ～てしまった: something went wrong."
            },
            {t:"The speaker got her umbrella ready in advance.", why:"That would be ～ておいた. You heard [忘]{わす}れちゃった, “forgot, oops”."},
            {t:"The speaker has to bring an umbrella.", why:"That would be [持]{も}っていかなきゃ. You heard [忘]{わす}れちゃった."},
            {t:"The speaker doesn’t need an umbrella.", why:"Nothing in the sentence says that. [忘]{わす}れちゃった means she forgot it."}
          ],
          book:"In the app you hear: 傘を忘れちゃった。(かさをわすれちゃった。) What happened?"
        },
        {
          id:"e3u6-l5-x11",
          after:3,
          type:"type",
          q:"Cheska writes to her teacher: “I’m sorry, I’ve lost last week’s handout.” Type the verb in hiragana, polite past, with ～てしまう: 「すみません、[先週]{せんしゅう}のプリントを___。」 (なくす, lose)",
          answer:"なくしてしまいました",
          wrongs:[
            {v:"なくしちゃいました", why:"ちゃう is the casual contraction. In an email to a teacher, write the full form: なくしてしまいました."},
            {v:"なくしてしまいます", why:"The non-past would mean “I’ll end up losing it”. It has already happened, so the past: しまいました."},
            {v:"なくしてしまった", why:"That is the plain past. To a teacher, end with ます: なくしてしまいました."}
          ],
          why:"て-form + しまいました: it has happened, and Cheska is sorry about it. なくす → なくして → なくしてしまいました.",
          accept:["無くしてしまいました"],
          book:"Write the verb in hiragana, polite past, with ～てしまう: 「すみません、先週のプリントを___。」 (なくす, lose)"
        },
        {
          id:"e3u6-l5-x6",
          after:5,
          type:"mcq",
          q:"Guests are coming tonight. This afternoon you will buy drinks so that everything is ready. Which sentence says that?",
          options:[
            {t:"[午後]{ごご}、[飲]{の}み[物]{もの}を[買]{か}っておきます。", ok:true, why:"～ておく is doing something in advance, so it is ready for later."},
            {t:"[午後]{ごご}、[飲]{の}み[物]{もの}を[買]{か}ってしまいます。", why:"～てしまう stresses getting it over with, or regret. It doesn’t say “so that it’s ready”."},
            {t:"[午後]{ごご}、[飲]{の}み[物]{もの}を[買]{か}わなくてもいいです。", why:"This says you don’t have to buy drinks, the opposite of the plan."},
            {t:"[午後]{ごご}、[飲]{の}み[物]{もの}を[買]{か}ってくれます。", why:"～てくれる means someone else does it for you, not that you will buy them."}
          ]
        },
        {
          id:"e3u6-l12-x2",
          after:5,
          type:"type",
          q:"Type the missing helper verb in hiragana, polite form: 「[友達]{ともだち}が[来]{く}るから、[部屋]{へや}を[掃除]{そうじ}して___。」 (A friend is coming, so I’ll clean my room in advance.)",
          answer:"おきます",
          hint2:"Doing something now so that it is ready for later.",
          wrongs:[
            {v:"しまいます", why:"～てしまう stresses finishing or regret. To get ready for later, use ～ておく: [掃除]{そうじ}しておきます."},
            {v:"あります", why:"～てある describes a result you can see (Unit 7). For an action you do to get ready, use ～ておきます."},
            {v:"います", why:"～ています is an action in progress. To get ready for later, use ～ておきます."}
          ],
          why:"～ておく: doing something now so that it is ready later. [掃除]{そうじ}して + おきます.",
          book:"Write the helper verb in hiragana: 「友達が来るから、部屋を掃除して___。」"
        },
        {
          id:"e3u6-l5-x2",
          after:6,
          type:"match",
          q:"Match each full form with its casual contraction.",
          pairs:[
            ["～なければ", "～なきゃ", "[行]{い}かなければ → 行かなきゃ."],
            ["～なくては", "～なくちゃ", "やらなくては → やらなくちゃ."],
            ["～てしまう", "～ちゃう", "食べてしまう → 食べちゃう."],
            ["～でしまう", "～じゃう", "[飲]{の}んでしまう → [飲]{の}んじゃう."],
            ["～ておく", "～とく", "[買]{か}っておく → [買]{か}っとく."]
          ]
        },
        {
          id:"e3u6-l12-x3",
          after:6,
          type:"type",
          say:"ホテルを予約しておきます。",
          q:"Listen. Type everything after ホテルを, in hiragana.",
          answer:"よやくしておきます",
          accept:["予約しておきます"],
          wrongs:[
            {v:"よやくしてしまいます", why:"Listen again: the speaker says しておきます, “book it in advance”."},
            {v:"よやくしときます", why:"That is the casual version. The speaker uses the full form: しておきます."},
            {v:"よやくします", why:"Listen again: there is a helper verb after して: おきます."}
          ],
          why:"You heard: ホテルを[予約]{よやく}しておきます。 “I’ll book the hotel in advance.”",
          book:"In the app you hear: ホテルを予約しておきます。 Write everything after ホテルを in hiragana."
        },
        {
          id:"e3u6-l5-x7",
          after:7,
          type:"spot",
          q:"Cheska is writing a polite email to her seminar group. Tap each casual short form that should be written out in full.",
          ask:"should be written in full",
          parts:[
            "ゼミのみなさん\n[明日]{あした}のゼミの[資料]{しりょう}は、もう",
            {t:"[作]{つく}っておきました", flag:false, why:"No mistake: the full form of ～ておく, polite past."},
            "。ゼミの前に",
            {t:"読んどいて", flag:true, why:"Casual ～どく. In a polite email write 読んでおいてください."},
            "ください。[私]{わたし}は午後、[病院]{びょういん}に",
            {t:"行かなければなりません", flag:false, why:"No mistake: the full, formal “must”."},
            "ので、[少]{すこ}し[遅]{おく}れます。[遅]{おく}れることは、[大西]{おおにし}[先生]{せんせい}にもう",
            {
              t:"[話]{はな}しちゃいました",
              flag:true,
              why:"Casual ～ちゃう. In a polite email use the full form; here simply 話しました is best, since there is nothing to regret."
            },
            "。ゼミは[私]{わたし}を[待]{ま}たなくても",
            {t:"いいです", flag:false, why:"No mistake: ～なくてもいいです, “you don’t have to wait for me”."},
            "。"
          ]
        }
      ],
      apply:{
        intro:"Keep these notes for yourself.",
        tasks:[
          {
            t:"Tell an “oops” story",
            how:[
              "Remember a small mishap: missing a bus, breaking a cup, forgetting a password.",
              "Tell it in three or four sentences with ～てしまいました, then retell it casually with ～ちゃった or ～じゃった.",
              "Finish with what you will do in advance next time, with ～ておきます.",
              "Model: [昨日]{きのう}、バスに[乗]{の}り[遅]{おく}れてしまいました。それで、[会議]{かいぎ}にも[遅]{おく}れてしまいました。 Casual: バス、[乗]{の}り[遅]{おく}れちゃった。 [次]{つぎ}は[時間]{じかん}を[調]{しら}べておきます。",
              "Check yours. Write しまいました, not しまうました. Use ～ちゃった after て and ～じゃった after で. The last sentence is about getting ready, so it uses ～ておきます."
            ],
            write:"…てしまいました。…ちゃった。[次]{つぎ}は…ておきます。"
          }
        ],
        proof:"A short mishap story told in polite and casual Japanese, ending with what you will do in advance next time."
      },
      read:[
        {
          book:"taekim",
          where:"Special Expressions, “Unintended Actions” (sections “Using 「しまう」 with other verbs”, “Using the casual version of 「～てしまう」” and “Another meaning of 「しまう」”)",
          note:"～てしまう for unintended actions, the casual ～ちゃう and ～じゃう, and しまう meaning “finish completely”."
        },
        {
          book:"taekim",
          where:"Essential Grammar, “Other uses of the te-form”, section “Using the 「～ておく」 form as preparation for the future”",
          note:"～ておく and casual ～とく; the same page also covers ～てある."
        }
      ]
    },
    {
      id:"e3u6-l6",
      title:"Maybe and probably: ～かもしれない and ～でしょう",
      minutes:50,
      hook:{
        q:"A weather forecast says: 「[明日]{あした}は[雨]{あめ}でしょう。」 What does it mean?",
        options:[
          "It will probably rain tomorrow.",
          "Let’s go out in the rain tomorrow.",
          "It rained yesterday.",
          "It may just possibly rain tomorrow, but it’s unlikely."
        ],
        answer:0,
        reveal:"**It will probably rain tomorrow.** でしょう marks a fairly confident guess, which is why forecasts use it. This lesson teaches two ways to guess: ～かもしれない (maybe) and ～でしょう (probably), and how to show how sure you are."
      },
      goals:[
        "Say “maybe” with ～かもしれない (casual かも) after any plain form",
        "Say “probably” with ～でしょう and ～だろう, and use でしょう？ to check and でしょうか to ask politely",
        "Place a guess on a scale of certainty, from きっと～でしょう to もしかしたら～かもしれない"
      ],
      learn:[
        {
          h:"Maybe: ～かもしれない",
          body:[
            {lead:"When something is possible but you are not sure, put ～かもしれない after it: “it may be…, maybe…”."},
            "[[kamoshirenai|～かもしれない]] follows the plain form of verbs and い-adjectives. Nouns and な-adjectives take it directly, with no だ. It ends in ない, and its polite form is ～かもしれません. In casual speech it is often cut short to かも.",
            {
              table:[
                ["Word type", "Plain form", "With かもしれません"],
                ["verb", "[降]{ふ}る / [降]{ふ}った / [降]{ふ}らない", "[降]{ふ}るかもしれません\n[降]{ふ}ったかもしれません\n[降]{ふ}らないかもしれません"],
                ["い-adjective", "[高]{たか}い", "高いかもしれません"],
                ["な-adjective", "[暇]{ひま}だ", "[暇]{ひま}かもしれません"],
                ["noun", "[雨]{あめ}だ", "雨かもしれません"]
              ]
            }
          ]
        },
        {
          h:"～かもしれない in sentences",
          body:[
            {
              ex:"[明日]{あした}は雨が[降]{ふ}るかもしれません。\nIt may rain tomorrow.\n\nイエンさんは、もう[帰]{かえ}ったかもしれません。\nYến may have gone home already.\n\nこの[問題]{もんだい}は、[少]{すこ}し[難]{むずか}しいかもしれません。\nThis question may be a little difficult.\n\nロドリゴは[今日]{きょう}、[来]{こ}ないかも。\nRodrigo might not come today.",
              label:"～かもしれない"
            },
            "The third example shows a second use. かもしれません softens a statement that might otherwise sound too strong. A teacher who says この[問題]{もんだい}は[少]{すこ}し[難]{むずか}しいかもしれません is being gentle, not unsure.",
            "You will often hear もしかしたら or もしかすると (“possibly, by any chance”) at the start of such a sentence: もしかしたら、[遅]{おく}れるかもしれません (I might possibly be late)."
          ]
        },
        {
          h:"Your turn 1",
          body:[
            "Write each sentence in Japanese with ～かもしれません.",
            {
              ol:[
                "It may snow tonight. ([今夜]{こんや}; [雪]{ゆき}が[降]{ふ}る)",
                "That may be Ken’s bag. (あれ; かばん)",
                "The test may be difficult. ([試験]{しけん}; [難]{むずか}しい)",
                "The store may be closed today. ([店]{みせ}; [休]{やす}み)"
              ]
            },
            "The answers are at the start of the next part."
          ]
        },
        {
          h:"Probably: ～でしょう and ～だろう",
          body:[
            "**Answers to Your turn 1.** 1 [今夜]{こんや}は[雪]{ゆき}が[降]{ふ}るかもしれません。 2 あれはケンさんのかばんかもしれません。 3 [試験]{しけん}は[難]{むずか}しいかもしれません。 4 [今日]{きょう}は[店]{みせ}が[休]{やす}みかもしれません。 In 2 and 4 the noun takes かもしれません directly, with no だ.",
            {lead:"～でしょう says that you think something is probably true. It is more confident than かもしれない."},
            "Build it like かもしれない: a plain form + でしょう, with nouns and な-adjectives joining directly (雨でしょう, ✗ 雨だでしょう). [[deshou-darou|～だろう]] is the plain version.",
            {
              table:[
                ["Word", "～でしょう (polite)", "～だろう (plain)"],
                ["[降]{ふ}る", "[降]{ふ}るでしょう", "[降]{ふ}るだろう"],
                ["[降]{ふ}らない", "[降]{ふ}らないでしょう", "[降]{ふ}らないだろう"],
                ["[寒]{さむ}い", "[寒]{さむ}いでしょう", "[寒]{さむ}いだろう"],
                ["[静]{しず}か / 雨", "[静]{しず}かでしょう / 雨でしょう", "[静]{しず}かだろう / 雨だろう"]
              ]
            }
          ]
        },
        {
          h:"～でしょう in sentences",
          body:[
            {
              ex:"[明日]{あした}は[晴]{は}れるでしょう。\nIt will probably be sunny tomorrow. (a weather forecast)\n\nダニエルさんは[日本]{にほん}に[長]{なが}く[住]{す}んでいるので、[漢字]{かんじ}もたくさん[読]{よ}めるでしょう。\nDaniel has lived in Japan a long time, so he can probably read lots of kanji too.\n\nたぶん、[試験]{しけん}はそんなに[難]{むずか}しくないだろうと[思]{おも}います。\nI think the exam probably won’t be that difficult.",
              label:"～でしょう and ～だろう"
            }
          ]
        },
        {
          h:"Four uses to know",
          body:[
            {
              list:[
                "**でしょう** is common in weather forecasts, the news and careful explanations. For their own guesses in everyday conversation, people often prefer ～と[思]{おも}います: [晴]{は}れると[思]{おも}います.",
                "**だろう** is neutral in writing such as essays and articles. In speech, a bare だろう said to someone sounds rather blunt, and men use it more often. ～だろうと[思]{おも}う is neutral for everyone. So is だろう when you wonder aloud: どうしたんだろう (I wonder what happened).",
                "**でしょう？** with a rising voice checks something you expect the listener to agree with, like “…, right?”: これ、おいしいでしょう？ In casual speech it shortens to でしょ？ This is not a guess. It is a check, and you will hear it all the time.",
                "**でしょうか** is a softer, more polite ですか: すみません、[駅]{えき}はどこでしょうか (Excuse me, could you tell me where the station is?). It is common with strangers and in stores."
              ]
            },
            {
              warn:"でしょう is not the polite partner of ましょう. ～ましょう means “let’s”; ～でしょう is a guess. [行]{い}きましょう (Let’s go) and 行くでしょう (He’ll probably go) mean very different things."
            }
          ]
        },
        {
          h:"Your turn 2",
          body:[
            "Fill each gap with でしょう, でしょう？ or でしょうか.",
            {
              ol:[
                "(a weather forecast) [明日]{あした}は[晴]{は}れる___。",
                "(to a stranger, politely) すみません、[郵便局]{ゆうびんきょく}はどこ___。",
                "(to a friend, expecting her to agree) このケーキ、おいしい___"
              ]
            },
            "The answers are at the start of the next part."
          ]
        },
        {
          h:"How sure are you?",
          body:[
            "**Answers to Your turn 2.** 1 でしょう: a guess, as in a forecast. 2 でしょうか: a softer, more polite ですか. 3 でしょう？ with a rising voice (casually, でしょ？): you expect her to agree.",
            "Japanese has a whole scale between “yes” and “no”. Words at the start of the sentence often go with each ending: きっと (surely) with でしょう, たぶん (probably) with でしょう or と[思]{おも}う, and もしかしたら (possibly) with かもしれない.",
            {
              fig:"<svg viewBox=\"0 0 340 270\"><text x=\"170\" y=\"20\" text-anchor=\"middle\">How sure is the speaker?</text><text x=\"16\" y=\"48\">ふります。</text><text class=\"s\" x=\"324\" y=\"48\" text-anchor=\"end\">certain</text><rect class=\"d-sage\" x=\"16\" y=\"56\" width=\"308\" height=\"12\" rx=\"4\" stroke-width=\"1.5\"/><text x=\"16\" y=\"92\">きっと ふるでしょう。</text><text class=\"s\" x=\"324\" y=\"92\" text-anchor=\"end\">very sure</text><rect class=\"d-sage\" x=\"16\" y=\"100\" width=\"260\" height=\"12\" rx=\"4\" stroke-width=\"1.5\"/><text x=\"16\" y=\"136\">たぶん ふるでしょう。</text><text class=\"s\" x=\"324\" y=\"136\" text-anchor=\"end\">fairly sure</text><rect class=\"d-sage\" x=\"16\" y=\"144\" width=\"200\" height=\"12\" rx=\"4\" stroke-width=\"1.5\"/><text x=\"16\" y=\"180\">ふるかもしれません。</text><text class=\"s\" x=\"324\" y=\"180\" text-anchor=\"end\">not sure</text><rect class=\"d-gold\" x=\"16\" y=\"188\" width=\"130\" height=\"12\" rx=\"4\" stroke-width=\"1.5\"/><text x=\"16\" y=\"224\">たぶん ふらないでしょう。</text><text class=\"s\" x=\"324\" y=\"224\" text-anchor=\"end\">probably not</text><rect class=\"d-rose\" x=\"16\" y=\"232\" width=\"50\" height=\"12\" rx=\"4\" stroke-width=\"1.5\"/><text class=\"s\" x=\"170\" y=\"262\" text-anchor=\"middle\">The bars show rough positions, not exact chances.</text></svg>",
              alt:"A scale of how sure a speaker is that it will rain, shown as bars of decreasing length. ふります: certain. きっと ふるでしょう: very sure. たぶん ふるでしょう: fairly sure. ふるかもしれません: not sure. たぶん ふらないでしょう: probably not. A note says the bars show rough positions, not exact chances.",
              cap:"From a plain statement down to “probably not”. ～と[思]{おも}います is close to たぶん～でしょう in everyday speech."
            }
          ]
        },
        {
          h:"The scale in sentences",
          body:[
            {
              table:[
                ["Sentence", "How sure", "English"],
                ["雨が[降]{ふ}ります。", "certain (as far as you know)", "It will rain."],
                ["きっと雨が[降]{ふ}るでしょう。", "very sure", "It will surely rain."],
                ["たぶん雨が[降]{ふ}るでしょう。\nたぶん雨が[降]{ふ}ると[思]{おも}います。", "fairly sure", "It will probably rain."],
                ["雨が[降]{ふ}るかもしれません。", "not sure", "It may rain."],
                ["たぶん雨は[降]{ふ}らないでしょう。", "fairly sure it won’t", "It probably won’t rain."]
              ]
            },
            "These are rough positions, not percentages, and speakers differ. In Unit 7 you will add patterns that show **how** you know something: what you can see, what you heard, or what you worked out."
          ]
        },
        {
          h:"Your turn 3",
          body:[
            "Look at tomorrow’s weather forecast for where you live. Write three sentences about it: one with きっと～でしょう, one with たぶん～と[思]{おも}います and one with ～かもしれません.",
            "A model answer is at the start of the next part."
          ]
        },
        {
          h:"Common mistakes",
          body:[
            "**Model answer to Your turn 3.** [明日]{あした}はきっと[暑]{あつ}いでしょう。 たぶん[雨]{あめ}は[降]{ふ}らないと[思]{おも}います。 [夕方]{ゆうがた}、[風]{かぜ}が[強]{つよ}くなるかもしれません。 **Check yours.** There is no だ before でしょう or かもしれません after a noun or a な-adjective. The plain form comes before でしょう ([降]{ふ}る, not [降]{ふ}ります). The sentence with かもしれません is the least sure.",
            {
              table:[
                ["✗ Mistake", "✓ Correct", "Why"],
                ["雨だかもしれません", "雨かもしれません", "Nouns and な-adjectives take かもしれない directly."],
                ["[暇]{ひま}だでしょう", "[暇]{ひま}でしょう", "No だ before でしょう."],
                ["行きましょう (meaning “he’ll probably go”)", "行くでしょう", "ましょう is “let’s”; でしょう is a guess."]
              ]
            },
            "Guessing politely is an everyday skill. These two patterns also make you sound less blunt: かもしれません softens a statement, and でしょうか softens a question."
          ]
        },
        {h:"Key words", body:[{terms:["kamoshirenai", "deshou-darou"]}]}
      ],
      try:[
        {
          id:"e3u6-l6-x1",
          after:0,
          type:"mcq",
          q:"You see an umbrella by the door. It may be Yến’s. Which sentence is correct?",
          options:[
            {t:"イエンさんの[傘]{かさ}かもしれません。", ok:true, why:"A noun takes かもしれません directly."},
            {t:"イエンさんの[傘]{かさ}だかもしれません。", why:"Nouns don’t take だ before かもしれない."},
            {t:"イエンさんの[傘]{かさ}なかもしれません。", why:"な goes before nouns and ので or んです, not before かもしれない."},
            {t:"イエンさんの[傘]{かさ}のかもしれません。", why:"No の is needed. The noun takes かもしれません directly."}
          ]
        },
        {
          id:"e3u6-l6-x10",
          after:1,
          type:"type",
          q:"You are talking casually with a friend. Type the short casual ending for “might” in hiragana: 「ケンは[今日]{きょう}、[来]{こ}ない___。」 (Ken might not come today.)",
          answer:["かも", "かもしれない"],
          hint2:"In casual speech, かもしれない is often cut short.",
          wrongs:[
            {v:"でしょう", why:"でしょう means “probably”, which is more sure than “might”, and it is polite."},
            {v:"かもしれません", why:"That is correct but polite. Talking casually with a friend, かも or かもしれない fits."},
            {v:"だかも", why:"No だ is needed: the plain form [来]{こ}ない takes かも directly."}
          ],
          why:"Plain form + かもしれない, or casual かも: ケンは[今日]{きょう}、[来]{こ}ないかも。",
          book:"Write the casual ending for “might” in hiragana: 「ケンは今日、来ない___。」"
        },
        {
          id:"e3u6-l6-x11",
          after:1,
          type:"mcq",
          say:"明日は雪が降るかもしれません。",
          q:"Listen. How sure is the speaker that it will snow?",
          options:[
            {t:"Not sure: it may snow.", ok:true, why:"You heard: [明日]{あした}は[雪]{ゆき}が[降]{ふ}るかもしれません。 かもしれません: possible, but not sure."},
            {t:"Certain: it will snow.", why:"That would be [降]{ふ}ります, with no guessing word. You heard かもしれません."},
            {t:"Fairly sure: it will probably snow.", why:"That would be [降]{ふ}るでしょう. You heard かもしれません, which is less sure."},
            {t:"Sure that it won’t snow.", why:"That would be [降]{ふ}らないでしょう. You heard [降]{ふ}るかもしれません."}
          ],
          book:"In the app you hear: 明日は雪が降るかもしれません。(あしたはゆきがふるかもしれません。) How sure is the speaker?"
        },
        {
          id:"e3u6-l6-x5",
          after:3,
          type:"type",
          q:"Type the ending in hiragana. A weather forecast says: “It will probably snow tomorrow.” 「[明日]{あした}は[雪]{ゆき}＿＿＿。」",
          answer:["でしょう", "がふるでしょう"],
          hint:"A guess about tomorrow, in polite speech, after a noun.",
          wrongs:[
            {v:"だでしょう", why:"No だ before でしょう: [雪]{ゆき}でしょう."},
            {v:"ましょう", why:"～ましょう means “let’s”. A forecast guesses with でしょう."},
            {v:"かもしれません", why:"That means “it may snow”, which is less sure than “probably”. Forecasts say [雪]{ゆき}でしょう."},
            {v:"です", why:"です would state it as a fact. “Probably” needs でしょう."}
          ],
          why:"Noun + でしょう: [雪]{ゆき}でしょう, the standard forecast phrase for “It will probably snow”.",
          accept:["が降るでしょう"],
          hint2:"No だ after a noun before でしょう.",
          book:"Write the ending in hiragana: 「明日は雪___。」 (It will probably snow tomorrow.)"
        },
        {
          id:"e3u6-l6-x8",
          after:5,
          type:"match",
          q:"Match each sentence to its meaning.",
          pairs:[
            ["これ、おいしいでしょう？", "This is tasty, isn’t it? (checking)", "A rising でしょう？ checks that the listener agrees."],
            ["すみません、[駅]{えき}はどこでしょうか。", "Excuse me, where is the station? (politely)", "でしょうか is a softer ですか."],
            ["[明日]{あした}は[晴]{は}れるでしょう。", "It will probably be sunny tomorrow.", "でしょう as a guess, as in a forecast."],
            ["[明日]{あした}は[晴]{は}れるかもしれません。", "It may be sunny tomorrow.", "かもしれません: possible, not sure."]
          ]
        },
        {
          id:"e3u6-l6-x12",
          after:5,
          type:"type",
          say:"駅はどこでしょうか。",
          q:"Listen. Type the polite question ending that comes after どこ, in hiragana.",
          answer:"でしょうか",
          wrongs:[
            {v:"ですか", why:"That is also a question, but less soft. Listen again: the speaker says でしょうか."},
            {v:"でしょう", why:"Listen again: there is a か at the end. でしょうか is a polite question."}
          ],
          why:"You heard: [駅]{えき}はどこでしょうか。 “Could you tell me where the station is?” でしょうか is a softer ですか.",
          book:"In the app you hear: 駅はどこでしょうか。 Write the ending after どこ in hiragana."
        },
        {
          id:"e3u6-l6-x2",
          after:8,
          type:"sort",
          q:"How sure is the speaker that it will be sunny? Sort the sentences.",
          buckets:["Fairly or very sure", "Not sure (maybe)"],
          items:[
            {t:"きっと[晴]{は}れるでしょう。", b:0, why:"きっと + でしょう: very sure."},
            {t:"たぶん[晴]{は}れるでしょう。", b:0, why:"たぶん + でしょう: fairly sure."},
            {t:"たぶん[晴]{は}れると[思]{おも}います。", b:0, why:"たぶん + と[思]{おも}います: fairly sure, the everyday way to guess."},
            {t:"[晴]{は}れるかもしれません。", b:1, why:"かもしれません: possible, but not sure."},
            {t:"もしかしたら[晴]{は}れるかもしれません。", b:1, why:"もしかしたら + かもしれません: just possibly."},
            {t:"[晴]{は}れるかも。", b:1, why:"かも is casual かもしれない: maybe."}
          ]
        }
      ],
      apply:{
        intro:"Guess in Japanese about your own week. Keep the notes for yourself.",
        tasks:[
          {
            t:"Tomorrow’s forecast",
            how:[
              "Look at a weather forecast for your area (in any language).",
              "Write four sentences about tomorrow: one with きっと～でしょう, one with たぶん～でしょう, one with ～かもしれません and one with ～と[思]{おも}います.",
              "Check the forms: no だ after nouns and な-adjectives before でしょう or かもしれません.",
              "Model: [明日]{あした}はきっと[晴]{は}れるでしょう。たぶん[暑]{あつ}いでしょう。[夜]{よる}は[雨]{あめ}かもしれません。[風]{かぜ}は[強]{つよ}くないと[思]{おも}います。"
            ],
            write:"[明日]{あした}は…でしょう。…かもしれません。"
          },
          {
            t:"Guess about people",
            how:[
              "Think of three people you know. Where are they now, and what are they doing?",
              "Write one guess about each, with ～でしょう or ～かもしれません: [姉]{あね}は[今]{いま}、[会社]{かいしゃ}にいるでしょう。[父]{ちち}は[寝]{ね}ているかもしれません。",
              "Check yours. The plain form comes before でしょう and かもしれません. Use かもしれません when you are less sure."
            ],
            write:"…でしょう。…かもしれません。"
          }
        ],
        proof:"Four forecast sentences on the certainty scale, and three guesses about people you know."
      },
      read:[
        {
          book:"taekim",
          where:"“Various degrees of certainty”, sections “Using 「かもしれない」 to express uncertainty”, “Using 「でしょう」 to express a fair amount of certainty (polite)” and “Using 「でしょう」 and 「だろう」 to express strong amount of certainty (casual)”",
          note:"Tae Kim also explains でしょう？ for checking."
        }
      ]
    },
    {
      id:"e3u6-l13",
      title:"Try it, and you’d better: ～てみる and ～たほうがいい",
      minutes:55,
      hook:{
        q:"Megumi is a nurse. Her son Sōta has a cold, and she tells him: 「[今日]{きょう}は[早]{はや}く[寝]{ね}たほうがいいよ。」 What is she saying?",
        options:[
          "You’d better go to bed early today.",
          "You went to bed early, which was good.",
          "Did you go to bed early today?",
          "You can’t go to bed early today."
        ],
        answer:0,
        reveal:"**You’d better go to bed early today.** ～たほうがいい gives advice. You know ほう from comparisons in Unit 3 (～より～のほうが): here it means “the option of going to bed early is the good one”. Notice that it uses the た-form [寝]{ね}た, although the advice is about tonight. This lesson covers advice, and trying things out with ～てみる."
      },
      goals:[
        "Use ～てみる to try something and see, and tell it apart from ～ようとする (try hard)",
        "Give advice with ～たほうがいい and ～ないほうがいい, and soften it for people above you",
        "Use several patterns from this unit together in a short reply"
      ],
      learn:[
        {
          h:"Try it and see: ～てみる",
          body:[
            {lead:"～てみる means “do something to see what it’s like or what happens”: try it out."},
            "Take the て-form and add [[te-miru|みる]], which conjugates as an ichidan verb: ～てみます, ～てみた, ～てみたい, ～てみてください. It comes from [見]{み}る (see), but as a helper verb it is usually written in hiragana. That is a spelling convention (official and newspaper style write helper verbs in kana), not a grammar rule.",
            {
              ex:"[納豆]{なっとう}を[初]{はじ}めて[食]{た}べてみました。おいしかったです。\nI tried nattō for the first time. It was good.\n\nこの[服]{ふく}、[着]{き}てみてもいいですか。\nMay I try this on? (in a store)\n\nいつか、[富士山]{ふじさん}に[登]{のぼ}ってみたいです。\nI’d like to try climbing Mount Fuji someday.\n\nかいと：[新]{あたら}しいアプリ、ちょっと[使]{つか}ってみてくれない？\nKaito: Could you try out my new app?",
              label:"～てみる"
            }
          ]
        },
        {
          h:"Gentle suggestions with ～てみる",
          body:[
            "Because the result is still unknown, ～てみる also makes a gentle suggestion: [先生]{せんせい}に[聞]{き}いてみたらどうですか (Why not try asking the teacher?), [一度]{いちど}やってみてください (Please give it a try)."
          ]
        },
        {
          h:"Your turn 1",
          body:[
            "Write each sentence in Japanese with ～てみたいです, ～てみました, ～てみます or ～てみてもいいですか.",
            {
              ol:[
                "I’d like to try making sushi someday. (いつか; [作]{つく}る)",
                "I tried wearing a kimono. ([着物]{きもの}; [着]{き}る)",
                "I’ll try asking the teacher. ([先生]{せんせい}に[聞]{き}く)",
                "In a shoe store: May I try these on? (この[靴]{くつ}; はく, put on shoes)"
              ]
            },
            "The answers are at the start of the next part."
          ]
        },
        {
          h:"Try hard, or try out?",
          body:[
            "**Answers to Your turn 1.** 1 いつか、すしを[作]{つく}ってみたいです。 2 [着物]{きもの}を[着]{き}てみました。 3 [先生]{せんせい}に[聞]{き}いてみます。 4 この[靴]{くつ}、はいてみてもいいですか。",
            "English “try” has two meanings, and Japanese splits them. **Try out** (do it and see) is ～てみる. **Try hard, attempt** (make an effort, often without success) uses the volitional form from Lesson 3 + とする:",
            {
              ex:"[六時]{ろくじ}に[起]{お}きようとしましたが、[起]{お}きられませんでした。\nI tried to get up at six, but I couldn’t.\n\n六時に[起]{お}きてみました。[気持]{きも}ちがよかったです。\nI tried getting up at six (to see what it was like). It felt good.",
              label:"Try hard, or try out?"
            }
          ]
        },
        {
          h:"Two things to watch with ～てみる",
          body:[
            "Two things to watch. In spelling, write the helper みる in hiragana: 見てみる is fine, because the first verb really is 見る, but 見て見る looks odd to most readers. In meaning, don’t use ～てみる for an action you never managed to do: ～てみる says you did it. The result can still disappoint: [電話]{でんわ}してみましたが、[誰]{だれ}も[出]{で}ませんでした (I tried calling, but nobody answered)."
          ]
        },
        {
          h:"You’d better: ～たほうがいい",
          body:[
            {lead:"To give advice, Japanese compares two options and says which one is better."},
            "[[hou-ga-ii|～たほうがいい]] uses the た-form, although the advice is about now or later. ほう is the “side” or “option” you know from ～より～のほうが in Unit 3. So [行]{い}ったほうがいい is literally “the option of having gone is good”. The negative uses the plain non-past ない-form: ～ないほうがいい.",
            {
              table:[
                ["Advice", "Form", "Example"],
                ["do it", "た-form + ほうがいい", "[休]{やす}んだほうがいいです"],
                ["don’t do it", "ない-form + ほうがいい", "[無理]{むり}しないほうがいいです"],
                ["softer", "+ と[思]{おも}います / かもしれません", "休んだほうがいいと[思]{おも}います"]
              ]
            },
            "A new word in the table: [無理]{むり}する means “overdo it, push yourself too hard”. Like [勉強]{べんきょう}する, it is a noun + する. So [無理]{むり}しないほうがいいです means “You’d better not overdo it”, and [休]{やす}んだほうがいいです means “You’d better rest.”"
          ]
        },
        {
          h:"Advice in sentences",
          body:[
            {
              ex:"[熱]{ねつ}が[高]{たか}いときは、[水]{みず}をたくさん[飲]{の}んだほうがいいですよ。\nWhen you have a high fever, you should drink plenty of water. (Megumi, at the hospital)\n\n[夜]{よる}は[一人]{ひとり}で[歩]{ある}かないほうがいいです。\nYou’d better not walk alone at night.\n\n[雨]{あめ}が[降]{ふ}るかもしれないから、[傘]{かさ}を[持]{も}っていったほうがいいよ。\nIt might rain, so you’d better take an umbrella.",
              label:"～たほうがいい"
            }
          ]
        },
        {
          h:"Three things to know about ～たほうがいい",
          body:[
            {
              list:[
                "**The negative is never past.** ✗ 行かなかったほうがいい. Say 行かないほうがいい.",
                "**The dictionary form exists too.** 行くほうがいい is also correct, especially in general comparisons (“going is better than calling”). For advice to one person about one situation, the た-form is the most common choice.",
                "**It is strong advice.** ～たほうがいいです suggests that something bad may happen if the listener doesn’t follow it. With friends that is fine. To a teacher or a boss, soften it (～たほうがいいと[思]{おも}います, ～たほうがいいかもしれません), or make a lighter suggestion with たら from Lesson 6: ～てみたらどうですか (Why not try…?)."
              ]
            },
            "Compare ～なければならない from Lesson 10: that is an obligation, a rule or a necessity, while ～たほうがいい is advice and the listener decides. And when someone asks for advice with どうすればいいですか or どうしたらいいですか, ～たほうがいいですよ is a natural answer."
          ]
        },
        {
          h:"Your turn 2",
          body:[
            "Give each friend one piece of advice with ～たほうがいいよ and one with ～ないほうがいいよ.",
            {ol:["A friend has a cold. ([風邪]{かぜ})", "A friend plays games until late every night. ([毎晩]{まいばん}; [遅]{おそ}くまで)"]},
            "Model answers are at the start of the next part."
          ]
        },
        {
          h:"In conversation: will it rain?",
          body:[
            "**Model answers to Your turn 2.** 1 [早]{はや}く[寝]{ね}たほうがいいよ。 [無理]{むり}しないほうがいいよ。 2 もっと[早]{はや}く[寝]{ね}たほうがいいよ。 [夜]{よる}[遅]{おそ}くまでゲームをしないほうがいいよ。 **Check yours.** Use the た-form before ほうがいい for “do it”, and the ない-form (never なかった) for “don’t do it”.",
            "Yến wants to do her laundry tomorrow and asks Fumiko about the weather. Yến speaks polite, careful Japanese out of habit; Fumiko, a retired teacher, is polite too.",
            {
              ex:"イエン：ふみこさん、[明日]{あした}は雨が[降]{ふ}るでしょうか。[洗濯]{せんたく}をしたいのですが。\nふみこ：[天気予報]{てんきよほう}では、[午後]{ごご}から[降]{ふ}るかもしれないと[言]{い}っていましたよ。[朝]{あさ}[早]{はや}く[干]{ほ}したほうがいいですね。\nイエン：そうですか。では、六時に[起]{お}きてみます。\nふみこ：[玄関]{げんかん}のバロメーターも、[少]{すこ}し[下]{さ}がっていますからね。\nイエン：バロメーターですか。[私]{わたし}も見てみます。\nYến: Fumiko-san, do you think it will rain tomorrow? I’d like to do my laundry.\nFumiko: The forecast said it might rain from the afternoon. You’d better hang it out early in the morning.\nYến: I see. Then I’ll try getting up at six.\nFumiko: The barometer in the hall has dropped a little too, you know.\nYến: The barometer? I’ll have a look at it too.",
              label:"Laundry and the weather"
            }
          ]
        },
        {
          h:"What each line shows",
          body:[
            {
              list:[
                "**でしょうか** makes Yến’s question softer and more polite than ですか: she is asking for Fumiko’s opinion, not for a fact.",
                "**[降]{ふ}るかもしれないと[言]{い}っていました**: a forecast passed on with と[言]{い}う, in the plain form inside the quote.",
                "**[干]{ほ}したほうがいいですね**: advice from an older person to a younger one, softened with ね.",
                "**[起]{お}きてみます and 見てみます**: trying something to see how it goes. 見てみる is fine, because the first verb really is 見る."
              ]
            }
          ]
        },
        {
          h:"Your turn 3",
          body:[
            "A friend tells you: 「[来月]{らいげつ}、[日本]{にほん}へ[旅行]{りょこう}に[行]{い}くんです。」 Write a reply of two or three sentences. Use at least two patterns from this unit, such as なら, ～たほうがいい, ～てみる or ～かもしれない.",
            "A model answer is at the start of the next part."
          ]
        },
        {
          h:"Common mistakes",
          body:[
            "**Model answer to Your turn 3.** [日本]{にほん}へ[行]{い}くなら、[温泉]{おんせん}に[入]{はい}ってみてください。[雨]{あめ}が[降]{ふ}るかもしれないから、[傘]{かさ}を[持]{も}っていったほうがいいですよ。 **Check yours.** なら takes up what your friend said, and ～てみる is in hiragana. ～たほうがいい uses the た-form, and the plain form comes before かもしれない.",
            {
              table:[
                ["✗ Mistake", "✓ Correct", "Why"],
                ["行かなかったほうがいい", "行かないほうがいい", "The negative uses the non-past ない-form."],
                ["見て見る", "見てみる", "Spelling, not grammar: by convention the helper みる is written in hiragana."],
                ["[起]{お}きてみましたが、[起]{お}きられませんでした", "[起]{お}きようとしましたが、[起]{お}きられませんでした", "A failed attempt uses ～ようとする."]
              ]
            },
            "Guessing, trying and advising are everyday conversation skills, and the patterns of the last two lessons let you sound less blunt as well as more precise. The full reference, with notes for later levels, is in {{guessing-trying-advice}}."
          ]
        },
        {
          h:"Keep going",
          body:[
            "You have now met all the main grammar of this unit: the potential and volitional forms, plans with つもり, the four conditionals, giving and receiving, must and don’t have to, ～てしまう and ～ておく, guessing, trying and advice. Unit 7 continues with the passive, the causative and ways of saying “it seems”. {{n4-grammar-patterns}} collects the N4 patterns on one page.",
            "New grammar slips away if you don’t use it, and that is normal. Short, spaced review brings it back, and so does reading: N4 grammar is everywhere in simple stories, messages and signs. Keep up your kanji and vocabulary alongside it in the Kanji Lab.",
            {lab:"kl-n4", t:"Practice: the N4 kanji, including the verbs in this unit"},
            {lab:"kl-n4-vocab", t:"Practice: N4 vocabulary"},
            "For more free practice, [Irodori](https://www.irodori.jpf.go.jp/en/) (the Japan Foundation) has free textbooks with audio, up to Pre-Intermediate (A2/B1). They are built around everyday situations. [Tae Kim’s Guide to Learning Japanese](https://guidetojapanese.org/learn/grammar) explains each pattern in this unit in its own words."
          ]
        },
        {h:"Key words", body:[{terms:["te-miru", "hou-ga-ii"]}]}
      ],
      try:[
        {
          id:"e3u6-l6-x4",
          after:0,
          type:"type",
          q:"Type in hiragana, in the polite past: “I tried eating nattō (to see what it was like).” 「[納豆]{なっとう}を＿＿＿＿＿。」",
          answer:"たべてみました",
          hint:"The て-form of 食べる, then みる in the polite past.",
          wrongs:[
            {v:"たべてみます", why:"That is non-past: “I’ll try eating it”. The question asks for the past: 食べてみました."},
            {v:"たべようとしました", why:"That means you attempted to eat it, perhaps without success. To try something and see what it’s like, use ～てみる."},
            {v:"たべてみた", why:"That is the casual past. The question asks for the polite form: 食べてみました."},
            {v:"たべてみまいた", why:"Check the ending: the polite past of みる is みました."}
          ],
          why:"食べる → 食べて + みました. みる is an ichidan verb, so its polite past is みました.",
          accept:["食べてみました"],
          hint2:"て-form + みました.",
          book:"Write in hiragana, polite past: 「納豆を___。」 (I tried eating nattō.)"
        },
        {
          id:"e3u6-l13-x1",
          after:1,
          type:"mcq",
          say:"この服、着てみてもいいですか。",
          q:"Listen. Where is the speaker most likely to be?",
          options:[
            {
              t:"In a clothing store",
              ok:true,
              why:"You heard: この[服]{ふく}、[着]{き}てみてもいいですか。 “May I try this on?” ～てみる + ～てもいいですか asks to try something."
            },
            {t:"In a restaurant", why:"The speaker asks to try on clothes ([服]{ふく}, [着]{き}る), not to try food."},
            {t:"At a train station", why:"[着]{き}てみる means “try on”: the speaker is asking about clothes."},
            {t:"At the doctor’s", why:"The speaker asks to try on clothes, which fits a store."}
          ],
          book:"In the app you hear: この服、着てみてもいいですか。(このふく、きてみてもいいですか。) Where is the speaker most likely to be?"
        },
        {
          id:"e3u6-l6-x6",
          after:3,
          type:"mcq",
          q:"Rodrigo says: 「六時に[起]{お}きようとしましたが、[起]{お}きられませんでした。」 What happened?",
          options:[
            {
              t:"He tried hard to get up at six, but couldn’t.",
              ok:true,
              why:"The volitional + とする means “attempt”, and the second half says it failed."
            },
            {t:"He got up at six to see what it was like.", why:"That would be 六時に[起]{お}きてみました."},
            {t:"He decided to get up at six from now on.", why:"Deciding would be a different pattern. ～ようとする is about the effort itself."},
            {t:"He was able to get up at six.", why:"[起]{お}きられませんでした is the potential negative: he couldn’t."}
          ]
        },
        {
          id:"e3u6-l6-x3",
          after:5,
          type:"type",
          q:"Your friend has a fever but wants to go to a party. Type the advice in hiragana: “You’d better not drink alcohol.” 「お[酒]{さけ}は＿＿＿ほうがいいよ。」 ([飲]{の}む, drink)",
          answer:"のまない",
          hint:"Negative advice uses the plain ない-form.",
          wrongs:[
            {v:"のまなかった", why:"Negative advice uses the non-past ない-form: [飲]{の}まないほうがいい. The past ～なかった isn’t used here."},
            {v:"のまないで", why:"～ないで is for requests ([飲]{の}まないでください). Before ほうがいい, use the plain ない-form: [飲]{の}まない."},
            {v:"のんだ", why:"That gives the opposite advice: “you’d better drink”."}
          ],
          why:"[飲]{の}む → [飲]{の}まない (godan: む → ま + ない). The ない-form + ほうがいい means “you’d better not”.",
          accept:["飲まない"],
          book:"Write in hiragana: 「お酒は___ほうがいいよ。」 (You’d better not drink alcohol. 飲む, のむ)"
        },
        {
          id:"e3u6-l6-x7",
          after:7,
          type:"mcq",
          q:"Your manager looks exhausted after a long week. Which is the most suitable thing to say?",
          options:[
            {t:"[少]{すこ}し休んだほうがいいかもしれませんね。", ok:true, why:"かもしれません softens the advice, which suits someone above you."},
            {t:"[少]{すこ}し休んだほうがいいです。", why:"Grammatical, but bare ～たほうがいいです sounds like firm advice, which can be too strong for a manager."},
            {t:"[少]{すこ}し休まなかったほうがいいです。", why:"The form is wrong: negative advice uses the ない-form, and you want to say “rest”, not “don’t rest”."},
            {t:"[少]{すこ}し休みましょう。", why:"～ましょう invites the manager to rest together with you, which doesn’t fit."}
          ]
        },
        {
          id:"e3u6-l13-x2",
          after:7,
          type:"type",
          say:"無理しないほうがいいですよ。",
          q:"Listen. Type the verb (with its noun, if it has one) just before ほうが, in hiragana.",
          answer:["むりしない", "しない"],
          accept:["無理しない"],
          hint:"The verb is [無理]{むり}する (overdo it) from the table, in one of its forms.",
          wrongs:[
            {v:"むりした", why:"Listen again: the speaker says むりしない. The た-form would be advice to do it."},
            {v:"むりしなかった", why:"Negative advice never uses the past. You heard むりしない."}
          ],
          why:"You heard: [無理]{むり}しないほうがいいですよ。 “You’d better not overdo it.” The verb is [無理]{むり}する, so the whole form is むりしない (しない alone is the same ない-form). The ない-form + ほうがいい: advice not to do something.",
          book:"In the app you hear: 無理しないほうがいいですよ。 Write the verb form before ほうが in hiragana."
        },
        {
          id:"e3u6-l6-x9",
          after:10,
          type:"spot",
          q:"Cheska writes to Mariya about a trip to Nari-hama beach. Tap each part that is **wrong**, in grammar or in spelling.",
          ask:"is wrong",
          parts:[
            "まりやさん、[明日]{あした}の[鳴]{な}り[浜]{はま}ですが、",
            {t:"雨だかもしれません", flag:true, why:"Nouns take かもしれない directly: 雨かもしれません."},
            "。でも、[天気予報]{てんきよほう}では、",
            {t:"午後は[晴]{は}れるだろう", flag:false, why:"No mistake: だろう, the plain form of でしょう, for a probable future. Inside a quote with と[言]{い}う, the plain form is usual."},
            "と[言]{い}っていました。[風]{かぜ}が[強]{つよ}いので、",
            {t:"[上着]{うわぎ}を[持]{も}っていったほうがいいです", flag:false, why:"No mistake: た-form + ほうがいい for advice."},
            "。[砂]{すな}の[音]{おと}を、もう[一度]{いちど}",
            {
              t:"聞いて見たいです",
              flag:true,
              why:"A spelling slip rather than a grammar error: by convention the helper verb みる is written in hiragana, 聞いてみたいです."
            },
            "。"
          ]
        }
      ],
      apply:{
        intro:"Try things and give advice in Japanese about your own week. Keep the notes for yourself.",
        tasks:[
          {
            t:"Things to try",
            how:[
              "List five things you would like to try, with ～てみたいです: a food, a place, a sport, a book, a skill.",
              "Write two things you have tried recently with ～てみました, and add how it was.",
              "Write one sentence with ～ようとしましたが、～ませんでした about something that didn’t work out.",
              "Model: [富士山]{ふじさん}に[登]{のぼ}ってみたいです。[新]{あたら}しいカフェに[行]{い}ってみました。おいしかったです。[毎朝]{まいあさ}[走]{はし}ろうとしましたが、できませんでした。",
              "Check yours. ～てみる uses the て-form and みる in hiragana. ～ようとしました is for an attempt that didn’t work out."
            ],
            write:"…てみたいです。…てみました。…"
          },
          {
            t:"An advice column",
            how:[
              "Imagine three friends with problems: a cold, too much homework, trouble sleeping.",
              "Give each one piece of advice with ～たほうがいい and one with ～ないほうがいい.",
              "Rewrite one piece of advice for a teacher or a boss, softened with ～と[思]{おも}います or ～かもしれません.",
              "Model: [熱]{ねつ}があるなら、[早]{はや}く[寝]{ね}たほうがいいよ。[冷]{つめ}たい[物]{もの}は[飲]{の}まないほうがいいよ。 For a boss: [少]{すこ}し[休]{やす}んだほうがいいかもしれません。",
              "Check yours. Use the た-form + ほうがいい, or the ない-form + ほうがいい, never なかった. The advice for a boss is softened."
            ],
            write:"…たほうがいいよ。…ないほうがいいよ。"
          }
        ],
        proof:"Seven sentences about trying things, and six pieces of advice, one of them softened for someone above you."
      },
      read:[
        {
          book:"taekim",
          where:"“Trying or attempting something”, sections “To try something out” and “To attempt to do something”",
          note:"～てみる and ～ようとする side by side."
        },
        {
          book:"taekim",
          where:"“Using 「方」 and 「よる」”, section “Using 「方」 for comparisons”",
          note:"Includes ～た[方]{ほう}がいい and ～ない[方]{ほう}がいい for suggestions."
        },
        {
          book:"irodori",
          where:"Elementary 1, Lessons 4 “It rained heavily yesterday.” (～でしょう) and 12 “Your bento looks delicious.” (V-てみます)",
          note:"With audio."
        },
        {
          book:"irodori",
          where:"Elementary 2, Lessons 5 “You should make a reservation early.” (V-たほうがいいです / V-ないほうがいいです) and 11 “I forgot to bring my point card.” (S（plain-form）かもしれません, V-てみてもいいですか？)",
          note:"Advice, guesses and asking to try something, in everyday situations, with audio."
        }
      ]
    }
  ],
  checkpoint:["e3u6-q02", "e3u6-q05", "e3u6-q12", "e3u6-q16", "e3u6-q22", "e3u6-q27", "e3u6-q35", "e3u6-q31", "e3u6-q40", "e3u6-q44", "e3u6-q47", "e3u6-q51"],
  cpBank:[
    {
      id:"e3u6-cp01",
      lesson:"e3u6-l1",
      level:1,
      q:"[歌]{うた}う (sing) is a godan verb. What is its potential form?",
      options:[
        {t:"[歌]{うた}われる", why:"This is the passive form (Unit 7). The potential of a godan verb moves to the え row: う → え + る."},
        {t:"[歌]{うた}える", ok:true, why:"Godan verbs move the last sound to the え row and add る: [歌]{うた}う → [歌]{うた}える."},
        {t:"[歌]{うた}られる", why:"られる is for ichidan verbs such as [食]{た}べる. [歌]{うた}う is godan."},
        {t:"[歌]{うた}えれる", why:"There is only one る: う → え, then る. [歌]{うた}えれる has an extra れ."}
      ]
    },
    {
      id:"e3u6-cp02",
      lesson:"e3u6-l2",
      level:1,
      q:"[待]{ま}つ (wait) is a godan verb. What is its volitional form (“let’s wait”, “I’ll wait”)?",
      options:[
        {t:"[待]{ま}ちよう", why:"よう is for ichidan verbs such as [食]{た}べる. Godan verbs move to the お row and add う."},
        {t:"[待]{ま}てよう", why:"て is the え row. The volitional uses the お row: つ → と + う."},
        {t:"[待]{ま}とう", ok:true, why:"Godan verbs move the last sound to the お row and add う: つ → と, so [待]{ま}とう."},
        {t:"[待]{ま}つよう", why:"You don’t add よう to the dictionary form. つ changes to と, then う."}
      ]
    },
    {
      id:"e3u6-cp03",
      lesson:"e3u6-l11",
      level:1,
      q:"Every morning, Toby waters the vegetables in the garden. Which verb fits? 「[毎朝]{まいあさ}、[野菜]{やさい}に[水]{みず}を＿＿。」",
      options:[
        {t:"くれます", why:"くれる is for giving to the speaker or the speaker’s side, not to plants."},
        {t:"もらいます", why:"もらう is receiving. Toby is the one giving the water."},
        {t:"いただきます", why:"いただく is the humble form of もらう, receiving from someone above you."},
        {t:"やります", ok:true, why:"やる means “give” to animals and plants: [花]{はな}に水をやる, [野菜]{やさい}に水をやる."}
      ]
    },
    {
      id:"e3u6-cp04",
      lesson:"e3u6-l7",
      level:2,
      q:"Mariya tells Rodrigo about the beach. “On clear days, you can see Shiojima from here.” Which verb fits? 「[天気]{てんき}がいい[日]{ひ}は、ここから[潮島]{しおじま}が＿＿。」",
      options:[
        {t:"[見]{み}られます", why:"見られる means you are able to watch because the situation allows it, like a movie online. An island in view is 見える."},
        {t:"[見]{み}えます", ok:true, why:"見える (be visible) is for what reaches your eyes on its own, without effort."},
        {t:"[見]{み}せます", why:"見せる means “show” something to someone."},
        {t:"[見]{み}ます", why:"見ます just means “look, watch”. It doesn’t say “can”."}
      ]
    },
    {
      id:"e3u6-cp05",
      lesson:"e3u6-l8",
      level:2,
      q:"Yến has thought it through and made a plan: she will apply for a summer internship. Which sentence shows a firm plan, not just a wish or a guess?",
      options:[
        {t:"「インターンに[応募]{おうぼ}したいです。」", why:"～たい is a wish: she wants to apply. It doesn’t say she has decided."},
        {
          t:"「インターンに[応募]{おうぼ}すると[思]{おも}います。」",
          why:"Dictionary form + と[思]{おも}います is a guess (“I think I’ll apply”), not a plan. An intention uses the volitional, or つもり for a firm one."
        },
        {t:"「インターンに[応募]{おうぼ}するかもしれません。」", why:"～かもしれない is a guess: “I might apply.”"},
        {t:"「インターンに[応募]{おうぼ}するつもりです。」", ok:true, why:"つもり describes a firm intention: she has decided and plans to do it."}
      ]
    },
    {
      id:"e3u6-cp06",
      lesson:"e3u6-l3",
      level:2,
      q:"Rodrigo misses the bus by one minute. Which ending says “I wish I’d left home earlier”? 「もっと[早]{はや}く[家]{いえ}を[出]{で}れば＿＿。」",
      options:[
        {t:"よかった", ok:true, why:"～ばよかった expresses regret: “If I had left earlier, it would have been good.”"},
        {t:"いい", why:"～ばいい is about now or the future: “It would be good to leave earlier.” He is talking about what already happened."},
        {t:"よくない", why:"This says leaving earlier would be bad, the opposite of his regret."},
        {t:"よかったら", why:"よかったら means “if you like” and starts an offer. It can’t end this sentence."}
      ]
    },
    {
      id:"e3u6-cp07",
      lesson:"e3u6-l11",
      level:2,
      q:"Cheska missed a class, and Aoi lent her notes to her. Cheska tells Toby. 「あおいさんがノートを＿＿。」",
      options:[
        {t:"[貸]{か}してあげました", why:"～てあげる goes away from the speaker. The favor came to Cheska, so use ～てくれる."},
        {t:"[貸]{か}してもらいました", why:"～てもらう needs the giver with に: あおいさんにノートを[貸]{か}してもらいました. With あおいさんが, use ～てくれる."},
        {t:"[借]{か}りてくれました", why:"[借]{か}りる is “borrow”. Aoi lent the notes; Cheska borrowed them."},
        {t:"[貸]{か}してくれました", ok:true, why:"Aoi (が) did a favor for Cheska, the speaker: ～てくれる shows the favor came to her."}
      ]
    },
    {
      id:"e3u6-cp08",
      lesson:"e3u6-l12",
      level:2,
      q:"The TV is on. Leaving the room, Fumiko says 「すぐ[戻]{もど}るから、テレビはつけておいてね。」 What does she want?",
      options:[
        {t:"Turn the TV off until she comes back", why:"That would be [消]{け}しておいて. つけておいて asks for the TV to stay on."},
        {t:"Leave the TV on", ok:true, why:"～ておく can mean leaving something in a state on purpose: she’ll be right back, so keep it on."},
        {t:"Turn the TV on before she comes back", why:"～ておく can mean doing something ahead, but the TV is already on. Here it means leaving it on."},
        {t:"She turned the TV on by accident", why:"An accident would be ～てしまう: つけてしまった. ～ておいて is a request."}
      ]
    },
    {
      id:"e3u6-cp09",
      lesson:"e3u6-l13",
      level:3,
      q:"It might rain this afternoon. Toby advises Rodrigo to take an umbrella. Which sentence says this?",
      options:[
        {
          t:"「[午後]{ごご}は[雨]{あめ}が[降]{ふ}るかもしれないから、[傘]{かさ}を[持]{も}っていったほうがいいよ。」",
          ok:true,
          why:"～かもしれない gives the possibility, and ～たほうがいい gives the advice: “You’d better take an umbrella.”"
        },
        {
          t:"「[午後]{ごご}は[雨]{あめ}が[降]{ふ}るかもしれないから、[傘]{かさ}を[持]{も}っていかなくてもいいよ。」",
          why:"～なくてもいい means “you don’t have to”: no need to take one. That is the opposite advice."
        },
        {
          t:"「[午後]{ごご}は[雨]{あめ}が[降]{ふ}ったかもしれないから、[傘]{かさ}を[持]{も}っていったほうがいいよ。」",
          why:"[降]{ふ}ったかもしれない is a guess about the past (“it may have rained”). The rain is still to come."
        },
        {
          t:"「[午後]{ごご}は[雨]{あめ}が[降]{ふ}るでしょうかもしれないから、[傘]{かさ}を[持]{も}っていったほうがいいよ。」",
          why:"でしょう and かもしれない are two separate guesses. You can’t stack them."
        }
      ]
    },
    {
      id:"e3u6-cp10",
      lesson:"e3u6-l7",
      level:3,
      q:"Mariya wants to say “I can play the piano” with ～ことができる. Which is correct?",
      options:[
        {t:"「ピアノがひくことができます。」", why:"Inside the こと part, the object keeps its normal を: ピアノをひく."},
        {t:"「ピアノをひけることができます。」", why:"Use the dictionary form before こと. ひける is already the potential, so this says “can” twice."},
        {t:"「ピアノをひくことができます。」", ok:true, why:"Dictionary form + こと + ができる, with を for the object inside the こと part."},
        {t:"「ピアノがひくができます。」", why:"A verb needs こと before ができる. Only a noun can go straight before が: ピアノができます."}
      ]
    },
    {
      id:"e3u6-cp11",
      lesson:"e3u6-l5",
      level:3,
      q:"A city flyer for foreign residents says 「[在留]{ざいりゅう}カードは、いつも[持]{も}っていなければなりません。」 What does it tell Rodrigo?",
      options:[
        {t:"He doesn’t always have to carry the card", why:"“Don’t have to” is ～なくてもいい: [持]{も}っていなくてもいい. ～なければなりません is an obligation."},
        {t:"He must not carry the card with him", why:"“Must not” is ～てはいけない: [持]{も}っていてはいけない. Here the card has to be with him."},
        {
          t:"He must always carry his residence card",
          ok:true,
          why:"Literally “if he isn’t carrying it, it won’t do”: the double negative means he must have the card with him at all times."
        },
        {t:"He may carry the card if he likes", why:"Permission is ～てもいい: [持]{も}っていてもいい. ～なければなりません is stronger: he has no choice."}
      ]
    },
    {
      id:"e3u6-cp12",
      lesson:"e3u6-l11",
      level:3,
      q:"Fumiko made dinner for Toby. Talking to his professor, Toby wants to show respect to Fumiko. Which ending fits? 「ふみこさんが[晩]{ばん}ご[飯]{はん}を[作]{つく}って＿＿。」",
      options:[
        {t:"いただきました", why:"いただく is humble receiving, used with に: ふみこさんに[作]{つく}っていただきました. With が, use くださる."},
        {t:"さしあげました", why:"さしあげる goes away from the speaker, to someone above you. The dinner came to Toby."},
        {t:"くださいました", ok:true, why:"くださる is the respectful くれる: Fumiko (が) did it for Toby, and he raises her."},
        {t:"くれました", why:"くれる has the right direction, but it is the plain verb. To show respect, use くださいました."}
      ]
    }
  ],
  codex:[
    {
      id:"potential-form",
      title:"The potential form (can do)",
      aka:["potential", "kanou-kei", "can", "～れる", "～られる", "～える", "できる", "～ことができる", "ra-nuki"],
      tags:["japanese", "grammar", "n4", "verbs"],
      summary:"The verb form for “can”: [書]{か}ける, [食]{た}べられる, できる, [来]{こ}られる; with ～ことができる as a more formal alternative.",
      levels:{
        starter:[
          "The **potential form** turns a verb into “can do it”. [話]{はな}す (speak) becomes 話せる (can speak); [食]{た}べる (eat) becomes 食べられる (can eat).",
          "It covers ability (イエンさんは[漢字]{かんじ}が[読]{よ}めます, Yến can read kanji) and possibility (この[店]{みせ}ではカードが[使]{つか}えます, you can use a card in this store).",
          "How you build it depends on the verb group. Godan verbs move their last kana to the え row and add る: [書]{か}く → 書ける, [行]{い}く → 行ける. Ichidan verbs swap る for られる: [見]{み}る → 見られる. する becomes できる, and [来]{く}る becomes [来]{こ}られる.",
          "Every potential verb then behaves like an ichidan verb: 書けます, 書けません, 書けない, 書けた.",
          "There is a second way to say “can”: dictionary form + ことができる, as in [漢字]{かんじ}を書くことができます. It means the same and sounds a little more formal."
        ],
        builder:[
          {
            table:[
              ["Verb", "Rule", "Examples"],
              ["godan", "last kana → え row + る", "[書]{か}ける, [泳]{およ}げる, [話]{はな}せる, [待]{ま}てる, [遊]{あそ}べる, [読]{よ}める, [帰]{かえ}れる, [買]{か}える"],
              ["ichidan", "る → られる", "[食]{た}べられる, [見]{み}られる, [起]{お}きられる"],
              ["する", "→ できる", "[勉強]{べんきょう}できる; noun + ができる"],
              ["[来]{く}る", "→ [来]{こ}られる", "read こられる"]
            ]
          },
          "**Particles.** The thing you can do is often marked with が: [日本語]{にほんご}が話せます. を is also widely used, especially in speech; textbooks usually teach が. Other particles stay as they are: [一人]{ひとり}で[行]{い}けます.",
          "**～ことができる** uses the dictionary form, and keeps を inside: [漢字]{かんじ}を書くことができます. It is common in notices and formal writing (～ことができません, “is not permitted”). With nouns, use noun + ができる: [運転]{うんてん}ができます, テニスができます.",
          "**ら[抜]{ぬ}き[言葉]{ことば}.** In speech, many people say 見れる, 食べれる, [来]{こ}れる for 見られる, 食べられる, [来]{こ}られる. These are common in conversation; writing and tests use the full forms. Godan potentials like [帰]{かえ}れる are standard, not ら[抜]{ぬ}き.",
          "**Perception verbs.** 見える and [聞]{き}こえる mean “be visible” and “be audible”: what reaches your eyes and ears by itself. 見られる and 聞ける mean you are able to watch or listen because the situation allows it.",
          "**No potential.** [分]{わ}かる (understand) already includes “can”, so it isn’t made potential: 日本語が分かります."
        ],
        pro:[
          "**Grammar terms.** Japanese school grammar calls godan potentials [可能動詞]{かのうどうし} (potential verbs): [五段]{ごだん} verbs turned into [下一段]{しもいちだん} (ichidan) verbs, such as [書]{か}く → 書ける and [打]{う}つ → [打]{う}てる. The ichidan and [来]{く}る forms use the auxiliary ～られる.",
          "**History.** Potential verbs appeared in the Muromachi period and gradually replaced the older pattern with the auxiliary ～れる ([行]{い}かれる for “can go”); they became common only in modern Japanese. 行かれる survives, but it can also be passive, honorific or spontaneous, while 行ける means only “can go”.",
          "**ら[抜]{ぬ}き and ambiguity.** For ichidan verbs, ～られる is also the passive and an honorific: [食]{た}べられる can mean “can eat”, “is eaten” or (honorific) “eats”. ら[抜]{ぬ}き forms such as 食べれる occur only with the potential meaning, so they separate “can” from the other meanings; linguists often point to this when explaining why the change has spread. Standard writing still uses ～られる.",
          "**できる.** As a verb, できる also means “be ready”, “be made” and “be good at”: [勉強]{べんきょう}ができる usually means “is a good student”, while [勉強]{べんきょう}できる means “is able to study (now, here)”.",
          "**Forms to watch.** Potential verbs are rarely used in the command form. ある has no ordinary potential; to say “can exist, is possible”, Japanese uses ありうる or ありえる. Double potentials such as ✗ 書けれる are errors.",
          "**Requests.** The potential of もらう and いただく makes polite requests: ～てもらえませんか, ～ていただけませんか (see {{giving-and-receiving}})."
        ]
      },
      related:["verb-groups", "te-form", "volitional-form", "giving-and-receiving", "written-vs-spoken-japanese", "passive-form"],
      sources:[
        {t:"Tae Kim’s Guide to Learning Japanese: Potential Form", url:"https://guidetojapanese.org/learn/grammar/potential"},
        {t:"可能動詞 (Japanese Wikipedia): formation, history and ら抜き言葉", url:"https://ja.wikipedia.org/wiki/可能動詞"}
      ],
      checked:"2026-11"
    },
    {
      id:"volitional-form",
      title:"The volitional form and つもり",
      aka:["volitional", "ikou-kei", "let's", "～よう", "～おう", "～ようとおもう", "tsumori", "yotei"],
      tags:["japanese", "grammar", "n4", "verbs"],
      summary:"The casual form for “let’s”, “shall I?” and “I’ll” ([行]{い}こう, [食]{た}べよう), and talking about intentions with ～ようと[思]{おも}う, つもり and [予定]{よてい}.",
      levels:{
        starter:[
          "The **volitional form** is the casual version of ～ましょう. It shows your will: what you suggest, offer or decide to do: [行]{い}こう (let’s go), [食]{た}べよう (let’s eat).",
          "It has three jobs. To a friend, it suggests: [一緒]{いっしょ}に[帰]{かえ}ろう (let’s go home together). With か, it offers: [持]{も}とうか (shall I carry it?). Said to yourself, it decides: そろそろ[寝]{ね}よう (I think I’ll go to bed now).",
          "Godan verbs move their last kana to the お row and add う: [書]{か}く → 書こう, [待]{ま}つ → [待]{ま}とう, [帰]{かえ}る → [帰]{かえ}ろう. Ichidan verbs swap る for よう: [見]{み}る → 見よう. する becomes しよう, and [来]{く}る becomes [来]{こ}よう.",
          "To tell people about your plans, add と[思]{おも}います: [来年]{らいねん}、[日本]{にほん}へ行こうと[思]{おも}います (I’m thinking of going to Japan next year). For a firmer plan, use つもり: 行くつもりです (I intend to go)."
        ],
        builder:[
          {
            table:[
              ["Verb", "Volitional", "Polite equivalent"],
              ["[書]{か}く (godan)", "書こう", "書きましょう"],
              ["[買]{か}う (godan)", "[買]{か}おう", "[買]{か}いましょう"],
              ["[食]{た}べる (ichidan)", "食べよう", "食べましょう"],
              ["する", "しよう", "しましょう"],
              ["[来]{く}る", "[来]{こ}よう", "[来]{き}ましょう"]
            ]
          },
          "**Casual and polite.** Friends say [行]{い}こう, 行こうよ, [手伝]{てつだ}おうか and 行かない？. With teachers, bosses and new people, use ～ましょう, ～ましょうか and ～ませんか.",
          "**～ようと[思]{おも}う.** ～ようと[思]{おも}います states an intention now; ～ようと[思]{おも}っています is an intention held for a while, and is required for other people: あおいさんは[車]{くるま}を[買]{か}おうと[思]{おも}っています. Don’t confuse it with 行くと[思]{おも}います, “I think (someone) will go”.",
          "**つもり** follows the dictionary form or the ない-form: 行くつもりです, 行かないつもりです. ～つもりはありません (“no intention of”) is stronger. The past ～つもりでした often means a plan that didn’t happen.",
          "**[予定]{よてい}** is for arrangements and schedules: [電車]{でんしゃ}は[三時]{さんじ}に[着]{つ}く[予定]{よてい}です. Only people have つもり.",
          "**A rough scale**, from least to most fixed: ～たい (wish), ～ようと[思]{おも}っている (intention), つもり (firm plan) and [予定]{よてい} (arranged). The middle two overlap a lot."
        ],
        pro:[
          "**Grammar terms.** The volitional form is called [意向形]{いこうけい} in many textbooks for learners. In Japanese school grammar it is analyzed as a stem plus the auxiliary う or よう, which in older Japanese also expressed conjecture. That older meaning survives in written phrases and in だろう, which comes from であろう (である + う).",
          "**The negative volitional.** Formal and literary Japanese has ～まい: [二度]{にど}と[行]{い}くまい (I will never go again). Everyday speech uses other patterns, such as 行くのはやめよう or もう行かない.",
          "**～ようか and ～ようかな.** In self-talk, the volitional + か or かな wonders aloud: どうしようか (what shall I do?), [帰]{かえ}ろうかな (maybe I’ll go home).",
          "**～ようとする** means “try to, attempt” (Unit 6, Lesson 13) and, at N3, “be about to”: [出]{で}かけようとしたとき、[電話]{でんわ}が[鳴]{な}った (Just as I was about to go out, the phone rang).",
          "**More on つもり.** After a past or ～ている form, つもり means “believe that one has done or is doing”: [鍵]{かぎ}をかけたつもりでした (I thought I had locked it). With a noun it takes の: [冗談]{じょうだん}のつもりで[言]{い}いました (I meant it as a joke).",
          "**Politeness.** Many teachers advise against asking a superior 「～つもりですか」 directly, because questioning their intentions can sound blunt; ～ますか or ～[予定]{よてい}ですか is safer. The polite volitional ～ましょう is a ます form; でしょう is not its partner, but the polite form of だろう (conjecture)."
        ]
      },
      related:["masu-verbs", "potential-form", "conditionals-to-ba-tara-nara", "casual-conversation", "quoting-to-iu"],
      sources:[
        {
          t:"Tae Kim’s Guide to Learning Japanese: Desire and Suggestions (the volitional form, casual and polite)",
          url:"https://www.guidetojapanese.org/learn/grammar/desire"
        }
      ],
      checked:"2026-11"
    },
    {
      id:"conditionals-to-ba-tara-nara",
      title:"Conditionals: と, ば, たら and なら",
      aka:["conditionals", "if", "when", "～と", "～ば", "～たら", "～なら", "もし", "jouken"],
      tags:["japanese", "grammar", "n4"],
      summary:"The four ways to say “if” or “when”: と (natural results), ば (the condition), たら (if and once), なら (if that’s the case); their limits, their overlaps and a guide for choosing.",
      levels:{
        starter:[
          "Japanese has four common ways to say “if” or “when”, and they overlap a lot.",
          "**と**: whenever X, Y follows naturally. このボタンを[押]{お}すと、ドアが[開]{あ}きます (When you press this button, the door opens).",
          "**ば**: if X is true, Y. The focus is on the condition. [急]{いそ}げば、[間]{ま}に[合]{あ}います (If you hurry, you’ll make it).",
          "**たら**: if or once X has happened, Y. [雨]{あめ}だったら、[行]{い}きません (If it rains, I won’t go). [家]{いえ}に[着]{つ}いたら、[電話]{でんわ}します (I’ll call when I get home).",
          "**なら**: if (it is the case that) X. It takes up a topic or what someone has just said: [大阪]{おおさか}へ行くなら、[新幹線]{しんかんせん}が[便利]{べんり}ですよ (If you’re going to Osaka, the bullet train is convenient).",
          "Two limits matter most: no requests or plans after と, and なら when the result must happen first. When unsure in conversation, たら is the safest choice."
        ],
        builder:[
          {
            table:[
              ["Form", "Verbs", "Adjectives and nouns"],
              ["と", "[行]{い}くと, 行かないと", "[寒]{さむ}いと; [雨]{あめ}だと, [静]{しず}かだと"],
              ["ば", "行けば, [食]{た}べれば, すれば, [来]{く}れば, 行かなければ", "[高]{たか}ければ, よければ; [学生]{がくせい}なら (であれば)"],
              ["たら", "行ったら, 食べたら, したら, [来]{き}たら", "高かったら, よかったら; 雨だったら"],
              ["なら", "行くなら, 行ったなら", "高いなら; 学生なら, [静]{しず}かなら"]
            ]
          },
          "**Limits.** After と, the result can’t be a request, invitation, offer or plan. After ば, the same is usually true when the condition is an action and the same person does both ([着]{つ}けば, 行けば); with a state (あれば, よければ, なければ) a request is fine. たら has no such limit. With たら the condition comes first; with なら the result can come first: [旅行]{りょこう}に[行]{い}くなら、ガイドブックを[買]{か}います (buy before going).",
          "**Past events.** “When I did X, I found Y” uses たら or と: [家]{いえ}に[帰]{かえ}ったら／[帰]{かえ}ると、[荷物]{にもつ}が[届]{とど}いていました.",
          "**Overlaps.** General truths accept と, ば and たら ([春]{はる}になると／なれば／なったら). Advice questions accept ば and たら, and often と (どうすればいい？ どうしたらいい？ どうするといい？). A state plus a request accepts ば, たら and なら.",
          "**Choosing.** Ask in order. (1) Are you taking up a topic or the other person’s words, or must the result come first? Use なら. (2) Is it “once”? Use たら. (3) Does a request or plan follow? Use たら, or ば after a state. (4) Does the result always follow? Use と. (5) Is it a past discovery? Use たら or と. (6) Still unsure? Use たら."
        ],
        pro:[
          "**Where the forms come from.** ば attaches to the form school grammar calls the [仮定形]{かていけい}, which descends from the classical [已然形]{いぜんけい}. In Classical Japanese, [已然形]{いぜんけい} + ば meant “because” or “when”, and the [未然形]{みぜんけい} + ば meant “if”; modern ば took over the “if” meaning. たら comes from たらば (the old auxiliary たり), and なら from ならば (the copula なり). ならば and たらば survive as formal variants.",
          "**Describing the differences.** Grammars agree on the limits above but describe the core meanings in different words. Tae Kim, for example, says ば “focuses on the conditional part” and たら “focuses on what happens after the condition”. Corpus work finds that なら is used most for hypothetical conditions and, with nouns, often as a topic marker (“if it’s X…”) (Nara 2020).",
          "**Counterfactuals and regret.** ～ばよかった and ～たらよかった (I should have…), ～ば／～たら…のに (if only…): もっと[早]{はや}く[出]{で}れば[間]{ま}に[合]{あ}ったのに.",
          "**Patterns built on conditionals.** ～ばいい／～たらいい／～といい (you should, it would be good to), ～たらどうですか (how about…?), ～ないと (warning: [早]{はや}くしないと[遅]{おく}れるよ; also “must”, see {{must-and-dont-have-to}}), ～ば～ほど (N3: the more…, the more…: [練習]{れんしゅう}すればするほど[上手]{じょうず}になる), and casual ～んだったら for なら.",
          "**Narrative と.** In stories, ～と、～た moves the action on: [部屋]{へや}に[入]{はい}ると、[電話]{でんわ}が[鳴]{な}った (As I entered the room, the phone rang). This is common in novels and less common in conversation, where たら is preferred.",
          "**Limits are about the main clause.** The restriction on ば depends on whether the condition is an action or a state, and grammars describe extra factors (such as whether the two clauses share a subject). Learners rarely need these details: たら avoids the problem."
        ]
      },
      related:["potential-form", "volitional-form", "must-and-dont-have-to", "nai-and-ta-forms", "plain-form-grammar"],
      sources:[
        {
          t:"Tae Kim’s Guide to Learning Japanese: How to say “if” in Japanese (と, なら, ば, たら, もし)",
          url:"https://guidetojapanese.org/learn/grammar/conditionals"
        },
        {
          t:"奈良夕里枝 (2020) 「日本語教育の現場における条件表現ナラの効果的な提示のしかた」『人文』19 (university repository PDF)",
          url:"https://glim-re.repo.nii.ac.jp/record/4891/files/jinbun_19_39_52.pdf"
        }
      ],
      checked:"2026-11"
    },
    {
      id:"giving-and-receiving",
      title:"Giving and receiving: あげる, くれる, もらう",
      aka:["giving", "receiving", "ageru", "kureru", "morau", "jujuhyougen", "～てあげる", "～てくれる", "～てもらう", "くださる", "いただく", "さしあげる", "やる"],
      tags:["japanese", "grammar", "n4", "verbs"],
      summary:"Three verbs for giving and receiving, chosen by direction and point of view, with their polite forms and their ～て forms for favors.",
      levels:{
        starter:[
          "English has one verb, “give”. Japanese chooses by direction.",
          "**あげる**: you (or your side) give to someone else, or one person gives to another: [私]{わたし}はトビーさんに[本]{ほん}をあげました.",
          "**くれる**: someone gives to you or to someone on your side, such as your family: [友達]{ともだち}が本をくれました (my friend gave me a book).",
          "**もらう**: receive. The receiver is the subject, and the giver takes に or から: [私]{わたし}は[友達]{ともだち}に本をもらいました.",
          "The same verbs follow a て-form to describe favors: [妹]{いもうと}に本を[読]{よ}んであげました (I read a book to my sister), [母]{はは}が[弁当]{べんとう}を[作]{つく}ってくれました (my mother made me lunch), まりやさんに[写真]{しゃしん}をとってもらいました (I had Mariya take my photo). ～てくれる and ～てもらう also show you are grateful."
        ],
        builder:[
          {
            table:[
              ["Verb", "Subject", "Direction", "Polite"],
              ["あげる", "giver", "away from me, or between others", "さしあげる"],
              ["くれる", "giver", "to me or my side", "くださる"],
              ["もらう", "receiver", "from anyone (giver に or から)", "いただく"]
            ]
          },
          "**My side.** Your family, and often your own group when you speak to outsiders, count as “your side” (ウチ). Gifts coming to them take くれる: [隣]{となり}の[人]{ひと}が[弟]{おとうと}にお[菓子]{かし}をくれました. Gifts you give them still take あげる.",
          "**Particles.** The giver takes は or が, the receiver に, and the thing を. With もらう, the giver is に or から; from an organization, から is the usual choice: [会社]{かいしゃ}からボーナスをもらいました.",
          "**Polite forms.** さしあげる and いただく are humble ([謙譲語]{けんじょうご}); くださる is respectful ([尊敬語]{そんけいご}), with the irregular ます-form くださいます. やる is used for animals and plants (and casually for younger family); many people use あげる there too.",
          "**Favors.** With ～てもらう, the helper takes に. With ～てあげる, the person keeps the verb’s own particle ([友達]{ともだち}を[手伝]{てつだ}う, [妹]{いもうと}に[読]{よ}む); verbs that hand something over can add に ([妹]{いもうと}に[本]{ほん}を[買]{か}ってあげる); otherwise use の ([友達]{ともだち}の[荷物]{にもつ}を[持]{も}ってあげる).",
          "**Requests**, from casual to very polite: ～てくれない？, ～てくれませんか, ～てもらえませんか, ～てくださいませんか or ～ていただけませんか.",
          "**Offering help.** Say [持]{も}ちましょうか, not [持]{も}ってあげましょうか, which stresses the favor."
        ],
        pro:[
          "**Point of view.** Linguists group these as the three series of [授受表現]{じゅじゅひょうげん}: もらう, くれる and あげる. With もらう the subject is the receiver, and the speaker’s point of view is with the receiver. With くれる the subject is the giver, but the point of view is with the receiver, who must be on the speaker’s side (ウチ), so the giver must be outside it. With あげる the subject is the giver, the point of view is neutral or with the giver, and the receiver can’t be closer to the speaker than the giver is (Inaguma 2004). This is why ✗ [友達]{ともだち}が[私]{わたし}にあげた and ✗ [私]{わたし}が[友達]{ともだち}にくれた are impossible.",
          "**Difficulty.** An earlier error study cited by Inaguma (2004) (Sakamoto and Okada 1996) found that learners acquire あげる first, then もらう, then くれる. Inaguma’s own study of Korean-speaking learners found that ～てもらう and ～ていただく took especially long to acquire, and found no significant difference between もらう and くれる. Mistakes here are normal for a long time.",
          "**～てあげる to the listener.** Inaguma (2004) notes that ～てあげる is not normally used toward the person you are talking to unless you are close, and cites Horiguchi (1983), who found that learners’ overuse of ～てあげる often sounds pushy. For superiors, humble forms such as お[持]{も}ちしましょうか are used (see {{polite-speech-basics}}).",
          "**Honorific favors.** ～てくださる and ～ていただく describe favors from superiors: [先生]{せんせい}が[推薦状]{すいせんじょう}を[書]{か}いてくださいました / 先生に[推薦状]{すいせんじょう}を書いていただきました (The teacher wrote me a recommendation). ください itself is the command form of くださる.",
          "**Causative + いただく.** You will hear ～させていただきます (“allow me to…”) everywhere in business Japanese. It combines the causative (Unit 7) with いただく, and style guides debate when it is overused."
        ]
      },
      related:["polite-speech-basics", "keigo-system", "te-form", "requests-and-permission", "potential-form"],
      sources:[
        {
          t:"Tae Kim’s Guide to Learning Japanese: Giving and Receiving (あげる, くれる, もらう, やる, favors and requests)",
          url:"https://guidetojapanese.org/learn/grammar/favors"
        },
        {
          t:"稲熊美保 (2004) 「韓国人日本語学習者の授受表現の習得について」『国際開発研究フォーラム』26, Nagoya University repository",
          url:"https://nagoya.repo.nii.ac.jp/record/4712/files/02.pdf"
        }
      ],
      checked:"2026-11"
    },
    {
      id:"te-shimau-te-oku",
      title:"～てしまう and ～ておく",
      aka:["te-shimau", "te-oku", "～ちゃう", "～じゃう", "～とく", "～どく", "shimau", "oku"],
      tags:["japanese", "grammar", "n4", "verbs"],
      summary:"Two て-form helpers: ～てしまう (finished completely, or regret) and ～ておく (done in advance, or left as it is), with their casual forms ～ちゃう and ～とく.",
      levels:{
        starter:[
          "**～てしまう** is the て-form plus しまう (put away). It has two meanings, often at once.",
          "Finished completely: [宿題]{しゅくだい}はもうやってしまいました (I’ve already finished my homework).",
          "Regret, or something that happened without meaning to: [傘]{かさ}を[忘]{わす}れてしまいました (I left my umbrella behind, oops).",
          "In casual speech it shortens to ～ちゃう (～じゃう after で): [食]{た}べちゃった, [飲]{の}んじゃった.",
          "**～ておく** is the て-form plus おく (put). It means doing something now so that it is ready later: [旅行]{りょこう}の[前]{まえ}に、ホテルを[予約]{よやく}しておきます (I’ll book the hotel before the trip). It can also mean leaving something as it is: [窓]{まど}を[開]{あ}けておいてください (Please leave the window open).",
          "In casual speech it shortens to ～とく (～どく after で): [買]{か}っとく, [読]{よ}んどく."
        ],
        builder:[
          {
            table:[
              ["Pattern", "Meaning", "Casual", "Example"],
              ["～てしまう", "finish completely", "～ちゃう or ～じゃう", "[全部]{ぜんぶ}[読]{よ}んでしまった。"],
              ["～てしまう", "regret, accident", "～ちゃう or ～じゃう", "[財布]{さいふ}を[落]{お}としちゃった。"],
              ["～ておく", "do in advance", "～とく or ～どく", "[飲]{の}み[物]{もの}を[冷]{ひ}やしておく。"],
              ["～ておく", "leave as it is", "～とく or ～どく", "そのままにしておいて。"]
            ]
          },
          "**Conjugation.** Only the helper changes. しまう is a godan verb in う (しまいます, しまった, しまおう); おく is a godan verb in く (おきます, おいて, おいた). The casual ～ちゃう and ～とく conjugate the same way: [食]{た}べちゃった, 食べちゃおう; [買]{か}っといて, [買]{か}っとかない.",
          "**Writing.** ～てしまう and ～ておく are fine in polite speech and writing. Their contractions are casual: write 読んでおいてください, not 読んどいてください, in a work email.",
          "**Choosing.** Both often translate as English “have done”. ～ておく looks ahead: it is done so that something is ready. ～てしまう looks at the action being over, often with regret.",
          "**Apologies.** ～てしまって is common in apologies: [遅]{おそ}くなってしまって、すみません (Sorry I’m late)."
        ],
        pro:[
          "**Meaning.** The main verb しまう means “put away, finish”. As a helper it marks completion, and from there the sense of something irreversible and regrettable. Tae Kim presents “unintended action” as the main meaning and “finish completely” as a separate one; most learner grammars present both together, as in this unit.",
          "**Rough forms.** ～ちまう and ～じまう are even more colloquial contractions of ～てしまう. Tae Kim says they call up the image of a rough, coarse speaker; learners should recognize them, not use them.",
          "**Deliberately not doing.** ～ないでおく means choosing not to do something for now: [彼]{かれ}には[言]{い}わないでおこう (Let’s not tell him yet).",
          "**～ておく, ～てある and ～ている.** ～ておく is the purposeful action (someone does it, for later). ～てある describes the resulting state of a transitive verb’s action, often prepared for later: [窓]{まど}が[開]{あ}けてある (Unit 7, [[te-aru]]). ～ている with an intransitive verb describes a state with no implied doer: [窓]{まど}が[開]{あ}いている. See {{transitive-intransitive}}.",
          "**Spoken sounds.** In fast speech, ～ておく after a verb in で gives ～どく: [読]{よ}んでおく → 読んどく; ～てしまう after で gives ～じゃう: [死]{し}んでしまう → [死]{し}んじゃう."
        ]
      },
      related:["te-form", "must-and-dont-have-to", "casual-conversation", "transitive-intransitive"],
      sources:[
        {
          t:"Tae Kim’s Guide to Learning Japanese: Unintended Actions (～てしまう, ～ちゃう/～じゃう, ～ちまう)",
          url:"https://guidetojapanese.org/learn/grammar/unintended"
        },
        {
          t:"Tae Kim’s Guide: Other uses of the te-form (～ておく as preparation for the future, ～とく, ～てある)",
          url:"https://guidetojapanese.org/learn/grammar/teform"
        }
      ],
      checked:"2026-11"
    },
    {
      id:"must-and-dont-have-to",
      title:"Must and don’t have to",
      aka:["must", "have to", "obligation", "～なければならない", "～なければいけない", "～なくてはいけない", "～ないといけない", "～なきゃ", "～なくちゃ", "～なくてもいい"],
      tags:["japanese", "grammar", "n4"],
      summary:"Saying “must” (～なければなりません, ～なくてはいけません, ～ないと, ～なきゃ) and “don’t have to” (～なくてもいいです), and keeping them apart from “may” and “must not”.",
      levels:{
        starter:[
          "Japanese says “must” with a double negative: “if you don’t do it, it won’t do”. [行]{い}かなければなりません (I must go) is 行かな(い) (not go) + ければ (if) + なりません (it won’t do).",
          "To build it, drop い from the ない-form and add ければ, then なりません or いけません: [食]{た}べない → 食べなければなりません.",
          "In casual speech, friends say ～なきゃ, ～なくちゃ or ～ないと: もう[帰]{かえ}らなきゃ (I have to go home now).",
          "“Don’t have to” is ～なくてもいいです (“even not doing it is fine”): [名前]{なまえ}は[書]{か}かなくてもいいです (You don’t have to write your name).",
          "Don’t confuse it with “must not”, ～てはいけません: ここで[写真]{しゃしん}をとってはいけません (You must not take photos here)."
        ],
        builder:[
          {
            table:[
              ["Form", "Style"],
              ["～なければなりません", "formal; rules, notices, writing"],
              ["～なければいけません", "polite; very common in speech"],
              ["～なくてはいけません / なりません", "polite; common"],
              ["～ないといけません", "polite; spoken"],
              ["～なきゃ, ～なくちゃ, ～ないと", "casual"]
            ]
          },
          "**ならない or いけない?** Some textbooks link ならない with general rules and duties and いけない with one person’s situation; in everyday speech the two are largely interchangeable.",
          "**Irregular verbs.** する → しなければ; [来]{く}る → [来]{こ}なければ (read こなければ).",
          "**Don’t have to.** ～なくてもいいです, ～なくても[大丈夫]{だいじょうぶ}です, ～なくてもかまいません (a little more formal); casual ～なくていい. It is the usual “no” answer to ～なければなりませんか.",
          "**The square.** Four patterns combine doing or not doing with OK or not OK: ～てもいい (may), ～てはいけない (must not), ～なければならない (must) and ～なくてもいい (don’t have to).",
          "**Adjectives and nouns** follow the same pattern: [静]{しず}かでなければなりません (must be quiet), [学生]{がくせい}でなければなりません (must be a student), [新]{あたら}しくなくてもいいです (doesn’t have to be new)."
        ],
        pro:[
          "**Inside the forms.** ～なければならない is the ば-form of ない + the negative of なる (“it doesn’t come out right”). ～なくてはいけない is the て-form of ない + は + いけない (“not doing is no good”). ～なきゃ contracts ～なければ, and ～なくちゃ contracts ～なくては; in speech the ending (いけない, ならない) is often dropped.",
          "**Formal and literary.** ～ねばならない (～ねばならぬ) is a literary form of ～なければならない, still found in speeches and serious writing. ～なければならない is the normal form in rules, contracts and reports.",
          "**Related patterns at higher levels.** ～べきだ (N3, “should”), ～ざるを[得]{え}ない (N2, “have no choice but to”), ～[必要]{ひつよう}はない (“there is no need to”), and なくてはならない as “indispensable”: なくてはならない[存在]{そんざい} (something you couldn’t do without).",
          "**～ないと.** It comes from the と conditional (“if you don’t…”). It works as a warning, [早]{はや}くしないと[遅]{おく}れるよ (If you don’t hurry, you’ll be late), and, with いけない understood, as “must”: そろそろ[行]{い}かないと (I’d better get going).",
          "**Don’t have to, variants.** ～ないでもいい exists but is less common than ～なくてもいい. ～なくていい (without も) is frequent in casual speech."
        ]
      },
      related:["requests-and-permission", "conditionals-to-ba-tara-nara", "nai-and-ta-forms", "casual-conversation"],
      sources:[
        {
          t:"Tae Kim’s Guide to Learning Japanese: Expressing “must” or “have to” (linked from the conditionals page)",
          url:"https://guidetojapanese.org/learn/grammar/must"
        },
        {
          t:"Tae Kim’s Guide: How to say “if” in Japanese (the ば-form, including ～なければ)",
          url:"https://guidetojapanese.org/learn/grammar/conditionals"
        }
      ],
      checked:"2026-11"
    },
    {
      id:"guessing-trying-advice",
      title:"Maybe, probably, try, advice: ～かもしれない, ～でしょう, ～てみる and ～たほうがいい",
      aka:[
        "kamoshirenai",
        "かもしれない",
        "かも",
        "maybe",
        "might",
        "deshou",
        "でしょう",
        "darou",
        "だろう",
        "probably",
        "te miru",
        "てみる",
        "try",
        "hou ga ii",
        "ほうがいい",
        "方がいい",
        "had better",
        "should",
        "advice"
      ],
      tags:["japanese", "grammar", "n4"],
      summary:"Two levels of guessing (～かもしれない “maybe”, ～でしょう and ～だろう “probably”), trying something out with ～てみる, and giving advice with ～たほうがいい and ～ないほうがいい.",
      levels:{
        starter:[
          "Four patterns for everyday conversation: two for guessing, one for trying, one for advice.",
          {
            ex:"[明日]{あした}は[雨]{あめ}が[降]{ふ}るかもしれません。\nIt may rain tomorrow.\n\n[明日]{あした}は[晴]{は}れるでしょう。\nIt will probably be sunny tomorrow.\n\n[納豆]{なっとう}を[食]{た}べてみました。\nI tried eating nattō.\n\n[早]{はや}く[寝]{ね}たほうがいいですよ。\nYou’d better go to bed early.",
            label:"Examples"
          },
          {
            list:[
              "**かもしれない**: maybe. Polite かもしれません, casual かも.",
              "**でしょう and だろう**: probably. More sure than かもしれない.",
              "**～てみる**: try something and see. Usually written みる, in hiragana.",
              "**～たほうがいい**: you’d better. For “you’d better not”, use ～ないほうがいい."
            ]
          },
          {key:"Nouns and な-adjectives join かもしれない and でしょう with no だ: 雨かもしれません, [暇]{ひま}でしょう."},
          "Advice with ～たほうがいい is quite strong. With a teacher or a boss, soften it: ～たほうがいいと[思]{おも}います."
        ],
        builder:[
          {h:"Forms"},
          {
            table:[
              ["Pattern", "Built from", "Example"],
              ["～かもしれない", "plain form; nouns and な-adjectives join directly", "[降]{ふ}るかもしれない, [雨]{あめ}かもしれない"],
              ["～でしょう / ～だろう", "plain form; nouns and な-adjectives join directly", "[降]{ふ}るでしょう, [静]{しず}かだろう"],
              ["～てみる", "て-form + みる (ichidan)", "[着]{き}てみる, [着]{き}てみた, [着]{き}てみたい"],
              ["～たほうがいい", "た-form or ない-form + ほうがいい", "[休]{やす}んだほうがいい, [無理]{むり}しないほうがいい"]
            ]
          },
          {h:"How sure?"},
          "A rough scale, from most to least sure: a plain statement (certain), きっと～でしょう, たぶん～でしょう or ～と[思]{おも}います, ～かもしれない, and たぶん～ないでしょう. In conversation, ～と[思]{おも}います is the everyday way to give your own guess; でしょう is typical of forecasts, the news and explanations, and だろう of writing. A bare spoken だろう can sound blunt.",
          {h:"Other jobs of でしょう"},
          "A rising でしょう？ (casual でしょ？) checks that the listener agrees: いい[天気]{てんき}でしょう？ でしょうか softens a question: [駅]{えき}はどこでしょうか. Don’t confuse でしょう with ましょう (let’s).",
          {h:"Try out or try hard?"},
          "～てみる: do it and see ([食]{た}べてみたら、おいしかった). Volitional + とする: attempt, often unsuccessfully ([起]{お}きようとしたけど、[起]{お}きられなかった). ～てみたらどうですか is a gentle suggestion.",
          {h:"Advice"},
          "Use the た-form for the positive, the ない-form for the negative (never ～なかったほうがいい). The dictionary form ([行]{い}くほうがいい) also exists, mainly in general comparisons. Advice is weaker than obligation (～なければならない): the listener decides."
        ],
        pro:[
          "**かもしれない in writing.** In essays, ～かもしれない is a common hedge, and ～[可能性]{かのうせい}がある (there is a possibility that) is a more formal one. Overusing either makes writing sound evasive. The Academic Japanese track covers hedging in more detail ({{hedging-japanese}}).",
          "**だろう in essays.** Academic and journalistic writing uses ～だろう, ～であろう and ～と[考]{かんが}えられる (it is thought that) to present conclusions with care. ～であろう is more formal than ～だろう.",
          "**でしょう with polite verbs.** In very formal speech you may hear ～ますでしょうか, as in [教]{おし}えていただけますでしょうか. It is very common in business emails and widely accepted, though some people feel it is more polite than it needs to be. ～ていただけますか, or a plain form + でしょうか ([教]{おし}えていただけるでしょうか), is always safe.",
          "**The た-form in advice.** Why past? One explanation is that ～たほうがいい pictures the action as already done and judges that outcome. Whatever the history, the pattern is fixed: ～たほうがいい for doing, ～ないほうがいい for not doing.",
          "**～てみる with other helpers.** ～てみる combines freely: ～てみたい (want to try), ～てみてください (please try), ～てみようと[思]{おも}う (I’m thinking of trying). With ～てみたら, a past story often reports a discovery: [開]{あ}けてみたら、[空]{から}だった (When I opened it, it turned out to be empty).",
          "**Other ways to advise.** ～ばいい and ～たらいい (it would be good to…) sound lighter than ～たほうがいい and are common answers to どうすればいいですか: [先生]{せんせい}に[聞]{き}けばいいですよ. ～べきだ (should, must morally) is N3 and much stronger ({{hazu-wake-beki}}).",
          "**Next steps.** Unit 7 adds ways to say **how** you know something: ～そう (it looks like), ～そうだ (I hear), ～ようだ and ～みたい (it seems) and ～らしい (apparently). They combine with the scale of certainty above."
        ]
      },
      related:["conditionals-to-ba-tara-nara", "volitional-form", "must-and-dont-have-to", "appearance-sou-you-rashii", "hedging-japanese"],
      sources:[
        {
          t:"Tae Kim’s Guide to Learning Japanese: Various degrees of certainty (かもしれない, でしょう, だろう)",
          url:"https://guidetojapanese.org/learn/grammar/certainty"
        },
        {
          t:"Tae Kim’s Guide to Learning Japanese: Trying or attempting something (～てみる, ～ようとする)",
          url:"https://guidetojapanese.org/learn/grammar/try"
        },
        {
          t:"The Japan Foundation, いろどり IRODORI Elementary 2: table of contents with grammar points by lesson (PDF)",
          url:"https://www.irodori-online.jpf.go.jp/a2-2/references/contents-list/Z_contents_en.pdf"
        }
      ],
      checked:"2026-11"
    }
  ],
  terms:[
    {
      id:"potential-form",
      term:"Potential form",
      def:"The verb form for “can”: godan verbs move to the え row + る ([書]{か}く → 書ける), ichidan verbs take られる ([食]{た}べる → 食べられる), する → できる, [来]{く}る → [来]{こ}られる. Potential verbs conjugate as ichidan verbs.",
      codex:"potential-form"
    },
    {
      id:"koto-ga-dekiru",
      term:"～ことができる (can)",
      def:"Dictionary form + ことができる: another way to say “can”, a little more formal than the potential form ([漢字]{かんじ}を[書]{か}くことができます). With a noun: [運転]{うんてん}ができます.",
      codex:"potential-form"
    },
    {
      id:"volitional-form",
      term:"Volitional form",
      def:"The casual form for “let’s”, “shall I?” and “I’ll”: godan verbs move to the お row + う ([行]{い}く → 行こう), ichidan verbs take よう ([食]{た}べる → 食べよう), する → しよう, [来]{く}る → [来]{こ}よう. Polite equivalent: ～ましょう.",
      codex:"volitional-form"
    },
    {
      id:"tsumori",
      term:"つもり (intention)",
      def:"A noun meaning “intention”, used after the dictionary form or ない-form: [行]{い}くつもりです (I intend to go), 行かないつもりです (I intend not to go). Firmer than ～ようと[思]{おも}う; for schedules, use [予定]{よてい}.",
      codex:"volitional-form"
    },
    {
      id:"conditional-to",
      term:"Conditional と",
      def:"Non-past plain form + と: whenever X, Y follows naturally or automatically ([押]{お}すと、[開]{あ}きます). The result can’t be a request, invitation or plan.",
      codex:"conditionals-to-ba-tara-nara"
    },
    {
      id:"conditional-ba",
      term:"Conditional ば",
      def:"The ば-form ([行]{い}けば, [食]{た}べれば, [高]{たか}ければ, よければ, 行かなければ): if X (is true), Y, with the focus on the condition. Common in advice: どうすればいいですか.",
      codex:"conditionals-to-ba-tara-nara"
    },
    {
      id:"conditional-tara",
      term:"Conditional たら",
      def:"Plain past + ら ([行]{い}ったら, [雨]{あめ}だったら): if X, or once X has happened, Y. The most flexible conditional; requests and plans can follow it.",
      codex:"conditionals-to-ba-tara-nara"
    },
    {
      id:"conditional-nara",
      term:"Conditional なら",
      def:"Plain form or noun + なら ([行]{い}くなら, [学生]{がくせい}なら): if (it is the case that) X. Takes up a topic or what someone just said; the result can happen before the condition.",
      codex:"conditionals-to-ba-tara-nara"
    },
    {
      id:"ageru",
      term:"あげる (give)",
      def:"To give, away from the speaker or between other people: [私]{わたし}は[友達]{ともだち}に[本]{ほん}をあげました. Never used for things coming to you. Polite: さしあげる. ～てあげる: do a favor for someone.",
      codex:"giving-and-receiving"
    },
    {
      id:"kureru",
      term:"くれる (give to me)",
      def:"To give to the speaker or the speaker’s side (family, own group): [友達]{ともだち}が[本]{ほん}をくれました. Polite: くださる. ～てくれる: someone does a favor for you.",
      codex:"giving-and-receiving"
    },
    {
      id:"morau",
      term:"もらう (receive)",
      def:"To receive; the receiver is the subject and the giver takes に or から: [友達]{ともだち}に[本]{ほん}をもらいました. Polite: いただく. ～てもらう: have someone do something for you.",
      codex:"giving-and-receiving"
    },
    {
      id:"te-shimau",
      term:"～てしまう",
      def:"て-form + しまう: the action is completely finished, or it happened with regret or by accident ([傘]{かさ}を[忘]{わす}れてしまいました). Casual forms: ～ちゃう and ～じゃう.",
      codex:"te-shimau-te-oku"
    },
    {
      id:"te-oku",
      term:"～ておく",
      def:"て-form + おく: do something in advance so it is ready for later ([予約]{よやく}しておきます), or leave something as it is. Casual forms: ～とく and ～どく.",
      codex:"te-shimau-te-oku"
    },
    {
      id:"nakereba-naranai",
      term:"～なければならない (must)",
      def:"“Must”, literally “if you don’t, it won’t do”: [行]{い}かなければなりません. Variants: ～なければいけない, ～なくてはいけない, ～ないといけない; casual ～なきゃ, ～なくちゃ, ～ないと.",
      codex:"must-and-dont-have-to"
    },
    {
      id:"nakute-mo-ii",
      term:"～なくてもいい (don’t have to)",
      def:"“Don’t have to”, literally “even not doing it is fine”: [書]{か}かなくてもいいです. Not the same as “must not” (～てはいけない).",
      codex:"must-and-dont-have-to"
    },
    {
      id:"kamoshirenai",
      term:"～かもしれない (maybe)",
      def:"A plain form + かもしれない (polite かもしれません, casual かも): “it may be…”. Nouns and な-adjectives join directly: [雨]{あめ}かもしれません. Also used to soften a statement.",
      codex:"guessing-trying-advice"
    },
    {
      id:"deshou-darou",
      term:"～でしょう and ～だろう (probably)",
      def:"A plain form + でしょう (polite) or だろう (plain): “probably”. Nouns and な-adjectives join directly: [雨]{あめ}でしょう. A rising でしょう？ checks agreement; でしょうか is a softer ですか.",
      codex:"guessing-trying-advice"
    },
    {
      id:"te-miru",
      term:"～てみる (try and see)",
      def:"The て-form + みる: do something to see what it’s like or what happens. [食]{た}べてみる (try eating). Usually written in hiragana (a spelling convention). For “try hard, attempt”, use the volitional + とする.",
      codex:"guessing-trying-advice"
    },
    {
      id:"hou-ga-ii",
      term:"～たほうがいい (you’d better)",
      def:"The た-form + ほうがいい gives advice: [休]{やす}んだほうがいい. The negative uses the ない-form: [行]{い}かないほうがいい. Soften it for people above you with ～と[思]{おも}います.",
      codex:"guessing-trying-advice"
    }
  ],
  bank:[
    {
      id:"e3u6-q01",
      lesson:"e3u6-l1",
      level:1,
      q:"What is the potential form of [待]{ま}つ (wait)?",
      options:[
        {t:"[待]{ま}てる", ok:true, why:"Godan: つ moves to the え row (て) and る is added."},
        {t:"[待]{ま}たれる", why:"This is the passive (“be waited for”). The potential is え row + る: [待]{ま}てる."},
        {t:"[待]{ま}ちられる", why:"られる is for ichidan verbs, and it doesn’t attach to the ます stem. [待]{ま}つ is godan: [待]{ま}てる."},
        {t:"[待]{ま}つられる", why:"られる replaces the る of ichidan verbs; it isn’t added to a godan verb’s dictionary form."}
      ]
    },
    {
      id:"e3u6-q02",
      lesson:"e3u6-l1",
      level:1,
      q:"Which is the standard potential form of [来]{く}る (come), as used in textbooks and writing?",
      options:[
        {t:"こられる", ok:true, why:"[来]{こ}られる, read こられる, is the standard potential of the irregular verb [来]{く}る."},
        {t:"これる", why:"This is the ら[抜]{ぬ}き form, very common in speech but not used in careful writing or tests."},
        {t:"きられる", why:"[来]{く}る uses こ, not き, in its potential form."},
        {t:"くれる", why:"くれる is a different verb (“give to me”), not a form of [来]{く}る."}
      ]
    },
    {
      id:"e3u6-q03",
      lesson:"e3u6-l1",
      level:2,
      q:"Sōta has an egg allergy. How does he say “I can’t eat eggs”?",
      options:[
        {t:"[卵]{たまご}は[食]{た}べられません。", ok:true, why:"The potential negative of 食べる: he is not able to eat them."},
        {t:"[卵]{たまご}は[食]{た}べません。", why:"This means “I don’t eat eggs”, a habit or choice, not an inability."},
        {t:"[卵]{たまご}は[食]{た}べてはいけません。", why:"This is a rule: “You must not eat eggs.” It is not about his own ability."},
        {t:"[卵]{たまご}は[食]{た}べたくないです。", why:"This means “I don’t want to eat eggs”: a wish, not an inability."}
      ]
    },
    {
      id:"e3u6-q04",
      lesson:"e3u6-l7",
      level:2,
      q:"Which of these is a standard potential form, **not** a ら[抜]{ぬ}き form?",
      options:[
        {t:"[帰]{かえ}れる", ok:true, why:"[帰]{かえ}る is godan ([帰]{かえ}ります), so る → れる is the normal rule. Nothing has been dropped."},
        {t:"[見]{み}れる", why:"見る is ichidan, so the standard form is 見られる. 見れる is ら[抜]{ぬ}き."},
        {t:"[起]{お}きれる", why:"[起]{お}きる is ichidan; the standard form is [起]{お}きられる."},
        {t:"[来]{こ}れる", why:"The standard potential of [来]{く}る is [来]{こ}られる; [来]{こ}れる is ら[抜]{ぬ}き."}
      ]
    },
    {
      id:"e3u6-q05",
      lesson:"e3u6-l7",
      level:3,
      q:"Yến is writing a formal report. Which phrase correctly says “we were able to collect the data”?",
      options:[
        {t:"データを[集]{あつ}めることができた", ok:true, why:"Dictionary form + ことができた, with を inside the こと part: correct and suitably formal."},
        {t:"データが[集]{あつ}めれた", why:"[集]{あつ}める is ichidan, so [集]{あつ}めれた is ら[抜]{ぬ}き. A formal report would use [集]{あつ}められた."},
        {t:"データを[集]{あつ}めるができた", why:"A verb needs こと before ができる: [集]{あつ}めることができた."},
        {t:"データを[集]{あつ}められることができた", why:"This says “can” twice. Use either [集]{あつ}められた or [集]{あつ}めることができた."}
      ]
    },
    {
      id:"e3u6-q06",
      lesson:"e3u6-l7",
      level:2,
      q:"How do you say “With this app, you can listen to Japanese radio”?",
      options:[
        {t:"このアプリで[日本]{にほん}のラジオが[聞]{き}けます。", ok:true, why:"聞ける, the potential of 聞く: the app makes listening possible."},
        {
          t:"このアプリで[日本]{にほん}のラジオが[聞]{き}こえます。",
          why:"聞こえる is for sounds that reach your ears by themselves. Here the app makes something possible, so use 聞ける."
        },
        {t:"このアプリで[日本]{にほん}のラジオが[聞]{き}かれます。", why:"聞かれる is the passive of 聞く, not “can listen”."},
        {t:"このアプリで[日本]{にほん}のラジオが[聞]{き}きます。", why:"聞きます is just “listen”, and が doesn’t fit with it. “Can” needs the potential 聞けます."}
      ]
    },
    {
      id:"e3u6-q07",
      lesson:"e3u6-l7",
      level:1,
      q:"How do you say “Toby can drive”?",
      options:[
        {t:"トビーさんは[運転]{うんてん}ができます。", ok:true, why:"Noun + ができる: the potential of する, used straight after a noun."},
        {t:"トビーさんは[運転]{うんてん}がします。", why:"します is “do”, not “can do”, and it doesn’t take が like this."},
        {t:"トビーさんは[運転]{うんてん}がしられます。", why:"There is no such form. The potential of する is できる."},
        {t:"トビーさんは[運転]{うんてん}ができることができます。", why:"This says “can” twice. [運転]{うんてん}ができます is enough."}
      ]
    },
    {
      id:"e3u6-q08",
      lesson:"e3u6-l1",
      level:2,
      q:"How do you say “I couldn’t swim” politely?",
      options:[
        {t:"[泳]{およ}げませんでした。", ok:true, why:"[泳]{およ}げる (potential) conjugates as ichidan: drop る, add ませんでした."},
        {t:"[泳]{およ}がれませんでした。", why:"[泳]{およ}がれる is the passive or honorific form, not the potential."},
        {t:"[泳]{およ}ぎられませんでした。", why:"There is no such form. [泳]{およ}ぐ is godan: [泳]{およ}げる."},
        {t:"[泳]{およ}げるませんでした。", why:"ませんでした replaces る; it isn’t added after it."}
      ]
    },
    {
      id:"e3u6-q09",
      lesson:"e3u6-l7",
      level:3,
      q:"Rodrigo says 「[日本語]{にほんご}が[少]{すこ}し[話]{はな}せます」 to a friend, and writes 「日本語を[少]{すこ}し話すことができます」 in a job application. What is the difference?",
      options:[
        {
          t:"They mean the same; the second sounds a little more formal.",
          ok:true,
          why:"The potential form and ～ことができる both mean “can”; ～ことができる suits formal writing well."
        },
        {
          t:"The first is about ability; the second is about permission.",
          why:"Neither is about permission. Both describe what Rodrigo is able to do."
        },
        {t:"The second is in the past tense.", why:"Both are non-past. The past would be 話せました or 話すことができました."},
        {
          t:"The first is wrong, because potential verbs must take を.",
          why:"が is the particle textbooks usually teach with potential verbs, and を is also used. Both sentences are correct."
        }
      ]
    },
    {
      id:"e3u6-q10",
      lesson:"e3u6-l2",
      level:1,
      q:"What is the volitional form of [飲]{の}む (drink)?",
      options:[
        {t:"[飲]{の}もう", ok:true, why:"Godan: む moves to the お row (も) and う is added."},
        {t:"[飲]{の}みよう", why:"よう is for ichidan verbs, and it doesn’t attach to the ます stem. [飲]{の}む is godan: [飲]{の}もう."},
        {t:"[飲]{の}めよう", why:"め is the え row, used for the potential [飲]{の}める. The volitional uses the お row."},
        {t:"[飲]{の}むよう", why:"よう isn’t added to the dictionary form. For a godan verb, the last kana moves to the お row: [飲]{の}もう."}
      ]
    },
    {
      id:"e3u6-q11",
      lesson:"e3u6-l2",
      level:1,
      q:"What is the volitional form of する?",
      options:[
        {t:"しよう", ok:true, why:"The irregular する becomes しよう."},
        {t:"すろう", why:"する is irregular, not a godan verb, so it doesn’t take the お row + う rule."},
        {t:"しろう", why:"There is no such form. (しろ is the blunt command form of する.)"},
        {t:"できよう", why:"できる is the potential of する. The volitional is しよう."}
      ]
    },
    {
      id:"e3u6-q12",
      lesson:"e3u6-l2",
      level:1,
      q:"What is the polite equivalent of 「[一緒]{いっしょ}に[帰]{かえ}ろう」?",
      options:[
        {t:"[一緒]{いっしょ}に[帰]{かえ}りましょう。", ok:true, why:"～ましょう is the polite “let’s”, matching the casual volitional."},
        {t:"[一緒]{いっしょ}に[帰]{かえ}ろうです。", why:"です can’t follow the volitional form. The polite version is ～ましょう."},
        {t:"[一緒]{いっしょ}に[帰]{かえ}れます。", why:"[帰]{かえ}れます is the potential: “(we) can go home together”."},
        {t:"[一緒]{いっしょ}に[帰]{かえ}りたいです。", why:"This says “I want to go home together”, a wish rather than a suggestion."}
      ]
    },
    {
      id:"e3u6-q13",
      lesson:"e3u6-l2",
      level:2,
      q:"Yến switches off the TV and says to herself: “Right, I’ll study.” What does she say?",
      options:[
        {t:"よし、[勉強]{べんきょう}しよう。", ok:true, why:"The volitional said to yourself is a decision: “I’ll study.”"},
        {t:"よし、[勉強]{べんきょう}できる。", why:"できる is “can study”, a statement of ability, not a decision."},
        {t:"よし、[勉強]{べんきょう}された。", why:"This is a passive past form (“was studied”), not a decision."},
        {t:"よし、[勉強]{べんきょう}すろう。", why:"The volitional of する is しよう, not すろう."}
      ]
    },
    {
      id:"e3u6-q14",
      lesson:"e3u6-l8",
      level:2,
      q:"Which sentence correctly says that your friend Kaito is thinking of changing his part-time job?",
      options:[
        {t:"かいとさんはバイトを[変]{か}えようと[思]{おも}っています。", ok:true, why:"For someone else’s intention, use the volitional + と[思]{おも}っています."},
        {t:"かいとさんはバイトを[変]{か}えようと[思]{おも}います。", why:"～と[思]{おも}います states your own thoughts. For another person, use ～と[思]{おも}っています."},
        {t:"かいとさんはバイトを[変]{か}えろうと[思]{おも}っています。", why:"[変]{か}える (change) is ichidan, so the volitional is [変]{か}えよう."},
        {t:"かいとさんはバイトを[変]{か}えようつもりです。", why:"つもり follows the dictionary form: [変]{か}えるつもりです."}
      ]
    },
    {
      id:"e3u6-q15",
      lesson:"e3u6-l8",
      level:2,
      q:"How do you say “I intend not to eat sweets this month”?",
      options:[
        {t:"[今月]{こんげつ}は[甘]{あま}いものを[食]{た}べないつもりです。", ok:true, why:"ない-form + つもりです: “intend not to”."},
        {t:"[今月]{こんげつ}は[甘]{あま}いものを[食]{た}べようつもりです。", why:"The volitional can’t go before つもり, and this has no negative anyway."},
        {t:"[今月]{こんげつ}は[甘]{あま}いものを[食]{た}べなかったつもりです。", why:"The past before つもり means “I believe I didn’t eat”, not a plan for this month."},
        {t:"[今月]{こんげつ}は[甘]{あま}いものを[食]{た}べないのつもりです。", why:"つもり follows a verb directly, with no の."}
      ]
    },
    {
      id:"e3u6-q16",
      lesson:"e3u6-l8",
      level:2,
      q:"What does 「[来年]{らいねん}、[引]{ひ}っ[越]{こ}そうと[思]{おも}います。」 mean?",
      options:[
        {t:"I’m thinking of moving house next year.", ok:true, why:"Volitional ([引]{ひ}っ[越]{こ}そう) + と[思]{おも}います: the speaker’s intention."},
        {
          t:"I think someone will move house next year.",
          why:"That would be the dictionary form: [引]{ひ}っ[越]{こ}すと[思]{おも}います. The volitional shows the speaker’s own intention."
        },
        {t:"I moved house last year.", why:"The sentence is about next year (来年), and it describes an intention, not a past event."},
        {t:"I can move house next year.", why:"“Can” would need the potential [引]{ひ}っ[越]{こ}せる."}
      ]
    },
    {
      id:"e3u6-q17",
      lesson:"e3u6-l2",
      level:1,
      q:"What is the casual version of 「[一緒]{いっしょ}に[食]{た}べましょう」 (Let’s eat together)?",
      options:[
        {t:"[一緒]{いっしょ}に食べよう。", ok:true, why:"食べる is ichidan: る → よう."},
        {t:"[一緒]{いっしょ}に食べろう。", why:"Ichidan verbs take よう, not ろう: 食べよう."},
        {t:"[一緒]{いっしょ}に食べれる。", why:"This is a ら[抜]{ぬ}き potential (“can eat”), not “let’s eat”."},
        {t:"[一緒]{いっしょ}に食べこう。", why:"The お row + う rule is for godan verbs. 食べる is ichidan: 食べよう."}
      ]
    },
    {
      id:"e3u6-q18",
      lesson:"e3u6-l8",
      level:3,
      q:"A notice says the meeting is scheduled to start at three. Which sentence describes that?",
      options:[
        {t:"[会議]{かいぎ}は[三時]{さんじ}に[始]{はじ}まる[予定]{よてい}です。", ok:true, why:"[予定]{よてい} is for arrangements and schedules."},
        {t:"[会議]{かいぎ}は[三時]{さんじ}に[始]{はじ}まるつもりです。", why:"つもり is a person’s intention. A meeting can’t intend anything."},
        {
          t:"[会議]{かいぎ}は[三時]{さんじ}に[始]{はじ}まろうと[思]{おも}います。",
          why:"This makes the meeting think about starting. Only people have intentions; use [予定]{よてい}."
        },
        {t:"[会議]{かいぎ}は[三時]{さんじ}に[始]{はじ}まりたいです。", why:"～たい is a person’s wish. Use [予定]{よてい} for schedules."}
      ]
    },
    {
      id:"e3u6-q19",
      lesson:"e3u6-l3",
      level:1,
      q:"What is the ば-form of [食]{た}べる (eat)?",
      options:[
        {t:"食べれば", ok:true, why:"Ichidan: る → れば."},
        {t:"食べば", why:"Ichidan verbs keep the れ: 食べれば."},
        {t:"食べるば", why:"ば doesn’t attach to the dictionary form. る becomes れば."},
        {t:"食べられば", why:"There is no such form. (The potential 食べられる would give 食べられれば, “if (you) can eat”.)"}
      ]
    },
    {
      id:"e3u6-q20",
      lesson:"e3u6-l3",
      level:1,
      q:"What is the ば-form of いい (good)?",
      options:[
        {t:"よければ", ok:true, why:"いい changes to よ in its other forms: よければ, よかったら."},
        {t:"いいければ", why:"いい is irregular: it uses よ, as in よくない and よかった."},
        {t:"いいれば", why:"れば is for ichidan verbs. いい is an い-adjective with the irregular stem よ: よければ."},
        {t:"いいなら", why:"いいなら is the なら form (“if, as you say, it’s fine”), not the ば-form."}
      ]
    },
    {
      id:"e3u6-q21",
      lesson:"e3u6-l9",
      level:1,
      q:"How do you say “if you are a student” with a noun conditional?",
      options:[
        {t:"[学生]{がくせい}なら", ok:true, why:"Nouns take なら directly."},
        {t:"[学生]{がくせい}だなら", why:"No だ before なら."},
        {t:"[学生]{がくせい}ければ", why:"ければ is for い-adjectives. Nouns use なら (or, formally, であれば)."},
        {t:"[学生]{がくせい}れば", why:"There is no such form. Nouns use なら."}
      ]
    },
    {
      id:"e3u6-q22",
      lesson:"e3u6-l3",
      level:2,
      q:"Which sentence sounds **unnatural**?",
      options:[
        {t:"[駅]{えき}に[着]{つ}くと、メールしてください。", ok:true, why:"Unnatural: a request can’t follow と. Use [着]{つ}いたら."},
        {t:"[窓]{まど}を[開]{あ}けると、[寒]{さむ}くなりますよ。", why:"Natural: getting cold follows naturally from opening the window."},
        {t:"[右]{みぎ}に[曲]{ま}がると、[病院]{びょういん}があります。", why:"Natural: と is common in directions."},
        {t:"お[酒]{さけ}を[飲]{の}むと、[顔]{かお}が[赤]{あか}くなります。", why:"Natural: a result that always follows."}
      ]
    },
    {
      id:"e3u6-q23",
      lesson:"e3u6-l10",
      level:3,
      q:"Toby is out at the harbor recording an old fisherman. He tells his professor on the phone: “I’ll call the fisherman once I’m back at the university.” Which sentence fits?",
      options:[
        {t:"[大学]{だいがく}に[戻]{もど}ったら、[漁師]{りょうし}さんに[電話]{でんわ}します。", ok:true, why:"たら for “once”: Toby will surely get back, and a plan can follow たら."},
        {t:"[大学]{だいがく}に[戻]{もど}ると、[漁師]{りょうし}さんに[電話]{でんわ}します。", why:"A one-time plan like 電話します can’t follow と."},
        {
          t:"[大学]{だいがく}に[戻]{もど}れば、[漁師]{りょうし}さんに[電話]{でんわ}します。",
          why:"Getting back is an action, and Toby does both things, so a plan after ば sounds unnatural. ば also makes his return sound like an “if”, not a “once”."
        },
        {
          t:"[大学]{だいがく}に[戻]{もど}るなら、[漁師]{りょうし}さんに[電話]{でんわ}します。",
          why:"なら treats his return as a topic (“if it’s the case that I go back”) and lets the call come first. That isn’t what Toby means."
        }
      ]
    },
    {
      id:"e3u6-q24",
      lesson:"e3u6-l9",
      level:1,
      q:"A friend says 「パソコンを[買]{か}いたいんです。」 You answer: “If it’s a computer you want, the store in front of the station is cheap.” Which form starts your answer?",
      options:[
        {t:"パソコンなら、", ok:true, why:"Noun + なら takes up the topic your friend raised."},
        {t:"パソコンだなら、", why:"なら follows a noun directly, without だ."},
        {t:"パソコンば、", why:"ば can’t attach to a noun. Use なら."},
        {t:"パソコンたら、", why:"たら follows a past form (パソコンだったら). With a bare noun the form is wrong."}
      ]
    },
    {
      id:"e3u6-q25",
      lesson:"e3u6-l10",
      level:2,
      q:"Which sentence naturally says “When I opened the box, there was a cat inside”?",
      options:[
        {t:"[箱]{はこ}を[開]{あ}けたら、[猫]{ねこ}がいました。", ok:true, why:"たら + a past ending describes what you found (と would also work: [開]{あ}けると)."},
        {t:"[箱]{はこ}を[開]{あ}ければ、[猫]{ねこ}がいました。", why:"ば isn’t used for a one-time past discovery like this."},
        {t:"[箱]{はこ}を[開]{あ}けるなら、[猫]{ねこ}がいました。", why:"なら isn’t used to tell what happened when you did something."},
        {t:"[箱]{はこ}を[開]{あ}けたと、[猫]{ねこ}がいました。", why:"と follows the non-past: [開]{あ}けると."}
      ]
    },
    {
      id:"e3u6-q26",
      lesson:"e3u6-l10",
      level:3,
      q:"Cheska asks 「どうすればいいですか。」 and her friend asks 「どうしたらいいですか。」 Which statement is true?",
      options:[
        {
          t:"Both are natural and common.",
          ok:true,
          why:"Both mean “What should I do?” Advice questions are one of the real overlaps: ば and たら are both common here."
        },
        {t:"Only the ば version is correct.", why:"Both are correct and very common."},
        {t:"The たら version asks about the past.", why:"The た in たら doesn’t make the question past. Both ask what to do now."},
        {t:"The ば version is rude.", why:"Neither is rude. Both are polite with です."}
      ]
    },
    {
      id:"e3u6-q27",
      lesson:"e3u6-l9",
      level:3,
      q:"Your friend will visit Japan next month and needs a visa first. You say: “If you’re going to Japan, get a visa.” Which sentence fits?",
      options:[
        {t:"[日本]{にほん}へ[行]{い}くなら、ビザを[取]{と}ってください。", ok:true, why:"With なら, the result (getting a visa) can happen before the condition (the trip)."},
        {t:"[日本]{にほん}へ[行]{い}ったら、ビザを[取]{と}ってください。", why:"With たら, the trip comes first, so this says to get a visa after arriving."},
        {t:"[日本]{にほん}へ[行]{い}くと、ビザを[取]{と}ってください。", why:"A request can’t follow と."},
        {
          t:"[日本]{にほん}へ[行]{い}けば、ビザを[取]{と}ってください。",
          why:"Going is an action, and your friend would do both things, so a request after ば sounds unnatural. It doesn’t put the visa first either."
        }
      ]
    },
    {
      id:"e3u6-q28",
      lesson:"e3u6-l4",
      level:1,
      q:"How do you say “My friend gave me some chocolate”?",
      options:[
        {t:"[友達]{ともだち}がチョコレートをくれました。", ok:true, why:"It came to you, so くれる, with the giver marked by が."},
        {t:"[友達]{ともだち}がチョコレートをあげました。", why:"あげる can’t describe something coming to you."},
        {t:"[友達]{ともだち}がチョコレートをもらいました。", why:"This says your friend received chocolate."},
        {t:"[友達]{ともだち}がチョコレートをさしあげました。", why:"さしあげる is the humble form of あげる, so the direction is still wrong."}
      ]
    },
    {
      id:"e3u6-q29",
      lesson:"e3u6-l4",
      level:1,
      q:"How do you say “I gave my little brother a book”?",
      options:[
        {t:"[弟]{おとうと}に[本]{ほん}をあげました。", ok:true, why:"You are the giver, so あげる; the receiver takes に."},
        {t:"[弟]{おとうと}に[本]{ほん}をくれました。", why:"くれる is for things coming to you. When you give, use あげる."},
        {t:"[弟]{おとうと}に[本]{ほん}をもらいました。", why:"This means you received a book from your brother."},
        {
          t:"[弟]{おとうと}に[本]{ほん}をくださいました。",
          why:"くださる is the respectful form of くれる, so the direction is wrong, and it is too polite for your own brother."
        }
      ]
    },
    {
      id:"e3u6-q30",
      lesson:"e3u6-l4",
      level:1,
      q:"Choose the particle this lesson teaches for an organization: [市]{し}___[手紙]{てがみ}をもらいました。 (I got a letter from the city office.)",
      options:[
        {t:"から", ok:true, why:"From an organization, から is the usual choice and the one textbooks teach."},
        {t:"に", why:"に is fine for a person who gives. With an organization such as a city office or a company, から is the usual choice."},
        {t:"が", why:"が would make the city the subject, but the subject of もらう is the receiver."},
        {t:"で", why:"で marks a place of action or a means, not the giver."}
      ]
    },
    {
      id:"e3u6-q31",
      lesson:"e3u6-l11",
      level:2,
      q:"How do you say, respectfully, “The teacher gave me a dictionary”?",
      options:[
        {t:"[先生]{せんせい}が[辞書]{じしょ}をくださいました。", ok:true, why:"くださる is the respectful form of くれる; its ます-form is くださいます."},
        {t:"[先生]{せんせい}が[辞書]{じしょ}をさしあげました。", why:"さしあげる is the humble form of あげる: the direction is wrong."},
        {
          t:"[先生]{せんせい}が[辞書]{じしょ}をいただきました。",
          why:"With いただく the subject is the receiver: this would say the teacher received a dictionary. You could say 先生に[辞書]{じしょ}をいただきました."
        },
        {t:"[先生]{せんせい}が[辞書]{じしょ}をくださりました。", why:"くださる has an irregular ます-form: くださいます, くださいました."}
      ]
    },
    {
      id:"e3u6-q32",
      lesson:"e3u6-l11",
      level:2,
      q:"What does 「ふみこさんに[日本語]{にほんご}を[教]{おし}えてもらいました。」 mean?",
      options:[
        {
          t:"Fumiko-san taught me Japanese.",
          ok:true,
          why:"～てもらう: I received the favor of Fumiko-san teaching me. The helper takes に, and the speaker sounds grateful."
        },
        {t:"I taught Fumiko-san Japanese.", why:"That would be ふみこさんに日本語を[教]{おし}えてあげました."},
        {
          t:"Fumiko-san was taught Japanese by someone.",
          why:"The subject of もらう is the receiver of the favor, which is the speaker here, not Fumiko-san."
        },
        {t:"I asked Fumiko-san to teach me, but she refused.", why:"The sentence says the favor happened: もらいました is past and positive."}
      ]
    },
    {
      id:"e3u6-q33",
      lesson:"e3u6-l11",
      level:3,
      q:"Mariya tells a friend that Toby helped her, and she wants to show she is grateful. Which sentence fits?",
      options:[
        {t:"トビーさんが[手伝]{てつだ}ってくれました。", ok:true, why:"～てくれる: someone did something for you, with gratitude."},
        {t:"トビーさんが[手伝]{てつだ}ってあげました。", why:"～てあげる is for favors going away from you: this says Toby helped someone else."},
        {t:"トビーさんが[手伝]{てつだ}ってもらいました。", why:"With ～てもらう, the subject receives the help: this says Toby was helped."},
        {t:"トビーさんが[手伝]{てつだ}ってさしあげました。", why:"さしあげる is humble “give”, going away from Mariya: wrong direction."}
      ]
    },
    {
      id:"e3u6-q34",
      lesson:"e3u6-l11",
      level:2,
      q:"You are lost and want to ask a stranger, very politely, to tell you the way. Which do you say?",
      options:[
        {t:"すみません、[道]{みち}を[教]{おし}えていただけませんか。", ok:true, why:"～ていただけませんか is a very polite request, right for a stranger."},
        {t:"すみません、[道]{みち}を[教]{おし}えてくれない？", why:"～てくれない？ is casual, for friends and family."},
        {t:"すみません、[道]{みち}を[教]{おし}えてあげませんか。", why:"～てあげる is a favor going away from you, so this asks the stranger to teach someone else."},
        {
          t:"すみません、[道]{みち}を[教]{おし}えてもらいますか。",
          why:"This asks whether the stranger will have someone teach them. Requests use ～てもらえませんか or ～ていただけませんか."
        }
      ]
    },
    {
      id:"e3u6-q35",
      lesson:"e3u6-l4",
      level:3,
      q:"Your neighbor brought vegetables for you and your mother. Telling a friend, which verb do you use? [隣]{となり}の[人]{ひと}が[母]{はは}と[私]{わたし}に[野菜]{やさい}を___。",
      options:[
        {
          t:"くれました",
          ok:true,
          why:"The vegetables came to you and to your mother, who is on your side (ウチ). A gift coming to your side from an outsider takes くれる."
        },
        {t:"あげました", why:"あげる can’t describe a gift coming to you. Use くれました."},
        {t:"もらいました", why:"With もらう the receiver is the subject; this would need 母と[私]{わたし}は[隣]{となり}の人に[野菜]{やさい}をもらいました."},
        {t:"いただきました", why:"いただく is humble “receive”, with the receiver as the subject, so the sentence doesn’t fit."}
      ]
    },
    {
      id:"e3u6-q36",
      lesson:"e3u6-l11",
      level:2,
      q:"Cheska lent Rodrigo a dictionary. Neither is your family. Which sentence describes this?",
      options:[
        {t:"チェスカさんはロドリゴさんに[辞書]{じしょ}を[貸]{か}してあげました。", ok:true, why:"A favor between two other people: ～てあげる."},
        {t:"チェスカさんはロドリゴさんに[辞書]{じしょ}を[貸]{か}してくれました。", why:"～てくれる needs the receiver to be you or your side. Rodrigo is neither."},
        {t:"チェスカさんはロドリゴさんに[辞書]{じしょ}を[貸]{か}してもらいました。", why:"This means Cheska had Rodrigo lend her a dictionary: the opposite direction."},
        {
          t:"チェスカさんはロドリゴさんに[辞書]{じしょ}を[貸]{か}していただきました。",
          why:"いただく is humble “receive”: it would mean Cheska received the favor, the opposite direction."
        }
      ]
    },
    {
      id:"e3u6-q37",
      lesson:"e3u6-l5",
      level:1,
      q:"How do you say “I must write (it)” politely, with [書]{か}く?",
      options:[
        {t:"書かなければなりません", ok:true, why:"Start from the ない-form 書かない, drop い, add ければ, then add なりません."},
        {t:"書かないければなりません", why:"The い of ない must be dropped before ければ."},
        {t:"書きなければなりません", why:"The ない-form of 書く is 書かない (あ row), not 書きない."},
        {t:"書けなければなりません", why:"This is built on the potential 書ける: “must be able to write”."}
      ]
    },
    {
      id:"e3u6-q38",
      lesson:"e3u6-l5",
      level:1,
      q:"What does ～なくてもいいです mean?",
      options:[
        {t:"You don’t have to…", ok:true, why:"Literally “even not doing it is fine”."},
        {t:"You must not…", why:"That is ～てはいけません."},
        {t:"You must…", why:"That is ～なければなりません."},
        {t:"Please don’t…", why:"That is ～ないでください."}
      ]
    },
    {
      id:"e3u6-q39",
      lesson:"e3u6-l5",
      level:1,
      q:"Your friend looks at her watch and says 「あ、もう[帰]{かえ}らなきゃ。」 What does she mean?",
      options:[
        {t:"Oh, I have to go home now.", ok:true, why:"～なきゃ is the casual contraction of ～なければ, with いけない understood."},
        {t:"Oh, I don’t have to go home yet.", why:"That would be まだ[帰]{かえ}らなくてもいい."},
        {t:"Oh, I can’t go home now.", why:"That would be the potential: もう[帰]{かえ}れない."},
        {t:"Oh, I went home already.", why:"なきゃ is about obligation now, not a past action."}
      ]
    },
    {
      id:"e3u6-q40",
      lesson:"e3u6-l5",
      level:2,
      q:"A museum sign forbids photography. Which sentence matches it?",
      options:[
        {t:"[写真]{しゃしん}をとってはいけません。", ok:true, why:"～てはいけません is a ban: you must not."},
        {t:"[写真]{しゃしん}をとらなくてもいいです。", why:"This says photos aren’t necessary, which is not a ban."},
        {t:"[写真]{しゃしん}をとらなければなりません。", why:"This says you must take photos."},
        {t:"[写真]{しゃしん}をとってもいいです。", why:"This gives permission: you may take photos."}
      ]
    },
    {
      id:"e3u6-q41",
      lesson:"e3u6-l12",
      level:1,
      q:"What does 「[宿題]{しゅくだい}はもう[全部]{ぜんぶ}やってしまいました。」 mean?",
      options:[
        {t:"I’ve already done all my homework.", ok:true, why:"～てしまう here means completely finished, helped by もう and [全部]{ぜんぶ}."},
        {t:"I’ll do all my homework in advance.", why:"That would be ～ておきます."},
        {t:"I have to do all my homework.", why:"That would be ～なければなりません."},
        {t:"I don’t have to do my homework.", why:"That would be ～なくてもいいです."}
      ]
    },
    {
      id:"e3u6-q42",
      lesson:"e3u6-l12",
      level:2,
      q:"What is the casual form of [忘]{わす}れてしまった (I forgot, oops)?",
      options:[
        {t:"[忘]{わす}れちゃった", ok:true, why:"～てしまった → ～ちゃった."},
        {t:"[忘]{わす}れじゃった", why:"～じゃう is only for verbs whose て-form ends in で, such as [飲]{の}んで → [飲]{の}んじゃう."},
        {t:"[忘]{わす}れとった", why:"～とく is the contraction of ～ておく, not ～てしまう (and its past is ～といた)."},
        {t:"[忘]{わす}れてちゃった", why:"The contraction replaces てしま with ちゃ; the て doesn’t stay."}
      ]
    },
    {
      id:"e3u6-q43",
      lesson:"e3u6-l12",
      level:2,
      q:"Before a party, you ask a roommate to put the drinks in the fridge so they are cold in time. Which do you say?",
      options:[
        {t:"[飲]{の}み[物]{もの}を[冷蔵庫]{れいぞうこ}に[入]{い}れておいてください。", ok:true, why:"～ておく: do it now so it’s ready for later."},
        {t:"[飲]{の}み[物]{もの}を[冷蔵庫]{れいぞうこ}に[入]{い}れなくてもいいです。", why:"This says it isn’t necessary, the opposite of your request."},
        {t:"[飲]{の}み[物]{もの}を[冷蔵庫]{れいぞうこ}に[入]{い}れてはいけません。", why:"This forbids it."},
        {t:"[飲]{の}み[物]{もの}を[冷蔵庫]{れいぞうこ}に[入]{い}れてしまいました。", why:"This is a past statement (“I’ve put them in”, perhaps with regret), not a request."}
      ]
    },
    {
      id:"e3u6-q44",
      lesson:"e3u6-l12",
      level:3,
      q:"Toby arrives late to a meeting and says 「[遅]{おそ}くなってしまって、すみません。」 What does ～てしまって add?",
      options:[
        {t:"Regret: he is sorry he was late.", ok:true, why:"～てしまう often shows regret for something unfortunate, which suits an apology."},
        {t:"That he was late on purpose.", why:"～てしまう suggests the opposite: it happened against his wishes."},
        {t:"That he prepared in advance to be late.", why:"That idea belongs to ～ておく, and it doesn’t fit here."},
        {t:"That he must be late.", why:"Obligation would need ～なければならない."}
      ]
    },
    {
      id:"e3u6-q45",
      lesson:"e3u6-l12",
      level:3,
      q:"Which sentence would sound too casual in an email to a teacher?",
      options:[
        {t:"[明日]{あした}までにレポートを[出]{だ}さなきゃいけません。", ok:true, why:"～なきゃ is a casual contraction. In an email to a teacher, write ～なければなりません."},
        {t:"[明日]{あした}までにレポートを[出]{だ}さなければなりません。", why:"The full form: suitable for a polite email."},
        {t:"[明日]{あした}までにレポートを[書]{か}いておきます。", why:"～ておきます is the full form and fine in polite writing."},
        {t:"[明日]{あした}までにレポートを[出]{だ}さなくてもいいですか。", why:"～なくてもいいですか (“Is it all right if I don’t…?”) is polite and fine in an email."}
      ]
    },
    {
      id:"e3u6-q46",
      lesson:"e3u6-l6",
      level:1,
      q:"What does 「[明日]{あした}は[雨]{あめ}かもしれません。」 mean?",
      options:[
        {t:"It may rain tomorrow.", ok:true, why:"かもしれません marks a possibility the speaker isn’t sure about."},
        {t:"It will rain tomorrow.", why:"That would be a plain statement: [明日]{あした}は雨です."},
        {t:"It probably won’t rain tomorrow.", why:"That would be [明日]{あした}はたぶん雨は[降]{ふ}らないでしょう. かもしれません is positive: it may rain."},
        {t:"It didn’t rain yesterday.", why:"[明日]{あした} is tomorrow, and nothing here is negative or past."}
      ]
    },
    {
      id:"e3u6-q47",
      lesson:"e3u6-l6",
      level:1,
      q:"How do you say “Yến is probably free”?",
      options:[
        {t:"イエンさんは[暇]{ひま}でしょう。", ok:true, why:"な-adjectives take でしょう directly."},
        {t:"イエンさんは[暇]{ひま}だでしょう。", why:"No だ before でしょう."},
        {t:"イエンさんは[暇]{ひま}なでしょう。", why:"な goes before nouns, ので and んです, not before でしょう."},
        {t:"イエンさんは[暇]{ひま}ましょう。", why:"ましょう means “let’s” and follows a verb stem. A guess uses でしょう."}
      ]
    },
    {
      id:"e3u6-q48",
      lesson:"e3u6-l13",
      level:1,
      q:"Which is the correct way to say “You’d better not go”?",
      options:[
        {t:"[行]{い}かないほうがいいです。", ok:true, why:"Negative advice uses the plain non-past ない-form + ほうがいい."},
        {t:"[行]{い}かなかったほうがいいです。", why:"The past negative isn’t used for advice. Use 行かないほうがいい."},
        {t:"[行]{い}かないでほうがいいです。", why:"～ないで is for requests (行かないでください). Before ほうがいい, use 行かない."},
        {t:"[行]{い}ったほうがよくないです。", why:"Literally “having gone is not good”: this is not how Japanese gives advice. Negative advice is 行かないほうがいいです."}
      ]
    },
    {
      id:"e3u6-q49",
      lesson:"e3u6-l13",
      level:2,
      q:"In a clothing store, you want to try on a jacket. What do you ask?",
      options:[
        {t:"この[上着]{うわぎ}、[着]{き}てみてもいいですか。", ok:true, why:"～てみる (try and see) + てもいいですか (may I): May I try this on?"},
        {t:"この[上着]{うわぎ}、[着]{き}ようとしてもいいですか。", why:"～ようとする means “attempt, struggle to”, which sounds as if putting it on is a battle."},
        {t:"この[上着]{うわぎ}、[着]{き}たほうがいいですか。", why:"This asks for advice: “Should I wear this jacket?”"},
        {t:"この[上着]{うわぎ}、[着]{き}るでしょうか。", why:"This sounds like “Will (someone) probably wear this?”, not a request to try it on."}
      ]
    },
    {
      id:"e3u6-q50",
      lesson:"e3u6-l6",
      level:2,
      q:"Toby hands you a manga and says, with a rising voice: 「これ、おもしろいでしょう？」 What does he mean?",
      options:[
        {t:"This is fun, isn’t it?", ok:true, why:"A rising でしょう？ checks that the listener agrees: he expects you to say yes."},
        {
          t:"This will probably be fun, I guess.",
          why:"A guess would have a falling voice, and with something you are both looking at, でしょう？ is a check."
        },
        {t:"Is this fun? (he has no idea)", why:"A neutral question would be おもしろいですか. でしょう？ shows he expects a yes."},
        {t:"Let’s read this.", why:"“Let’s” is ～ましょう, with a verb. でしょう is a different word."}
      ]
    },
    {
      id:"e3u6-q51",
      lesson:"e3u6-l13",
      level:3,
      q:"Aoi has a presentation tomorrow and has hardly slept for two nights. Mariya wants to give her friendly advice. Which is best?",
      options:[
        {t:"[今日]{きょう}は[早]{はや}く[寝]{ね}たほうがいいよ。", ok:true, why:"た-form + ほうがいい: friendly advice, in casual speech that suits two roommates."},
        {t:"[今日]{きょう}は[早]{はや}く[寝]{ね}ないほうがいいよ。", why:"This advises the opposite: “you’d better not go to bed early”."},
        {t:"[今日]{きょう}は[早]{はや}く[寝]{ね}てみたほうがいいよ。", why:"～てみる (try and see) adds an odd “experiment” feeling. Plain advice is [寝]{ね}たほうがいい."},
        {t:"[今日]{きょう}は[早]{はや}く[寝]{ね}なければなりません。", why:"This states an obligation in a formal style, which sounds stiff and bossy between friends."}
      ]
    },
    {
      id:"e3u6-q52",
      lesson:"e3u6-l13",
      level:2,
      q:"Kaito says: 「[新]{あたら}しいレシピで[作]{つく}ってみた。」 What did he do?",
      options:[
        {t:"He cooked from a new recipe to try it out.", ok:true, why:"～てみた: he tried it out to see how it would turn out."},
        {t:"He tried hard to cook from a new recipe, but failed.", why:"An attempt that fails would be [作]{つく}ろうとしたけど、できなかった."},
        {t:"He wants to cook from a new recipe.", why:"That would be [作]{つく}ってみたい. みた is past."},
        {t:"He will probably cook from a new recipe.", why:"That would be [作]{つく}るでしょう. [作]{つく}ってみた reports something done."}
      ]
    },
    {
      id:"e3u6-q53",
      lesson:"e3u6-l13",
      level:3,
      q:"Which sentence uses ～てみる correctly?",
      options:[
        {t:"[日本]{にほん}の[歌]{うた}を[歌]{うた}ってみました。[楽]{たの}しかったです。", ok:true, why:"He tried singing to see what it was like, and says how it was."},
        {t:"[起]{お}きてみましたが、[起]{お}きられませんでした。", why:"A failed attempt uses ～ようとする: [起]{お}きようとしましたが…"},
        {t:"[日本]{にほん}の[歌]{うた}を[歌]{うた}ってみりました。", why:"みる is an ichidan verb, so its polite past is みました: [歌]{うた}ってみました."},
        {t:"[日本]{にほん}の[歌]{うた}を[歌]{うた}いてみました。", why:"The て-form of [歌]{うた}う is [歌]{うた}って (う → って)."}
      ]
    },
    {
      id:"e3u6-q54",
      lesson:"e3u6-l6",
      level:1,
      q:"Which word goes most naturally at the start of a sentence ending in ～かもしれません?",
      options:[
        {t:"もしかしたら", ok:true, why:"もしかしたら (possibly) matches the uncertainty of かもしれません."},
        {t:"きっと", why:"きっと (surely) goes with でしょう or a firm statement, not with “maybe”."},
        {t:"ぜったい", why:"ぜったい (absolutely) clashes with the uncertainty of かもしれません."},
        {t:"かならず", why:"かならず (without fail) clashes with “maybe”."}
      ]
    },
    {
      id:"e3u6-q55",
      lesson:"e3u6-l1",
      level:1,
      q:"[帰]{かえ}る (go home) is a godan verb ([帰]{かえ}ります). What is its potential form?",
      options:[
        {t:"[帰]{かえ}れる", ok:true, why:"Godan: る moves to the え row (れ) and る is added: [帰]{かえ}れる."},
        {t:"[帰]{かえ}られる", why:"られる is for ichidan verbs. [帰]{かえ}ります shows that [帰]{かえ}る is godan."},
        {t:"[帰]{かえ}りれる", why:"The potential doesn’t use the ます stem. Move the last kana to the え row: [帰]{かえ}れる."},
        {t:"[帰]{かえ}るれる", why:"The last kana changes; it isn’t kept: る → れ, then る."}
      ]
    },
    {
      id:"e3u6-q56",
      lesson:"e3u6-l1",
      level:3,
      q:"Oluwa is asked 「[土曜日]{どようび}も来られますか。」 He can’t come on Saturdays. What does he answer?",
      options:[
        {t:"すみません、[土曜日]{どようび}はこられません。", ok:true, why:"The polite negative potential of [来]{く}る: [来]{こ}られません, read こ."},
        {t:"すみません、[土曜日]{どようび}はきられません。", why:"In the potential, [来]{く}る is read こ: [来]{こ}られません."},
        {t:"すみません、[土曜日]{どようび}はこられませんでした。", why:"This is past: “I couldn’t come.” The question is about Saturdays from now on."},
        {t:"すみません、[土曜日]{どようび}はこられます。", why:"This says he can come, which contradicts すみません and the facts."}
      ]
    },
    {
      id:"e3u6-q57",
      lesson:"e3u6-l7",
      level:2,
      q:"Kaito wants to say “I don’t understand this word.” Which is correct?",
      options:[
        {t:"この[言葉]{ことば}が[分]{わ}かりません。", ok:true, why:"[分]{わ}かる already means “can understand”, so it needs no potential form."},
        {t:"この[言葉]{ことば}が[分]{わ}かれません。", why:"[分]{わ}かる has no potential form. ([分]{わ}かれる is a different verb: “split”.)"},
        {t:"この[言葉]{ことば}が[分]{わ}かることができません。", why:"[分]{わ}かる already contains “can”, so ～ことができる is not used with it."},
        {t:"この[言葉]{ことば}が[分]{わ}かられません。", why:"There is no such form. Use [分]{わ}かりません."}
      ]
    },
    {
      id:"e3u6-q58",
      lesson:"e3u6-l2",
      level:2,
      q:"Kaito and Rodrigo are choosing what to eat. Kaito suggests ramen, casually. What does he say?",
      options:[
        {t:"ラーメンを[食]{た}べよう。", ok:true, why:"Ichidan: [食]{た}べる → [食]{た}べよう, the casual “let’s”."},
        {t:"ラーメンを[食]{た}べろう。", why:"[食]{た}べる is ichidan, so it takes よう, not ろう."},
        {t:"ラーメンを[食]{た}べられる。", why:"This is the potential: “(I) can eat ramen.” It isn’t a suggestion."},
        {t:"ラーメンを[食]{た}べようです。", why:"The volitional has no です version. Polite “let’s” is [食]{た}べましょう."}
      ]
    },
    {
      id:"e3u6-q59",
      lesson:"e3u6-l8",
      level:1,
      q:"What does 「[仕事]{しごと}をやめるつもりはありません。」 mean?",
      options:[
        {t:"I have no intention of quitting my job.", ok:true, why:"～つもりはありません firmly rules something out."},
        {t:"I’m thinking of quitting my job.", why:"That would be やめようと[思]{おも}っています. つもりはありません is the opposite."},
        {t:"I quit my job without meaning to.", why:"Nothing here is past or accidental. It is about intentions."},
        {t:"My job is scheduled to end.", why:"A schedule would use [予定]{よてい}. つもり is a person’s intention."}
      ]
    },
    {
      id:"e3u6-q60",
      lesson:"e3u6-l8",
      level:3,
      q:"Mariya says 「[北]{きた}の[方]{ほう}へ[旅行]{りょこう}に[行]{い}こうと[思]{おも}っています。」 How settled is her plan?",
      options:[
        {
          t:"It is an intention, but nothing is arranged yet.",
          ok:true,
          why:"～ようと[思]{おも}っています states an intention softly. A booked trip would more likely use つもり or [予定]{よてい}."
        },
        {t:"It is a fixed schedule, with tickets already bought.", why:"A fixed schedule would use [予定]{よてい}."},
        {t:"It is a guess about what someone else will do.", why:"A guess would use the dictionary form + と[思]{おも}う. [行]{い}こう is her own intention."},
        {t:"It is a trip she has already taken.", why:"The volitional is about the future, not the past."}
      ]
    },
    {
      id:"e3u6-q61",
      lesson:"e3u6-l3",
      level:2,
      q:"Which sentence correctly says “When it rains, the bus is late”?",
      options:[
        {t:"[雨]{あめ}だと、バスが[遅]{おく}れます。", ok:true, why:"A noun needs だ before と: [雨]{あめ}だと."},
        {t:"[雨]{あめ}と、バスが[遅]{おく}れます。", why:"Without だ, [雨]{あめ}と means “rain and…”. A noun needs だ before conditional と."},
        {t:"[雨]{あめ}だったと、バスが[遅]{おく}れます。", why:"と follows the non-past: [雨]{あめ}だと."},
        {t:"[雨]{あめ}ければ、バスが[遅]{おく}れます。", why:"ければ is for い-adjectives. A noun takes なら in the ば slot, or だと with と."}
      ]
    },
    {
      id:"e3u6-q62",
      lesson:"e3u6-l3",
      level:1,
      q:"What is the ば-form of [行]{い}かない (not go)?",
      options:[
        {t:"[行]{い}かなければ", ok:true, why:"ない works like an い-adjective: drop い, add ければ."},
        {t:"[行]{い}かないば", why:"ば doesn’t attach to ない directly. ない → なければ."},
        {t:"[行]{い}かないければ", why:"Drop the い of ない first: [行]{い}かなければ."},
        {t:"[行]{い}かなけば", why:"The ending is ければ, not けば: [行]{い}かなければ."}
      ]
    },
    {
      id:"e3u6-q63",
      lesson:"e3u6-l3",
      level:2,
      q:"A friend asks how a new coffee machine works. You explain: “If you press this button, coffee comes out.” Which is most natural?",
      options:[
        {t:"このボタンを[押]{お}すと、コーヒーが[出]{で}ます。", ok:true, why:"A machine’s automatic result: a typical use of と."},
        {t:"このボタンを[押]{お}すなら、コーヒーが[出]{で}ます。", why:"なら takes up a topic or lets the result come first. For a machine’s result, use と."},
        {t:"このボタンを[押]{お}したと、コーヒーが[出]{で}ます。", why:"と follows the non-past: [押]{お}すと."},
        {t:"このボタンを[押]{お}すば、コーヒーが[出]{で}ます。", why:"ば doesn’t follow the dictionary form. The ば-form is [押]{お}せば."}
      ]
    },
    {
      id:"e3u6-q64",
      lesson:"e3u6-l9",
      level:1,
      q:"What is the たら form of [静]{しず}か (quiet)?",
      options:[
        {t:"[静]{しず}かだったら", ok:true, why:"A な-adjective: [静]{しず}かだった + ら."},
        {t:"[静]{しず}かたら", why:"たら follows the plain past: [静]{しず}かだった → [静]{しず}かだったら."},
        {t:"[静]{しず}かかったら", why:"かった is for い-adjectives. [静]{しず}か is a な-adjective: だったら."},
        {t:"[静]{しず}かなったら", why:"This mixes な with たら. The past is [静]{しず}かだった, so [静]{しず}かだったら."}
      ]
    },
    {
      id:"e3u6-q65",
      lesson:"e3u6-l9",
      level:2,
      q:"Your friend says 「おなかがすいた。」 You answer: “If you’re hungry, shall I make something?” Which fits?",
      options:[
        {t:"おなかがすいたなら、[何]{なに}か[作]{つく}ろうか。", ok:true, why:"なら takes up what your friend said, and an offer can follow it."},
        {t:"おなかがすくと、[何]{なに}か[作]{つく}ろうか。", why:"An offer can’t follow と."},
        {t:"おなかがすいたと、[何]{なに}か[作]{つく}ろうか。", why:"と follows the non-past, and an offer can’t follow it anyway."},
        {t:"おなかがすいただなら、[何]{なに}か[作]{つく}ろうか。", why:"There is no だ before なら after a verb."}
      ]
    },
    {
      id:"e3u6-q66",
      lesson:"e3u6-l9",
      level:3,
      q:"Which sentence says that the speaker will buy souvenirs **while** on the trip?",
      options:[
        {t:"[旅行]{りょこう}に[行]{い}ったら、おみやげを[買]{か}います。", ok:true, why:"With たら the trip comes first, so the buying happens during the trip."},
        {t:"[旅行]{りょこう}に[行]{い}くなら、おみやげを[買]{か}います。", why:"With なら the buying can come before the trip, which isn’t the meaning wanted."},
        {t:"[旅行]{りょこう}に[行]{い}くと、おみやげを[買]{か}います。", why:"With と this can only be a habit (“whenever I travel…”), not a one-time plan."},
        {t:"[旅行]{りょこう}に[行]{い}けば、おみやげを[買]{か}います。", why:"Going is an action, and the same person then makes a plan. Most speakers prefer たら here."}
      ]
    },
    {
      id:"e3u6-q67",
      lesson:"e3u6-l10",
      level:1,
      q:"Which form can **never** be followed by a request such as ～てください?",
      options:[
        {t:"と", ok:true, why:"The part after と describes what happens. It can’t be a request."},
        {t:"たら", why:"たら has no limits on requests: [着]{つ}いたら、[電話]{でんわ}してください."},
        {t:"なら", why:"Requests can follow なら: [行]{い}くなら、ビザを[取]{と}ってください."},
        {t:"ば, after a state such as あれば", why:"After a state, a request is fine: [時間]{じかん}があれば、[来]{き}てください."}
      ]
    },
    {
      id:"e3u6-q68",
      lesson:"e3u6-l10",
      level:2,
      q:"Which is the natural way to give directions: “If you go straight ahead, there’s a bank on the right”?",
      options:[
        {t:"まっすぐ[行]{い}くと、[右]{みぎ}に[銀行]{ぎんこう}があります。", ok:true, why:"Directions are a typical use of と: the result follows naturally. ([行]{い}けば and [行]{い}ったら are also fine here, but they are not among the options.)"},
        {
          t:"まっすぐ[行]{い}くだと、[右]{みぎ}に[銀行]{ぎんこう}があります。",
          why:"だ goes before と only after a noun or な-adjective ([雨]{あめ}だと). A verb takes と directly: [行]{い}くと."
        },
        {t:"まっすぐ[行]{い}ったと、[右]{みぎ}に[銀行]{ぎんこう}があります。", why:"と follows the non-past: [行]{い}くと."},
        {t:"まっすぐ[行]{い}くだら、[右]{みぎ}に[銀行]{ぎんこう}があります。", why:"There is no form だら. The たら form is [行]{い}ったら."}
      ]
    },
    {
      id:"e3u6-q69",
      lesson:"e3u6-l10",
      level:1,
      q:"In conversation, when you are not sure which conditional to use, which is usually the safest choice?",
      options:[
        {t:"たら", ok:true, why:"たら is the most widely usable: requests, plans, “once” and past discoveries can all follow it."},
        {t:"と", why:"と can’t take requests, invitations or plans after it."},
        {t:"ば", why:"ば sounds unnatural before a request or plan when the condition is an action."},
        {t:"なら", why:"なら has a special job: taking up a topic, or putting the result first."}
      ]
    },
    {
      id:"e3u6-q70",
      lesson:"e3u6-l4",
      level:2,
      q:"Who received the present? 「[田中]{たなか}さんが[妹]{いもうと}にプレゼントをくれました。」",
      options:[
        {t:"The speaker’s younger sister", ok:true, why:"くれる is used because the sister is on the speaker’s side, and に marks her as the receiver."},
        {t:"Tanaka-san", why:"Tanaka-san is the giver, marked with が."},
        {t:"The speaker herself", why:"に[妹]{いもうと} marks the sister as the receiver. She is on the speaker’s side, which is why くれる is used."},
        {t:"Someone outside the speaker’s family", why:"くれる is only for gifts that come to the speaker or the speaker’s side."}
      ]
    },
    {
      id:"e3u6-q71",
      lesson:"e3u6-l4",
      level:1,
      q:"Choose the particle for the giver: [私]{わたし}はアナさん___[花]{はな}をもらいました。 (I got flowers from Ana.)",
      options:[
        {t:"に", ok:true, why:"With もらう, the giver is marked with に (or から)."},
        {t:"が", why:"が would make Ana the subject. The subject of もらう is the receiver, [私]{わたし}."},
        {t:"を", why:"を already marks the thing received, [花]{はな}."},
        {t:"で", why:"で marks places and means, not the giver."}
      ]
    },
    {
      id:"e3u6-q72",
      lesson:"e3u6-l11",
      level:2,
      q:"What does 「[窓]{まど}を[開]{あ}けていただけませんか。」 do?",
      options:[
        {t:"It asks someone, very politely, to open the window.", ok:true, why:"～ていただけませんか is the most polite request in this lesson."},
        {t:"It offers to open the window for someone.", why:"An offer would be [開]{あ}けましょうか."},
        {t:"It says that someone opened the window for you.", why:"That would be [開]{あ}けてくださいました. This is a question asking for a favor."},
        {t:"It says that you can’t open the window.", why:"That would be [開]{あ}けられません. いただけませんか is a polite request."}
      ]
    },
    {
      id:"e3u6-q73",
      lesson:"e3u6-l5",
      level:1,
      q:"How do you say “I must come” politely, with [来]{く}る?",
      options:[
        {t:"こなければなりません", ok:true, why:"Start from the ない-form [来]{こ}ない (read こ), then なければなりません."},
        {t:"きなければなりません", why:"The ない-form of [来]{く}る is read こない, so this is こなければ."},
        {t:"くなければなりません", why:"The ない-form of [来]{く}る is read こない."},
        {t:"こないければなりません", why:"Drop the い of ない before ければ: [来]{こ}なければ."}
      ]
    },
    {
      id:"e3u6-q74",
      lesson:"e3u6-l5",
      level:3,
      q:"A: 「[明日]{あした}も[来]{こ}なければなりませんか。」 It isn’t necessary. What does B answer?",
      options:[
        {t:"いいえ、[来]{こ}なくてもいいですよ。", ok:true, why:"The “no” answer to “must I?” is “you don’t have to”: ～なくてもいいです."},
        {t:"いいえ、[来]{き}てはいけません。", why:"This bans coming (“you must not come”). The question was only whether it is necessary."},
        {t:"はい、[来]{こ}なくてもいいです。", why:"はい agrees that you must come, then says you don’t have to: the two parts contradict."},
        {t:"いいえ、[来]{こ}なければなりません。", why:"いいえ followed by “you must come” contradicts itself."}
      ]
    },
    {
      id:"e3u6-q75",
      lesson:"e3u6-l12",
      level:2,
      q:"What is the casual form of [読]{よ}んでおく (read in advance)?",
      options:[
        {t:"[読]{よ}んどく", ok:true, why:"After a で て-form, ～でおく becomes ～どく."},
        {t:"[読]{よ}んとく", why:"With で, the casual form uses ど, not と: [読]{よ}んどく."},
        {t:"[読]{よ}んじゃう", why:"That is the casual ～でしまう: finished, or oops."},
        {t:"[読]{よ}んでく", why:"That is a short form of [読]{よ}んでいく, a different pattern."}
      ]
    },
    {
      id:"e3u6-q76",
      lesson:"e3u6-l6",
      level:1,
      q:"Which sentence says “It may be cold tomorrow”?",
      options:[
        {t:"[明日]{あした}は[寒]{さむ}いかもしれません。", ok:true, why:"An い-adjective keeps its い before かもしれません."},
        {t:"[明日]{あした}は[寒]{さむ}いだかもしれません。", why:"No だ before かもしれません."},
        {t:"[明日]{あした}は[寒]{さむ}かもしれません。", why:"An い-adjective keeps its final い: [寒]{さむ}い."},
        {t:"[明日]{あした}は[寒]{さむ}くかもしれません。", why:"The plain form [寒]{さむ}い goes before かもしれません, not [寒]{さむ}く."}
      ]
    },
    {
      id:"e3u6-q77",
      lesson:"e3u6-l6",
      level:3,
      q:"A forecaster says 「[午後]{ごご}は[晴]{は}れるでしょう。」 What is she doing?",
      options:[
        {t:"Making a fairly confident guess", ok:true, why:"でしょう marks a probable future, which is why forecasts use it."},
        {t:"Inviting people to go out in the afternoon", why:"That would be ～ましょう. でしょう is a guess."},
        {t:"Stating a fact that is certain", why:"A certain fact would be [晴]{は}れます. でしょう adds “probably”."},
        {t:"Asking listeners about the weather", why:"A polite question would end in でしょうか."}
      ]
    },
    {
      id:"e3u6-q78",
      lesson:"e3u6-l13",
      level:2,
      q:"Which sentence means “Why not try asking the teacher?”",
      options:[
        {t:"[先生]{せんせい}に[聞]{き}いてみたらどうですか。", ok:true, why:"～てみる (try and see) + たらどうですか makes a gentle suggestion."},
        {t:"[先生]{せんせい}に[聞]{き}こうとしたらどうですか。", why:"～ようとする means “try hard, attempt”. For “give it a try”, use ～てみる."},
        {t:"[先生]{せんせい}に[聞]{き}いてみなければなりません。", why:"This says “I have to try asking the teacher”: an obligation, not a suggestion."},
        {t:"[先生]{せんせい}に[聞]{き}いてしまいましたか。", why:"～てしまう is about finishing or regret, not a suggestion."}
      ]
    }
  ]
});
