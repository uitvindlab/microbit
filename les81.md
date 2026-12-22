# Les 81: Meetwiel

## Welkom! @showdialog

Hoe lang is jullie **gang**? Je gaat het meten met een **meetwiel**, net als echte wegwerkers! 📏

Je maakt een wiel van karton met een **magneetje** aan de rand. Bij elk rondje komt het magneetje langs je micro:bit. Hij **telt** de rondjes en rekent uit hoeveel **meter** je hebt gelopen.

**Wat heb je nodig?** Je micro:bit met het **batterijpakje** en de USB-kabel, stevig **karton** (van een doos), een groot **bord** om omheen te tekenen, een **schaar**, een **potlood**, **plakband**, een **touwtje**, een **liniaal** of meetlint en een klein **magneetje** (van de koelkast).

![Een kartonnen wiel met een magneetje aan de rand en de micro:bit op de steel](https://uitvindlab.nl/microbit/img/meetwiel.png)

## 💡 Hoe werkt een meetwiel? @showdialog

Rol een wiel **één rondje** over de grond. Hoe ver is het dan gegaan? Precies zo ver als de **rand** van het wiel lang is! 🛞

Die lengte heet de **omtrek**. Is de omtrek 78 centimeter? Dan rolt het wiel bij elk rondje 78 centimeter verder.

Dus: **afstand = rondjes × omtrek**. De micro:bit telt de rondjes, en rekent de rest voor je uit.

**Wat:** Eerst bouw je het wiel. **Nodig:** karton, een bord, een schaar en een potlood.

## Bouwen: het wiel tekenen

Leg een groot **bord** op het karton. Trek er met het potlood een rondje omheen. Knip het rondje uit.

**Let op:** karton knippen is zwaar werk. Vraag een volwassene om te helpen. ✂️

## Bouwen: het midden vinden

Leg de liniaal over het wiel, op de **breedste** plek. Zet in het midden van die lijn een stipje. Doe het nog een keer, **dwars** op de eerste lijn.

Waar de twee lijnen elkaar kruisen, is het **midden** van je wiel.

## Bouwen: een gat in het midden

Laat een volwassene in het midden een **gat** prikken, net iets **groter** dan je potlood.

**Waarom groter?** Het potlood wordt de **as**. Het wiel moet er makkelijk omheen kunnen draaien.

## Bouwen: de steel

Knip twee lange **stroken** karton, zo lang als je arm en 4 vingers breed. Prik onderaan in elke strook een gat, net zo groot als je potlood.

![Een kartonnen wiel met een magneetje aan de rand en de micro:bit op de steel](https://uitvindlab.nl/microbit/img/meetwiel.png)

## Bouwen: alles aan elkaar

Steek het potlood door de **eerste strook**, dan door het **wiel**, dan door de **tweede strook**. Plak het potlood vast aan de stroken, **niet** aan het wiel.

Plak de stroken bovenaan tegen elkaar. Dat is je **handvat**. Draait het wiel lekker rond?

## Bouwen: het magneetje

Plak het **magneetje** op één kant van het wiel, vlak bij de **rand**. Zet er een paar stukken plakband overheen, zodat het niet kan vallen.

**Let op:** houd magneten weg van telefoons en bankpasjes. En een magneetje mag **nooit** in je mond. 🧲

## 💡 De omtrek meten @showdialog

Hoe lang is de rand van jouw wiel? Dat meet je met een **touwtje**.

Leg het touwtje **om de rand** van het wiel, één keer helemaal rond. Knijp het touwtje vast waar het weer bij het begin komt. Leg het dan langs de liniaal.

Een wiel van een bord van 25 centimeter breed heeft een omtrek van ongeveer **78 centimeter**. Wist je dat? De omtrek is altijd iets **meer dan 3 keer** zo lang als het wiel breed is!

## Meet de omtrek

Meet de omtrek van **jouw** wiel met het touwtje en de liniaal. Schrijf het getal op een papiertje.

Dit is je **omtrek-getal**. Je hebt het straks nodig.

## 💡 Hoe voelt de micro:bit een magneet? @showdialog

In de micro:bit zit een **kompas**. Dat voelt **magneten**! 🧭

De hele **aarde** is een grote, zwakke magneet. Daarom wijst een kompas altijd naar het noorden. Een magneetje vlak bij de micro:bit is veel **sterker**: dan schiet het getal omhoog.

De kracht van een magneet meet je in **microtesla**. Dat schrijf je zo: **µT**.

**Wat:** Je laat de micro:bit eerst zien hoe sterk de magneet is. **Waarom:** Zo weet je straks welk getal betekent: het magneetje komt langs!

## Een getal laten zien

Sleep ``||basic:toon nummer||`` in ``||basic:de hele tijd||``.

```blocks
basic.forever(function () {
    basic.showNumber(0)
})
```

## Meet de magneet

Klik op ``||input:Invoer||`` en dan op **meer**, net eronder. Sleep ``||input:magnetische kracht (µT) x||`` op de **0**.

```blocks
basic.forever(function () {
    basic.showNumber(input.magneticForce(Dimension.X))
})
```

## Kies kracht

Klik in het blokje op **x** en kies **kracht**.

```blocks
basic.forever(function () {
    basic.showNumber(input.magneticForce(Dimension.Strength))
})
```

**Wat doet dit?** **x** meet maar één kant op. **kracht** meet alle kanten samen. Zo maakt het niet uit hoe het magneetje langskomt.

## Op je echte micro:bit

De micro:bit op het scherm heeft **geen** kompas dat echt voelt: hij laat altijd **0** zien. Daarom probeer je dit op je **echte** micro:bit.

Sluit hem aan met de **USB-kabel** en klik op ``|Downloaden|``.

![De paarse knop Downloaden linksonder](https://uitvindlab.nl/microbit/img/downloaden.png)

## Zoek de beste plek

Houd het magneetje (los, zonder wiel) eens bij verschillende plekken van de micro:bit: voor, achter, links, rechts. Waar wordt het getal het **hoogst**?

Daar zit het kompas. Daar moet het magneetje van het wiel straks langskomen. 🔍

## 🧩 Nu: De micro:bit op de steel @showdialog

**Wat:** Je plakt de micro:bit op de steel, precies waar het magneetje langskomt.

**Waarom:** Dan voelt hij het magneetje bij elk rondje één keer.

**Nodig:** Het batterijpakje en plakband.

## Bouwen: micro:bit op de steel

Draai het wiel tot het magneetje onder een **strook** staat: de strook aan de kant van het magneetje. Plak de micro:bit aan de **buitenkant** van die strook, met zijn beste plek precies **tegenover** het magneetje.

Zo zit alleen het dunne karton ertussen. Het magneetje mag de micro:bit niet raken.

## Bouwen: het batterijpakje

Haal de USB-kabel eruit. Steek het **batterijpakje** in de micro:bit en plak het pakje hoger op de steel, dicht bij het handvat.

Zie je weer getallen voorbij komen? Dan werkt alles nog.

## Meet: ver weg

Draai het wiel zo dat het magneetje **onderaan** staat, ver van de micro:bit. Welk getal zie je? Schrijf het op.

Dit is je **ver-getal**. Het springt misschien een beetje: schrijf het **hoogste** getal op dat je ziet.

## Meet: dichtbij

Draai het wiel heel **langzaam** tot het magneetje precies bij de micro:bit staat. Houd het wiel stil. Welk getal zie je nu?

Dit is je **dichtbij-getal**. Het is veel hoger dan je ver-getal! 🧲

## 💡 Twee drempels @showdialog

Stel: ver weg gaf **50** en dichtbij gaf **600**. Dan kies je twee grenzen, ook wel **drempels**:

- **Hoog:** ongeveer in het midden, bijvoorbeeld **300**. Erboven? Dan is het magneetje er.
- **Laag:** een stukje boven je ver-getal, bijvoorbeeld **150**. Eronder? Dan is het magneetje weer weg.

Jouw getallen zijn vast anders: elk magneetje en elk huis meet weer anders. Daarom meet je eerst zelf! Schrijf jouw **hoog** en **laag** op.

## Het testblok weg

Sleep ``||basic:toon nummer||`` (met alles erin) naar de **prullenbak**.

```blocks
basic.forever(function () {
})
```

## 💡 Twee doosjes @showdialog

De micro:bit moet twee dingen **onthouden**. Daarvoor maak je twee **variabelen**: doosjes met een naam erop.

- **rondjes**: hoeveel rondjes het wiel al heeft gedraaid.
- **omtrek**: jouw omtrek-getal.

![Een doosje met het label diamanten en een getal erin](https://uitvindlab.nl/microbit/img/variabele.png)

## Maak de variabele rondjes

Klik op ``||variables:Variabelen||`` en dan op **Maak een variabele...** Noem hem **rondjes** en klik op **Ok**. Sleep ``||variables:stel rondjes in op 0||`` in ``||basic:bij opstarten||``.

```blocks
let rondjes = 0
basic.forever(function () {
})
```

## Maak de variabele omtrek

Maak nog een variabele: **omtrek**. Sleep ``||variables:stel omtrek in op 0||`` onder het vorige blok.

```blocks
let rondjes = 0
let omtrek = 0
basic.forever(function () {
})
```

## Jouw omtrek

Typ op de **0** van ``||variables:stel omtrek in op||`` jouw **omtrek-getal**, bijvoorbeeld **78**.

```blocks
let rondjes = 0
let omtrek = 78
basic.forever(function () {
})
```

## 💡 Eén keer tellen @showdialog

Het magneetje is een heel **kort** momentje bij de micro:bit. Maar de micro:bit is supersnel: in dat momentje meet hij **een paar keer**. Dan telt hij één rondje als 3! 🙈

Daarom maak je een derde doosje: **dichtbij**. Daar zit geen getal in, maar **waar** of **onwaar**. Het is net een **vlaggetje**: omhoog of omlaag.

- Komt het magneetje? En is het vlaggetje nog **omlaag**? Tel 1 rondje en zet het vlaggetje **omhoog**.
- Is het magneetje weer ver weg? Zet het vlaggetje **omlaag**.

Zo telt hij elk rondje maar **één keer**.

## Maak de variabele dichtbij

Maak een variabele **dichtbij**. Sleep ``||variables:stel dichtbij in op 0||`` onder de andere twee in ``||basic:bij opstarten||``.

```blocks
let rondjes = 0
let omtrek = 78
let dichtbij = 0
basic.forever(function () {
})
```

## Vlaggetje omlaag

Klik op ``||logic:Logisch||`` en sleep ``||logic:onwaar||`` op de **0** van ``||variables:stel dichtbij in op||``.

```blocks
let rondjes = 0
let omtrek = 78
let dichtbij = false
basic.forever(function () {
})
```

**Wat doet dit?** Bij het begin is het magneetje nog niet bij de micro:bit. Het vlaggetje staat dus **omlaag**.

## 🧩 Nu: Komt het magneetje? @showdialog

**Wat:** De micro:bit kijkt de hele tijd of de magneetkracht boven jouw **hoog**-drempel komt.

**Waarom:** Zo merkt hij dat het magneetje langskomt.

## Een keuze

Sleep ``||logic:als dan||`` in ``||basic:de hele tijd||``.

```blocks
let rondjes = 0
let omtrek = 78
let dichtbij = false
basic.forever(function () {
    if (true) {
    }
})
```

## Vergelijken

Sleep ``||logic:0 < 0||`` op het woord **waar**. Klik op het teken **<** en kies **>**: **groter dan**.

```blocks
let rondjes = 0
let omtrek = 78
let dichtbij = false
basic.forever(function () {
    if (0 > 0) {
    }
})
```

## Meet de magneet

Sleep ``||input:magnetische kracht (µT) x||`` (bij Invoer, **meer**) op de **eerste 0**. Kies weer **kracht**.

```blocks
let rondjes = 0
let omtrek = 78
let dichtbij = false
basic.forever(function () {
    if (input.magneticForce(Dimension.Strength) > 0) {
    }
})
```

## Jouw hoog-drempel

Typ op de **tweede 0** jouw **hoog**-drempel, bijvoorbeeld **300**.

```blocks
let rondjes = 0
let omtrek = 78
let dichtbij = false
basic.forever(function () {
    if (input.magneticForce(Dimension.Strength) > 300) {
    }
})
```

## Nog een keuze

Sleep nog een ``||logic:als dan||`` **in** het eerste ``||logic:als||``-blok.

```blocks
let rondjes = 0
let omtrek = 78
let dichtbij = false
basic.forever(function () {
    if (input.magneticForce(Dimension.Strength) > 300) {
        if (true) {
        }
    }
})
```

## Niet

Sleep ``||logic:niet||`` op het woord **waar** van het **binnenste** ``||logic:als||``-blok.

```blocks
let rondjes = 0
let omtrek = 78
let dichtbij = false
basic.forever(function () {
    if (input.magneticForce(Dimension.Strength) > 300) {
        if (!(true)) {
        }
    }
})
```

## Het vlaggetje

Sleep het rondje ``||variables:dichtbij||`` in het gat van ``||logic:niet||``.

```blocks
let rondjes = 0
let omtrek = 78
let dichtbij = false
basic.forever(function () {
    if (input.magneticForce(Dimension.Strength) > 300) {
        if (!(dichtbij)) {
        }
    }
})
```

**Wat staat er nu?** _Als de magneet sterk is, en het vlaggetje is **niet** omhoog..._ Dan is het magneetje er net!

## 🧩 Nu: Tellen @showdialog

**Wat:** Je telt een rondje erbij, zet het vlaggetje omhoog en laat een tikje horen.

**Waarom:** Zo telt de micro:bit elk rondje één keer, en hoor jij dat hij het doet.

## Vlaggetje omhoog

Sleep ``||variables:stel dichtbij in op 0||`` in het **binnenste** ``||logic:als||``-blok. Sleep er ``||logic:waar||`` op.

```blocks
let rondjes = 0
let omtrek = 78
let dichtbij = false
basic.forever(function () {
    if (input.magneticForce(Dimension.Strength) > 300) {
        if (!(dichtbij)) {
            dichtbij = true
        }
    }
})
```

## Een rondje erbij

Sleep ``||variables:verander rondjes met 1||`` eronder.

```blocks
let rondjes = 0
let omtrek = 78
let dichtbij = false
basic.forever(function () {
    if (input.magneticForce(Dimension.Strength) > 300) {
        if (!(dichtbij)) {
            dichtbij = true
            rondjes += 1
        }
    }
})
```

## Tik!

Klik op ``||music:Muziek||`` en sleep ``||music:speel toon voor 1 beat tot het klaar is||`` eronder. Kies een **hoge** toets en **1/16 beat**.

```blocks
let rondjes = 0
let omtrek = 78
let dichtbij = false
basic.forever(function () {
    if (input.magneticForce(Dimension.Strength) > 300) {
        if (!(dichtbij)) {
            dichtbij = true
            rondjes += 1
            music.play(music.tonePlayable(Note.C5, music.beat(BeatFraction.Sixteenth)), music.PlaybackMode.UntilDone)
        }
    }
})
```

**Wat doet dit blokje?** Een kort **tikje** bij elk rondje. Geluid hoor je op een micro:bit V2 (met luidsprekertje).

## 🧩 Nu: Is het magneetje weg? @showdialog

**Wat:** Is de magneetkracht weer onder jouw **laag**-drempel? Dan gaat het vlaggetje omlaag.

**Waarom:** Anders blijft het vlaggetje altijd omhoog, en telt de micro:bit nooit meer een rondje.

## Nog een als-blok

Sleep een ``||logic:als dan||`` **onder** het grote ``||logic:als||``-blok, maar nog in ``||basic:de hele tijd||``.

```blocks
let rondjes = 0
let omtrek = 78
let dichtbij = false
basic.forever(function () {
    if (input.magneticForce(Dimension.Strength) > 300) {
        if (!(dichtbij)) {
            dichtbij = true
            rondjes += 1
            music.play(music.tonePlayable(Note.C5, music.beat(BeatFraction.Sixteenth)), music.PlaybackMode.UntilDone)
        }
    }
    if (true) {
    }
})
```

## Kleiner dan

Sleep ``||logic:0 < 0||`` op het woord **waar**. Laat het teken **<** staan: **kleiner dan**.

```blocks
let rondjes = 0
let omtrek = 78
let dichtbij = false
basic.forever(function () {
    if (input.magneticForce(Dimension.Strength) > 300) {
        if (!(dichtbij)) {
            dichtbij = true
            rondjes += 1
            music.play(music.tonePlayable(Note.C5, music.beat(BeatFraction.Sixteenth)), music.PlaybackMode.UntilDone)
        }
    }
    if (0 < 0) {
    }
})
```

## Meet nog eens

Sleep ``||input:magnetische kracht (µT) x||`` op de **eerste 0** en kies **kracht**. Typ op de **tweede 0** jouw **laag**-drempel, bijvoorbeeld **150**.

```blocks
let rondjes = 0
let omtrek = 78
let dichtbij = false
basic.forever(function () {
    if (input.magneticForce(Dimension.Strength) > 300) {
        if (!(dichtbij)) {
            dichtbij = true
            rondjes += 1
            music.play(music.tonePlayable(Note.C5, music.beat(BeatFraction.Sixteenth)), music.PlaybackMode.UntilDone)
        }
    }
    if (input.magneticForce(Dimension.Strength) < 150) {
    }
})
```

## Vlaggetje omlaag

Sleep ``||variables:stel dichtbij in op 0||`` in het nieuwe ``||logic:als||``-blok. Sleep er ``||logic:onwaar||`` op.

```blocks
let rondjes = 0
let omtrek = 78
let dichtbij = false
basic.forever(function () {
    if (input.magneticForce(Dimension.Strength) > 300) {
        if (!(dichtbij)) {
            dichtbij = true
            rondjes += 1
            music.play(music.tonePlayable(Note.C5, music.beat(BeatFraction.Sixteenth)), music.PlaybackMode.UntilDone)
        }
    }
    if (input.magneticForce(Dimension.Strength) < 150) {
        dichtbij = false
    }
})
```

**Waarom twee drempels?** Tussen **laag** en **hoog** zit een stukje ruimte. Springt het getal daar een beetje heen en weer, dan telt de micro:bit niet per ongeluk dubbel.

## Test het tellen

Klik op ``|Downloaden|``. Draai het wiel met je hand **langzaam** rond.

Hoor je bij elk rondje **één** tikje? Hoor je er twee? Kies dan een hogere **hoog**-drempel. Hoor je niets? Kies een lagere. 👂

## 💡 Rekenen met de micro:bit @showdialog

De micro:bit weet nu hoeveel **rondjes** het wiel heeft gedraaid. Maar jij wilt **meters** weten!

**rondjes × omtrek** geeft de afstand in **centimeters**. 10 rondjes × 78 = **780** centimeter.

In 1 meter zitten **100** centimeter. Dus deel je door 100: 780 ÷ 100 = **7.8** meter. Op de micro:bit staat een **punt** in plaats van een komma: 7.8 betekent 7 meter en 80 centimeter.

**Wat:** Knop A laat de meters zien. **Waarom:** Zo lees je na het lopen meteen af hoe ver het was.

## Knop A

Klik op ``||input:Invoer||`` en sleep ``||input:wanneer knop A wordt ingedrukt||`` naar het werkveld. Sleep ``||basic:toon nummer||`` erin.

```blocks
input.onButtonPressed(Button.A, function () {
    basic.showNumber(0)
})
let rondjes = 0
let omtrek = 78
let dichtbij = false
basic.forever(function () {
    if (input.magneticForce(Dimension.Strength) > 300) {
        if (!(dichtbij)) {
            dichtbij = true
            rondjes += 1
            music.play(music.tonePlayable(Note.C5, music.beat(BeatFraction.Sixteenth)), music.PlaybackMode.UntilDone)
        }
    }
    if (input.magneticForce(Dimension.Strength) < 150) {
        dichtbij = false
    }
})
```

## Delen

Klik op ``||math:Rekenen||`` en sleep ``||math:0 ÷ 0||`` op de **0** van ``||basic:toon nummer||``. Typ op de **tweede 0** het getal **100**.

```blocks
input.onButtonPressed(Button.A, function () {
    basic.showNumber(0 / 100)
})
let rondjes = 0
let omtrek = 78
let dichtbij = false
basic.forever(function () {
    if (input.magneticForce(Dimension.Strength) > 300) {
        if (!(dichtbij)) {
            dichtbij = true
            rondjes += 1
            music.play(music.tonePlayable(Note.C5, music.beat(BeatFraction.Sixteenth)), music.PlaybackMode.UntilDone)
        }
    }
    if (input.magneticForce(Dimension.Strength) < 150) {
        dichtbij = false
    }
})
```

## Keer

Sleep ``||math:0 × 0||`` op de **eerste 0** van het deel-blok.

```blocks
input.onButtonPressed(Button.A, function () {
    basic.showNumber(0 * 0 / 100)
})
let rondjes = 0
let omtrek = 78
let dichtbij = false
basic.forever(function () {
    if (input.magneticForce(Dimension.Strength) > 300) {
        if (!(dichtbij)) {
            dichtbij = true
            rondjes += 1
            music.play(music.tonePlayable(Note.C5, music.beat(BeatFraction.Sixteenth)), music.PlaybackMode.UntilDone)
        }
    }
    if (input.magneticForce(Dimension.Strength) < 150) {
        dichtbij = false
    }
})
```

## Rondjes keer omtrek

Sleep ``||variables:rondjes||`` op de **eerste 0** van het keer-blok en ``||variables:omtrek||`` op de **tweede 0**.

```blocks
input.onButtonPressed(Button.A, function () {
    basic.showNumber(rondjes * omtrek / 100)
})
let rondjes = 0
let omtrek = 78
let dichtbij = false
basic.forever(function () {
    if (input.magneticForce(Dimension.Strength) > 300) {
        if (!(dichtbij)) {
            dichtbij = true
            rondjes += 1
            music.play(music.tonePlayable(Note.C5, music.beat(BeatFraction.Sixteenth)), music.PlaybackMode.UntilDone)
        }
    }
    if (input.magneticForce(Dimension.Strength) < 150) {
        dichtbij = false
    }
})
```

**Wat staat er nu?** Toon: rondjes keer omtrek, gedeeld door 100. Dat zijn je **meters**!

## Knop B: opnieuw

Sleep nog een ``||input:wanneer knop A wordt ingedrukt||`` naar het werkveld en kies **B**. Sleep ``||variables:stel rondjes in op 0||`` erin.

```blocks
input.onButtonPressed(Button.A, function () {
    basic.showNumber(rondjes * omtrek / 100)
})
input.onButtonPressed(Button.B, function () {
    rondjes = 0
})
let rondjes = 0
let omtrek = 78
let dichtbij = false
basic.forever(function () {
    if (input.magneticForce(Dimension.Strength) > 300) {
        if (!(dichtbij)) {
            dichtbij = true
            rondjes += 1
            music.play(music.tonePlayable(Note.C5, music.beat(BeatFraction.Sixteenth)), music.PlaybackMode.UntilDone)
        }
    }
    if (input.magneticForce(Dimension.Strength) < 150) {
        dichtbij = false
    }
})
```

## Een vinkje

Sleep ``||basic:toon pictogram||`` onder ``||variables:stel rondjes in op 0||`` en kies het **vinkje**.

```blocks
input.onButtonPressed(Button.A, function () {
    basic.showNumber(rondjes * omtrek / 100)
})
input.onButtonPressed(Button.B, function () {
    rondjes = 0
    basic.showIcon(IconNames.Yes)
})
let rondjes = 0
let omtrek = 78
let dichtbij = false
basic.forever(function () {
    if (input.magneticForce(Dimension.Strength) > 300) {
        if (!(dichtbij)) {
            dichtbij = true
            rondjes += 1
            music.play(music.tonePlayable(Note.C5, music.beat(BeatFraction.Sixteenth)), music.PlaybackMode.UntilDone)
        }
    }
    if (input.magneticForce(Dimension.Strength) < 150) {
        dichtbij = false
    }
})
```

**Waarom?** Zo zie je dat de teller weer op **0** staat. Druk op B voordat je gaat meten.

## Probeer het

Klik op de micro:bit op het scherm op **A**. Je ziet **0**: er zijn nog geen rondjes.

Klik op **B**. Zie je het vinkje? Het echte tellen kan alleen met een echt magneetje.

## 🧩 Nu: Meet de gang! @showdialog

**Wat:** Je meet de lengte van jullie gang met je meetwiel.

**Waarom:** Daar heb je het allemaal voor gebouwd! En je controleert of je meetwiel klopt.

**Nodig:** Je meetwiel en een meetlint (als je dat hebt).

## Klaar voor de start

Klik op ``|Downloaden|`` en haal de USB-kabel eruit. Het batterijpakje zit er nog in.

Zet het wiel tegen de muur aan het begin van de gang, met het magneetje **onderaan**. Druk op **B**.

## Rol maar!

Loop **rustig** naar het eind van de gang en duw het wiel voor je uit. Houd de steel schuin, zodat het wiel goed over de vloer rolt.

Hoor je de tikjes? Stop als het wiel de muur aan de overkant raakt. 🚶

## Hoe lang is de gang?

Druk op **A**. Hoeveel meter is jullie gang?

Meet ook eens met een **meetlint**, als je dat hebt. Scheelt het veel? Het laatste stukje van een rondje telt de micro:bit niet mee. Daarom kan het een stukje verschillen.

## Klaar! @showdialog

Super! Je hebt je eigen **meetwiel** gebouwd. Nu kun je alles meten: de gang, de tuin, het hele huis! 📏

```blocks
input.onButtonPressed(Button.A, function () {
    basic.showNumber(rondjes * omtrek / 100)
})
input.onButtonPressed(Button.B, function () {
    rondjes = 0
    basic.showIcon(IconNames.Yes)
})
let rondjes = 0
let omtrek = 78
let dichtbij = false
basic.forever(function () {
    if (input.magneticForce(Dimension.Strength) > 300) {
        if (!(dichtbij)) {
            dichtbij = true
            rondjes += 1
            music.play(music.tonePlayable(Note.C5, music.beat(BeatFraction.Sixteenth)), music.PlaybackMode.UntilDone)
        }
    }
    if (input.magneticForce(Dimension.Strength) < 150) {
        dichtbij = false
    }
})
```

🔑 **Geheime code: LANDMETER**. Typ hem op de lessenpagina bij deze les. Dan krijgt de les een vinkje en verdien je badges!

**Uitdagingen:**

1. Meet de kamer van iedereen in huis. Welke kamer is het **langst**?
2. Laat knop **A+B** het aantal **rondjes** zien in plaats van de meters.
3. Lastig: plak een **tweede magneetje** precies aan de andere kant van het wiel. Nu telt hij twee keer per rondje. Wat moet je dan veranderen aan de som om de meters goed te krijgen?
