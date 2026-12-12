# Flödeskollen

Granska ett påhittat flöde: flagga vilseledande inlägg, spåra påståenden till källan, skilj nyhet från åsikt och reklam och avslöja AI-bilder.

![Flödeskollen](https://www.skolappar.org/images/105c89b12a7db8b8603baff3ece747b2.png)

**Spela:** https://flodeskollen.skolappar.org · **På Skolappar:** [skolappar.org/app/flodeskollen](https://www.skolappar.org/app/flodeskollen) · öppen källkod (MIT)

## Om appen

Flödeskollen tränar källkritik där eleverna faktiskt läser – i ett flöde. Alla konton, tidningar, företag och orter är påhittade men bygger på verkliga mönster: gamla bilder i nytt sammanhang, påståenden som växer för varje delning, smygreklam, kedjetexter och AI-gjorda bilder. Eleven bedömer källor med de fyra kriterierna äkthet, tid, beroende och tendens, sorterar nyhet, åsikt och reklam och spårar virala påståenden bakåt till ursprunget. Efter varje svar visas en förklaring, och ett blandat slutprov avslutar. För åk 7–9 i svenska och samhällskunskap – en fortsättning på Källkollen för åk 4–6.

Lgr22: SV.7-9.1.1, SV.7-9.5.3, SH.7-9.5.1, SH.7-9.6.2. Gratis, utan konto och utan reklam.

## Läroplanen

Flödeskollen följer Lgr22 och tränar det här centrala innehållet:

- **Samhällskunskap, åk 7–9 – Information och kommunikation:** Hur media produceras, distribueras och konsumeras samt vilka möjligheter och svårigheter det kan innebära för mediernas roll i ett demokratiskt samhälle. (SH.7-9.5.1)
- **Samhällskunskap, åk 7–9 – Granskning av samhällsfrågor:** Kritisk granskning av information, ståndpunkter och argument som rör samhällsfrågor i såväl digitala medier som i andra typer av källor. (SH.7-9.6.2)
- **Svenska, åk 7–9 – Läsa och skriva:** Gemensam och enskild läsning. Strategier för att förstå, tolka och analysera texter från olika medier. Att urskilja texters budskap, tema och motiv samt deras syfte, avsändare och sammanhang. Att urskilja innehåll som kan vara direkt uttalat eller indirekt uttryckt i texten. (SV.7-9.1.1)
- **Svenska, åk 7–9 – Informationssökning och källkritik:** Hur man sovrar i en stor informationsmängd och prövar källors tillförlitlighet med ett källkritiskt förhållningssätt. (SV.7-9.5.3)

## Om Skolappar

Flödeskollen är en av apparna på [Skolappar](https://www.skolappar.org) – enkla pedagogiska appar som föräldrar bygger för att göra lärande tillgängligt för alla barn. Apparna följer svensk läroplan (Lgr22), är gratis att använda och är öppen källkod. Flödeskollen körs på [Shipholm](https://shipholm.com), som driftar appar på servrar i EU.

## Kör lokalt

Vanlig HTML, CSS och JavaScript utan byggsteg. Servera mappen med valfri webbserver:

```bash
python3 -m http.server 8080
```

## Stationer

1. **Flödet** – sex inlägg ur en bank på 21; flagga de som inte håller, lämna in, läs förklaringen under varje inlägg.
2. **Spåra källan** – fyra påståenden ur 12 delningskedjor; dra korten i ordning från ursprung till senaste delning, se vad som ändrades på vägen.
3. **Nyhet, åsikt eller reklam?** – åtta texter ur 26; dra kortet till ett fack (eller tryck på facket).
4. **De fyra kriterierna** – fem källor ur 15, var och en till en konkret fråga; markera Håller/Problem för äkthet, tid, beroende och tendens.
5. **Bild och AI** – fem bilder ur 16; granska med bildsökning, zoom och avsändare, avgör: stämmer, fel tid/plats, redigerad eller AI-gjord.
6. **Slutprovet** – åtta blandade frågor ur 26, ett försök per fråga och en förklaring efter varje svar.

## Speldata

`window.skolappar?.event(...)`: `round_start` och `level` (stationens nummer 1–6) när en station startar,
`round_done` med procent när den är klar, `hint` för ledtrådsknapparna, `sound_off` när ljudet stängs av.

## Bygg en egen app

Koppla din AI-agent (Claude, ChatGPT, Cursor med flera) till `https://www.skolappar.org/mcp`. Agenten får byggguiden, färdiga startmallar, maskoten Kotten och kontrollerna, och den skickar in den färdiga appen för granskning.

Appen kan publiceras var som helst med en publik https-adress. [Shipholm](https://shipholm.com) är gjort för det: agenten publicerar i ett steg, varje push till `main` blir en ny version och appen körs i Europa.

## Licens

Koden är öppen källkod under MIT-licensen – se [LICENSE](LICENSE).
