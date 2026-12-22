# Les 75: Ademhalingslampje

## Welkom! @showdialog

Soms ben je boos, druk of zenuwachtig. Dan helpt het vaak om even **rustig te ademen**. 🌬️

Je maakt een **ademhalingslampje**. Een vierkantje **groeit**: adem in. Het **krimpt**: adem uit. Na 10 keer ademen krijg je een lachje.

**Wat heb je nodig?** Je micro:bit en de USB-kabel of het batterijpakje.

## 💡 Rustig ademen @showdialog

Als je boos of zenuwachtig bent, gaat je adem vaak **snel**. Veel mensen merken dat ze **rustiger** worden als ze langzaam ademen.

Een fijne manier: adem in terwijl je tot **4** telt, en adem uit terwijl je weer tot **4** telt. Je lampje geeft de maat aan, zodat je niet hoeft te tellen.

Belangrijk: adem zoals het **fijn** voelt. Word je duizelig of voelt het raar? Stop dan en adem gewoon zoals altijd. 💙

**Wat:** Eerst maak je een vierkantje dat groeit als je op knop B drukt.

**Waarom:** Dat is het inademen.

## Knop B

Klik op ``||input:Invoer||`` en sleep ``||input:wanneer knop A wordt ingedrukt||`` naar het werkveld. Kies **B**.

```blocks
input.onButtonPressed(Button.B, function () {
})
```

**Waarom een knop?** Jij kiest zelf wanneer je begint. Druk op **B** en het lampje gaat ademen.

## Een puntje

Sleep ``||basic:toon lichtjes||`` in het blok van knop **B**. Klik alleen het **middelste** lampje aan.

```blocks
input.onButtonPressed(Button.B, function () {
    basic.showLeds(`
        . . . . .
        . . . . .
        . . # . .
        . . . . .
        . . . . .
        `)
})
```

## Een klein vierkant

Sleep ``||basic:toon pictogram||`` onder het puntje. Kies het **kleine vierkant**.

```blocks
input.onButtonPressed(Button.B, function () {
    basic.showLeds(`
        . . . . .
        . . . . .
        . . # . .
        . . . . .
        . . . . .
        `)
    basic.showIcon(IconNames.SmallSquare)
})
```

## Een groot vierkant

Sleep nog een ``||basic:toon pictogram||`` eronder. Kies het **grote vierkant**.

```blocks
input.onButtonPressed(Button.B, function () {
    basic.showLeds(`
        . . . . .
        . . . . .
        . . # . .
        . . . . .
        . . . . .
        `)
    basic.showIcon(IconNames.SmallSquare)
    basic.showIcon(IconNames.Square)
})
```

## Probeer het

Klik op knop **B** van de micro:bit op het scherm. Groeit het vierkantje? 🟥

Dat ging wel heel **snel**. Zo snel kun je niet inademen!

## 💡 Een doosje voor de wachttijd @showdialog

Elk plaatje moet langer blijven staan. Je kunt overal **pauzeer 1000** neerzetten. Maar wil je het later sneller of langzamer? Dan moet je al die getallen veranderen!

Slimmer: je maakt een **variabele**, een doosje met een naam erop. Je noemt hem **wacht**. Alle pauzes kijken in hetzelfde doosje. Verander je het getal in het doosje, dan veranderen ze **allemaal** tegelijk.

