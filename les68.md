# Les 68: Codeslot

## Welkom! @showdialog

Je maakt een **codeslot**, net als op een kluis! 🔒 Alleen wie de **geheime code** kent, krijgt het slot open.

De code is een rijtje knoppen, bijvoorbeeld **A A B A**. Bij elke druk zie je een **stipje**. Klopt de code? Dan gaat het **slot open** en hoor je een melodie. Drie keer fout? Dan gaat het **alarm** af en zit het slot even **op slot**!

**Dit heb je nodig:** je micro:bit en de USB-kabel. Een **batterijpakje** is handig. Wil je de uitdaging met een echt kluisje doen? Dan heb je de **servo** uit les 41 nodig en een doosje.

## 💡 Hoe werkt een codeslot? @showdialog

Een fietsslot met cijfers, een kluis, de pincode van een bankpas: allemaal **codesloten**. Alleen wie de code kent, kan erin. 🔐

De **volgorde** is belangrijk. **A A B A** is iets anders dan **A B A A**!

Hoeveel codes kun je maken met 4 keer A of B? Elke druk heeft **2** keuzes: 2 × 2 × 2 × 2 = **16** codes. Een dief kan die makkelijk allemaal proberen. Daarom gaat jouw slot na **3** foute pogingen even **op slot**. Een bankpas doet dat ook!

## 💡 Wat is een lijst? @showdialog

Een variabele is één doosje. Een **lijst** is een **treintje** van doosjes achter elkaar. 🚂

Elke wagon heeft een **nummer**. Let op: de eerste wagon is nummer **0**, niet 1! Programmeurs tellen altijd vanaf 0.

Jouw geheime code wordt een lijst: wagon 0 is **A**, wagon 1 is **A**, wagon 2 is **B** en wagon 3 is **A**. In MakeCode vind je lijsten bij ``||arrays:Matrices||`` onder **Geavanceerd**.

**Wat:** Je maakt de lijst **code**. **Waarom:** Zo onthoudt de micro:bit het geheim.

## Een lijst maken

Klik op **Geavanceerd** en dan op ``||arrays:Matrices||``. Sleep ``||arrays:stel tekstlijst in op lijst van||`` in ``||basic:bij opstarten||``.

```blocks
let tekstlijst = ["a", "b", "c"]
```

## Noem hem code

Klik op het pijltje bij **tekstlijst** en kies **Hernoem variabele...** Typ **code** en klik op **Ok**.

```blocks
let code = ["a", "b", "c"]
```

## Een vierde wagon

Klik op het **plusje** (+) in het lijst-blok. Nu zijn er vier plekjes.

```blocks
let code = ["a", "b", "c", ""]
```

**Waarom vier?** Jouw code wordt 4 keer drukken.

## Jouw geheime code

Typ in de vier plekjes: **A**, **A**, **B**, **A**. Gebruik **hoofdletters**!

```blocks
let code = ["A", "A", "B", "A"]
```

**Tip:** straks mag je een eigen code kiezen. Eerst testen met deze.

## 🧩 Nu: Knoppen onthouden @showdialog

**Wat:** Je maakt een tweede lijst: **invoer**. Die is eerst **leeg**. Bij elke druk komt er een wagon bij, met **A** of **B**.

**Waarom:** Zo onthoudt de micro:bit wat jij hebt ingedrukt. Straks vergelijkt hij **invoer** met **code**.

## Een lege lijst

Maak een variabele **invoer**. Sleep ``||variables:stel invoer in op 0||`` in ``||basic:bij opstarten||``, onder de code.

```blocks
let code = ["A", "A", "B", "A"]
let invoer = 0
```

## Leeg maken

Sleep ``||arrays:lege lijst||`` uit ``||arrays:Matrices||`` op de **0**.

```blocks
let invoer: string[] = []
let code = ["A", "A", "B", "A"]
invoer = []
```

**Wat doet dit blokje?** Het maakt een treintje **zonder** wagons. Daar komen de knoppen in.

## Knop A

Sleep ``||input:wanneer knop A wordt ingedrukt||`` naar het werkveld.

```blocks
let invoer: string[] = []
let code = ["A", "A", "B", "A"]
invoer = []
input.onButtonPressed(Button.A, function () {
})
```

## Een wagon erbij

Klik op ``||arrays:Matrices||`` en sleep ``||arrays:voeg waarde toe aan einde||`` in het knop-A-blok. Kies **invoer**.

```blocks
let invoer: string[] = []
let code = ["A", "A", "B", "A"]
invoer = []
input.onButtonPressed(Button.A, function () {
    invoer.push("")
})
```

**Wat doet dit blokje?** Het hangt achteraan een **nieuwe wagon** aan het treintje.

## Een A

Sleep het blok ``||text:" "||`` uit ``||text:Tekst||`` (onder **Geavanceerd**) op de lege plek. Typ een **A**.

```blocks
let invoer: string[] = []
let code = ["A", "A", "B", "A"]
invoer = []
input.onButtonPressed(Button.A, function () {
    invoer.push("A")
})
```

## 💡 Stipjes tellen @showdialog

Je wilt zien **hoe vaak** je al hebt gedrukt, maar niet **wat**. Anders kan iemand over je schouder meekijken! 👀

Daarom zet je bij elke druk een **stipje** in de middelste rij. Het eerste stipje op **x 0**, het tweede op **x 1**, enzovoort.

Het blok ``||arrays:lengte van matrix||`` zegt hoeveel wagons er zijn. Na de eerste druk is dat **1**. Min 1 is **0**: precies de plek voor het eerste stipje!

## Een stipje

Klik op ``||led:Led||`` en sleep ``||led:teken x 0 y 0||`` onder de nieuwe wagon.

```blocks
let invoer: string[] = []
let code = ["A", "A", "B", "A"]
invoer = []
input.onButtonPressed(Button.A, function () {
    invoer.push("A")
    led.plot(0, 0)
})
```

## Middelste rij

Typ bij **y** een **2**.

