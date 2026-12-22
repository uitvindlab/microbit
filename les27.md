# Les 27: Volg de lijn

## Welkom! @showdialog

Robots in fabrieken en magazijnen rijden vaak over een **lijn** op de vloer. Jouw robotauto kan dat ook! 🏭

Hij kijkt met sensoren onder zijn buik naar de grond en stuurt zelf bij, zodat hij op de lijn blijft.

**Nodig:** de robotauto met batterijen, de USB-kabel, een groot vel **wit papier** (of een lichte vloer) en **zwart isolatietape**.

**Wat:** Eerst plak je een lijn op het papier.

**Waarom:** Over die lijn gaat je auto straks rijden.

## Bouwen: een lijn plakken

Plak met het zwarte tape een lijn op het witte papier. Maak de bochten **flauw**, niet scherp. ✂️

Een lange, rustige slinger is perfect. Leg het papier plat op de grond.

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
```

## Iets in het doosje

Sleep ``||variables:stel aan in op 0||`` in ``||basic:bij opstarten||``.

```blocks
let aan = 0
```

## Eerst uit

Klik op ``||logic:Logisch||`` en sleep ``||logic:onwaar||`` op de **0**.

```blocks
let aan = false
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
```

## Een kopie

Klik met de **rechtermuisknop** op ``||variables:stel aan in op onwaar||`` en kies **Dupliceren**. Sleep de kopie in het blok van knop **A**.

```blocks
let aan = false
input.onButtonPressed(Button.A, function () {
    aan = false
})
```

## Aan!

Klik in het blok van knop A op **onwaar** en kies **waar**.

```blocks
let aan = false
input.onButtonPressed(Button.A, function () {
    aan = true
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
```

**Waarom?** Het doosje zegt nu wel "uit", maar de wielen draaien misschien nog. Dit blokje zet ze meteen stil.

## 💡 Hoe ziet de auto een lijn? @showdialog

Onder je auto zitten drie **lijnsensoren**: links, midden en rechts. Ze schijnen met een onzichtbaar lampje op de grond en kijken hoeveel licht er terugkomt.

**Wit** papier kaatst veel licht terug, **zwart** tape bijna niks. Zo weet elke sensor: zwart of wit.

De sensoren gebruiken dezelfde draadjes als het **schermpje** van je micro:bit. Daarom gaat het schermpje uit. De lampjes van de auto vertellen je wat hij ziet.

![Drie lijnsensoren onder de auto, boven een zwarte lijn](https://uitvindlab.nl/microbit/img/lijnsensor.png)

## 💡 Als ... anders als ... anders @showdialog

De auto moet steeds **kiezen** wat hij doet. Net als jij op de fiets:

- **Als** de weg rechtdoor gaat, fiets je rechtdoor.
- **Anders als** de weg naar links buigt, stuur je naar links.
- **Anders** stap je af en kijk je waar je bent.

![Een splitsing in de weg: ja gaat de ene kant op, nee de andere](https://uitvindlab.nl/microbit/img/als-dan.png)

**Wat:** Nu laat je de auto kijken of hij aan staat, en of de middelste sensor de lijn ziet.

**Waarom:** Zo weet hij wanneer hij over de lijn mag rijden.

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

## Nog een keuze

Sleep nog een ``||logic:als waar dan||`` **in** het eerste ``||logic:als||`` blok.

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
        }
    }
})
```

## Ziet het midden de lijn?

Klik op ``||robot:Robot||`` en sleep ``||robot:lijnsensor links ziet zwart||`` op **waar** van het binnenste blok. Kies **midden**.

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
        if (robot.zietZwart(RobotKant.Midden)) {
        }
    }
})
```

**Wat doet dit blokje?** Het is **waar** als de middelste sensor zwart ziet. Dan zit de lijn precies onder de auto.

## 🧩 Nu: Rijden of stoppen @showdialog

**Wat:** Ziet het midden de lijn, dan rijdt de auto rechtdoor met groen licht. Is hij de lijn kwijt, dan stopt hij met rood licht.

**Waarom:** Zo kun je eerst op een recht stuk testen of het werkt.

## Rechtdoor

Sleep ``||robot:rijd vooruit met snelheid 50||`` bij **dan**. Maak van de **50** een **30**.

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
        if (robot.zietZwart(RobotKant.Midden)) {
            robot.rijd(RobotRichting.Vooruit, 30)
        }
    }
})
```

