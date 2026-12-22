# Les 80: Schildpad

## Welkom! @showdialog

Op je micro:bit woont een kleine **schildpad**. 🐢 Overal waar hij loopt, laat hij een **spoor** van lampjes achter.

Jij vertelt hem wat hij moet doen: **vooruit**, **draai rechts**. Zo tekent hij een **vierkant**, een **slakkenhuis** en een **scanner** die heen en weer zoeft.

Je maakt daarvoor je **eigen blokken**!

**Wat heb je nodig?** Alleen je micro:bit en de USB-kabel.

## 💡 Een robot-schildpad met een pen @showdialog

Lang geleden, toen computers nog zo groot waren als een kast, bedachten onderzoekers de programmeertaal **Logo**. Speciaal voor kinderen!

Bij Logo hoorde een robot-**schildpad** met een **pen** eronder. Kinderen typten: _vooruit 10, draai rechts_. De schildpad reed over een groot vel papier en tekende mee. ✏️

Zo leerden kinderen programmeren door te **tekenen**. Dat ga jij nu ook doen.

## 💡 Waar is de schildpad? @showdialog

De schildpad moet twee dingen onthouden:

- **Waar** hij staat: kolom **x** (0 links, 4 rechts) en rij **y** (0 boven, 4 onder).
- **Welke kant** hij op kijkt: zijn **richting**. **0** is rechts, **1** is omlaag, **2** is links, **3** is omhoog.

Draait hij **rechtsom**, dan gaat zijn richting **1 omhoog**. Net als de wijzers van een klok: rechts, omlaag, links, omhoog. 🕐

**Wat:** Je maakt drie doosjes: **x**, **y** en **richting**.

## Maak x en y

Klik op ``||variables:Variabelen||`` en dan op **Maak een variabele...** Maak er een met de naam **x** en daarna nog een met de naam **y**.

```blocks
let x = 0
let y = 0
```

## Maak richting

Maak nog een variabele en noem hem **richting**.

```blocks
let x = 0
let y = 0
let richting = 0
```

**Wat staat er in de doosjes?** Allemaal **0**. De schildpad begint dus **linksboven** en kijkt naar **rechts**.

## 💡 Wat is een functie? @showdialog

Een **functie** is een **eigen blok** dat je zelf maakt. Je geeft het een naam en zet er blokjes in.

Het is net als een **recept**. In het recept _pannenkoek bakken_ staan alle stapjes. Daarna zeg je alleen nog: "bak een pannenkoek!" 🥞

Jij maakt de functie **vooruit**. Daarin staat hoe de schildpad één stapje zet. Daarna hoef je alleen nog **vooruit** te zeggen.

**Wat:** Je maakt de functie **vooruit**.

**Waarom:** Zo hoef je het stappen maar **één keer** te bouwen.

## Maak een functie

Klik op **Geavanceerd** en dan op ``||functions:Functies||``. Klik op **Maak een functie...**, klik op **doeIets** en typ **vooruit**. Klik op **Klaar**.

```blocks
let x = 0
let y = 0
let richting = 0
function vooruit () {
}
```

## Een keuze

Klik op ``||logic:Logisch||`` en sleep ``||logic:als dan||`` in ``||functions:functie vooruit||``.

```blocks
let x = 0
let y = 0
let richting = 0
function vooruit () {
    if (true) {
    }
}
```

## Kijkt hij naar rechts?

Sleep ``||logic:0 = 0||`` op het woord **waar**. Sleep ``||variables:richting||`` op de **eerste 0**.

```blocks
let x = 0
let y = 0
let richting = 0
function vooruit () {
    if (richting == 0) {
    }
}
```

## Een stap naar rechts

Sleep ``||variables:verander x met 1||`` in het ``||logic:als||``-blok. Klik op het lijstje en kies **x** als het er niet al staat.

```blocks
let x = 0
let y = 0
let richting = 0
function vooruit () {
    if (richting == 0) {
        x += 1
    }
}
```