```blocks
let invoer: string[] = []
let code = ["A", "A", "B", "A"]
invoer = []
input.onButtonPressed(Button.A, function () {
    invoer.push("A")
    led.plot(0, 2)
})
```

## Min

Sleep ``||math:0 - 0||`` uit ``||math:Rekenen||`` op de **x**.

```blocks
let invoer: string[] = []
let code = ["A", "A", "B", "A"]
invoer = []
input.onButtonPressed(Button.A, function () {
    invoer.push("A")
    led.plot(0 - 0, 2)
})
```

## Hoe lang is de trein?

Sleep ``||arrays:lengte van matrix||`` op de **eerste 0**. Kies **invoer**.

```blocks
let invoer: string[] = []
let code = ["A", "A", "B", "A"]
invoer = []
input.onButtonPressed(Button.A, function () {
    invoer.push("A")
    led.plot(invoer.length - 0, 2)
})
```

## Min 1

Typ op de **tweede 0** een **1**.

```blocks
let invoer: string[] = []
let code = ["A", "A", "B", "A"]
invoer = []
input.onButtonPressed(Button.A, function () {
    invoer.push("A")
    led.plot(invoer.length - 1, 2)
})
```

**Wat staat er nu?** _Teken een stipje op x = lengte min 1, y = 2._

## Probeer het

Klik een paar keer op **A** op de micro:bit op het scherm. Komt er bij elke klik een stipje bij, van links naar rechts? ⚫⚫⚫

## Knop B

Klik met de **rechtermuisknop** op het knop-A-blok en kies **Dupliceren**. Kies in de kopie knop **B**.

```blocks
let invoer: string[] = []
let code = ["A", "A", "B", "A"]
invoer = []
input.onButtonPressed(Button.A, function () {
    invoer.push("A")
    led.plot(invoer.length - 1, 2)
})
input.onButtonPressed(Button.B, function () {
    invoer.push("A")
    led.plot(invoer.length - 1, 2)
})
```

Het blok wordt grijs zolang er twee keer **knop A** staat. Na het kiezen van **B** is het weer goed.

## Een B

Verander in het knop-B-blok de tekst **A** in een **B**.

```blocks
let invoer: string[] = []
let code = ["A", "A", "B", "A"]
invoer = []
input.onButtonPressed(Button.A, function () {
    invoer.push("A")
    led.plot(invoer.length - 1, 2)
})
input.onButtonPressed(Button.B, function () {
    invoer.push("B")
    led.plot(invoer.length - 1, 2)
})
```

## 💡 Kraal voor kraal vergelijken @showdialog

Heb je **4** keer gedrukt? Dan gaat de micro:bit **vergelijken**. Hij legt de twee treintjes naast elkaar. 🚂🚂

Wagon 0 met wagon 0. Wagon 1 met wagon 1. Enzovoort. Is er **één** wagon anders? Dan is de code **fout**.

Net als de juf die je dictee nakijkt: ze begint met _goed_, en zet een streep zodra ze een fout vindt.

**Wat:** Je laat de micro:bit wachten tot er 4 wagons zijn. **Waarom:** Pas dan is de code compleet.

## Vier keer gedrukt?

Klik op ``||logic:Logisch||`` en sleep ``||logic:als dan||`` in ``||basic:de hele tijd||``.

```blocks
let invoer: string[] = []
let code = ["A", "A", "B", "A"]
invoer = []
input.onButtonPressed(Button.A, function () {
    invoer.push("A")
    led.plot(invoer.length - 1, 2)
})
input.onButtonPressed(Button.B, function () {
    invoer.push("B")
    led.plot(invoer.length - 1, 2)
})
basic.forever(function () {
    if (true) {
    }
})
```

## Is gelijk aan

Sleep ``||logic:0 = 0||`` op het woord **waar**.

```blocks
let invoer: string[] = []
let code = ["A", "A", "B", "A"]
invoer = []
input.onButtonPressed(Button.A, function () {
    invoer.push("A")
    led.plot(invoer.length - 1, 2)
})
input.onButtonPressed(Button.B, function () {
    invoer.push("B")
    led.plot(invoer.length - 1, 2)
})
basic.forever(function () {
    if (0 == 0) {
    }
})
```

## De lengte

Sleep ``||arrays:lengte van matrix||`` op de **eerste 0**. Kies **invoer**.

```blocks
let invoer: string[] = []
let code = ["A", "A", "B", "A"]
invoer = []
input.onButtonPressed(Button.A, function () {
    invoer.push("A")
    led.plot(invoer.length - 1, 2)
})
input.onButtonPressed(Button.B, function () {
    invoer.push("B")
    led.plot(invoer.length - 1, 2)
})
basic.forever(function () {
    if (invoer.length == 0) {
    }
})
```

## Vier

Typ op de **tweede 0** een **4**.

```blocks
let invoer: string[] = []
let code = ["A", "A", "B", "A"]
invoer = []
input.onButtonPressed(Button.A, function () {
    invoer.push("A")
    led.plot(invoer.length - 1, 2)
})
input.onButtonPressed(Button.B, function () {
    invoer.push("B")
    led.plot(invoer.length - 1, 2)
})
basic.forever(function () {
    if (invoer.length == 4) {
    }
})
```

## Even kijken

Sleep ``||basic:pauzeer (ms) 100||`` in het **als**-blok en typ **500**.

```blocks
let invoer: string[] = []
let code = ["A", "A", "B", "A"]
invoer = []
input.onButtonPressed(Button.A, function () {
    invoer.push("A")
    led.plot(invoer.length - 1, 2)
})
input.onButtonPressed(Button.B, function () {
    invoer.push("B")
    led.plot(invoer.length - 1, 2)
})
basic.forever(function () {
    if (invoer.length == 4) {
        basic.pause(500)
    }
})
```

**Waarom?** Zo zie je het vierde stipje nog even, voordat het antwoord komt.

## Eerst: goed

Maak een variabele **goed**. Sleep ``||variables:stel goed in op 0||`` onder de pauze.