![Een doosje met het label diamanten en een getal erin](https://uitvindlab.nl/microbit/img/variabele.png)

## Maak een variabele

Klik op ``||variables:Variabelen||`` en dan op **Maak een variabele...** Noem hem **wacht** en klik op **Ok**.

```blocks
let wacht = 0
input.onButtonPressed(Button.B, function () {
    basic.showLeds(`
        . . . . .
        . . . . .
        . . # . .
        . . . . .
        . . . . .
        `)
    basic.showIcon(IconNames.SmallSquare)
    basic.showIcon(IconNames.Square)
})
```

## Een seconde

Sleep ``||variables:stel wacht in op 0||`` in ``||basic:bij opstarten||``. Typ **1000**.

```blocks
let wacht = 0
input.onButtonPressed(Button.B, function () {
    basic.showLeds(`
        . . . . .
        . . . . .
        . . # . .
        . . . . .
        . . . . .
        `)
    basic.showIcon(IconNames.SmallSquare)
    basic.showIcon(IconNames.Square)
})
wacht = 1000
```

**Wat betekent 1000?** De micro:bit telt in **milliseconden**. 1000 milliseconden is **1 seconde**.

## Wachten na het puntje

Sleep ``||basic:pauzeer (ms)||`` onder het **puntje**. Sleep het ronde blokje ``||variables:wacht||`` op het getal.

```blocks
let wacht = 0
input.onButtonPressed(Button.B, function () {
    basic.showLeds(`
        . . . . .
        . . . . .
        . . # . .
        . . . . .
        . . . . .
        `)
    basic.pause(wacht)
    basic.showIcon(IconNames.SmallSquare)
    basic.showIcon(IconNames.Square)
})
wacht = 1000
```

## Wachten na het kleine vierkant

Klik met de **rechtermuisknop** op ``||basic:pauzeer (ms) wacht||`` en kies **Dupliceren**. Zet de kopie onder het **kleine vierkant**.

```blocks
let wacht = 0
input.onButtonPressed(Button.B, function () {
    basic.showLeds(`
        . . . . .
        . . . . .
        . . # . .
        . . . . .
        . . . . .
        `)
    basic.pause(wacht)
    basic.showIcon(IconNames.SmallSquare)
    basic.pause(wacht)
    basic.showIcon(IconNames.Square)
})
wacht = 1000
```

## Wachten na het grote vierkant

Dupliceer nog een keer, en zet de kopie onder het **grote vierkant**.

```blocks
let wacht = 0
input.onButtonPressed(Button.B, function () {
    basic.showLeds(`
        . . . . .
        . . . . .
        . . # . .
        . . . . .
        . . . . .
        `)
    basic.pause(wacht)
    basic.showIcon(IconNames.SmallSquare)
    basic.pause(wacht)
    basic.showIcon(IconNames.Square)
    basic.pause(wacht)
})
wacht = 1000
```

## Probeer het

Klik op **B** en adem mee **in** terwijl het vierkant groeit. Tel zachtjes mee: 1, 2, 3, 4. Duurt het ongeveer **4 tellen**? 🌬️

## 🧩 Nu: Uitademen @showdialog

**Wat:** Na het grote vierkant krimpt hij weer: klein vierkant, puntje, leeg.

**Waarom:** Inademen alleen is maar de helft. Nu adem je ook weer **uit**.

## Krimpen: klein vierkant

Dupliceer ``||basic:toon pictogram||`` met het **kleine vierkant**. Zet de kopie helemaal **onderaan** in het blok van knop B.

```blocks
let wacht = 0
input.onButtonPressed(Button.B, function () {
    basic.showLeds(`
        . . . . .
        . . . . .
        . . # . .
        . . . . .
        . . . . .
        `)
    basic.pause(wacht)
    basic.showIcon(IconNames.SmallSquare)
    basic.pause(wacht)
    basic.showIcon(IconNames.Square)
    basic.pause(wacht)
    basic.showIcon(IconNames.SmallSquare)
})
wacht = 1000
```

## Wachten

Dupliceer ``||basic:pauzeer (ms) wacht||`` en zet de kopie eronder.

```blocks
let wacht = 0
input.onButtonPressed(Button.B, function () {
    basic.showLeds(`
        . . . . .
        . . . . .
        . . # . .
        . . . . .
        . . . . .
        `)
    basic.pause(wacht)
    basic.showIcon(IconNames.SmallSquare)
    basic.pause(wacht)
    basic.showIcon(IconNames.Square)
    basic.pause(wacht)
    basic.showIcon(IconNames.SmallSquare)
    basic.pause(wacht)
})
wacht = 1000
```

## Krimpen: puntje

Dupliceer het **puntje** (``||basic:toon lichtjes||``) en zet de kopie onderaan.

```blocks
let wacht = 0
input.onButtonPressed(Button.B, function () {
    basic.showLeds(`
        . . . . .
        . . . . .
        . . # . .
        . . . . .
        . . . . .
        `)
    basic.pause(wacht)
    basic.showIcon(IconNames.SmallSquare)
    basic.pause(wacht)
    basic.showIcon(IconNames.Square)
    basic.pause(wacht)
    basic.showIcon(IconNames.SmallSquare)
    basic.pause(wacht)
    basic.showLeds(`
        . . . . .
        . . . . .
        . . # . .
        . . . . .
        . . . . .
        `)
})
wacht = 1000
```

## Nog een keer wachten

Dupliceer weer een ``||basic:pauzeer (ms) wacht||`` en zet hem onderaan.

```blocks
let wacht = 0
input.onButtonPressed(Button.B, function () {
    basic.showLeds(`
        . . . . .
        . . . . .
        . . # . .
        . . . . .
        . . . . .
        `)
    basic.pause(wacht)
    basic.showIcon(IconNames.SmallSquare)
    basic.pause(wacht)
    basic.showIcon(IconNames.Square)
    basic.pause(wacht)
    basic.showIcon(IconNames.SmallSquare)
    basic.pause(wacht)
    basic.showLeds(`
        . . . . .
        . . . . .
        . . # . .
        . . . . .
        . . . . .
        `)
    basic.pause(wacht)
})
wacht = 1000
```

## Krimpen: leeg

Klik op ``||basic:Basis||`` en dan op **...meer**. Sleep ``||basic:Wis scherm||`` onderaan. Dupliceer daarna nog één ``||basic:pauzeer (ms) wacht||`` en zet hem eronder.

```blocks
let wacht = 0
input.onButtonPressed(Button.B, function () {
    basic.showLeds(`
        . . . . .
        . . . . .
        . . # . .
        . . . . .
        . . . . .
        `)
    basic.pause(wacht)
    basic.showIcon(IconNames.SmallSquare)
    basic.pause(wacht)
    basic.showIcon(IconNames.Square)
    basic.pause(wacht)
    basic.showIcon(IconNames.SmallSquare)
    basic.pause(wacht)
    basic.showLeds(`
        . . . . .
        . . . . .
        . . # . .
        . . . . .
        . . . . .
        `)
    basic.pause(wacht)
    basic.clearScreen()
    basic.pause(wacht)
})
wacht = 1000
```

## Probeer het

Klik op **B**. Adem **in** als het vierkant groeit, en **uit** als het krimpt. Voel je hoe je adem langzamer wordt? 🌬️

## 🧩 Nu: Fel en zacht @showdialog

**Wat:** Bij inademen zijn de lampjes **fel**. Bij uitademen worden ze **zachter**.

**Waarom:** Zo voelt uitademen nog rustiger, alsof het lampje ook ontspant.

## Fel bij inademen

Klik op ``||led:Led||`` en dan op **...meer**. Sleep ``||led:stel helderheid in op||`` helemaal **bovenaan** in het blok van knop B. Typ **255**.

```blocks
let wacht = 0
input.onButtonPressed(Button.B, function () {
    led.setBrightness(255)
    basic.showLeds(`
        . . . . .
        . . . . .
        . . # . .
        . . . . .
        . . . . .
        `)
    basic.pause(wacht)
    basic.showIcon(IconNames.SmallSquare)
    basic.pause(wacht)
    basic.showIcon(IconNames.Square)
    basic.pause(wacht)
    basic.showIcon(IconNames.SmallSquare)
    basic.pause(wacht)
    basic.showLeds(`
        . . . . .
        . . . . .
        . . # . .
        . . . . .
        . . . . .
        `)
    basic.pause(wacht)
    basic.clearScreen()
    basic.pause(wacht)
})
wacht = 1000
```

**Wat doet dit blokje?** Het zegt hoe fel de lampjes zijn: **0** is uit, **255** is zo fel mogelijk.

## Zacht bij uitademen

Dupliceer ``||led:stel helderheid in op 255||``. Zet de kopie **onder** de pauze na het grote vierkant, dus vlak **boven** het tweede kleine vierkant. Typ **60**.

```blocks
let wacht = 0
input.onButtonPressed(Button.B, function () {
    led.setBrightness(255)
    basic.showLeds(`
        . . . . .
        . . . . .
        . . # . .
        . . . . .
        . . . . .
        `)
    basic.pause(wacht)
    basic.showIcon(IconNames.SmallSquare)
    basic.pause(wacht)
    basic.showIcon(IconNames.Square)
    basic.pause(wacht)
    led.setBrightness(60)
    basic.showIcon(IconNames.SmallSquare)
    basic.pause(wacht)
    basic.showLeds(`
        . . . . .
        . . . . .
        . . # . .
        . . . . .
        . . . . .
        `)
    basic.pause(wacht)
    basic.clearScreen()
    basic.pause(wacht)
})
wacht = 1000
```

## Probeer het

Klik op **B**. Is het vierkant **fel** bij het groeien en **zacht** bij het krimpen? ✨

## 💡 Tien keer @showdialog

Eén keer ademen is kort. Tien keer rustig ademen is fijn. Daar gebruik je een **lus**: blokken die een paar keer achter elkaar gebeuren.

![Blokjes die in een rondje met een pijl steeds opnieuw worden gedaan](https://uitvindlab.nl/microbit/img/lus.png)

Je wilt ook **zien** hoeveel keer je al hebt geademd. Daarom tel je mee in een tweede doosje: **adem**. Na elke ademhaling komt er **1** bij.

**Wat:** Je zet alles in een lus die 10 keer gaat, en telt mee.

**Waarom:** Zo adem je 10 keer rustig achter elkaar.

## Een lus

Klik op ``||loops:Lussen||`` en sleep ``||loops:4 keer herhalen||`` naar een **leeg** plekje op het werkveld. Typ **10**.

```blocks
let wacht = 0
input.onButtonPressed(Button.B, function () {
    led.setBrightness(255)
    basic.showLeds(`
        . . . . .
        . . . . .
        . . # . .
        . . . . .
        . . . . .
        `)
    basic.pause(wacht)
    basic.showIcon(IconNames.SmallSquare)
    basic.pause(wacht)
    basic.showIcon(IconNames.Square)
    basic.pause(wacht)
    led.setBrightness(60)
    basic.showIcon(IconNames.SmallSquare)
    basic.pause(wacht)
    basic.showLeds(`
        . . . . .
        . . . . .
        . . # . .
        . . . . .
        . . . . .
        `)
    basic.pause(wacht)
    basic.clearScreen()
    basic.pause(wacht)
})
wacht = 1000
for (let index = 0; index < 10; index++) {
}
```

**Let op:** in de hint staat de lus onder ``||basic:bij opstarten||``. Bij jou ligt hij los op het werkveld. Dat is goed, hij gaat zo naar knop B.

## Alles in de lus

Pak ``||led:stel helderheid in op 255||`` bovenaan in knop B vast. Alle blokken eronder gaan mee. Sleep ze samen **in** de lus.

```blocks
let wacht = 0
input.onButtonPressed(Button.B, function () {
})
wacht = 1000
for (let index = 0; index < 10; index++) {
    led.setBrightness(255)
    basic.showLeds(`
        . . . . .
        . . . . .
        . . # . .
        . . . . .
        . . . . .
        `)
    basic.pause(wacht)
    basic.showIcon(IconNames.SmallSquare)
    basic.pause(wacht)
    basic.showIcon(IconNames.Square)
    basic.pause(wacht)
    led.setBrightness(60)
    basic.showIcon(IconNames.SmallSquare)
    basic.pause(wacht)
    basic.showLeds(`
        . . . . .
        . . . . .
        . . # . .
        . . . . .
        . . . . .
        `)
    basic.pause(wacht)
    basic.clearScreen()
    basic.pause(wacht)
}
```

## De lus in knop B

Pak de lus vast en sleep hem terug **in** het lege blok van knop B.

```blocks
let wacht = 0
input.onButtonPressed(Button.B, function () {
    for (let index = 0; index < 10; index++) {
        led.setBrightness(255)
        basic.showLeds(`
            . . . . .
            . . . . .
            . . # . .
            . . . . .
            . . . . .
            `)
        basic.pause(wacht)
        basic.showIcon(IconNames.SmallSquare)
        basic.pause(wacht)
        basic.showIcon(IconNames.Square)
        basic.pause(wacht)
        led.setBrightness(60)
        basic.showIcon(IconNames.SmallSquare)
        basic.pause(wacht)
        basic.showLeds(`
            . . . . .
            . . . . .
            . . # . .
            . . . . .
            . . . . .
            `)
        basic.pause(wacht)
        basic.clearScreen()
        basic.pause(wacht)
    }
})
wacht = 1000
```

## 🧩 Nu: Meetellen @showdialog

**Wat:** Je maakt het doosje **adem**. Na elke ademhaling komt er 1 bij, en dat getal zie je even.

**Waarom:** Zo weet je hoe ver je bent, zonder zelf te tellen.

## Maak een variabele

Klik op ``||variables:Variabelen||`` en maak nog een variabele: **adem**.

```blocks
let adem = 0
let wacht = 0
input.onButtonPressed(Button.B, function () {
    for (let index = 0; index < 10; index++) {
        led.setBrightness(255)
        basic.showLeds(`
            . . . . .
            . . . . .
            . . # . .
            . . . . .
            . . . . .
            `)
        basic.pause(wacht)
        basic.showIcon(IconNames.SmallSquare)
        basic.pause(wacht)
        basic.showIcon(IconNames.Square)
        basic.pause(wacht)
        led.setBrightness(60)
        basic.showIcon(IconNames.SmallSquare)
        basic.pause(wacht)
        basic.showLeds(`
            . . . . .
            . . . . .
            . . # . .
            . . . . .
            . . . . .
            `)
        basic.pause(wacht)
        basic.clearScreen()
        basic.pause(wacht)
    }
})
wacht = 1000
```

## Begin bij 0

Sleep ``||variables:stel adem in op 0||`` in het blok van knop B, **boven** de lus. Kies **adem** in het lijstje.

```blocks
let adem = 0
let wacht = 0
input.onButtonPressed(Button.B, function () {
    adem = 0
    for (let index = 0; index < 10; index++) {
        led.setBrightness(255)
        basic.showLeds(`
            . . . . .
            . . . . .
            . . # . .
            . . . . .
            . . . . .
            `)
        basic.pause(wacht)
        basic.showIcon(IconNames.SmallSquare)
        basic.pause(wacht)
        basic.showIcon(IconNames.Square)
        basic.pause(wacht)
        led.setBrightness(60)
        basic.showIcon(IconNames.SmallSquare)
        basic.pause(wacht)
        basic.showLeds(`
            . . . . .
            . . . . .
            . . # . .
            . . . . .
            . . . . .
            `)
        basic.pause(wacht)
        basic.clearScreen()
        basic.pause(wacht)
    }
})
wacht = 1000
```

**Waarom?** Druk je later nog een keer op B, dan begint het tellen weer bij **0**.

## Eentje erbij

Sleep ``||variables:verander adem met 1||`` helemaal **onderaan** in de lus.

```blocks
let adem = 0
let wacht = 0
input.onButtonPressed(Button.B, function () {
    adem = 0
    for (let index = 0; index < 10; index++) {
        led.setBrightness(255)
        basic.showLeds(`
            . . . . .
            . . . . .
            . . # . .
            . . . . .
            . . . . .
            `)
        basic.pause(wacht)
        basic.showIcon(IconNames.SmallSquare)
        basic.pause(wacht)
        basic.showIcon(IconNames.Square)
        basic.pause(wacht)
        led.setBrightness(60)
        basic.showIcon(IconNames.SmallSquare)
        basic.pause(wacht)
        basic.showLeds(`
            . . . . .
            . . . . .
            . . # . .
            . . . . .
            . . . . .
            `)
        basic.pause(wacht)
        basic.clearScreen()
        basic.pause(wacht)
        adem += 1
    }
})
wacht = 1000
```

## Laat zien hoeveel

Sleep ``||basic:toon nummer||`` eronder, nog in de lus. Sleep het ronde blokje ``||variables:adem||`` op de **0**.

```blocks
let adem = 0
let wacht = 0
input.onButtonPressed(Button.B, function () {
    adem = 0
    for (let index = 0; index < 10; index++) {
        led.setBrightness(255)
        basic.showLeds(`
            . . . . .
            . . . . .
            . . # . .
            . . . . .
            . . . . .
            `)
        basic.pause(wacht)
        basic.showIcon(IconNames.SmallSquare)
        basic.pause(wacht)
        basic.showIcon(IconNames.Square)
        basic.pause(wacht)
        led.setBrightness(60)
        basic.showIcon(IconNames.SmallSquare)
        basic.pause(wacht)
        basic.showLeds(`
            . . . . .
            . . . . .
            . . # . .
            . . . . .
            . . . . .
            `)
        basic.pause(wacht)
        basic.clearScreen()
        basic.pause(wacht)
        adem += 1
        basic.showNumber(adem)
    }
})
wacht = 1000
```

## Een lachje

Sleep ``||basic:toon pictogram||`` **onder** de lus (niet erin). Kies het **blije** gezicht. 😊

```blocks
let adem = 0
let wacht = 0
input.onButtonPressed(Button.B, function () {
    adem = 0
    for (let index = 0; index < 10; index++) {
        led.setBrightness(255)
        basic.showLeds(`
            . . . . .
            . . . . .
            . . # . .
            . . . . .
            . . . . .
            `)
        basic.pause(wacht)
        basic.showIcon(IconNames.SmallSquare)
        basic.pause(wacht)
        basic.showIcon(IconNames.Square)
        basic.pause(wacht)
        led.setBrightness(60)
        basic.showIcon(IconNames.SmallSquare)
        basic.pause(wacht)
        basic.showLeds(`
            . . . . .
            . . . . .
            . . # . .
            . . . . .
            . . . . .
            `)
        basic.pause(wacht)
        basic.clearScreen()
        basic.pause(wacht)
        adem += 1
        basic.showNumber(adem)
    }
    basic.showIcon(IconNames.Happy)
})
wacht = 1000
```

**Wat doet dit?** Pas als de lus 10 keer klaar is, komt de micro:bit hier. Dan krijg je een lachje: goed gedaan!

## Probeer het

Klik op **B**. Zie je na elke ademhaling een getal: 1, 2, 3...? Na **10** komt het lachje. Even geduld: dat duurt ruim een minuut. ⏳

## 🧩 Nu: Snel of langzaam @showdialog

**Wat:** Met knop **A** maak je het lampje langzamer. Te langzaam? Dan begint hij weer snel.

**Waarom:** De een ademt sneller dan de ander. Zo past het lampje bij **jou**.

## Knop A

Sleep ``||input:wanneer knop A wordt ingedrukt||`` naar het werkveld.

```blocks
let adem = 0
let wacht = 0
input.onButtonPressed(Button.A, function () {
})
input.onButtonPressed(Button.B, function () {
    adem = 0
    for (let index = 0; index < 10; index++) {
        led.setBrightness(255)
        basic.showLeds(`
            . . . . .
            . . . . .
            . . # . .
            . . . . .
            . . . . .
            `)
        basic.pause(wacht)
        basic.showIcon(IconNames.SmallSquare)
        basic.pause(wacht)
        basic.showIcon(IconNames.Square)
        basic.pause(wacht)
        led.setBrightness(60)
        basic.showIcon(IconNames.SmallSquare)
        basic.pause(wacht)
        basic.showLeds(`
            . . . . .
            . . . . .
            . . # . .
            . . . . .
            . . . . .
            `)
        basic.pause(wacht)
        basic.clearScreen()
        basic.pause(wacht)
        adem += 1
        basic.showNumber(adem)
    }
    basic.showIcon(IconNames.Happy)
})
wacht = 1000
```

## Langzamer

Sleep ``||variables:verander adem met 1||`` in het blok van knop A. Kies **wacht** in het lijstje en typ **250**.

```blocks
let adem = 0
let wacht = 0
input.onButtonPressed(Button.A, function () {
    wacht += 250
})
input.onButtonPressed(Button.B, function () {
    adem = 0
    for (let index = 0; index < 10; index++) {
        led.setBrightness(255)
        basic.showLeds(`
            . . . . .
            . . . . .
            . . # . .
            . . . . .
            . . . . .
            `)
        basic.pause(wacht)
        basic.showIcon(IconNames.SmallSquare)
        basic.pause(wacht)
        basic.showIcon(IconNames.Square)
        basic.pause(wacht)
        led.setBrightness(60)
        basic.showIcon(IconNames.SmallSquare)
        basic.pause(wacht)
        basic.showLeds(`
            . . . . .
            . . . . .
            . . # . .
            . . . . .
            . . . . .
            `)
        basic.pause(wacht)
        basic.clearScreen()
        basic.pause(wacht)
        adem += 1
        basic.showNumber(adem)
    }
    basic.showIcon(IconNames.Happy)
})
wacht = 1000
```

**Wat doet dit?** Elke druk op A maakt elk plaatje een **kwart seconde** langer. Je ademt dus langzamer.

## Te langzaam?

Sleep ``||logic:als dan||`` onder ``||variables:verander wacht met 250||``.

```blocks
let adem = 0
let wacht = 0
input.onButtonPressed(Button.A, function () {
    wacht += 250
    if (true) {
    }
})
input.onButtonPressed(Button.B, function () {
    adem = 0
    for (let index = 0; index < 10; index++) {
        led.setBrightness(255)
        basic.showLeds(`
            . . . . .
            . . . . .
            . . # . .
            . . . . .
            . . . . .
            `)
        basic.pause(wacht)
        basic.showIcon(IconNames.SmallSquare)
        basic.pause(wacht)
        basic.showIcon(IconNames.Square)
        basic.pause(wacht)
        led.setBrightness(60)
        basic.showIcon(IconNames.SmallSquare)
        basic.pause(wacht)
        basic.showLeds(`
            . . . . .
            . . . . .
            . . # . .
            . . . . .
            . . . . .
            `)
        basic.pause(wacht)
        basic.clearScreen()
        basic.pause(wacht)
        adem += 1
        basic.showNumber(adem)
    }
    basic.showIcon(IconNames.Happy)
})
wacht = 1000
```

## Groter dan 1500

Sleep ``||logic:0 < 0||`` op het woord **waar** en kies **>**. Sleep ``||variables:wacht||`` op de eerste 0 en typ **1500** op de tweede.

```blocks
let adem = 0
let wacht = 0
input.onButtonPressed(Button.A, function () {
    wacht += 250
    if (wacht > 1500) {
    }
})
input.onButtonPressed(Button.B, function () {
    adem = 0
    for (let index = 0; index < 10; index++) {
        led.setBrightness(255)
        basic.showLeds(`
            . . . . .
            . . . . .
            . . # . .
            . . . . .
            . . . . .
            `)
        basic.pause(wacht)
        basic.showIcon(IconNames.SmallSquare)
        basic.pause(wacht)
        basic.showIcon(IconNames.Square)
        basic.pause(wacht)
        led.setBrightness(60)
        basic.showIcon(IconNames.SmallSquare)
        basic.pause(wacht)
        basic.showLeds(`
            . . . . .
            . . . . .
            . . # . .
            . . . . .
            . . . . .
            `)
        basic.pause(wacht)
        basic.clearScreen()
        basic.pause(wacht)
        adem += 1
        basic.showNumber(adem)
    }
    basic.showIcon(IconNames.Happy)
})
wacht = 1000
```

## Weer snel

Dupliceer ``||variables:stel wacht in op 1000||`` uit ``||basic:bij opstarten||`` en sleep de kopie in het **dan**-gat. Typ **500**.

```blocks
let adem = 0
let wacht = 0
input.onButtonPressed(Button.A, function () {
    wacht += 250
    if (wacht > 1500) {
        wacht = 500
    }
})
input.onButtonPressed(Button.B, function () {
    adem = 0
    for (let index = 0; index < 10; index++) {
        led.setBrightness(255)
        basic.showLeds(`
            . . . . .
            . . . . .
            . . # . .
            . . . . .
            . . . . .
            `)
        basic.pause(wacht)
        basic.showIcon(IconNames.SmallSquare)
        basic.pause(wacht)
        basic.showIcon(IconNames.Square)
        basic.pause(wacht)
        led.setBrightness(60)
        basic.showIcon(IconNames.SmallSquare)
        basic.pause(wacht)
        basic.showLeds(`
            . . . . .
            . . . . .
            . . # . .
            . . . . .
            . . . . .
            `)
        basic.pause(wacht)
        basic.clearScreen()
        basic.pause(wacht)
        adem += 1
        basic.showNumber(adem)
    }
    basic.showIcon(IconNames.Happy)
})
wacht = 1000
```

**Wat doet dit?** A maakt het steeds langzamer: 1000, 1250, 1500. Nog een keer A? Dan begint hij weer **snel**, bij 500.

## 🧩 Nu: Op je echte micro:bit @showdialog

**Wat:** Je zet het lampje op je micro:bit en ademt mee.

**Waarom:** Zo kun je hem altijd gebruiken als je even rust nodig hebt.

## Download

Sluit je micro:bit aan met de **USB-kabel** en klik op ``|Downloaden|``. Met het batterijpakje kun je hem overal mee naartoe nemen.

![De paarse knop Downloaden linksonder](https://uitvindlab.nl/microbit/img/downloaden.png)

## Rustig ademen

Ga lekker zitten. Leg de micro:bit voor je neer en druk op **B**. Adem **in** door je neus als het vierkant groeit. Adem **uit** door je mond als het krimpt. 🌬️

Gaat het te snel of te langzaam? Druk op **A** tot het fijn voelt. Het nieuwe tempo begint bij het volgende plaatje.

## Hoe voel je je?

Na het lachje: voel je je anders dan ervoor? Rustiger, slaperiger, of juist niks? Iedereen voelt het anders, en dat is goed.

**Tip:** leg het lampje naast je bed, of gebruik het als je ergens zenuwachtig voor bent. 💙

## Klaar! @showdialog

Mooi gedaan! Je hebt een **ademhalingslampje** gemaakt dat je helpt om rustig te worden. 🌟

🔑 **Geheime code: RUSTPUNT**. Typ hem op de lessenpagina bij deze les. Dan krijgt de les een vinkje en verdien je badges!

**Uitdagingen:**

1. Verander de **10** in de lus in **5**, voor een korte rustpauze.
2. Laat bij het lachje ook een zacht melodietje spelen met ``||music:speel melodie||``.
3. Lastig: maak het **uitademen langer** dan het inademen. Maak een tweede variabele **uit** voor de pauzes bij het krimpen, en geef hem **1500**.
