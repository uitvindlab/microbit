# Les 47: Metaalzoeker

## Welkom! @showdialog

Iemand verstopt een **magneet** onder een beker. Kun jij hem vinden? 🔍

Je micro:bit wordt een **zoeker**. Hoe dichter je bij de magneet komt, hoe **voller** het staafje op het scherm en hoe **hoger** het piepje. Net als een schatzoeker op het strand!

**Wat heb je nodig?** Je micro:bit, de USB-kabel, het batterijpakje, een **koelkastmagneet**, drie **plastic bekers** (of een theedoek) en als je hebt: een spijker of schroef van ijzer.

![Drie omgekeerde bekers, onder één ligt een magneet, de micro:bit erboven laat een vol staafje zien](https://uitvindlab.nl/microbit/img/metaalzoeker.png)

## 💡 Hoe vindt de micro:bit een magneet? @showdialog

In je micro:bit zit een **kompas**: een chipje dat **magnetische kracht** meet. Zonder magneet voelt het alleen de aarde, want de aarde is een grote, zwakke magneet. 🌍

Komt er een magneet in de buurt, dan wordt het getal groter. En het gekke is: als je **twee keer zo ver** weg gaat, wordt de kracht niet twee keer, maar wel **acht keer** zo klein!

Daarom merk je de magneet pas als je **heel dichtbij** bent. Dat maakt zoeken spannend.

## 💡 Een doosje voor de kracht @showdialog

Je gaat de kracht een paar keer gebruiken: voor het staafje, voor het piepje en voor de toonhoogte.

Daarom stop je hem in een **variabele**: een doosje met een naam erop. Je meet één keer, stopt het getal in het doosje en pakt het eruit wanneer je wilt.

![Een doosje met het label diamanten en een getal erin](https://uitvindlab.nl/microbit/img/variabele.png)

**Wat:** Je maakt het doosje **kracht** en laat het getal zien. **Waarom:** Zo kun je eerst meten hoe sterk jouw magneet is.

## Maak een variabele

Klik op ``||variables:Variabelen||`` en dan op **Maak een variabele...** Noem hem **kracht** en klik op **Ok**.

```blocks
let kracht = 0
```

## Steeds opnieuw meten

Sleep ``||variables:stel kracht in op 0||`` in ``||basic:de hele tijd||``.

```blocks
let kracht = 0
basic.forever(function () {
    kracht = 0
})
```

## Magnetische kracht

Klik op ``||input:Invoer||``. Sleep ``||input:magnetische kracht (µT) x||`` op de **0**. Zie je hem niet? Kijk dan onder **...meer**.

```blocks
let kracht = 0
basic.forever(function () {
    kracht = input.magneticForce(Dimension.X)
})
```

## Kies kracht

Klik op het pijltje bij **x** en kies **kracht**.

```blocks
let kracht = 0
basic.forever(function () {
    kracht = input.magneticForce(Dimension.Strength)
})
```

**Waarom?** Nu meet hij de magneet in **alle** richtingen tegelijk. Het maakt dan niet uit hoe de magneet ligt.

## Laat het zien

Sleep ``||basic:toon nummer||`` onder ``||variables:stel kracht in op||``. Sleep dan ``||variables:kracht||`` op de **0**.

```blocks
let kracht = 0
basic.forever(function () {
    kracht = input.magneticForce(Dimension.Strength)
    basic.showNumber(kracht)
})
```

## Probeer het

Kijk naar de micro:bit op het scherm. Hij laat **0** zien.

Dat klopt: de micro:bit op het scherm heeft **geen echt kompas**. Met je echte micro:bit ga je nu meten.

## Op je echte micro:bit

Sluit je micro:bit aan met de **USB-kabel** en klik op ``|Downloaden|``.

Laat hij eerst **TILT TO FILL SCREEN** zien? Kantel hem dan langzaam alle kanten op, tot alle lampjes aan zijn.

![De paarse knop Downloaden linksonder](https://uitvindlab.nl/microbit/img/downloaden.png)

## Veilig met magneten

Pak je magneet. Een paar afspraken:

- Houd magneten **ver weg** van telefoons, bankpasjes en computers.
- Magneten gaan **nooit in je mond**. Kleine magneetjes zijn gevaarlijk om in te slikken.
- Zijn er kleine kinderen in huis? Leg de magneet na het spelen weer op een hoge plek.

## Meet: ver weg en dichtbij

Leg de magneet **ver weg**. Schrijf het getal op: je **rust-getal**.

Houd de magneet nu **tegen** de micro:bit aan. Schrijf ook dat getal op: je **dichtbij-getal**.

**Tip:** het getal springt een beetje. Schrijf het **hoogste** getal op dat je ziet.

## 💡 Een staafje van lampjes @showdialog

Getallen lezen gaat langzaam: ze schuiven voorbij. Een zoeker moet **snel** zijn!

Met ``||led:plot staafdiagram||`` zie je het in één keer. Een klein getal: alleen een paar lampjes onderaan. Een groot getal: het hele scherm vol. 📊

Je vertelt het blokje ook wat **vol** is. Dat is jouw **dichtbij-getal**.

**Wat:** Je ruilt het getal om voor een staafje. **Waarom:** Zo zie je meteen of je dichterbij komt.

## Het getal weg

Sleep ``||basic:toon nummer||`` naar de **prullenbak**.

```blocks
let kracht = 0
basic.forever(function () {
    kracht = input.magneticForce(Dimension.Strength)
})
```

## Een staafdiagram

Klik op ``||led:Led||`` en sleep ``||led:plot staafdiagram van 0 tot en met 0||`` onder ``||variables:stel kracht in op||``.

```blocks
let kracht = 0
basic.forever(function () {
    kracht = input.magneticForce(Dimension.Strength)
    led.plotBarGraph(0, 0)
})
```

## De kracht in het staafje

Sleep ``||variables:kracht||`` op de **eerste 0**.

```blocks
let kracht = 0
basic.forever(function () {
    kracht = input.magneticForce(Dimension.Strength)
    led.plotBarGraph(kracht, 0)
})
```

## Hoe vol is vol?

Typ bij **tot en met** jouw **dichtbij-getal**, bijvoorbeeld **500**.

```blocks
let kracht = 0
basic.forever(function () {
    kracht = input.magneticForce(Dimension.Strength)
    led.plotBarGraph(kracht, 500)
})
```

## Probeer het

Klik op ``|Downloaden|``. Breng de magneet langzaam **dichterbij**.

Groeit het staafje? Ga je weer weg, krimpt het dan? Op de simulator blijft het leeg, want daar is geen magneet.

## 🧩 Nu: het piepje @showdialog

**Wat:** Als de magneet dichtbij is, piept de micro:bit. Hoe dichterbij, hoe **hoger** de toon.

**Waarom:** Dan hoef je niet steeds naar het scherm te kijken. Echte zoekers piepen ook!

## Een keuze maken

Klik op ``||logic:Logisch||`` en sleep ``||logic:als dan||`` onder het staafdiagram.

```blocks
let kracht = 0
basic.forever(function () {
    kracht = input.magneticForce(Dimension.Strength)
    led.plotBarGraph(kracht, 500)
    if (true) {
    }
})
```

## Vergelijken

Sleep ``||logic:0 < 0||`` op het woord **waar**. Klik op het teken **<** en kies **>**.

```blocks
let kracht = 0
basic.forever(function () {
    kracht = input.magneticForce(Dimension.Strength)
    led.plotBarGraph(kracht, 500)
    if (0 > 0) {
    }
})
```

## Is hij dichtbij?

Sleep ``||variables:kracht||`` op de **eerste 0**.

```blocks
let kracht = 0
basic.forever(function () {
    kracht = input.magneticForce(Dimension.Strength)
    led.plotBarGraph(kracht, 500)
    if (kracht > 0) {
    }
})
```

## Jouw drempel

Typ op de **tweede 0** een getal dat **net boven je rust-getal** ligt. Was je rust-getal 60? Kies dan bijvoorbeeld **100**.

```blocks
let kracht = 0
basic.forever(function () {
    kracht = input.magneticForce(Dimension.Strength)
    led.plotBarGraph(kracht, 500)
    if (kracht > 100) {
    }
})
```

**Waarom net erboven?** Dan piept hij niet als er geen magneet is. Maar zodra de magneet in de buurt komt, wel.

## Een piepje

Klik op ``||music:Muziek||`` en sleep ``||music:speel toon voor 1 beat tot het klaar is||`` in het **dan**-gat. Kies **1/16 beat**.

```blocks
let kracht = 0
basic.forever(function () {
    kracht = input.magneticForce(Dimension.Strength)
    led.plotBarGraph(kracht, 500)
    if (kracht > 100) {
        music.play(music.tonePlayable(Note.C, music.beat(BeatFraction.Sixteenth)), music.PlaybackMode.UntilDone)
    }
})
```

Geluid hoor je op een micro:bit V2 (met luidsprekertje). 🔊

## 💡 Een toon die meegroeit @showdialog

Een toon is eigenlijk een **getal**: hoe vaak het luidsprekertje per seconde trilt. Een laag getal is een **lage** toon, een hoog getal een **hoge** toon. 🎵

Wat als je de **kracht** zelf als toon gebruikt? Dan wordt de toon hoger als de magneet dichterbij komt!

Alleen is de kracht van de aarde een heel lage bromtoon. Daarom doe je de kracht **keer 2**. Zo klinkt het piepje beter.

## Keer

Klik op ``||math:Rekenen||`` en sleep ``||math:0 × 0||`` op de toon (het pianootje).

```blocks
let kracht = 0
basic.forever(function () {
    kracht = input.magneticForce(Dimension.Strength)
    led.plotBarGraph(kracht, 500)
    if (kracht > 100) {
        music.play(music.tonePlayable(0 * 0, music.beat(BeatFraction.Sixteenth)), music.PlaybackMode.UntilDone)
    }
})
```

## Kracht keer 2

Sleep ``||variables:kracht||`` op de **eerste 0** van ``||math:0 × 0||``. Typ op de **tweede 0** een **2**.

```blocks
let kracht = 0
basic.forever(function () {
    kracht = input.magneticForce(Dimension.Strength)
    led.plotBarGraph(kracht, 500)
    if (kracht > 100) {
        music.play(music.tonePlayable(kracht * 2, music.beat(BeatFraction.Sixteenth)), music.PlaybackMode.UntilDone)
    }
})
```

**Wat doet dit?** Kracht 100 wordt een toon van 200: laag. Kracht 1000 wordt 2000: heel hoog!

## Probeer het

Klik op ``|Downloaden|``. Breng de magneet langzaam naar de micro:bit toe.

Begint hij te piepen? Wordt de toon **hoger** als je dichterbij komt? Piept hij al zonder magneet? Kies dan een hogere drempel.

## 🧩 Nu: het zoekspel @showdialog

**Wat:** Iemand verstopt de magneet onder een beker. Jij zoekt hem met je zoeker.

**Waarom:** Zo test je hoe goed je zoeker werkt. En het is gewoon leuk!

**Nodig:** Het batterijpakje, drie bekers en een tweede speler.

## 💡 Echte metaaldetectors @showdialog

Op het strand zie je soms mensen met een **metaaldetector** zoeken naar munten. 🏖️

Zo'n detector maakt **zelf** een magneetveld, met een rondje draad waar stroom doorheen gaat. Komt er metaal in de buurt, dan verstoort dat het magneetveld. Zo vindt hij munten, ringen en zelfs goud!

Jouw zoeker maakt zelf geen magneetveld. Hij vindt alleen dingen die **zelf een magneet** zijn. Maar plak je een magneet aan een spijker van **ijzer**, dan wordt de spijker ook een beetje magnetisch!

## Bouwen: batterijpakje

Haal de USB-kabel eruit en sluit het **batterijpakje** aan. Nu kun je met je zoeker rondlopen.

## Bouwen: de bekers

Zet drie plastic bekers **ondersteboven** op tafel, een hand uit elkaar.

De andere speler verstopt de magneet onder **één** beker. Jij kijkt niet! 🙈

![Drie omgekeerde bekers, onder één ligt een magneet, de micro:bit erboven laat een vol staafje zien](https://uitvindlab.nl/microbit/img/metaalzoeker.png)

## Zoeken!

Beweeg je micro:bit langzaam **over** elke beker, heel dichtbij. Kijk naar het staafje en luister naar het piepje.

Waar is het staafje het **volst**? Wijs die beker aan en til hem op. Goed geraden? Dan krijg je een punt! Wissel daarna van rol.

## Moeilijker maken

Verstop de magneet nu onder een **theedoek**, onder een **boek** of onder het **tafelblad**. Kan je zoeker er doorheen kijken?

Magnetische kracht gaat door papier, stof, plastic en hout heen. 🪵

## Test: de spijker

Heb je een spijker of schroef van **ijzer**? Houd hem bij de micro:bit. Gebeurt er veel?

Plak de spijker nu een minuutje aan de magneet. Haal hem eraf en probeer opnieuw. Is de spijker nu zelf een **klein magneetje** geworden?

## Klaar! @showdialog

Super! Je hebt een echte **magneetzoeker** gebouwd. Je weet nu ook waarom echte metaaldetectors zelf een magneetveld maken. 🌟

🔑 **Geheime code: SPEURNEUS**. Typ hem op de lessenpagina bij deze les. Dan krijgt de les een vinkje en verdien je badges!

**Uitdagingen:**

1. Zoek in huis naar **verstopte magneten**: in de deur van de koelkast, in een kastdeurtje, in een etui. Waar piept je zoeker?
2. Maak je zoeker **gevoeliger**: typ een kleiner getal bij **tot en met**. Nu is het staafje al vol als je nog verder weg bent. Welk getal werkt het best bij het bekerspel?
3. Lastig: laat de micro:bit bij een **heel** sterke kracht (bijvoorbeeld boven **800**) een ``||basic:toon pictogram||`` met een **ja** laten zien en een vrolijk geluid spelen: schat gevonden! Gebruik het plusje van ``||logic:als dan||`` voor een **anders als**.