```blocks
let invoer: string[] = []
let code = ["A", "A", "B", "A"]
invoer = []
let goed = 0
input.onButtonPressed(Button.A, function () {
    invoer.push("A")
    led.plot(invoer.length - 1, 2)
})
input.onButtonPressed(Button.B, function () {
    invoer.push("B")
    led.plot(invoer.length - 1, 2)
})
basic.forever(function () {
    if (invoer.length == 4) {
        basic.pause(500)
        goed = 0
    }
})
```

## Waar

Sleep ``||logic:waar||`` uit ``||logic:Logisch||`` op de **0**.

```blocks
let invoer: string[] = []
let code = ["A", "A", "B", "A"]
invoer = []
let goed = false
input.onButtonPressed(Button.A, function () {
    invoer.push("A")
    led.plot(invoer.length - 1, 2)
})
input.onButtonPressed(Button.B, function () {
    invoer.push("B")
    led.plot(invoer.length - 1, 2)
})
basic.forever(function () {
    if (invoer.length == 4) {
        basic.pause(500)
        goed = true
    }
})
```

**Waarom eerst waar?** Net als de juf: je begint met **goed**. Pas als je een fout ziet, wordt het **onwaar**.

## 💡 Een lus die telt @showdialog

De micro:bit moet **4** wagons nakijken: nummer 0, 1, 2 en 3. Daar is een handige **lus** voor: ``||loops:voor index van 0 tot 3||``. 🔁

Die doet de blokjes erin **4 keer**. De eerste keer zit er **0** in het doosje **index**, dan **1**, dan **2**, dan **3**. Precies de nummers van de wagons!

## Een lus

Klik op ``||loops:Lussen||`` en sleep ``||loops:voor index van 0 tot 4||`` onder ``||variables:stel goed in op waar||``.

```blocks
let invoer: string[] = []
let code = ["A", "A", "B", "A"]
invoer = []
let goed = false
input.onButtonPressed(Button.A, function () {
    invoer.push("A")
    led.plot(invoer.length - 1, 2)
})
input.onButtonPressed(Button.B, function () {
    invoer.push("B")
    led.plot(invoer.length - 1, 2)
})
basic.forever(function () {
    if (invoer.length == 4) {
        basic.pause(500)
        goed = true
        for (let index = 0; index <= 4; index++) {
        }
    }
})
```

## Tot 3

Verander de **4** in een **3**.

```blocks
let invoer: string[] = []
let code = ["A", "A", "B", "A"]
invoer = []
let goed = false
input.onButtonPressed(Button.A, function () {
    invoer.push("A")
    led.plot(invoer.length - 1, 2)
})
input.onButtonPressed(Button.B, function () {
    invoer.push("B")
    led.plot(invoer.length - 1, 2)
})
basic.forever(function () {
    if (invoer.length == 4) {
        basic.pause(500)
        goed = true
        for (let index = 0; index <= 3; index++) {
        }
    }
})
```

**Waarom 3?** De wagons heten 0, 1, 2 en 3. Wagon 4 bestaat niet!

## Klopt deze wagon?

Sleep ``||logic:als dan||`` in de lus.

```blocks
let invoer: string[] = []
let code = ["A", "A", "B", "A"]
invoer = []
let goed = false
input.onButtonPressed(Button.A, function () {
    invoer.push("A")
    led.plot(invoer.length - 1, 2)
})
input.onButtonPressed(Button.B, function () {
    invoer.push("B")
    led.plot(invoer.length - 1, 2)
})
basic.forever(function () {
    if (invoer.length == 4) {
        basic.pause(500)
        goed = true
        for (let index = 0; index <= 3; index++) {
            if (true) {
            }
        }
    }
})
```

## Vergelijk

Sleep ``||logic:0 = 0||`` op het woord **waar**.

```blocks
let invoer: string[] = []
let code = ["A", "A", "B", "A"]
invoer = []
let goed = false
input.onButtonPressed(Button.A, function () {
    invoer.push("A")
    led.plot(invoer.length - 1, 2)
})
input.onButtonPressed(Button.B, function () {
    invoer.push("B")
    led.plot(invoer.length - 1, 2)
})
basic.forever(function () {
    if (invoer.length == 4) {
        basic.pause(500)
        goed = true
        for (let index = 0; index <= 3; index++) {
            if (0 == 0) {
            }
        }
    }
})
```

## Niet gelijk

Klik op het **=** teken en kies **≠**. Dat betekent: **is niet gelijk aan**.

```blocks
let invoer: string[] = []
let code = ["A", "A", "B", "A"]
invoer = []
let goed = false
input.onButtonPressed(Button.A, function () {
    invoer.push("A")
    led.plot(invoer.length - 1, 2)
})
input.onButtonPressed(Button.B, function () {
    invoer.push("B")
    led.plot(invoer.length - 1, 2)
})
basic.forever(function () {
    if (invoer.length == 4) {
        basic.pause(500)
        goed = true
        for (let index = 0; index <= 3; index++) {
            if (0 != 0) {
            }
        }
    }
})
```

## Een wagon van invoer

Klik op ``||arrays:Matrices||`` en sleep ``||arrays:haal waarde op, op||`` op de **eerste 0**. Kies **invoer**.

```blocks
let invoer: string[] = []
let code = ["A", "A", "B", "A"]
invoer = []
let goed = false
input.onButtonPressed(Button.A, function () {
    invoer.push("A")
    led.plot(invoer.length - 1, 2)
})
input.onButtonPressed(Button.B, function () {
    invoer.push("B")
    led.plot(invoer.length - 1, 2)
})
basic.forever(function () {
    if (invoer.length == 4) {
        basic.pause(500)
        goed = true
        for (let index = 0; index <= 3; index++) {
            if (invoer[0] != "") {
            }
        }
    }
})
```

**Wat doet dit blokje?** Het pakt uit het treintje de wagon met dat **nummer**.

## Welke wagon?