**Wat staat er nu?** _Als de schildpad naar rechts kijkt (0), dan gaat x 1 omhoog._ Hij stapt één lampje naar **rechts**.

## Omlaag

Klik met de **rechtermuisknop** op het ``||logic:als||``-blok en kies **Dupliceren**. Zet de kopie eronder. Maak er: **als richting = 1, dan verander y met 1**.

```blocks
let x = 0
let y = 0
let richting = 0
function vooruit () {
    if (richting == 0) {
        x += 1
    }
    if (richting == 1) {
        y += 1
    }
}
```

**Waarom y?** **y** is de rij. Gaat y omhoog, dan zakt de schildpad een rij **omlaag**.

## Links

Dupliceer nog een keer. Maak er: **als richting = 2, dan verander x met -1**.

```blocks
let x = 0
let y = 0
let richting = 0
function vooruit () {
    if (richting == 0) {
        x += 1
    }
    if (richting == 1) {
        y += 1
    }
    if (richting == 2) {
        x += -1
    }
}
```

**Let op:** Het is **-1**, met een minteken. Dan gaat hij een stapje **terug**, naar links.

## Omhoog

Dupliceer nog een laatste keer. Maak er: **als richting = 3, dan verander y met -1**.

```blocks
let x = 0
let y = 0
let richting = 0
function vooruit () {
    if (richting == 0) {
        x += 1
    }
    if (richting == 1) {
        y += 1
    }
    if (richting == 2) {
        x += -1
    }
    if (richting == 3) {
        y += -1
    }
}
```

## Het spoor tekenen

Klik op ``||led:Led||`` en sleep ``||led:teken x 0 y 0||`` onderaan in de functie. Sleep ``||variables:x||`` op de **x** en ``||variables:y||`` op de **y**.

```blocks
let x = 0
let y = 0
let richting = 0
function vooruit () {
    if (richting == 0) {
        x += 1
    }
    if (richting == 1) {
        y += 1
    }
    if (richting == 2) {
        x += -1
    }
    if (richting == 3) {
        y += -1
    }
    led.plot(x, y)
}
```

**Wat doet dit blokje?** Het zet het lampje aan waar de schildpad **nu** staat. Dat is zijn spoor.

## Rustig aan

Sleep ``||basic:pauzeer (ms) 100||`` onder het teken-blok. Kies **200**.

```blocks
let x = 0
let y = 0
let richting = 0
function vooruit () {
    if (richting == 0) {
        x += 1
    }
    if (richting == 1) {
        y += 1
    }
    if (richting == 2) {
        x += -1
    }
    if (richting == 3) {
        y += -1
    }
    led.plot(x, y)
    basic.pause(200)
}
```

**Waarom?** Anders is de schildpad zo snel dat je hem niet ziet lopen.

## 🧩 Nu: Rechtsaf draaien @showdialog

**Wat:** Je maakt nog een functie: **draaiRechts**. Daarin gaat de richting 1 omhoog.

**Waarom:** Na **3** (omhoog) komt weer **0** (rechts). Een rondje is vol, net als bij een klok die na 12 weer bij 1 begint.

## Nog een functie

Klik weer op **Maak een functie...** Typ **draaiRechts** in plaats van **doeIets** en klik op **Klaar**.

```blocks
let x = 0
let y = 0
let richting = 0
function draaiRechts () {
}
function vooruit () {
    if (richting == 0) {
        x += 1
    }
    if (richting == 1) {
        y += 1
    }
    if (richting == 2) {
        x += -1
    }
    if (richting == 3) {
        y += -1
    }
    led.plot(x, y)
    basic.pause(200)
}
```

## Een kwartslag

Sleep ``||variables:verander richting met 1||`` in ``||functions:functie draaiRechts||``. Kies **richting** in het lijstje.

