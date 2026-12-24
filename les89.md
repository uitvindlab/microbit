# Les 89: Vergeet-me-niet-doosje

## Welkom! @showdialog

Vergeet jij weleens iets? De plant water geven, of je huisdier eten geven? Dat overkomt iedereen! 🌱

Je maakt een **vergeet-me-niet-doosje**. Je micro:bit zit **in** het doosje. Op de tijd die jij kiest, gaat het doosje **piepen**. En het blijft piepen tot jij het deksel **opendoet**. Pas dan weet het: gelukt, je bent het niet vergeten!

**Wat heb je nodig?** Een **micro:bit V2** (die heeft een luidsprekertje), de USB-kabel, het **batterijpakje**, een **doosje met een deksel** (bijvoorbeeld een schoenendoos of een theedoosje) en plakband.

![Een open doosje met de micro:bit op de bodem, een uitroepteken op het scherm en een briefje ernaast](https://uitvindlab.nl/microbit/img/vergeet-me-niet.png)

## 💡 Waar is het doosje voor? @showdialog

Leg in het doosje iets dat je eraan herinnert wat je moet doen. Bijvoorbeeld:

- een briefje: **planten water geven** 🌱
- het schepje van het **voer** van je huisdier 🐹
- een briefje: **gymtas klaarzetten** 🎒

**Medicijnen** horen niet in dit doosje. Daar zorgt een volwassene voor.

## 💡 Hoe weet het doosje of het open is? @showdialog

Je micro:bit kan **licht** meten met zijn lampjes. Dat ken je van de wekker in les 36. ☀️

- Deksel **dicht**: het is **donker** in het doosje. Een laag getal.
- Deksel **open**: er valt **licht** in. Een hoger getal.

**Wat:** Eerst maak je een knop om het licht te meten. **Waarom:** Dan weet je straks welk getal bij dicht en welk bij open hoort.

## Meten met A+B

Sleep ``||input:wanneer knop A wordt ingedrukt||`` naar het werkveld. Klik op **A** en kies **A+B**.

```blocks
input.onButtonPressed(Button.AB, function () {
})
```

## Een getal laten zien

Sleep ``||basic:toon nummer||`` in het blok van **A+B**.

```blocks
input.onButtonPressed(Button.AB, function () {
    basic.showNumber(0)
})
```

## Het licht meten

Sleep ``||input:lichtniveau||`` op de **0**.

```blocks
input.onButtonPressed(Button.AB, function () {
    basic.showNumber(input.lightLevel())
})
```

## Eerst even wachten

Sleep ``||basic:pauzeer (ms)||`` **boven** ``||basic:toon nummer||``, in het blok van A+B. Typ **3000**.

```blocks
input.onButtonPressed(Button.AB, function () {
    basic.pause(3000)
    basic.showNumber(input.lightLevel())
})
```

**Waarom?** Straks wil je meten als het deksel **dicht** is. Na A+B heb je nu **3 seconden** om het deksel dicht te doen. Pas dan meet de micro:bit.

## Probeer het

Linksboven bij de micro:bit op het scherm zit een **zonnetje**. Sleep het omhoog of omlaag. Klik dan op de knop **A+B** en wacht 3 seconden.

Zie je het getal van het licht? 🔢

![Het schuifje met het zonnetje bij de micro:bit op het scherm](https://uitvindlab.nl/microbit/img/sim-licht.png)

## Op je echte micro:bit

Sluit je micro:bit aan met de **USB-kabel** en klik op ``|Downloaden|``. Haal daarna de kabel eruit en sluit het **batterijpakje** aan.

![De paarse knop Downloaden linksonder](https://uitvindlab.nl/microbit/img/downloaden.png)

## 🧩 Nu: Meten in het doosje @showdialog

**Wat:** Je legt de micro:bit in het doosje. Je meet het licht met het deksel **open** en **dicht**.

**Waarom:** Met die twee getallen kies je straks een drempel.

**Nodig:** Het doosje, het batterijpakje en plakband.

## Bouwen: in het doosje

Plak de micro:bit op de **bodem** van het doosje, met het scherm naar **boven**. Plak het batterijpakje ernaast. Plak niet over de knoppen of het scherm.

![Een open doosje met de micro:bit op de bodem, een uitroepteken op het scherm en een briefje ernaast](https://uitvindlab.nl/microbit/img/vergeet-me-niet.png)

## Meet: open

Zet het doosje op de plek waar het straks staat. Laat het deksel **open**. Druk op **A+B** en wacht 3 seconden.

Schrijf het getal op. Dit is je **open-getal**.

## Meet: dicht

Druk op **A+B** en doe meteen het deksel **dicht**. Tel tot **4** en doe het deksel weer open. Hij heeft na 3 tellen al gemeten.

Welk getal staat er? Schrijf het op. Dit is je **dicht-getal**. Het is veel **lager** dan je open-getal.

**Zie je niets?** Een getal van twee cijfers schuift voorbij en is dan weg. Probeer het nog een keer en kijk sneller.

## 💡 Een drempel kiezen @showdialog

Stel: dicht gaf **1** en open gaf **40**. Kies een getal **ertussenin**, maar dichter bij dicht, bijvoorbeeld **15**. Dat is je **drempel**.

Lager dan 15? Dan is het deksel **dicht**. 🌑

**Waarom dichter bij dicht?** 's Avonds met de lamp aan is het minder licht dan overdag. Ook dan moet het doosje zien dat het open is.

Jouw getallen zijn vast anders: gebruik je **eigen** getallen!

## 🧩 Nu: Hoeveel uur? @showdialog

**Wat:** Met knop **A** kies je hoeveel **uur** het doosje moet wachten. Elke keer dat je drukt, komt er een uur bij.

**Waarom:** Moet je over 3 uur de plant water geven? Druk dan 3 keer op A.

## Maak een variabele

Klik op ``||variables:Variabelen||`` en dan op **Maak een variabele...** Noem hem **uren** en klik op **Ok**.

```blocks
let uren = 0
input.onButtonPressed(Button.AB, function () {
    basic.pause(3000)
    basic.showNumber(input.lightLevel())
})
```

## Knop A

Sleep ``||input:wanneer knop A wordt ingedrukt||`` naar het werkveld. Sleep ``||variables:verander uren met 1||`` erin.

```blocks
let uren = 0
input.onButtonPressed(Button.AB, function () {
    basic.pause(3000)
    basic.showNumber(input.lightLevel())
})
input.onButtonPressed(Button.A, function () {
    uren += 1
})
```

## Laat het zien

Sleep ``||basic:toon nummer||`` eronder. Sleep het rondje ``||variables:uren||`` op de **0**.

```blocks
let uren = 0
input.onButtonPressed(Button.AB, function () {
    basic.pause(3000)
    basic.showNumber(input.lightLevel())
})
input.onButtonPressed(Button.A, function () {
    uren += 1
    basic.showNumber(uren)
})
```

## 🧩 Nu: Wachten en piepen @showdialog

**Wat:** Met knop **B** start je het doosje. Het wacht, en dan piept en knippert het tot jij het deksel opendoet.

**Waarom:** Zo kun je het niet vergeten. Het doosje houdt pas op als je echt hebt gekeken!

Eerst test je met **seconden** in plaats van uren. Anders moet je heel lang wachten.

## Knop B

Sleep nog een ``||input:wanneer knop A wordt ingedrukt||`` naar het werkveld en kies **B**. Sleep ``||basic:toon pictogram||`` erin en kies het **vinkje**.

```blocks
let uren = 0
input.onButtonPressed(Button.AB, function () {
    basic.pause(3000)
    basic.showNumber(input.lightLevel())
})
input.onButtonPressed(Button.A, function () {
    uren += 1
    basic.showNumber(uren)
})
input.onButtonPressed(Button.B, function () {
    basic.showIcon(IconNames.Yes)
})
```

## Scherm weer uit

Sleep ``||basic:pauzeer (ms)||`` onder het vinkje en typ **1000**. Sleep ``||basic:Wis scherm||`` eronder. Je vindt hem bij ``||basic:Basis||``, misschien onder **...meer**.

```blocks
let uren = 0
input.onButtonPressed(Button.AB, function () {
    basic.pause(3000)
    basic.showNumber(input.lightLevel())
})
input.onButtonPressed(Button.A, function () {
    uren += 1
    basic.showNumber(uren)
})
input.onButtonPressed(Button.B, function () {
    basic.showIcon(IconNames.Yes)
    basic.pause(1000)
    basic.clearScreen()
})
```

**Waarom?** Het vinkje zegt: gestart! Daarna gaat het scherm uit. Zo zijn de batterijen niet zo snel leeg.

## Wachten

Sleep nog een ``||basic:pauzeer (ms)||`` onder ``||basic:Wis scherm||``. Klik op ``||math:Rekenen||`` en sleep ``||math:0 × 0||`` op de **100**.

```blocks
let uren = 0
input.onButtonPressed(Button.AB, function () {
    basic.pause(3000)
    basic.showNumber(input.lightLevel())
})
input.onButtonPressed(Button.A, function () {
    uren += 1
    basic.showNumber(uren)
})
input.onButtonPressed(Button.B, function () {
    basic.showIcon(IconNames.Yes)
    basic.pause(1000)
    basic.clearScreen()
    basic.pause(0 * 0)
})
```

## Uren keer 1000

Sleep het rondje ``||variables:uren||`` op de **eerste 0**. Typ op de **tweede 0** het getal **1000**.

```blocks
let uren = 0
input.onButtonPressed(Button.AB, function () {
    basic.pause(3000)
    basic.showNumber(input.lightLevel())
})
input.onButtonPressed(Button.A, function () {
    uren += 1
    basic.showNumber(uren)
})
input.onButtonPressed(Button.B, function () {
    basic.showIcon(IconNames.Yes)
    basic.pause(1000)
    basic.clearScreen()
    basic.pause(uren * 1000)
})
```

**Wat doet dit?** 1000 milliseconden is **1 seconde**. Druk je 3 keer op A, dan wacht het doosje 3 × 1000 = **3000** ms. Dat is 3 seconden. Om te testen!

## Terwijl het dicht is

Klik op ``||loops:Lussen||`` en sleep ``||loops:terwijl||`` onder de pauze.

```blocks
let uren = 0
input.onButtonPressed(Button.AB, function () {
    basic.pause(3000)
    basic.showNumber(input.lightLevel())
})
input.onButtonPressed(Button.A, function () {
    uren += 1
    basic.showNumber(uren)
})
input.onButtonPressed(Button.B, function () {
    basic.showIcon(IconNames.Yes)
    basic.pause(1000)
    basic.clearScreen()
    basic.pause(uren * 1000)
    while (false) {
    }
})
```

## Vergelijken

Sleep ``||logic:0 < 0||`` uit ``||logic:Logisch||`` op het lege vakje van ``||loops:terwijl||``.

```blocks
let uren = 0
input.onButtonPressed(Button.AB, function () {
    basic.pause(3000)
    basic.showNumber(input.lightLevel())
})
input.onButtonPressed(Button.A, function () {
    uren += 1
    basic.showNumber(uren)
})
input.onButtonPressed(Button.B, function () {
    basic.showIcon(IconNames.Yes)
    basic.pause(1000)
    basic.clearScreen()
    basic.pause(uren * 1000)
    while (0 < 0) {
    }
})
```

## Is het nog donker?

Sleep ``||input:lichtniveau||`` op de **eerste 0**. Typ op de **tweede 0** jouw drempel, bijvoorbeeld **15**.

```blocks
let uren = 0
input.onButtonPressed(Button.AB, function () {
    basic.pause(3000)
    basic.showNumber(input.lightLevel())
})
input.onButtonPressed(Button.A, function () {
    uren += 1
    basic.showNumber(uren)
})
input.onButtonPressed(Button.B, function () {
    basic.showIcon(IconNames.Yes)
    basic.pause(1000)
    basic.clearScreen()
    basic.pause(uren * 1000)
    while (input.lightLevel() < 15) {
    }
})
```

**Wat staat er nu?** _Terwijl het lichtniveau kleiner is dan 15..._ Dus: zolang het deksel dicht is.

## Een uitroepteken

Sleep ``||basic:toon lichtjes||`` **in** de ``||loops:terwijl||`` lus. Teken een **uitroepteken**: een streep van drie lampjes, een gaatje en een stip. ❗

```blocks
let uren = 0
input.onButtonPressed(Button.AB, function () {
    basic.pause(3000)
    basic.showNumber(input.lightLevel())
})
input.onButtonPressed(Button.A, function () {
    uren += 1
    basic.showNumber(uren)
})
input.onButtonPressed(Button.B, function () {
    basic.showIcon(IconNames.Yes)
    basic.pause(1000)
    basic.clearScreen()
    basic.pause(uren * 1000)
    while (input.lightLevel() < 15) {
        basic.showLeds(`
            . . # . .
            . . # . .
            . . # . .
            . . . . .
            . . # . .
            `)
    }
})
```

## Piep!

Klik op ``||music:Muziek||`` en sleep ``||music:speel toon voor 1 beat tot het klaar is||`` onder het uitroepteken. Kies een **hoge** toets en **1/2 beat**.

```blocks
let uren = 0
input.onButtonPressed(Button.AB, function () {
    basic.pause(3000)
    basic.showNumber(input.lightLevel())
})
input.onButtonPressed(Button.A, function () {
    uren += 1
    basic.showNumber(uren)
})
input.onButtonPressed(Button.B, function () {
    basic.showIcon(IconNames.Yes)
    basic.pause(1000)
    basic.clearScreen()
    basic.pause(uren * 1000)
    while (input.lightLevel() < 15) {
        basic.showLeds(`
            . . # . .
            . . # . .
            . . # . .
            . . . . .
            . . # . .
            `)
        music.play(music.tonePlayable(Note.C5, music.beat(BeatFraction.Half)), music.PlaybackMode.UntilDone)
    }
})
```

## Knipperen

Sleep ``||basic:Wis scherm||`` onder de toon, en ``||basic:pauzeer (ms)||`` daaronder. Typ **500**.

```blocks
let uren = 0
input.onButtonPressed(Button.AB, function () {
    basic.pause(3000)
    basic.showNumber(input.lightLevel())
})
input.onButtonPressed(Button.A, function () {
    uren += 1
    basic.showNumber(uren)
})
input.onButtonPressed(Button.B, function () {
    basic.showIcon(IconNames.Yes)
    basic.pause(1000)
    basic.clearScreen()
    basic.pause(uren * 1000)
    while (input.lightLevel() < 15) {
        basic.showLeds(`
            . . # . .
            . . # . .
            . . # . .
            . . . . .
            . . # . .
            `)
        music.play(music.tonePlayable(Note.C5, music.beat(BeatFraction.Half)), music.PlaybackMode.UntilDone)
        basic.clearScreen()
        basic.pause(500)
    }
})
```

**Wat doet de lus nu?** Uitroepteken en piep, scherm uit, even stil. En dan weer opnieuw, zolang het deksel dicht is.

## Gelukt!

Sleep ``||basic:toon pictogram||`` **onder** de ``||loops:terwijl||`` lus (dus niet erin). Kies het **blije** gezicht.

```blocks
let uren = 0
input.onButtonPressed(Button.AB, function () {
    basic.pause(3000)
    basic.showNumber(input.lightLevel())
})
input.onButtonPressed(Button.A, function () {
    uren += 1
    basic.showNumber(uren)
})
input.onButtonPressed(Button.B, function () {
    basic.showIcon(IconNames.Yes)
    basic.pause(1000)
    basic.clearScreen()
    basic.pause(uren * 1000)
    while (input.lightLevel() < 15) {
        basic.showLeds(`
            . . # . .
            . . # . .
            . . # . .
            . . . . .
            . . # . .
            `)
        music.play(music.tonePlayable(Note.C5, music.beat(BeatFraction.Half)), music.PlaybackMode.UntilDone)
        basic.clearScreen()
        basic.pause(500)
    }
    basic.showIcon(IconNames.Happy)
})
```

**Wanneer zie je het blije gezicht?** Pas als de lus klaar is. Dus als je het deksel hebt **opengedaan**. 😀

## Probeer het

Sleep het **zonnetje** op het scherm helemaal **omlaag**: het deksel is dicht. Klik **2 keer** op **A** en dan op **B**.

Na 2 seconden: zie je het uitroepteken en hoor je het piepen? Sleep het zonnetje nu **omhoog**: het deksel gaat open. Komt het blije gezicht? 🎉

## Test met je doosje

Klik op ``|Downloaden|``. Haal de kabel eruit en sluit het batterijpakje aan. Druk **5 keer** op **A**, dan op **B**, en doe snel het deksel dicht.

Piept het doosje na 5 seconden? Doe het deksel open. Stopt het piepen?

**Stopt het niet als je opendoet?** Kies een lagere drempel. **Piept het niet met het deksel dicht?** Kies een hogere drempel.

## 🧩 Nu: Elke dag weer @showdialog

**Wat:** Het doosje herinnert je niet één keer, maar **7 keer**: een hele week. Kies **24** uur, dan piept het elke dag rond dezelfde tijd.

**Waarom:** De plant heeft morgen ook weer water nodig. 🌱

Eerst test je dit weer met **seconden**. Daarna maak je er echte uren van.

## Een herhaal-lus

Klik op ``||loops:Lussen||`` en sleep ``||loops:4 keer herhalen||`` onder ``||basic:Wis scherm||`` in het knop-B-blok. Typ **7**.

```blocks
let uren = 0
input.onButtonPressed(Button.AB, function () {
    basic.pause(3000)
    basic.showNumber(input.lightLevel())
})
input.onButtonPressed(Button.A, function () {
    uren += 1
    basic.showNumber(uren)
})
input.onButtonPressed(Button.B, function () {
    basic.showIcon(IconNames.Yes)
    basic.pause(1000)
    basic.clearScreen()
    for (let index = 0; index < 7; index++) {
    }
    basic.pause(uren * 1000)
    while (input.lightLevel() < 15) {
        basic.showLeds(`
            . . # . .
            . . # . .
            . . # . .
            . . . . .
            . . # . .
            `)
        music.play(music.tonePlayable(Note.C5, music.beat(BeatFraction.Half)), music.PlaybackMode.UntilDone)
        basic.clearScreen()
        basic.pause(500)
    }
    basic.showIcon(IconNames.Happy)
})
```

## Alles in de lus

Pak het blok ``||basic:pauzeer (ms) uren × 1000||`` en sleep het **in** de herhaal-lus. Alle blokjes eronder gaan vanzelf mee.

```blocks
let uren = 0
input.onButtonPressed(Button.AB, function () {
    basic.pause(3000)
    basic.showNumber(input.lightLevel())
})
input.onButtonPressed(Button.A, function () {
    uren += 1
    basic.showNumber(uren)
})
input.onButtonPressed(Button.B, function () {
    basic.showIcon(IconNames.Yes)
    basic.pause(1000)
    basic.clearScreen()
    for (let index = 0; index < 7; index++) {
        basic.pause(uren * 1000)
        while (input.lightLevel() < 15) {
            basic.showLeds(`
                . . # . .
                . . # . .
                . . # . .
                . . . . .
                . . # . .
                `)
            music.play(music.tonePlayable(Note.C5, music.beat(BeatFraction.Half)), music.PlaybackMode.UntilDone)
            basic.clearScreen()
            basic.pause(500)
        }
        basic.showIcon(IconNames.Happy)
    }
})
```

## Blij, en weer uit

Sleep ``||basic:pauzeer (ms)||`` onder het blije gezicht, in de lus. Typ **2000**. Sleep ``||basic:Wis scherm||`` eronder.

```blocks
let uren = 0
input.onButtonPressed(Button.AB, function () {
    basic.pause(3000)
    basic.showNumber(input.lightLevel())
})
input.onButtonPressed(Button.A, function () {
    uren += 1
    basic.showNumber(uren)
})
input.onButtonPressed(Button.B, function () {
    basic.showIcon(IconNames.Yes)
    basic.pause(1000)
    basic.clearScreen()
    for (let index = 0; index < 7; index++) {
        basic.pause(uren * 1000)
        while (input.lightLevel() < 15) {
            basic.showLeds(`
                . . # . .
                . . # . .
                . . # . .
                . . . . .
                . . # . .
                `)
            music.play(music.tonePlayable(Note.C5, music.beat(BeatFraction.Half)), music.PlaybackMode.UntilDone)
            basic.clearScreen()
            basic.pause(500)
        }
        basic.showIcon(IconNames.Happy)
        basic.pause(2000)
        basic.clearScreen()
    }
})
```

**Wat doet het doosje nu?** Wachten, piepen tot je opendoet, blij kijken. En dat **7 keer**. Na het blije gezicht begint het meteen weer te tellen.

## Probeer het: een week in seconden

Sleep het **zonnetje** op het scherm omlaag: het deksel is dicht. Klik **2 keer** op **A** en dan op **B**.

- Na 2 seconden: piept hij?
- Sleep het zonnetje **omhoog**. Komt het blije gezicht?
- Sleep het zonnetje meteen weer **omlaag**. Piept hij een paar seconden later **opnieuw**?

Dan werkt de lus! Op je echte micro:bit kan dat ook: druk 2 keer op A en dan op B, doe het deksel dicht, open en weer dicht.

## 💡 Van seconden naar uren @showdialog

De week werkt. Nu wil je echte **uren**!

Een minuut is **60000** milliseconden. Een uur is 60 minuten:

60 × 60000 = **3600000** ms. Dat is 3,6 miljoen! ⏰

**Wat:** Je verandert **1000** in **3600000**. **Waarom:** Dan is elke druk op A geen seconde meer, maar een heel uur.

## Echte uren

Klik op **1000** en typ **3600000**.

```blocks
let uren = 0
input.onButtonPressed(Button.AB, function () {
    basic.pause(3000)
    basic.showNumber(input.lightLevel())
})
input.onButtonPressed(Button.A, function () {
    uren += 1
    basic.showNumber(uren)
})
input.onButtonPressed(Button.B, function () {
    basic.showIcon(IconNames.Yes)
    basic.pause(1000)
    basic.clearScreen()
    for (let index = 0; index < 7; index++) {
        basic.pause(uren * 3600000)
        while (input.lightLevel() < 15) {
            basic.showLeds(`
                . . # . .
                . . # . .
                . . # . .
                . . . . .
                . . # . .
                `)
            music.play(music.tonePlayable(Note.C5, music.beat(BeatFraction.Half)), music.PlaybackMode.UntilDone)
            basic.clearScreen()
            basic.pause(500)
        }
        basic.showIcon(IconNames.Happy)
        basic.pause(2000)
        basic.clearScreen()
    }
})
```

## Zet je doosje

Klik op ``|Downloaden|`` en sluit het batterijpakje aan. Leg je briefje of je spullen in het doosje.

Doe **nieuwe batterijen** in het batterijpakje. Het doosje moet het nu een hele week volhouden.

Wil je elke ochtend om **8 uur** een seintje? Zet het doosje dan om 8 uur aan. Druk **24 keer** op **A**. Druk rustig en wacht tot je **24** ziet voordat je op **B** drukt. Doe dan het deksel dicht. Morgen om 8 uur piept het! ⏰

## Elke dag

Piept het doosje? Doe het deksel open en doe wat er op je briefje staat. Doe het deksel daarna weer **dicht**.

**Let op:** het doosje telt de 24 uur vanaf het moment dat je het opendoet. Doe je pas om 8:10 open? Dan piept het morgen om 8:10. Na 7 dagen stopt het: druk dan weer op **B**.

## Klaar! @showdialog

Goed gedaan! Je hebt een **vergeet-me-niet-doosje** gebouwd. Het blijft net zo lang zeuren tot jij hebt gedaan wat je moest doen. 🌟

🔑 **Geheime code: GEHEUGENSTEUN**. Typ hem op de lessenpagina bij deze les. Dan krijgt de les een vinkje en verdien je badges!

**Uitdagingen:**

1. Kies een ander geluid of een melodie, of teken een **plantje** of een **bakje** in plaats van het uitroepteken.
2. Laat het piepen na ongeveer **10 minuten** vanzelf stoppen, ook als niemand opendoet. Dan is je batterij niet zo snel leeg. Tip: een variabele die bij elke piep **1** groter wordt, en ``||logic:en||`` in de ``||loops:terwijl||`` lus.
3. Lastig: laat het doosje ook zien **hoe vaak** je het al op tijd hebt opengedaan. Maak een variabele **gedaan** en tel er 1 bij na het blije gezicht.