Sleep ``||variables:index||`` uit ``||variables:Variabelen||`` op de **0** van dat blok.

```blocks
let invoer: string[] = []
let code = ["A", "A", "B", "A"]
invoer = []
let goed = false
input.onButtonPressed(Button.A, function () {
    invoer.push("A")
    led.plot(invoer.length - 1, 2)
})
input.onButtonPressed(Button.B, function () {
    invoer.push("B")
    led.plot(invoer.length - 1, 2)
})
basic.forever(function () {
    if (invoer.length == 4) {
        basic.pause(500)
        goed = true
        for (let index = 0; index <= 3; index++) {
            if (invoer[index] != "") {
            }
        }
    }
})
```

## Een wagon van code

Klik met de **rechtermuisknop** op ``||arrays:haal waarde op, op||`` en kies **Dupliceren**. Sleep de kopie naar de **tweede** plek en kies **code**.

```blocks
let invoer: string[] = []
let code = ["A", "A", "B", "A"]
invoer = []
let goed = false
input.onButtonPressed(Button.A, function () {
    invoer.push("A")
    led.plot(invoer.length - 1, 2)
})
input.onButtonPressed(Button.B, function () {
    invoer.push("B")
    led.plot(invoer.length - 1, 2)
})
basic.forever(function () {
    if (invoer.length == 4) {
        basic.pause(500)
        goed = true
        for (let index = 0; index <= 3; index++) {
            if (invoer[index] != code[index]) {
            }
        }
    }
})
```

**Wat staat er nu?** _Als wagon nummer index van invoer **niet gelijk** is aan dezelfde wagon van code..._

## Fout gevonden!

Sleep nog een ``||variables:stel goed in op||`` in het **als**-blok in de lus. Zet er ``||logic:onwaar||`` op.

```blocks
let invoer: string[] = []
let code = ["A", "A", "B", "A"]
invoer = []
let goed = false
input.onButtonPressed(Button.A, function () {
    invoer.push("A")
    led.plot(invoer.length - 1, 2)
})
input.onButtonPressed(Button.B, function () {
    invoer.push("B")
    led.plot(invoer.length - 1, 2)
})
basic.forever(function () {
    if (invoer.length == 4) {
        basic.pause(500)
        goed = true
        for (let index = 0; index <= 3; index++) {
            if (invoer[index] != code[index]) {
                goed = false
            }
        }
    }
})
```

Eén foute wagon is genoeg: dan is de hele code **fout**.

## 🧩 Nu: Open of dicht @showdialog

**Wat:** Is **goed** nog steeds waar? Dan gaat het slot **open** met muziek. Anders zie je een **kruisje**.

**Waarom:** Zo weet je of je de code goed had.

## Open of niet?

Sleep ``||logic:als dan anders||`` **onder** de lus, maar nog in het grote **als**-blok.

```blocks
let invoer: string[] = []
let code = ["A", "A", "B", "A"]
invoer = []
let goed = false
input.onButtonPressed(Button.A, function () {
    invoer.push("A")
    led.plot(invoer.length - 1, 2)
})
input.onButtonPressed(Button.B, function () {
    invoer.push("B")
    led.plot(invoer.length - 1, 2)
})
basic.forever(function () {
    if (invoer.length == 4) {
        basic.pause(500)
        goed = true
        for (let index = 0; index <= 3; index++) {
            if (invoer[index] != code[index]) {
                goed = false
            }
        }
        if (true) {
        } else {
        }
    }
})
```

## Is het goed?

Sleep ``||variables:goed||`` uit ``||variables:Variabelen||`` op het woord **waar**.

```blocks
let invoer: string[] = []
let code = ["A", "A", "B", "A"]
invoer = []
let goed = false
input.onButtonPressed(Button.A, function () {
    invoer.push("A")
    led.plot(invoer.length - 1, 2)
})
input.onButtonPressed(Button.B, function () {
    invoer.push("B")
    led.plot(invoer.length - 1, 2)
})
basic.forever(function () {
    if (invoer.length == 4) {
        basic.pause(500)
        goed = true
        for (let index = 0; index <= 3; index++) {
            if (invoer[index] != code[index]) {
                goed = false
            }
        }
        if (goed) {
        } else {
        }
    }
})
```

## Een open slot

Sleep ``||basic:toon lichtjes||`` in het **dan**-gat. Teken een **open** hangslot, zoals in de hint. 🔓

```blocks
let invoer: string[] = []
let code = ["A", "A", "B", "A"]
invoer = []
let goed = false
input.onButtonPressed(Button.A, function () {
    invoer.push("A")
    led.plot(invoer.length - 1, 2)
})
input.onButtonPressed(Button.B, function () {
    invoer.push("B")
    led.plot(invoer.length - 1, 2)
})
basic.forever(function () {
    if (invoer.length == 4) {
        basic.pause(500)
        goed = true
        for (let index = 0; index <= 3; index++) {
            if (invoer[index] != code[index]) {
                goed = false
            }
        }
        if (goed) {
            basic.showLeds(`
                . # # # .
                . # . . .
                # # # # #
                # # . # #
                # # # # #
                `)
        } else {
        }
    }
})
```

## Feestmuziek

Klik op ``||music:Muziek||`` en sleep ``||music:speel melodie||`` onder het slot. Kies **opstarten** en **tot het klaar is**.

```blocks
let invoer: string[] = []
let code = ["A", "A", "B", "A"]
invoer = []
let goed = false
input.onButtonPressed(Button.A, function () {
    invoer.push("A")
    led.plot(invoer.length - 1, 2)
})
input.onButtonPressed(Button.B, function () {
    invoer.push("B")
    led.plot(invoer.length - 1, 2)
})
basic.forever(function () {
    if (invoer.length == 4) {
        basic.pause(500)
        goed = true
        for (let index = 0; index <= 3; index++) {
            if (invoer[index] != code[index]) {
                goed = false
            }
        }
        if (goed) {
            basic.showLeds(`
                . # # # .
                . # . . .
                # # # # #
                # # . # #
                # # # # #
                `)
            music.play(music.builtInPlayableMelody(Melodies.PowerUp), music.PlaybackMode.UntilDone)
        } else {
        }
    }
})
```

