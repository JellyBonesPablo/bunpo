// Minna no Nihongo Shokyū II, lessons 26–38. Format: see data/lessons-1.js.
window.LESSONS = window.LESSONS || [];
LESSONS.push(
{ n: 26, title: "ごみはどこに出したらいいですか", topic: "んです・ていただけませんか・たらいいですか", drills: [],
grammar: `
# plain form んです | explaining / asking for an explanation
Gives or asks for a reason or background. Nouns and な-adjectives use なんです. In casual speech, ～の？
> どうして遅れたんですか。 ― バスが来なかったんです。 = Why were you late? — The bus didn't come.
# ～んですが、～ | introducing a request
Explains the situation before making a request.
> 日本語で手紙を書いたんですが、ちょっと見ていただけませんか。 = I wrote a letter in Japanese. Could you have a look at it?
# V て いただけませんか | Could you please ...?
More polite than ～てください.
> いい先生を紹介していただけませんか。 = Could you introduce me to a good teacher?
# 疑問詞 V たら いいですか | What/where/how should I ...?
Asks for advice or instructions.
> どこでカメラを買ったらいいですか。 = Where should I buy a camera?
# N (object) は | object as the topic
Objects of verbs, and of words like 好き and 上手, can become the topic with は.
> 運動会に参加しますか。→ 運動会は参加しますか。 = Will you take part in the sports day?
`,
ex: `
c|どうして遅れた＿＿＿か。|Why were you late?|んです|のだ|です|ん
c|あしたは休み＿＿＿＿。|(It's that) tomorrow is a day off.|なんです|だんです|んです|のんです @ Nouns and な-adjectives take な before んです.
c|ちょっと見＿＿＿＿＿＿＿＿＿。|Could you please take a look?|ていただけませんか|てあげませんか|ましょうか|てもいいですか
c|どこでカメラを買っ＿＿いいですか。|Where should I buy a camera?|たら|ても|て|ては
c|ごみは＿＿出したらいいですか。― 月曜日と木曜日です。|When should I put out the rubbish? — Mondays and Thursdays.|いつ|どこ|何|だれ
c|体の具合が悪い＿＿＿＿、早く帰ってもいいですか。|I'm not feeling well. May I go home early?|んですが|んです|ても|のに
o|日本語/で/手紙/を/書いたんですが、/見て/いただけません/か。|I wrote a letter in Japanese. Could you look at it?
o|どうして/パーティー/に/来なかった/んです/か。|Why didn't you come to the party?
t|どこで切符を（　）いいですか。（買います）|Where should I buy a ticket?|買ったら;かったら
t|頭が痛い（　）です。|(It's that) I have a headache.|ん;の
` },

{ n: 27, title: "何でも作れるんですね", topic: "Potential verbs, 見える・聞こえる, しか", drills: ["pot"],
grammar: `
# Potential verbs | can ...
Group I: change the い-row sound to the え-row and add る (書ける). Group II: ～られる (食べられる). Group III: できる, 来られる (こられる). Potential verbs conjugate like Group II verbs.
> わたしは日本語が少し話せます。 = I can speak a little Japanese.
# を → が with potential verbs | the object marker changes
> 漢字が読めます。 = I can read kanji.
# 見えます／聞こえます | be visible / audible
For things you see or hear without trying. 見られます means you are able to see something because you have the chance.
> 新幹線から富士山が見えます。 = You can see Mt Fuji from the Shinkansen.
# できます | be finished / built / come into being
> 駅の前に大きいスーパーができました。 = A big supermarket opened in front of the station.
# N しか V ない | only N
Always used with a negative. It stresses "no more than".
> ローマ字しか書けません。 = I can only write romaji.
# N は (contrast) | contrasting two things
> ワインは飲みますが、ビールは飲みません。 = I drink wine, but not beer.
`,
ex: `
c|わたしは日本語が少し話＿＿＿。|I can speak a little Japanese.|せます|します|されます|させます
c|刺身が食べ＿＿＿＿か。|Can you eat sashimi?|られます|れます|せます|ります
c|あしたは来＿＿＿＿か。|Can you come tomorrow?|られます|させます|えます|ります
c|漢字＿読めます。|I can read kanji.|が|に|で|へ @ With potential verbs, the object usually takes が.
c|新幹線から富士山が＿＿＿＿。|You can see Mt Fuji from the Shinkansen.|見えます|見られます|見ます|見せます @ 見えます: something comes into view naturally.
c|隣の部屋から音楽が＿＿＿＿＿。|I can hear music from the next room.|聞こえます|聞けます|聞きます|聞かれます
c|駅の前に大きいスーパーが＿＿＿＿＿。|A big supermarket has been built in front of the station.|できました|なりました|ありました|しました
c|ローマ字＿＿書けません。|I can only write romaji.|しか|だけ|も|まで
o|ワイン/は/飲みます/が、/ビール/は/飲みません。|I drink wine, but not beer.
t|わたしは泳ぐことができます。→ わたしは（　）。|I can swim. (Use the potential verb.)|泳げます;およげます;泳げる;およげる
` },

{ n: 28, title: "出張も多いし、試験もあるし……", topic: "ながら・ています (habit)・し・それに・それで", drills: [],
grammar: `
# V₁ ます-stem ながら V₂ | do V₂ while doing V₁
V₂ is the main action. Also used for long-term situations like 働きながら勉強する.
> 音楽を聞きながら食事します。 = I eat while listening to music.
# V て います (habit) | habitual action
> 毎朝ジョギングをしています。 = I go jogging every morning.
# plain form し、plain form し、～ | and, what's more ... (listing)
Lists reasons or points that all point the same way. Nouns and な-adjectives use だし.
> 鈴木さんはピアノも弾けるし、歌も歌えるし、ダンスもできます。 = Mr. Suzuki can play piano, sing, and dance.
# ～し、～から | giving reasons
Often only one reason is given with し, suggesting there are others.
> この店は値段も安いし、おいしいし、よく来ます。 = This shop is cheap and tasty, so I come here often.
# それに | moreover
> この店は安いし、それにおいしいです。 = This shop is cheap, and what's more, delicious.
# それで | and so; that's why
> それで、よくこの店に来るんです。 = That's why I come here often.
`,
ex: `
c|音楽を聞き＿＿＿食事します。|I eat while listening to music.|ながら|たり|ても|てから
c|＿＿ながら、テレビを見ます。（食べます）|I watch TV while eating.|食べ|食べて|食べる|食べた
c|毎朝ジョギングを＿＿＿＿。|I jog every morning.|しています|してあります|しました|してしまいます
c|この店は安い＿、おいしい＿、よく来ます。|This shop is cheap and tasty, so I come often.|し／し|から／から|けど／けど|て／て
c|あの先生は親切＿＿、教え方も上手です。|That teacher is kind, and good at teaching too.|だし|なし|し|でし
c|この部屋は広いです。＿＿＿、駅から近いです。|This room is spacious. Moreover, it's close to the station.|それに|それで|でも|それから
c|雨が降っていました。＿＿＿、タクシーで行きました。|It was raining. So I went by taxi.|それで|それに|でも|けど
o|働き/ながら/大学/で/勉強して/います。|I'm studying at university while working.
t|音楽を聞き（　）勉強します。|I study while listening to music.|ながら
` },

{ n: 29, title: "忘れ物をしてしまったんです", topic: "Result states and てしまう", drills: [],
grammar: `
# V て います (result state) | state that results from a change
Used with intransitive verbs: 開いています (is open), 壊れています (is broken), 落ちています (has fallen).
> 窓が閉まっています。 = The window is closed.
# N は V て います | topic form
When the thing is already known, use は.
> このいすは壊れています。 = This chair is broken.
# V て しまいました | ended up doing ... (regret)
Something unfortunate happened.
> 電車にかばんを忘れてしまいました。 = I left my bag on the train (oh no).
# V て しまいます／しまいました | finish ... completely
> シュミットさんが持ってきたワインは全部飲んでしまいました。 = We drank all the wine Mr. Schmidt brought.
# ありました | I found it!
Shows that you've found something.
> ［かばんが］ありましたよ。 = Here it is!
# Transitive vs intransitive | 開けます／開きます
Transitive verbs take を (someone does it). Intransitive verbs take が (it happens).
> ドアを開けます。ドアが開きます。 = I open the door. The door opens.
`,
ex: `
c|窓が＿＿＿います。|The window is open.|開いて|開けて|開って|開いた
c|このいすは＿＿＿います。|This chair is broken.|壊れて|壊して|壊って|壊れ
c|電気が＿＿＿います。|The light is on.|ついて|つけて|つく|つけ
c|電車にかさを忘れて＿＿＿＿＿＿。|I left my umbrella on the train (unfortunately).|しまいました|みました|おきました|ありました
c|宿題はもう＿＿＿しまいました。|I've already finished all my homework.|やって|やる|やり|やった
c|わたしはドア＿開けます。|I open the door.|を|が|に|で
c|ドア＿開きました。|The door opened.|が|を|に|で
c|あ、かぎが＿＿＿＿＿よ。いすの下に。|Oh, I found the key! It was under the chair.|ありました|いました|あります|しました
o|パスポート/を/なくして/しまいました。|I've lost my passport.
t|この袋は破れ（　）います。|This bag is torn.|て
` },

{ n: 30, title: "非常袋を準備しておかないと", topic: "てある・ておく・まだ～ている", drills: [],
grammar: `
# V て あります | has been done (on purpose)
Used with transitive verbs. Someone did it deliberately and the result remains. The object takes が.
> 机の上にメモが置いてあります。 = A memo has been left on the desk.
# N は V て あります | topic form
> メモは机の上に置いてあります。 = The memo has been put on the desk.
# ～ています vs ～てあります | natural state vs done on purpose
窓が開いています means the window is open. 窓が開けてあります means someone has opened it.
> 窓が閉めてあります。 = The window has been closed (by someone).
# V て おきます | do in advance / leave as is
For getting ready, taking precautions, or leaving something the way it is.
> 旅行のまえに、切符を買っておきます。 = I'll buy the tickets before the trip.
# まだ V て います | still ...
> まだ雨が降っています。 = It's still raining.
# とか | things like ... (listing)
A casual version of や. It can also follow verbs.
> どんなスポーツをしていますか。 ― テニスとか水泳とか。 = What sports do you do? — Tennis, swimming and so on.
`,
ex: `
c|カレンダーに予定が書い＿＿＿＿＿。|The schedule is written on the calendar.|てあります|ています|ておきます|てしまいます
c|机の上にメモ＿置いてあります。|A memo has been left on the desk.|が|を|に|で
c|旅行のまえに、切符を買っ＿＿＿＿＿。|I'll buy the tickets before the trip.|ておきます|てあります|ています|てしまいます
c|使ったはさみは元の所に戻し＿＿＿＿ください。|Please put the scissors back where they were after using them.|ておいて|てあって|ていて|てみて
c|窓は開け＿＿＿＿ください。|Please leave the window open.|ておいて|てあって|ていて|てみて
c|もう昼ですが、＿＿雨が降っています。|It's already noon but it's still raining.|まだ|もう|また|すぐ
c|休みの日は掃除＿＿洗濯＿＿をします。|On days off I do cleaning, laundry and that sort of thing.|とか／とか|し／し|から／から|まで／まで
c|窓が開け＿＿＿＿＿。（Someone opened it on purpose.）|The window has been opened.|てあります|ています|ておきます|てしまいます
o|パーティー/の/まえ/に/飲み物/を/冷やして/おきます。|I'll chill the drinks before the party.
t|玄関に花が飾って（　）。|Flowers have been arranged in the entrance.|あります
` },

{ n: 31, title: "料理を習おうと思っています", topic: "Volitional form, つもり, 予定", drills: ["vol"],
grammar: `
# Volitional form | Let's ... (plain)
Group I: change the い-row sound to the お-row and add う (書こう, 飲もう). Group II: ～よう (食べよう). Group III: しよう, 来よう (こよう).
> ちょっと休もうか。 = Shall we take a little break?
# volitional と 思って います | I'm thinking of ...
と思っています is for a plan you've had for a while. と思います is for a decision made now.
> 週末は海に行こうと思っています。 = I'm thinking of going to the sea this weekend.
# V dict／V ない つもりです | intend (not) to ...
A firmer intention than volitional + と思っています.
> 国へ帰っても、柔道を続けるつもりです。 = I intend to keep doing judo after I go home.
# V dict／N の 予定です | be scheduled to ...
A fixed plan, often not entirely up to the speaker.
> ７月の終わりにドイツへ出張する予定です。 = I'm scheduled to go to Germany on business at the end of July.
# まだ V て いません | have not ... yet
> 銀行はまだ開いていません。 = The bank isn't open yet.
`,
ex: `
c|疲れたね。ちょっと休＿＿か。|I'm tired. Shall we take a break?|もう|みよう|まよう|めよう
c|週末は海に＿＿＿と思っています。|I'm thinking of going to the beach this weekend.|行こう|行く|行きます|行って
c|国へ帰っても、柔道を続ける＿＿＿です。|I intend to keep doing judo after returning home.|つもり|ばかり|ところ|あいだ
c|あしたからたばこは吸わない＿＿＿です。|I intend not to smoke from tomorrow.|つもり|予定|ばかり|ところ
c|７月の終わりにドイツへ出張する＿＿です。|I'm scheduled to go to Germany on business at the end of July.|予定|ばかり|ところ|ため
c|銀行はまだ開い＿＿＿＿＿。|The bank isn't open yet.|ていません|ていました|てありません|ています
c|レポートはもう書きましたか。― いいえ、まだ書い＿＿＿＿＿。|Have you written the report? — No, not yet.|ていません|ませんでした|ていませんでした|てしまいました @ "Not yet" is まだ～ていません.
c|あしたは早く起き＿＿と思います。|I think I'll get up early tomorrow.|よう|ろう|おう|く
o|来年/結婚しよう/と/思って/います。|I'm thinking of getting married next year.
t|夏休みはどこへ行く（　）ですか。― 北海道へ行くつもりです。|Where do you intend to go this summer? — I intend to go to Hokkaido.|つもり
` },

{ n: 32, title: "病気かもしれません", topic: "ほうがいい・でしょう・かもしれない", drills: [],
grammar: `
# V た／V ない ほうが いいです | you'd better (not) ...
Advice. Positive advice uses the た-form.
> 毎日運動したほうがいいです。熱があるときは、おふろに入らないほうがいいです。 = You should exercise every day. When you have a fever, you'd better not take a bath.
# plain form でしょう | probably ...
The speaker's guess. Nouns and な-adjectives drop だ.
> あしたは雨が降るでしょう。 = It will probably rain tomorrow.
# plain form かもしれません | might ...
Less certain than でしょう.
> 約束の時間に間に合わないかもしれません。 = I might not make it in time.
# きっと／たぶん／もしかしたら | surely / probably / maybe
きっと is strong. たぶん goes with でしょう; もしかしたら goes with かもしれません.
> もしかしたら、３月に卒業できないかもしれません。 = Maybe I won't be able to graduate in March.
# 何か 心配な こと | something + adjective
> 何か心配なことがありますか。 = Is there something worrying you?
`,
ex: `
c|毎日運動し＿＿＿＿いいです。|You should exercise every day.|たほうが|るほうが|てほうが|ほうが
c|熱があるときは、おふろに入ら＿＿＿＿＿いいです。|When you have a fever, you'd better not take a bath.|ないほうが|なかったほうが|ないで|なくて
c|あしたは雨が降る＿＿＿＿。|It will probably rain tomorrow.|でしょう|ましょう|ませんか|ないで
c|あしたは晴れ＿＿＿＿。|It'll probably be sunny tomorrow.|でしょう|だでしょう|なでしょう|のでしょう @ Nouns and な-adjectives drop だ before でしょう.
c|約束の時間に間に合わない＿＿＿＿＿＿＿。|I might not make it on time.|かもしれません|でしょうか|ほうがいいです|つもりです
c|＿＿＿＿＿＿、３月に卒業できないかもしれません。|Maybe I won't be able to graduate in March.|もしかしたら|きっと|ぜひ|いくら
c|＿＿＿、うまくいきますよ。|It will surely go well.|きっと|もしかしたら|なかなか|あまり
c|何か心配＿ことがありますか。|Is there anything you're worried about?|な|の|に|で
o|あまり/無理/を/しない/ほう/が/いい/です/よ。|You'd better not overdo it.
t|今晩は星が見える（　）。|You'll probably be able to see the stars tonight.|でしょう
` },

{ n: 33, title: "これはどういう意味ですか", topic: "Imperative and prohibition; quoting messages", drills: ["imp"],
grammar: `
# Imperative form | Do ...! (command)
Group I: change the い-row sound to the え-row (書け, 急げ). Group II: ～ろ (食べろ). Group III: しろ, 来い (こい). Used mainly by men, on signs, when cheering at sports, and in emergencies.
> 急げ！ = Hurry!
# V dict な | Don't ...! (prohibition)
> 動くな！ = Don't move!
# X は Y という 意味です | X means Y
To ask, say "X は どういう 意味ですか".
> この漢字は「止まれ」という意味です。 = This kanji means "stop".
# 「S」／plain form と 書いて あります | It says ...
For signs and written text.
> あの漢字は何と書いてありますか。 ― 「使用禁止」と書いてあります。 = What does that sign say? — It says "Do not use".
# 「S」／plain form と 言って いました | (someone) said ...
For passing on a message.
> 田中さんは「あした休みます」と言っていました。 = Mr. Tanaka said he'll be off tomorrow.
# 「S」と 伝えて いただけませんか | Could you tell (someone) ...?
Asks someone to pass on a message.
> ワンさんに「あとで電話をください」と伝えていただけませんか。 = Could you tell Mr. Wang to call me later?
`,
ex: `
c|急＿！|Hurry!|げ|ぐ|ご|ぎ
c|早く寝＿！|Go to bed early!|ろ|れ|よ|な
c|ここでたばこを吸う＿！|Don't smoke here!|な|ろ|て|ね
c|この漢字はどういう＿＿ですか。― 「止まれ」という意味です。|What does this kanji mean? — It means "stop".|意味|こと|もの|言葉
c|あそこに何と書い＿＿＿＿か。|What does it say over there?|てあります|ています|ておきます|てみます
c|田中さんは「あしたは休みます」と言っ＿＿＿＿＿。|Mr. Tanaka said, "I'll be off tomorrow."|ていました|てありました|てしまいました|ておきました
c|ワンさんに会議は10時からだ＿伝えていただけませんか。|Could you tell Mr. Wang the meeting starts at 10?|と|を|に|が
c|「立入禁止」は「入る＿」という意味です。|"立入禁止" means "Do not enter".|な|ろ|て|ね
o|この/マーク/は/どういう/意味/です/か。|What does this mark mean?
t|走（　）！（走る）|Run!|れ
` },

{ n: 34, title: "わたしがしたとおりに、してください", topic: "とおりに・あとで・て／ないで (manner)", drills: [],
grammar: `
# V₁ た／V₁ dict／N の とおりに、V₂ | do V₂ exactly as ...
Use the dictionary form for something about to be done or said, and the た-form for something already done.
> わたしが言うとおりに、書いてください。わたしがしたとおりに、してください。 = Write exactly as I say. Do exactly as I did.
# V₁ た／N の あとで、V₂ | after ...
Simple time order. ～てから puts more weight on doing one thing first.
> 仕事が終わったあとで、飲みに行きます。 = I'll go for a drink after work.
# V₁ て／V₁ ないで V₂ | with / without doing V₁
Describes how V₂ is done.
> しょうゆをつけて食べます。しょうゆをつけないで食べます。 = I eat it with soy sauce. I eat it without soy sauce.
# V₁ ないで、V₂ | instead of V₁, V₂
> 日曜日はどこも行かないで、うちでゆっくり休みます。 = On Sunday I'll rest at home instead of going out.
`,
ex: `
c|わたしが言う＿＿＿＿、書いてください。|Please write exactly as I say.|とおりに|あとで|ように|ために
c|説明書＿＿＿＿＿、組み立ててください。|Please assemble it following the manual.|のとおりに|のあとで|とおりに|なとおりに
c|仕事が終わった＿＿＿、飲みに行きます。|I'll go for a drink after work.|あとで|まえに|とおりに|ながら
c|食事の＿＿＿、薬を飲んでください。|Please take the medicine after meals.|あとで|まえで|ために|とおり
c|しょうゆをつけ＿食べます。|We eat it dipped in soy sauce.|て|ても|たら|ては
c|傘を持た＿＿＿出かけました。|I went out without an umbrella.|ないで|なくて|なければ|ないと
c|日曜日はどこも行か＿＿＿、うちで休みます。|On Sunday I won't go anywhere; I'll rest at home.|ないで|なくても|ないと|なければ
o|ミルク/を/入れないで/コーヒー/を/飲みます。|I drink coffee without milk.
o|映画/を/見た/あとで、/食事/を/しましょう。|Let's eat after watching the movie.
t|わたしがやった（　）、やってください。|Please do it the way I did.|とおりに;通りに
` },

{ n: 35, title: "旅行社へ行けば、わかります", topic: "ば conditional and なら", drills: ["ba"],
grammar: `
# Conditional ば-form | if ...
Group I: change the い-row sound to the え-row and add ば (書けば). Group II: ～れば (食べれば). Group III: すれば, 来れば (くれば). い-adjectives: ～ければ (高ければ). Nouns and な-adjectives: なら.
> ボタンを押せば、窓が開きます。 = If you press the button, the window opens.
# ～ば (necessary condition) | if (only) ...
Says what must happen for the result. If both clauses have the same subject and the verb is an action, the main clause usually can't be a request or wish.
> 時間があれば、行きます。 = If I have time, I'll go.
# N なら、～ | If it's N ... / As for N ...
Picks up a topic the other person raised and gives information or advice.
> 温泉なら、白馬がいいですよ。 = If it's hot springs you want, Hakuba is good.
# 疑問詞 V ば いいですか | What / how should I ...?
Similar to ～たらいいですか.
> 本を借りたいんですが、どうすればいいですか。 = I'd like to borrow a book. What should I do?
# V ば V dict ほど | the more ..., the more ...
> パソコンは使えば使うほど上手になります。 = The more you use a computer, the better you get.
`,
ex: `
c|ボタンを押＿＿、窓が開きます。|If you press the button, the window opens.|せば|すば|しば|さば
c|時間があ＿＿、行きます。|If I have time, I'll go.|れば|りば|るば|らば
c|安＿＿＿、買います。|If it's cheap, I'll buy it.|ければ|いれば|くれば|れば
c|天気がよ＿＿＿、富士山が見えます。|If the weather's good, you can see Mt Fuji.|ければ|いれば|くれば|れば @ いい → よければ.
c|温泉＿＿、白馬がいいですよ。|If it's hot springs you're after, Hakuba is good.|なら|れば|ければ|でも
c|本を借りたいんですが、どう＿＿＿いいですか。|I'd like to borrow a book. What should I do?|すれば|しれば|すると|して
c|パソコンは使えば使う＿＿上手になります。|The more you use a computer, the better you get.|ほど|まで|だけ|より
c|考えれば考える＿＿、わからなくなります。|The more I think, the less I understand.|ほど|より|しか|ばかり
o|この/ボタン/を/押せば、/お湯/が/出ます。|If you press this button, hot water comes out.
t|あした雨が（　）、試合は中止です。（降ります）|If it rains tomorrow, the match will be cancelled.|降れば;ふれば
` },

{ n: 36, title: "頭と体を使うようにしています", topic: "ように・ようになる・ようにする", drills: [],
grammar: `
# V₁ dict／V₁ ない ように、V₂ | do V₂ so that V₁
V₁ is something you can't simply choose to do (potential verbs, なる, 見える, ない-forms). V₂ is a deliberate action.
> 速く泳げるように、毎日練習しています。忘れないように、メモしてください。 = I practise every day so I can swim fast. Please make a note so you don't forget.
# V dict ように なります | come to (be able to) ...
A change in ability or habit. The negative is ～なくなりました.
> 毎日練習すれば、泳げるようになります。 = If you practise every day, you'll be able to swim.
# V dict／V ない ように します | try to ...; make a point of ...
ようにしています means a habit you keep up.
> 毎日運動するようにしています。 = I make a point of exercising every day.
# V dict／V ない ように して ください | Please make sure to (not) ...
Softer than ～てください. Used about ongoing behaviour.
> あしたは絶対に遅れないようにしてください。 = Please make sure you're not late tomorrow.
`,
ex: `
c|速く泳げる＿＿＿、毎日練習しています。|I practise every day so that I can swim fast.|ように|ために|ほど|とおり @ 泳げる isn't something you just choose to do (potential form), so use ように, not ために.
c|忘れない＿＿＿、メモしてください。|Please make a note so you don't forget.|ように|ために|ないで|ほど
c|毎日練習すれば、泳げる＿＿＿＿＿＿。|If you practise every day, you'll become able to swim.|ようになります|ようにします|ようにしてください|ためになります
c|最近、新聞が読める＿＿＿＿＿＿＿＿。|I've recently become able to read newspapers.|ようになりました|ようにしました|ようにしています|ためになりました
c|毎日運動する＿＿＿＿＿＿＿＿。|I make a point of exercising every day.|ようにしています|ようになっています|ためにしています|ようにいます
c|あしたは遅れない＿＿＿＿＿＿＿＿＿。|Please make sure not to be late tomorrow.|ようにしてください|ようになってください|ためにしてください|ようにください
c|甘い物を食べ＿＿ようにしています。|I try not to eat sweets.|ない|なく|ないで|なかった
o|風邪/を/ひかない/ように、/セーター/を/着ます。|I wear a sweater so I don't catch a cold.
t|日本語が話せる（　）なりました。|I've become able to speak Japanese.|ように
` },

{ n: 37, title: "海を埋め立てて造られました", topic: "Passive verbs", drills: ["pass"],
grammar: `
# Passive verbs | be ...ed
Group I: change the い-row sound to the あ-row and add れる (書かれる, 言われる). Group II: ～られる (食べられる). Group III: される, 来られる (こられる). Passive verbs conjugate like Group II verbs.
> 先生に褒められました。 = I was praised by the teacher.
# N₁ は N₂ に passive | N₁ is ...ed by N₂
The person who does the action takes に.
> わたしは先生に注意されました。 = I was warned by the teacher.
# N₁ は N₂ に N₃ を passive | have N₃ ...ed by N₂
Often means the subject was bothered by what happened to something of theirs.
> わたしは犬に手をかまれました。 = I got bitten on the hand by a dog.
# N (thing) が／は passive | impersonal passive
Used when who did it doesn't matter: events, products, things.
> 大阪で展覧会が開かれます。 = An exhibition will be held in Osaka.
# N によって passive | by N (creator)
For works, inventions and discoveries.
> 「源氏物語」は紫式部によって書かれました。 = The Tale of Genji was written by Murasaki Shikibu.
# N から／で 造られます | made from / made of
Use から for raw materials that change (beer from barley), and で for materials you can still see (a house made of wood).
> ビールは麦から造られます。 = Beer is made from barley.
`,
ex: `
c|わたしは先生に褒め＿＿＿＿＿。|I was praised by the teacher.|られました|させました|れました|ました
c|わたしは母に＿＿＿＿＿。（叱ります）|I was scolded by my mother.|叱られました|叱りました|叱らせました|叱れました
c|わたしは犬＿手をかまれました。|My hand was bitten by a dog.|に|を|が|で
c|わたしは弟＿パソコンを壊されました。|My little brother broke my computer.|に|を|が|で
c|大阪で国際会議が＿＿＿＿＿。|An international conference will be held in Osaka.|開かれます|開きます|開けます|開かせます
c|「源氏物語」は紫式部＿＿＿＿書かれました。|The Tale of Genji was written by Murasaki Shikibu.|によって|から|で|を @ Creators of works and inventions take によって.
c|ビールは麦＿＿造られます。|Beer is made from barley.|から|で|に|を
c|昔、日本の家は木＿造られました。|In the past, Japanese houses were built of wood.|で|から|に|を @ で for materials you can still see; から for raw materials that are transformed.
o|この/お寺/は/600年/前/に/建てられました。|This temple was built 600 years ago.
t|わたしは電車で足を（　）。（踏みます → passive past）|Someone stepped on my foot on the train.|踏まれました;ふまれました
` },

{ n: 38, title: "片づけるのが好きなんです", topic: "Nominalizer の", drills: [],
grammar: `
# V plain の は adj です | doing ... is ~
の turns a verb phrase into a noun.
> テニスをするのは楽しいです。 = Playing tennis is fun.
# V plain の が adj です | like / be good at doing ...
Used with 好き, 嫌い, 上手, 下手, 早い and 遅い.
> わたしは花を育てるのが好きです。 = I like growing flowers.
# V plain の を 忘れました | forgot to ...
> かぎをかけるのを忘れました。 = I forgot to lock the door.
# V plain の を 知って いますか | Do you know that ...?
> 鈴木さんが来月結婚するのを知っていますか。 = Do you know Mr. Suzuki is getting married next month?
# plain form の は N です | It's N that ... (emphasis)
Puts the focus on N as the key information.
> 初めて会ったのはいつですか。 ― ３年前です。 = When was it you first met? — Three years ago.
# こと vs の | こと in set phrases
こと is used in set phrases like ことができます and 趣味は～ことです. の is used with verbs of seeing and hearing (見えます, 聞こえます).
> 子どもたちが遊んでいるのが見えます。 = I can see children playing.
`,
ex: `
c|テニスをする＿＿楽しいです。|Playing tennis is fun.|のは|のを|のに|ので
c|わたしは絵をかく＿＿好きです。|I like drawing.|のが|のを|のに|ので
c|かぎをかける＿＿忘れました。|I forgot to lock the door.|のを|のが|のは|のに
c|鈴木さんが来月結婚する＿＿知っていますか。|Do you know Mr. Suzuki is getting married next month?|のを|のが|のは|のに
c|わたしが生まれた＿＿北海道の小さな村です。|Where I was born is a small village in Hokkaido.|のは|のが|のを|ので
c|わたしの趣味は写真を撮る＿＿です。|My hobby is taking photos.|こと|の|もの|ところ @ Set phrases like 趣味は～ことです use こと, not の.
c|ミラーさんは歩く＿＿速いです。|Mr. Miller walks fast.|のが|のを|のに|ので
o|一人/で/山/に/登る/の/は/危ない/です。|Climbing mountains alone is dangerous.
o|宿題/を/持って/くる/の/を/忘れました。|I forgot to bring my homework.
t|星を見る（　）が好きです。|I like looking at the stars.|の
` }
);
