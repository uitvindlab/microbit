# Les 26: Robotstofzuiger

## Welkom! @showdialog

Een robotstofzuiger rijdt zelf door het huis en botst nergens tegenaan. Zo een maak jij nu! 🧹

Je auto rijdt vooruit tot er iets voor hem staat. Dan stopt hij, wordt **rood** en draait een andere kant op.

**Nodig:** de robotauto met batterijen, de USB-kabel, en een paar dozen of boeken om een parcours te bouwen.

## 💡 Wat is een afstandssensor? @showdialog

Voorop je auto zitten twee ronde **oogjes**. Samen zijn dat de **afstandssensor**.

Het ene oogje roept heel hoog "piep!", zo hoog dat jij het niet hoort. Het geluid botst tegen een muur en komt terug. Het andere oogje luistert naar die **echo**.

Hoe langer de echo erover doet, hoe verder weg de muur is. Zo vindt een **vleermuis** in het donker zijn weg! 🦇

![De afstandssensor van de auto stuurt geluidsgolven die terugkaatsen tegen een muur](https://uitvindlab.nl/microbit/img/afstandssensor.png)

**Wat:** Nu laat je de auto de afstand op zijn schermpje zien.

**Waarom:** Zo zie je eerst hoe de sensor werkt, voordat de auto gaat rijden.

## Een getal laten zien

Sleep ``||basic:toon nummer 0||`` in ``||basic:de hele tijd||``.

```blocks
basic.forever(function () {
    basic.showNumber(0)
})
```

## Meet de afstand

Klik op ``||robot:Robot||`` en sleep ``||robot:afstand (cm)||`` op de **0**.

```blocks
basic.forever(function () {
    basic.showNumber(robot.afstand())
})
```

**Wat doet dit blokje?** Het meet hoeveel **centimeter** er tussen de oogjes en het dichtstbijzijnde ding zit. Ziet hij niks, dan geeft hij **999**.

## Op je robotauto

Zet de schakelaar op **ON** en steek de USB-kabel in de micro:bit in de auto. Klik op ``|Downloaden|``.

![De paarse knop Downloaden linksonder](https://uitvindlab.nl/microbit/img/downloaden.png)

Dit programma laat de auto nog niet rijden. Hij meet alleen.

## Test met je hand

Haal de kabel eruit en zet de auto op de grond. Houd je **hand** voor de oogjes, en beweeg hem langzaam dichterbij en verder weg.

Wordt het getal kleiner als je hand dichterbij komt? Pak een liniaal: klopt het aantal centimeters? 📏

## 💡 Een variabele als aan-knop @showdialog

De auto mag pas rijden als jij op **A** drukt, en moet stoppen als je op **B** drukt. Dat moet hij dus **onthouden**.

Iets onthouden doe je met een **variabele**: een doosje met een naam erop.

In het doosje **aan** zit **waar** (rijden maar!) of **onwaar** (stilstaan). Net als een lichtknopje: aan of uit.

![Een doosje met een naam erop en iets erin](https://uitvindlab.nl/microbit/img/variabele.png)

**Wat:** Nu maak je het doosje **aan** en stop je er eerst **onwaar** in.

**Waarom:** Zo staat de auto stil als je hem aanzet.

## Maak een variabele

Klik op ``||variables:Variabelen||`` en dan op **Maak een variabele...** Noem hem **aan** en klik op **Ok**.

```blocks
let aan = 0
basic.forever(function () {
    basic.showNumber(robot.afstand())
})
```

## Iets in het doosje

Sleep ``||variables:stel aan in op 0||`` in ``||basic:bij opstarten||``.

```blocks
let aan = 0
basic.forever(function () {
    basic.showNumber(robot.afstand())
})
```

## Eerst uit

Klik op ``||logic:Logisch||`` en sleep ``||logic:onwaar||`` op de **0**.

```blocks
let aan = false
basic.forever(function () {
    basic.showNumber(robot.afstand())
})
```

**Waarom?** Als je de auto aanzet, staat hij eerst **uit**. Hij rijdt pas als jij het zegt. Veilig!

## 🧩 Nu: Aanzetten met knop A @showdialog

**Wat:** Met knop A stop je **waar** in het doosje.

**Waarom:** Dan weet de auto: ik mag rijden.

## Knop A

Sleep ``||input:wanneer knop A wordt ingedrukt||`` naar het werkveld.

```blocks
let aan = false
input.onButtonPressed(Button.A, function () {
})
basic.forever(function () {
    basic.showNumber(robot.afstand())
})
```

## Een kopie

Klik met de **rechtermuisknop** op ``||variables:stel aan in op onwaar||`` en kies **Dupliceren**. Sleep de kopie in het blok van knop **A**.

```blocks
let aan = false
input.onButtonPressed(Button.A, function () {
    aan = false
})
basic.forever(function () {
    basic.showNumber(robot.afstand())
})
```

**Dupliceren** maakt een kopie van een blokje. Dat scheelt slepen!

## Aan!

Klik in het blok van knop A op **onwaar** en kies **waar**.

```blocks
let aan = false
input.onButtonPressed(Button.A, function () {
    aan = true
})
basic.forever(function () {
    basic.showNumber(robot.afstand())
})
```

Druk je op **A**, dan zit er **waar** in het doosje: de auto mag rijden.

## 🧩 Nu: Uitzetten met knop B @showdialog

**Wat:** Met knop B stop je **onwaar** in het doosje en zet je de wielen stil.

**Waarom:** Je moet de auto altijd kunnen stoppen.

## Knop B

Sleep nog een ``||input:wanneer knop A wordt ingedrukt||`` naar het werkveld en kies **B**.

```blocks
let aan = false
input.onButtonPressed(Button.A, function () {
    aan = true
})
input.onButtonPressed(Button.B, function () {
})
basic.forever(function () {
    basic.showNumber(robot.afstand())
})
```

## Uit!

Dupliceer ``||variables:stel aan in op onwaar||`` uit ``||basic:bij opstarten||`` nog een keer. Sleep de kopie in het blok van knop **B**.

```blocks
let aan = false
input.onButtonPressed(Button.A, function () {
    aan = true
})
input.onButtonPressed(Button.B, function () {
    aan = false
})
basic.forever(function () {
    basic.showNumber(robot.afstand())
})
```

## Meteen stilstaan

Sleep ``||robot:stop de robot||`` onder ``||variables:stel aan in op onwaar||`` in knop **B**. 🛑

```blocks
let aan = false
input.onButtonPressed(Button.A, function () {
    aan = true
})
input.onButtonPressed(Button.B, function () {
    aan = false
    robot.stop()
})
basic.forever(function () {
    basic.showNumber(robot.afstand())
})
```

**Waarom?** Het doosje zegt nu wel "uit", maar de wielen draaien misschien nog. Dit blokje zet ze meteen stil.

## 💡 Als ... dan ... anders @showdialog

Een robotstofzuiger moet steeds **kiezen**. Daarvoor heb je ``||logic:als dan anders||``.

Net als: **als** het regent, **dan** neem je een jas, **anders** niet.

Jouw auto: **als** er iets dichtbij is, **dan** stoppen en draaien, **anders** lekker doorrijden.

![Een splitsing in de weg: ja gaat de ene kant op, nee de andere](https://uitvindlab.nl/microbit/img/als-dan.png)

**Wat:** Nu laat je de auto steeds kijken of hij aan staat, en zet je er een keuze in.

**Waarom:** Alleen als hij aan staat, mag hij kiezen: rijden of stoppen.

## Getal weg

Sleep ``||basic:toon nummer||`` uit ``||basic:de hele tijd||`` naar de lijst met blokken links. Dan is hij weg.

```blocks
let aan = false
input.onButtonPressed(Button.A, function () {
    aan = true
})
input.onButtonPressed(Button.B, function () {
    aan = false
    robot.stop()
})
basic.forever(function () {
})
```

**Waarom?** Een getal over het schermpje laten schuiven duurt even. Al die tijd let de auto niet op de muur!

## Staat hij aan?

Sleep ``||logic:als waar dan||`` in ``||basic:de hele tijd||``.

```blocks
let aan = false
input.onButtonPressed(Button.A, function () {
    aan = true
})
input.onButtonPressed(Button.B, function () {
    aan = false
    robot.stop()
})
basic.forever(function () {
    if (true) {
    }
})
```

## Kijk in het doosje

Sleep ``||variables:aan||`` op **waar**.

```blocks
let aan = false
input.onButtonPressed(Button.A, function () {
    aan = true
})
input.onButtonPressed(Button.B, function () {
    aan = false
    robot.stop()
})
basic.forever(function () {
    if (aan) {
    }
})
```

**Wat doet dit?** Alleen als er **waar** in het doosje zit, doet de auto wat er in dit blok staat.

## Kiezen

Sleep ``||logic:als waar dan anders||`` **in** het eerste ``||logic:als||`` blok.

```blocks
let aan = false
input.onButtonPressed(Button.A, function () {
    aan = true
})
input.onButtonPressed(Button.B, function () {
    aan = false
    robot.stop()
})
basic.forever(function () {
    if (aan) {
        if (true) {
        } else {
        }
    }
})
```

## 🧩 Nu: Is er iets dichtbij? @showdialog

**Wat:** Je laat de auto kijken of er iets dichter dan 20 centimeter is.

**Waarom:** Zo ziet hij een muur voordat hij ertegenaan botst.

## Kleiner dan

Sleep ``||logic:0 < 0||`` op **waar** van het binnenste blok.

```blocks
let aan = false
input.onButtonPressed(Button.A, function () {
    aan = true
})
input.onButtonPressed(Button.B, function () {
    aan = false
    robot.stop()
})
basic.forever(function () {
    if (aan) {
        if (0 < 0) {
        } else {
        }
    }
})
```

**<** betekent **kleiner dan**. 3 < 5 klopt, 8 < 5 klopt niet.

## De afstand

Sleep ``||robot:afstand (cm)||`` op de **linker** 0.

```blocks
let aan = false
input.onButtonPressed(Button.A, function () {
    aan = true
})
input.onButtonPressed(Button.B, function () {
    aan = false
    robot.stop()
})
basic.forever(function () {
    if (aan) {
        if (robot.afstand() < 0) {
        } else {
        }
    }
})
```

## Dichtbij is 20

Klik op de **rechter** 0 en typ **20**.

```blocks
let aan = false
input.onButtonPressed(Button.A, function () {
    aan = true
})
input.onButtonPressed(Button.B, function () {
    aan = false
    robot.stop()
})
basic.forever(function () {
    if (aan) {
        if (robot.afstand() < 20) {
        } else {
        }
    }
})
```

Nu vraagt de auto zich af: is er iets **dichter dan 20 centimeter**? Dat is ongeveer zo lang als een liniaal.

## 🧩 Nu: Stoppen en draaien @showdialog

**Wat:** Staat er iets voor de auto, dan stopt hij, wordt hij rood en draait hij een stukje.

**Waarom:** Zo zoekt hij zelf een nieuwe weg, net als een robotstofzuiger.

## Stop!

Sleep ``||robot:stop de robot||`` bij **dan**. 🛑

```blocks
let aan = false
input.onButtonPressed(Button.A, function () {
    aan = true
})
input.onButtonPressed(Button.B, function () {
    aan = false
    robot.stop()
})
basic.forever(function () {
    if (aan) {
        if (robot.afstand() < 20) {
            robot.stop()
        } else {
        }
    }
})
```

## Rood licht

Sleep ``||robot:zet lampjes op rood||`` onder ``||robot:stop de robot||``.

```blocks
let aan = false
input.onButtonPressed(Button.A, function () {
    aan = true
})
input.onButtonPressed(Button.B, function () {
    aan = false
    robot.stop()
})
basic.forever(function () {
    if (aan) {
        if (robot.afstand() < 20) {
            robot.stop()
            robot.lampjes(RobotKleur.Rood)
        } else {
        }
    }
})
```

Zo zie je meteen dat hij iets in de weg ziet staan. 🔴

## Een andere kant op

Sleep ``||robot:rijd vooruit met snelheid 50||`` onder het rode licht en kies **draai rechts**.

```blocks
let aan = false
input.onButtonPressed(Button.A, function () {
    aan = true
})
input.onButtonPressed(Button.B, function () {
    aan = false
    robot.stop()
})
basic.forever(function () {
    if (aan) {
        if (robot.afstand() < 20) {
            robot.stop()
            robot.lampjes(RobotKleur.Rood)
            robot.rijd(RobotRichting.DraaiRechts, 50)
        } else {
        }
    }
})
```

Een stofzuiger blijft niet stilstaan voor de muur. Hij zoekt zelf een nieuwe weg. 🧹

## Een stukje draaien

Sleep ``||basic:pauzeer (ms) 100||`` eronder en typ **500**.

```blocks
let aan = false
input.onButtonPressed(Button.A, function () {
    aan = true
})
input.onButtonPressed(Button.B, function () {
    aan = false
    robot.stop()
})
basic.forever(function () {
    if (aan) {
        if (robot.afstand() < 20) {
            robot.stop()
            robot.lampjes(RobotKleur.Rood)
            robot.rijd(RobotRichting.DraaiRechts, 50)
            basic.pause(500)
        } else {
        }
    }
})
```

Daarna kijkt hij opnieuw. Staat er nog steeds iets? Dan draait hij nog een stukje.

## 🧩 Nu: Rijden als de weg vrij is @showdialog

**Wat:** Is de weg vrij, dan rijdt de auto vooruit met groen licht.

**Waarom:** Anders blijft hij stilstaan en komt hij nergens.

**Nodig:** een paar dozen of boeken voor een parcours.

## Rij vooruit

Sleep ``||robot:rijd vooruit met snelheid 50||`` bij **anders**. Maak van de **50** een **40**.

```blocks
let aan = false
input.onButtonPressed(Button.A, function () {
    aan = true
})
input.onButtonPressed(Button.B, function () {
    aan = false
    robot.stop()
})
basic.forever(function () {
    if (aan) {
        if (robot.afstand() < 20) {
            robot.stop()
            robot.lampjes(RobotKleur.Rood)
            robot.rijd(RobotRichting.DraaiRechts, 50)
            basic.pause(500)
        } else {
            robot.rijd(RobotRichting.Vooruit, 40)
        }
    }
})
```

Is de weg vrij? Dan rijdt hij lekker door. Iets langzamer, zodat hij op tijd kan remmen.

## Groen licht

Sleep ``||robot:zet lampjes op rood||`` onder ``||robot:rijd vooruit||`` en kies **groen**.

```blocks
let aan = false
input.onButtonPressed(Button.A, function () {
    aan = true
})
input.onButtonPressed(Button.B, function () {
    aan = false
    robot.stop()
})
basic.forever(function () {
    if (aan) {
        if (robot.afstand() < 20) {
            robot.stop()
            robot.lampjes(RobotKleur.Rood)
            robot.rijd(RobotRichting.DraaiRechts, 50)
            basic.pause(500)
        } else {
            robot.rijd(RobotRichting.Vooruit, 40)
            robot.lampjes(RobotKleur.Groen)
        }
    }
})
```

Groen betekent: de weg is vrij! 🟢

## Laat hem los!

Download het naar de auto. Haal de kabel eruit, zet de auto op de grond en druk op **A**. Met **B** stop je hem.

Bouw een parcours met dozen of boeken. Komt hij erdoorheen zonder te botsen? 📦

## Klaar! @showdialog

Je hebt een slimme robot gebouwd die **zelf** beslist! 🌟

🔑 **Geheime code: STOFWOLK**. Typ hem op de lessenpagina bij deze les. Dan krijgt de les een vinkje en verdien je badges!

**Uitdagingen:**

1. Maak van de **20** een **30**. Stopt hij nu eerder voor de muur?
2. Laat hem bij de muur eerst een stukje **achteruit** rijden voordat hij draait.
3. Laat hem soms naar **links** en soms naar **rechts** draaien. Tip: ``||math:kies willekeurig 0 tot 1||`` en nog een ``||logic:als dan anders||``.

```package
robotauto-nl=github:uitvindlab/microbit/robot
```
