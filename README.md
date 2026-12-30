# SWAS Calendar

A calendar and tracker for Chaitanya and Ajay, December 2026 to December 2029, in Telugu and English:

1. Weekly darshan on Monday, Tuesday and Thursday
2. Darshan on Panchami, Shashti, Ashtami and Ekadashi
3. Puja on Krittika, Mrigashira, Chitta and Dhanishta nakshatras
4. Aradhana on five Pournamis

Each person has their own city, local times and ticks. An item that runs over two days shows on both, and one tick completes it.

- Open `index.html` in a browser. There is nothing to install or build.
- `?person=ajay` opens the page as Ajay.
- Ticks are saved in the browser, on that device only.
- People, cities, years and wording are in `app.js`. What gets listed is at the top of `calc.js`.
- Tests: `node --test`

Sun and Moon positions come from [Astronomy Engine](https://github.com/cosinekitty/astronomy) (MIT), included in `vendor/`.
