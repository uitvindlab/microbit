# Les 99: Verkeerslichten-kruispunt

## Welkom! @showdialog

Op een **kruispunt** komen twee wegen samen. Staan de verkeerslichten voor **allebei** de wegen op groen, dan botsen de auto's! 🚦

Je maakt twee verkeerslichten van micro:bits. Ze praten via de radio met elkaar. Ze geven een **beurt** aan elkaar door, net als een stokje bij estafette. Alleen wie de beurt heeft, mag op groen. Zo staan ze **nooit** allebei op groen.

Op het scherm zie je de lampen: **rood** bovenaan, **oranje** in het midden en **groen** onderaan.

**Wat heb je nodig?** Twee micro:bits met elk een **batterijpakje**, karton, stiften (rood, oranje en groen), plakband, een groot vel papier en een paar speelgoedauto's. Met een **derde** micro:bit maak je er straks drie wegen van.

![Een kruispunt van papier met twee verkeerslichten van karton. In elk zit een micro:bit. De ene staat op groen, de andere op rood. Een pijl laat zien hoe de beurt via de radio wordt doorgegeven](https://uitvindlab.nl/microbit/img/verkeerslichten.png)

## 💡 Een spel, geen echte weg @showdialog

Dit is een **model** om mee te spelen: op tafel of op de vloer, met speelgoedauto's. ⚠️

- Gebruik het **nooit** op straat, op de stoep of op het schoolplein met echte fietsen of steps.
- Echte verkeerslichten werken anders. Eén kastje aan de kant van de weg regelt alle lampen, met **draden**. En er zit een **bewaker** in: ziet die ooit twee keer groen, dan gaan alle lampen meteen **oranje knipperen**.

Een radiobericht kan kwijtraken. Daarom maak je straks ook zo'n knipperstand.

## 💡 Wie heeft de beurt? @showdialog

Ken je de **praatstok**? Alleen wie de stok vasthoudt, mag praten. Is hij klaar, dan geeft hij de stok door. Zo praten er nooit twee tegelijk. 🪄

Jouw verkeerslichten doen hetzelfde met een **beurt**:

- Wie de beurt heeft, gaat op **groen**, dan **oranje**, dan **rood**.
- Pas als hij op rood staat, geeft hij de beurt door aan het **volgende** licht.
- Wie geen beurt heeft, staat op **rood** en wacht.

Elk licht krijgt een **nummer**: 1 of 2. Het bericht is het nummer van wie de beurt krijgt. Iedereen hoort het, maar alleen het licht met dat nummer gaat op groen.

**Wat:** Je kiest een radiogroep en maakt vier doosjes.

## Kies een radiogroep

Klik op ``||radio:Radio||`` en sleep ``||radio:Radio instellen groep 1||`` in ``||basic:bij opstarten||``. Typ **24**.

```blocks
radio.setGroup(24)
```

**In de klas?** Elk kruispunt kiest een **eigen** getal. Anders geven de lichten van twee kruispunten elkaar de beurt!

## Nummer en aantal

Maak een variabele **nummer** en sleep ``||variables:stel nummer in op 0||`` in ``||basic:bij opstarten||``. Typ **1**.

Maak nog een variabele **aantal**. Sleep ``||variables:stel aantal in op 0||`` eronder en typ **2**.

```blocks
radio.setGroup(24)
let nummer = 1
let aantal = 2
```

**Wat is wat?** **nummer** is welk licht dit is. **aantal** is hoeveel lichten er op je kruispunt staan.

## Beurt en laatst

Maak een variabele **beurt**. Sleep ``||variables:stel beurt in op 0||`` eronder, met ``||logic:onwaar||`` erop.

Maak nog een variabele **laatst**. Sleep ``||variables:stel laatst in op 0||`` eronder. Laat de **0** staan.

```blocks
radio.setGroup(24)
let nummer = 1
let aantal = 2
let beurt = false
let laatst = 0
```

**Waarom?** **beurt** staat op waar als dit licht groen mag. In **laatst** schrijft het licht straks op **wanneer** het voor het laatst iets hoorde. Een **0** betekent: nog niks gehoord, we zijn nog niet begonnen.

## 🧩 Nu: Welk licht ben jij? @showdialog

**Wat:** Voor de start laat elk licht zijn **nummer** zien. Met knop **B** maak je het nummer 1 hoger. Na het laatste nummer begint hij weer bij 1. Dat kan alleen **voor de start**.

**Waarom:** Alle lichten krijgen hetzelfde programma. Maar elk licht moet een **ander** nummer hebben.

## Knop B

Sleep ``||input:wanneer knop A wordt ingedrukt||`` naar het werkveld en kies **B**. Sleep ``||logic:als dan||`` erin. Sleep ``||logic:0 = 0||`` op **waar**, met ``||variables:laatst||`` links en de **0** rechts. Sleep ``||variables:verander nummer met 1||`` in het **dan**-gat.

```blocks
radio.setGroup(24)
let nummer = 1
let aantal = 2
let beurt = false
let laatst = 0
input.onButtonPressed(Button.B, function () {
    if (laatst == 0) {
        nummer += 1
    }
})
```

**Waarom die vraag?** Na de start mag een licht nooit meer van nummer wisselen. Anders kunnen twee lichten hetzelfde nummer krijgen, en gaan ze **allebei** op groen!

## Weer bij 1

Sleep ``||logic:als dan||`` onder ``||variables:verander nummer met 1||``. Sleep ``||logic:0 < 0||`` op **waar** en kies **>**. Zet het rondje ``||variables:nummer||`` links en ``||variables:aantal||`` rechts. Sleep ``||variables:stel nummer in op 0||`` in het **dan**-gat en typ **1**.

```blocks
radio.setGroup(24)
let nummer = 1
let aantal = 2
let beurt = false
let laatst = 0
input.onButtonPressed(Button.B, function () {
    if (laatst == 0) {
        nummer += 1
        if (nummer > aantal) {
            nummer = 1
        }
    }
})
```

**Wat staat er nu?** Met 2 lichten gaat het zo: 1, 2, 1, 2...

## Laat je nummer zien

Sleep ``||logic:als dan anders||`` in ``||basic:de hele tijd||``. Sleep het rondje ``||variables:beurt||`` op **waar**. Klik op het **plusje** onderaan: er komt een **anders als** bij.

Sleep ``||logic:0 = 0||`` in het **anders als**-gat. Zet het rondje ``||variables:laatst||`` links en laat rechts de **0** staan. Sleep ``||basic:toon nummer||`` in dat gat, met het rondje ``||variables:nummer||`` erop.

```blocks
radio.setGroup(24)
let nummer = 1
let aantal = 2
let beurt = false
let laatst = 0
input.onButtonPressed(Button.B, function () {
    if (laatst == 0) {
        nummer += 1
        if (nummer > aantal) {
            nummer = 1
        }
    }
})
basic.forever(function () {
    if (beurt) {
    } else if (laatst == 0) {
        basic.showNumber(nummer)
    } else {
    }
})
```

**Wat staat er nu?** _Heb ik de beurt? Dat komt straks. Anders: zijn we nog niet begonnen? Laat dan mijn nummer zien._

## Probeer het

Links zie je een micro:bit met een **1**. Staan er twee? Kijk dan naar de **bovenste**. Klik op **B**. Zie je een **2**? Klik nog eens: weer **1**.

## 🧩 Nu: Groen, oranje, rood @showdialog

**Wat:** Heeft het licht de beurt? Dan gaat het **5 seconden** op groen, **2 seconden** op oranje en dan op rood.

**Waarom zo?** Net als echt: groen om te rijden, oranje om te remmen, en dan rood.

## Groen

Sleep ``||basic:toon lichtjes||`` in het **dan**-gat van ``||variables:beurt||``. Klik de **onderste twee rijen** aan, alleen de **middelste drie** lampjes. Sleep ``||basic:pauzeer (ms)||`` eronder en typ **5000**.

```blocks
radio.setGroup(24)
let nummer = 1
let aantal = 2
let beurt = false
let laatst = 0
input.onButtonPressed(Button.B, function () {
    if (laatst == 0) {
        nummer += 1
        if (nummer > aantal) {
            nummer = 1
        }
    }
})
basic.forever(function () {
    if (beurt) {
        basic.showLeds(`
            . . . . .
            . . . . .
            . . . . .
            . # # # .
            . # # # .
            `)
        basic.pause(5000)
    } else if (laatst == 0) {
        basic.showNumber(nummer)
    } else {
    }
})
```

**Waarom onderaan?** Bij een echt verkeerslicht zit groen ook **onderaan**.

## Oranje

Sleep nog een ``||basic:toon lichtjes||`` eronder. Klik de **middelste rij** aan, de middelste drie lampjes. Sleep een ``||basic:pauzeer (ms)||`` eronder en typ **2000**.

```blocks
radio.setGroup(24)
let nummer = 1
let aantal = 2
let beurt = false
let laatst = 0
input.onButtonPressed(Button.B, function () {
    if (laatst == 0) {
        nummer += 1
        if (nummer > aantal) {
            nummer = 1
        }
    }
})
basic.forever(function () {
    if (beurt) {
        basic.showLeds(`
            . . . . .
            . . . . .
            . . . . .
            . # # # .
            . # # # .
            `)
        basic.pause(5000)
        basic.showLeds(`
            . . . . .
            . . . . .
            . # # # .
            . . . . .
            . . . . .
            `)
        basic.pause(2000)
    } else if (laatst == 0) {
        basic.showNumber(nummer)
    } else {
    }
})
```

## Rood

Sleep nog een ``||basic:toon lichtjes||`` eronder. Klik de **bovenste twee rijen** aan, de middelste drie lampjes. Sleep een ``||basic:pauzeer (ms)||`` eronder en typ **1000**.

```blocks
radio.setGroup(24)
let nummer = 1
let aantal = 2
let beurt = false
let laatst = 0
input.onButtonPressed(Button.B, function () {
    if (laatst == 0) {
        nummer += 1
        if (nummer > aantal) {
            nummer = 1
        }
    }
})
basic.forever(function () {
    if (beurt) {
        basic.showLeds(`
            . . . . .
            . . . . .
            . . . . .
            . # # # .
            . # # # .
            `)
        basic.pause(5000)
        basic.showLeds(`
            . . . . .
            . . . . .
            . # # # .
            . . . . .
            . . . . .
            `)
        basic.pause(2000)
        basic.showLeds(`
            . # # # .
            . # # # .
            . . . . .
            . . . . .
            . . . . .
            `)
        basic.pause(1000)
    } else if (laatst == 0) {
        basic.showNumber(nummer)
    } else {
    }
})
```

## 💡 Even allemaal rood @showdialog

Waarom wacht het licht nog **1 seconde** op rood, voordat het de beurt doorgeeft? 🤔

Stel: een auto rijdt net nog door oranje. Hij is nog midden op het kruispunt. Dan moet de andere weg nog even wachten.

Echte verkeerslichten doen dat ook. Even staat **alles** op rood. Dat heet de **ontruimingstijd**: het kruispunt wordt eerst leeg.

**Wat:** Na de rode seconde is de beurt voorbij. Dan geeft het licht de beurt door.

## Beurt voorbij

Sleep ``||variables:stel beurt in op 0||`` onder de laatste pauze, met ``||logic:onwaar||`` erop.

```blocks
radio.setGroup(24)
let nummer = 1
let aantal = 2
let beurt = false
let laatst = 0
input.onButtonPressed(Button.B, function () {
    if (laatst == 0) {
        nummer += 1
        if (nummer > aantal) {
            nummer = 1
        }
    }
})
basic.forever(function () {
    if (beurt) {
        basic.showLeds(`
            . . . . .
            . . . . .
            . . . . .
            . # # # .
            . # # # .
            `)
        basic.pause(5000)
        basic.showLeds(`
            . . . . .
            . . . . .
            . # # # .
            . . . . .
            . . . . .
            `)
        basic.pause(2000)
        basic.showLeds(`
            . # # # .
            . # # # .
            . . . . .
            . . . . .
            . . . . .
            `)
        basic.pause(1000)
        beurt = false
    } else if (laatst == 0) {
        basic.showNumber(nummer)
    } else {
    }
})
```

## 🧩 Nu: De beurt doorgeven @showdialog

**Wat:** Het licht stuurt het nummer van het **volgende** licht. Na licht 1 komt licht 2. Na het **laatste** licht komt weer licht 1.

**Waarom:** Zo gaat de beurt rond. Iedereen komt aan de beurt, en nooit twee tegelijk.

## Wie is de volgende?

Sleep ``||logic:als dan anders||`` onder ``||variables:stel beurt in op onwaar||``. Sleep ``||logic:0 < 0||`` op **waar**, met ``||variables:nummer||`` links en ``||variables:aantal||`` rechts.

Sleep ``||radio:Radio verzend nummer 0||`` in het **dan**-gat. Zet er ``||math:0 + 0||`` op, met ``||variables:nummer||`` en **1**. Sleep nog een ``||radio:Radio verzend nummer 0||`` in het **anders**-gat en typ **1**.

```blocks
radio.setGroup(24)
let nummer = 1
let aantal = 2
let beurt = false
let laatst = 0
input.onButtonPressed(Button.B, function () {
    if (laatst == 0) {
        nummer += 1
        if (nummer > aantal) {
            nummer = 1
        }
    }
})
basic.forever(function () {
    if (beurt) {
        basic.showLeds(`
            . . . . .
            . . . . .
            . . . . .
            . # # # .
            . # # # .
            `)
        basic.pause(5000)
        basic.showLeds(`
            . . . . .
            . . . . .
            . # # # .
            . . . . .
            . . . . .
            `)
        basic.pause(2000)
        basic.showLeds(`
            . # # # .
            . # # # .
            . . . . .
            . . . . .
            . . . . .
            `)
        basic.pause(1000)
        beurt = false
        if (nummer < aantal) {
            radio.sendNumber(nummer + 1)
        } else {
            radio.sendNumber(1)
        }
    } else if (laatst == 0) {
        basic.showNumber(nummer)
    } else {
    }
})
```

**Wat staat er nu?** _Ben ik niet de laatste? Dan krijgt het licht na mij de beurt. Ben ik wel de laatste? Dan krijgt licht 1 de beurt._

## Twee keer

Klik op ``||loops:Lussen||`` en sleep ``||loops:4 keer herhalen||`` om het nieuwe ``||logic:als||`` blok heen. Typ **2**. Sleep een ``||basic:pauzeer (ms)||`` onder het ``||logic:als||`` blok, nog **in** de lus. Typ **100**.

```blocks
radio.setGroup(24)
let nummer = 1
let aantal = 2
let beurt = false
let laatst = 0
input.onButtonPressed(Button.B, function () {
    if (laatst == 0) {
        nummer += 1
        if (nummer > aantal) {
            nummer = 1
        }
    }
})
basic.forever(function () {
    if (beurt) {
        basic.showLeds(`
            . . . . .
            . . . . .
            . . . . .
            . # # # .
            . # # # .
            `)
        basic.pause(5000)
        basic.showLeds(`
            . . . . .
            . . . . .
            . # # # .
            . . . . .
            . . . . .
            `)
        basic.pause(2000)
        basic.showLeds(`
            . # # # .
            . # # # .
            . . . . .
            . . . . .
            . . . . .
            `)
        basic.pause(1000)
        beurt = false
        for (let index = 0; index < 2; index++) {
            if (nummer < aantal) {
                radio.sendNumber(nummer + 1)
            } else {
                radio.sendNumber(1)
            }
            basic.pause(100)
        }
    } else if (laatst == 0) {
        basic.showNumber(nummer)
    } else {
    }
})
```

**Waarom twee keer?** Een radiobericht kan **kwijtraken**. Twee keer sturen geeft meer kans dat het aankomt. Krijgt het andere licht het twee keer? Geen probleem: het heeft de beurt dan gewoon al.

## Opschrijven wanneer

Sleep ``||variables:stel laatst in op 0||`` onder de lus. Klik op ``||input:Invoer||`` en dan op **...meer**. Sleep ``||input:looptijd (ms)||`` op de 0.

```blocks
radio.setGroup(24)
let nummer = 1
let aantal = 2
let beurt = false
let laatst = 0
input.onButtonPressed(Button.B, function () {
    if (laatst == 0) {
        nummer += 1
        if (nummer > aantal) {
            nummer = 1
        }
    }
})
basic.forever(function () {
    if (beurt) {
        basic.showLeds(`
            . . . . .
            . . . . .
            . . . . .
            . # # # .
            . # # # .
            `)
        basic.pause(5000)
        basic.showLeds(`
            . . . . .
            . . . . .
            . # # # .
            . . . . .
            . . . . .
            `)
        basic.pause(2000)
        basic.showLeds(`
            . # # # .
            . # # # .
            . . . . .
            . . . . .
            . . . . .
            `)
        basic.pause(1000)
        beurt = false
        for (let index = 0; index < 2; index++) {
            if (nummer < aantal) {
                radio.sendNumber(nummer + 1)
            } else {
                radio.sendNumber(1)
            }
            basic.pause(100)
        }
        laatst = input.runningTime()
    } else if (laatst == 0) {
        basic.showNumber(nummer)
    } else {
    }
})
```

**Looptijd?** De klok van de micro:bit, in milliseconden. Het licht schrijft op hoe laat het de beurt weggaf. Dat heb je straks nodig.

## 🧩 Nu: Luisteren @showdialog

**Wat:** Elk licht luistert naar nummers. Hoort het iets, dan schrijft het op hoe laat het was. Is het **zijn eigen** nummer? Dan heeft het de beurt!

**Waarom:** Iedereen hoort elk bericht. Maar alleen het licht met dat nummer gaat op groen. Het nummer is een soort **adres**.

## Een nummer komt binnen

Sleep ``||radio:wanneer de radio ontvangt ontvangenNummer||`` naar het werkveld. Sleep ``||variables:stel laatst in op 0||`` erin, met ``||input:looptijd (ms)||`` op de 0.

```blocks
radio.setGroup(24)
let nummer = 1
let aantal = 2
let beurt = false
let laatst = 0
input.onButtonPressed(Button.B, function () {
    if (laatst == 0) {
        nummer += 1
        if (nummer > aantal) {
            nummer = 1
        }
    }
})
basic.forever(function () {
    if (beurt) {
        basic.showLeds(`
            . . . . .
            . . . . .
            . . . . .
            . # # # .
            . # # # .
            `)
        basic.pause(5000)
        basic.showLeds(`
            . . . . .
            . . . . .
            . # # # .
            . . . . .
            . . . . .
            `)
        basic.pause(2000)
        basic.showLeds(`
            . # # # .
            . # # # .
            . . . . .
            . . . . .
            . . . . .
            `)
        basic.pause(1000)
        beurt = false
        for (let index = 0; index < 2; index++) {
            if (nummer < aantal) {
                radio.sendNumber(nummer + 1)
            } else {
                radio.sendNumber(1)
            }
            basic.pause(100)
        }
        laatst = input.runningTime()
    } else if (laatst == 0) {
        basic.showNumber(nummer)
    } else {
    }
})
radio.onReceivedNumber(function (receivedNumber) {
    laatst = input.runningTime()
})
```

## Is het voor mij?

Sleep ``||logic:als dan||`` eronder. Sleep ``||logic:0 = 0||`` op **waar**. Zet ``||variables:ontvangenNummer||`` links en het rondje ``||variables:nummer||`` rechts. Sleep ``||variables:stel beurt in op 0||`` in het **dan**-gat, met ``||logic:waar||`` erop.

```blocks
radio.setGroup(24)
let nummer = 1
let aantal = 2
let beurt = false
let laatst = 0
input.onButtonPressed(Button.B, function () {
    if (laatst == 0) {
        nummer += 1
        if (nummer > aantal) {
            nummer = 1
        }
    }
})
basic.forever(function () {
    if (beurt) {
        basic.showLeds(`
            . . . . .
            . . . . .
            . . . . .
            . # # # .
            . # # # .
            `)
        basic.pause(5000)
        basic.showLeds(`
            . . . . .
            . . . . .
            . # # # .
            . . . . .
            . . . . .
            `)
        basic.pause(2000)
        basic.showLeds(`
            . # # # .
            . # # # .
            . . . . .
            . . . . .
            . . . . .
            `)
        basic.pause(1000)
        beurt = false
        for (let index = 0; index < 2; index++) {
            if (nummer < aantal) {
                radio.sendNumber(nummer + 1)
            } else {
                radio.sendNumber(1)
            }
            basic.pause(100)
        }
        laatst = input.runningTime()
    } else if (laatst == 0) {
        basic.showNumber(nummer)
    } else {
    }
})
radio.onReceivedNumber(function (receivedNumber) {
    laatst = input.runningTime()
    if (receivedNumber == nummer) {
        beurt = true
    }
})
```

## 🧩 Nu: Starten @showdialog

**Wat:** Met knop **A** op licht **1** start je het kruispunt. Licht 1 krijgt de **eerste** beurt. Het stuurt ook twee keer een **0** naar de andere lichten.

**Waarom alleen licht 1?** Er mag maar **één** beurt zijn. Kon elk licht starten, dan maak je per ongeluk een tweede beurt. Dan kunnen er twee lichten tegelijk groen zijn!

**Waarom een 0?** Geen enkel licht heeft nummer 0. De 0 betekent alleen: _we zijn begonnen!_ De andere lichten schrijven op hoe laat het was. Daarna staat hun **laatst** niet meer op 0, en werkt knop B niet meer. Twee keer sturen, voor als er een kwijtraakt.

## Knop A

Sleep ``||input:wanneer knop A wordt ingedrukt||`` naar het werkveld. Sleep ``||logic:als dan||`` erin. Sleep ``||logic:en||`` op **waar**. Zet links ``||logic:0 = 0||`` met ``||variables:laatst||`` en **0**. Zet rechts ``||logic:0 = 0||`` met ``||variables:nummer||`` en **1**.

```blocks
radio.setGroup(24)
let nummer = 1
let aantal = 2
let beurt = false
let laatst = 0
input.onButtonPressed(Button.B, function () {
    if (laatst == 0) {
        nummer += 1
        if (nummer > aantal) {
            nummer = 1
        }
    }
})
basic.forever(function () {
    if (beurt) {
        basic.showLeds(`
            . . . . .
            . . . . .
            . . . . .
            . # # # .
            . # # # .
            `)
        basic.pause(5000)
        basic.showLeds(`
            . . . . .
            . . . . .
            . # # # .
            . . . . .
            . . . . .
            `)
        basic.pause(2000)
        basic.showLeds(`
            . # # # .
            . # # # .
            . . . . .
            . . . . .
            . . . . .
            `)
        basic.pause(1000)
        beurt = false
        for (let index = 0; index < 2; index++) {
            if (nummer < aantal) {
                radio.sendNumber(nummer + 1)
            } else {
                radio.sendNumber(1)
            }
            basic.pause(100)
        }
        laatst = input.runningTime()
    } else if (laatst == 0) {
        basic.showNumber(nummer)
    } else {
    }
})
radio.onReceivedNumber(function (receivedNumber) {
    laatst = input.runningTime()
    if (receivedNumber == nummer) {
        beurt = true
    }
})
input.onButtonPressed(Button.A, function () {
    if (laatst == 0 && nummer == 1) {
    }
})
```

**Wat staat er nu?** _Zijn we nog niet begonnen, en ben ik licht 1?_ Alleen dan mag je starten.

## Start!

Sleep in het **dan**-gat:

- ``||loops:4 keer herhalen||``, en typ **2**. Zet erin ``||radio:Radio verzend nummer 0||`` met de **0**, en ``||basic:pauzeer (ms)||`` van **100**.
- Onder de lus: ``||variables:stel laatst in op 0||``, met ``||input:looptijd (ms)||`` erop.
- Daaronder: ``||variables:stel beurt in op 0||``, met ``||logic:waar||`` erop.

```blocks
radio.setGroup(24)
let nummer = 1
let aantal = 2
let beurt = false
let laatst = 0
input.onButtonPressed(Button.B, function () {
    if (laatst == 0) {
        nummer += 1
        if (nummer > aantal) {
            nummer = 1
        }
    }
})
basic.forever(function () {
    if (beurt) {
        basic.showLeds(`
            . . . . .
            . . . . .
            . . . . .
            . # # # .
            . # # # .
            `)
        basic.pause(5000)
        basic.showLeds(`
            . . . . .
            . . . . .
            . # # # .
            . . . . .
            . . . . .
            `)
        basic.pause(2000)
        basic.showLeds(`
            . # # # .
            . # # # .
            . . . . .
            . . . . .
            . . . . .
            `)
        basic.pause(1000)
        beurt = false
        for (let index = 0; index < 2; index++) {
            if (nummer < aantal) {
                radio.sendNumber(nummer + 1)
            } else {
                radio.sendNumber(1)
            }
            basic.pause(100)
        }
        laatst = input.runningTime()
    } else if (laatst == 0) {
        basic.showNumber(nummer)
    } else {
    }
})
radio.onReceivedNumber(function (receivedNumber) {
    laatst = input.runningTime()
    if (receivedNumber == nummer) {
        beurt = true
    }
})
input.onButtonPressed(Button.A, function () {
    if (laatst == 0 && nummer == 1) {
        for (let index = 0; index < 2; index++) {
            radio.sendNumber(0)
            basic.pause(100)
        }
        laatst = input.runningTime()
        beurt = true
    }
})
```

## Wachten op rood

Sleep ``||basic:toon lichtjes||`` in het **anders**-gat van ``||basic:de hele tijd||``. Klik de **bovenste twee rijen** aan, de middelste drie lampjes. Net als bij rood.

```blocks
radio.setGroup(24)
let nummer = 1
let aantal = 2
let beurt = false
let laatst = 0
input.onButtonPressed(Button.B, function () {
    if (laatst == 0) {
        nummer += 1
        if (nummer > aantal) {
            nummer = 1
        }
    }
})
basic.forever(function () {
    if (beurt) {
        basic.showLeds(`
            . . . . .
            . . . . .
            . . . . .
            . # # # .
            . # # # .
            `)
        basic.pause(5000)
        basic.showLeds(`
            . . . . .
            . . . . .
            . # # # .
            . . . . .
            . . . . .
            `)
        basic.pause(2000)
        basic.showLeds(`
            . # # # .
            . # # # .
            . . . . .
            . . . . .
            . . . . .
            `)
        basic.pause(1000)
        beurt = false
        for (let index = 0; index < 2; index++) {
            if (nummer < aantal) {
                radio.sendNumber(nummer + 1)
            } else {
                radio.sendNumber(1)
            }
            basic.pause(100)
        }
        laatst = input.runningTime()
    } else if (laatst == 0) {
        basic.showNumber(nummer)
    } else {
        basic.showLeds(`
            . # # # .
            . # # # .
            . . . . .
            . . . . .
            . . . . .
            `)
    }
})
radio.onReceivedNumber(function (receivedNumber) {
    laatst = input.runningTime()
    if (receivedNumber == nummer) {
        beurt = true
    }
})
input.onButtonPressed(Button.A, function () {
    if (laatst == 0 && nummer == 1) {
        for (let index = 0; index < 2; index++) {
            radio.sendNumber(0)
            basic.pause(100)
        }
        laatst = input.runningTime()
        beurt = true
    }
})
```

**Wat staat er nu?** _Geen beurt, en we zijn al begonnen? Dan sta ik op rood en wacht ik._

## Probeer het

Nu staan er **twee** micro:bits op het scherm. Allebei laten ze een **1** zien. Klik bij de **onderste** op **B**: maak er een **2** van.

Klik bij de **bovenste** op **A**. Wat gebeurt er?

- De bovenste gaat op **groen**, dan **oranje**, dan **rood**. De onderste staat op **rood**.
- Daarna gaat de **onderste** op groen. En zo steeds om de beurt.
- Kijk goed: staan ze **ooit** allebei op groen? 🚦

Klik ook eens bij de onderste op **A** of **B**. Er gebeurt niks: hij is geen licht 1, en jullie zijn al begonnen.

![Twee micro:bits in de simulator](https://uitvindlab.nl/microbit/img/sim-twee-microbits.png)

## 💡 Wat als de beurt kwijtraakt? @showdialog

Stel: licht 1 geeft de beurt door. Maar **allebei** de berichten raken kwijt. Wat nu? 😟

Licht 1 staat op rood: het heeft de beurt weggegeven. Licht 2 staat op rood: het heeft niks gehoord. Ze wachten allebei. **Voor altijd!** Er komt nooit meer iemand op groen.

Dat is gelukkig **veilig**: niemand rijdt. Maar zo kom je nooit thuis. Daarom doen echte verkeerslichten bij een storing iets anders: ze gaan **oranje knipperen**. Dan weten de bestuurders: _let zelf goed op!_

Jouw lichten gaan dat ook doen. Hoort een licht **20 seconden** niks, dan gaat het knipperen. Normaal hoort het ongeveer elke 10 seconden iets. 20 seconden stil is dus echt een storing.

## Storing?

Klik nog een keer op het **plusje** van het grote ``||logic:als||`` blok in ``||basic:de hele tijd||``. Er komt een tweede **anders als** bij, boven **anders**.

Sleep ``||logic:0 < 0||`` erin en kies **>**. Zet ``||math:0 - 0||`` links, met ``||input:looptijd (ms)||`` en ``||variables:laatst||``. Typ rechts **20000**.

```blocks
radio.setGroup(24)
let nummer = 1
let aantal = 2
let beurt = false
let laatst = 0
input.onButtonPressed(Button.B, function () {
    if (laatst == 0) {
        nummer += 1
        if (nummer > aantal) {
            nummer = 1
        }
    }
})
basic.forever(function () {
    if (beurt) {
        basic.showLeds(`
            . . . . .
            . . . . .
            . . . . .
            . # # # .
            . # # # .
            `)
        basic.pause(5000)
        basic.showLeds(`
            . . . . .
            . . . . .
            . # # # .
            . . . . .
            . . . . .
            `)
        basic.pause(2000)
        basic.showLeds(`
            . # # # .
            . # # # .
            . . . . .
            . . . . .
            . . . . .
            `)
        basic.pause(1000)
        beurt = false
        for (let index = 0; index < 2; index++) {
            if (nummer < aantal) {
                radio.sendNumber(nummer + 1)
            } else {
                radio.sendNumber(1)
            }
            basic.pause(100)
        }
        laatst = input.runningTime()
    } else if (laatst == 0) {
        basic.showNumber(nummer)
    } else if (input.runningTime() - laatst > 20000) {
    } else {
        basic.showLeds(`
            . # # # .
            . # # # .
            . . . . .
            . . . . .
            . . . . .
            `)
    }
})
radio.onReceivedNumber(function (receivedNumber) {
    laatst = input.runningTime()
    if (receivedNumber == nummer) {
        beurt = true
    }
})
input.onButtonPressed(Button.A, function () {
    if (laatst == 0 && nummer == 1) {
        for (let index = 0; index < 2; index++) {
            radio.sendNumber(0)
            basic.pause(100)
        }
        laatst = input.runningTime()
        beurt = true
    }
})
```

**Wat staat er nu?** _Is het langer dan 20 seconden geleden dat ik iets hoorde?_

## Oranje knipperen

Sleep in het nieuwe gat een ``||basic:toon lichtjes||`` met de **middelste rij** aan, net als oranje. Sleep eronder een ``||basic:pauzeer (ms)||`` van **500**, ``||basic:Wis scherm||`` en nog een ``||basic:pauzeer (ms)||`` van **500**.

```blocks
radio.setGroup(24)
let nummer = 1
let aantal = 2
let beurt = false
let laatst = 0
input.onButtonPressed(Button.B, function () {
    if (laatst == 0) {
        nummer += 1
        if (nummer > aantal) {
            nummer = 1
        }
    }
})
basic.forever(function () {
    if (beurt) {
        basic.showLeds(`
            . . . . .
            . . . . .
            . . . . .
            . # # # .
            . # # # .
            `)
        basic.pause(5000)
        basic.showLeds(`
            . . . . .
            . . . . .
            . # # # .
            . . . . .
            . . . . .
            `)
        basic.pause(2000)
        basic.showLeds(`
            . # # # .
            . # # # .
            . . . . .
            . . . . .
            . . . . .
            `)
        basic.pause(1000)
        beurt = false
        for (let index = 0; index < 2; index++) {
            if (nummer < aantal) {
                radio.sendNumber(nummer + 1)
            } else {
                radio.sendNumber(1)
            }
            basic.pause(100)
        }
        laatst = input.runningTime()
    } else if (laatst == 0) {
        basic.showNumber(nummer)
    } else if (input.runningTime() - laatst > 20000) {
        basic.showLeds(`
            . . . . .
            . . . . .
            . # # # .
            . . . . .
            . . . . .
            `)
        basic.pause(500)
        basic.clearScreen()
        basic.pause(500)
    } else {
        basic.showLeds(`
            . # # # .
            . # # # .
            . . . . .
            . . . . .
            . . . . .
            `)
    }
})
radio.onReceivedNumber(function (receivedNumber) {
    laatst = input.runningTime()
    if (receivedNumber == nummer) {
        beurt = true
    }
})
input.onButtonPressed(Button.A, function () {
    if (laatst == 0 && nummer == 1) {
        for (let index = 0; index < 2; index++) {
            radio.sendNumber(0)
            basic.pause(100)
        }
        laatst = input.runningTime()
        beurt = true
    }
})
```

## Probeer het

Nu doe je alsof er een bericht kwijtraakt. Klik onder de micro:bits op de **ronde pijltjes** om opnieuw te beginnen. Laat de onderste nu **ook op 1** staan: druk niet op B.

Klik bij de bovenste op **A**. Na zijn beurt geeft hij de beurt aan nummer **2**. Maar er is geen licht 2! De beurt komt dus nergens aan, net alsof het bericht kwijt is.

Wacht een halve minuut. Gaan ze **allebei** oranje knipperen? 🟠 Zet daarna de onderste weer op 2: klik op de ronde pijltjes en dan bij de onderste op B.

## 🧩 Nu: Een echt kruispunt @showdialog

**Wat:** Je bouwt twee verkeerslichten van karton en een kruispunt van papier.

**Nodig:** De twee micro:bits met batterijpakje, karton, stiften, plakband, een groot vel papier en speelgoedauto's.

## Op je echte micro:bits

Sluit de micro:bits één voor één aan met de **USB-kabel** en klik op ``|Downloaden|``. Ze krijgen allebei **hetzelfde** programma.

![De paarse knop Downloaden linksonder](https://uitvindlab.nl/microbit/img/downloaden.png)

## Bouwen: het verkeerslicht

Knip voor elk licht een strook karton, iets breder dan de micro:bit en twee keer zo hoog. Plak de micro:bit erop, met het scherm naar voren en de knoppen vrij. Plak het batterijpakje op de **achterkant**.

Teken naast het scherm drie rondjes: **rood** naast de bovenste rijen, **oranje** naast de middelste rij en **groen** naast de onderste rijen. Vouw onderaan een voetje, zodat het licht kan staan.

## Bouwen: het kruispunt

Teken op het grote vel twee wegen die elkaar **kruisen**, als een plusteken. Zet bij elke weg een verkeerslicht, aan de kant waar de auto's aankomen.

## Kies de nummers

Geef beide micro:bits stroom. Allebei laten ze een **1** zien. Druk bij één verkeerslicht op **B**, tot je een **2** ziet.

**Let op:** de lichten moeten elk een **ander** nummer hebben. Kijk dat goed na voordat je start!

## Rijden maar!

Druk op licht **1** op **A**. Rijd met je auto's: bij groen mag je over het kruispunt, bij oranje rem je, bij rood wacht je. 🚗

Speel je met z'n tweeën? Elk een weg. Wie heeft na 2 minuten de meeste auto's over het kruispunt gekregen?

## Test de storing

Haal bij één licht even de stekker van het **batterijpakje** eruit. Wat doet het andere licht? Binnen een halve minuut gaat het **oranje knipperen**. 👍

Opnieuw beginnen? Druk bij **allebei** op de **resetknop** op de achterkant. Kies de nummers opnieuw met B, en druk op licht 1 op A.

## 💡 Met drie of meer @showdialog

Heb je een **derde** micro:bit? Dan maak je een kruispunt met **drie** wegen, of een rotonde. 🔄

- Verander bij ``||variables:stel aantal in||`` de **2** in **3**, op **alle** micro:bits.
- Geef de lichten de nummers **1**, **2** en **3**.
- De beurt gaat nu rond: van 1 naar 2, naar 3, en weer naar 1.

Zo'n beurt die in een kring rondgaat, bestond ook echt in computernetwerken. Dat heette een **token ring**: alleen de computer met de token mocht iets sturen.

## Klaar! @showdialog

Geweldig! Je verkeerslichten werken echt **samen**. Je weet nu hoe je met een **beurt** zorgt dat er nooit twee tegelijk gaan, hoe je een bericht naar één **nummer** stuurt, en hoe een veilig systeem een **storing** opvangt. 🌟

🔑 **Geheime code: GROENEGOLF**. Typ hem op de lessenpagina bij deze les. Dan krijgt de les een vinkje en verdien je badges!

**Uitdagingen:**

1. Laat een licht een **piepje** geven als het op groen gaat, op een V2. Handig voor mensen die slecht zien!
2. Maak het groen **langer** voor een drukke weg. Tip: kies de pauze met een ``||logic:als||`` blok, afhankelijk van ``||variables:nummer||``.
3. Lastig: maak een **nachtstand**. Druk je op **A+B**, dan stuurt het licht een **9**. Elk licht dat een 9 hoort, gaat oranje knipperen.
