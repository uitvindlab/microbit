# Les 50: Lichtpost

## Welkom! @showdialog

Stuur een geheim bericht met **licht**! Iemand laat een lamp **kort** of **lang** flitsen. Jouw micro:bit ziet de flitsen en maakt er **letters** van. 🔦

Zo deden schepen dat vroeger ook: met een grote lamp en **morse**.

**Dit heb je nodig:**
- je micro:bit en de USB-kabel
- een zaklamp, of de lamp van een telefoon
- een helper die de lamp laat flitsen
- een kamer die een beetje **donker** is (gordijnen dicht)

![Een zaklamp flitst kort en lang naar het scherm van de micro:bit. Kort is een punt, lang is een streep. S is drie punten, O is drie strepen.](https://uitvindlab.nl/microbit/img/lichtpost.png)

## 💡 Wat is morse? @showdialog

**Morse** is een geheimtaal van **korte** en **lange** seintjes. Kort heet een **punt** (·). Lang heet een **streep** (−).

Elke letter heeft zijn eigen rijtje. **S** is ··· en **O** is −−−. Dus **SOS** is: ··· −−− ···. Dat betekent: help!

Vroeger seinden schepen elkaar zo, met een grote lamp in het donker. 🚢

## 💡 De lampjes zien licht @showdialog

De **25 lampjes** van je micro:bit kunnen ook **licht voelen**! Het blok ``||input:lichtniveau||`` geeft een getal: **0** is pikdonker, **255** is heel fel.

**Wat:** Eerst laat je dat getal op het scherm zien.

**Waarom:** Dan weet je welk getal jouw kamer geeft, en welk getal de lamp.

## Een getal laten zien

Sleep ``||basic:toon nummer||`` in ``||basic:de hele tijd||``.

```blocks
basic.forever(function () {
    basic.showNumber(0)
})
```

## Meet het licht

Klik op ``||input:Invoer||`` en sleep ``||input:lichtniveau||`` op de **0**.

```blocks
basic.forever(function () {
    basic.showNumber(input.lightLevel())
})
```

**Wat doet dit blokje?** Het meet hoeveel licht er op de lampjes valt. De micro:bit laat het getal steeds opnieuw zien.

## Probeer het

Linksboven op de micro:bit op het scherm zie je een **zonnetje**. Sleep het geel omhoog en omlaag.

Verandert het getal mee? ☀️

![Het zonnetje linksboven op de micro:bit op het scherm, waarmee je het licht kiest](https://uitvindlab.nl/microbit/img/sim-licht.png)

## Op je echte micro:bit

Sluit je micro:bit aan met de **USB-kabel** en klik op ``|Downloaden|``.

![De paarse knop Downloaden linksonder](https://uitvindlab.nl/microbit/img/downloaden.png)

## Meet: kamer en lamp

Doe de gordijnen dicht en leg de micro:bit met het scherm naar **boven**. Schrijf het getal op: dit is je **donker-getal**.

Laat je helper nu de lamp van **een hand** afstand op het scherm schijnen. Schrijf ook dat getal op: je **lamp-getal**. Vaak is het bijna **255**. 🔦

## 💡 Een drempel kiezen @showdialog

Stel: de kamer gaf **20** en de lamp gaf **250**. Kies een getal **ertussenin**, bijvoorbeeld **150**. Zo'n grens heet een **drempel**.

Boven de drempel? Dan is de lamp **aan**. Eronder? Dan is hij **uit**.

**Wat:** Nu laat je de micro:bit kijken of de lamp aan is.

**Waarom:** Pas als de lamp aangaat, moet hij gaan meten hoe lang de flits duurt.

## Het meetblok weg

Sleep ``||basic:toon nummer||`` (met alles erin) naar de **prullenbak**.

```blocks
basic.forever(function () {
})
```

## Een keuze maken

Klik op ``||logic:Logisch||`` en sleep ``||logic:als dan||`` in ``||basic:de hele tijd||``.

```blocks
basic.forever(function () {
    if (true) {
    }
})
```

## Groter dan

Sleep ``||logic:0 < 0||`` op het woord **waar**. Klik op het **<** en kies **>**.

```blocks
basic.forever(function () {
    if (0 > 0) {
    }
})
```

## Hoeveel licht?

Sleep ``||input:lichtniveau||`` op de **eerste 0**.

```blocks
basic.forever(function () {
    if (input.lightLevel() > 0) {
    }
})
```

## Jouw drempel

Typ op de **tweede 0** jouw drempel, bijvoorbeeld **150**.

```blocks
basic.forever(function () {
    if (input.lightLevel() > 150) {
    }
})
```

**Wat staat er nu?** _Als het licht feller is dan 150..._ Dus: als de lamp aan is.

## 💡 Een stopwatch in je micro:bit @showdialog

In je micro:bit loopt een **stopwatch**. Hij begint te tellen als je micro:bit aangaat, in **milliseconden**. 1000 milliseconden is **1 seconde**.

Het blok ``||input:looptijd (ms)||`` vertelt hoe ver de stopwatch nu is.

**Wat:** Gaat de lamp aan? Dan schrijf je op hoe laat het is.

**Waarom:** Gaat de lamp straks uit, dan reken je uit hoe **lang** de flits was.

## Maak een variabele

Klik op ``||variables:Variabelen||`` en dan op **Maak een variabele...** Typ **start** en klik op **OK**.

```blocks
let start = 0
basic.forever(function () {
    if (input.lightLevel() > 150) {
    }
})
```

**Weet je nog?** Een variabele is een **doosje** met een naam erop. Hier bewaar je de tijd in.

## Onthoud de tijd

Sleep ``||variables:stel start in op 0||`` in het **dan**-gat.

```blocks
let start = 0
basic.forever(function () {
    if (input.lightLevel() > 150) {
        start = 0
    }
})
```

## De stopwatch

Klik op ``||input:Invoer||`` en dan op **meer**. Sleep ``||input:looptijd (ms)||`` op de **0**.

```blocks
let start = 0
basic.forever(function () {
    if (input.lightLevel() > 150) {
        start = input.runningTime()
    }
})
```

**Wat doet dit?** Op het moment dat de lamp aangaat, stopt de micro:bit de tijd in het doosje **start**.

## 💡 Wachten zolang het licht is @showdialog

Nu moet de micro:bit **wachten** tot de lamp weer uitgaat. Dat doe je met ``||loops:terwijl||``.

Het is net als: _terwijl het regent, blijf je binnen_. Stopt de regen? Dan ga je naar buiten.

Hier: _terwijl de lamp aan is, wacht even_. Gaat de lamp uit? Dan gaat de micro:bit verder.

## Terwijl

Klik op ``||loops:Lussen||`` en sleep ``||loops:terwijl||`` onder ``||variables:stel start in op||``.

```blocks
let start = 0
basic.forever(function () {
    if (input.lightLevel() > 150) {
        start = input.runningTime()
        while (false) {
        }
    }
})
```

## Zolang het licht is

Klik met de **rechtermuisknop** op ``||logic:lichtniveau > 150||`` in je als-blok en kies **Dupliceren**. Sleep de kopie op het vakje van ``||loops:terwijl||``.

```blocks
let start = 0
basic.forever(function () {
    if (input.lightLevel() > 150) {
        start = input.runningTime()
        while (input.lightLevel() > 150) {
        }
    }
})
```

## Even wachten

Sleep ``||basic:pauzeer (ms)||`` **in** de terwijl-lus en typ **10**.

```blocks
let start = 0
basic.forever(function () {
    if (input.lightLevel() > 150) {
        start = input.runningTime()
        while (input.lightLevel() > 150) {
            basic.pause(10)
        }
    }
})
```

**Waarom?** Zo kijkt de micro:bit elke **10 milliseconden** opnieuw. Dat is honderd keer per seconde: snel genoeg voor elke flits.

## 🧩 Nu: hoe lang was de flits? @showdialog

**Wat:** Je rekent uit: de tijd **nu** min de tijd van **start**. Dat getal laat je zien.

**Waarom:** Zo zie je hoe lang jouw korte en lange flitsen echt zijn.

## Nog een doosje

Maak een variabele **duur**. Sleep ``||variables:stel duur in op 0||`` **onder** de terwijl-lus (niet erin).

```blocks
let start = 0
let duur = 0
basic.forever(function () {
    if (input.lightLevel() > 150) {
        start = input.runningTime()
        while (input.lightLevel() > 150) {
            basic.pause(10)
        }
        duur = 0
    }
})
```

## Min

Klik op ``||math:Rekenen||`` en sleep ``||math:0 - 0||`` op de **0** van ``||variables:stel duur in op||``.

```blocks
let start = 0
let duur = 0
basic.forever(function () {
    if (input.lightLevel() > 150) {
        start = input.runningTime()
        while (input.lightLevel() > 150) {
            basic.pause(10)
        }
        duur = 0 - 0
    }
})
```

## De tijd nu

Sleep ``||input:looptijd (ms)||`` op de **eerste 0**.

```blocks
let start = 0
let duur = 0
basic.forever(function () {
    if (input.lightLevel() > 150) {
        start = input.runningTime()
        while (input.lightLevel() > 150) {
            basic.pause(10)
        }
        duur = input.runningTime() - 0
    }
})
```

## Min de start

Sleep ``||variables:start||`` op de **tweede 0**.

```blocks
let start = 0
let duur = 0
basic.forever(function () {
    if (input.lightLevel() > 150) {
        start = input.runningTime()
        while (input.lightLevel() > 150) {
            basic.pause(10)
        }
        duur = input.runningTime() - start
    }
})
```

**Wat staat er nu?** Stel: de lamp ging aan op **5000** en uit op **5300**. Dan is de duur 5300 - 5000 = **300** milliseconden.

## Laat de duur zien

Sleep ``||basic:toon nummer||`` onder ``||variables:stel duur in op||``. Sleep ``||variables:duur||`` op de **0**.

```blocks
let start = 0
let duur = 0
basic.forever(function () {
    if (input.lightLevel() > 150) {
        start = input.runningTime()
        while (input.lightLevel() > 150) {
            basic.pause(10)
        }
        duur = input.runningTime() - start
        basic.showNumber(duur)
    }
})
```

## Probeer het

Sleep het zonnetje eerst helemaal **omlaag**. Sleep het dan **omhoog**, tel tot **twee**, en sleep het weer omlaag.

Zie je een getal rond de **2000**? Dat is 2 seconden! ⏱️

## Meet je flitsen

Klik op ``|Downloaden|``. Laat je helper de lamp **kort** laten flitsen: aan en meteen weer uit. Schrijf het getal op.

Laat hem daarna **lang** flitsen: tel rustig tot drie. Schrijf ook dat getal op.

## 💡 Kort of lang? @showdialog

Stel: kort gaf **250** en lang gaf **1200**. Kies weer een grens ertussenin, bijvoorbeeld **500**.

Korter dan 500? Dan is het een **punt**. Langer? Dan is het een **streep**.

**Wat:** In plaats van het getal laat je een puntje of een streepje zien.

**Waarom:** Zo kun je morse lezen!

## Punt of streep

Sleep ``||basic:toon nummer||`` naar de **prullenbak**. Sleep op die plek ``||logic:als dan anders||``, onder ``||variables:stel duur in op||``.

```blocks
let start = 0
let duur = 0
basic.forever(function () {
    if (input.lightLevel() > 150) {
        start = input.runningTime()
        while (input.lightLevel() > 150) {
            basic.pause(10)
        }
        duur = input.runningTime() - start
        if (true) {
        } else {
        }
    }
})
```

## Korter dan

Sleep ``||logic:0 < 0||`` op het woord **waar**. Sleep ``||variables:duur||`` op de **eerste 0**.

```blocks
let start = 0
let duur = 0
basic.forever(function () {
    if (input.lightLevel() > 150) {
        start = input.runningTime()
        while (input.lightLevel() > 150) {
            basic.pause(10)
        }
        duur = input.runningTime() - start
        if (duur < 0) {
        } else {
        }
    }
})
```

## Jouw grens

Typ op de **tweede 0** jouw grens, bijvoorbeeld **500**.

```blocks
let start = 0
let duur = 0
basic.forever(function () {
    if (input.lightLevel() > 150) {
        start = input.runningTime()
        while (input.lightLevel() > 150) {
            basic.pause(10)
        }
        duur = input.runningTime() - start
        if (duur < 500) {
        } else {
        }
    }
})
```

## Een punt

Sleep ``||basic:toon lichtjes||`` in het **dan**-gat. Klik alleen het lampje in het **midden** aan.

```blocks
let start = 0
let duur = 0
basic.forever(function () {
    if (input.lightLevel() > 150) {
        start = input.runningTime()
        while (input.lightLevel() > 150) {
            basic.pause(10)
        }
        duur = input.runningTime() - start
        if (duur < 500) {
            basic.showLeds(`
                . . . . .
                . . . . .
                . . # . .
                . . . . .
                . . . . .
                `)
        } else {
        }
    }
})
```

## Een streep

Sleep nog een ``||basic:toon lichtjes||`` in het **anders**-gat. Klik de hele **middelste rij** aan.

```blocks
let start = 0
let duur = 0
basic.forever(function () {
    if (input.lightLevel() > 150) {
        start = input.runningTime()
        while (input.lightLevel() > 150) {
            basic.pause(10)
        }
        duur = input.runningTime() - start
        if (duur < 500) {
            basic.showLeds(`
                . . . . .
                . . . . .
                . . # . .
                . . . . .
                . . . . .
                `)
        } else {
            basic.showLeds(`
                . . . . .
                . . . . .
                # # # # #
                . . . . .
                . . . . .
                `)
        }
    }
})
```

## Probeer het

Sleep het zonnetje **snel** omhoog en **meteen** weer omlaag. Zie je een **punt**?

Sleep het nu omhoog, tel tot twee, en weer omlaag. Komt er een **streep**? ➖

## 💡 Een briefje met puntjes @showdialog

Een letter bestaat uit een paar punten en strepen achter elkaar. De micro:bit moet ze dus **onthouden**.

Daarvoor maak je een doosje **code** met **tekst** erin, net een briefje. Bij elke punt schrijft hij er een **.** bij, bij elke streep een **-**.

**Wat:** Na drie korte flitsen staat er op het briefje: **...**

**Waarom:** Zo kan de micro:bit straks zien welke letter het is.

## Een leeg briefje

Maak een variabele **code**. Sleep ``||variables:stel code in op 0||`` in ``||basic:bij opstarten||``.

```blocks
let start = 0
let duur = 0
let code = 0
basic.forever(function () {
    if (input.lightLevel() > 150) {
        start = input.runningTime()
        while (input.lightLevel() > 150) {
            basic.pause(10)
        }
        duur = input.runningTime() - start
        if (duur < 500) {
            basic.showLeds(`
                . . . . .
                . . . . .
                . . # . .
                . . . . .
                . . . . .
                `)
        } else {
            basic.showLeds(`
                . . . . .
                . . . . .
                # # # # #
                . . . . .
                . . . . .
                `)
        }
    }
})
```

## Tekst in plaats van een getal

Klik op **Geavanceerd** en dan op ``||text:Tekst||``. Sleep het eerste blokje (met twee **aanhalingstekens**) op de **0** van ``||variables:stel code in op||``. Laat het **leeg**.

```blocks
let start = 0
let duur = 0
let code = ""
basic.forever(function () {
    if (input.lightLevel() > 150) {
        start = input.runningTime()
        while (input.lightLevel() > 150) {
            basic.pause(10)
        }
        duur = input.runningTime() - start
        if (duur < 500) {
            basic.showLeds(`
                . . . . .
                . . . . .
                . . # . .
                . . . . .
                . . . . .
                `)
        } else {
            basic.showLeds(`
                . . . . .
                . . . . .
                # # # # #
                . . . . .
                . . . . .
                `)
        }
    }
})
```

**Wat doet dit?** Bij het begin is het briefje nog **leeg**.

## Schrijf een punt

Sleep ``||variables:stel code in op||`` onder de **punt**. Sleep uit ``||text:Tekst||`` het blok ``||text:voeg samen||`` op de lege tekst.

```blocks
let start = 0
let duur = 0
let code = ""
basic.forever(function () {
    if (input.lightLevel() > 150) {
        start = input.runningTime()
        while (input.lightLevel() > 150) {
            basic.pause(10)
        }
        duur = input.runningTime() - start
        if (duur < 500) {
            basic.showLeds(`
                . . . . .
                . . . . .
                . . # . .
                . . . . .
                . . . . .
                `)
            code = "Hello" + "World"
        } else {
            basic.showLeds(`
                . . . . .
                . . . . .
                # # # # #
                . . . . .
                . . . . .
                `)
        }
    }
})
```

## Wat er al stond

Sleep ``||variables:code||`` op het **eerste** vakje van ``||text:voeg samen||``.

```blocks
let start = 0
let duur = 0
let code = ""
basic.forever(function () {
    if (input.lightLevel() > 150) {
        start = input.runningTime()
        while (input.lightLevel() > 150) {
            basic.pause(10)
        }
        duur = input.runningTime() - start
        if (duur < 500) {
            basic.showLeds(`
                . . . . .
                . . . . .
                . . # . .
                . . . . .
                . . . . .
                `)
            code = code + "World"
        } else {
            basic.showLeds(`
                . . . . .
                . . . . .
                # # # # #
                . . . . .
                . . . . .
                `)
        }
    }
})
```

## Plus een punt

Typ in het **tweede** vakje een **punt**: **.**

```blocks
let start = 0
let duur = 0
let code = ""
basic.forever(function () {
    if (input.lightLevel() > 150) {
        start = input.runningTime()
        while (input.lightLevel() > 150) {
            basic.pause(10)
        }
        duur = input.runningTime() - start
        if (duur < 500) {
            basic.showLeds(`
                . . . . .
                . . . . .
                . . # . .
                . . . . .
                . . . . .
                `)
            code = code + "."
        } else {
            basic.showLeds(`
                . . . . .
                . . . . .
                # # # # #
                . . . . .
                . . . . .
                `)
        }
    }
})
```

**Wat staat er nu?** _Het nieuwe briefje is het oude briefje met een punt erachter._ Stond er **..**? Dan staat er nu **...**

## Schrijf een streep

Klik met de **rechtermuisknop** op ``||variables:stel code in op||`` en kies **Dupliceren**. Sleep de kopie onder de **streep** en typ een **-** in plaats van de punt.

```blocks
let start = 0
let duur = 0
let code = ""
basic.forever(function () {
    if (input.lightLevel() > 150) {
        start = input.runningTime()
        while (input.lightLevel() > 150) {
            basic.pause(10)
        }
        duur = input.runningTime() - start
        if (duur < 500) {
            basic.showLeds(`
                . . . . .
                . . . . .
                . . # . .
                . . . . .
                . . . . .
                `)
            code = code + "."
        } else {
            basic.showLeds(`
                . . . . .
                . . . . .
                # # # # #
                . . . . .
                . . . . .
                `)
            code = code + "-"
        }
    }
})
```

## 🧩 Nu: knop B leest de letter @showdialog

**Wat:** Is de letter klaar? Dan druk je op **B**. De micro:bit kijkt op het briefje: **...** is een **S**, **---** is een **O**. Iets anders? Dan een **?**

**Waarom:** Zo wordt jouw lichtpost echte letters!

## Knop B

Klik op ``||input:Invoer||`` en sleep ``||input:wanneer knop A wordt ingedrukt||`` op een lege plek. Kies **B**.

```blocks
let start = 0
let duur = 0
let code = ""
input.onButtonPressed(Button.B, function () {
})
basic.forever(function () {
    if (input.lightLevel() > 150) {
        start = input.runningTime()
        while (input.lightLevel() > 150) {
            basic.pause(10)
        }
        duur = input.runningTime() - start
        if (duur < 500) {
            basic.showLeds(`
                . . . . .
                . . . . .
                . . # . .
                . . . . .
                . . . . .
                `)
            code = code + "."
        } else {
            basic.showLeds(`
                . . . . .
                . . . . .
                # # # # #
                . . . . .
                . . . . .
                `)
            code = code + "-"
        }
    }
})
```

## Welke letter?

Sleep ``||logic:als dan anders||`` in ``||input:wanneer knop B wordt ingedrukt||``. Klik op het **plusje** onderaan: er komt een **anders als** bij.

```blocks
let start = 0
let duur = 0
let code = ""
input.onButtonPressed(Button.B, function () {
    if (true) {
    } else if (false) {
    } else {
    }
})
basic.forever(function () {
    if (input.lightLevel() > 150) {
        start = input.runningTime()
        while (input.lightLevel() > 150) {
            basic.pause(10)
        }
        duur = input.runningTime() - start
        if (duur < 500) {
            basic.showLeds(`
                . . . . .
                . . . . .
                . . # . .
                . . . . .
                . . . . .
                `)
            code = code + "."
        } else {
            basic.showLeds(`
                . . . . .
                . . . . .
                # # # # #
                . . . . .
                . . . . .
                `)
            code = code + "-"
        }
    }
})
```

## Is het een S?

Sleep ``||logic:0 = 0||`` op het woord **waar**.

```blocks
let start = 0
let duur = 0
let code = ""
input.onButtonPressed(Button.B, function () {
    if (0 == 0) {
    } else if (false) {
    } else {
    }
})
basic.forever(function () {
    if (input.lightLevel() > 150) {
        start = input.runningTime()
        while (input.lightLevel() > 150) {
            basic.pause(10)
        }
        duur = input.runningTime() - start
        if (duur < 500) {
            basic.showLeds(`
                . . . . .
                . . . . .
                . . # . .
                . . . . .
                . . . . .
                `)
            code = code + "."
        } else {
            basic.showLeds(`
                . . . . .
                . . . . .
                # # # # #
                . . . . .
                . . . . .
                `)
            code = code + "-"
        }
    }
})
```

## Het briefje lezen

Sleep ``||variables:code||`` op de **eerste 0**. Sleep uit ``||text:Tekst||`` het blokje met de **aanhalingstekens** op de **tweede 0**.

```blocks
let start = 0
let duur = 0
let code = ""
input.onButtonPressed(Button.B, function () {
    if (code == "") {
    } else if (false) {
    } else {
    }
})
basic.forever(function () {
    if (input.lightLevel() > 150) {
        start = input.runningTime()
        while (input.lightLevel() > 150) {
            basic.pause(10)
        }
        duur = input.runningTime() - start
        if (duur < 500) {
            basic.showLeds(`
                . . . . .
                . . . . .
                . . # . .
                . . . . .
                . . . . .
                `)
            code = code + "."
        } else {
            basic.showLeds(`
                . . . . .
                . . . . .
                # # # # #
                . . . . .
                . . . . .
                `)
            code = code + "-"
        }
    }
})
```

## Drie punten

Typ in het tekstblokje **...** (drie punten).

```blocks
let start = 0
let duur = 0
let code = ""
input.onButtonPressed(Button.B, function () {
    if (code == "...") {
    } else if (false) {
    } else {
    }
})
basic.forever(function () {
    if (input.lightLevel() > 150) {
        start = input.runningTime()
        while (input.lightLevel() > 150) {
            basic.pause(10)
        }
        duur = input.runningTime() - start
        if (duur < 500) {
            basic.showLeds(`
                . . . . .
                . . . . .
                . . # . .
                . . . . .
                . . . . .
                `)
            code = code + "."
        } else {
            basic.showLeds(`
                . . . . .
                . . . . .
                # # # # #
                . . . . .
                . . . . .
                `)
            code = code + "-"
        }
    }
})
```

## Toon de S

Sleep ``||basic:toon tekens||`` in het **eerste** gat. Typ **S**.

```blocks
let start = 0
let duur = 0
let code = ""
input.onButtonPressed(Button.B, function () {
    if (code == "...") {
        basic.showString("S")
    } else if (false) {
    } else {
    }
})
basic.forever(function () {
    if (input.lightLevel() > 150) {
        start = input.runningTime()
        while (input.lightLevel() > 150) {
            basic.pause(10)
        }
        duur = input.runningTime() - start
        if (duur < 500) {
            basic.showLeds(`
                . . . . .
                . . . . .
                . . # . .
                . . . . .
                . . . . .
                `)
            code = code + "."
        } else {
            basic.showLeds(`
                . . . . .
                . . . . .
                # # # # #
                . . . . .
                . . . . .
                `)
            code = code + "-"
        }
    }
})
```

## Is het een O?

**Dupliceer** ``||logic:code = "..."||`` en sleep de kopie op **onwaar** bij **anders als**. Typ **---** (drie strepen) in plaats van de punten.

```blocks
let start = 0
let duur = 0
let code = ""
input.onButtonPressed(Button.B, function () {
    if (code == "...") {
        basic.showString("S")
    } else if (code == "---") {
    } else {
    }
})
basic.forever(function () {
    if (input.lightLevel() > 150) {
        start = input.runningTime()
        while (input.lightLevel() > 150) {
            basic.pause(10)
        }
        duur = input.runningTime() - start
        if (duur < 500) {
            basic.showLeds(`
                . . . . .
                . . . . .
                . . # . .
                . . . . .
                . . . . .
                `)
            code = code + "."
        } else {
            basic.showLeds(`
                . . . . .
                . . . . .
                # # # # #
                . . . . .
                . . . . .
                `)
            code = code + "-"
        }
    }
})
```

## Toon de O

Sleep ``||basic:toon tekens||`` in het **tweede** gat. Typ **O**.

```blocks
let start = 0
let duur = 0
let code = ""
input.onButtonPressed(Button.B, function () {
    if (code == "...") {
        basic.showString("S")
    } else if (code == "---") {
        basic.showString("O")
    } else {
    }
})
basic.forever(function () {
    if (input.lightLevel() > 150) {
        start = input.runningTime()
        while (input.lightLevel() > 150) {
            basic.pause(10)
        }
        duur = input.runningTime() - start
        if (duur < 500) {
            basic.showLeds(`
                . . . . .
                . . . . .
                . . # . .
                . . . . .
                . . . . .
                `)
            code = code + "."
        } else {
            basic.showLeds(`
                . . . . .
                . . . . .
                # # # # #
                . . . . .
                . . . . .
                `)
            code = code + "-"
        }
    }
})
```

## Iets anders

Sleep ``||basic:toon tekens||`` in het **anders**-gat. Typ een **?**

```blocks
let start = 0
let duur = 0
let code = ""
input.onButtonPressed(Button.B, function () {
    if (code == "...") {
        basic.showString("S")
    } else if (code == "---") {
        basic.showString("O")
    } else {
        basic.showString("?")
    }
})
basic.forever(function () {
    if (input.lightLevel() > 150) {
        start = input.runningTime()
        while (input.lightLevel() > 150) {
            basic.pause(10)
        }
        duur = input.runningTime() - start
        if (duur < 500) {
            basic.showLeds(`
                . . . . .
                . . . . .
                . . # . .
                . . . . .
                . . . . .
                `)
            code = code + "."
        } else {
            basic.showLeds(`
                . . . . .
                . . . . .
                # # # # #
                . . . . .
                . . . . .
                `)
            code = code + "-"
        }
    }
})
```

## Een nieuw briefje

**Dupliceer** ``||variables:stel code in op ""||`` uit ``||basic:bij opstarten||``. Sleep de kopie helemaal **onderaan** in ``||input:wanneer knop B wordt ingedrukt||``, onder het als-blok.

```blocks
let start = 0
let duur = 0
let code = ""
input.onButtonPressed(Button.B, function () {
    if (code == "...") {
        basic.showString("S")
    } else if (code == "---") {
        basic.showString("O")
    } else {
        basic.showString("?")
    }
    code = ""
})
basic.forever(function () {
    if (input.lightLevel() > 150) {
        start = input.runningTime()
        while (input.lightLevel() > 150) {
            basic.pause(10)
        }
        duur = input.runningTime() - start
        if (duur < 500) {
            basic.showLeds(`
                . . . . .
                . . . . .
                . . # . .
                . . . . .
                . . . . .
                `)
            code = code + "."
        } else {
            basic.showLeds(`
                . . . . .
                . . . . .
                # # # # #
                . . . . .
                . . . . .
                `)
            code = code + "-"
        }
    }
})
```

**Waarom?** Na elke letter gooi je het briefje weg. Zo begint de volgende letter weer leeg.

## Probeer het

Zet het zonnetje omlaag. Maak **drie korte** flitsen met het zonnetje en klik dan op **B**. Zie je een **S**?

Maak nu **drie lange** flitsen en klik op **B**. Komt er een **O**? 🎉

## 💡 Licht in het internet @showdialog

Jouw lichtpost lijkt op het **internet**! Onder de grond liggen **glasvezelkabels**: draden van heel dun glas.

Daar flitst licht doorheen, **miljarden** keren per seconde. Aan en uit, net als jouw lamp. Zo reizen filmpjes en spelletjes naar je huis. 🌍

Jouw micro:bit doet hetzelfde, alleen veel langzamer.

## Stuur SOS!

Klik op ``|Downloaden|``. Je helper flitst: **kort, kort, kort**. Wacht na elke flits **even**, tot je de punt ziet. Druk op **B**.

Dan **lang, lang, lang**, en **B**. Dan weer drie keer kort, en **B**. Lees je **S O S**? 🔦

**Komt er een ?** Kijk of de grens van 500 goed past bij jullie flitsen. Of maak de kamer donkerder.

## Klaar! @showdialog

Super! Je hebt een **lichtpost** gemaakt. Je micro:bit leest morse met zijn lampjes. Echte seiners zouden trots zijn! 🌟

🔑 **Geheime code: VUURTOREN**. Typ hem op de lessenpagina bij deze les. Dan krijgt de les een vinkje en verdien je badges!

**Uitdagingen:**

1. Laat bij elke punt een **kort** piepje horen en bij elke streep een **lang** piepje, net als echte morse.
2. Leer de micro:bit meer letters met extra **anders als**-stukjes: **E** is **.**, **T** is **-**, **A** is **.-** en **N** is **-.**
3. Lastig: heb je **twee** micro:bits? Maak er één een lamp: zolang je knop **A** indrukt, gaan **alle** lampjes aan. Houd de schermen tegen elkaar. De lampjes zijn zwakker dan een zaklamp, dus meet opnieuw en kies een **lagere** drempel.
