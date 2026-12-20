/* Дані курсу «English with Leo & Spark» — Ілля, 3 клас, Quick Minds 3.
   Щоб відкрити новий урок: додай файл у lessons/... і постав ready: true біля нього. */

window.COURSE = {
  title: "English with Leo & Spark",
  student: "Illya",
  planUrl: "https://claude.ai/artifact/64okFKzMvGPNQvQpiv5TUr",

  lessonTypes: [
    { n: 1, name: "Words",                      uk: "Нові слова + Word Bank" },
    { n: 2, name: "Grammar",                    uk: "Граматика" },
    { n: 3, name: "Story & Reading",            uk: "Історія про Leo і Spark + уривок казки" },
    { n: 4, name: "Writing, Project & Review",  uk: "Письмо, проєкт, гра й повторення" }
  ],
  units: [
    { id: "review02", kind: "review", title: "Winter review", uk: "Зимове повторення: Units 0–2",
      dates: "23–30 грудня", color: "#7a8cff",
      lessons: [
        { n: 1, name: "Meet the Explorers + My week", uk: "Повторення Units 0–1 і перевірка читання", file: "lessons/review02/lesson1.html", ready: false },
        { n: 2, name: "Birthdays", uk: "Повторення Unit 2 + казка «Three Billy-Goats»", file: "lessons/review02/lesson2.html", ready: false }
      ] },
    { id: "u3", kind: "unit", num: 3, title: "His hair is curly", uk: "Зовнішність", dates: "5–11 січня", color: "#ff8a3d",
      story: "Who is Spark's friend?", value: "Ми всі різні — і це добре", tale: "Big Baby Finn", project: "Постер «Wanted!»", game: "Guess Who? Dragon Edition", phonics: "short o, u; ow" },
    { id: "u4", kind: "unit", num: 4, title: "The haunted house", uk: "Кімнати в домі", dates: "12–18 січня", color: "#9b5de5",
      story: "A noise in the cellar", value: "Як упоратися зі страхом", tale: "Goldilocks and the Three Bears", project: "План моєї квартири", game: "Steal the Egg!", phonics: "sh, ch, th, wh, ck; ar" },
    { id: "u5", kind: "unit", num: 5, title: "By the sea", uk: "Що роблять люди зараз", dates: "19–25 січня", color: "#00b4d8",
      story: "Spark at the Beach", value: "Попросити про допомогу", tale: "The Fisherman and His Wife", project: "Симетричний морський візерунок", game: "Treasure Dive", phonics: "bl, fr, st, sw…; s / sh" },
    { id: "u6", kind: "unit", num: 6, title: "Our school", uk: "Школа; was / were", dates: "26 січня – 1 лютого", color: "#2a9d8f",
      story: "Where was Spark?", value: "Здорові перекуси", tale: "The Lazy Grasshopper", project: "Карта школи", game: "School Escape", phonics: "ir, ur, er, or" },
    { id: "r46", kind: "review", title: "Review 4–6", uk: "Повторення Units 4–6", dates: "2–8 лютого", color: "#7a8cff",
      lessons: [1,2,3,4].map(n => ({ n, name: "Review " + n, uk: "Повторення", file: "lessons/r46/lesson" + n + ".html", ready: false })) },
    { id: "u7", kind: "unit", num: 7, title: "In the hospital", uk: "Здоров'я; Past Simple", dates: "9–15 лютого", color: "#e63946",
      story: "Oh, Spark!", value: "Подбати про того, хто захворів", tale: "The Shoemaker and the Elves", project: "Листівка «Get well soon»", game: "Dragon Doctor", phonics: "magic e; -ed" },
    { id: "u8", kind: "unit", num: 8, title: "The market", uk: "Їжа на ринку", dates: "16–22 лютого", color: "#f4a261",
      story: "Leo's Market Day", value: "Винахідливість", tale: "The Enormous Turnip", project: "Рецепт фруктового салату", game: "Market Tycoon", phonics: "ee/ea, ai/ay, oa/ow" },
    { id: "u9", kind: "unit", num: 9, title: "Our daily tasks", uk: "Хатні справи й час", dates: "23 лютого – 1 березня", color: "#43aa8b",
      story: "Spark's Busy Day", value: "Допомагати вдома", tale: "The Little Red Hen", project: "Таблиця обов'язків", game: "Chore Race", phonics: "igh, oo, ou, oi/oy" },
    { id: "r79", kind: "review", title: "Review 7–9", uk: "Повторення Units 7–9", dates: "2–8 березня", color: "#7a8cff",
      lessons: [1,2,3,4].map(n => ({ n, name: "Review " + n, uk: "Повторення", file: "lessons/r79/lesson" + n + ".html", ready: false })) }
  ],

  /* Word Bank: word | переклад | приклад. Картинка: img/words/<id>.jpg (необов'язково) */
  words: {
    "0": { title: "Meet the Explorers", list: [
      ["eleven","одинадцять","I'm eleven? No, I'm eight!"],["twelve","дванадцять","There are twelve eggs."],
      ["thirteen","тринадцять","Thirteen dragons!"],["fourteen","чотирнадцять","Fourteen books."],
      ["fifteen","п'ятнадцять","Fifteen cars."],["sixteen","шістнадцять","Sixteen apples."],
      ["seventeen","сімнадцять","Seventeen pens."],["eighteen","вісімнадцять","Eighteen cats."],
      ["nineteen","дев'ятнадцять","Nineteen balls."],["twenty","двадцять","Twenty stars."],
      ["castle","замок","Spark lives in a castle."],["upstairs","нагорі","My room is upstairs."],
      ["downstairs","внизу","The kitchen is downstairs."],["basement","підвал","The box is in the basement."],
      ["secret","таємниця","It's a secret!"]] },
    "1": { title: "My week", list: [
      ["Monday","понеділок","I go swimming on Mondays."],["Tuesday","вівторок","On Tuesday I play football."],
      ["Wednesday","середа","Wednesday is my aikido day."],["Thursday","четвер","On Thursdays I read."],
      ["Friday","п'ятниця","I love Fridays!"],["Saturday","субота","On Saturdays I ride a bike."],
      ["Sunday","неділя","On Sundays I sleep a lot."],["weekend","вихідні","Do you play at the weekend?"],
      ["go swimming","плавати","I go swimming on Mondays."],["play football","грати у футбол","Leo plays football."],
      ["play tennis","грати в теніс","Do you play tennis?"],["play computer games","грати в комп'ютерні ігри","I play computer games at the weekend."],
      ["play hide-and-seek","гратися в хованки","Spark plays hide-and-seek."],["ride a bike","кататися на велосипеді","I ride a bike."],
      ["fly a kite","запускати повітряного змія","Let's fly a kite!"],["take photos","фотографувати","Mum takes photos."],
      ["listen to music","слухати музику","I listen to music."]] },
    "2": { title: "Birthdays", list: [
      ["January","січень","My birthday is in January."],["February","лютий","It's cold in February."],
      ["March","березень","Spring starts in March."],["April","квітень","Her birthday is in April."],
      ["May","травень","When's your birthday? It's in May."],["June","червень","School ends in June."],
      ["July","липень","It's hot in July."],["August","серпень","We go to the sea in August."],
      ["September","вересень","School starts in September."],["October","жовтень","Leaves fall in October."],
      ["November","листопад","It rains in November."],["December","грудень","Our birthdays are in December."],
      ["birthday","день народження","Happy birthday!"],["party","свято, вечірка","Come to my party!"],
      ["invitation","запрошення","Here is your invitation."],["garden","сад","The party is in the garden."],
      ["present","подарунок","Thank you for the present!"]] },
    "3": { title: "His hair is curly", list: [
      ["hair","волосся","Her hair is long."],["eyes","очі","My eyes are blue."],
      ["curly","кучеряве","His hair is curly."],["straight","пряме","My hair is straight."],
      ["blonde","світле (волосся)","She has got blonde hair."],["long","довгий","His moustache is long."],
      ["short","короткий","My hair is short."],["moustache","вуса","Grandpa has got a moustache."],
      ["beard","борода","The pirate has got a beard."],["teeth","зуби","Spark's teeth are white."],
      ["thin","худий","The cat is thin."],["fat","товстий","The dragon is fat."],
      ["glasses","окуляри","Leo has got glasses."]] },
    "4": { title: "The haunted house", list: [
      ["bathroom","ванна кімната","The bath is in the bathroom."],["kitchen","кухня","Mum is in the kitchen."],
      ["dining room","їдальня","We eat in the dining room."],["hall","коридор, передпокій","My shoes are in the hall."],
      ["living room","вітальня","The TV is in the living room."],["bedroom","спальня","My bed is in my bedroom."],
      ["cellar","підвал, льох","There's a ghost in the cellar!"],["stairs","сходи","Spark is on the stairs."],
      ["wardrobe","шафа для одягу","Is there a monster in the wardrobe?"]] },
    "5": { title: "By the sea", list: [
      ["sea","море","The sea is blue."],["beach","пляж","We are on the beach."],
      ["fish","ловити рибу","Dad is fishing."],["play with the dog","гратися з собакою","Leo is playing with the dog."],
      ["clean your goggles","чистити окуляри для плавання","She's cleaning her goggles."],["talk on the phone","розмовляти телефоном","Mum is talking on the phone."],
      ["dance","танцювати","Spark is dancing!"],["read a book","читати книжку","He's reading a book."],
      ["listen to the radio","слухати радіо","Grandpa is listening to the radio."],["play the guitar","грати на гітарі","Leo is playing the guitar."],
      ["shell","мушля","I can't open the shell."]] },
    "6": { title: "Our school", list: [
      ["classroom","клас (кімната)","I was in the classroom."],["playground","ігровий майданчик","We were in the playground."],
      ["music room","кабінет музики","Was he in the music room?"],["reception","приймальня, вхід","The teacher was at reception."],
      ["toilets","туалети","Where are the toilets?"],["library","бібліотека","I was in the library."],
      ["gym","спортзал","Were you in the gym? Yes, I was."],["dining hall","їдальня (шкільна)","We were in the dining hall."],
      ["computer room","комп'ютерний клас","Spark was in the computer room!"]] },
    "7": { title: "In the hospital", list: [
      ["hospital","лікарня","Spark is in the hospital."],["doctor","лікар","The doctor helped me."],
      ["nurse","медсестра","The nurse is kind."],["headache","головний біль","I've got a headache."],
      ["earache","біль у вусі","She's got an earache."],["toothache","зубний біль","Spark has got a toothache."],
      ["stomach-ache","біль у животі","I've got a stomach-ache."],["cold","застуда","He's got a cold."],
      ["cough","кашель","I've got a cough."]] },
    "8": { title: "The market", list: [
      ["market","ринок","Let's go to the market!"],["eggs","яйця","I'd like some eggs, please."],
      ["grapes","виноград","Would you like some grapes?"],["fish","риба","Is there any fish?"],
      ["beans","квасоля","I don't like beans."],["tomatoes","помідори","Are there any tomatoes?"],
      ["lemons","лимони","Lemons are yellow."],["bread","хліб","I'd like some bread."],
      ["mangos","манго","Mangos are sweet."],["watermelons","кавуни","Watermelons are big."],
      ["potatoes","картопля","We need potatoes."],["pears","груші","Would you like a pear?"],
      ["strawberries","полуниці","I love strawberries!"],["cake","торт","Would you like some cake?"],
      ["sweets","цукерки","No sweets, Spark!"],["salad","салат","Let's make a fruit salad."]] },
    "9": { title: "Our daily tasks", list: [
      ["wash up","мити посуд","I always wash up after dinner."],["dry the dishes","витирати посуд","Spark dries the dishes."],
      ["sweep","підмітати","I sometimes sweep the floor."],["tidy up","прибирати","I tidy up my room on Saturdays."],
      ["cook","готувати їжу","Dad cooks dinner."],["do the shopping","робити покупки","Mum does the shopping."],
      ["feed the dog","годувати собаку","I feed the dog before school."],["take the dog for a walk","вигулювати собаку","I take the dog for a walk after school."],
      ["o'clock","рівно (про час)","It's seven o'clock."],["half past","пів на","It's half past eight."],
      ["always","завжди","I always brush my teeth."],["sometimes","іноді","I sometimes cook."],
      ["never","ніколи","Spark never tidies up!"]] }
  },

  /* Phonics: порядок звуків курсу (Oxford Phonics World 2–5) */
  phonics: [
    { stage: "Зимове повторення", book: "OPW 2", sounds: [
      { s: "short a", words: ["cat","map","hat","bag"] }, { s: "short e", words: ["bed","red","pen","ten"] },
      { s: "short i", words: ["pig","sit","big","six"] } ] },
    { stage: "Unit 3", book: "OPW 2", sounds: [
      { s: "short o", words: ["fox","hot","top","dog"] }, { s: "short u", words: ["bus","sun","cup","run"] },
      { s: "ow", words: ["cow","brown","down","now"] } ] },
    { stage: "Unit 4", book: "OPW 4–5", sounds: [
      { s: "sh", words: ["fish","ship","shell","shop"] }, { s: "ch / tch", words: ["chick","lunch","watch","catch"] },
      { s: "th", words: ["three","bath","this","mother"] }, { s: "wh", words: ["whale","white","when","what"] },
      { s: "ck", words: ["duck","sock","clock","back"] }, { s: "ar", words: ["car","star","park","dark"] } ] },
    { stage: "Unit 5", book: "OPW 4", sounds: [
      { s: "bl / cl / fl", words: ["black","clock","fly","flag"] }, { s: "fr / gr / dr / tr", words: ["frog","green","drum","tree"] },
      { s: "sp / st / sw", words: ["spoon","stop","swim","star"] }, { s: "s / sh", words: ["sea","she","sip","ship"] } ] },
    { stage: "Unit 6", book: "OPW 5", sounds: [
      { s: "ir / ur", words: ["bird","girl","nurse","purple"] }, { s: "er", words: ["teacher","sister","water","winter"] },
      { s: "or", words: ["fork","horse","sport","short"] } ] },
    { stage: "Unit 7", book: "OPW 3", sounds: [
      { s: "a_e", words: ["cake","name","game","lake"] }, { s: "i_e", words: ["bike","kite","five","time"] },
      { s: "o_e / u_e", words: ["home","bone","cube","June"] }, { s: "-ed", words: ["jumped","looked","played","landed"] } ] },
    { stage: "Unit 8", book: "OPW 3", sounds: [
      { s: "ee / ea", words: ["tree","green","tea","beans"] }, { s: "ai / ay", words: ["rain","grapes","day","play"] },
      { s: "oa / ow", words: ["boat","toast","bowl","yellow"] } ] },
    { stage: "Unit 9", book: "OPW 3, 5", sounds: [
      { s: "igh / ie / y", words: ["night","light","pie","sky"] }, { s: "oo / ew / ue", words: ["food","moon","new","blue"] },
      { s: "ou / ow", words: ["house","mouse","cow","brown"] }, { s: "oi / oy", words: ["coin","boy","toy","soil"] } ] },
    { stage: "Review 7–9", book: "OPW 5", sounds: [
      { s: "kn / wr / mb", words: ["knife","knee","write","lamb"] } ] }
  ]
};

/* Для юнітів: 8 уроків за типами */
window.COURSE.units.forEach(u => {
  if (u.kind === "unit") {
    u.lessons = window.COURSE.lessonTypes.map(t => ({
      n: t.n, name: t.name, uk: t.uk,
      file: "lessons/unit" + u.num + "/lesson" + t.n + ".html", ready: false
    }));
  }
});

/* Безпечне сховище (localStorage може бути недоступне) */
window.store = {
  get(k, d) { try { const v = localStorage.getItem("leo-spark:" + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem("leo-spark:" + k, JSON.stringify(v)); } catch (e) {} }
};

/* Вимова через браузер */
window.say = function (text, rate) {
  try {
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "en-GB"; u.rate = rate || 0.85;
    const v = speechSynthesis.getVoices().find(v => /en[-_]GB/i.test(v.lang)) || speechSynthesis.getVoices().find(v => /^en/i.test(v.lang));
    if (v) u.voice = v;
    speechSynthesis.cancel(); speechSynthesis.speak(u);
  } catch (e) {}
};

window.slug = s => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