Geluid hoor je op een micro:bit V2 (met luidsprekertje). 🔊

## Een kruisje

Sleep ``||basic:toon pictogram||`` in het **anders**-gat en kies het **kruisje**.

```blocks
let invoer: string[] = []
let code = ["A", "A", "B", "A"]
invoer = []
let goed = false
input.onButtonPressed(Button.A, function () {
    invoer.push("A")
    led.plot(invoer.length - 1, 2)
})
input.onButtonPressed(Button.B, function () {
    invoer.push("B")
    led.plot(invoer.length - 1, 2)
})
basic.forever(function () {
    if (invoer.length == 4) {
        basic.pause(500)
        goed = true
        for (let index = 0; index <= 3; index++) {
            if (invoer[index] != code[index]) {
                goed = false
            }
        }
        if (goed) {
            basic.showLeds(`
                . # # # .
                . # . . .
                # # # # #
                # # . # #
                # # # # #
                `)
            music.play(music.builtInPlayableMelody(Melodies.PowerUp), music.PlaybackMode.UntilDone)
        } else {
            basic.showIcon(IconNames.No)
        }
    }
})
```

## Even laten zien

Sleep ``||basic:pauzeer (ms) 100||`` helemaal onderaan in het grote **als**-blok, onder **als goed**. Typ **1000**.

```blocks
let invoer: string[] = []
let code = ["A", "A", "B", "A"]
invoer = []
let goed = false
input.onButtonPressed(Button.A, function () {
    invoer.push("A")
    led.plot(invoer.length - 1, 2)
})
input.onButtonPressed(Button.B, function () {
    invoer.push("B")
    led.plot(invoer.length - 1, 2)
})
basic.forever(function () {
    if (invoer.length == 4) {
        basic.pause(500)
        goed = true
        for (let index = 0; index <= 3; index++) {
            if (invoer[index] != code[index]) {
                goed = false
            }
        }
        if (goed) {
            basic.showLeds(`
                . # # # .
                . # . . .
                # # # # #
                # # . # #
                # # # # #
                `)
            music.play(music.builtInPlayableMelody(Melodies.PowerUp), music.PlaybackMode.UntilDone)
        } else {
            basic.showIcon(IconNames.No)
        }
        basic.pause(1000)
    }
})
```

## Scherm leeg

Sleep ``||basic:Wis scherm||`` onder de pauze.

```blocks
let invoer: string[] = []
let code = ["A", "A", "B", "A"]
invoer = []
let goed = false
input.onButtonPressed(Button.A, function () {
    invoer.push("A")
    led.plot(invoer.length - 1, 2)
})
input.onButtonPressed(Button.B, function () {
    invoer.push("B")
    led.plot(invoer.length - 1, 2)
})
basic.forever(function () {
    if (invoer.length == 4) {
        basic.pause(500)
        goed = true
        for (let index = 0; index <= 3; index++) {
            if (invoer[index] != code[index]) {
                goed = false
            }
        }
        if (goed) {
            basic.showLeds(`
                . # # # .
                . # . . .
                # # # # #
                # # . # #
                # # # # #
                `)
            music.play(music.builtInPlayableMelody(Melodies.PowerUp), music.PlaybackMode.UntilDone)
        } else {
            basic.showIcon(IconNames.No)
        }
        basic.pause(1000)
        basic.clearScreen()
    }
})
```

## Treintje leeg

Klik met de **rechtermuisknop** op ``||variables:stel invoer in op lege lijst||`` in ``||basic:bij opstarten||`` en kies **Dupliceren**. Zet de kopie onder **Wis scherm**.

```blocks
let invoer: string[] = []
let code = ["A", "A", "B", "A"]
invoer = []
let goed = false
input.onButtonPressed(Button.A, function () {
    invoer.push("A")
    led.plot(invoer.length - 1, 2)
})
input.onButtonPressed(Button.B, function () {
    invoer.push("B")
    led.plot(invoer.length - 1, 2)
})
basic.forever(function () {
    if (invoer.length == 4) {
        basic.pause(500)
        goed = true
        for (let index = 0; index <= 3; index++) {
            if (invoer[index] != code[index]) {
                goed = false
            }
        }
        if (goed) {
            basic.showLeds(`
                . # # # .
                . # . . .
                # # # # #
                # # . # #
                # # # # #
                `)
            music.play(music.builtInPlayableMelody(Melodies.PowerUp), music.PlaybackMode.UntilDone)
        } else {
            basic.showIcon(IconNames.No)
        }
        basic.pause(1000)
        basic.clearScreen()
        invoer = []
    }
})
```

**Waarom?** Na elke poging begin je met een **leeg** treintje. Anders blijven de oude wagons erin zitten.

## Probeer het

Klik op **A, A, B, A**. Gaat het slot open en hoor je muziek? 🔓🎵

Probeer daarna **B, B, B, B**. Zie je het kruisje?

## 💡 Drie keer fout @showdialog

Een dief kan alle **16** codes proberen. Daarom tel je de **fouten**. Bij **3** fouten gaat er een **sirene** af, en zit het slot **10 seconden** op slot. 🚨

Dan duurt het heel lang om alles te proberen. Met een langere code wordt het nog lastiger: elke extra druk maakt het aantal codes **twee keer zo groot**!

**Wat:** Je telt de fouten en maakt het alarm. **Waarom:** Zo is je slot echt veilig.

## Fouten tellen

Maak een variabele **fouten**. Sleep ``||variables:verander fouten met 1||`` onder het kruisje.

