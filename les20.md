# Les 20: Hoe voelt een robot?

## Welkom! @showdialog

Een robot moet weten wat er om hem heen gebeurt. Daarvoor heeft hij **sensoren**, net zoals jij ogen, oren en een huid hebt. 👀

Je micro:bit heeft er een paar ingebouwd:

- een **lichtsensor**: is het licht of donker?
- een **temperatuursensor**: is het warm of koud?
- een **kantelsensor**: hang ik scheef?

In deze les laat je de micro:bit **meten**, **beslissen** en **doen**. Precies wat een robot ook doet!

## 💡 Wat is een sensor? @showdialog

Een **sensor** is een onderdeel dat iets **meet** en daar een **getal** van maakt.

Jij voelt met je hand of thee warm is. Een sensor doet hetzelfde, maar zegt het met een getal: **20** graden.

Met dat getal kan de computer verder rekenen en beslissen. Zonder sensoren is een robot blind en doof.

**Wat:** Nu laat je met knop A zien hoeveel licht de micro:bit meet.

**Waarom:** Zo kan een robot zien of het licht of donker is.

## Knop A

Klik op ``||input:Invoer||`` en sleep ``||input:wanneer knop A wordt ingedrukt||`` naar het werkveld.

```blocks
input.onButtonPressed(Button.A, function () {
})
```

## Een getal laten zien

Klik op ``||basic:Basis||`` en sleep ``||basic:toon nummer||`` in het blok van knop A.

```blocks
input.onButtonPressed(Button.A, function () {
    basic.showNumber(0)
})
```

## Hoeveel licht?

Sleep ``||input:lichtniveau||`` uit ``||input:Invoer||`` op de **0** van ``||basic:toon nummer||``.

```blocks
input.onButtonPressed(Button.A, function () {
    basic.showNumber(input.lightLevel())
})
```

**Wat doet dit blokje?** Het meet hoeveel licht er op de micro:bit valt. Dat doen de **lampjes zelf**: ze kunnen licht geven én licht voelen!

## Meet het licht

Druk op de micro:bit op het scherm op **A**. Sleep daarna het **zonnetje** linksboven omhoog of omlaag, en druk weer op **A**.

Het getal gaat van **0** (pikkedonker) tot **255** (heel licht). ☀️

