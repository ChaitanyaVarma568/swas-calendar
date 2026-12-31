# SWAS Calendar

A calendar and tracker for Chaitanya and Ajay, December 2026 to December 2029, in Telugu and English:

1. Weekly darshan on Monday, Tuesday and Thursday
2. Darshan on Panchami, Shashti, Ashtami and Ekadashi
3. Puja on Krittika, Mrigashira, Chitta and Dhanishta nakshatras
4. Aradhana on five Pournamis

Each person has their own city, local times and ticks. An item that runs over two days shows on both, and one tick completes it.

- To run it on a computer: `python -m http.server 4173 --bind 127.0.0.1`, then open http://localhost:4173. There is nothing to install or build.
- Sign-in is with Google. Ticks and cities are kept in Firebase Firestore (`cloud.js`) and shared between both people.
- Who has access is set by the rules in the Firebase console. `firestore.rules` is the template, with example addresses.
- Ticks made without a signal are kept on the device and sent later.
- People, cities, years and wording are in `app.js`. What gets listed is at the top of `calc.js`.
- Tests: `node --test`

Sun and Moon positions come from [Astronomy Engine](https://github.com/cosinekitty/astronomy) (MIT), included in `vendor/`.