```blocks
let invoer: string[] = []
let code = ["A", "A", "B", "A"]
invoer = []
let goed = false
let fouten = 0
input.onButtonPressed(Button.A, function () {
    invoer.push("A")
    led.plot(invoer.length - 1, 2)
})
input.onButtonPressed(Button.B, function () {
    invoer.push("B")
    led.plot(invoer.length - 1, 2)
})
basic.forever(function () {
    if (invoer.length == 4) {
        basic.pause(500)
        goed = true
        for (let index = 0; index <= 3; index++) {
            if (invoer[index] != code[index]) {
                goed = false
            }
        }
        if (goed) {
            basic.showLeds(`
                . # # # .
                . # . . .
                # # # # #
                # # . # #
                # # # # #
                `)
            music.play(music.builtInPlayableMelody(Melodies.PowerUp), music.PlaybackMode.UntilDone)
        } else {
            basic.showIcon(IconNames.No)
            fouten += 1
        }
        basic.pause(1000)
        basic.clearScreen()
        invoer = []
    }
})
```

## Drie fouten?

Sleep ``||logic:als dan||`` onder ``||variables:verander fouten met 1||``.

```blocks
let invoer: string[] = []
let code = ["A", "A", "B", "A"]
invoer = []
let goed = false
let fouten = 0
input.onButtonPressed(Button.A, function () {
    invoer.push("A")
    led.plot(invoer.length - 1, 2)
})
input.onButtonPressed(Button.B, function () {
    invoer.push("B")
    led.plot(invoer.length - 1, 2)
})
basic.forever(function () {
    if (invoer.length == 4) {
        basic.pause(500)
        goed = true
        for (let index = 0; index <= 3; index++) {
            if (invoer[index] != code[index]) {
                goed = false
            }
        }
        if (goed) {
            basic.showLeds(`
                . # # # .
                . # . . .
                # # # # #
                # # . # #
                # # # # #
                `)
            music.play(music.builtInPlayableMelody(Melodies.PowerUp), music.PlaybackMode.UntilDone)
        } else {
            basic.showIcon(IconNames.No)
            fouten += 1
            if (true) {
            }
        }
        basic.pause(1000)
        basic.clearScreen()
        invoer = []
    }
})
```

## Is gelijk aan

Sleep ``||logic:0 = 0||`` op het woord **waar**.

```blocks
let invoer: string[] = []
let code = ["A", "A", "B", "A"]
invoer = []
let goed = false
let fouten = 0
input.onButtonPressed(Button.A, function () {
    invoer.push("A")
    led.plot(invoer.length - 1, 2)
})
input.onButtonPressed(Button.B, function () {
    invoer.push("B")
    led.plot(invoer.length - 1, 2)
})
basic.forever(function () {
    if (invoer.length == 4) {
        basic.pause(500)
        goed = true
        for (let index = 0; index <= 3; index++) {
            if (invoer[index] != code[index]) {
                goed = false
            }
        }
        if (goed) {
            basic.showLeds(`
                . # # # .
                . # . . .
                # # # # #
                # # . # #
                # # # # #
                `)
            music.play(music.builtInPlayableMelody(Melodies.PowerUp), music.PlaybackMode.UntilDone)
        } else {
            basic.showIcon(IconNames.No)
            fouten += 1
            if (0 == 0) {
            }
        }
        basic.pause(1000)
        basic.clearScreen()
        invoer = []
    }
})
```

## fouten = 3

Sleep ``||variables:fouten||`` op de **eerste 0** en typ een **3** op de **tweede 0**.

```blocks
let invoer: string[] = []
let code = ["A", "A", "B", "A"]
invoer = []
let goed = false
let fouten = 0
input.onButtonPressed(Button.A, function () {
    invoer.push("A")
    led.plot(invoer.length - 1, 2)
})
input.onButtonPressed(Button.B, function () {
    invoer.push("B")
    led.plot(invoer.length - 1, 2)
})
basic.forever(function () {
    if (invoer.length == 4) {
        basic.pause(500)
        goed = true
        for (let index = 0; index <= 3; index++) {
            if (invoer[index] != code[index]) {
                goed = false
            }
        }
        if (goed) {
            basic.showLeds(`
                . # # # .
                . # . . .
                # # # # #
                # # . # #
                # # # # #
                `)
            music.play(music.builtInPlayableMelody(Melodies.PowerUp), music.PlaybackMode.UntilDone)
        } else {
            basic.showIcon(IconNames.No)
            fouten += 1
            if (fouten == 3) {
            }
        }
        basic.pause(1000)
        basic.clearScreen()
        invoer = []
    }
})
```

## Sirene: herhalen

Klik op ``||loops:Lussen||`` en sleep ``||loops:4 keer herhalen||`` in het nieuwe **als**-blok.

```blocks
let invoer: string[] = []
let code = ["A", "A", "B", "A"]
invoer = []
let goed = false
let fouten = 0
input.onButtonPressed(Button.A, function () {
    invoer.push("A")
    led.plot(invoer.length - 1, 2)
})
input.onButtonPressed(Button.B, function () {
    invoer.push("B")
    led.plot(invoer.length - 1, 2)
})
basic.forever(function () {
    if (invoer.length == 4) {
        basic.pause(500)
        goed = true
        for (let index = 0; index <= 3; index++) {
            if (invoer[index] != code[index]) {
                goed = false
            }
        }
        if (goed) {
            basic.showLeds(`
                . # # # .
                . # . . .
                # # # # #
                # # . # #
                # # # # #
                `)
            music.play(music.builtInPlayableMelody(Melodies.PowerUp), music.PlaybackMode.UntilDone)
        } else {
            basic.showIcon(IconNames.No)
            fouten += 1
            if (fouten == 3) {
                for (let index2 = 0; index2 < 4; index2++) {
                }
            }
        }
        basic.pause(1000)
        basic.clearScreen()
        invoer = []
    }
})
```

## Hoog

Sleep ``||music:speel toon voor 1 beat tot het klaar is||`` in de lus. Kies een **hoge** toon en **1/4** beat.