```blocks
let x = 0
let y = 0
let richting = 0
function draaiRechts () {
    richting += 1
}
function vooruit () {
    if (richting == 0) {
        x += 1
    }
    if (richting == 1) {
        y += 1
    }
    if (richting == 2) {
        x += -1
    }
    if (richting == 3) {
        y += -1
    }
    led.plot(x, y)
    basic.pause(200)
}
```

## Na 3 komt 0

Dupliceer één van de ``||logic:als||``-blokken uit **vooruit** en zet hem onder ``||variables:verander richting met 1||``. Maak er: **als richting = 4, dan ...**

```blocks
let x = 0
let y = 0
let richting = 0
function draaiRechts () {
    richting += 1
    if (richting == 4) {
        x += 1
    }
}
function vooruit () {
    if (richting == 0) {
        x += 1
    }
    if (richting == 1) {
        y += 1
    }
    if (richting == 2) {
        x += -1
    }
    if (richting == 3) {
        y += -1
    }
    led.plot(x, y)
    basic.pause(200)
}
```

## Weer naar rechts

Sleep ``||variables:verander x met 1||`` uit de kopie naar de **prullenbak**. Sleep ``||variables:stel richting in op 0||`` in de plaats.

```blocks
let x = 0
let y = 0
let richting = 0
function draaiRechts () {
    richting += 1
    if (richting == 4) {
        richting = 0
    }
}
function vooruit () {
    if (richting == 0) {
        x += 1
    }
    if (richting == 1) {
        y += 1
    }
    if (richting == 2) {
        x += -1
    }
    if (richting == 3) {
        y += -1
    }
    led.plot(x, y)
    basic.pause(200)
}
```

## 💡 Een lus in een lus @showdialog

Een **vierkant** is: 4 stapjes vooruit, rechtsaf. En dat **4 keer**.

Dat is een **lus in een lus**! De binnenste lus doet 4 stapjes. De buitenste lus doet de hele kant 4 keer.

Net als een dansje: **klap 4 keer** en draai een kwartslag. Doe dat hele dansje **4 keer**. 💃 Samen zijn dat 16 klappen, maar je hoeft het maar één keer uit te leggen.

**Wat:** Druk je op **A**, dan tekent de schildpad een vierkant langs de rand.

## Knop A

Sleep ``||input:wanneer knop A wordt ingedrukt||`` naar het werkveld.

```blocks
let x = 0
let y = 0
let richting = 0
function draaiRechts () {
    richting += 1
    if (richting == 4) {
        richting = 0
    }
}
function vooruit () {
    if (richting == 0) {
        x += 1
    }
    if (richting == 1) {
        y += 1
    }
    if (richting == 2) {
        x += -1
    }
    if (richting == 3) {
        y += -1
    }
    led.plot(x, y)
    basic.pause(200)
}
input.onButtonPressed(Button.A, function () {
})
```

## De buitenste lus

Klik op ``||loops:Lussen||`` en sleep ``||loops:4 keer herhalen||`` in ``||input:wanneer knop A wordt ingedrukt||``.

```blocks
let x = 0
let y = 0
let richting = 0
function draaiRechts () {
    richting += 1
    if (richting == 4) {
        richting = 0
    }
}
function vooruit () {
    if (richting == 0) {
        x += 1
    }
    if (richting == 1) {
        y += 1
    }
    if (richting == 2) {
        x += -1
    }
    if (richting == 3) {
        y += -1
    }
    led.plot(x, y)
    basic.pause(200)
}
input.onButtonPressed(Button.A, function () {
    for (let index = 0; index < 4; index++) {
    }
})
```

## De binnenste lus

Sleep nog een ``||loops:4 keer herhalen||`` **in** de eerste.

