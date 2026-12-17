// Minna no Nihongo Shokyū I, lessons 14–25. Format: see data/lessons-1.js.
window.LESSONS = window.LESSONS || [];
LESSONS.push(
{ n: 14, title: "みどり町までお願いします", topic: "て-form: てください・ています・ましょうか", drills: ["te"],
grammar: `
# Verb groups | I (書きます), II (食べます), III (します・来ます)
Group I: the ます-stem ends in an い-row sound (書き, 飲み). Group II: it ends in an え-row sound (食べ), plus a few like 見ます and 起きます. Group III: します and 来ます.
> 書きます → 書いて、食べます → 食べて、します → して = te-forms
# て-form rules | ～いて・～って・～んで・～して
Group I: き→いて, ぎ→いで, い/ち/り→って, み/び/に→んで, し→して. Exception: 行きます→行って. Group II: ます→て. Group III: して, 来て (きて).
> 待ちます → 待って、飲みます → 飲んで = wait, drink
# V て ください | Please do ...
> すみませんが、この漢字の読み方を教えてください。 = Excuse me, please tell me how to read this kanji.
# V て います (progressive) | is doing ...
> ミラーさんは今電話をかけています。 = Mr. Miller is on the phone now.
# V ましょうか | Shall I ...? (offer)
> あしたも来ましょうか。 ― ええ、お願いします。 = Shall I come tomorrow too? — Yes, please.
# S₁ が、S₂ (softener) | Excuse me, but ...
が makes a request or an opening line softer.
> 失礼ですが、お名前は？ = Excuse me, but may I ask your name?
`,
ex: `
c|すみませんが、塩を取＿＿ください。|Excuse me, please pass the salt.|って|て|りて|んで
c|ちょっと待＿＿ください。|Please wait a moment.|って|ちて|んで|いて
c|名前をここに書＿＿ください。|Please write your name here.|いて|きて|って|して
c|ミラーさんは今電話をかけ＿＿＿＿。|Mr. Miller is making a phone call now.|ています|てください|ましょうか|ます
c|荷物が重いですね。持ち＿＿＿＿か。|Your bags are heavy. Shall I carry them?|ましょう|ません|たい|て
c|雨が降＿＿います。|It's raining.|って|いて|んで|して
c|ちょっと来＿ください。|Please come here a moment.|て|って|いて|んで
o|ゆっくり/話して/ください。|Please speak slowly.
o|ワンさん/は/今/新聞/を/読んで/います。|Mr. Wang is reading a newspaper now.
t|ここで写真を（　）ください。（撮ります）|Please take a photo here.|撮って;とって
` },

{ n: 15, title: "ご家族は？", topic: "Permission and states: てもいい・てはいけない・ています", drills: [],
grammar: `
# V て も いいですか | May I ...?
Answer with ええ、いいですよ or すみません、ちょっと…。
> 写真を撮ってもいいですか。 = May I take a photo?
# V て は いけません | You must not ...
A strong prohibition, used for rules or by a senior speaking to a junior.
> ここでたばこを吸ってはいけません。 = You must not smoke here.
# V て います (state) | ongoing state
The result of an action continues: 結婚しています, 住んでいます, 持っています, 知っています.
> わたしは結婚しています。大阪に住んでいます。 = I'm married. I live in Osaka.
# V て います (job / habit) | what someone does for a living
> IMCでコンピューターを売っています。 = I sell computers at IMC.
# 知って います／知りません | know / don't know
The negative is 知りません, not ×知っていません.
> 市役所の電話番号を知っていますか。 ― いいえ、知りません。 = Do you know City Hall's number? — No.
# N に V (入ります・乗ります・座ります・登ります) | に for the place you go into or onto
を marks the place you leave (電車を降ります).
> 電車に乗ります。 = I get on the train.
`,
ex: `
c|ここで写真を撮っ＿＿いいですか。|May I take a photo here?|ても|ては|てから|て
c|ここでたばこを吸っ＿＿いけません。|You must not smoke here.|ては|ても|てから|ないで
c|わたしは大阪＿住んでいます。|I live in Osaka.|に|で|を|へ
c|市役所の電話番号を知っていますか。― いいえ、＿＿＿＿。|Do you know City Hall's number? — No, I don't.|知りません|知っていません|知らないでした|わかっていません @ The negative of 知っています is 知りません.
c|わたしは結婚し＿＿＿＿。|I am married.|ています|ました|ます|てください @ 結婚しています = am married (a state).
c|このいす＿座ってもいいですか。|May I sit on this chair?|に|を|で|へ
c|電車＿降ります。|I get off the train.|を|に|で|へ
o|妹/は/銀行/で/働いて/います。|My younger sister works at a bank.
o|この/パンフレット/を/もらっても/いいです/か。|May I take this brochure?
t|ここに車を（　）はいけません。（止めます）|You must not park here.|止めて;とめて
` },

{ n: 16, title: "使い方を教えてください", topic: "Linking: て、て・てから・くて・で", drills: [],
grammar: `
# V₁ て、V₂ て、V₃ | Do V₁, V₂, then V₃
Only the last verb shows the tense.
> 朝ジョギングをして、シャワーを浴びて、会社へ行きます。 = In the morning I jog, shower, and go to work.
# い-adj くて／な-adj・N で、～ | Joining adjectives and nouns
> ミラーさんは若くて、元気です。奈良は静かで、きれいな町です。 = Mr. Miller is young and energetic. Nara is a quiet, pretty town.
# V₁ て から、V₂ | After doing V₁, V₂
Stresses that V₂ happens only after V₁ is finished.
> 仕事が終わってから、飲みに行きます。 = I'll go for a drink after work finishes.
# N₁ は N₂ が adj | (describing a feature of N₁)
> 大阪は食べ物がおいしいです。 = Osaka has delicious food.
# どうやって | how (method)
> 大学までどうやって行きますか。 = How do you get to the university?
# どれ／どの N | which one (of three or more)
> ミラーさんはどの人ですか。 ― あの背が高い人です。 = Which one is Mr. Miller? — That tall person.
`,
ex: `
c|このパソコンは軽＿＿、便利です。|This computer is light and convenient.|くて|いで|で|いくて
c|奈良は静か＿、きれいな町です。|Nara is a quiet, pretty town.|で|くて|な|に
c|カリナさんはインドネシア人＿、富士大学の学生です。|Karina is Indonesian and a student at Fuji University.|で|くて|と|て
c|仕事が終わっ＿＿＿、飲みに行きます。|After work finishes, I'll go for a drink.|てから|たり|ても|ては
c|東京は人＿多いです。|Tokyo has a lot of people.|が|を|で|に
c|大学まで＿＿＿＿行きますか。― 地下鉄で行きます。|How do you get to the university? — By subway.|どうやって|どう|どれ|どの
c|サントスさんは＿＿人ですか。― あの髪が黒い人です。|Which person is Mr. Santos? — The one with black hair.|どの|どれ|どんな|どちら
o|歯を磨いて、/朝ごはんを食べて、/会社へ行きます。|I brush my teeth, eat breakfast, then go to work.
o|ミラーさん/は/背/が/高い/です。|Mr. Miller is tall.
t|お金を入れて（　）、ボタンを押してください。|Please put in the money, and then press the button.|から
` },

{ n: 17, title: "どうしましたか", topic: "ない-form: ないでください・なければならない・なくてもいい", drills: ["nai"],
grammar: `
# ない-form | Plain negative
Group I: change the い-row sound to the あ-row and add ない (書き→書かない; い becomes わ: 買い→買わない). Group II: ます→ない. Group III: しない, 来ない (こない).
> 書きます → 書かない、食べます → 食べない = don't write, don't eat
# V ない で ください | Please don't ...
> ここで写真を撮らないでください。 = Please don't take photos here.
# V な ければ なりません | must ...
> 薬を飲まなければなりません。 = I have to take medicine.
# V な くても いいです | don't have to ...
> あした来なくてもいいです。 = You don't have to come tomorrow.
# N (object) は | Making the object the topic
When the object becomes the topic, を changes to は.
> 荷物はここに置かないでください。 = Please don't leave your luggage here.
# N (time) までに V | by (a deadline)
まで means "all the way until"; までに means "by (a point in time)".
> 会議は５時までに終わります。 = The meeting will finish by five.
`,
ex: `
c|ここで写真を撮＿＿＿でください。|Please don't take photos here.|らない|りない|って|ない
c|心配し＿＿＿ください。|Please don't worry.|ないで|なくて|なければ|て
c|あした病院へ行か＿＿＿＿＿なりません。|I have to go to the hospital tomorrow.|なければ|なくても|ないで|ない
c|あした来＿＿＿＿いいです。|You don't have to come tomorrow.|なくても|ないで|なければ|ても
c|レポートは金曜日＿＿＿出してください。|Please hand in the report by Friday.|までに|まで|から|に
c|わたしは毎日６時＿＿働きます。|I work until 6 every day.|まで|までに|から|に @ まで = continuously until; までに = by a deadline.
c|お酒を飲＿＿＿でください。|Please don't drink alcohol.|まない|みない|んない|めない
o|パスポート/を/見せなければ/なりません。|You have to show your passport.
o|靴/を/脱がなくても/いいです。|You don't have to take off your shoes.
t|大切な書類ですから、なくさ（　）でください。|It's an important document, so please don't lose it.|ない
` },

{ n: 18, title: "趣味は何ですか", topic: "Dictionary form: ことができる・趣味は～こと・まえに", drills: ["dict"],
grammar: `
# Dictionary form | Plain non-past
Group I: change the い-row sound to the う-row (書き→書く). Group II: ます→る (食べる). Group III: する, 来る (くる).
> 書きます → 書く、食べます → 食べる = write, eat
# N／V dict こと が できます | can do ...
> ミラーさんは漢字を読むことができます。わたしはピアノができます。 = Mr. Miller can read kanji. I can play the piano.
# 趣味は N／V dict こと です | My hobby is (doing) ...
> わたしの趣味は写真を撮ることです。 = My hobby is taking photos.
# V₁ dict／N の／period まえに、V₂ | before ...
The verb before まえに is always in dictionary form, even when the sentence is in the past.
> 寝るまえに、本を読みます。 = I read a book before going to bed.
# なかなか ～ない | not easily
> 日本ではなかなか馬を見ることができません。 = In Japan, you can't easily see horses.
# ぜひ | by all means
Used with wishes and requests.
> ぜひ北海道へ行きたいです。 = I'd really like to go to Hokkaido.
`,
ex: `
c|わたしは漢字を読む＿＿ができます。|I can read kanji.|こと|の|もの|ところ
c|ミラーさんはピアノ＿できます。|Mr. Miller can play the piano.|が|を|に|で
c|わたしの趣味は写真を＿＿ことです。|My hobby is taking photos.|撮る|撮ります|撮って|撮った
c|寝る＿＿＿、日記を書きます。|I write in my diary before going to bed.|まえに|あとで|てから|ながら
c|食事の＿＿＿、手を洗います。|I wash my hands before meals.|まえに|まえで|ながら|ために
c|日本へ来る＿＿＿、日本語を勉強しました。|I studied Japanese before coming to Japan.|まえに|まえで|あとで|てから @ Before まえに, always use the dictionary form, even in the past.
c|日本では＿＿＿＿馬を見ることができません。|In Japan you rarely get to see horses.|なかなか|ぜひ|とても|もう
c|＿＿北海道へ行きたいです。|I'd really love to go to Hokkaido.|ぜひ|なかなか|あまり|まだ
o|カードで/払う/こと/が/できます/か。|Can I pay by card?
t|ワンさんは日本語を話す（　）ができます。|Mr. Wang can speak Japanese.|こと
` },

{ n: 19, title: "ダイエットはあしたから", topic: "た-form: たことがある・たり・なる", drills: ["ta"],
grammar: `
# た-form | Plain past
Made the same way as the て-form, but with た／だ (書いた, 飲んだ, 食べた, した, 来た).
> 書きます → 書いた、飲みます → 飲んだ = wrote, drank
# V た ことが あります | have done ... (experience)
> 馬に乗ったことがあります。 = I have ridden a horse.
# V₁ たり、V₂ たり します | do things like V₁ and V₂
Gives a few examples from a longer list of actions. The tense goes on the final します.
> 日曜日はテニスをしたり、映画を見たりします。 = On Sundays I play tennis, watch films and so on.
# い-adj く／な-adj・N に なります | become ...
> 寒くなります。元気になります。25歳になります。 = It gets cold. Get well. Turn 25.
`,
ex: `
c|北海道へ行っ＿＿＿＿があります。|I have been to Hokkaido.|たこと|てこと|ること|たの
c|お相撲を見た＿＿＿＿＿＿＿。― いいえ、一度もありません。|Have you ever seen sumo? — No, never.|ことがありますか|ことがありましたか|ことができますか|ことですか
c|日曜日はテニスをし＿＿、映画を見＿＿します。|On Sundays I play tennis, watch movies and so on.|たり／たり|て／て|たら／たら|ても／ても
c|寒＿なりました。|It has gotten cold.|く|に|くて|い
c|元気＿なりました。|I've gotten well.|に|く|で|な
c|来月25歳＿なります。|I'll turn 25 next month.|に|く|が|で
c|わたしは日本料理を作っ＿＿＿＿＿＿＿。|I have made Japanese food before.|たことがあります|ています|てもいいです|たいです
o|晩/は/テレビ/を/見たり、/本/を/読んだり/します。|In the evenings I watch TV, read books and so on.
t|わたしは富士山に（　）ことがあります。（登ります）|I have climbed Mt. Fuji.|登った;のぼった
` },

{ n: 20, title: "夏休みはどうするの？", topic: "Plain (casual) style", drills: ["plain"],
grammar: `
# Polite vs plain style | です・ます vs plain forms
Use the plain style with family and close friends, and the polite style with strangers and people senior to you. Documents and diaries also use the plain style.
> あした東京へ行く。 = I'm going to Tokyo tomorrow. (plain)
# Plain forms of nouns and な-adjectives | だ／じゃない／だった／じゃなかった
> 今日は休みだ。きのうは雨だった。 = Today is a day off. It rained yesterday.
# Plain forms of い-adjectives | 高い／高くない／高かった／高くなかった
Just drop the です.
> この料理、おいしい。 = This dish is tasty.
# Plain-style questions | no か, rising intonation
だ is dropped in questions: say 休み？, not ×休みだ？
> コーヒー、飲む？ ― うん、飲む。 = Want some coffee? — Yeah.
# Dropping particles | は／が／を／へ are often left out
> ごはん［を］食べる？ = Will you eat?
# ～けど | but (casual が)
> そのカレー［は］おいしい？ ― うん、辛いけど、おいしい。 = Is that curry good? — Yeah, it's spicy but good.
# うん／ううん | yeah / nope
Casual yes and no.
> 今晩、暇？ ― ううん、忙しい。 = Free tonight? — Nope, busy.
`,
ex: `
c|あした東京へ＿＿。（行きます）|I'm going to Tokyo tomorrow.|行く|行った|行って|行かない
c|きのう、映画を＿＿。（見ました）|I saw a movie yesterday.|見た|見る|見て|見ない
c|今日は休み＿。|Today is my day off.|だ|です|な|の
c|きのうは雨＿＿＿。|It rained yesterday.|だった|だ|でした|かった
c|あしたは忙しく＿＿。|I won't be busy tomorrow.|ない|なかった|ありません|です
c|コーヒー、飲む？ ― ＿＿、飲む。|Want some coffee? — Yeah, I'll have some.|うん|ううん|はい、そうです|いいえ
c|このカレー、辛い＿＿、おいしい。|This curry is spicy but tasty.|けど|から|し|ね
c|カジュアルな質問：正しいのは？|Casual question "Are you free tomorrow?": which is correct?|あした、暇？|あした、暇だ？|あした、暇か？ @ だ is dropped in plain-style questions.
o|きのう/友達/と/映画/を/見た。|I saw a movie with a friend yesterday.
t|わたしは日本語がわから（　）。（わかりません → plain）|I don't understand Japanese.|ない
` },

{ n: 21, title: "わたしもそう思います", topic: "Opinions and quotes: と思う・と言う・でしょう？", drills: [],
grammar: `
# plain form と 思います | I think that ...
Use the plain form before と思います. Nouns and な-adjectives take だ (雨だと思います). To ask someone's opinion, use "～について どう思いますか".
> あした雨が降ると思います。 = I think it will rain tomorrow.
# 「S」／plain form と 言います | (someone) says ...
Quote directly inside 「」, or indirectly with the plain form.
> 寝るまえに、「お休みなさい」と言います。 = Before bed we say "oyasuminasai".
# plain form でしょう？ | ..., right?
Checks that the listener agrees. Nouns and な-adjectives drop だ.
> あしたパーティーに行くでしょう？ ― ええ、行きます。 = You're going to the party tomorrow, right? — Yes.
# N₁ (place) で N₂ が あります | N₂ (an event) takes place at N₁
Events use で + あります. Compare 部屋に机があります for objects.
> 東京で日本とブラジルのサッカーの試合があります。 = There's a Japan–Brazil soccer match in Tokyo.
# N でも V ませんか | How about N or something?
> ちょっとビールでも飲みませんか。 = How about a beer or something?
# V ないと… | I've got to ...
Short for ～ないといけません.
> もう帰らないと…。 = I've got to go home now.
`,
ex: `
c|あした雨が降る＿思います。|I think it will rain tomorrow.|と|を|が|に
c|あしたは休み＿と思います。|I think tomorrow is a day off.|だ|です|な|の
c|首相は来月アメリカへ行く＿言いました。|The prime minister said he will go to America next month.|と|を|が|に
c|日本の物価＿＿＿＿どう思いますか。|What do you think about prices in Japan?|について|と|で|に
c|あしたのパーティーに行く＿＿＿？― ええ、行きます。|You're going to tomorrow's party, right? — Yes.|でしょう|だろうか|と思う|と言う
c|東京＿サッカーの試合があります。|There is a soccer match in Tokyo.|で|に|を|へ @ Events take place: で + あります.
c|ちょっとビール＿＿飲みませんか。|How about a beer or something?|でも|しか|だけ|まで
o|日本/は/交通/が/便利だ/と/思います。|I think Japan's transport is convenient.
o|もう/帰らない/と…。|I've got to go home now.
t|食事のまえに、「いただきます」（　）言います。|Before eating, we say "itadakimasu".|と
` },

{ n: 22, title: "どんな部屋をお探しですか", topic: "Noun-modifying clauses", drills: [],
grammar: `
# Noun-modifying clauses | clause + N
A plain-form clause placed before a noun describes it, like "the house (that) Mr. Miller lives in".
> これはミラーさんが住んでいるうちです。 = This is the house where Mr. Miller lives.
# が in modifying clauses | subject marker inside the clause
Inside a modifying clause, the subject takes が (or の), never は.
> これはミラーさんが作ったケーキです。 = This is the cake Mr. Miller made.
# V dict 時間／約束／用事 | time / appointment / errand to do ...
> わたしは朝ごはんを食べる時間がありません。 = I don't have time to eat breakfast.
# Clauses in any position | as the topic, object, etc.
A noun with a modifying clause can go anywhere in the sentence.
> 眼鏡をかけている人はだれですか。 = Who is the person wearing glasses?
`,
ex: `
c|これはミラーさん＿作ったケーキです。|This is the cake Mr. Miller made.|が|は|を|で @ Inside a modifying clause, the subject takes が (or の), not は.
c|あそこで本を＿＿＿＿＿人はだれですか。|Who is the person reading a book over there?|読んでいる|読んでいます|読みますの|読むの
c|わたしは朝ごはんを食べる＿＿＿がありません。|I don't have time to eat breakfast.|時間|約束|用事|趣味
c|これはきのう＿＿＿写真です。|This is a photo I took yesterday.|撮った|撮りました|撮って|撮る
c|友達と映画を見る＿＿があります。|I've promised to see a movie with a friend.|約束|時間|趣味|名前
c|ワンさんは病院で＿＿＿＿人です。|Mr. Wang is someone who works at a hospital.|働いている|働いています|働いて|働きます
o|これ/は/母/が/作った/セーター/です。|This is a sweater my mother made.
o|眼鏡/を/かけている/人/は/だれ/です/か。|Who is the person wearing glasses?
t|ミラーさんが住んで（　）うちはどこですか。|Where is the house Mr. Miller lives in?|いる
t|これは京都で（　）お土産です。（買いました）|This is a souvenir I bought in Kyoto.|買った;かった
` },

{ n: 23, title: "どうやって行きますか", topic: "とき and と (when / if)", drills: [],
grammar: `
# V dict／V ない／adj／N の とき、～ | when ...
とき takes the same forms as a noun (な-adjective + な, noun + の).
> 図書館で本を借りるとき、カードが要ります。 = You need a card when borrowing library books.
# V dict とき vs V た とき | before vs after
With the dictionary form, the main action happens before the とき action is done. With the た-form, it happens after.
> 国へ帰るとき、かばんを買います。国へ帰ったとき、かばんを買います。 = I'll buy a bag before going home (here) / after getting home (there).
# V dict と、～ | when/if ..., (automatically) ...
For natural or inevitable results, how machines work, and directions. Not used for wishes or requests.
> このボタンを押すと、お釣りが出ます。 = If you press this button, the change comes out.
# N が adj／V | が for what you notice
> 音が小さいです。 = The sound is low.
# N (place) を V (movement) | を for the route
With 散歩します, 渡ります and 曲がります, を marks the place you move through.
> 公園を散歩します。橋を渡ります。 = I walk in the park. I cross the bridge.
`,
ex: `
c|図書館で本を借りる＿＿、カードが要ります。|You need a card to borrow books from the library.|とき|まえ|から|ので
c|暇＿とき、何をしますか。|What do you do when you're free?|な|の|だ|に
c|子ども＿とき、よく川で泳ぎました。|When I was a child, I often swam in the river.|の|な|だ|が
c|このボタンを押す＿、お釣りが出ます。|If you press this button, the change comes out.|と|が|から|に
c|右へ曲がる＿、郵便局があります。|Turn right and you'll find the post office.|と|が|に|で
c|この道＿まっすぐ行ってください。|Go straight along this road.|を|で|に|へ
c|あの橋＿渡ると、駅があります。|When you cross that bridge, you'll see the station.|を|で|に|が
o|このつまみ/を/回す/と、/音/が/大きく/なります。|If you turn this knob, the sound gets louder.
t|道を渡る（　）、車に気をつけてください。|Watch out for cars when you cross the road.|とき;時
` },

{ n: 24, title: "手伝いに行きましょうか", topic: "くれる・てあげる・てもらう・てくれる", drills: [],
grammar: `
# くれます | (someone) gives (to me / my side)
Used when the receiver is the speaker or someone in their family or group. あげます is for giving to others.
> 佐藤さんはわたしにクリスマスカードをくれました。 = Ms. Sato gave me a Christmas card.
# V て あげます | do ... for someone
Can sound patronizing if said directly to a superior; offer with ～ましょうか instead.
> わたしは木村さんに本を貸してあげました。 = I lent Ms. Kimura a book.
# V て もらいます | have someone do ... (for me)
Shows the receiver's gratitude. The person doing the favour takes に.
> わたしは山田さんに図書館の電話番号を教えてもらいました。 = Mr. Yamada told me the library's phone number.
# V て くれます | someone kindly does ... for me
The person doing the favour is the subject (が／は).
> 母はわたしにセーターを送ってくれました。 = My mother sent me a sweater.
# N が V | が for the doer
Used when who does it is the new information.
> だれが手伝いに行きますか。 ― カリナさんが行きます。 = Who will go to help? — Karina.
`,
ex: `
c|佐藤さんはわたしにチョコレートを＿＿＿＿＿。|Ms. Sato gave me chocolate.|くれました|あげました|もらいました|やりました
c|わたしは佐藤さんにチョコレートを＿＿＿＿＿。|I gave Ms. Sato chocolate.|あげました|くれました|もらいました|くださいました
c|わたしは山田さんに駅まで送っ＿＿＿＿＿＿。|I had Mr. Yamada drive me to the station.|てもらいました|てあげました|てくれました|ていました @ With てもらいます the speaker is the subject; the doer takes に.
c|山田さんはわたしを駅まで送っ＿＿＿＿＿。|Mr. Yamada kindly drove me to the station.|てくれました|てもらいました|てあげました|ていました
c|わたしは木村さんに本を貸し＿＿＿＿＿。|I lent Ms. Kimura a book (as a favour).|てあげました|てくれました|てもらいました|ています
c|＿＿＿手伝いに行きますか。― カリナさんが行きます。|Who will go to help? — Karina.|だれが|だれは|だれを|だれに
c|母はわたしにセーターを送っ＿＿＿＿＿。|My mother sent me a sweater.|てくれました|てあげました|てもらいました|てやりました
o|わたし/は/友達/に/引っ越し/を/手伝って/もらいました。|A friend helped me move.
t|祖母はわたしにお菓子を（　）。（gave me）|My grandmother gave me sweets.|くれました
` },

{ n: 25, title: "いろいろお世話になりました", topic: "たら and ても (if / even if)", drills: [],
grammar: `
# plain past ら、～ | if ...
A condition. The main clause can be a wish, a request and so on. Add もし to stress "if".
> お金があったら、旅行します。 = If I had money, I'd travel.
# V たら、～ | when / after ...
For things that are sure to happen. The main clause happens afterwards.
> 10時になったら、出かけましょう。 = When it's 10, let's go out.
# V て／い-adj くて／な-adj・N で も、～ | even if ...
> 雨が降っても、洗濯します。 = I'll do the laundry even if it rains.
# もし／いくら | if / however much
もし goes with たら; いくら goes with ても.
> いくら考えても、わかりません。 = However much I think, I don't understand.
# N が (in subordinate clauses) | subject marker
In たら, ても, とき, と and から clauses, the subject takes が.
> 友達が来たら、いっしょに出かけます。 = When my friend comes, we'll go out together.
`,
ex: `
c|お金があっ＿＿、旅行します。|If I had money, I'd travel.|たら|ても|て|たり
c|雨が降っ＿＿、洗濯します。|I'll do laundry even if it rains.|ても|たら|て|たり
c|安＿＿＿、買いません。|Even if it's cheap, I won't buy it.|くても|でも|いでも|かったら
c|暇＿＿＿、手伝ってください。|If you're free, please help.|だったら|だら|かったら|でも
c|＿＿＿考えても、わかりません。|However much I think, I don't get it.|いくら|もし|どう|なかなか
c|＿＿１億円あったら、何をしますか。|If you had 100 million yen, what would you do?|もし|いくら|もう|まだ
c|駅に着い＿＿、電話をください。|When you arrive at the station, please call me.|たら|ても|て|たり
c|友達＿来たら、いっしょに出かけます。|When my friend comes, we'll go out together.|が|は|を|に
o|仕事/が/終わったら、/飲み/に/行きましょう。|When work is over, let's go for a drink.
t|いくら高く（　）、買います。|However expensive it is, I'll buy it.|ても
` }
);
