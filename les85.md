# Les 85: Kijk achter je blokjes

## Welkom! @showdialog

Wist je dat je blokjes een **geheim** hebben? Achter elk blokje zit **tekst**! 🕵️

Je bouwt eerst een **dobbelsteen** met blokjes. Daarna kijk je erachter. Dan zie je hetzelfde programma in **JavaScript** en in **Python**: de talen van echte programmeurs.

**Wat heb je nodig?** Alleen je micro:bit en de USB-kabel.

## 💡 Wat is een programmeertaal? @showdialog

Een computer is supersnel, maar hij snapt geen Nederlands. Je moet hem precies vertellen wat hij moet doen, in een taal die hij snapt. Zo'n taal heet een **programmeertaal**. 💬

Er zijn heel veel programmeertalen. Twee bekende zijn **JavaScript** en **Python**. Daarin **typen** grote programmeurs hun programma's.

Blokjes zijn ook een programmeertaal! Elk blokje is eigenlijk een stukje **tekst**. Jij sleept, de computer leest de tekst.

**Wat:** Eerst bouw je een dobbelsteen. **Waarom:** Dan heb je een programma om achter te kijken.

## Bij schudden

Klik op ``||input:Invoer||`` en sleep ``||input:bij schudden||`` naar het werkveld.

```blocks
input.onGesture(Gesture.Shake, function () {
})
```

## Een variabele

Klik op ``||variables:Variabelen||`` en dan op **Maak een variabele...** Noem hem **worp** en klik op **Ok**. Sleep ``||variables:stel worp in op 0||`` in ``||basic:bij opstarten||``.

```blocks
let worp = 0
input.onGesture(Gesture.Shake, function () {
})
```

**Wat is dat ook alweer?** Een **doosje met een naam erop**. Daarin onthoudt de micro:bit wat je hebt gegooid.

## Stop iets in het doosje

Sleep ``||variables:stel worp in op 0||`` in ``||input:bij schudden||``.

```blocks
let worp = 0
input.onGesture(Gesture.Shake, function () {
    worp = 0
})
```

## Kies willekeurig

Klik op ``||math:Rekenen||`` en sleep ``||math:kies willekeurig 0 tot 10||`` op de **0**. Maak er **1 tot 6** van.

```blocks
let worp = 0
input.onGesture(Gesture.Shake, function () {
    worp = randint(1, 6)
})
```

**Wat doet dit?** De micro:bit kiest zomaar een getal van **1** tot en met **6**. Net als een echte dobbelsteen! 🎲

## Laat de worp zien

Sleep ``||basic:toon nummer||`` eronder. Sleep het rondje ``||variables:worp||`` op de **0**.

```blocks
let worp = 0
input.onGesture(Gesture.Shake, function () {
    worp = randint(1, 6)
    basic.showNumber(worp)
})
```

## Probeer het

Klik onder de micro:bit op het scherm op **SHAKE**. Zie je een getal? Klik nog een paar keer. Krijg je steeds iets anders?