```blocks
let x = 0
let y = 0
let richting = 0
function draaiRechts () {
    richting += 1
    if (richting == 4) {
        richting = 0
    }
}
function vooruit () {
    if (richting == 0) {
        x += 1
    }
    if (richting == 1) {
        y += 1
    }
    if (richting == 2) {
        x += -1
    }
    if (richting == 3) {
        y += -1
    }
    led.plot(x, y)
    basic.pause(200)
}
input.onButtonPressed(Button.A, function () {
    for (let index = 0; index < 4; index++) {
        for (let index2 = 0; index2 < 4; index2++) {
        }
    }
})
```

## Vooruit!

Klik op ``||functions:Functies||`` en sleep ``||functions:aanroep vooruit||`` in de **binnenste** lus.

```blocks
let x = 0
let y = 0
let richting = 0
function draaiRechts () {
    richting += 1
    if (richting == 4) {
        richting = 0
    }
}
function vooruit () {
    if (richting == 0) {
        x += 1
    }
    if (richting == 1) {
        y += 1
    }
    if (richting == 2) {
        x += -1
    }
    if (richting == 3) {
        y += -1
    }
    led.plot(x, y)
    basic.pause(200)
}
input.onButtonPressed(Button.A, function () {
    for (let index = 0; index < 4; index++) {
        for (let index2 = 0; index2 < 4; index2++) {
            vooruit()
        }
    }
})
```

**Wat doet dit blokje?** Het doet **alles** wat in jouw functie **vooruit** staat. Eén blokje, en de schildpad zet een stap!

## Rechtsaf

Sleep ``||functions:aanroep draaiRechts||`` **onder** de binnenste lus, maar nog **in** de buitenste.

```blocks
let x = 0
let y = 0
let richting = 0
function draaiRechts () {
    richting += 1
    if (richting == 4) {
        richting = 0
    }
}
function vooruit () {
    if (richting == 0) {
        x += 1
    }
    if (richting == 1) {
        y += 1
    }
    if (richting == 2) {
        x += -1
    }
    if (richting == 3) {
        y += -1
    }
    led.plot(x, y)
    basic.pause(200)
}
input.onButtonPressed(Button.A, function () {
    for (let index = 0; index < 4; index++) {
        for (let index2 = 0; index2 < 4; index2++) {
            vooruit()
        }
        draaiRechts()
    }
})
```

## Probeer het

Klik op het scherm op knop **A**. Loopt de schildpad langs de **rand** en tekent hij een vierkant? 🟥

Hij eindigt weer linksboven, kijkend naar rechts. Precies waar hij begon!

## 🧩 Nu: Een slakkenhuis @showdialog

**Wat:** Met knop **B** tekent de schildpad een **spiraal**, als een slakkenhuis. 🐌 Eerst 3 lange kanten van 4 stappen, dan 2 korte kanten van 2 stappen.

**Waarom:** Zo zie je dat je met dezelfde twee functies heel andere tekeningen maakt.

Eerst maak je nog een functie: **begin**. Die zet de schildpad terug op de start.

## Functie begin

Maak nog een functie en noem hem **begin**. Sleep ``||basic:Wis scherm||`` erin. Je vindt hem bij ``||basic:Basis||`` onder **meer**.

```blocks
let x = 0
let y = 0
let richting = 0
function draaiRechts () {
    richting += 1
    if (richting == 4) {
        richting = 0
    }
}
function begin () {
    basic.clearScreen()
}
function vooruit () {
    if (richting == 0) {
        x += 1
    }
    if (richting == 1) {
        y += 1
    }
    if (richting == 2) {
        x += -1
    }
    if (richting == 3) {
        y += -1
    }
    led.plot(x, y)
    basic.pause(200)
}
input.onButtonPressed(Button.A, function () {
    for (let index = 0; index < 4; index++) {
        for (let index2 = 0; index2 < 4; index2++) {
            vooruit()
        }
        draaiRechts()
    }
})
```

## Terug naar de start

Sleep ``||variables:stel x in op 0||`` onder ``||basic:Wis scherm||``. Dupliceer hem twee keer en kies **y** en **richting**.

