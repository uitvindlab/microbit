# micro:bit tutorials in Dutch

Step-by-step [MakeCode](https://makecode.microbit.org) tutorials for the BBC micro:bit, written in Dutch for young beginners. Each step adds one block and explains what it does. The tutorials use the Dutch block names the editor shows when its language is set to Nederlands.

Start page: https://uitvindlab.nl/microbit/

**Getting started**

| # | Tutorial | Teaches |
|---|----------|---------|
| 1 | Hallo! | text, icons, `forever` |
| 2 | Knoppen | button events |
| 3 | Dobbelsteen | shake gesture, random numbers, sound |
| 4 | Diamantenteller | variables |
| 5 | Disco | loops, music |
| 6 | Monsterdetector | light sensor, if/else |
| 7 | Vang de diamant | sprites, game score |
| 8 | Geheime berichten | radio between two boards |

**Real-world projects** (kitchen foil, fruit, plants; no extra electronics)

| # | Tutorial | Teaches |
|---|----------|---------|
| 9 | Inbraakalarm | foil pressure mat on a touch pin, siren |
| 10 | Fruitpiano | fruit as touch pins, notes |
| 11 | Koekjestrommel-alarm | light level, radio alert |
| 12 | Plantbewaker | analog reading of soil moisture |
| 13 | Overstromingsalarm | water as a conductor |
| 14 | Zenuwspiraal | closed circuits, counting mistakes |
| 15 | Lichtorgel | light level to pitch |
| 16 | Springtouwteller | acceleration strength, thresholds |
| 17 | Schattenjacht | radio signal strength |
| 18 | Reactie-duel | booleans, fair random waiting |
| 19 | Hete aardappel | countdown, while loops |

**Getting ready for a robot**

| # | Tutorial | Teaches |
|---|----------|---------|
| 20 | Hoe voelt een robot? | sensors: light, temperature, tilt |
| 21 | Hoe beweegt een robot? | servo and motors |
| 22 | Robotbrein | algorithms, nested loops |
| 23 | Afstandsbediening | tilt control over radio |

**More inventions**

| # | Tutorial | Teaches |
|---|----------|---------|
| 29 | Kaars uitblazen | microphone, LED brightness, booleans |
| 30 | Stemvervormer | audio recording extension, sample rate |
| 31 | micro:bit-huisdier | a value that drops over time, logo touch |
| 32 | Sneeuwbol | falling LEDs, melodies in the background |
| 33 | Waterflesalarm | tilt thresholds, counting events |
| 34 | Geleidingstester | conductors and insulators, analog reading |
| 35 | Waterpas | mapping acceleration to LED positions |
| 36 | Wekker: Sta op! | light threshold, snooze with a pause |
| 37 | Steen, papier, schaar | radio game, comparing choices |
| 38 | Vuurvliegjes | radio swarm that synchronises itself |

<!-- lessons 41-85 -->

**Servo**

| # | Tutorial |
|---|----------|
| 41 | Echte servo: voelen en doen |
| 42 | Robotarm met kantelen |
| 43 | Slagboom |
| 44 | Wijzermeter |
| 45 | Waakhond |

**Sensorlab**

| # | Tutorial |
|---|----------|
| 46 | Magneetslot |
| 47 | Metaalzoeker |
| 48 | Weerstation met logboek |
| 49 | Aardbevingsmeter |
| 50 | Lichtpost |
| 51 | Leugendetector |
| 52 | Potloodregelaar |
| 53 | Windmeter |
| 54 | Knikkerbaan-stopwatch |
| 55 | Kartonnen gamecontroller |
| 56 | Waterpeilmeter |
| 57 | Knikkerschakelaar |
| 81 | Meetwiel |
| 82 | Verkeersteller |
| 83 | Schopkracht |

**CreateAI (machine learning)**

| # | Tutorial |
|---|----------|
| 58 | Bewegingen herkennen |
| 59 | Dansspel |
| 60 | Tandenpoets-trainer |

**Games and party**

| # | Tutorial |
|---|----------|
| 61 | Hoofdraden |
| 62 | Touwtrekken |
| 63 | Annemaria Koekoek |
| 64 | Besmettingsspel |
| 65 | Pong voor twee |
| 66 | 7-secondenspel |
| 67 | Fladdervogel |
| 68 | Codeslot |
| 69 | Goocheltruc |
| 70 | Zen-spel |
| 78 | Stemkastje |

**Music, time and drawing**

| # | Tutorial |
|---|----------|
| 71 | Gitaar |
| 72 | Koptelefoon-DJ |
| 73 | Klaplamp |
| 74 | Kompas |
| 75 | Ademhalingslampje |
| 76 | Gedichtenmaker |
| 77 | Horloge |
| 79 | Telegraaf |
| 80 | Schildpad |
| 85 | Kijk achter je blokjes |

**Robot**

| # | Tutorial |
|---|----------|
| 84 | Melkpak-robot |
<!-- end lessons 41-85 -->

**Robot car** (Keyestudio 4WD mecanum robot car V2, KS4034). These use the Dutch blocks in [`robot/`](robot), which the tutorials load automatically. Their start page is `robot.html`.

| # | Tutorial | Teaches |
|---|----------|---------|
| 24 | Robotauto, rij! | driving, stopping, tuning a turn |
| 25 | Robotdans | colour lights, driving sideways |
| 26 | Robotstofzuiger | distance sensor, avoiding walls |
| 27 | Volg de lijn | line sensors |
| 28 | Bestuur je robot | remote control with a second micro:bit |
| 39 | Volg de leider | two cars talking over radio, leader and follower |
| 40 | Robot-estafette | distance sensor and radio hand-over between cars |

Open a tutorial directly:

    https://makecode.microbit.org/?lang=nl#tutorial:https://github.com/uitvindlab/microbit/les01

## Credits and license

Code and tutorials: MIT. The micro:bit drawing in the wiring diagrams is based on [Fritzing](https://fritzing.org) parts (CC BY-SA 3.0). Fonts: Bricolage Grotesque and Atkinson Hyperlegible (SIL Open Font License).

MakeCode serves the tutorials from the latest release tag, not from the latest commit on `main`. After a change, bump `version` in `pxt.json` and push a matching tag (for example `v0.2.1`). MakeCode picks it up within about ten minutes, but its CDN caches each tutorial per day (the `cdn=` date in the request) and per compression, so some browsers may keep the old version until the next day.
