# English with Leo & Spark

Інтерактивний курс англійської для Іллі (3 клас) на основі **Quick Minds 3**: Units 3–9, 1 юніт на тиждень = 4 уроки по 45 хв.
План курсу: https://claude.ai/artifact/64okFKzMvGPNQvQpiv5TUr

## Що є в репозиторії

| Файл / папка | Що це |
| --- | --- |
| `index.html` | Головна: карта юнітів, уроки, зірки за пройдені уроки |
| `word-bank.html` | Word Bank Units 0–9: картки, пари, пропуски, тест, диктант, «Мої складні слова», повторення за днями |
| `phonics.html` | Карта звуків phonics за порядком курсу (Oxford Phonics World 2–5) |
| `js/course-data.js` | Усі дані курсу: юніти, уроки, слова, звуки. Тут вмикаються нові уроки |
| `js/spark.js` | Дракончик Spark (малюнок) |
| `lessons/` | Сюди кладемо готові уроки: `lessons/unit3/lesson1.html` і т. д. |
| `img/words/` | Фото для Word Bank |

## Як викласти на GitHub Pages

1. На github.com: **New repository** → назва, наприклад `leo-spark-english` → **Public** → **Create repository**.
2. **Add file → Upload files** → перетягни всі файли й папки з цієї папки (разом з `js`, `lessons`, `img`) → **Commit changes**.
3. **Settings → Pages** → Source: **Deploy from a branch** → Branch: `main`, папка `/ (root)` → **Save**.
4. За 1–2 хв сайт буде за адресою `https://<твій-логін>.github.io/leo-spark-english/`.

## Як додати новий урок

1. Поклади файл уроку в потрібну папку, наприклад `lessons/unit3/lesson1.html`.
2. У `js/course-data.js` уроки юнітів створюються автоматично (`ready: false`). Щоб урок відкрився, додай у кінець файлу рядок:
   ```js
   COURSE.units.find(u => u.id === "u3").lessons[0].ready = true; // Unit 3, Lesson 1
   ```
   (`lessons[0]` — урок 1 Words, `lessons[1]` — 2 Grammar, `lessons[2]` — 3 Story & Reading, `lessons[3]` — 4 Writing, Project & Review). Для зимового повторення й повторень 4–6 / 7–9 достатньо поставити `ready: true` біля уроку в списку.

## Як додати фото до Word Bank

Назва файлу = англійське слово маленькими латинськими літерами, пробіли → дефіс, формат `.jpg`:
`curly.jpg`, `living-room.jpg`, `take-the-dog-for-a-walk.jpg`, `o-clock.jpg`.
Поклади фото в `img/words/`. Без фото картка просто показує слово.

## Що зберігається

Зірки за уроки, складні слова й повторення за днями зберігаються в браузері (localStorage) — лише на тому пристрої й у тому браузері, де Ілля навчається.