Langzaam rijden, zodat hij de lijn niet zomaar mist. 🐢

## Groen licht

Sleep ``||robot:zet lampjes op rood||`` eronder en kies **groen**.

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
        if (robot.zietZwart(RobotKant.Midden)) {
            robot.rijd(RobotRichting.Vooruit, 30)
            robot.lampjes(RobotKleur.Groen)
        }
    }
})
```

Het schermpje is uit, dus de lampjes vertellen wat de auto ziet. Groen = rechtdoor. 🟢

## Het plusje

Klik op het **plusje** onderaan het **binnenste** ``||logic:als||`` blok. Er komt een stukje **anders** bij.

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
        if (robot.zietZwart(RobotKant.Midden)) {
            robot.rijd(RobotRichting.Vooruit, 30)
            robot.lampjes(RobotKleur.Groen)
        } else {
        }
    }
})
```

## Lijn kwijt? Stop!

Sleep ``||robot:stop de robot||`` bij **anders**. 🛑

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
        if (robot.zietZwart(RobotKant.Midden)) {
            robot.rijd(RobotRichting.Vooruit, 30)
            robot.lampjes(RobotKleur.Groen)
        } else {
            robot.stop()
        }
    }
})
```

**Waarom?** Ziet hij de lijn niet meer, dan is hij de weg kwijt. Dan is stilstaan het veiligst.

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
        if (robot.zietZwart(RobotKant.Midden)) {
            robot.rijd(RobotRichting.Vooruit, 30)
            robot.lampjes(RobotKleur.Groen)
        } else {
            robot.stop()
            robot.lampjes(RobotKleur.Rood)
        }
    }
})
```

## Probeer het op een rechte lijn

Steek de USB-kabel in de auto en klik op ``|Downloaden|``. Haal de kabel eruit, zet de auto met zijn midden **op een recht stuk** van de lijn en druk op **A**.

![De paarse knop Downloaden linksonder](https://uitvindlab.nl/microbit/img/downloaden.png)

Rijdt hij groen over de lijn, en stopt hij rood bij een bocht? Druk op **B** om hem uit te zetten. Rijdt hij helemaal niet? Maak de **30** dan **40**.

## 🧩 Nu: Bijsturen naar links @showdialog

**Wat:** Ziet de linker sensor de lijn, dan draait de auto een beetje naar links, met geel licht.

**Waarom:** Zo raakt hij de lijn niet kwijt in een bocht naar links.

## De lijn buigt naar links

Klik nog een keer op het **plusje**. Sleep ``||robot:lijnsensor links ziet zwart||`` in het nieuwe stukje **anders als**.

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
        if (robot.zietZwart(RobotKant.Midden)) {
            robot.rijd(RobotRichting.Vooruit, 30)
            robot.lampjes(RobotKleur.Groen)
        } else if (robot.zietZwart(RobotKant.Links)) {
        } else {
            robot.stop()
            robot.lampjes(RobotKleur.Rood)
        }
    }
})
```

Ziet het midden geen zwart meer, maar links wel? Dan buigt de lijn naar links.

## Naar links sturen

Sleep ``||robot:rijd vooruit met snelheid 50||`` bij **anders als**. Kies **draai links** en maak er **30** van.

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
        if (robot.zietZwart(RobotKant.Midden)) {
            robot.rijd(RobotRichting.Vooruit, 30)
            robot.lampjes(RobotKleur.Groen)
        } else if (robot.zietZwart(RobotKant.Links)) {
            robot.rijd(RobotRichting.DraaiLinks, 30)
        } else {
            robot.stop()
            robot.lampjes(RobotKleur.Rood)
        }
    }
})
```

Hij draait een klein beetje, tot het midden de lijn weer ziet. ↩️

## Geel licht

