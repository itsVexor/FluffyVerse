FluffyVerse Beta 156 — multiplayer race candidate
1. Keep production rules and current live build until the emulator test passes.
2. Extract test package over previous game test folder; from security145 run npm run test:public156 (expected 17/17; actual emulator not run in this environment).
3. After successful verification, publish PUBLIC156 rules and upload website candidate.
4. Open game from site using Play; audio playback depends on browser autoplay restrictions. For iOS Add to Home Screen, game.html is standalone start URL. If old icon still shows website, remove and add shortcut from game.html.
5. Multiplayer race is casual only, no XP, coins, or record rewards. Host selects 1 or 2 accepted friends; one NPC fills vacant slot. Invitations expire in 60 sec. Room expires in 150 sec; result/position client-controlled.
6. Existing solo race unchanged. Browser tests used a mock connection.