![De knop SHAKE onder de micro:bit op het scherm](https://uitvindlab.nl/microbit/img/sim-schudden.png)

## 🧩 Nu: Feest bij een 6 @showdialog

**Wat:** Gooi je een **6**, dan lacht de micro:bit naar je.

**Waarom:** Zo zit er een **als**-blok in je programma. Dat ga je straks terugzoeken in de tekst!

## Als het een 6 is

Klik op ``||logic:Logisch||`` en sleep ``||logic:als dan||`` onder ``||basic:toon nummer||``.

```blocks
let worp = 0
input.onGesture(Gesture.Shake, function () {
    worp = randint(1, 6)
    basic.showNumber(worp)
    if (true) {
    }
})
```

## Is het gelijk?

Sleep ``||logic:0 = 0||`` op het woord **waar**. Sleep ``||variables:worp||`` op de **eerste 0** en typ **6** op de **tweede 0**.

```blocks
let worp = 0
input.onGesture(Gesture.Shake, function () {
    worp = randint(1, 6)
    basic.showNumber(worp)
    if (worp == 6) {
    }
})
```

## Blij!

Sleep ``||basic:toon pictogram||`` in het **dan**-gat en kies **blij**.

```blocks
let worp = 0
input.onGesture(Gesture.Shake, function () {
    worp = randint(1, 6)
    basic.showNumber(worp)
    if (worp == 6) {
        basic.showIcon(IconNames.Happy)
    }
})
```

## Probeer het

Klik een paar keer op **SHAKE**, tot je een **6** gooit. Komt het blije gezicht? 😊

## 🧩 Nu: Gooi tot je 6 hebt @showdialog

**Wat:** Druk je op **A**, dan gooit de micro:bit steeds opnieuw, **totdat** hij een 6 heeft.

**Waarom:** Zo zit er ook een **lus** in je programma: de **terwijl**-lus. Die zoek je straks ook terug.

## Knop A

Sleep ``||input:wanneer knop A wordt ingedrukt||`` naar het werkveld. Sleep ``||variables:stel worp in op 0||`` erin.

```blocks
let worp = 0
input.onButtonPressed(Button.A, function () {
    worp = 0
})
input.onGesture(Gesture.Shake, function () {
    worp = randint(1, 6)
    basic.showNumber(worp)
    if (worp == 6) {
        basic.showIcon(IconNames.Happy)
    }
})
```

**Waarom 0?** Zo begint het doosje leeg. Er zit dus zeker nog geen 6 in.

## Terwijl

Klik op ``||loops:Lussen||`` en sleep ``||loops:terwijl||`` onder ``||variables:stel worp in op 0||``.

```blocks
let worp = 0
input.onButtonPressed(Button.A, function () {
    worp = 0
    while (false) {
    }
})
input.onGesture(Gesture.Shake, function () {
    worp = randint(1, 6)
    basic.showNumber(worp)
    if (worp == 6) {
        basic.showIcon(IconNames.Happy)
    }
})
```

**Wat doet dit blokje?** **Terwijl** iets waar is, doet hij de blokjes erin. Steeds weer opnieuw.

## Kleiner dan 6

Sleep ``||logic:0 < 0||`` op het woord **onwaar**. Sleep ``||variables:worp||`` op de **eerste 0** en typ **6** op de **tweede 0**.

```blocks
let worp = 0
input.onButtonPressed(Button.A, function () {
    worp = 0
    while (worp < 6) {
    }
})
input.onGesture(Gesture.Shake, function () {
    worp = randint(1, 6)
    basic.showNumber(worp)
    if (worp == 6) {
        basic.showIcon(IconNames.Happy)
    }
})
```

**Wat staat er?** _Terwijl de worp kleiner is dan 6..._ Dus: zolang je nog geen 6 hebt.

## Gooi opnieuw

Klik met de **rechtermuisknop** op ``||variables:stel worp in op||`` in ``||input:bij schudden||`` en kies **Dupliceren**. Sleep de kopie **in** de terwijl-lus.

```blocks
let worp = 0
input.onButtonPressed(Button.A, function () {
    worp = 0
    while (worp < 6) {
        worp = randint(1, 6)
    }
})
input.onGesture(Gesture.Shake, function () {
    worp = randint(1, 6)
    basic.showNumber(worp)
    if (worp == 6) {
        basic.showIcon(IconNames.Happy)
    }
})
```

**Wat doet dit?** Bij elke ronde van de lus gooit de micro:bit opnieuw.

## Laat elke worp zien

Sleep ``||basic:toon nummer||`` onder de kopie, **in** de lus. Sleep ``||variables:worp||`` op de **0**.

```blocks
let worp = 0
input.onButtonPressed(Button.A, function () {
    worp = 0
    while (worp < 6) {
        worp = randint(1, 6)
        basic.showNumber(worp)
    }
})
input.onGesture(Gesture.Shake, function () {
    worp = randint(1, 6)
    basic.showNumber(worp)
    if (worp == 6) {
        basic.showIcon(IconNames.Happy)
    }
})
```

## Feest na de lus

Sleep ``||basic:toon pictogram||`` **onder** de lus (niet erin) en kies **blij**.

```blocks
let worp = 0
input.onButtonPressed(Button.A, function () {
    worp = 0
    while (worp < 6) {
        worp = randint(1, 6)
        basic.showNumber(worp)
    }
    basic.showIcon(IconNames.Happy)
})
input.onGesture(Gesture.Shake, function () {
    worp = randint(1, 6)
    basic.showNumber(worp)
    if (worp == 6) {
        basic.showIcon(IconNames.Happy)
    }
})
```

**Waarom onder de lus?** De lus stopt pas als de worp **6** is. Dus als de micro:bit hier komt, heb je zeker een 6!

## Probeer het

Klik op de micro:bit op het scherm op **A**. Zie je de getallen voorbij komen, tot er een **6** staat? Hoe vaak moest hij gooien? 🎲

## 💡 Kijk achter je blokjes! @showdialog

Dit is je hele dobbelsteen in **JavaScript**. Het is **precies hetzelfde** programma, maar dan getypt:

```typescript
let worp = 0
input.onButtonPressed(Button.A, function () {
    worp = 0
    while (worp < 6) {
        worp = randint(1, 6)
        basic.showNumber(worp)
    }
    basic.showIcon(IconNames.Happy)
})
input.onGesture(Gesture.Shake, function () {
    worp = randint(1, 6)
    basic.showNumber(worp)
    if (worp == 6) {
        basic.showIcon(IconNames.Happy)
    }
})
```

Elk blokje is één regel. Zie je **worp**, **1**, **6** en **IconNames.Happy** (blij)?

## Zoek het als-blok

Kijk nog eens naar de JavaScript in de vorige stap. Klik op het **pijltje terug** als je hem wilt zien.

Zoek het woordje **if**. Dat is Engels voor **als**! Wat staat erachter tussen de haakjes? Precies: **worp == 6**. 🔍

## Zoek de lus

Zoek nu het woordje **while**. Dat is Engels voor **terwijl**.

En **input.onGesture(Gesture.Shake** is ``||input:bij schudden||``. Programmeurs schrijven bijna altijd in het **Engels**.

## 💡 Wat is er anders? @showdialog

Een paar dingen zie je in JavaScript wel, maar in blokjes niet:

- **{ en }** heten accolades. Alles ertussen zit **in** het blok. Net als de bek van een blokje!
- **==** betekent: **is het gelijk?** Eén **=** betekent: stop iets in het doosje.
- De **inspringing** (de spaties vooraan) laat zien wat **in** wat zit.

Wat blijft hetzelfde? De **volgorde**, de **namen** en de **getallen**. Het is echt hetzelfde programma! 🎉

## Een = of twee?

Kijk nog eens in de JavaScript. Zoek **worp = randint(1, 6)** en **worp == 6**.

Eén **=** is: stop een getal in het doosje **worp**. Twee **==** is een vraag: **is** de worp 6? Dat verschil maken echte programmeurs ook vaak fout! 😅

## 💡 En nu in Python @showdialog

Dit is je dobbelsteen in **Python**. Python is een taal die veel gebruikt wordt door wetenschappers en op school:

```spy
let worp = 0
input.onButtonPressed(Button.A, function () {
    worp = 0
    while (worp < 6) {
        worp = randint(1, 6)
        basic.showNumber(worp)
    }
    basic.showIcon(IconNames.Happy)
})
input.onGesture(Gesture.Shake, function () {
    worp = randint(1, 6)
    basic.showNumber(worp)
    if (worp == 6) {
        basic.showIcon(IconNames.Happy)
    }
})
```

Zie je het? Geen **{ }** meer! Python gebruikt alleen de **inspringing**. En een **def** is een functie met een naam.

## Zoek de verschillen

Vergelijk Python met JavaScript. Klik op het **pijltje terug** om ze nog eens te zien.

Zie je **if** en **while** in allebei? In Python staat er een **dubbele punt** achter. En **showNumber** heet in Python **show_number**. 🐍

## 💡 Waarom typen programmeurs? @showdialog

Blokjes zijn super om mee te leren: je kunt **geen tikfouten** maken en je ziet meteen wat in wat zit.

Maar grote programma's, zoals een app of een game, hebben **duizenden** regels. Typen gaat dan veel **sneller** dan slepen. Daarom typen grote programmeurs.

Het goede nieuws: alles wat je met blokjes hebt geleerd, werkt **precies hetzelfde** in tekst. Je bent dus al een beetje programmeur! 💻

## Op je echte micro:bit

Sluit je micro:bit aan met de **USB-kabel** en klik op ``|Downloaden|``. Schud hem, en druk op **A**.

![De paarse knop Downloaden linksonder](https://uitvindlab.nl/microbit/img/downloaden.png)

**Wist je dat?** Je micro:bit krijgt geen blokjes en geen JavaScript. MakeCode **vertaalt** alles naar een taal van alleen maar **nullen en enen**. Die snapt de micro:bit wel!

## 🧩 Nu: Zelf wisselen @showdialog

**Wat:** Na deze les wissel je zelf tussen **Blokken** en **JavaScript**. Je verandert een getal in de tekst, en kijkt of het blokje meeverandert.

**Waarom:** Zo zie je met je eigen ogen dat blokjes en tekst echt **hetzelfde** programma zijn.

## Onthoud deze 3 stappen

Tijdens een les zie je de wissel-knoppen niet. Daarom doe je het straks, **na** de les. Onthoud deze 3 stappen:

1. Klik bovenaan in het midden op **JavaScript**.
2. Zoek **randint(1, 6)** onder ``||input:bij schudden||`` en maak van de **6** een **9**.
3. Klik bovenaan weer op **Blokken**. Staat er nu **kies willekeurig 1 tot 9**? 🤯

## Klaar! @showdialog

Super! Je hebt achter je blokjes gekeken. Nu weet je: **blokjes en tekst zijn hetzelfde programma**. 🕵️

Klik op **Ok** en daarna rechtsboven op **Klaar**. Dan zie je bovenaan in het midden de knoppen **Blokken** en **JavaScript**. Doe nu de 3 stappen:

1. Klik op **JavaScript**.
2. Maak van **randint(1, 6)** een **randint(1, 9)**.
3. Klik weer op **Blokken**. Is het blokje veranderd?

Bij het pijltje naast **JavaScript** kun je ook **Python** kiezen. 🐍

🔑 **Geheime code: TOETSENBORD**. Typ hem op de lessenpagina bij deze les. Dan krijgt de les een vinkje en verdien je badges!

**Uitdagingen:**

1. Verander in **JavaScript** het pictogram **IconNames.Happy** in **IconNames.Heart**. Klik terug naar Blokken: welk plaatje zie je nu?
2. Typ in **JavaScript** onder **basic.showNumber(worp)** een nieuwe regel: **basic.showString("HOI")**. Werkt het? Zie je het nieuwe blokje?
3. Lastig: maak in **Python** van de dobbelsteen een dobbelsteen van **1 tot 20**. Klik terug naar Blokken om te kijken of het gelukt is.
