# Flödeskollen – källkritik i flödet (åk 7–9)

En skolapp för Skolappar.org. Eleven granskar ett påhittat flöde: flaggar vilseledande inlägg, spårar ett
påstående bakåt till ursprunget, skiljer nyhet från åsikt och reklam, bedömer källor med de fyra
källkritiska kriterierna (äkthet, tid, beroende, tendens) och avslöjar gamla, redigerade och AI-gjorda bilder.
Alla konton, tidningar, företag, orter och personer är påhittade.

Ren HTML, CSS och JavaScript utan byggsteg. `core.js` är Skolappars motor från startmallen "stationer"
(oförändrad), `content.js` är innehållet, `app.js` stationerna och `app.css` utseendet.

## Stationer
1. **Flödet** – sex inlägg ur en bank på 21; flagga de som inte håller, lämna in, läs förklaringen under varje inlägg.
2. **Spåra källan** – fyra påståenden ur 12 delningskedjor; dra korten i ordning från ursprung till senaste delning, se vad som ändrades på vägen.
3. **Nyhet, åsikt eller reklam?** – åtta texter ur 26; dra kortet till ett fack (eller tryck på facket).
4. **De fyra kriterierna** – fem källor ur 15, var och en till en konkret fråga; markera Håller/Problem för äkthet, tid, beroende och tendens.
5. **Bild och AI** – fem bilder ur 16; granska med bildsökning, zoom och avsändare, avgör: stämmer, fel tid/plats, redigerad eller AI-gjord.
6. **Slutprovet** – åtta blandade frågor ur 26, ett försök per fråga och en förklaring efter varje svar.

## Lgr22
- **SV.7-9.5.3** Hur man sovrar i en stor informationsmängd och prövar källors tillförlitlighet med ett källkritiskt förhållningssätt.
- **SV.7-9.1.1** Gemensam och enskild läsning. Strategier för att förstå, tolka och analysera texter från olika medier. Att urskilja texters budskap, tema och motiv samt deras syfte, avsändare och sammanhang. Att urskilja innehåll som kan vara direkt uttalat eller indirekt uttryckt i texten.
- **SH.7-9.6.2** Kritisk granskning av information, ståndpunkter och argument som rör samhällsfrågor i såväl digitala medier som i andra typer av källor.
- **SH.7-9.5.1** Hur media produceras, distribueras och konsumeras samt vilka möjligheter och svårigheter det kan innebära för mediernas roll i ett demokratiskt samhälle.

Även `curriculum.json`.

## Speldata
`window.skolappar?.event(...)`: `round_start` och `level` (stationens nummer 1–6) när en station startar,
`round_done` med procent när den är klar, `hint` för ledtrådsknapparna, `sound_off` när ljudet stängs av.