![Het zonnetje linksboven op de micro:bit op het scherm](https://uitvindlab.nl/microbit/img/sim-licht.png)

## 🧩 Nu: de temperatuursensor @showdialog

**Wat:** Met knop B laat de micro:bit zien hoe warm het is.

**Waarom:** Zo weet een robot of het warm of koud is.

## Knop B

Sleep nog een ``||input:wanneer knop A wordt ingedrukt||`` naar het werkveld. Klik op de **A** en kies **B**.

```blocks
input.onButtonPressed(Button.A, function () {
    basic.showNumber(input.lightLevel())
})
input.onButtonPressed(Button.B, function () {
})
```

## Nog een getal

Sleep ``||basic:toon nummer||`` in het blok van knop B.

```blocks
input.onButtonPressed(Button.A, function () {
    basic.showNumber(input.lightLevel())
})
input.onButtonPressed(Button.B, function () {
    basic.showNumber(0)
})
```

## Hoe warm?

Sleep ``||input:temperatuur (°C)||`` uit ``||input:Invoer||`` op de **0**.

```blocks
input.onButtonPressed(Button.A, function () {
    basic.showNumber(input.lightLevel())
})
input.onButtonPressed(Button.B, function () {
    basic.showNumber(input.temperature())
})
```

**Wat doet dit blokje?** Het meet de temperatuur in **graden**. In een kamer is dat meestal ongeveer **20**. 🌡️

## Meet de warmte

Naast de micro:bit op het scherm staat nu een **thermometer**. Schuif hem omhoog of omlaag en druk op **B**.

Zie je het getal veranderen?

![De thermometer naast de micro:bit op het scherm](https://uitvindlab.nl/microbit/img/sim-temperatuur.png)

## 💡 Meten, beslissen, doen @showdialog

Een robot doet steeds drie dingen, de hele tijd door:

1. **Meten**: wat zeggen mijn sensoren?
2. **Beslissen**: wat betekent dat? **Als** ... **dan** ...
3. **Doen**: rijden, piepen, iets laten zien.

Een robotstofzuiger meet dat hij tegen de muur botst. Hij beslist: dan moet ik draaien. En hij doet het: hij draait. 🤖

Beslissen doe je met ``||logic:als dan||``. Net een splitsing in de weg: ja gaat de ene kant op, nee de andere.

![Een splitsing in de weg: is het donker? ja gaat naar een spook, nee naar een blij gezicht](https://uitvindlab.nl/microbit/img/als-dan.png)

**Wat:** Nu laat je de micro:bit de hele tijd een vergelijking maken.

**Waarom:** Zo kan hij zelf beslissen of hij iets moet doen.

## Beslissen

Klik op ``||logic:Logisch||`` en sleep ``||logic:als dan||`` in ``||basic:de hele tijd||``.

```blocks
input.onButtonPressed(Button.A, function () {
    basic.showNumber(input.lightLevel())
})
input.onButtonPressed(Button.B, function () {
    basic.showNumber(input.temperature())
})
basic.forever(function () {
    if (true) {
    }
})
```

**Wat doet dit blokje?** In **de hele tijd** kijkt de micro:bit steeds opnieuw: moet ik iets doen?

## Een vergelijking

Sleep ``||logic:0 < 0||`` uit ``||logic:Logisch||`` op **waar** in het ``||logic:als||`` blok.

```blocks
input.onButtonPressed(Button.A, function () {
    basic.showNumber(input.lightLevel())
})
input.onButtonPressed(Button.B, function () {
    basic.showNumber(input.temperature())
})
basic.forever(function () {
    if (0 < 0) {
    }
})
```

## 💡 Hoe voelt hij of hij scheef hangt? @showdialog

In de micro:bit zit een piepklein **kantelsensortje**. Het voelt naar welke kant **beneden** is, net zoals jij voelt dat je scheef staat.

Het geeft een getal voor **links en rechts**:

- ligt hij **plat**: ongeveer **0**
- kantel je hem naar **links**: een **min-getal**, tot ongeveer **-1000**
- kantel je hem naar **rechts**: een **plus-getal**, tot ongeveer **1000**

**Wat:** Nu laat je een pijl naar links zien als je de micro:bit flink naar links kantelt.

**Waarom:** Zo meet, beslist en doet de micro:bit iets, net als een robot.

## Meet het kantelen

Sleep ``||input:versnelling (mg) x||`` uit ``||input:Invoer||`` op de **eerste 0**.

```blocks
input.onButtonPressed(Button.A, function () {
    basic.showNumber(input.lightLevel())
})
input.onButtonPressed(Button.B, function () {
    basic.showNumber(input.temperature())
})
basic.forever(function () {
    if (input.acceleration(Dimension.X) < 0) {
    }
})
```

**Wat doet dit blokje?** **x** is de richting links-rechts. Dit blokje geeft het kantelgetal van de vorige kaart.

## Hoe scheef?

Typ bij de **tweede 0** het getal **-300**. Vergeet het **minteken** niet!

```blocks
input.onButtonPressed(Button.A, function () {
    basic.showNumber(input.lightLevel())
})
input.onButtonPressed(Button.B, function () {
    basic.showNumber(input.temperature())
})
basic.forever(function () {
    if (input.acceleration(Dimension.X) < -300) {
    }
})
```

**Wat doet dit blokje?** Nu staat er: _als x kleiner is dan -300_. Dat betekent: als je hem een flink stuk naar **links** kantelt.

## Wijs de weg

Sleep ``||basic:toon pijl||`` in het ``||logic:als||`` blok. Kies **West**: dat is links. ⬅️

```blocks
input.onButtonPressed(Button.A, function () {
    basic.showNumber(input.lightLevel())
})
input.onButtonPressed(Button.B, function () {
    basic.showNumber(input.temperature())
})
basic.forever(function () {
    if (input.acceleration(Dimension.X) < -300) {
        basic.showArrow(ArrowNames.West)
    }
})
```

**Wat doet dit blokje?** Dit is het **doen**: de micro:bit laat zien naar welke kant hij hangt.

## Weer leeg

Sleep ``||basic:Wis scherm||`` onder de pijl. Je vindt hem bij ``||basic:Basis||`` onder **meer**.

```blocks
input.onButtonPressed(Button.A, function () {
    basic.showNumber(input.lightLevel())
})
input.onButtonPressed(Button.B, function () {
    basic.showNumber(input.temperature())
})
basic.forever(function () {
    if (input.acceleration(Dimension.X) < -300) {
        basic.showArrow(ArrowNames.West)
        basic.clearScreen()
    }
})
```

**Wat doet dit blokje?** Kantel je hem terug, dan verdwijnt de pijl. Zo blijft het scherm vrij voor de getallen van knop A en B.

## Kantel maar!

Beweeg je **muis** over de micro:bit op het scherm, helemaal naar **links**. Dan kantelt hij. Zie je de pijl? ⬅️

Haal je muis weg: is de pijl weer weg?

## 🧩 Nu: alle sensoren testen @showdialog

**Wat:** Je zet het programma op je micro:bit en test licht, warmte en kantelen.

**Waarom:** Echte sensoren voelen echte dingen, zoals je hand en je warmte.

## Op je echte micro:bit

Sluit je micro:bit aan met de **USB-kabel** en klik op ``|Downloaden|``.

![De paarse knop Downloaden linksonder](https://uitvindlab.nl/microbit/img/downloaden.png)

## Test het licht

Druk op **A**. Houd dan je **hand** over de lampjes en druk weer op **A**. Wordt het getal kleiner? 🔦

## Test de warmte

Druk op **B**. Houd de micro:bit een minuutje **stevig vast** in je warme handen en druk weer op **B**. Gaat het getal langzaam omhoog?

## Test het kantelen

Kantel je micro:bit naar **links**. Zie je de pijl? Zo **meet** hij (kantelen), **beslist** hij (als...) en **doet** hij iets (pijl). Net een robot! 🤖

## Klaar! @showdialog

Nu weet je hoe een robot **voelt**! 🌟

🔑 **Geheime code: VOELSPRIET**. Typ hem op de lessenpagina bij deze les. Dan krijgt de les een vinkje en verdien je badges!

**Uitdagingen:**

1. Gaat de pijl te snel of te laat aan? Verander **-300** in **-500** of **-150**.
2. Klik op het **plusje** van het ``||logic:als||`` blok tot je **anders als** ziet. Laat een pijl naar **Oost** zien als versnelling x **groter dan 300** is.
3. Laat met knop **A+B** zien hoe hard het om je heen is, met ``||input:geluidsniveau||`` (alleen op een micro:bit V2).
