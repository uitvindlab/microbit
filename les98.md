# Les 98: Weerstation op afstand

## Welkom! @showdialog

Hoe koud is het **buiten**? Je hoeft niet eens naar buiten om het te weten! ⛅

Je maakt een **weerstation** met twee micro:bits. De **zender** ligt buiten, in een zakje. Elke minuut meet hij de **temperatuur** en het **licht**, en hij stuurt dat via de radio naar binnen. De **ontvanger** ligt binnen bij jou. Met knop A zie je hoe warm het buiten is, met knop B hoe licht.

Echte weerstations doen precies hetzelfde. Ze staan overal in het land en sturen hun metingen door, de hele dag. Daar maken weermensen het weerbericht van.

**Wat heb je nodig?** Twee micro:bits, **twee batterijpakjes** met volle batterijen, een **boterhamzakje met sluiting**, plakband, een plek buiten (een tuin, een balkon of een plaatsje) en een **volwassene** die helpt.

![Buiten ligt een micro:bit in een dicht zakje in de schaduw. Hij stuurt de temperatuur en het licht via de radio naar binnen. Binnen laat een tweede micro:bit de temperatuur zien](https://uitvindlab.nl/microbit/img/weerstation-afstand.png)

## 💡 Veilig buiten meten @showdialog

Een weerstation buiten is leuk, als je deze afspraken maakt: ⚠️

- Een **volwassene** kiest samen met jou de plek.
- Leg de zender op de **grond**, een tuintafel of een balkon. **Nooit** op een vensterbank buiten op een verdieping: daar kan hij vallen. En nooit hangen of leunen uit een raam.
- De zender werkt alleen op het **batterijpakje**. Nooit met een snoer naar het stopcontact.
- Het zakje is **dicht**. Gaat het hard regenen of stormen? Haal de zender dan **binnen**.

## 💡 Een zender en een ontvanger @showdialog

Bij dit weerstation hebben de twee micro:bits elk een eigen **taak**:

- De **zender** meet en roept. Hij hoeft niet te luisteren.
- De **ontvanger** luistert en onthoudt. Hij hoeft niet te meten.

Allebei krijgen ze **hetzelfde programma**. Met **A+B** kies je welke de zender is.

De zender roept zo **hard** als hij kan: uitzendkracht **7**. Dan komt het bericht beter door de muur of het raam.

**Wat:** Je kiest een radiogroep en zet de radio op hard roepen.

## Kies een radiogroep

Klik op ``||radio:Radio||`` en sleep ``||radio:Radio instellen groep 1||`` in ``||basic:bij opstarten||``. Typ **23**.

```blocks
radio.setGroup(23)
```

**Tip:** Maken klasgenoten ook een weerstation? Kies dan elk een **ander** getal. Anders krijg jij hun weer binnen!

## Hard roepen

Klik bij ``||radio:Radio||`` op **...meer**. Sleep ``||radio:radio stel uitzendkracht in||`` onder het radioblok. Typ **7**.

```blocks
radio.setGroup(23)
radio.setTransmitPower(7)
```

## Ben ik de zender?

Maak een variabele **zender**. Sleep ``||variables:stel zender in op 0||`` eronder, met ``||logic:onwaar||`` erop.

```blocks
radio.setGroup(23)
radio.setTransmitPower(7)
let zender = false
```

**Waarom onwaar?** Bij het opstarten is elke micro:bit een **ontvanger**. Pas met A+B wordt hij de zender.

## 🧩 Nu: De zender kiezen @showdialog

**Wat:** Druk je op **A+B**, dan wordt deze micro:bit de zender. Hij laat even een **paraplu** zien. Daarna gaat zijn scherm **uit**.

**Waarom uit?** De micro:bit meet het licht met de lampjes van zijn scherm. Staan er lampjes aan, dan meet hij minder goed. En een donker scherm spaart je batterijen.

## Knop A+B

Sleep ``||input:wanneer knop A wordt ingedrukt||`` naar het werkveld en kies **A+B**. Sleep ``||variables:stel zender in op 0||`` erin, met ``||logic:waar||`` erop.

```blocks
radio.setGroup(23)
radio.setTransmitPower(7)
let zender = false
input.onButtonPressed(Button.AB, function () {
    zender = true
})
```

## Een paraplu

Sleep ``||basic:toon pictogram||`` eronder en kies de **paraplu**. Sleep ``||basic:pauzeer (ms)||`` eronder en typ **2000**. Sleep ``||basic:Wis scherm||`` eronder. Je vindt hem onder ``||basic:Basis||`` bij **...meer**.

```blocks
radio.setGroup(23)
radio.setTransmitPower(7)
let zender = false
input.onButtonPressed(Button.AB, function () {
    zender = true
    basic.showIcon(IconNames.Umbrella)
    basic.pause(2000)
    basic.clearScreen()
})
```

## 💡 Een wekker voor metingen @showdialog

Het blok ``||loops:elk 500 ms||`` werkt als een **wekker**. Elke keer als de tijd om is, doet hij wat erin staat. Daarna begint hij opnieuw.

Echt meten doe je **elke minuut**: dat is **60000** ms. Maar zo lang wachten bij het testen is saai. Daarom kies je eerst **5000** ms: elke 5 seconden. Aan het eind van de les zet je het op een minuut.

**Wat:** Elke 5 seconden stuurt de zender twee berichten: de temperatuur en het licht.

## De wekker

Klik op ``||loops:Lussen||`` en sleep ``||loops:elk 500 ms||`` naar het werkveld. Typ **5000**. Sleep ``||logic:als dan||`` erin, met het rondje ``||variables:zender||`` op **waar**.

```blocks
radio.setGroup(23)
radio.setTransmitPower(7)
let zender = false
input.onButtonPressed(Button.AB, function () {
    zender = true
    basic.showIcon(IconNames.Umbrella)
    basic.pause(2000)
    basic.clearScreen()
})
loops.everyInterval(5000, function () {
    if (zender) {
    }
})
```

**Waarom de vraag?** Alleen de zender mag meten en roepen. De ontvanger doet niks als zijn wekker afgaat.

## Stuur de temperatuur

Sleep ``||radio:Radio verzend waarde||`` in het **dan**-gat. Typ in het eerste vakje **temp**. Klik op ``||input:Invoer||`` en sleep ``||input:temperatuur (°C)||`` op het getal.

```blocks
radio.setGroup(23)
radio.setTransmitPower(7)
let zender = false
input.onButtonPressed(Button.AB, function () {
    zender = true
    basic.showIcon(IconNames.Umbrella)
    basic.pause(2000)
    basic.clearScreen()
})
loops.everyInterval(5000, function () {
    if (zender) {
        radio.sendValue("temp", input.temperature())
    }
})
```

**Wat doet dit?** Het bericht heeft een **naam** (temp) en een **getal** (hoe warm het is). Aan de naam ziet de ontvanger wat voor getal het is.

## Stuur het licht

Sleep nog een ``||radio:Radio verzend waarde||`` eronder. Typ **licht**. Sleep ``||input:lichtniveau||`` op het getal.

```blocks
radio.setGroup(23)
radio.setTransmitPower(7)
let zender = false
input.onButtonPressed(Button.AB, function () {
    zender = true
    basic.showIcon(IconNames.Umbrella)
    basic.pause(2000)
    basic.clearScreen()
})
loops.everyInterval(5000, function () {
    if (zender) {
        radio.sendValue("temp", input.temperature())
        radio.sendValue("licht", input.lightLevel())
    }
})
```

**Lichtniveau?** Dat is een getal van **0** (pikdonker) tot **255** (felle zon). De **allereerste** meting is vaak 0. Daarna klopt het.

## 🧩 Nu: De ontvanger @showdialog

**Wat:** De ontvanger luistert. Komt er een bericht binnen, dan kijkt hij naar de **naam**. Is het **temp**? Dan bewaart hij het getal in het doosje **temp**. Is het **licht**? Dan in het doosje **licht**.

**Waarom bewaren?** De berichten komen elke 5 seconden. Jij wilt kijken wanneer **jij** dat wilt. Dan pakt de ontvanger het laatste getal uit het doosje.

## Twee doosjes

Maak twee variabelen: **temp** en **licht**. Sleep voor allebei een ``||variables:stel in op 0||`` in ``||basic:bij opstarten||``.

```blocks
radio.setGroup(23)
radio.setTransmitPower(7)
let zender = false
let temp = 0
let licht = 0
input.onButtonPressed(Button.AB, function () {
    zender = true
    basic.showIcon(IconNames.Umbrella)
    basic.pause(2000)
    basic.clearScreen()
})
loops.everyInterval(5000, function () {
    if (zender) {
        radio.sendValue("temp", input.temperature())
        radio.sendValue("licht", input.lightLevel())
    }
})
```

## Luisteren

Sleep ``||radio:wanneer de radio ontvangt naam waarde||`` naar het werkveld.

```blocks
radio.setGroup(23)
radio.setTransmitPower(7)
let zender = false
let temp = 0
let licht = 0
input.onButtonPressed(Button.AB, function () {
    zender = true
    basic.showIcon(IconNames.Umbrella)
    basic.pause(2000)
    basic.clearScreen()
})
loops.everyInterval(5000, function () {
    if (zender) {
        radio.sendValue("temp", input.temperature())
        radio.sendValue("licht", input.lightLevel())
    }
})
radio.onReceivedValue(function (name, value) {
})
```

## Is het de temperatuur?

Sleep ``||logic:als dan anders||`` in het radioblok. Sleep ``||logic:0 = 0||`` op **waar**. Sleep **naam** uit het radioblok op de eerste 0. Sleep een leeg tekstblok ``||text:" "||`` op de tweede 0 en typ **temp**.

Sleep ``||variables:stel temp in op 0||`` in het **dan**-gat. Sleep **waarde** uit het radioblok op de 0.

```blocks
radio.setGroup(23)
radio.setTransmitPower(7)
let zender = false
let temp = 0
let licht = 0
input.onButtonPressed(Button.AB, function () {
    zender = true
    basic.showIcon(IconNames.Umbrella)
    basic.pause(2000)
    basic.clearScreen()
})
loops.everyInterval(5000, function () {
    if (zender) {
        radio.sendValue("temp", input.temperature())
        radio.sendValue("licht", input.lightLevel())
    }
})
radio.onReceivedValue(function (name, value) {
    if (name == "temp") {
        temp = value
    } else {
    }
})
```

**Let op:** typ **temp** precies zoals bij de zender, met kleine letters. Anders herkent hij het niet.

## Of is het het licht?

Klik op het **plusje** onderaan het ``||logic:als||`` blok. Er komt een **anders als**-gat bij, boven **anders**. Zet daar ook een ``||logic:0 = 0||`` in, met **naam** en het woord **licht**.

Sleep ``||variables:stel licht in op 0||`` in dat gat, met **waarde** op de 0. Het **anders**-gat blijft leeg.

```blocks
radio.setGroup(23)
radio.setTransmitPower(7)
let zender = false
let temp = 0
let licht = 0
input.onButtonPressed(Button.AB, function () {
    zender = true
    basic.showIcon(IconNames.Umbrella)
    basic.pause(2000)
    basic.clearScreen()
})
loops.everyInterval(5000, function () {
    if (zender) {
        radio.sendValue("temp", input.temperature())
        radio.sendValue("licht", input.lightLevel())
    }
})
radio.onReceivedValue(function (name, value) {
    if (name == "temp") {
        temp = value
    } else if (name == "licht") {
        licht = value
    } else {
    }
})
```

## Knop A: hoe warm?

Sleep ``||input:wanneer knop A wordt ingedrukt||`` naar het werkveld. Sleep ``||basic:toon nummer||`` erin, met het rondje ``||variables:temp||`` erop.

```blocks
radio.setGroup(23)
radio.setTransmitPower(7)
let zender = false
let temp = 0
let licht = 0
input.onButtonPressed(Button.AB, function () {
    zender = true
    basic.showIcon(IconNames.Umbrella)
    basic.pause(2000)
    basic.clearScreen()
})
loops.everyInterval(5000, function () {
    if (zender) {
        radio.sendValue("temp", input.temperature())
        radio.sendValue("licht", input.lightLevel())
    }
})
radio.onReceivedValue(function (name, value) {
    if (name == "temp") {
        temp = value
    } else if (name == "licht") {
        licht = value
    } else {
    }
})
input.onButtonPressed(Button.A, function () {
    basic.showNumber(temp)
})
```

## Knop B: hoe licht?

Sleep nog een ``||input:wanneer knop A wordt ingedrukt||`` naar het werkveld en kies **B**. Sleep ``||basic:toon nummer||`` erin, met het rondje ``||variables:licht||`` erop.

```blocks
radio.setGroup(23)
radio.setTransmitPower(7)
let zender = false
let temp = 0
let licht = 0
input.onButtonPressed(Button.AB, function () {
    zender = true
    basic.showIcon(IconNames.Umbrella)
    basic.pause(2000)
    basic.clearScreen()
})
loops.everyInterval(5000, function () {
    if (zender) {
        radio.sendValue("temp", input.temperature())
        radio.sendValue("licht", input.lightLevel())
    }
})
radio.onReceivedValue(function (name, value) {
    if (name == "temp") {
        temp = value
    } else if (name == "licht") {
        licht = value
    } else {
    }
})
input.onButtonPressed(Button.A, function () {
    basic.showNumber(temp)
})
input.onButtonPressed(Button.B, function () {
    basic.showNumber(licht)
})
```

## Probeer het

Links zie je nu **twee** micro:bits. Klik bij de **bovenste** op **A+B**. Zie je de paraplu? Die is nu de zender.

Wacht 5 seconden. Klik dan bij de **onderste** op **A**. Zie je een temperatuur?

Schuif nu bij de **bovenste** aan de **thermometer**: maak het koud, bijvoorbeeld **5**. Wacht 5 seconden en klik bij de onderste weer op **A**. Is het buiten afgekoeld? 🥶 Probeer het ook met het **zonnetje** en knop **B**.

![De thermometer naast de micro:bit op het scherm](https://uitvindlab.nl/microbit/img/sim-temperatuur.png)

## 💡 Is de zender er nog? @showdialog

Stel: de batterij van de zender is leeg. Of het zakje is weggewaaid. Dan komen er **geen** berichten meer. Maar de ontvanger laat nog steeds het **laatste** getal zien. Misschien is dat al uren oud! 😮

Daarom houdt een echt weerstation bij **wanneer** het laatste bericht kwam. Is dat te lang geleden? Dan meldt het een **storing**.

Jouw ontvanger gaat dat ook doen. Komt er **15 seconden** niks binnen, dan laat hij een **kruisje** zien. Dat is drie keer zo lang als de wekker van de zender. Raakt er eens één bericht kwijt, dan is dat nog geen storing.

## Wanneer was het laatste bericht?

Maak een variabele **laatst**. Sleep ``||variables:stel laatst in op 0||`` **bovenaan** in het radioblok. Klik op ``||input:Invoer||`` en dan op **...meer**. Sleep ``||input:looptijd (ms)||`` op de 0.

```blocks
radio.setGroup(23)
radio.setTransmitPower(7)
let zender = false
let temp = 0
let licht = 0
let laatst = 0
input.onButtonPressed(Button.AB, function () {
    zender = true
    basic.showIcon(IconNames.Umbrella)
    basic.pause(2000)
    basic.clearScreen()
})
loops.everyInterval(5000, function () {
    if (zender) {
        radio.sendValue("temp", input.temperature())
        radio.sendValue("licht", input.lightLevel())
    }
})
radio.onReceivedValue(function (name, value) {
    laatst = input.runningTime()
    if (name == "temp") {
        temp = value
    } else if (name == "licht") {
        licht = value
    } else {
    }
})
input.onButtonPressed(Button.A, function () {
    basic.showNumber(temp)
})
input.onButtonPressed(Button.B, function () {
    basic.showNumber(licht)
})
```

**Wat is looptijd?** Een klok in de micro:bit. Hij telt de milliseconden sinds de micro:bit aanging. Bij elk bericht schrijft de ontvanger op hoe laat het was.

## Steeds kijken

Sleep ``||basic:de hele tijd||`` naar het werkveld, als hij er nog niet is. Sleep ``||logic:als dan||`` erin. Sleep ``||logic:en||`` op **waar**. Sleep ``||logic:niet||`` in het **linker** gat, met het rondje ``||variables:zender||`` erin.

```blocks
radio.setGroup(23)
radio.setTransmitPower(7)
let zender = false
let temp = 0
let licht = 0
let laatst = 0
input.onButtonPressed(Button.AB, function () {
    zender = true
    basic.showIcon(IconNames.Umbrella)
    basic.pause(2000)
    basic.clearScreen()
})
loops.everyInterval(5000, function () {
    if (zender) {
        radio.sendValue("temp", input.temperature())
        radio.sendValue("licht", input.lightLevel())
    }
})
radio.onReceivedValue(function (name, value) {
    laatst = input.runningTime()
    if (name == "temp") {
        temp = value
    } else if (name == "licht") {
        licht = value
    } else {
    }
})
input.onButtonPressed(Button.A, function () {
    basic.showNumber(temp)
})
input.onButtonPressed(Button.B, function () {
    basic.showNumber(licht)
})
basic.forever(function () {
    if (!(zender) && false) {
    }
})
```

## Te lang stil?

Sleep ``||logic:0 < 0||`` in het **rechter** gat en kies **>**. Sleep ``||math:0 - 0||`` op de eerste 0. Zet ``||input:looptijd (ms)||`` links en het rondje ``||variables:laatst||`` rechts. Typ **15000** achter het **>**.

```blocks
radio.setGroup(23)
radio.setTransmitPower(7)
let zender = false
let temp = 0
let licht = 0
let laatst = 0
input.onButtonPressed(Button.AB, function () {
    zender = true
    basic.showIcon(IconNames.Umbrella)
    basic.pause(2000)
    basic.clearScreen()
})
loops.everyInterval(5000, function () {
    if (zender) {
        radio.sendValue("temp", input.temperature())
        radio.sendValue("licht", input.lightLevel())
    }
})
radio.onReceivedValue(function (name, value) {
    laatst = input.runningTime()
    if (name == "temp") {
        temp = value
    } else if (name == "licht") {
        licht = value
    } else {
    }
})
input.onButtonPressed(Button.A, function () {
    basic.showNumber(temp)
})
input.onButtonPressed(Button.B, function () {
    basic.showNumber(licht)
})
basic.forever(function () {
    if (!(zender) && input.runningTime() - laatst > 15000) {
    }
})
```

**Wat staat er nu?** _Ben ik geen zender, en is het laatste bericht meer dan 15 seconden geleden?_ **Nu min laatst** is de tijd sinds het laatste bericht.

## Storing!

Sleep ``||basic:toon pictogram||`` in het **dan**-gat en kies het **kruisje**.

```blocks
radio.setGroup(23)
radio.setTransmitPower(7)
let zender = false
let temp = 0
let licht = 0
let laatst = 0
input.onButtonPressed(Button.AB, function () {
    zender = true
    basic.showIcon(IconNames.Umbrella)
    basic.pause(2000)
    basic.clearScreen()
})
loops.everyInterval(5000, function () {
    if (zender) {
        radio.sendValue("temp", input.temperature())
        radio.sendValue("licht", input.lightLevel())
    }
})
radio.onReceivedValue(function (name, value) {
    laatst = input.runningTime()
    if (name == "temp") {
        temp = value
    } else if (name == "licht") {
        licht = value
    } else {
    }
})
input.onButtonPressed(Button.A, function () {
    basic.showNumber(temp)
})
input.onButtonPressed(Button.B, function () {
    basic.showNumber(licht)
})
basic.forever(function () {
    if (!(zender) && input.runningTime() - laatst > 15000) {
        basic.showIcon(IconNames.No)
    }
})
```

## Weer verbinding

De ontvanger moet het kruisje ook weer **weghalen** als er weer berichten komen.

Sleep ``||logic:als dan||`` **bovenaan** in het radioblok, boven ``||variables:stel laatst in||``. Sleep ``||logic:0 < 0||`` op **waar** en kies **>**. Zet ``||math:0 - 0||`` links, met ``||input:looptijd (ms)||`` en het rondje ``||variables:laatst||``. Typ rechts **15000**. Sleep ``||basic:Wis scherm||`` in het **dan**-gat.

```blocks
radio.setGroup(23)
radio.setTransmitPower(7)
let zender = false
let temp = 0
let licht = 0
let laatst = 0
input.onButtonPressed(Button.AB, function () {
    zender = true
    basic.showIcon(IconNames.Umbrella)
    basic.pause(2000)
    basic.clearScreen()
})
loops.everyInterval(5000, function () {
    if (zender) {
        radio.sendValue("temp", input.temperature())
        radio.sendValue("licht", input.lightLevel())
    }
})
radio.onReceivedValue(function (name, value) {
    if (input.runningTime() - laatst > 15000) {
        basic.clearScreen()
    }
    laatst = input.runningTime()
    if (name == "temp") {
        temp = value
    } else if (name == "licht") {
        licht = value
    } else {
    }
})
input.onButtonPressed(Button.A, function () {
    basic.showNumber(temp)
})
input.onButtonPressed(Button.B, function () {
    basic.showNumber(licht)
})
basic.forever(function () {
    if (!(zender) && input.runningTime() - laatst > 15000) {
        basic.showIcon(IconNames.No)
    }
})
```

**Wat staat er nu?** _Was het lang stil, en komt er nu weer een bericht? Dan haal ik het kruisje weg._ Zo herstelt de ontvanger zich **vanzelf**. Daarna pas schrijft hij de nieuwe tijd op.

## Probeer het

Klik onder de micro:bits op de **ronde pijltjes** om opnieuw te beginnen. Druk nog **niet** op A+B. Na 15 seconden zien **allebei** een kruisje: er is nog geen zender!

Klik nu bij de **bovenste** op **A+B**. Wacht 5 seconden. Verdwijnt het kruisje bij de onderste vanzelf? Klik dan bij de onderste op **A**: zie je weer een temperatuur? Het kruisje komt niet meer terug, zolang er berichten komen. 👍

## 🧩 Nu: Echt meten @showdialog

**Wat:** Je zet de tijden op **echt**: elke **minuut** een meting. De ontvanger meldt een storing als hij **3 minuten** niks hoort.

**Waarom:** Het weer verandert niet elke 5 seconden. Eén meting per minuut is genoeg.

## Echte tijden

Verander bij ``||loops:elk 5000 ms||`` de **5000** in **60000**. Verander de **15000** in **180000**, op **twee** plekken: in de hele tijd en in het radioblok.

```blocks
radio.setGroup(23)
radio.setTransmitPower(7)
let zender = false
let temp = 0
let licht = 0
let laatst = 0
input.onButtonPressed(Button.AB, function () {
    zender = true
    basic.showIcon(IconNames.Umbrella)
    basic.pause(2000)
    basic.clearScreen()
})
loops.everyInterval(60000, function () {
    if (zender) {
        radio.sendValue("temp", input.temperature())
        radio.sendValue("licht", input.lightLevel())
    }
})
radio.onReceivedValue(function (name, value) {
    if (input.runningTime() - laatst > 180000) {
        basic.clearScreen()
    }
    laatst = input.runningTime()
    if (name == "temp") {
        temp = value
    } else if (name == "licht") {
        licht = value
    } else {
    }
})
input.onButtonPressed(Button.A, function () {
    basic.showNumber(temp)
})
input.onButtonPressed(Button.B, function () {
    basic.showNumber(licht)
})
basic.forever(function () {
    if (!(zender) && input.runningTime() - laatst > 180000) {
        basic.showIcon(IconNames.No)
    }
})
```

**Rekenen:** 60000 ms is 60 seconden: **1 minuut**. 180000 ms is **3 minuten**.

## Op je echte micro:bits

Sluit de micro:bits één voor één aan met de **USB-kabel** en klik op ``|Downloaden|``. Ze krijgen allebei **hetzelfde** programma.

![De paarse knop Downloaden linksonder](https://uitvindlab.nl/microbit/img/downloaden.png)

## Bouwen: de zender inpakken

Sluit het **batterijpakje** aan op de zender. Druk op **A+B**. Zie je de **paraplu**? Dan is hij de zender.

Stop de micro:bit en het batterijpakje samen in het **boterhamzakje**. Het scherm kijkt naar **boven**, zodat er licht op valt. Druk het zakje plat en doe het goed **dicht**.

**Let op:** valt de stroom even weg, dan vergeet de micro:bit dat hij de zender was. Dan moet je hem opnieuw aanzetten en op A+B drukken.

## Bouwen: naar buiten

Leg de zender buiten op de plek die je met de volwassene hebt gekozen. Liefst in de **schaduw**, bijvoorbeeld aan de kant van het huis waar de zon niet komt. Leg er iets op of plak het zakje vast, zodat het niet **wegwaait**.

## Binnen kijken

Leg de ontvanger binnen, niet te ver van het raam. Geef hem stroom met de USB-kabel of het tweede batterijpakje. Wacht **een minuut**. Druk op **A** en op **B**. Komt het weer binnen? 🌡️

- **Zie je na 3 minuten een kruisje?** Dan komt de radio er niet door. Leg de ontvanger dichter bij het raam, of de zender dichter bij het huis.
- **Lukt het nog niet?** Sommige ramen houden radio tegen. Laat een volwassene het raam een **klein stukje** open zetten. Niet verder: je hoeft niet naar buiten te leunen.

## 💡 Klopt de temperatuur? @showdialog

De thermometer zit **in de chip** van de micro:bit. Die chip wordt zelf ook een beetje warm. Daarom is het getal soms **1 of 2 graden** te hoog.

- Ligt de zender in de **zon**? Dan warmt het zakje op, net als een auto in de zomer. Dan meet je veel te warm. Daarom: in de schaduw.
- Heb je een **echte thermometer**? Leg die naast de zender. Hoeveel scheelt het?
- Is het heel koud? Dan raken batterijen sneller **leeg**. Kijk dus ook of je een kruisje krijgt.

## Meet een dag

Kijk een paar keer per dag naar je weerstation: 's ochtends, 's middags en 's avonds. Schrijf de temperatuur en het licht op een papiertje. 📋

Wanneer is het buiten het warmst? Wanneer wordt het donker? Hoeveel graden scheelt het met **binnen**? Kijk op een thermometer in huis.

Haal de zender aan het eind van de dag weer binnen. Het zakje is niet waterdicht genoeg voor een hele nacht regen.

## 💡 Met drie of meer @showdialog

Heb je een **derde** micro:bit? Zet hetzelfde programma erop en leg hem in een **andere kamer**. Druk niet op A+B. Nu is hij ook een ontvanger. De zender roept naar **iedereen**, dus beide ontvangers krijgen het weer. 📡

Maar pas op met **twee zenders** in dezelfde groep. Dan komen hun getallen door elkaar binnen, en weet de ontvanger niet meer van wie ze zijn. Echte weerstations sturen daarom altijd hun **eigen naam** mee. Dat kan bij jou ook: noem de berichten van de tweede zender bijvoorbeeld **temp2** en **licht2**, en maak er doosjes voor bij de ontvanger.

## Klaar! @showdialog

Super! Je hebt een echt **weerstation op afstand** gemaakt. Je weet nu wat een **zender** en een **ontvanger** zijn, hoe een bericht een **naam** krijgt, en hoe je merkt dat een verbinding **wegvalt**. 🌟

🔑 **Geheime code: WEERMAN**. Typ hem op de lessenpagina bij deze les. Dan krijgt de les een vinkje en verdien je badges!

**Uitdagingen:**

1. Maak een **vorstalarm**: is **temp** kleiner dan 1? Teken dan een **sneeuwvlok** met ``||basic:toon lichtjes||``, of laat een **G** van _glad_ zien.
2. Laat de ontvanger onthouden wat de **hoogste** temperatuur van de dag was. Tip: kijk naar het record in les 95.
3. Lastig: laat de zender ook het **geluid** buiten meten, op een V2. Stuur het mee met de naam **geluid**. Hoe druk is het op straat?
