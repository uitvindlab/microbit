# Les 52: Potloodregelaar

## Welkom! @showdialog

Wist je dat een **potloodstreep** een schuifknop kan zijn? Je tekent een dikke streep, en een paperclip glijdt eroverheen. ✏️

Hoe verder je schuift, hoe **voller** het staafje op je micro:bit. En daarna maak je er een **muziekinstrument** van: een potlood-theremin!

**Dit heb je nodig:**
- je micro:bit en de USB-kabel
- een **zacht** potlood (2B tot 8B, hoe zachter hoe beter) en wit papier
- keukenfolie, plakband en een paperclip
- 3 snoertjes met **krokodillenklemmen** (of 3 foliedraadjes)

![Een dikke potloodstreep op papier. Links een folielipje aan 3V, rechts een folielipje aan GND, en een paperclip aan P0 die over de streep schuift.](https://uitvindlab.nl/microbit/img/potloodregelaar.png)

## 💡 Een potloodstreep geleidt @showdialog

In een potlood zit **geen lood**, maar **grafiet**. Dat is een soort koolstof, net als in houtskool. Grafiet laat stroom door, maar niet zo makkelijk als metaal. ⚡

Het **remt** de stroom een beetje. Dat remmen heet **weerstand**.

Het is net als drinken door een rietje. Een **kort** rietje gaat makkelijk. Een **heel lang** rietje is zwaar. Een **lange** potloodstreep remt dus meer dan een korte.

**Wat:** Eerst laat je het getal van pin P0 zien. **Waarom:** Dan zie je straks wat er gebeurt als je schuift.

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

**Wat doet dit blokje?** Het meet hoeveel **spanning** er op pin 0 staat. Het geeft een getal van **0** tot **1023**.

## Probeer het

Klik op de micro:bit op het scherm op pin **P0** en sleep met de muis omhoog of omlaag. Zie je het getal veranderen? 🔢

![Met de muis op pin P0 van de micro:bit op het scherm klikken](https://uitvindlab.nl/microbit/img/sim-pinnen.png)

## 🧩 Nu: de potloodstreep bouwen @showdialog

**Wat:** Je tekent de streep en sluit hem aan met drie klemmen.

**Waarom:** De streep is je schuifknop. De micro:bit meet waar de paperclip staat.

**Nodig:** zacht potlood, papier, folie, plakband, paperclip, 3 krokodillenklemmen.

## Bouwen: de streep

Teken op het papier een streep van **15 cm** lang en **1 cm** breed. Kras er **heel vaak** overheen, tot hij glimt als metaal.

**Waarom zo dik?** Hoe meer grafiet, hoe beter de stroom erdoor kan. Een dunne grijze streep werkt niet.

## Bouwen: twee folielipjes

Vouw twee **lipjes** van folie, zo groot als een postzegel. Leg er één op het **linker** eind van de streep en één op het **rechter** eind. Plak ze vast met plakband over de **buitenste** helft.

De folie moet het grafiet goed **raken**. Laat een stukje folie uitsteken voor de klem.

## Bouwen: 3V links

Zet een krokodillenklem op het grote gat van **3V**. Zet de andere kant op het **linker** lipje.

![Een dikke potloodstreep op papier. Links een folielipje aan 3V, rechts een folielipje aan GND, en een paperclip aan P0 die over de streep schuift.](https://uitvindlab.nl/microbit/img/potloodregelaar.png)

## Bouwen: GND rechts

Zet een klem op het grote gat van **GND**. Zet de andere kant op het **rechter** lipje.

**Let op:** de klem van **3V** en de klem van **GND** mogen elkaar **nooit** raken. Dan maak je kortsluiting.

## Bouwen: de schuif

Buig een **paperclip** een beetje open, zodat er een puntje uitsteekt. Zet een klem op **P0** en de andere kant op de paperclip.

Dit is je **schuif**. Met het puntje druk je op de streep.

## 💡 Een glijbaan van stroom @showdialog

Stroom loopt door de streep van **3V** naar **GND**, net als water van een **glijbaan**. Bovenaan (3V) is het hoog, onderaan (GND) is het laag.

De paperclip meet **hoe hoog** je op de glijbaan zit. Vlak bij 3V: een groot getal, bijna **1023**. Vlak bij GND: bijna **0**. In het midden: ongeveer de helft.

Zo'n schuif heet een **potmeter**. De volumeknop van een radio werkt precies zo! 📻

## Op je echte micro:bit

Sluit je micro:bit aan met de **USB-kabel** en klik op ``|Downloaden|``.

![De paarse knop Downloaden linksonder](https://uitvindlab.nl/microbit/img/downloaden.png)

## Meet: links en rechts

Druk de paperclip op de streep vlak bij het **3V**-lipje. Schrijf het getal op. Schuif dan naar het **GND**-lipje en schrijf dat getal ook op.

Gaat het getal **omlaag** als je naar rechts schuift? Dan werkt je potmeter! Elk potlood en elk papier geeft andere getallen: daarom meet je zelf.

**Verandert er niks?** Kras de streep nog donkerder en druk de lipjes goed aan.

## 🧩 Nu: een schuifknop met lampjes @showdialog

**Wat:** In plaats van een getal zie je een **staafje** dat meegroeit.

**Waarom:** Zo zie je in één keer hoe ver je hebt geschoven, net als bij een volumeknop.

## Maak een variabele

Klik op ``||variables:Variabelen||`` en maak een variabele **stand**. Sleep ``||variables:stel stand in op 0||`` **boven** ``||basic:toon nummer||``.

```blocks
let stand = 0
basic.forever(function () {
    stand = 0
    basic.showNumber(pins.analogReadPin(AnalogPin.P0))
})
```

## Meet de stand

Sleep ``||pins:lees analoog pin P0||`` uit ``||basic:toon nummer||`` naar de **0** van ``||variables:stel stand in op||``.

```blocks
let stand = 0
basic.forever(function () {
    stand = pins.analogReadPin(AnalogPin.P0)
    basic.showNumber(0)
})
```

**Waarom een doosje?** Je gaat het getal straks **twee** keer gebruiken: voor de lampjes en voor de toon. Nu meet je één keer en bewaar je het.

## Het getal weg

Sleep ``||basic:toon nummer||`` naar de **prullenbak**.

```blocks
let stand = 0
basic.forever(function () {
    stand = pins.analogReadPin(AnalogPin.P0)
})
```

## Een staafdiagram

Klik op ``||led:Led||`` en sleep ``||led:plot staafdiagram van 0 tot en met 0||`` onder ``||variables:stel stand in op||``.

```blocks
let stand = 0
basic.forever(function () {
    stand = pins.analogReadPin(AnalogPin.P0)
    led.plotBarGraph(0, 0)
})
```

## De stand

Sleep ``||variables:stand||`` op de **eerste 0** van het staafdiagram.

```blocks
let stand = 0
basic.forever(function () {
    stand = pins.analogReadPin(AnalogPin.P0)
    led.plotBarGraph(stand, 0)
})
```

## Hoe vol is vol?

Typ bij **tot en met** het getal **1023**.

```blocks
let stand = 0
basic.forever(function () {
    stand = pins.analogReadPin(AnalogPin.P0)
    led.plotBarGraph(stand, 1023)
})
```

**Waarom 1023?** Dat is het grootste getal dat een pin kan geven. Bij 1023 is het staafje dus helemaal vol.

## Probeer het

Sleep op het scherm bij pin **P0** het getal langzaam van **0** naar **1023**. Groeit het staafje mee? 📊

## Schuiven maar

Klik op ``|Downloaden|``. Schuif de paperclip langzaam over de streep, van **GND** naar **3V**.

Groeit het staafje? Je hebt een **schuifknop** van potlood gemaakt! ✏️

## 🧩 Nu: de potlood-theremin @showdialog

**Wat:** Zolang je knop **A** indrukt, speelt de micro:bit een toon. Hoe verder je naar 3V schuift, hoe **hoger** de toon.

**Waarom:** Een **theremin** is een echt muziekinstrument dat je bespeelt zonder toetsen. Jij bespeelt de jouwe met een paperclip! 🎵

## Een keuze maken

Klik op ``||logic:Logisch||`` en sleep ``||logic:als dan anders||`` onder het staafdiagram.

```blocks
let stand = 0
basic.forever(function () {
    stand = pins.analogReadPin(AnalogPin.P0)
    led.plotBarGraph(stand, 1023)
    if (true) {
    } else {
    }
})
```

## Knop A ingedrukt?

Klik op ``||input:Invoer||`` en sleep ``||input:knop A wordt ingedrukt||`` op het woord **waar**.

```blocks
let stand = 0
basic.forever(function () {
    stand = pins.analogReadPin(AnalogPin.P0)
    led.plotBarGraph(stand, 1023)
    if (input.buttonIsPressed(Button.A)) {
    } else {
    }
})
```

## Een toon

Klik op ``||music:Muziek||`` en sleep ``||music:speel toon (Hz)||`` in het **dan**-gat.

```blocks
let stand = 0
basic.forever(function () {
    stand = pins.analogReadPin(AnalogPin.P0)
    led.plotBarGraph(stand, 1023)
    if (input.buttonIsPressed(Button.A)) {
        music.ringTone(262)
    } else {
    }
})
```

**Wat doet dit blokje?** Het speelt een toon die **blijft** klinken, tot je iets anders kiest.

## Plus

Klik op ``||math:Rekenen||`` en sleep ``||math:0 + 0||`` op de toon.

```blocks
let stand = 0
basic.forever(function () {
    stand = pins.analogReadPin(AnalogPin.P0)
    led.plotBarGraph(stand, 1023)
    if (input.buttonIsPressed(Button.A)) {
        music.ringTone(0 + 0)
    } else {
    }
})
```

## De stand als toon

Sleep ``||variables:stand||`` op de **eerste 0**. Typ op de **tweede 0** het getal **200**.

```blocks
let stand = 0
basic.forever(function () {
    stand = pins.analogReadPin(AnalogPin.P0)
    led.plotBarGraph(stand, 1023)
    if (input.buttonIsPressed(Button.A)) {
        music.ringTone(stand + 200)
    } else {
    }
})
```

**Waarom plus 200?** De toon wordt gemeten in **Hertz**: hoe vaak per seconde het luidsprekertje trilt. Onder de 200 bromt het zo laag dat je het bijna niet hoort. Zo gaat jouw toon van **200** tot ruim **1200**.

## Stil

Sleep ``||music:stop alle geluiden||`` in het **anders**-gat.

```blocks
let stand = 0
basic.forever(function () {
    stand = pins.analogReadPin(AnalogPin.P0)
    led.plotBarGraph(stand, 1023)
    if (input.buttonIsPressed(Button.A)) {
        music.ringTone(stand + 200)
    } else {
        music.stopAllSounds()
    }
})
```

Geluid hoor je op een micro:bit V2 (met luidsprekertje). 🔊

## Geluid niet via pin 0

Sleep uit ``||pins:Pinnen||`` het blok ``||pins:stel audio pin in ingeschakeld||`` in ``||basic:bij opstarten||`` en kies **onwaar**.

```blocks
let stand = 0
pins.setAudioPinEnabled(false)
basic.forever(function () {
    stand = pins.analogReadPin(AnalogPin.P0)
    led.plotBarGraph(stand, 1023)
    if (input.buttonIsPressed(Button.A)) {
        music.ringTone(stand + 200)
    } else {
        music.stopAllSounds()
    }
})
```

**Waarom?** De micro:bit stuurt geluid normaal **ook** naar pin 0. Maar pin 0 is nu je schuif! Zonder dit blok stoort de toon je meting.

## Probeer het

Houd op het scherm knop **A** ingedrukt en sleep pin **P0** omhoog en omlaag. Gaat de toon mee omhoog? Laat A los: is het stil? 🎶

## Speel muziek!

Klik op ``|Downloaden|``. Houd **A** ingedrukt en schuif de paperclip over de streep.

Kun je een **sirene** maken? Of een **ufo** die landt? Tip: zet met een stift kleine **streepjes** naast de potloodstreep, waar je mooie tonen vindt. Dan heb je **toetsen**! 🛸

## Klaar! @showdialog

Geweldig! Je hebt van een **potlood** een **schuifknop** en een **muziekinstrument** gemaakt. Je weet nu wat weerstand is. 🌟

🔑 **Geheime code: GRAFIET**. Typ hem op de lessenpagina bij deze les. Dan krijgt de les een vinkje en verdien je badges!

**Uitdagingen:**

1. Teken een **kronkelende** of **lange** streep. Klinkt de theremin dan anders?
2. Maak een **dimmer**: laat een **hart** zien, en zet in ``||basic:de hele tijd||`` het blok ``||led:stel helderheid in op||`` met **stand** gedeeld door **4**. Schuif: wordt het hart feller en zwakker?
3. Lastig: laat knop **B** een **lagere** theremin spelen, met **stand** gedeeld door **2**, plus **100**.