```blocks
let invoer: string[] = []
let code = ["A", "A", "B", "A"]
invoer = []
let goed = false
let fouten = 0
input.onButtonPressed(Button.A, function () {
    invoer.push("A")
    led.plot(invoer.length - 1, 2)
})
input.onButtonPressed(Button.B, function () {
    invoer.push("B")
    led.plot(invoer.length - 1, 2)
})
basic.forever(function () {
    if (invoer.length == 4) {
        basic.pause(500)
        goed = true
        for (let index = 0; index <= 3; index++) {
            if (invoer[index] != code[index]) {
                goed = false
            }
        }
        if (goed) {
            basic.showLeds(`
                . # # # .
                . # . . .
                # # # # #
                # # . # #
                # # # # #
                `)
            music.play(music.builtInPlayableMelody(Melodies.PowerUp), music.PlaybackMode.UntilDone)
        } else {
            basic.showIcon(IconNames.No)
            fouten += 1
            if (fouten == 3) {
                for (let index2 = 0; index2 < 4; index2++) {
                    music.play(music.tonePlayable(Note.C5, music.beat(BeatFraction.Quarter)), music.PlaybackMode.UntilDone)
                }
            }
        }
        basic.pause(1000)
        basic.clearScreen()
        invoer = []
    }
})
```

## Laag

Sleep er nog een ``||music:speel toon||`` onder. Kies een **lagere** toon en **1/4** beat.

```blocks
let invoer: string[] = []
let code = ["A", "A", "B", "A"]
invoer = []
let goed = false
let fouten = 0
input.onButtonPressed(Button.A, function () {
    invoer.push("A")
    led.plot(invoer.length - 1, 2)
})
input.onButtonPressed(Button.B, function () {
    invoer.push("B")
    led.plot(invoer.length - 1, 2)
})
basic.forever(function () {
    if (invoer.length == 4) {
        basic.pause(500)
        goed = true
        for (let index = 0; index <= 3; index++) {
            if (invoer[index] != code[index]) {
                goed = false
            }
        }
        if (goed) {
            basic.showLeds(`
                . # # # .
                . # . . .
                # # # # #
                # # . # #
                # # # # #
                `)
            music.play(music.builtInPlayableMelody(Melodies.PowerUp), music.PlaybackMode.UntilDone)
        } else {
            basic.showIcon(IconNames.No)
            fouten += 1
            if (fouten == 3) {
                for (let index2 = 0; index2 < 4; index2++) {
                    music.play(music.tonePlayable(Note.C5, music.beat(BeatFraction.Quarter)), music.PlaybackMode.UntilDone)
                    music.play(music.tonePlayable(Note.C, music.beat(BeatFraction.Quarter)), music.PlaybackMode.UntilDone)
                }
            }
        }
        basic.pause(1000)
        basic.clearScreen()
        invoer = []
    }
})
```

Hoog, laag, hoog, laag: zo klinkt een **sirene**! 🚨

## Op slot

Sleep ``||basic:toon lichtjes||`` onder de lus. Teken een **dicht** hangslot. 🔒

```blocks
let invoer: string[] = []
let code = ["A", "A", "B", "A"]
invoer = []
let goed = false
let fouten = 0
input.onButtonPressed(Button.A, function () {
    invoer.push("A")
    led.plot(invoer.length - 1, 2)
})
input.onButtonPressed(Button.B, function () {
    invoer.push("B")
    led.plot(invoer.length - 1, 2)
})
basic.forever(function () {
    if (invoer.length == 4) {
        basic.pause(500)
        goed = true
        for (let index = 0; index <= 3; index++) {
            if (invoer[index] != code[index]) {
                goed = false
            }
        }
        if (goed) {
            basic.showLeds(`
                . # # # .
                . # . . .
                # # # # #
                # # . # #
                # # # # #
                `)
            music.play(music.builtInPlayableMelody(Melodies.PowerUp), music.PlaybackMode.UntilDone)
        } else {
            basic.showIcon(IconNames.No)
            fouten += 1
            if (fouten == 3) {
                for (let index2 = 0; index2 < 4; index2++) {
                    music.play(music.tonePlayable(Note.C5, music.beat(BeatFraction.Quarter)), music.PlaybackMode.UntilDone)
                    music.play(music.tonePlayable(Note.C, music.beat(BeatFraction.Quarter)), music.PlaybackMode.UntilDone)
                }
                basic.showLeds(`
                    . # # # .
                    . # . # .
                    # # # # #
                    # # . # #
                    # # # # #
                    `)
            }
        }
        basic.pause(1000)
        basic.clearScreen()
        invoer = []
    }
})
```

## Tien seconden

Sleep ``||basic:pauzeer (ms) 100||`` onder het slot en typ **10000**.

```blocks
let invoer: string[] = []
let code = ["A", "A", "B", "A"]
invoer = []
let goed = false
let fouten = 0
input.onButtonPressed(Button.A, function () {
    invoer.push("A")
    led.plot(invoer.length - 1, 2)
})
input.onButtonPressed(Button.B, function () {
    invoer.push("B")
    led.plot(invoer.length - 1, 2)
})
basic.forever(function () {
    if (invoer.length == 4) {
        basic.pause(500)
        goed = true
        for (let index = 0; index <= 3; index++) {
            if (invoer[index] != code[index]) {
                goed = false
            }
        }
        if (goed) {
            basic.showLeds(`
                . # # # .
                . # . . .
                # # # # #
                # # . # #
                # # # # #
                `)
            music.play(music.builtInPlayableMelody(Melodies.PowerUp), music.PlaybackMode.UntilDone)
        } else {
            basic.showIcon(IconNames.No)
            fouten += 1
            if (fouten == 3) {
                for (let index2 = 0; index2 < 4; index2++) {
                    music.play(music.tonePlayable(Note.C5, music.beat(BeatFraction.Quarter)), music.PlaybackMode.UntilDone)
                    music.play(music.tonePlayable(Note.C, music.beat(BeatFraction.Quarter)), music.PlaybackMode.UntilDone)
                }
                basic.showLeds(`
                    . # # # .
                    . # . # .
                    # # # # #
                    # # . # #
                    # # # # #
                    `)
                basic.pause(10000)
            }
        }
        basic.pause(1000)
        basic.clearScreen()
        invoer = []
    }
})
```

