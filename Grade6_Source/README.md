# Grade 6 Maths — Dinuka Perera

Open index.html or serve Grade6_Source as the static site root.
Keep css, js and assets alongside index.html.

The activity sequence starts empty. Add entries in teaching order in js/activities.js.
Each entry has a bilingual title array [English, Sinhala] and two HTML renderers,
view() and progress(). The catalog numbers entries automatically from 01.
Keep activity state outside renderers so language changes preserve work.

js/app.js handles navigation, language, and theme preferences.
css/styles.css contains the layout and themes.