```blocks
let x = 0
let y = 0
let richting = 0
function draaiRechts () {
    richting += 1
    if (richting == 4) {
        richting = 0
    }
}
function begin () {
    basic.clearScreen()
    x = 0
    y = 0
    richting = 0
}
function vooruit () {
    if (richting == 0) {
        x += 1
    }
    if (richting == 1) {
        y += 1
    }
    if (richting == 2) {
        x += -1
    }
    if (richting == 3) {
        y += -1
    }
    led.plot(x, y)
    basic.pause(200)
}
input.onButtonPressed(Button.A, function () {
    for (let index = 0; index < 4; index++) {
        for (let index2 = 0; index2 < 4; index2++) {
            vooruit()
        }
        draaiRechts()
    }
})
```

**Wat doet deze functie?** Scherm leeg, schildpad linksboven, kijkend naar rechts. Klaar voor een nieuwe tekening!

## Knop B

Sleep ``||input:wanneer knop A wordt ingedrukt||`` naar het werkveld en kies **B**. Sleep ``||functions:aanroep begin||`` erin.

```blocks
let x = 0
let y = 0
let richting = 0
function draaiRechts () {
    richting += 1
    if (richting == 4) {
        richting = 0
    }
}
function begin () {
    basic.clearScreen()
    x = 0
    y = 0
    richting = 0
}
function vooruit () {
    if (richting == 0) {
        x += 1
    }
    if (richting == 1) {
        y += 1
    }
    if (richting == 2) {
        x += -1
    }
    if (richting == 3) {
        y += -1
    }
    led.plot(x, y)
    basic.pause(200)
}
input.onButtonPressed(Button.A, function () {
    for (let index = 0; index < 4; index++) {
        for (let index2 = 0; index2 < 4; index2++) {
            vooruit()
        }
        draaiRechts()
    }
})
input.onButtonPressed(Button.B, function () {
    begin()
})
```

## De lange kanten

Klik met de **rechtermuisknop** op de **buitenste** lus bij knop A en kies **Dupliceren**. Zet de kopie onder ``||functions:aanroep begin||``. Verander de **buitenste 4** in **3**.

```blocks
let x = 0
let y = 0
let richting = 0
function draaiRechts () {
    richting += 1
    if (richting == 4) {
        richting = 0
    }
}
function begin () {
    basic.clearScreen()
    x = 0
    y = 0
    richting = 0
}
function vooruit () {
    if (richting == 0) {
        x += 1
    }
    if (richting == 1) {
        y += 1
    }
    if (richting == 2) {
        x += -1
    }
    if (richting == 3) {
        y += -1
    }
    led.plot(x, y)
    basic.pause(200)
}
input.onButtonPressed(Button.A, function () {
    for (let index = 0; index < 4; index++) {
        for (let index2 = 0; index2 < 4; index2++) {
            vooruit()
        }
        draaiRechts()
    }
})
input.onButtonPressed(Button.B, function () {
    begin()
    for (let index = 0; index < 3; index++) {
        for (let index2 = 0; index2 < 4; index2++) {
            vooruit()
        }
        draaiRechts()
    }
})
```

## De korte kanten

Dupliceer de lus bij knop B nog een keer en zet hem eronder. Verander **allebei** de getallen in **2**.

```blocks
let x = 0
let y = 0
let richting = 0
function draaiRechts () {
    richting += 1
    if (richting == 4) {
        richting = 0
    }
}
function begin () {
    basic.clearScreen()
    x = 0
    y = 0
    richting = 0
}
function vooruit () {
    if (richting == 0) {
        x += 1
    }
    if (richting == 1) {
        y += 1
    }
    if (richting == 2) {
        x += -1
    }
    if (richting == 3) {
        y += -1
    }
    led.plot(x, y)
    basic.pause(200)
}
input.onButtonPressed(Button.A, function () {
    for (let index = 0; index < 4; index++) {
        for (let index2 = 0; index2 < 4; index2++) {
            vooruit()
        }
        draaiRechts()
    }
})
input.onButtonPressed(Button.B, function () {
    begin()
    for (let index = 0; index < 3; index++) {
        for (let index2 = 0; index2 < 4; index2++) {
            vooruit()
        }
        draaiRechts()
    }
    for (let index = 0; index < 2; index++) {
        for (let index2 = 0; index2 < 2; index2++) {
            vooruit()
        }
        draaiRechts()
    }
})
```