**10000 ms** is **10 seconden**. Zo lang kan niemand iets proberen.

## Opnieuw tellen

Sleep ``||variables:stel fouten in op 0||`` onder de pauze.

```blocks
let invoer: string[] = []
let code = ["A", "A", "B", "A"]
invoer = []
let goed = false
let fouten = 0
input.onButtonPressed(Button.A, function () {
    invoer.push("A")
    led.plot(invoer.length - 1, 2)
})
input.onButtonPressed(Button.B, function () {
    invoer.push("B")
    led.plot(invoer.length - 1, 2)
})
basic.forever(function () {
    if (invoer.length == 4) {
        basic.pause(500)
        goed = true
        for (let index = 0; index <= 3; index++) {
            if (invoer[index] != code[index]) {
                goed = false
            }
        }
        if (goed) {
            basic.showLeds(`
                . # # # .
                . # . . .
                # # # # #
                # # . # #
                # # # # #
                `)
            music.play(music.builtInPlayableMelody(Melodies.PowerUp), music.PlaybackMode.UntilDone)
        } else {
            basic.showIcon(IconNames.No)
            fouten += 1
            if (fouten == 3) {
                for (let index2 = 0; index2 < 4; index2++) {
                    music.play(music.tonePlayable(Note.C5, music.beat(BeatFraction.Quarter)), music.PlaybackMode.UntilDone)
                    music.play(music.tonePlayable(Note.C, music.beat(BeatFraction.Quarter)), music.PlaybackMode.UntilDone)
                }
                basic.showLeds(`
                    . # # # .
                    . # . # .
                    # # # # #
                    # # . # #
                    # # # # #
                    `)
                basic.pause(10000)
                fouten = 0
            }
        }
        basic.pause(1000)
        basic.clearScreen()
        invoer = []
    }
})
```

**Waarom?** Na het wachten krijgt de volgende weer 3 kansen.

## Goed is goed

Sleep nog een ``||variables:stel fouten in op 0||`` in het **dan**-gat, onder de feestmuziek.

```blocks
let invoer: string[] = []
let code = ["A", "A", "B", "A"]
invoer = []
let goed = false
let fouten = 0
input.onButtonPressed(Button.A, function () {
    invoer.push("A")
    led.plot(invoer.length - 1, 2)
})
input.onButtonPressed(Button.B, function () {
    invoer.push("B")
    led.plot(invoer.length - 1, 2)
})
basic.forever(function () {
    if (invoer.length == 4) {
        basic.pause(500)
        goed = true
        for (let index = 0; index <= 3; index++) {
            if (invoer[index] != code[index]) {
                goed = false
            }
        }
        if (goed) {
            basic.showLeds(`
                . # # # .
                . # . . .
                # # # # #
                # # . # #
                # # # # #
                `)
            music.play(music.builtInPlayableMelody(Melodies.PowerUp), music.PlaybackMode.UntilDone)
            fouten = 0
        } else {
            basic.showIcon(IconNames.No)
            fouten += 1
            if (fouten == 3) {
                for (let index2 = 0; index2 < 4; index2++) {
                    music.play(music.tonePlayable(Note.C5, music.beat(BeatFraction.Quarter)), music.PlaybackMode.UntilDone)
                    music.play(music.tonePlayable(Note.C, music.beat(BeatFraction.Quarter)), music.PlaybackMode.UntilDone)
                }
                basic.showLeds(`
                    . # # # .
                    . # . # .
                    # # # # #
                    # # . # #
                    # # # # #
                    `)
                basic.pause(10000)
                fouten = 0
            }
        }
        basic.pause(1000)
        basic.clearScreen()
        invoer = []
    }
})
```

**Waarom?** Wie de code weet, begint daarna weer met 0 fouten.

## Probeer het

Druk **3 keer** een foute code, zoals **B B B B**. Hoor je de sirene en zie je het dichte slot? 🚨

Wacht 10 seconden. Werkt de goede code daarna weer?

## Op je echte micro:bit

Sluit je micro:bit aan met de **USB-kabel** en klik op ``|Downloaden|``.

![De paarse knop Downloaden linksonder](https://uitvindlab.nl/microbit/img/downloaden.png)

## Jouw eigen geheim

Verander de lijst **code** in je eigen geheime code, bijvoorbeeld **B A B B**. Klik weer op ``|Downloaden|``.

Vertel hem aan **niemand**! 🤫

## Laat iemand raden

Geef je micro:bit aan iemand anders. Kan die het slot openkrijgen?

Na 3 keer fout: sirene! Hoeveel pogingen heeft diegene nodig?

## Klaar! @showdialog

Top! Je hebt een echt **codeslot** gemaakt, met lijsten, een lus die vergelijkt en een alarm. Zo werken pincodes en kluizen ook. 🔐

🔑 **Geheime code: HANGSLOT**. Typ hem op de lessenpagina bij deze les. Dan krijgt de les een vinkje en verdien je badges!

**Uitdagingen:**

1. Maak je code **5** keer drukken. Voeg een wagon toe aan **code**, verander de **4** in **5** en laat de lus tot **4** gaan. Hoeveel codes zijn er nu? (2 × 2 × 2 × 2 × 2)
2. Maak een **echt kluisje**! Sluit de servo aan zoals in les 41: bruin aan **GND**, rood aan **3V**, oranje aan **P0**. Plak een kartonnen klepje aan het armpje. Zet ``||pins:schrijf servo op pin P0 naar waarde 90||`` bij de goede code, en na een pauze terug op **0**.
3. Lastig: laat na het kruisje zien hoeveel **kansen** er nog over zijn: **3 min fouten**.

![De servo aan de micro:bit: bruin aan GND, rood aan 3V, oranje aan P0](https://uitvindlab.nl/microbit/img/servo-aansluiten.png)
