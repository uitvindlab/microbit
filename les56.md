# Les 56: Waterpeilmeter

## Welkom! @showdialog

Hoe vol is de beker? Jouw micro:bit **meet** het! 💧

Je plakt drie stroken folie in een beker: **laag**, **midden** en **hoog**. Op het scherm stijgt het water mee, als een staafje. Is de beker **vol**? Dan gaat het alarm.

Dit heb je nodig:

- je micro:bit en het **batterijpakje** (water en een computer zijn geen vrienden)
- een plastic beker of bakje, het liefst doorzichtig
- keukenfolie, plakband en een schaar
- een kan water en een snufje zout
- een theedoek en een dienblad of bak om op te knoeien

![Een beker met drie foliestroken op verschillende hoogtes aan P0, P1 en P2, en een lange strook tot de bodem aan GND](https://uitvindlab.nl/microbit/img/waterpeil.png)

## 💡 Meten in plaats van alarm @showdialog

Weet je nog, les 13, het **overstromingsalarm**? Daar keek de micro:bit maar naar **één** ding: nat of droog.

Nu meet je **hoe hoog** het water staat. Onderin de beker zit een lange strook aan **GND**. Op drie hoogtes hangt een strook aan **P0**, **P1** en **P2**.

Komt het water bij een strook, dan loopt er een piepklein stroompje door het water naar GND. Zo weet de micro:bit tot **waar** het water komt. Net als de streepjes op een **maatbeker**. 📏

## 💡 Eerst meten @showdialog

Water geleidt veel **minder** goed dan folie. Hoe goed, dat is in elk huis anders: het hangt af van je kraanwater.

Daarom ga je eerst **meten**. Het blok ``||pins:lees analoog pin P0||`` geeft een getal van **0** tot **1023**. **Droog** geeft een **hoog** getal. Hoe beter het water geleidt, hoe **lager** het getal.

**Wat:** Je maakt een meetprogramma dat het getal van P0 laat zien.

**Waarom:** Met jouw getallen kies je straks de **drempel**: de grens tussen droog en nat.

## Een getal laten zien

Sleep ``||basic:toon nummer||`` in ``||basic:de hele tijd||``.

```blocks
basic.forever(function () {
    basic.showNumber(0)
})
```

## Meet pin 0

Klik op **Geavanceerd** en dan op ``||pins:Pinnen||``. Sleep ``||pins:lees analoog pin P0||`` op de **0**.

```blocks
basic.forever(function () {
    basic.showNumber(pins.analogReadPin(AnalogPin.P0))
})
```

**Wat doet dit blokje?** Het meet hoeveel stroom er bij pin **0** is, en de micro:bit laat dat getal zien.

## Probeer het

Klik op de micro:bit op het scherm op pin **P0** en sleep met de muis **omhoog** of **omlaag**. Er staat een getal bij de pin.

Laat de micro:bit hetzelfde getal zien? 🔢

![Met de muis op pin P0 van de micro:bit op het scherm klikken](https://uitvindlab.nl/microbit/img/sim-pinnen.png)

## 🧩 Nu: de beker bouwen @showdialog

**Wat:** Je plakt de stroken folie in de beker en sluit ze aan.

**Waarom:** Dan kun je echt meten wat jouw water doet.

**Nodig:** De beker, keukenfolie, plakband, een schaar en het dienblad.

## Bouwen: de GND-strook

Vouw een strook folie tot een platte strook van **1 vinger** breed. Plak hem aan de **rechterkant** binnenin de beker, van de rand tot op de **bodem**.

![Een beker met drie foliestroken op verschillende hoogtes aan P0, P1 en P2, en een lange strook tot de bodem aan GND](https://uitvindlab.nl/microbit/img/waterpeil.png)

Laat het onderste stukje een beetje over de bodem lopen.

## Bouwen: drie stroken

Maak nog drie van zulke stroken. Plak ze binnenin aan de **andere** kant, naast elkaar, met **2 vingers** ruimte ertussen. Ze hangen vanaf de rand naar beneden:

- **P0**: de **langste**, tot vlak boven de bodem (**laag**)
- **P1**: tot de **helft** van de beker (**midden**)
- **P2**: tot vlak onder de **rand** (**hoog**)

Het **onderste puntje** van elke strook is de hoogte die hij meet. De stroken mogen elkaar **niet** raken.

## Bouwen: de draadjes

Maak vier lange **foliedraadjes**. Zet ze vast in de grote gaten van **P0**, **P1**, **P2** en **GND**. Plak ze bovenaan de beker aan de goede strook.

![Een strook folie wordt smal gevouwen en door het gat van een pin gestoken](https://uitvindlab.nl/microbit/img/foliedraadje.png)

**Let op:** P0, P1 en P2 zitten dicht bij elkaar. De draadjes mogen elkaar **nergens** raken. Krokodillenklemmen mogen ook.

## Veilig opstellen

Zet de beker op het **dienblad**. Zet de micro:bit **naast** de beker, hoger en droog, bijvoorbeeld op een omgekeerde doos.

Alleen de **stroken** gaan in het water. De micro:bit, het batterijpakje en de USB-kabel blijven **droog**. Knoeit er toch iets? Eerst het batterijpakje eruit, dan afdrogen. 🧻

## Op je echte micro:bit

Sluit je micro:bit aan met de **USB-kabel** en klik op ``|Downloaden|``. Haal daarna de kabel eruit en sluit het **batterijpakje** aan.

![De paarse knop Downloaden linksonder](https://uitvindlab.nl/microbit/img/downloaden.png)

## Meet: droog

De beker is nog **leeg**. Welk getal zie je? Schrijf het op.

Dit is je **droog-getal**. Springt het heen en weer? Schrijf het **laagste** getal op dat je ziet.

## Meet: nat

Giet **langzaam** water in de beker, tot het puntje van de **P0-strook** net onder water staat. Welk getal zie je nu? Schrijf het op.

Dit is je **nat-getal**. Is het bijna net zo hoog als droog? Doe dan een **snufje zout** in het water en roer. Zout water geleidt veel beter! 🧂

## 💡 Een drempel kiezen @showdialog

Stel: droog gaf **800** en nat gaf **200**. Kies een getal precies **ertussenin**: **500**.

Lager dan 500? Dan is het **nat**. Hoger? Dan is het **droog**. Zo'n grens heet een **drempel**.

Jouw getallen zijn vast anders. Daarom heb je eerst zelf gemeten! Giet nu de beker weer **leeg**.

**Wat:** Je bewaart jouw drempel in een variabele.

**Waarom:** Je gebruikt hem straks voor **drie** stroken. Zo hoef je hem maar op **één** plek te veranderen.

## Het meetblok weg

Sleep ``||basic:toon nummer||`` (met alles erin) naar de **prullenbak**.

```blocks
basic.forever(function () {
})
```

## Een doosje voor de drempel

Klik op ``||variables:Variabelen||`` en dan op **Maak een variabele...** Noem hem **drempel**.

```blocks
let drempel = 0
basic.forever(function () {
})
```

## Jouw drempel

Sleep ``||variables:stel drempel in op 0||`` in ``||basic:bij opstarten||``. Typ jouw drempel, bijvoorbeeld **500**.

```blocks
let drempel = 500
basic.forever(function () {
})
```

## Een doosje voor het niveau

Maak nog een variabele en noem hem **niveau**.

```blocks
let niveau = 0
let drempel = 500
basic.forever(function () {
})
```

**Wat komt erin?** Hoe hoog het water staat: **0** is leeg, **1** laag, **2** midden en **3** vol.

## Eerst leeg

Sleep ``||variables:stel niveau in op 0||`` in ``||basic:de hele tijd||``. Laat het op **0** staan.

```blocks
let niveau = 0
let drempel = 500
basic.forever(function () {
    niveau = 0
})
```

**Waarom?** Elke ronde begint de micro:bit opnieuw: eerst denkt hij **leeg**. Daarna kijkt hij of het water hoger staat.

## 🧩 Nu: laag, midden en hoog @showdialog

**Wat:** De micro:bit kijkt bij elke strook: staat hij onder water? Dan zet hij het niveau hoger.

**Waarom:** Zo weet je straks precies hoe vol de beker is.

## Een vraag

Klik op ``||logic:Logisch||`` en sleep ``||logic:als dan||`` onder het stel-blok.

```blocks
let niveau = 0
let drempel = 500
basic.forever(function () {
    niveau = 0
    if (true) {
    }
})
```

## Kleiner dan

Sleep ``||logic:0 < 0||`` op het woord **waar**.

```blocks
let niveau = 0
let drempel = 500
basic.forever(function () {
    niveau = 0
    if (0 < 0) {
    }
})
```

## Meet de lage strook

Sleep ``||pins:lees analoog pin P0||`` op de **eerste 0**.

```blocks
let niveau = 0
let drempel = 500
basic.forever(function () {
    niveau = 0
    if (pins.analogReadPin(AnalogPin.P0) < 0) {
    }
})
```

## Vergelijk met de drempel

Sleep het ronde blokje ``||variables:drempel||`` op de **tweede 0**.

```blocks
let niveau = 0
let drempel = 500
basic.forever(function () {
    niveau = 0
    if (pins.analogReadPin(AnalogPin.P0) < drempel) {
    }
})
```

**Wat staat er nu?** _Als P0 lager is dan de drempel..._ Dus: als de lage strook **nat** is.

## Niveau 1

Sleep ``||variables:stel niveau in op 0||`` in het ``||logic:als||`` blok. Typ **1**.

```blocks
let niveau = 0
let drempel = 500
basic.forever(function () {
    niveau = 0
    if (pins.analogReadPin(AnalogPin.P0) < drempel) {
        niveau = 1
    }
})
```

## Het midden

Klik met de **rechtermuisknop** op het ``||logic:als||`` blok en kies **Dupliceren**. Zet de kopie **onder** het eerste ``||logic:als||`` blok.

```blocks
let niveau = 0
let drempel = 500
basic.forever(function () {
    niveau = 0
    if (pins.analogReadPin(AnalogPin.P0) < drempel) {
        niveau = 1
    }
    if (pins.analogReadPin(AnalogPin.P0) < drempel) {
        niveau = 1
    }
})
```

## P1 en niveau 2

Kies in de kopie **P1** in plaats van P0. Typ **2** in plaats van 1.

```blocks
let niveau = 0
let drempel = 500
basic.forever(function () {
    niveau = 0
    if (pins.analogReadPin(AnalogPin.P0) < drempel) {
        niveau = 1
    }
    if (pins.analogReadPin(AnalogPin.P1) < drempel) {
        niveau = 2
    }
})
```

## Hoog

Dupliceer het tweede ``||logic:als||`` blok en zet het eronder. Kies **P2** en typ **3**.

```blocks
let niveau = 0
let drempel = 500
basic.forever(function () {
    niveau = 0
    if (pins.analogReadPin(AnalogPin.P0) < drempel) {
        niveau = 1
    }
    if (pins.analogReadPin(AnalogPin.P1) < drempel) {
        niveau = 2
    }
    if (pins.analogReadPin(AnalogPin.P2) < drempel) {
        niveau = 3
    }
})
```

**Slim, hè?** Staat het water tot het midden, dan zijn P0 **én** P1 nat. Eerst wordt het niveau 1, daarna 2. Het **laatste** antwoord blijft over: de hoogste natte strook wint!

## 🧩 Nu: het water op het scherm @showdialog

**Wat:** Je laat het niveau zien als een staafje dat volloopt, en bij **3** gaat het alarm.

**Waarom:** Zo zie je in één oogopslag hoe vol de beker is.

## Een staafje

Klik op ``||led:Led||`` en sleep ``||led:plot staafdiagram van 0 tot en met 0||`` onderaan in ``||basic:de hele tijd||``.

```blocks
let niveau = 0
let drempel = 500
basic.forever(function () {
    niveau = 0
    if (pins.analogReadPin(AnalogPin.P0) < drempel) {
        niveau = 1
    }
    if (pins.analogReadPin(AnalogPin.P1) < drempel) {
        niveau = 2
    }
    if (pins.analogReadPin(AnalogPin.P2) < drempel) {
        niveau = 3
    }
    led.plotBarGraph(0, 0)
})
```

## Het niveau

Sleep het ronde blokje ``||variables:niveau||`` op de **eerste 0**. Typ bij **tot en met** een **3**.

```blocks
let niveau = 0
let drempel = 500
basic.forever(function () {
    niveau = 0
    if (pins.analogReadPin(AnalogPin.P0) < drempel) {
        niveau = 1
    }
    if (pins.analogReadPin(AnalogPin.P1) < drempel) {
        niveau = 2
    }
    if (pins.analogReadPin(AnalogPin.P2) < drempel) {
        niveau = 3
    }
    led.plotBarGraph(niveau, 3)
})
```

**Waarom 3?** **3** is het hoogste niveau: dan is het staafje helemaal vol.

## Probeer het

In de simulator begint elke pin op een laag getal, dus "nat". Sleep **P0**, **P1** en **P2** eerst alle drie **omhoog** naar **1023**: de beker is leeg.

Sleep nu **P0** omlaag, onder **500**. Stijgt het staafje? Dan **P1**, en dan **P2**. Wordt het scherm steeds voller? 📊

## Vol?

Sleep nog een ``||logic:als dan||`` onderaan in ``||basic:de hele tijd||``. Sleep er ``||logic:0 = 0||`` op.

```blocks
let niveau = 0
let drempel = 500
basic.forever(function () {
    niveau = 0
    if (pins.analogReadPin(AnalogPin.P0) < drempel) {
        niveau = 1
    }
    if (pins.analogReadPin(AnalogPin.P1) < drempel) {
        niveau = 2
    }
    if (pins.analogReadPin(AnalogPin.P2) < drempel) {
        niveau = 3
    }
    led.plotBarGraph(niveau, 3)
    if (0 == 0) {
    }
})
```

## Niveau 3?

Sleep het ronde blokje ``||variables:niveau||`` op de **eerste 0**. Typ op de **tweede 0** een **3**.

```blocks
let niveau = 0
let drempel = 500
basic.forever(function () {
    niveau = 0
    if (pins.analogReadPin(AnalogPin.P0) < drempel) {
        niveau = 1
    }
    if (pins.analogReadPin(AnalogPin.P1) < drempel) {
        niveau = 2
    }
    if (pins.analogReadPin(AnalogPin.P2) < drempel) {
        niveau = 3
    }
    led.plotBarGraph(niveau, 3)
    if (niveau == 3) {
    }
})
```

## Alarm hoog

Klik op ``||music:Muziek||`` en sleep ``||music:speel toon voor 1 beat tot het klaar is||`` in het nieuwe ``||logic:als||`` blok. Kies een **hoge** toets en **1/2 beat**.

```blocks
let niveau = 0
let drempel = 500
basic.forever(function () {
    niveau = 0
    if (pins.analogReadPin(AnalogPin.P0) < drempel) {
        niveau = 1
    }
    if (pins.analogReadPin(AnalogPin.P1) < drempel) {
        niveau = 2
    }
    if (pins.analogReadPin(AnalogPin.P2) < drempel) {
        niveau = 3
    }
    led.plotBarGraph(niveau, 3)
    if (niveau == 3) {
        music.play(music.tonePlayable(Note.C5, music.beat(BeatFraction.Half)), music.PlaybackMode.UntilDone)
    }
})
```

Geluid hoor je op een micro:bit V2 (met luidsprekertje). 🔊

## Alarm laag

Sleep nog een ``||music:speel toon voor 1 beat tot het klaar is||`` eronder. Kies een **lagere** toets en **1/2 beat**.

```blocks
let niveau = 0
let drempel = 500
basic.forever(function () {
    niveau = 0
    if (pins.analogReadPin(AnalogPin.P0) < drempel) {
        niveau = 1
    }
    if (pins.analogReadPin(AnalogPin.P1) < drempel) {
        niveau = 2
    }
    if (pins.analogReadPin(AnalogPin.P2) < drempel) {
        niveau = 3
    }
    led.plotBarGraph(niveau, 3)
    if (niveau == 3) {
        music.play(music.tonePlayable(Note.C5, music.beat(BeatFraction.Half)), music.PlaybackMode.UntilDone)
        music.play(music.tonePlayable(Note.G4, music.beat(BeatFraction.Half)), music.PlaybackMode.UntilDone)
    }
})
```

**Hoog, laag, hoog, laag...** Stop met gieten! 🚨

## Geluid niet via pin 0

Klik op **Geavanceerd** en dan op ``||pins:Pinnen||``. Sleep ``||pins:stel audio pin in ingeschakeld||`` in ``||basic:bij opstarten||`` en kies **onwaar**.

```blocks
let niveau = 0
let drempel = 500
pins.setAudioPinEnabled(false)
basic.forever(function () {
    niveau = 0
    if (pins.analogReadPin(AnalogPin.P0) < drempel) {
        niveau = 1
    }
    if (pins.analogReadPin(AnalogPin.P1) < drempel) {
        niveau = 2
    }
    if (pins.analogReadPin(AnalogPin.P2) < drempel) {
        niveau = 3
    }
    led.plotBarGraph(niveau, 3)
    if (niveau == 3) {
        music.play(music.tonePlayable(Note.C5, music.beat(BeatFraction.Half)), music.PlaybackMode.UntilDone)
        music.play(music.tonePlayable(Note.G4, music.beat(BeatFraction.Half)), music.PlaybackMode.UntilDone)
    }
})
```

**Waarom?** De micro:bit stuurt geluid normaal **ook** naar pin 0. Maar P0 meet nu je water! Met dit blokje stoort het geluid je meting niet.

## Probeer het

Sleep **P2** omlaag, onder **500**. Gaat het alarm? Sleep hem weer omhoog: is het stil?

## Op je echte micro:bit

Sluit de **USB-kabel** aan en klik op ``|Downloaden|``. Haal de kabel er weer uit en sluit het **batterijpakje** aan. Zet de micro:bit terug op zijn droge plek.

## Vullen maar!

Giet **langzaam** water in de beker. Kijk naar het scherm: stijgt het water mee? Komt het bij de bovenste strook, dan gaat het alarm. 🚨

**Komt een niveau te laat of te vroeg?** Meet nog eens en kies een andere drempel. Je hoeft hem maar op **één** plek te veranderen!

## Leeg en droog

Giet de beker leeg in de gootsteen. Zakt het staafje weer? Droog daarna de stroken af met de theedoek.

**Let op:** hangt er nog een **druppel** tussen twee stroken? Dan denkt de micro:bit misschien dat het nog nat is.

## 💡 Waterpeil in het echt @showdialog

In Nederland meten ze overal hoe hoog het water staat: in rivieren, kanalen en de zee. Dat heet het **waterpeil**. 🌊

Stijgt het water te hoog? Dan gaan de **pompen** en de **sluizen** aan het werk, zodat niemand natte voeten krijgt.

Ook in een **vaatwasser** en een **wasmachine** zit een sensor die meet hoeveel water erin zit. Zonder die sensor zou hij overlopen!

## Klaar! @showdialog

Knap werk! Je hebt een echte **waterpeilmeter** gebouwd. Je meet nu niet alleen **of** er water is, maar ook **hoeveel**. 🌟

🔑 **Geheime code: PEILSTOK**. Typ hem op de lessenpagina bij deze les. Dan krijgt de les een vinkje en verdien je badges!

**Uitdagingen:**

1. Laat bij niveau **0** een **vinkje** zien, zodat je weet dat de meter aan staat.
2. Laat met knop **A** het niveau als **getal** zien, met ``||basic:toon nummer||`` en het ronde blokje ``||variables:niveau||``.
3. Lastig: maak het andersom, een **drinkwekker**. Is het water bijna op (niveau **1** of lager)? Laat dan een deuntje spelen: tijd om bij te vullen!
