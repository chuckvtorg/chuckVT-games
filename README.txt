CHUCKVT GAMES — CLOUDFLARE STATIC ASSETS PACKAGE

Contents:
- index.html: ChuckVT Games landing page
- games/dusk-jump/index.html: Dusk Jump game build
- games/dusk-jump/audio/: original Neon Ride and Midnight Drift soundtracks
- games/dusk-jump/favicon.svg: game favicon

Deploy:
1. Open Cloudflare Workers & Pages and select chuck-game-hub.
2. Create a backup of the current deployment first.
3. Upload the CONTENTS of this folder as the static assets.
4. Confirm the root URL opens the ChuckVT Games landing page.
5. Confirm /games/dusk-jump/ opens the game.
6. Test music after tapping the game's music control; browsers restrict autoplay.

The package is static and requires no build command.
