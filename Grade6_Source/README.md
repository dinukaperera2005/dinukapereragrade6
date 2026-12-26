# Grade 6 Maths — Dinuka Perera

Serve Grade6_Source as the site root. No build step.
First Term → Module 01 → 01. Place Value → Number Detective.

js/app.js handles the page shell, themes and languages.
js/activities.js generates seven missions, saves local progress and creates the report.
Submit all five answers to continue at any score. Retrying the current mission is optional. The final mark is the rounded sum of 50% of the first-attempt average, 30% of the all-attempt average and 20 completion points. Star thresholds are 65, 75, 85 and 95.
One player per browser profile. Download the PDF before choosing Play again. No central grade storage.

Place Value now opens a game menu. js/place-games.js contains 11 independent practice games. Each has five questions and end-of-round feedback, except the timed game which counts correct answers in 60 seconds. Time continues across navigation and reloads. Practice progress and score history use dp.place.practice.1, separate from the Number Detective report.