Sleep ``||robot:zet lampjes op rood||`` eronder en kies **geel**.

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
        if (robot.zietZwart(RobotKant.Midden)) {
            robot.rijd(RobotRichting.Vooruit, 30)
            robot.lampjes(RobotKleur.Groen)
        } else if (robot.zietZwart(RobotKant.Links)) {
            robot.rijd(RobotRichting.DraaiLinks, 30)
            robot.lampjes(RobotKleur.Geel)
        } else {
            robot.stop()
            robot.lampjes(RobotKleur.Rood)
        }
    }
})
```

## 🧩 Nu: Bijsturen naar rechts @showdialog

**Wat:** Ziet de rechter sensor de lijn, dan draait de auto een beetje naar rechts, met blauw licht.

**Waarom:** Dan kan hij ook bochten naar rechts volgen.

## De lijn buigt naar rechts

Klik nog een keer op het **plusje**. Sleep ``||robot:lijnsensor links ziet zwart||`` in het nieuwe **anders als** en kies **rechts**.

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
        if (robot.zietZwart(RobotKant.Midden)) {
            robot.rijd(RobotRichting.Vooruit, 30)
            robot.lampjes(RobotKleur.Groen)
        } else if (robot.zietZwart(RobotKant.Links)) {
            robot.rijd(RobotRichting.DraaiLinks, 30)
            robot.lampjes(RobotKleur.Geel)
        } else if (robot.zietZwart(RobotKant.Rechts)) {
        } else {
            robot.stop()
            robot.lampjes(RobotKleur.Rood)
        }
    }
})
```

## Naar rechts sturen

Sleep ``||robot:rijd vooruit met snelheid 50||`` bij het nieuwe **anders als**. Kies **draai rechts** en maak er **30** van.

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
        if (robot.zietZwart(RobotKant.Midden)) {
            robot.rijd(RobotRichting.Vooruit, 30)
            robot.lampjes(RobotKleur.Groen)
        } else if (robot.zietZwart(RobotKant.Links)) {
            robot.rijd(RobotRichting.DraaiLinks, 30)
            robot.lampjes(RobotKleur.Geel)
        } else if (robot.zietZwart(RobotKant.Rechts)) {
            robot.rijd(RobotRichting.DraaiRechts, 30)
        } else {
            robot.stop()
            robot.lampjes(RobotKleur.Rood)
        }
    }
})
```

Hij draait een klein beetje naar rechts, tot het midden de lijn weer ziet. ↪️

## Blauw licht

Sleep ``||robot:zet lampjes op rood||`` eronder en kies **blauw**.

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
        if (robot.zietZwart(RobotKant.Midden)) {
            robot.rijd(RobotRichting.Vooruit, 30)
            robot.lampjes(RobotKleur.Groen)
        } else if (robot.zietZwart(RobotKant.Links)) {
            robot.rijd(RobotRichting.DraaiLinks, 30)
            robot.lampjes(RobotKleur.Geel)
        } else if (robot.zietZwart(RobotKant.Rechts)) {
            robot.rijd(RobotRichting.DraaiRechts, 30)
            robot.lampjes(RobotKleur.Blauw)
        } else {
            robot.stop()
            robot.lampjes(RobotKleur.Rood)
        }
    }
})
```

Nu kun je aan de kleur zien wat hij doet: groen rechtdoor, geel links, blauw rechts, rood kwijt. 🚦

## Volg die lijn!

Download het naar de auto. Zet hem met zijn midden **op de lijn** en druk op **A**. 🛤️

Raakt hij de lijn kwijt in de bochten? Maak de bochten flauwer, of laat hem nog langzamer rijden.

## Klaar! @showdialog

Je robot rijdt helemaal **zelf**! 🌟

🔑 **Geheime code: ZWARTELIJN**. Typ hem op de lessenpagina bij deze les. Dan krijgt de les een vinkje en verdien je badges!

**Uitdagingen:**

1. Maak de snelheid bij **vooruit** hoger. Hoe snel kan hij gaan zonder de lijn kwijt te raken?
2. Plak een lijn in de vorm van een **rondje**. Hoeveel rondjes rijdt hij achter elkaar?
3. Zet een speelgoedje op de lijn. Laat de auto met de **afstandssensor** uit les 26 stoppen als er iets op de lijn staat.

```package
robotauto-nl=github:uitvindlab/microbit/robot
```
