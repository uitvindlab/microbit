# Les 53: Windmeter

## Welkom! @showdialog

Hoe hard waait het? Dat meet je met een **windmeter**! Je bouwt er een van **bekertjes** en **rietjes**. Hoe harder de wind, hoe sneller hij draait. 🌬️

Aan één arm plak je een **magneetje**. Elke keer dat het langs je micro:bit komt, telt hij **één rondje**.

**Dit heb je nodig:**
- je micro:bit, de USB-kabel en het **batterijpakje**
- 4 papieren of plastic **bekertjes**, 2 **rietjes**, plakband
- een **potlood** met een gum erop, een **punaise** en een klont **klei**
- een klein **magneetje** (van de koelkast) en een stapel **boeken**

![Van boven: een kruis van rietjes met vier bekertjes. Aan de buitenkant van één bekertje zit een magneetje dat vlak langs de micro:bit draait. Van opzij: het potlood in klei en de micro:bit op een stapel boeken, even hoog als de bekertjes.](https://uitvindlab.nl/microbit/img/windmeter.png)

## 💡 Hoe werkt een windmeter? @showdialog

De wind duwt tegen de **open** kant van de bekertjes. Daardoor gaat het kruis **draaien**. Hoe harder het waait, hoe meer **rondjes** per seconde.

Op elk weerstation staat zo'n molentje. Het heet een **anemometer**. Vaak zit er ook een magneetje in, en een sensor die de rondjes telt. Precies wat jij gaat bouwen! 🌦️

## 💡 Een kompas in je micro:bit @showdialog

In je micro:bit zit een **kompas**: een sensor die **magneten** voelt. Ook de **aarde** is een grote, zwakke magneet. Daarom wijst een kompas naar het noorden. 🧭

Het blok ``||input:magnetische kracht (µT)||`` geeft een getal. Zonder magneet is dat ongeveer **50**. Komt er een magneetje vlakbij, dan springt het getal omhoog!

**Wat:** Eerst laat je dat getal zien. **Waarom:** Dan zoek je de plek waar jouw micro:bit de magneet het best voelt.

## Een getal laten zien

Sleep ``||basic:toon nummer||`` in ``||basic:de hele tijd||``.

```blocks
basic.forever(function () {
    basic.showNumber(0)
})
```

## Meet de magneet

Klik op ``||input:Invoer||`` en dan op **meer**. Sleep ``||input:magnetische kracht (µT) x||`` op de **0**. Klik op **x** en kies **kracht**.

```blocks
basic.forever(function () {
    basic.showNumber(input.magneticForce(Dimension.Strength))
})
```

**Wat doet dit blokje?** Het meet hoe sterk de magneet is, uit alle richtingen samen. **µT** spreek je uit als _micro-tesla_.

## De simulator heeft geen magneet

Kijk naar de micro:bit op het scherm: hij laat steeds **0** zien. De simulator kan geen magneet nadoen.

Daarom test je dit deel op je **echte** micro:bit. 🧲

## Op je echte micro:bit

Sluit je micro:bit aan met de **USB-kabel** en klik op ``|Downloaden|``.

![De paarse knop Downloaden linksonder](https://uitvindlab.nl/microbit/img/downloaden.png)

## 💡 Veilig met magneten @showdialog

Houd magneten **ver** van telefoons, bankpasjes en computers. Die kunnen er kapot van gaan.

Een magneetje gaat **nooit** in je mond. Heb je kleine broertjes of zusjes? Leg het dan weg als je klaar bent.

Je micro:bit kan er gewoon tegen. 👍

## Meet: zonder magneet

Leg de magneet **ver weg**. Leg de micro:bit plat op tafel. Welk getal zie je? Schrijf het op.

## Zoek de beste plek

Beweeg het magneetje **langzaam** langs de **randen** van de micro:bit: links, rechts, boven, onder. Bij welke rand wordt het getal het **grootst**?

Plak daar een klein stukje **plakband** als merkje. Langs die rand moet de magneet straks draaien.

## 🧩 Nu: de windmeter bouwen @showdialog

**Wat:** Je bouwt een kruis met vier bekertjes, dat draait op een punaise.

**Waarom:** Dit molentje vangt de wind. De micro:bit telt hoe vaak het rond gaat.

**Nodig:** bekertjes, rietjes, plakband, potlood, punaise, klei, magneetje. Vraag een grote mens om te helpen met de **punaise**: die is scherp!

## Bouwen: het kruis

Leg de twee rietjes **kruislings** over elkaar, als een plus-teken. Plak ze in het midden stevig vast.

![Van boven: een kruis van rietjes met vier bekertjes. Aan de buitenkant van één bekertje zit een magneetje dat vlak langs de micro:bit draait. Van opzij: het potlood in klei en de micro:bit op een stapel boeken, even hoog als de bekertjes.](https://uitvindlab.nl/microbit/img/windmeter.png)

## Bouwen: de bekertjes

Plak aan elk uiteinde een bekertje, **op zijn kant**. Alle openingen wijzen **dezelfde kant** op, net als in het plaatje.

**Waarom?** De wind duwt zo steeds aan dezelfde kant, en het kruis draait rond.

## Bouwen: de as

Zet het potlood **rechtop** in de klont klei, met de **gum** naar boven. Prik de punaise door het **midden** van het kruis in de gum.

Blaas zachtjes. Draait hij makkelijk? Zit hij te strak, trek de punaise dan een klein stukje terug.

## Bouwen: het magneetje

Plak het magneetje met plakband op de **buitenkant** van één bekertje: de kant die van het potlood **af** wijst.

Draai het kruis langzaam met je hand. Zie je waar het magneetje langs komt?

## Bouwen: de micro:bit

Zet een stapel boeken **net buiten** het rondje van de bekertjes. Leg de micro:bit erop, met je **plakband-merkje** naar de windmeter toe. De micro:bit moet even **hoog** liggen als de bekertjes.

Draai het kruis. Het magneetje moet **vlak langs** de rand van de micro:bit gaan (1 tot 2 cm), zonder te raken. Schuif de boeken tot het past. 📚

## Meet: dichtbij en ver

Draai het kruis **heel langzaam** met je hand. Schrijf het getal op als het magneetje **vlak bij** de micro:bit is. En als het **ver weg** is.

## 💡 Een drempel @showdialog

Stel: ver weg gaf **60** en dichtbij gaf **400**. Kies een getal **ertussenin**, bijvoorbeeld **200**. Dat is je **drempel**.

Boven de 200? Dan is het magneetje **dichtbij**. Jouw getallen zijn vast anders, want elk magneetje is anders sterk.

**Wat:** Nu laat je de micro:bit zien of het magneetje dichtbij is. **Waarom:** Daarmee gaat hij straks tellen.

## Het meetblok weg

Sleep ``||basic:toon nummer||`` (met alles erin) naar de **prullenbak**.

```blocks
basic.forever(function () {
})
```

## Een keuze maken

Klik op ``||logic:Logisch||`` en sleep ``||logic:als dan anders||`` in ``||basic:de hele tijd||``.

```blocks
basic.forever(function () {
    if (true) {
    } else {
    }
})
```

## Groter dan

Sleep ``||logic:0 < 0||`` op het woord **waar**. Klik op het **<** en kies **>**.

```blocks
basic.forever(function () {
    if (0 > 0) {
    } else {
    }
})
```

## Hoe sterk?

Sleep ``||input:magnetische kracht (µT)||`` op de **eerste 0**. Kies weer **kracht**.

```blocks
basic.forever(function () {
    if (input.magneticForce(Dimension.Strength) > 0) {
    } else {
    }
})
```

## Jouw drempel

Typ op de **tweede 0** jouw drempel, bijvoorbeeld **200**.

```blocks
basic.forever(function () {
    if (input.magneticForce(Dimension.Strength) > 200) {
    } else {
    }
})
```

## 💡 Maar één keer tellen @showdialog

De micro:bit kijkt **heel vaak** per seconde. Terwijl het magneetje langs hem heen zweeft, ziet hij het wel **tien keer**! Dan zou hij tien rondjes tellen. 😵

Daarom gebruik je een **vlaggetje**: een doosje **wasDichtbij** met **waar** of **onwaar** erin.

Komt het magneetje en is het vlaggetje **onwaar**? Dan is het **nieuw**: tel één rondje en zet het vlaggetje op **waar**. Is het magneetje weer weg? Dan zet je het vlaggetje terug op **onwaar**.

## Maak twee variabelen

Maak een variabele **rondjes**. Maak nog een variabele **wasDichtbij**.

```blocks
let rondjes = 0
let wasDichtbij = false
basic.forever(function () {
    if (input.magneticForce(Dimension.Strength) > 200) {
    } else {
    }
})
```

## Was hij er al?

Sleep ``||logic:als dan||`` in het **dan**-gat.

```blocks
let rondjes = 0
let wasDichtbij = false
basic.forever(function () {
    if (input.magneticForce(Dimension.Strength) > 200) {
        if (true) {
        }
    } else {
    }
})
```

## Niet

Sleep ``||logic:niet||`` op het woord **waar** van het nieuwe als-blok.

```blocks
let rondjes = 0
let wasDichtbij = false
basic.forever(function () {
    if (input.magneticForce(Dimension.Strength) > 200) {
        if (!(true)) {
        }
    } else {
    }
})
```

## Het vlaggetje

Sleep ``||variables:wasDichtbij||`` in het gat van ``||logic:niet||``.

```blocks
let rondjes = 0
let wasDichtbij = false
basic.forever(function () {
    if (input.magneticForce(Dimension.Strength) > 200) {
        if (!(wasDichtbij)) {
        }
    } else {
    }
})
```

**Wat staat er nu?** _Als het magneetje dichtbij is, en het was er **niet** al..._ Dan is het nieuw!

## Tel een rondje

Sleep ``||variables:verander rondjes met 1||`` in het **binnenste** als-blok.

```blocks
let rondjes = 0
let wasDichtbij = false
basic.forever(function () {
    if (input.magneticForce(Dimension.Strength) > 200) {
        if (!(wasDichtbij)) {
            rondjes += 1
        }
    } else {
    }
})
```

## Vlaggetje omhoog

Sleep ``||variables:stel wasDichtbij in op 0||`` onder ``||variables:verander rondjes met 1||``. Sleep uit ``||logic:Logisch||`` het blokje ``||logic:waar||`` op de **0**.

```blocks
let rondjes = 0
let wasDichtbij = false
basic.forever(function () {
    if (input.magneticForce(Dimension.Strength) > 200) {
        if (!(wasDichtbij)) {
            rondjes += 1
            wasDichtbij = true
        }
    } else {
    }
})
```

## Vlaggetje omlaag

**Dupliceer** ``||variables:stel wasDichtbij in op waar||``. Sleep de kopie in het **anders**-gat helemaal onderaan. Klik op **waar** en kies **onwaar**.

```blocks
let rondjes = 0
let wasDichtbij = false
basic.forever(function () {
    if (input.magneticForce(Dimension.Strength) > 200) {
        if (!(wasDichtbij)) {
            rondjes += 1
            wasDichtbij = true
        }
    } else {
        wasDichtbij = false
    }
})
```

**Wat doet dit?** Is het magneetje weer weg? Dan gaat het vlaggetje omlaag. Bij het volgende rondje telt hij weer.

## Tik!

Klik op ``||music:Muziek||`` en sleep ``||music:speel toon voor 1 beat tot het klaar is||`` onder ``||variables:stel wasDichtbij in op waar||``. Kies een **hoge** toets, **1/16 beat** en **op de achtergrond**.

```blocks
let rondjes = 0
let wasDichtbij = false
basic.forever(function () {
    if (input.magneticForce(Dimension.Strength) > 200) {
        if (!(wasDichtbij)) {
            rondjes += 1
            wasDichtbij = true
            music.play(music.tonePlayable(Note.C5, music.beat(BeatFraction.Sixteenth)), music.PlaybackMode.InBackground)
        }
    } else {
        wasDichtbij = false
    }
})
```

**Waarom?** Zo **hoor** je elk rondje. Geluid hoor je op een micro:bit V2 (met luidsprekertje). 🔊

## Test het tellen

Klik op ``|Downloaden|``. Draai het kruis **langzaam** met je hand.

Hoor je **één** tik per rondje? Mooi! Hoor je **niks**? Kies een lagere drempel. Tikt hij steeds, ook zonder magneet? Kies een hogere.

## 🧩 Nu: knop A meet 10 seconden @showdialog

**Wat:** Druk je op **A**, dan begint de teller bij **0**. Na **10 seconden** laat de micro:bit zien hoeveel rondjes het waren.

**Waarom:** Rondjes per 10 seconden zegt hoe **snel** hij draait. Zo meet je de wind.

## Knop A

Sleep ``||input:wanneer knop A wordt ingedrukt||`` op een lege plek. Sleep ``||variables:stel rondjes in op 0||`` erin.

```blocks
let rondjes = 0
let wasDichtbij = false
input.onButtonPressed(Button.A, function () {
    rondjes = 0
})
basic.forever(function () {
    if (input.magneticForce(Dimension.Strength) > 200) {
        if (!(wasDichtbij)) {
            rondjes += 1
            wasDichtbij = true
            music.play(music.tonePlayable(Note.C5, music.beat(BeatFraction.Sixteenth)), music.PlaybackMode.InBackground)
        }
    } else {
        wasDichtbij = false
    }
})
```

## Aan het meten

Sleep ``||basic:toon pictogram||`` onder ``||variables:stel rondjes in op 0||``. Kies de **kleine diamant**.

```blocks
let rondjes = 0
let wasDichtbij = false
input.onButtonPressed(Button.A, function () {
    rondjes = 0
    basic.showIcon(IconNames.SmallDiamond)
})
basic.forever(function () {
    if (input.magneticForce(Dimension.Strength) > 200) {
        if (!(wasDichtbij)) {
            rondjes += 1
            wasDichtbij = true
            music.play(music.tonePlayable(Note.C5, music.beat(BeatFraction.Sixteenth)), music.PlaybackMode.InBackground)
        }
    } else {
        wasDichtbij = false
    }
})
```

**Waarom?** Zo zie je dat de micro:bit aan het meten is.

## Wacht 10 seconden

Sleep ``||basic:pauzeer (ms)||`` eronder en typ **10000**.

```blocks
let rondjes = 0
let wasDichtbij = false
input.onButtonPressed(Button.A, function () {
    rondjes = 0
    basic.showIcon(IconNames.SmallDiamond)
    basic.pause(10000)
})
basic.forever(function () {
    if (input.magneticForce(Dimension.Strength) > 200) {
        if (!(wasDichtbij)) {
            rondjes += 1
            wasDichtbij = true
            music.play(music.tonePlayable(Note.C5, music.beat(BeatFraction.Sixteenth)), music.PlaybackMode.InBackground)
        }
    } else {
        wasDichtbij = false
    }
})
```

**Wat doet dit?** 10000 milliseconden is **10 seconden**. Terwijl knop A wacht, blijft ``||basic:de hele tijd||`` gewoon rondjes tellen.

## Het aantal rondjes

Sleep ``||basic:toon nummer||`` onder de pauze. Sleep ``||variables:rondjes||`` op de **0**.

```blocks
let rondjes = 0
let wasDichtbij = false
input.onButtonPressed(Button.A, function () {
    rondjes = 0
    basic.showIcon(IconNames.SmallDiamond)
    basic.pause(10000)
    basic.showNumber(rondjes)
})
basic.forever(function () {
    if (input.magneticForce(Dimension.Strength) > 200) {
        if (!(wasDichtbij)) {
            rondjes += 1
            wasDichtbij = true
            music.play(music.tonePlayable(Note.C5, music.beat(BeatFraction.Sixteenth)), music.PlaybackMode.InBackground)
        }
    } else {
        wasDichtbij = false
    }
})
```

## Probeer het

Klik op het scherm op knop **A**. Zie je de kleine diamant? Na 10 seconden komt er een **0**: in de simulator draait niks. ⏱️

## Meet de wind

Klik op ``|Downloaden|``. **Blaas** van een afstandje op de bekertjes en druk op **A**. Hoeveel rondjes telt hij?

Meet ook een keer **zacht** blazen en een keer **hard**. Schrijf de getallen op.

## 🧩 Nu: stil, zwak of hard @showdialog

**Wat:** Na de meting laat de micro:bit een woord zien: **stil**, **zwak** of **hard**.

**Waarom:** Een getal is goed voor een onderzoeker. Een woord snapt iedereen meteen.

## Drie keuzes

Sleep ``||logic:als dan anders||`` **onder** ``||basic:toon nummer||``. Klik op het **plusje**: er komt een **anders als** bij.

```blocks
let rondjes = 0
let wasDichtbij = false
input.onButtonPressed(Button.A, function () {
    rondjes = 0
    basic.showIcon(IconNames.SmallDiamond)
    basic.pause(10000)
    basic.showNumber(rondjes)
    if (true) {
    } else if (false) {
    } else {
    }
})
basic.forever(function () {
    if (input.magneticForce(Dimension.Strength) > 200) {
        if (!(wasDichtbij)) {
            rondjes += 1
            wasDichtbij = true
            music.play(music.tonePlayable(Note.C5, music.beat(BeatFraction.Sixteenth)), music.PlaybackMode.InBackground)
        }
    } else {
        wasDichtbij = false
    }
})
```

## Bijna niks?

Sleep ``||logic:0 < 0||`` op **waar**. Sleep ``||variables:rondjes||`` op de **eerste 0** en typ **3** op de tweede.

```blocks
let rondjes = 0
let wasDichtbij = false
input.onButtonPressed(Button.A, function () {
    rondjes = 0
    basic.showIcon(IconNames.SmallDiamond)
    basic.pause(10000)
    basic.showNumber(rondjes)
    if (rondjes < 3) {
    } else if (false) {
    } else {
    }
})
basic.forever(function () {
    if (input.magneticForce(Dimension.Strength) > 200) {
        if (!(wasDichtbij)) {
            rondjes += 1
            wasDichtbij = true
            music.play(music.tonePlayable(Note.C5, music.beat(BeatFraction.Sixteenth)), music.PlaybackMode.InBackground)
        }
    } else {
        wasDichtbij = false
    }
})
```

## Stil

Sleep ``||basic:toon tekens||`` in het **eerste** gat. Typ **stil**.

```blocks
let rondjes = 0
let wasDichtbij = false
input.onButtonPressed(Button.A, function () {
    rondjes = 0
    basic.showIcon(IconNames.SmallDiamond)
    basic.pause(10000)
    basic.showNumber(rondjes)
    if (rondjes < 3) {
        basic.showString("stil")
    } else if (false) {
    } else {
    }
})
basic.forever(function () {
    if (input.magneticForce(Dimension.Strength) > 200) {
        if (!(wasDichtbij)) {
            rondjes += 1
            wasDichtbij = true
            music.play(music.tonePlayable(Note.C5, music.beat(BeatFraction.Sixteenth)), music.PlaybackMode.InBackground)
        }
    } else {
        wasDichtbij = false
    }
})
```

## Een beetje?

**Dupliceer** ``||logic:rondjes < 3||`` en sleep de kopie op **onwaar** bij **anders als**. Typ **15** in plaats van 3.

```blocks
let rondjes = 0
let wasDichtbij = false
input.onButtonPressed(Button.A, function () {
    rondjes = 0
    basic.showIcon(IconNames.SmallDiamond)
    basic.pause(10000)
    basic.showNumber(rondjes)
    if (rondjes < 3) {
        basic.showString("stil")
    } else if (rondjes < 15) {
    } else {
    }
})
basic.forever(function () {
    if (input.magneticForce(Dimension.Strength) > 200) {
        if (!(wasDichtbij)) {
            rondjes += 1
            wasDichtbij = true
            music.play(music.tonePlayable(Note.C5, music.beat(BeatFraction.Sixteenth)), music.PlaybackMode.InBackground)
        }
    } else {
        wasDichtbij = false
    }
})
```

## Zwak en hard

Sleep ``||basic:toon tekens||`` in het **tweede** gat en typ **zwak**. Sleep er nog een in het **anders**-gat en typ **hard**.

```blocks
let rondjes = 0
let wasDichtbij = false
input.onButtonPressed(Button.A, function () {
    rondjes = 0
    basic.showIcon(IconNames.SmallDiamond)
    basic.pause(10000)
    basic.showNumber(rondjes)
    if (rondjes < 3) {
        basic.showString("stil")
    } else if (rondjes < 15) {
        basic.showString("zwak")
    } else {
        basic.showString("hard")
    }
})
basic.forever(function () {
    if (input.magneticForce(Dimension.Strength) > 200) {
        if (!(wasDichtbij)) {
            rondjes += 1
            wasDichtbij = true
            music.play(music.tonePlayable(Note.C5, music.beat(BeatFraction.Sixteenth)), music.PlaybackMode.InBackground)
        }
    } else {
        wasDichtbij = false
    }
})
```

**Waarom 3 en 15?** Dat is een gok. Kijk naar jouw getallen van zacht en hard blazen, en kies grenzen die daarbij passen.

## Probeer het

Klik op knop **A** op het scherm en wacht 10 seconden. Zie je **0** en dan **stil**? Klopt: in de simulator waait het nooit. 😄

## Test met wind

Klik op ``|Downloaden|``. Test met **blazen**, of met een **föhn** op de **koude** stand. Houd de föhn minstens **een arm ver** weg en richt op de bekertjes, niet op de micro:bit.

**Telt hij gekke rondjes?** In een föhn zit een motor met **magneten**. Houd hem dan verder weg.

## Naar buiten

Sluit het **batterijpakje** aan en zet je windmeter **buiten** op een plek waar het waait, bijvoorbeeld op de vensterbank of het balkon. Druk op **A**. Is het **stil**, **zwak** of **hard**? 🌳

## Klaar! @showdialog

Top! Je hebt een echte **windmeter** gebouwd, net als op een weerstation. En je weet hoe je met een vlaggetje maar **één keer** telt. 🌟

🔑 **Geheime code: WERVELWIND**. Typ hem op de lessenpagina bij deze les. Dan krijgt de les een vinkje en verdien je badges!

**Uitdagingen:**

1. Laat bij **hard** ook een alarmgeluidje horen: _storm op komst!_
2. Plak aan de **andere** kant van het kruis een **muntje**. Dan is hij in balans. Draait hij nu makkelijker?
3. Lastig: laat de micro:bit **zelf** elke 10 seconden meten, in ``||basic:de hele tijd||`` of met een lus, zodat je niet steeds op A hoeft te drukken.
