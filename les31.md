# Les 31: micro:bit-huisdier

## Welkom! @showdialog

Je micro:bit wordt een **huisdiertje**! 🐣

Je huisdier wordt steeds een beetje minder blij. Geef het eten met knop **A**, speel ermee met knop **B** en aai het over het **logo**. Schud je het? Dan wordt het duizelig!

Vergeet je het, dan wordt het **verdrietig**. Kun jij het blij houden?

**Wat heb je nodig?** Een **micro:bit V2**: die heeft een logo dat je kunt aanraken.

## 💡 Wat is een variabele? @showdialog

Je huisdier moet onthouden hoe **blij** het is. Daarvoor maak je een **variabele**: een doosje met een naam erop, met een getal erin.

Hoe hoger het getal, hoe blijer je huisdier. Bij **0** is het heel verdrietig.

![Een doosje met het label diamanten en een getal erin](https://uitvindlab.nl/microbit/img/variabele.png)

**Wat:** Je maakt een doosje **blij** en je huisdier begint met een blij gezichtje.

**Waarom:** Zo kan je huisdier onthouden hoe het zich voelt.

## Maak een variabele

Klik op ``||variables:Variabelen||`` en dan op **Maak een variabele...** Noem hem **blij** en klik op **Ok**.

```blocks
let blij = 0
```

## Een blij begin

Sleep ``||variables:stel blij in op 0||`` in ``||basic:bij opstarten||``. Verander de **0** in **8**.

```blocks
let blij = 8
```

**Waarom 8?** Je huisdier begint lekker blij. Zo heb je even tijd om te leren hoe je het verzorgt.

## Hallo huisdier

Klik op ``||basic:Basis||`` en sleep ``||basic:toon pictogram||`` onder ``||variables:stel blij in op 8||``. Kies het **blije gezichtje**.

```blocks
let blij = 8
basic.showIcon(IconNames.Happy)
```

## 💡 Elke paar seconden @showdialog

Een echt huisdier krijgt na een tijdje weer **honger**. Ook als jij niks doet.

Daarvoor heb je ``||loops:elk 500 ms||``. Dat is net een **wekker** die steeds opnieuw afgaat. Elke keer gebeurt wat erin zit. ⏰

1000 ms is 1 seconde. Dus 4000 ms is 4 seconden.

**Wat:** Je huisdier wordt elke 4 seconden een beetje minder blij.

**Waarom:** Net als een echt huisdier moet je het blijven verzorgen.

## Een wekker

Klik op ``||loops:Lussen||`` en sleep ``||loops:elk 500 ms||`` naar het werkveld. Klik op **500** en kies **4000**, of typ het.

```blocks
let blij = 8
basic.showIcon(IconNames.Happy)
loops.everyInterval(4000, function () {
})
```

## Minder blij

Klik op ``||variables:Variabelen||`` en sleep ``||variables:verander blij met 1||`` in ``||loops:elk 4000 ms||``. Verander de **1** in **-1**.

```blocks
let blij = 8
basic.showIcon(IconNames.Happy)
loops.everyInterval(4000, function () {
    blij += -1
})
```

**Wat doet dit?** Elke 4 seconden gaat er **1 af**. Na 4 seconden is blij 7, dan 6, dan 5...

## 💡 Als ... anders @showdialog

**Als** het regent, neem je een jas mee. **Anders** niet. ☔

Je huisdier kiest ook: **als** blij meer is dan 3, kijkt het **blij**. **Anders** kijkt het **verdrietig**.

![Een splitsing in de weg: is het donker? ja of nee](https://uitvindlab.nl/microbit/img/als-dan.png)

**Wat:** Je huisdier laat met een gezichtje zien of het blij of verdrietig is.

**Waarom:** Zo zie je meteen of je huisdier je nodig heeft.

## Een keuze

Klik op ``||logic:Logisch||`` en sleep ``||logic:als dan anders||`` onder ``||variables:verander blij met -1||``.

```blocks
let blij = 8
basic.showIcon(IconNames.Happy)
loops.everyInterval(4000, function () {
    blij += -1
    if (true) {
    } else {
    }
})
```

## Meer dan

Sleep ``||logic:0 < 0||`` op het woord **waar**. Klik op het **<**-teken en kies **>**.

```blocks
let blij = 8
basic.showIcon(IconNames.Happy)
loops.everyInterval(4000, function () {
    blij += -1
    if (0 > 0) {
    } else {
    }
})
```

**Wat betekent >?** Het betekent **groter dan**. Het open kantje wijst naar het grootste getal.

## Blij meer dan 3?

Sleep het ronde blokje ``||variables:blij||`` op de **eerste 0**. Verander de **tweede 0** in **3**.

```blocks
let blij = 8
basic.showIcon(IconNames.Happy)
loops.everyInterval(4000, function () {
    blij += -1
    if (blij > 3) {
    } else {
    }
})
```

## Een blij gezicht

Sleep ``||basic:toon pictogram||`` in het **dan**-gat. Kies het **blije gezichtje**.

```blocks
let blij = 8
basic.showIcon(IconNames.Happy)
loops.everyInterval(4000, function () {
    blij += -1
    if (blij > 3) {
        basic.showIcon(IconNames.Happy)
    } else {
    }
})
```

## Een verdrietig gezicht

Sleep nog een ``||basic:toon pictogram||`` in het **anders**-gat. Kies het **verdrietige gezichtje**.

```blocks
let blij = 8
basic.showIcon(IconNames.Happy)
loops.everyInterval(4000, function () {
    blij += -1
    if (blij > 3) {
        basic.showIcon(IconNames.Happy)
    } else {
        basic.showIcon(IconNames.Sad)
    }
})
```

## Probeer het

Kijk naar de micro:bit op het scherm. Eerst is je huisdier blij. Wacht maar even...

Na ongeveer **20 seconden** wordt het **verdrietig**. Arm beestje! 😢

## Helemaal leeg

Sleep ``||variables:stel blij in op 0||`` in het **anders**-gat, onder het verdrietige gezichtje.

```blocks
let blij = 8
basic.showIcon(IconNames.Happy)
loops.everyInterval(4000, function () {
    blij += -1
    if (blij > 3) {
        basic.showIcon(IconNames.Happy)
    } else {
        basic.showIcon(IconNames.Sad)
        blij = 0
    }
})
```

**Waarom?** Anders gaat blij steeds verder omlaag: -10, -50, -100... Dan moet je je huisdier honderd keer voeren! Nu stopt het bij **0**.

## 🧩 Nu: Eten geven @showdialog

**Wat:** Met knop **A** geef je je huisdier eten.

**Waarom:** Eten maakt je huisdier weer een beetje blijer.

## Knop A: eten

Sleep ``||input:wanneer knop A wordt ingedrukt||`` naar het werkveld.

```blocks
let blij = 8
input.onButtonPressed(Button.A, function () {
})
basic.showIcon(IconNames.Happy)
loops.everyInterval(4000, function () {
    blij += -1
    if (blij > 3) {
        basic.showIcon(IconNames.Happy)
    } else {
        basic.showIcon(IconNames.Sad)
        blij = 0
    }
})
```

## Lekker!

Sleep ``||variables:verander blij met 1||`` in het blok van knop **A**.

```blocks
let blij = 8
input.onButtonPressed(Button.A, function () {
    blij += 1
})
basic.showIcon(IconNames.Happy)
loops.everyInterval(4000, function () {
    blij += -1
    if (blij > 3) {
        basic.showIcon(IconNames.Happy)
    } else {
        basic.showIcon(IconNames.Sad)
        blij = 0
    }
})
```

**Wat doet dit?** Eten maakt je huisdier **1 blijer**.

## Hap!

Sleep ``||basic:toon pictogram||`` onder ``||variables:verander blij met 1||``. Kies het **verraste gezichtje**: dat is een open mond. 😮

```blocks
let blij = 8
input.onButtonPressed(Button.A, function () {
    blij += 1
    basic.showIcon(IconNames.Surprised)
})
basic.showIcon(IconNames.Happy)
loops.everyInterval(4000, function () {
    blij += -1
    if (blij > 3) {
        basic.showIcon(IconNames.Happy)
    } else {
        basic.showIcon(IconNames.Sad)
        blij = 0
    }
})
```

## Probeer het

Klik een paar keer op knop **A**. Doet je huisdier hap? Na een paar seconden zie je weer hoe het zich voelt.

Is het verdrietig? Voer het dan **5 keer snel** achter elkaar. Wordt het weer blij?

## 🧩 Nu: Spelen en aaien @showdialog

**Wat:** Met knop **B** speel je met je huisdier en met het **logo** aai je het.

**Waarom:** Hoe meer je met je huisdier doet, hoe blijer het wordt.

## Knop B: spelen

Klik met de **rechtermuisknop** op het blok van knop **A** en kies **Dupliceren**. Zet in de kopie **A** op **B**.

```blocks
let blij = 8
input.onButtonPressed(Button.A, function () {
    blij += 1
    basic.showIcon(IconNames.Surprised)
})
input.onButtonPressed(Button.B, function () {
    blij += 1
    basic.showIcon(IconNames.Surprised)
})
basic.showIcon(IconNames.Happy)
loops.everyInterval(4000, function () {
    blij += -1
    if (blij > 3) {
        basic.showIcon(IconNames.Happy)
    } else {
        basic.showIcon(IconNames.Sad)
        blij = 0
    }
})
```

**Tip:** met **Dupliceren** maak je een kopie van een blok met alles erin. Dat scheelt slepen!

## Gekke bekken

Kies in het blok van knop **B** het **gekke gezichtje** met de tong uit de mond.

```blocks
let blij = 8
input.onButtonPressed(Button.A, function () {
    blij += 1
    basic.showIcon(IconNames.Surprised)
})
input.onButtonPressed(Button.B, function () {
    blij += 1
    basic.showIcon(IconNames.Silly)
})
basic.showIcon(IconNames.Happy)
loops.everyInterval(4000, function () {
    blij += -1
    if (blij > 3) {
        basic.showIcon(IconNames.Happy)
    } else {
        basic.showIcon(IconNames.Sad)
        blij = 0
    }
})
```

## Aaien

Klik op ``||input:Invoer||`` en sleep ``||input:bij logo ingedrukt||`` naar het werkveld.

```blocks
let blij = 8
input.onButtonPressed(Button.A, function () {
    blij += 1
    basic.showIcon(IconNames.Surprised)
})
input.onButtonPressed(Button.B, function () {
    blij += 1
    basic.showIcon(IconNames.Silly)
})
input.onLogoEvent(TouchButtonEvent.Pressed, function () {
})
basic.showIcon(IconNames.Happy)
loops.everyInterval(4000, function () {
    blij += -1
    if (blij > 3) {
        basic.showIcon(IconNames.Happy)
    } else {
        basic.showIcon(IconNames.Sad)
        blij = 0
    }
})
```

**Wat doet dit blok?** Het **logo** boven de lampjes voelt het als je het aanraakt. Net als een kat die je aait!

## Lekker aaien

Sleep ``||variables:verander blij met 1||`` in ``||input:bij logo ingedrukt||``.

```blocks
let blij = 8
input.onButtonPressed(Button.A, function () {
    blij += 1
    basic.showIcon(IconNames.Surprised)
})
input.onButtonPressed(Button.B, function () {
    blij += 1
    basic.showIcon(IconNames.Silly)
})
input.onLogoEvent(TouchButtonEvent.Pressed, function () {
    blij += 1
})
basic.showIcon(IconNames.Happy)
loops.everyInterval(4000, function () {
    blij += -1
    if (blij > 3) {
        basic.showIcon(IconNames.Happy)
    } else {
        basic.showIcon(IconNames.Sad)
        blij = 0
    }
})
```

## Een hartje

Sleep ``||basic:toon pictogram||`` onder ``||variables:verander blij met 1||``. Kies het **hart**. 💖

```blocks
let blij = 8
input.onButtonPressed(Button.A, function () {
    blij += 1
    basic.showIcon(IconNames.Surprised)
})
input.onButtonPressed(Button.B, function () {
    blij += 1
    basic.showIcon(IconNames.Silly)
})
input.onLogoEvent(TouchButtonEvent.Pressed, function () {
    blij += 1
    basic.showIcon(IconNames.Heart)
})
basic.showIcon(IconNames.Happy)
loops.everyInterval(4000, function () {
    blij += -1
    if (blij > 3) {
        basic.showIcon(IconNames.Happy)
    } else {
        basic.showIcon(IconNames.Sad)
        blij = 0
    }
})
```

## 🧩 Nu: Duizelig van schudden @showdialog

**Wat:** Schud je de micro:bit, dan wordt je huisdier duizelig.

**Waarom:** Zo reageert je huisdier op alles wat je doet, net als een echt beestje.

## Schudden

Sleep ``||input:bij schudden||`` naar het werkveld.

```blocks
let blij = 8
input.onButtonPressed(Button.A, function () {
    blij += 1
    basic.showIcon(IconNames.Surprised)
})
input.onButtonPressed(Button.B, function () {
    blij += 1
    basic.showIcon(IconNames.Silly)
})
input.onLogoEvent(TouchButtonEvent.Pressed, function () {
    blij += 1
    basic.showIcon(IconNames.Heart)
})
input.onGesture(Gesture.Shake, function () {
})
basic.showIcon(IconNames.Happy)
loops.everyInterval(4000, function () {
    blij += -1
    if (blij > 3) {
        basic.showIcon(IconNames.Happy)
    } else {
        basic.showIcon(IconNames.Sad)
        blij = 0
    }
})
```

## Duizelig!

Sleep ``||basic:toon pictogram||`` in ``||input:bij schudden||``. Kies het **verwarde gezichtje**. 😵

```blocks
let blij = 8
input.onButtonPressed(Button.A, function () {
    blij += 1
    basic.showIcon(IconNames.Surprised)
})
input.onButtonPressed(Button.B, function () {
    blij += 1
    basic.showIcon(IconNames.Silly)
})
input.onLogoEvent(TouchButtonEvent.Pressed, function () {
    blij += 1
    basic.showIcon(IconNames.Heart)
})
input.onGesture(Gesture.Shake, function () {
    basic.showIcon(IconNames.Confused)
})
basic.showIcon(IconNames.Happy)
loops.everyInterval(4000, function () {
    blij += -1
    if (blij > 3) {
        basic.showIcon(IconNames.Happy)
    } else {
        basic.showIcon(IconNames.Sad)
        blij = 0
    }
})
```

## Probeer het

Klik op **B**, op het **logo** en op de knop **SHAKE**. Speelt, spint en tolt je huisdier?

![De knop SHAKE onder de micro:bit op het scherm](https://uitvindlab.nl/microbit/img/sim-schudden.png)

## 🧩 Nu: Naar je echte micro:bit @showdialog

**Wat:** Je zet je huisdier op je echte micro:bit.

**Waarom:** Dan kun je het overal mee naartoe nemen.

**Nodig:** De **USB-kabel** en het **batterijpakje**.

## Op je echte micro:bit

Sluit je micro:bit aan met de **USB-kabel** en klik op ``|Downloaden|``.

![De paarse knop Downloaden linksonder](https://uitvindlab.nl/microbit/img/downloaden.png)

## Zorg goed voor je huisdier

Doe het **batterijpakje** aan je micro:bit en neem je huisdier mee. 🐾

Voer het met **A**, speel met **B** en aai het **logo** met je vinger. Hoe lang kun jij het blij houden?

## Klaar! @showdialog

Wat een lief huisdier! Je hebt je eigen **virtuele huisdier** gemaakt. 🌟

🔑 **Geheime code: KNUFFEL**. Typ hem op de lessenpagina bij deze les. Dan krijgt de les een vinkje en verdien je badges!

**Uitdagingen:**

1. Je huisdier wordt erg snel verdrietig. Maak van **4000** een groter getal, zoals **10000**.
2. Speel een geluidje bij het voeren. Zet ``||music:speel giechelen tot het klaar is||`` in het blok van knop **A**.
3. Lastig: geef je huisdier een derde gezicht. Klik op het **plusje** van ``||logic:als dan anders||`` voor een **anders als**. Bij blij meer dan 1 toont het een **meh**-gezichtje.