## Probeer het

Klik op knop **B**. Draait de schildpad naar binnen, als een slakkenhuis? Hij eindigt precies in het **midden**. 🐌

Klik daarna op **A**. Oei! Wat gebeurt er nu met het vierkant? 🤔

## Ook bij A

Sleep ``||functions:aanroep begin||`` bovenaan in ``||input:wanneer knop A wordt ingedrukt||``.

```blocks
let x = 0
let y = 0
let richting = 0
function draaiRechts () {
    richting += 1
    if (richting == 4) {
        richting = 0
    }
}
function begin () {
    basic.clearScreen()
    x = 0
    y = 0
    richting = 0
}
function vooruit () {
    if (richting == 0) {
        x += 1
    }
    if (richting == 1) {
        y += 1
    }
    if (richting == 2) {
        x += -1
    }
    if (richting == 3) {
        y += -1
    }
    led.plot(x, y)
    basic.pause(200)
}
input.onButtonPressed(Button.A, function () {
    begin()
    for (let index = 0; index < 4; index++) {
        for (let index2 = 0; index2 < 4; index2++) {
            vooruit()
        }
        draaiRechts()
    }
})
input.onButtonPressed(Button.B, function () {
    begin()
    for (let index = 0; index < 3; index++) {
        for (let index2 = 0; index2 < 4; index2++) {
            vooruit()
        }
        draaiRechts()
    }
    for (let index = 0; index < 2; index++) {
        for (let index2 = 0; index2 < 2; index2++) {
            vooruit()
        }
        draaiRechts()
    }
})
```

**Waarom?** Na het slakkenhuis staat de schildpad in het midden. Zonder **begin** loopt hij dan van het scherm af!

## 💡 Pen omhoog @showdialog

Bij Logo kon de schildpad zijn pen ook **optillen**. Dan liep hij zonder spoor.

Jij doet dat met ``||basic:Wis scherm||`` vóór elke stap. Dan blijft er maar **één** lampje over, dat heen en weer zoeft. Net als het lampje in een **scanner** dat over je tekening schuift. 💡

**Wat:** Met **A+B** zoeft de schildpad 4 keer heen en weer over de middelste rij.

## Knop A+B

Sleep nog een ``||input:wanneer knop A wordt ingedrukt||`` naar het werkveld en kies **A+B**. Sleep ``||functions:aanroep begin||`` erin.

```blocks
let x = 0
let y = 0
let richting = 0
function draaiRechts () {
    richting += 1
    if (richting == 4) {
        richting = 0
    }
}
function begin () {
    basic.clearScreen()
    x = 0
    y = 0
    richting = 0
}
function vooruit () {
    if (richting == 0) {
        x += 1
    }
    if (richting == 1) {
        y += 1
    }
    if (richting == 2) {
        x += -1
    }
    if (richting == 3) {
        y += -1
    }
    led.plot(x, y)
    basic.pause(200)
}
input.onButtonPressed(Button.A, function () {
    begin()
    for (let index = 0; index < 4; index++) {
        for (let index2 = 0; index2 < 4; index2++) {
            vooruit()
        }
        draaiRechts()
    }
})
input.onButtonPressed(Button.AB, function () {
    begin()
})
input.onButtonPressed(Button.B, function () {
    begin()
    for (let index = 0; index < 3; index++) {
        for (let index2 = 0; index2 < 4; index2++) {
            vooruit()
        }
        draaiRechts()
    }
    for (let index = 0; index < 2; index++) {
        for (let index2 = 0; index2 < 2; index2++) {
            vooruit()
        }
        draaiRechts()
    }
})
```

