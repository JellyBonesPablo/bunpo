// Minna no Nihongo Shokyū I, lessons 1–13: grammar overviews and exercises.
//
// grammar:  "# pattern | meaning", then note lines, then "> Japanese = English" examples.
// ex:       c|question with ＿|English|correct|wrong|wrong...   (multiple choice; first option is correct)
//           o|tile/tile/tile|English|alternative answer;...      (put the tiles in order)
//           t|question with （　）|English|answer;answer        (type the answer; kana or kanji)
//           Optional " @ note" at the end of a line is shown after answering.
// drills:   generated conjugation drills (see js/conj.js).
window.LESSONS = window.LESSONS || [];
LESSONS.push(
{ n: 1, title: "はじめまして", topic: "Introductions: は・です・か・も・の", drills: [],
grammar: `
# N₁ は N₂ です | N₁ is N₂
は (read "wa") marks the topic: what you are talking about. です ends a polite statement.
> わたしはマイク・ミラーです。 = I am Mike Miller.
# N₁ は N₂ じゃ（では）ありません | N₁ is not N₂
The negative of です. じゃ is conversational; では is more formal and used in writing.
> サントスさんは学生じゃありません。 = Mr. Santos is not a student.
# S か | Question marker
Put か at the end of a sentence to make a question. The word order doesn't change. Answer with はい or いいえ.
> ミラーさんはアメリカ人ですか。 ― はい、アメリカ人です。 = Is Mr. Miller American? — Yes, he is.
# N も | N too / also
Use も instead of は when the same thing is true of another topic.
> わたしも会社員です。 = I'm a company employee too.
# N₁ の N₂ | N₂ of / belonging to N₁
の links two nouns. N₁ describes N₂, e.g. the company someone works for.
> ミラーさんはIMCの社員です。 = Mr. Miller is an employee of IMC.
# ～さん・～歳 | Name suffix; age
Add さん to other people's names, never to your own. Ask someone's age with 何歳 or, more politely, おいくつ.
> テレーザちゃんは何歳ですか。 ― ９歳です。 = How old is Teresa? — She's nine.
`,
ex: `
c|わたし＿マイク・ミラーです。|I am Mike Miller.|は|を|に|の
c|ミラーさんは会社員です。わたし＿会社員です。|Mr. Miller is a company employee. I am one too.|も|は|の|か
c|ミラーさんはIMC＿社員です。|Mr. Miller is an IMC employee.|の|も|は|か
c|あの方はどなたです＿。|Who is that person?|か|も|の|は
c|わたしは学生＿＿＿＿＿＿。|I am not a student.|じゃありません|です|ですか|もです
c|「ワンさんは医者ですか。」「はい、＿＿＿＿。」|"Is Mr. Wang a doctor?" "Yes, he is."|医者です|医者じゃありません|ワンさんです|学生です
c|自己紹介：正しいのは？|Introducing yourself: which is correct?|わたしはミラーです。|わたしはミラーさんです。 @ Never use さん with your own name.
o|わたし/は/IMC/の/社員/です。|I am an IMC employee.
o|サントスさん/は/学生/じゃ/ありません。|Mr. Santos is not a student.
o|あの方/は/どなた/です/か。|Who is that person?
t|カリナさんは富士大学（　）学生です。|Karina is a student at Fuji University.|の
t|グプタさん（　）会社員です。（ミラーさんも会社員です）|Mr. Gupta is also a company employee.|も
t|テレーザちゃんは（　）歳ですか。― ９歳です。|How old is Teresa? — She's nine.|なん;何
` },

{ n: 2, title: "ほんの気持ちです", topic: "これ・この・それ・あれ, の", drills: [],
grammar: `
# これ／それ／あれ | this / that / that over there
Pronouns used on their own (no noun after them). これ is near me, それ is near you, and あれ is away from both of us.
> これは辞書です。 = This is a dictionary.
# この／その／あの N | this / that / that ... + noun
These must always be followed by a noun.
> この本はわたしのです。 = This book is mine.
# そうです／そうじゃありません | Yes, it is / No, it isn't
Short answers to noun questions. ちがいます ("that's wrong") is also common for "no".
> 「それはテレホンカードですか。」「はい、そうです。」 = "Is that a phone card?" "Yes, it is."
# S₁ か、S₂ か | Is it S₁ or S₂?
A choice question. Answer with the choice itself, not はい／いいえ.
> それは「９」ですか、「７」ですか。 ― 「９」です。 = Is that a 9 or a 7? — It's a 9.
# N₁ の N₂ (content) | N₂ about N₁
の also shows what something is about or what kind it is.
> これはコンピューターの本です。 = This is a book about computers.
# N の (replacing a noun) | N's (one)
If the noun is obvious, you can drop it after の. This doesn't work for people.
> あれはだれのかばんですか。 ― 佐藤さんのです。 = Whose bag is that? — It's Ms. Sato's.
`,
ex: `
c|＿＿本はわたしのです。|This book is mine.|この|これ|ここ|どれ @ この must be followed by a noun; これ stands alone.
c|＿＿は何ですか。― それは時計です。|What is this? — That's a watch.|これ|この|あの|どの
c|それは何＿本ですか。― 日本語の本です。|What is that book about? — It's a Japanese book.|の|は|も|か
c|「これはボールペンですか。」「いいえ、＿＿＿＿＿＿＿＿。」|"Is this a ballpoint pen?" "No, it isn't."|そうじゃありません|そうです|ボールペンです|それです
c|そのかばんはだれ＿ですか。|Whose is that bag?|の|か|も|が
c|それは「あ」です＿、「お」ですか。|Is that "a" or "o"?|か|も|の|は
o|あれ/は/だれ/の/かさ/です/か。|Whose umbrella is that?
o|この/かぎ/は/わたし/の/です。|This key is mine.
o|これ/は/自動車/の/雑誌/です。|This is a car magazine.
t|それは（　）の雑誌ですか。― 車の雑誌です。|What is that magazine about? — It's a car magazine.|なん;何
t|この手帳はだれのですか。― わたし（　）です。|Whose diary is this? — It's mine.|の
` },

{ n: 3, title: "これをください", topic: "ここ・どこ・いくら", drills: [],
grammar: `
# ここ／そこ／あそこ | here / there / over there
Place words that follow the same pattern as これ／それ／あれ. The polite versions are こちら／そちら／あちら.
> ここは食堂です。 = This is the dining hall.
# N は place です | N is at (place)
Says where something or someone is.
> 電話はあそこです。 = The telephone is over there.
# どこ／どちら | where (どちら is polite)
どちら is also used politely to ask which company, school or country.
> 会社はどちらですか。 ― IMCです。 = Which company do you work for? — IMC.
# N₁ の N₂ (origin / maker) | N₂ made in / by N₁
> これは日本のワインです。 = This is Japanese wine.
# いくら | how much (price)
> この時計はいくらですか。 ― 18,600円です。 = How much is this watch? — It's 18,600 yen.
# N を ください | I'll take N / please give me N
A simple way to buy something in a shop.
> じゃ、これをください。 = Well then, I'll take this one.
`,
ex: `
c|トイレは＿＿ですか。― あそこです。|Where is the toilet? — It's over there.|どこ|だれ|何|いくら
c|お国は＿＿＿ですか。― アメリカです。|Which country are you from? — America.|どちら|どれ|だれ|いくら @ どちら is the polite form of どこ.
c|このネクタイは＿＿＿ですか。― 1,500円です。|How much is this tie? — It's 1,500 yen.|いくら|どこ|何|だれ
c|これはイタリア＿靴です。|These are Italian shoes.|の|は|も|を
c|ミラーさんは＿＿ですか。― 会議室です。|Where is Mr. Miller? — He's in the meeting room.|どこ|どれ|だれ|どの
c|じゃ、これ＿ください。|Well then, I'll take this.|を|は|の|も
o|エレベーター/は/あそこ/です。|The elevator is over there.
o|これ/は/どこ/の/ワイン/です/か。|Where is this wine from?
o|うち/は/こちら/です。|My house is this way.
t|ここ（　）受付です。|This is the reception.|は
t|あのかばんは（　）ですか。― 3,000円です。|How much is that bag? — 3,000 yen.|いくら
` },

{ n: 4, title: "そちらは何時から何時までですか", topic: "Time and ます-verbs: に・から・まで", drills: ["masu"],
grammar: `
# 今 ～時～分です | It's ~:~ now
Hours use 時 and minutes use 分 (ふん／ぷん). 半 means half past.
> 今４時５分です。 = It's 4:05 now.
# V ます／ません／ました／ませんでした | Polite verb forms
Non-past (habits and the future), negative, past and past negative. All four use the same verb stem.
> きのう勉強しませんでした。 = I didn't study yesterday.
# N (time) に V | at (a time)
Use に with specific times like 6時, 日曜日 or 4月. Don't use it with relative times like 今日, あした or 毎朝.
> ６時に起きます。 = I get up at six.
# N₁ から N₂ まで | from N₁ to N₂
Each half can also be used alone: ９時から, ５時まで.
> ９時から５時まで働きます。 = I work from nine to five.
# N₁ と N₂ | N₁ and N₂
Joins nouns only, not verbs or sentences.
> 銀行の休みは土曜日と日曜日です。 = The bank is closed on Saturdays and Sundays.
# S ね | ..., isn't it? (agreement / sympathy)
> 毎日10時まで勉強します。 ― 大変ですね。 = I study until 10 every day. — That's tough.
`,
ex: `
c|わたしは毎朝６時＿起きます。|I get up at six every morning.|に|で|を|と
c|正しい文はどれ？|Which sentence is correct?|あした働きます。|あしたに働きます。|あしたを働きます。 @ Relative time words like あした, 毎日 and 今日 take no に.
c|昼休みは12時＿＿１時までです。|Lunch break is from 12 to 1.|から|まで|と|に
c|きのう勉強＿＿＿＿＿＿。|I didn't study yesterday.|しませんでした|しません|しました|します
c|図書館の休みは月曜日＿木曜日です。|The library is closed on Mondays and Thursdays.|と|から|も|の
c|毎晩12時まで勉強します。― 大変です＿。|I study until 12 every night. — That's tough.|ね|か|も|の
o|わたし/は/９時/から/５時/まで/働きます。|I work from 9 to 5.
o|きのう/の/晩/勉強しました/か。|Did you study last night?
t|けさ何時（　）起きましたか。― ７時に起きました。|What time did you get up this morning? — At 7.|に
t|今、何時ですか。― ４時（　）です。（4:30）|What time is it now? — It's half past four.|はん;半
` },

{ n: 5, title: "この電車は甲子園へ行きますか", topic: "Going places: へ・で・と・いつ", drills: [],
grammar: `
# N (place) へ 行きます／来ます／帰ります | go / come / return to N
へ (read "e") marks the direction of movement. に can also be used.
> 京都へ行きます。 = I'm going to Kyoto.
# どこ［へ］も 行きません | not go anywhere
A question word + も + a negative verb means "not at all" (何も, だれも, どこも).
> 日曜日どこ［へ］も行きませんでした。 = I didn't go anywhere on Sunday.
# N (vehicle) で | by (transport)
For walking, use 歩いて without で.
> 電車で行きます。 = I go by train.
# N (person／animal) と V | with (someone)
"Alone" is ひとりで.
> 家族と日本へ来ました。 = I came to Japan with my family.
# いつ | when
いつ never takes に.
> いつ日本へ来ましたか。 ― ３月25日に来ました。 = When did you come to Japan? — On March 25th.
# S よ | (telling the listener something new)
Emphasizes information the listener doesn't know.
> この電車は甲子園へ行きませんよ。 = This train doesn't go to Koshien, you know.
`,
ex: `
c|あした京都＿行きます。|I'm going to Kyoto tomorrow.|へ|で|を|と
c|タクシー＿うちへ帰りました。|I went home by taxi.|で|へ|と|に
c|家族＿日本へ来ました。|I came to Japan with my family.|と|で|へ|も
c|駅から＿＿＿帰りました。|I walked home from the station.|歩いて|歩きで|足で|歩くで
c|日曜日どこ［へ］も＿＿＿＿＿＿＿。|I didn't go anywhere on Sunday.|行きませんでした|行きました|行きます|来ました
c|＿＿日本へ来ましたか。― 去年の３月です。|When did you come to Japan? — March last year.|いつ|いつに|どこ|何で @ いつ takes no に.
c|この電車は甲子園へ行きません＿。次の普通ですよ。|This train doesn't go to Koshien, you know. It's the next local train.|よ|か|ね|と
o|わたし/は/ひとりで/東京/へ/来ました。|I came to Tokyo alone.|わたしは東京へひとりで来ました。
o|何/で/大阪/へ/行きます/か。|How are you going to Osaka?|大阪へ何で行きますか。
t|だれ（　）京都へ行きますか。― 友達と行きます。|Who are you going to Kyoto with? — With a friend.|と
` },

{ n: 6, title: "いっしょに行きませんか", topic: "Actions and invitations: を・で・ませんか・ましょう", drills: [],
grammar: `
# N を V | を marks the direct object
を is pronounced "o".
> ジュースを飲みます。 = I drink juice.
# N を します | do N
する is used with many nouns, like サッカー, 宿題 and パーティー.
> 友達とサッカーをします。 = I play soccer with friends.
# 何を しますか | What do you do?
> 月曜日何をしますか。 ― 京都へ行きます。 = What will you do on Monday? — I'll go to Kyoto.
# N (place) で V | at (place of action)
で marks where an action happens. Compare へ for movement and に for where something exists.
> 駅で新聞を買います。 = I buy a newspaper at the station.
# V ませんか | Won't you...? (invitation)
A polite invitation. It considers the listener's feelings more than ましょう does.
> いっしょに京都へ行きませんか。 ― ええ、いいですね。 = Won't you come to Kyoto with me? — Yes, sounds good.
# V ましょう | Let's ...
Used to make a proposal, or to accept an invitation.
> ちょっと休みましょう。 = Let's take a short break.
`,
ex: `
c|毎朝パン＿食べます。|I eat bread every morning.|を|で|へ|が
c|駅＿新聞を買います。|I buy a newspaper at the station.|で|に|を|へ
c|日曜日テニス＿します。|I play tennis on Sundays.|を|で|が|に
c|いっしょに映画を見＿＿＿か。― ええ、いいですね。|Won't you watch a movie with me? — Yes, sounds good.|ません|ます|ましょう|ました
c|ちょっと休み＿＿＿＿。|Let's take a short break.|ましょう|ませんか|ません|ました
c|けさ何＿食べましたか。― 何も食べませんでした。|What did you eat this morning? — I didn't eat anything.|を|で|も|が
o|デパート/で/靴/を/買いました。|I bought shoes at the department store.
o|いっしょに/昼ごはん/を/食べません/か。|Won't you eat lunch with me?
o|わたし/は/図書館/で/手紙/を/書きます。|I write letters at the library.
t|きのう何（　）しましたか。― 本を読みました。|What did you do yesterday? — I read a book.|を
` },

{ n: 7, title: "ごめんください", topic: "Tools and giving/receiving: で・あげます・もらいます・もう", drills: [],
grammar: `
# N (tool／means) で V | with / by means of
> はしで食べます。 = I eat with chopsticks.
# 「word」は ～語で 何ですか | How do you say ... in (language)?
> 「ありがとう」は英語で何ですか。 ― 「Thank you」です。 = How do you say "arigatou" in English? — "Thank you."
# N (person) に あげます／貸します／教えます | give / lend / teach to someone
に marks the person who receives. It works the same way with 書きます, 送ります and 電話をかけます.
> わたしは木村さんに花をあげました。 = I gave flowers to Ms. Kimura.
# N (person) に もらいます／借ります／習います | receive / borrow / learn from someone
Here に marks the source. から can be used instead of に.
> わたしはカリナさんにチョコレートをもらいました。 = I received chocolate from Karina.
# もう V ました | have already ...
To answer "not yet", say いいえ、まだです.
> もう荷物を送りましたか。 ― いいえ、まだです。 = Have you sent the package yet? — No, not yet.
`,
ex: `
c|はし＿ごはんを食べます。|I eat rice with chopsticks.|で|を|に|と
c|「さようなら」は英語＿何ですか。|How do you say "sayounara" in English?|で|の|に|は
c|わたしは山田さん＿花をあげました。|I gave flowers to Ms. Yamada.|に|で|を|と
c|わたしは父＿時計をもらいました。|I received a watch from my father.|に|で|を|へ
c|もう昼ごはんを食べましたか。― いいえ、＿＿＿＿。|Have you eaten lunch yet? — No, not yet.|まだです|もうです|食べません|もう食べました
c|わたしはカリナさんにCDを＿＿＿＿＿。|I lent Karina a CD.|貸しました|借りました|もらいました|習いました
o|わたし/は/ワンさん/に/日本語/を/教えます。|I teach Japanese to Mr. Wang.
o|ミラーさん/は/グプタさん/に/本/を/借りました。|Mr. Miller borrowed a book from Mr. Gupta.
t|わたしは友達（　）メールを送りました。|I sent an email to a friend.|に
t|もう新幹線の切符を買いましたか。― はい、（　）買いました。|Have you bought the Shinkansen ticket yet? — Yes, I already bought it.|もう
` },

{ n: 8, title: "そろそろ失礼します", topic: "Adjectives: い・な, とても・あまり, が (but)", drills: ["adjneg"],
grammar: `
# N は な-adj［な］です／い-adj です | Adjectives as predicates
な-adjectives drop な before です. い-adjectives keep their い.
> ワット先生は親切です。富士山は高いです。 = Mr. Watt is kind. Mt. Fuji is high.
# Negative adjectives | ～じゃありません／～くないです
For な-adjectives, use 静かじゃありません. For い-adjectives, replace い with くないです. Note that いい becomes よくないです.
> この本はおもしろくないです。 = This book isn't interesting.
# Adjective + N | Modifying nouns
な-adjectives take な before a noun (静かな町). い-adjectives go directly before the noun (高い山).
> 奈良は静かな町です。 = Nara is a quiet town.
# とても／あまり | very / not very
あまり is only used with negatives.
> あまり寒くないです。 = It's not very cold.
# N は どうですか／どんな N | How is N? / What kind of N?
どう asks for an impression. どんな is followed by a noun.
> 日本の生活はどうですか。 ― 楽しいです。 = How is life in Japan? — It's fun.
# S₁ が、S₂ | S₁, but S₂
Use そして ("and") to join two sentences that point the same way.
> 日本の食べ物はおいしいですが、高いです。 = Japanese food is tasty but expensive.
`,
ex: `
c|奈良は静か＿町です。|Nara is a quiet town.|な|の|い|で
c|このカメラは＿＿＿＿＿。|This camera isn't good.|よくないです|いくないです|いいじゃありません|いいくないです @ いい → よくないです.
c|この本はあまり＿＿＿＿＿＿＿＿。|This book isn't very interesting.|おもしろくないです|おもしろいです|とてもおもしろいです|おもしろいじゃありません
c|ハンサム＿人ですね。|What a handsome person!|な|い|の|で
c|日本の生活は＿＿ですか。― 楽しいです。|How is life in Japan? — It's fun.|どう|どんな|何|どれ
c|奈良は＿＿＿町ですか。― 古い町です。|What kind of town is Nara? — It's an old town.|どんな|どう|どの|何の
c|日本の食べ物はおいしいです＿、高いです。|Japanese food is tasty, but expensive.|が|から|そして|と
c|この部屋はきれい＿＿＿＿＿。|This room isn't clean.|じゃありません|くないです|ないです|くありません @ きれい is a な-adjective, even though it ends in い.
o|ワット先生/は/とても/親切な/先生/です。|Mr. Watt is a very kind teacher.
o|この/ケーキ/は/あまり/甘くない/です。|This cake isn't very sweet.
t|東京は（　）町ですか。― にぎやかな町です。|What kind of town is Tokyo? — A lively town.|どんな
` },

{ n: 9, title: "残念です", topic: "Likes and skills: が好き・わかります・から (because)", drills: [],
grammar: `
# N が 好きです／嫌いです／上手です／下手です | like / dislike / good at / bad at
The object of these adjectives takes が, not を.
> わたしはイタリア料理が好きです。 = I like Italian food.
# N が あります／わかります | have / understand
> わたしは車があります。日本語が少しわかります。 = I have a car. I understand a little Japanese.
# どんな N | what kind of N
> どんなスポーツが好きですか。 ― サッカーが好きです。 = What kind of sports do you like? — Soccer.
# Degree adverbs | よく／だいたい／たくさん／少し／あまり／全然
あまり and 全然 are used with negatives.
> 英語がよくわかります。韓国語は全然わかりません。 = I understand English well. I don't understand Korean at all.
# S₁ から、S₂ | S₂ because S₁
The reason comes first. You can also answer どうして with "S から。"
> 時間がありませんから、新聞を読みません。 = I have no time, so I don't read newspapers.
# どうして | why
> どうしてきのう早く帰りましたか。 ― 用事がありましたから。 = Why did you go home early yesterday? — Because I had something to do.
`,
ex: `
c|わたしはイタリア料理＿好きです。|I like Italian food.|が|を|は|に
c|ミラーさんは料理＿上手です。|Mr. Miller is good at cooking.|が|を|で|に
c|日本語が＿＿わかりません。|I don't understand Japanese at all.|全然|よく|だいたい|たくさん
c|＿＿＿音楽が好きですか。― ジャズが好きです。|What kind of music do you like? — I like jazz.|どんな|どう|どうして|何で
c|時間がありません＿＿、新聞を読みません。|I have no time, so I don't read newspapers.|から|が|と|ね
c|＿＿＿＿早く帰りますか。― 子どもの誕生日ですから。|Why are you going home early? — Because it's my child's birthday.|どうして|どんな|どう|いつ
c|わたしは車＿あります。|I have a car.|が|を|に|で
o|わたし/は/漢字/が/少し/わかります。|I understand kanji a little.
o|用事/が/あります/から、/早く/帰ります。|I have an errand, so I'll go home early.
t|カリナさんは絵（　）上手です。|Karina is good at drawing.|が
` },

{ n: 10, title: "ナンプラー、ありますか", topic: "Existence: あります・います, position words, や", drills: [],
grammar: `
# N が あります／います | there is N
Use あります for things and plants. Use います for people and animals.
> コンピューターがあります。男の人がいます。 = There is a computer. There is a man.
# place に N が あります／います | there is N in/at (place)
New information about what is in a place.
> わたしの部屋に机があります。 = There is a desk in my room.
# N は place に あります／います | N is in/at (place)
Says where something already known is. The short form is "N は place です".
> 東京ディズニーランドは千葉県にあります。 = Tokyo Disneyland is in Chiba.
# N₁ の 上／下／前／後ろ／中／外／隣／近く／間 | position relative to N₁
> 机の上に写真があります。 = There is a photo on the desk.
# N₁ や N₂［など］ | N₁, N₂, and so on
A list with only some examples. と lists everything.
> 箱の中に手紙や写真があります。 = There are letters, photos and such in the box.
# 何が／だれが | what / who (with あります／います)
Question words in these sentences take が.
> 庭にだれがいますか。 = Who is in the garden?
`,
ex: `
c|あそこに男の人が＿＿＿。|There is a man over there.|います|あります|です|します
c|机の上に本が＿＿＿＿。|There is a book on the desk.|あります|います|です|します
c|ミラーさんは会議室＿います。|Mr. Miller is in the meeting room.|に|で|を|へ
c|郵便局は銀行の＿＿にあります。|The post office is next to the bank.|隣|上|中|下
c|箱の中に手紙＿写真［など］があります。|There are letters, photos and so on in the box.|や|も|を|の
c|庭に＿＿がいますか。― 子どもがいます。|Who is in the garden? — A child.|だれ|何|どこ|いつ
c|冷蔵庫の中に何＿ありますか。― 何もありません。|What is in the fridge? — Nothing.|が|を|に|で
o|わたし/の/部屋/に/机/が/あります。|There is a desk in my room.
o|猫/は/いす/の/下/に/います。|The cat is under the chair.
t|ナンプラーは（　）にありますか。― 地下１階にあります。|Where is the nam pla? — It's on basement floor 1.|どこ
` },

{ n: 11, title: "これ、お願いします", topic: "Counters, frequency and duration: ～つ・～回・どのくらい・だけ", drills: [],
grammar: `
# Counters | ひとつ, ふたつ… / ～人 / ～台 / ～枚
A quantity word usually comes after the particle, right before the verb.
> りんごを４つ買いました。 = I bought four apples.
# Period に ～回 V | ~ times per (period)
> １か月に２回映画を見ます。 = I see a movie twice a month.
# Durations | ～時間／～日／～週間／～か月／～年
Durations take no particle. Ask how long with どのくらい.
> 国で３か月日本語を勉強しました。 = I studied Japanese for three months in my country.
# どのくらい | how long
> 東京から大阪まで新幹線でどのくらいかかりますか。 ― ２時間半かかります。 = How long does it take from Tokyo to Osaka by Shinkansen? — Two and a half hours.
# いくつ／何人／何枚 | how many
いくつ counts general things. For other things, use 何 + the counter.
> みかんをいくつ買いましたか。 ― ８つ買いました。 = How many mandarins did you buy? — Eight.
# N だけ | only N
> 休みは日曜日だけです。 = My only day off is Sunday.
`,
ex: `
c|りんごを＿＿買いました。（4）|I bought four apples.|４つ|４人|４枚|４台
c|80円の切手を＿＿ください。（5）|Five 80-yen stamps, please.|５枚|５つ|５台|５人
c|会社に外国人が＿＿います。（2）|There are two foreigners at the company.|２人|２つ|２台|２枚
c|１週間＿１回テニスをします。|I play tennis once a week.|に|で|を|が
c|日本語を＿＿＿＿勉強しましたか。― ３か月勉強しました。|How long did you study Japanese? — Three months.|どのくらい|いくつ|何回|いつ
c|休みは日曜日＿＿です。|My only day off is Sunday.|だけ|も|まで|から
c|みかんを＿＿＿買いましたか。― ８つ買いました。|How many mandarins did you buy? — Eight.|いくつ|いくら|何人|何枚
o|教室/に/学生/が/５人/います。|There are five students in the classroom.
o|うち/から/駅/まで/10分/かかります。|It takes 10 minutes from home to the station.
t|１か月（　）２回映画を見ます。|I watch movies twice a month.|に
` },

{ n: 12, title: "祇園祭はどうでしたか", topic: "Past adjectives and comparison: より・どちら・いちばん", drills: ["adjpast"],
grammar: `
# N／な-adj でした・じゃありませんでした | Past of nouns and な-adjectives
> きのうは雨でした。 = It was rainy yesterday.
# い-adj かったです・くなかったです | Past of い-adjectives
いい becomes よかったです.
> きのうは暑かったです。 = It was hot yesterday.
# N₁ は N₂ より adj です | N₁ is more ~ than N₂
> この車はあの車より大きいです。 = This car is bigger than that car.
# N₁ と N₂ と どちらが adj ですか | Which is more ~, N₁ or N₂?
Answer with "N の ほうが adj です". Always use どちら when comparing two things.
> サッカーと野球とどちらがおもしろいですか。 ― サッカーのほうがおもしろいです。 = Which is more interesting, soccer or baseball? — Soccer.
# N₁［の中］で 何／どこ／だれ／いつ が いちばん adj ですか | the most ~ among N₁
> 日本料理［の中］で何がいちばんおいしいですか。 ― てんぷらがいちばんおいしいです。 = What's the tastiest Japanese food? — Tempura.
`,
ex: `
c|きのうは雨＿＿＿。|It was rainy yesterday.|でした|かったです|です|だったです
c|旅行は楽し＿＿＿＿＿。|The trip was fun.|かったです|いでした|かったでした|くないです
c|天気は＿＿＿＿＿。（いい）|The weather was good.|よかったです|いかったです|いいでした|よいでした @ いい → よかった.
c|パーティーはあまりにぎやか＿＿＿＿＿＿＿＿＿。|The party wasn't very lively.|じゃありませんでした|くなかったです|でした|かったです
c|この車はあの車＿＿大きいです。|This car is bigger than that car.|より|ほう|から|まで
c|サッカーと野球と＿＿＿がおもしろいですか。|Which is more interesting, soccer or baseball?|どちら|どれ|何|どこ
c|サッカー＿＿＿＿おもしろいです。|Soccer is more interesting.|のほうが|よりが|がほう|のより
c|季節＿何がいちばん好きですか。|Which season do you like best?|で|に|と|より
o|日本料理/で/何/が/いちばん/おいしい/です/か。|What's the tastiest Japanese food?
t|東京は大阪（　）人が多いです。|Tokyo has more people than Osaka.|より
` },

{ n: 13, title: "別々にお願いします", topic: "Wants and purpose: ほしい・たい・～に行く", drills: [],
grammar: `
# N が ほしいです | want (a thing)
Used for the speaker's own wishes, not directly for other people's. ほしい is an い-adjective.
> わたしは友達がほしいです。 = I want friends.
# V ます-stem たいです | want to do ...
たい changes like an い-adjective (たくないです). を can change to が.
> わたしは沖縄へ行きたいです。 = I want to go to Okinawa.
# place へ V-stem／N に 行きます | go (somewhere) to do ...
Shows the purpose of going, coming or returning.
> 神戸へインド料理を食べに行きます。 = I'm going to Kobe to eat Indian food.
# どこか／何か | somewhere / something
The particles へ and を can be dropped after them.
> 冬休みはどこか［へ］行きましたか。 ― はい、行きました。 = Did you go anywhere during the winter holiday? — Yes.
# ご～ | polite prefix
> ご注文は？ = May I take your order?
`,
ex: `
c|わたしは新しい車＿ほしいです。|I want a new car.|が|を|に|で
c|何も食べ＿＿＿＿＿。|I don't want to eat anything.|たくないです|たいです|ほしくないです|たいじゃありません
c|沖縄へ行き＿＿です。|I want to go to Okinawa.|たい|ほしい|ます|に
c|神戸へインド料理を食べ＿行きます。|I'm going to Kobe to eat Indian food.|に|で|へ|を
c|京都へ花見＿行きます。|I'm going to Kyoto to see the cherry blossoms.|に|を|で|が
c|日曜日＿＿＿行きましたか。― いいえ、どこも行きませんでした。|Did you go anywhere on Sunday? — No, nowhere.|どこか|どこ|どこも|どこに
c|のどがかわきましたから、＿＿飲みたいです。|I'm thirsty, so I want to drink something.|何か|何|何も|何で
o|わたし/は/友達/に/会い/に/行きます。|I'm going to meet a friend.
o|デパート/へ/靴/を/買い/に/行きます。|I'm going to the department store to buy shoes.
t|今何がいちばんほしいですか。― パソコンが（　）です。|What do you want most now? — A computer.|ほしい
` }
);
