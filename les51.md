# Les 51: Leugendetector

## Welkom! @showdialog

In spannende films zie je soms een **leugendetector**. Jij bouwt er zelf een! 🕵️

Je wikkelt folie om twee vingers. De micro:bit meet je **huid** en laat dat zien met een **staafje** van lampjes. Word je zenuwachtig? Dan komt er een **!** en een piepje.

**Dit heb je nodig:**
- je micro:bit en de USB-kabel
- keukenfolie en plakband
- iemand die jou spannende vragen stelt
- (krokodillenklemmen mogen ook)

![Twee foliedraadjes: één van P0 om de wijsvinger, één van GND om de middelvinger](https://uitvindlab.nl/microbit/img/leugendetector.png)

## 💡 Wat meet je eigenlijk? @showdialog

Weet je nog: **zout water** geleidt stroom. **Zweet** is ook zout water!

Word je zenuwachtig of schrik je? Dan zweet je huid een **heel klein beetje**, zelfs als je het niet voelt. Je huid laat dan **makkelijker** stroom door. 💧

De micro:bit geeft P0 een piepklein duwtje stroom. Een deel loopt via je twee vingers weg naar **GND**. Hoe meer zweet, hoe meer er wegloopt, hoe **lager** het getal. Dit is heel veilig: het is maar een piepklein stroompje van de micro:bit zelf.

## 💡 Waarom niet 3V? @showdialog

Bij de plantbewaker zat de ene draad aan **3V**. Hier niet! Hier gaan je vingers naar **P0** en **GND**.

In de micro:bit zit al een soort **heel stugge** draad van P0 naar 3V. Zat jouw andere vinger ook aan 3V? Dan kwam er van **twee** kanten stroom naar P0. Het getal bleef dan altijd hoog, hoe je ook zweet.

Met **GND** werkt het wel: de stroom kan via jouw vingers **weglopen**. Zo zie je verschil.

**Wat:** Eerst laat je het getal van P0 zien. **Waarom:** Dan weet je welk getal jouw huid geeft.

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

**Wat doet dit blokje?** Het meet de pin en geeft een getal van **0** tot **1023**.

## Probeer het

Klik op de micro:bit op het scherm op pin **P0** en sleep met de muis omhoog of omlaag. Verandert het getal mee? 🔢

![Met de muis op pin P0 van de micro:bit op het scherm klikken](https://uitvindlab.nl/microbit/img/sim-pinnen.png)

## Bouwen: draadje aan P0

Maak een **foliedraadje**: een lange strook folie, in de lengte smal gevouwen. Steek het eind door het grote gat van **P0**, knijp het vast en zet er plakband over.

![Een strook folie wordt smal gevouwen en door het gat van een pin gestoken](https://uitvindlab.nl/microbit/img/foliedraadje.png)

## Bouwen: draadje aan GND

Maak nog een foliedraadje en zet het vast in het grote gat van **GND**, helemaal rechts.

De twee draadjes mogen elkaar **nergens** raken.

## Bouwen: de vingerringen

Wikkel het andere eind van het **P0**-draadje om je **wijsvinger**. Wikkel het **GND**-draadje om je **middelvinger**. Zet er een stukje plakband omheen.

![Twee foliedraadjes: één van P0 om de wijsvinger, één van GND om de middelvinger](https://uitvindlab.nl/microbit/img/leugendetector.png)

**Let op:** niet te strak, je vinger mag niet tintelen. En de twee ringetjes mogen elkaar niet raken.

## Op je echte micro:bit

Sluit je micro:bit aan met de **USB-kabel** en klik op ``|Downloaden|``.

![De paarse knop Downloaden linksonder](https://uitvindlab.nl/microbit/img/downloaden.png)

## Meet: rustig

Leg je hand **stil** op tafel en adem rustig. Welk getal zie je? Schrijf het op. Het springt een beetje: dat is normaal.

## Meet: een beetje nat

Adem een paar keer warm op je vingers, net als op een koud raam. Of maak ze een **heel klein** beetje vochtig. Wordt het getal **lager**?

Hoeveel lager? Schrijf op hoeveel het **verschil** is. Bijvoorbeeld van 400 naar 300: dat is **100**.

**Wist je dat?** Als je de folie **harder** knijpt, verandert het getal ook. Hou je hand dus steeds even stil.

## 🧩 Nu: knop A meet je rust @showdialog

**Wat:** Druk je op **A**, dan onthoudt de micro:bit je **rust-getal**.

**Waarom:** Iedereen heeft een andere huid. Daarom vergelijk je straks met **jouw eigen** rust, niet met een vast getal.

## Het meetblok weg

Sleep ``||basic:toon nummer||`` (met alles erin) naar de **prullenbak**.

```blocks
basic.forever(function () {
})
```

## Maak een variabele

Klik op ``||variables:Variabelen||`` en dan op **Maak een variabele...** Typ **rust** en klik op **OK**.

```blocks
let rust = 0
basic.forever(function () {
})
```

## Knop A

Klik op ``||input:Invoer||`` en sleep ``||input:wanneer knop A wordt ingedrukt||`` op een lege plek.

```blocks
let rust = 0
input.onButtonPressed(Button.A, function () {
})
basic.forever(function () {
})
```

## Onthoud de rust

Sleep ``||variables:stel rust in op 0||`` in ``||input:wanneer knop A wordt ingedrukt||``.

```blocks
let rust = 0
input.onButtonPressed(Button.A, function () {
    rust = 0
})
basic.forever(function () {
})
```

## Meet de rust

Sleep ``||pins:lees analoog pin P0||`` op de **0**.

```blocks
let rust = 0
input.onButtonPressed(Button.A, function () {
    rust = pins.analogReadPin(AnalogPin.P0)
})
basic.forever(function () {
})
```

**Wat doet dit?** Op het moment dat je op **A** drukt, meet de micro:bit je huid. Dat getal gaat in het doosje **rust**.

## Een vinkje

Sleep ``||basic:toon pictogram||`` onder ``||variables:stel rust in op||``. Kies het **vinkje**.

```blocks
let rust = 0
input.onButtonPressed(Button.A, function () {
    rust = pins.analogReadPin(AnalogPin.P0)
    basic.showIcon(IconNames.Yes)
})
basic.forever(function () {
})
```

**Waarom?** Zo zie je dat de micro:bit je rust heeft onthouden.

## 💡 Een staafje voor je zenuwen @showdialog

Word je zenuwachtig, dan wordt het getal **lager** dan je rust. Het **verschil** is dus: **rust min de meting**.

Rust 400, nu 350? Dan is het verschil **50**. Hoe groter het verschil, hoe **voller** het staafje.

**Wat:** Je laat het verschil zien als een staafje van lampjes. **Waarom:** Dan zie je in één oogopslag hoe spannend het is.

## Een staafdiagram

Klik op ``||led:Led||`` en sleep ``||led:plot staafdiagram van 0 tot en met 0||`` in ``||basic:de hele tijd||``.

```blocks
let rust = 0
input.onButtonPressed(Button.A, function () {
    rust = pins.analogReadPin(AnalogPin.P0)
    basic.showIcon(IconNames.Yes)
})
basic.forever(function () {
    led.plotBarGraph(0, 0)
})
```

## Min

Klik op ``||math:Rekenen||`` en sleep ``||math:0 - 0||`` op de **eerste 0** van het staafdiagram.

```blocks
let rust = 0
input.onButtonPressed(Button.A, function () {
    rust = pins.analogReadPin(AnalogPin.P0)
    basic.showIcon(IconNames.Yes)
})
basic.forever(function () {
    led.plotBarGraph(0 - 0, 0)
})
```

## Rust...

Sleep ``||variables:rust||`` op de **eerste 0** van ``||math:0 - 0||``.

```blocks
let rust = 0
input.onButtonPressed(Button.A, function () {
    rust = pins.analogReadPin(AnalogPin.P0)
    basic.showIcon(IconNames.Yes)
})
basic.forever(function () {
    led.plotBarGraph(rust - 0, 0)
})
```

## ...min de meting

Klik met de **rechtermuisknop** op ``||pins:lees analoog pin P0||`` bij knop A en kies **Dupliceren**. Sleep de kopie op de **0** achter het minteken.

```blocks
let rust = 0
input.onButtonPressed(Button.A, function () {
    rust = pins.analogReadPin(AnalogPin.P0)
    basic.showIcon(IconNames.Yes)
})
basic.forever(function () {
    led.plotBarGraph(rust - pins.analogReadPin(AnalogPin.P0), 0)
})
```

## Hoe vol is vol?

Typ bij **tot en met** het getal **100**.

```blocks
let rust = 0
input.onButtonPressed(Button.A, function () {
    rust = pins.analogReadPin(AnalogPin.P0)
    basic.showIcon(IconNames.Yes)
})
basic.forever(function () {
    led.plotBarGraph(rust - pins.analogReadPin(AnalogPin.P0), 100)
})
```

**Wat doet dit?** Is het verschil **100**, dan is het staafje helemaal vol. Was jouw verschil bij het ademen veel kleiner? Typ dan een kleiner getal, bijvoorbeeld **50**.

## Probeer het

Zet pin **P0** op het scherm op ongeveer **500** en klik op **A**. Sleep P0 nu langzaam **omlaag**. Groeit het staafje? 📊

## 🧩 Nu: de alarmbel @showdialog

**Wat:** Is het verschil **groot**? Dan laat de micro:bit een **!** zien en piept hij.

**Waarom:** Zo hoeft de vragensteller niet de hele tijd naar het staafje te kijken.

## Een keuze maken

Sleep ``||logic:als dan anders||`` in ``||basic:de hele tijd||``. Sleep het staafdiagram in het **anders**-gat.

```blocks
let rust = 0
input.onButtonPressed(Button.A, function () {
    rust = pins.analogReadPin(AnalogPin.P0)
    basic.showIcon(IconNames.Yes)
})
basic.forever(function () {
    if (true) {
    } else {
        led.plotBarGraph(rust - pins.analogReadPin(AnalogPin.P0), 100)
    }
})
```

## Groter dan

Sleep ``||logic:0 < 0||`` op het woord **waar**. Klik op het **<** en kies **>**.

```blocks
let rust = 0
input.onButtonPressed(Button.A, function () {
    rust = pins.analogReadPin(AnalogPin.P0)
    basic.showIcon(IconNames.Yes)
})
basic.forever(function () {
    if (0 > 0) {
    } else {
        led.plotBarGraph(rust - pins.analogReadPin(AnalogPin.P0), 100)
    }
})
```

## Het verschil

**Dupliceer** ``||math:rust - lees analoog pin P0||`` uit het staafdiagram. Sleep de kopie op de **eerste 0**.

```blocks
let rust = 0
input.onButtonPressed(Button.A, function () {
    rust = pins.analogReadPin(AnalogPin.P0)
    basic.showIcon(IconNames.Yes)
})
basic.forever(function () {
    if (rust - pins.analogReadPin(AnalogPin.P0) > 0) {
    } else {
        led.plotBarGraph(rust - pins.analogReadPin(AnalogPin.P0), 100)
    }
})
```

## Hoe groot?

Typ op de **tweede 0** het getal **50**.

```blocks
let rust = 0
input.onButtonPressed(Button.A, function () {
    rust = pins.analogReadPin(AnalogPin.P0)
    basic.showIcon(IconNames.Yes)
})
basic.forever(function () {
    if (rust - pins.analogReadPin(AnalogPin.P0) > 50) {
    } else {
        led.plotBarGraph(rust - pins.analogReadPin(AnalogPin.P0), 100)
    }
})
```

**Waarom 50?** Dat is de helft van een vol staafje. Komt het alarm straks te vaak of nooit? Dan pas je dit getal aan.

## Uitroepteken

Sleep ``||basic:toon tekens||`` in het **dan**-gat. Typ een **!**

```blocks
let rust = 0
input.onButtonPressed(Button.A, function () {
    rust = pins.analogReadPin(AnalogPin.P0)
    basic.showIcon(IconNames.Yes)
})
basic.forever(function () {
    if (rust - pins.analogReadPin(AnalogPin.P0) > 50) {
        basic.showString("!")
    } else {
        led.plotBarGraph(rust - pins.analogReadPin(AnalogPin.P0), 100)
    }
})
```

## Piep!

Klik op ``||music:Muziek||`` en sleep ``||music:speel toon voor 1 beat tot het klaar is||`` onder de **!**. Kies een **hoge** toets.

```blocks
let rust = 0
input.onButtonPressed(Button.A, function () {
    rust = pins.analogReadPin(AnalogPin.P0)
    basic.showIcon(IconNames.Yes)
})
basic.forever(function () {
    if (rust - pins.analogReadPin(AnalogPin.P0) > 50) {
        basic.showString("!")
        music.play(music.tonePlayable(Note.C5, music.beat(BeatFraction.Whole)), music.PlaybackMode.UntilDone)
    } else {
        led.plotBarGraph(rust - pins.analogReadPin(AnalogPin.P0), 100)
    }
})
```

Geluid hoor je op een micro:bit V2 (met luidsprekertje). 🔊

## Geluid niet via pin 0

Sleep uit ``||pins:Pinnen||`` het blok ``||pins:stel audio pin in ingeschakeld||`` in ``||basic:bij opstarten||`` en kies **onwaar**.

```blocks
let rust = 0
pins.setAudioPinEnabled(false)
input.onButtonPressed(Button.A, function () {
    rust = pins.analogReadPin(AnalogPin.P0)
    basic.showIcon(IconNames.Yes)
})
basic.forever(function () {
    if (rust - pins.analogReadPin(AnalogPin.P0) > 50) {
        basic.showString("!")
        music.play(music.tonePlayable(Note.C5, music.beat(BeatFraction.Whole)), music.PlaybackMode.UntilDone)
    } else {
        led.plotBarGraph(rust - pins.analogReadPin(AnalogPin.P0), 100)
    }
})
```

**Waarom?** De micro:bit stuurt geluid normaal **ook** naar pin 0. Maar pin 0 meet nu jouw vingers! Zo stoort het piepje je meting niet.

## Probeer het

Zet P0 op het scherm op **500** en klik op **A**. Sleep P0 omlaag naar **400**. Zie je de **!** en hoor je een piep?

Sleep P0 terug naar 500. Komt het staafje terug?

## 💡 Kan dit echt leugens zien? @showdialog

**Nee!** Eerlijk is eerlijk: je micro:bit meet **zweet**, geen leugens. 🤫

Je zweet ook als je **lacht**, **schrikt**, het **warm** hebt of je vingers beweegt. En iemand die heel rustig liegt, zweet misschien helemaal niet.

Ook **echte** leugendetectoren van de politie zijn niet betrouwbaar. Daarom mag een rechter er meestal niet op vertrouwen. Het is dus vooral een **spannend spel**.

## Klaar voor het verhoor

Klik op ``|Downloaden|``. Doe de vingerringen om en leg je hand **stil** op tafel. Wacht even en druk dan op **A**. Zie je het vinkje?

## Het verhoor

Laat iemand je vragen stellen. Eerst makkelijke: _Hoe heet je? Welke kleur heeft de lucht?_

Dan spannende: _Heb jij het laatste koekje opgegeten?_ Komt er een **!**? 😲

**Te vaak een !?** Maak de **50** groter. **Nooit een !?** Maak hem kleiner. Druk na elke paar vragen opnieuw op **A**: je huid verandert langzaam.

## Klaar! @showdialog

Knap! Je hebt een **zenuwmeter** gebouwd die je huid meet. En je weet nu ook waarom een leugendetector niet altijd gelijk heeft. 🌟

🔑 **Geheime code: PINOKKIO**. Typ hem op de lessenpagina bij deze les. Dan krijgt de les een vinkje en verdien je badges!

**Uitdagingen:**

1. Laat bij de **!** ook een ander plaatje zien, zoals het **verraste** gezicht.
2. Doe een **schrikproef**: laat iemand onverwacht in zijn handen klappen. Hoe snel groeit je staafje, en hoe lang duurt het tot het weer klein is?
3. Lastig: laat knop **B** het verschil als **getal** zien. Wie in je familie blijft het rustigst?