## De middelste rij

Sleep ``||variables:stel x in op 0||`` onder ``||functions:aanroep begin||``. Kies **y** en typ **2**.

```blocks
let x = 0
let y = 0
let richting = 0
function draaiRechts () {
    richting += 1
    if (richting == 4) {
        richting = 0
    }
}
function begin () {
    basic.clearScreen()
    x = 0
    y = 0
    richting = 0
}
function vooruit () {
    if (richting == 0) {
        x += 1
    }
    if (richting == 1) {
        y += 1
    }
    if (richting == 2) {
        x += -1
    }
    if (richting == 3) {
        y += -1
    }
    led.plot(x, y)
    basic.pause(200)
}
input.onButtonPressed(Button.A, function () {
    begin()
    for (let index = 0; index < 4; index++) {
        for (let index2 = 0; index2 < 4; index2++) {
            vooruit()
        }
        draaiRechts()
    }
})
input.onButtonPressed(Button.AB, function () {
    begin()
    y = 2
})
input.onButtonPressed(Button.B, function () {
    begin()
    for (let index = 0; index < 3; index++) {
        for (let index2 = 0; index2 < 4; index2++) {
            vooruit()
        }
        draaiRechts()
    }
    for (let index = 0; index < 2; index++) {
        for (let index2 = 0; index2 < 2; index2++) {
            vooruit()
        }
        draaiRechts()
    }
})
```

## Heen en weer

Dupliceer de **buitenste** lus van knop A en zet hem onder ``||variables:stel y in op 2||``.

```blocks
let x = 0
let y = 0
let richting = 0
function draaiRechts () {
    richting += 1
    if (richting == 4) {
        richting = 0
    }
}
function begin () {
    basic.clearScreen()
    x = 0
    y = 0
    richting = 0
}
function vooruit () {
    if (richting == 0) {
        x += 1
    }
    if (richting == 1) {
        y += 1
    }
    if (richting == 2) {
        x += -1
    }
    if (richting == 3) {
        y += -1
    }
    led.plot(x, y)
    basic.pause(200)
}
input.onButtonPressed(Button.A, function () {
    begin()
    for (let index = 0; index < 4; index++) {
        for (let index2 = 0; index2 < 4; index2++) {
            vooruit()
        }
        draaiRechts()
    }
})
input.onButtonPressed(Button.AB, function () {
    begin()
    y = 2
    for (let index = 0; index < 4; index++) {
        for (let index2 = 0; index2 < 4; index2++) {
            vooruit()
        }
        draaiRechts()
    }
})
input.onButtonPressed(Button.B, function () {
    begin()
    for (let index = 0; index < 3; index++) {
        for (let index2 = 0; index2 < 4; index2++) {
            vooruit()
        }
        draaiRechts()
    }
    for (let index = 0; index < 2; index++) {
        for (let index2 = 0; index2 < 2; index2++) {
            vooruit()
        }
        draaiRechts()
    }
})
```

## Omdraaien

Sleep nog een ``||functions:aanroep draaiRechts||`` onder de eerste, in de lus van **A+B**.

```blocks
let x = 0
let y = 0
let richting = 0
function draaiRechts () {
    richting += 1
    if (richting == 4) {
        richting = 0
    }
}
function begin () {
    basic.clearScreen()
    x = 0
    y = 0
    richting = 0
}
function vooruit () {
    if (richting == 0) {
        x += 1
    }
    if (richting == 1) {
        y += 1
    }
    if (richting == 2) {
        x += -1
    }
    if (richting == 3) {
        y += -1
    }
    led.plot(x, y)
    basic.pause(200)
}
input.onButtonPressed(Button.A, function () {
    begin()
    for (let index = 0; index < 4; index++) {
        for (let index2 = 0; index2 < 4; index2++) {
            vooruit()
        }
        draaiRechts()
    }
})
input.onButtonPressed(Button.AB, function () {
    begin()
    y = 2
    for (let index = 0; index < 4; index++) {
        for (let index2 = 0; index2 < 4; index2++) {
            vooruit()
        }
        draaiRechts()
        draaiRechts()
    }
})
input.onButtonPressed(Button.B, function () {
    begin()
    for (let index = 0; index < 3; index++) {
        for (let index2 = 0; index2 < 4; index2++) {
            vooruit()
        }
        draaiRechts()
    }
    for (let index = 0; index < 2; index++) {
        for (let index2 = 0; index2 < 2; index2++) {
            vooruit()
        }
        draaiRechts()
    }
})
```

**Waarom twee keer?** Twee keer een kwartslag rechtsaf is een **halve draai**. Nu kijkt de schildpad de andere kant op.

## Gum

Sleep ``||basic:Wis scherm||`` in de **binnenste** lus van **A+B**, **boven** ``||functions:aanroep vooruit||``.

```blocks
let x = 0
let y = 0
let richting = 0
function draaiRechts () {
    richting += 1
    if (richting == 4) {
        richting = 0
    }
}
function begin () {
    basic.clearScreen()
    x = 0
    y = 0
    richting = 0
}
function vooruit () {
    if (richting == 0) {
        x += 1
    }
    if (richting == 1) {
        y += 1
    }
    if (richting == 2) {
        x += -1
    }
    if (richting == 3) {
        y += -1
    }
    led.plot(x, y)
    basic.pause(200)
}
input.onButtonPressed(Button.A, function () {
    begin()
    for (let index = 0; index < 4; index++) {
        for (let index2 = 0; index2 < 4; index2++) {
            vooruit()
        }
        draaiRechts()
    }
})
input.onButtonPressed(Button.AB, function () {
    begin()
    y = 2
    for (let index = 0; index < 4; index++) {
        for (let index2 = 0; index2 < 4; index2++) {
            basic.clearScreen()
            vooruit()
        }
        draaiRechts()
        draaiRechts()
    }
})
input.onButtonPressed(Button.B, function () {
    begin()
    for (let index = 0; index < 3; index++) {
        for (let index2 = 0; index2 < 4; index2++) {
            vooruit()
        }
        draaiRechts()
    }
    for (let index = 0; index < 2; index++) {
        for (let index2 = 0; index2 < 2; index2++) {
            vooruit()
        }
        draaiRechts()
    }
})
```

## Probeer het

Klik op het scherm op **A+B**. Zoeft er één lampje heen en weer over de middelste rij, als een scanner? 🔦

## Op je echte micro:bit

Sluit je micro:bit aan met de **USB-kabel** en klik op ``|Downloaden|``.

![De paarse knop Downloaden linksonder](https://uitvindlab.nl/microbit/img/downloaden.png)

Druk op **A**, **B** en **A+B**. Welke tekening vind jij het mooist?

## Klaar! @showdialog

Knap gedaan! Je hebt je **eigen blokken** gemaakt en een schildpad leren tekenen, net als de kinderen met Logo. 🐢🌟

🔑 **Geheime code: SLAKKENHUIS**. Typ hem op de lessenpagina bij deze les. Dan krijgt de les een vinkje en verdien je badges!

**Uitdagingen:**

1. Maak een **klein** vierkant in het midden: zet de schildpad met **begin** en een paar ``||variables:stel in||``-blokken op **x 1, y 1** en laat hem 4 keer **2** stappen doen.
2. Maak een functie **draaiLinks**. Tip: drie keer rechtsaf is net zo veel als één keer linksaf!
3. Lastig: laat de schildpad het **hele scherm** vol tekenen, rij voor rij, als een grasmaaier. Gebruik **draaiRechts** en **draaiLinks** om de hoek om te gaan.
