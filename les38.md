# Les 38: Vuurvliegjes

## Welkom! @showdialog

In sommige landen zie je 's nachts duizenden **vuurvliegjes** in de bomen. Eerst knipperen ze allemaal door elkaar. Maar na een tijdje flitsen ze **allemaal tegelijk**! ✨

In deze les maak je van je micro:bits vuurvliegjes. Ze beginnen door elkaar te flitsen en komen vanzelf **in de maat**.

**Wat heb je nodig?** Eén micro:bit is genoeg om te oefenen: op het scherm verschijnt vanzelf een **tweede micro:bit**. Met **twee** echte micro:bits werkt het ook. Met **drie of meer** is het extra mooi.

## 💡 Hoe doen echte vuurvliegjes dat? @showdialog

Een vuurvliegje is een klein kevertje met een **lampje in zijn achterlijf**. Het flitst om andere vuurvliegjes te roepen.

Er is **geen baas** die zegt: "Nu!" Elk vuurvliegje let alleen op zijn **buren**. Ziet het een flits, dan flitst het zelf de volgende keer **een beetje eerder**.

Zo schuiven ze steeds dichter naar elkaar toe. Tot ze allemaal **tegelijk** flitsen. 🌳

**Wat:** Je geeft elk vuurvliegje een radio en een teller die op een willekeurig getal begint.

**Waarom:** Met de radio ziet het de anderen, en door de teller flitsen ze eerst door elkaar.

## Kies een radiogroep

Klik op ``||radio:Radio||`` en sleep ``||radio:Radio instellen groep 1||`` in ``||basic:bij opstarten||``. Typ **7**.

```blocks
radio.setGroup(7)
```

**Wat doet dit blokje?** De radio is het **oog** van je vuurvliegje: zo ziet hij de flitsen van de anderen. Alle vuurvliegjes moeten in **dezelfde groep** zitten.

## 💡 Een teller @showdialog

Elk vuurvliegje heeft een **teller**: een variabele, dus een doosje met een getal erin.

Het getal gaat steeds **1 omhoog**: 1, 2, 3, 4... Net als jij die telt bij verstoppertje.

Is de teller bij **100**? Dan **flitst** het vuurvliegje en begint hij weer bij 0.

![Een doosje met het label diamanten en een getal erin](https://uitvindlab.nl/microbit/img/variabele.png)

## Maak de variabele teller

Klik op ``||variables:Variabelen||`` en dan op **Maak een variabele...** Noem hem **teller** en klik op **Ok**.

```blocks
radio.setGroup(7)
let teller = 0
```

## Begin bij 0

Sleep ``||variables:stel teller in op 0||`` in ``||basic:bij opstarten||``, onder het radioblok.

```blocks
radio.setGroup(7)
let teller = 0
```

## Een willekeurig begin

Klik op ``||math:Rekenen||`` en sleep ``||math:kies willekeurig 0 tot 10||`` op de **0**. Typ **99** in plaats van 10.

```blocks
radio.setGroup(7)
let teller = randint(0, 99)
```

**Wat doet dit blokje?** Elk vuurvliegje begint op een **ander** getal. Zo flitsen ze in het begin lekker door elkaar, net als echte vuurvliegjes. 🎲

## 🧩 Nu: De teller laten lopen @showdialog

**Wat:** De teller telt steeds verder, en de micro:bit kijkt of hij al bij 100 is.

**Waarom:** Zo weet het vuurvliegje wanneer het tijd is om te flitsen.

## Tellen

Sleep ``||variables:verander teller met 1||`` in ``||basic:de hele tijd||``.

```blocks
radio.setGroup(7)
let teller = randint(0, 99)
basic.forever(function () {
    teller += 1
})
```

**Wat doet dit blokje?** Steeds opnieuw gaat er **1** bij de teller: 1, 2, 3...

## Niet te snel

Sleep ``||basic:pauzeer (ms) 100||`` onder het verander-blok. Typ **10**.

```blocks
radio.setGroup(7)
let teller = randint(0, 99)
basic.forever(function () {
    teller += 1
    basic.pause(10)
})
```

**Wat doet dit blokje?** Na elke tel wacht hij heel even. Zo duurt het ongeveer **3 seconden** tot de teller bij 100 is.

## Al bovenaan?

Klik op ``||logic:Logisch||`` en sleep ``||logic:als waar dan||`` onder het pauzeer-blok.

```blocks
radio.setGroup(7)
let teller = randint(0, 99)
basic.forever(function () {
    teller += 1
    basic.pause(10)
    if (true) {
    }
})
```

## Groter of gelijk

Sleep ``||logic:0 < 0||`` op **waar**. Klik op het **<** teken en kies **≥**.

```blocks
radio.setGroup(7)
let teller = randint(0, 99)
basic.forever(function () {
    teller += 1
    basic.pause(10)
    if (0 >= 0) {
    }
})
```

**Wat betekent ≥?** _Groter dan of gelijk aan._ Dus: 100 of meer.

## Bij 100

Sleep het ronde blokje ``||variables:teller||`` op de **eerste 0**. Typ bij de tweede **100**.

```blocks
radio.setGroup(7)
let teller = randint(0, 99)
basic.forever(function () {
    teller += 1
    basic.pause(10)
    if (teller >= 100) {
    }
})
```

**Wat doet dit blokje?** Nu staat er: _als teller 100 of meer is_. Dan is het tijd om te flitsen!

## 🧩 Nu: Flitsen! @showdialog

**Wat:** Bij 100 flitst het vuurvliegje en begint de teller weer bij 0.

**Waarom:** Zo flitst het steeds opnieuw, ongeveer elke 3 seconden.

## Opnieuw beginnen

Sleep ``||variables:stel teller in op 0||`` in het ``||logic:als||`` blok.

```blocks
radio.setGroup(7)
let teller = randint(0, 99)
basic.forever(function () {
    teller += 1
    basic.pause(10)
    if (teller >= 100) {
        teller = 0
    }
})
```

**Wat doet dit blokje?** Na de flits begint de teller weer bij **0**. Zo flitst het vuurvliegje steeds opnieuw.

## Flits!

Sleep ``||basic:toon pictogram||`` onder ``||variables:stel teller in op 0||``. Kies de **kleine diamant**. ✨

```blocks
radio.setGroup(7)
let teller = randint(0, 99)
basic.forever(function () {
    teller += 1
    basic.pause(10)
    if (teller >= 100) {
        teller = 0
        basic.showIcon(IconNames.SmallDiamond)
    }
})
```

## Licht uit

Sleep ``||basic:Wis scherm||`` onder het pictogram. Je vindt hem bij ``||basic:Basis||`` onder **meer**.

```blocks
radio.setGroup(7)
let teller = randint(0, 99)
basic.forever(function () {
    teller += 1
    basic.pause(10)
    if (teller >= 100) {
        teller = 0
        basic.showIcon(IconNames.SmallDiamond)
        basic.clearScreen()
    }
})
```

**Wat doet dit blokje?** Een flits is **kort**: even aan, en dan weer donker.

## Probeer het

Kijk naar de micro:bit op het scherm. Flitst de diamant ongeveer elke **3 seconden**?

Klik op het **pijltje in een rondje** onder de micro:bit om opnieuw te beginnen. Komt de eerste flits nu op een ander moment?

## 🧩 Nu: Roepen en kijken @showdialog

**Wat:** Bij elke flits stuurt je vuurvliegje een radiobericht, en het luistert naar de anderen.

**Waarom:** Zo weten de vuurvliegjes van elkaar wanneer ze flitsen.

## Laat het de anderen zien

Sleep ``||radio:Radio verzend nummer 0||`` onder ``||variables:stel teller in op 0||``, dus **boven** het pictogram.

```blocks
radio.setGroup(7)
let teller = randint(0, 99)
basic.forever(function () {
    teller += 1
    basic.pause(10)
    if (teller >= 100) {
        teller = 0
        radio.sendNumber(0)
        basic.showIcon(IconNames.SmallDiamond)
        basic.clearScreen()
    }
})
```

**Wat doet dit blokje?** Bij elke flits roept je vuurvliegje via de radio: "Ik flits!" Welk getal maakt niet uit: het gaat erom **dat** hij roept.

## Kijken naar de buren

Sleep ``||radio:wanneer de radio ontvangt ontvangenNummer||`` uit ``||radio:Radio||`` naar het werkveld.

```blocks
radio.setGroup(7)
let teller = randint(0, 99)
basic.forever(function () {
    teller += 1
    basic.pause(10)
    if (teller >= 100) {
        teller = 0
        radio.sendNumber(0)
        basic.showIcon(IconNames.SmallDiamond)
        basic.clearScreen()
    }
})
radio.onReceivedNumber(function (receivedNumber) {
})
```

**Wat doet dit blokje?** Dit gebeurt elke keer als een **ander** vuurvliegje flitst.

## 💡 Hoe kom je in de maat? @showdialog

Ziet je vuurvliegje een flits? Dan kijkt hij naar zijn eigen teller:

- Is de teller al **verder dan 40**? Dan was hij al een flink eind op weg. Hij springt **20 vooruit**, en flitst dus wat **eerder**.
- Is hij nog **niet** zo ver? Dan doet hij niks.

Zo schuift elk vuurvliegje een stukje naar de ander toe. Na een paar flitsen zijn ze **gelijk**! 🤝

**Waarom 40 en niet 50?** Het flitsen zelf duurt ook even. Tel je dat mee, dan is 40 precies **halverwege**.

**Wat:** Je bouwt deze regel in het radioblok.

**Waarom:** Dit is het geheim waardoor ze vanzelf tegelijk gaan flitsen.

## Ben ik al ver?

Sleep ``||logic:als waar dan||`` in het radioblok.

```blocks
radio.setGroup(7)
let teller = randint(0, 99)
basic.forever(function () {
    teller += 1
    basic.pause(10)
    if (teller >= 100) {
        teller = 0
        radio.sendNumber(0)
        basic.showIcon(IconNames.SmallDiamond)
        basic.clearScreen()
    }
})
radio.onReceivedNumber(function (receivedNumber) {
    if (true) {
    }
})
```

## Groter dan

Sleep ``||logic:0 < 0||`` op **waar**. Klik op het **<** teken en kies **>**.

```blocks
radio.setGroup(7)
let teller = randint(0, 99)
basic.forever(function () {
    teller += 1
    basic.pause(10)
    if (teller >= 100) {
        teller = 0
        radio.sendNumber(0)
        basic.showIcon(IconNames.SmallDiamond)
        basic.clearScreen()
    }
})
radio.onReceivedNumber(function (receivedNumber) {
    if (0 > 0) {
    }
})
```

## Verder dan 40?

Sleep ``||variables:teller||`` op de **eerste 0**. Typ bij de tweede **40**.

```blocks
radio.setGroup(7)
let teller = randint(0, 99)
basic.forever(function () {
    teller += 1
    basic.pause(10)
    if (teller >= 100) {
        teller = 0
        radio.sendNumber(0)
        basic.showIcon(IconNames.SmallDiamond)
        basic.clearScreen()
    }
})
radio.onReceivedNumber(function (receivedNumber) {
    if (teller > 40) {
    }
})
```

## Spring vooruit

Sleep ``||variables:verander teller met 1||`` in het ``||logic:als||`` blok. Typ **20**.

```blocks
radio.setGroup(7)
let teller = randint(0, 99)
basic.forever(function () {
    teller += 1
    basic.pause(10)
    if (teller >= 100) {
        teller = 0
        radio.sendNumber(0)
        basic.showIcon(IconNames.SmallDiamond)
        basic.clearScreen()
    }
})
radio.onReceivedNumber(function (receivedNumber) {
    if (teller > 40) {
        teller += 20
    }
})
```

**Wat doet dit blokje?** De teller springt **20** vooruit. Was hij al bij 90? Dan komt hij boven de 100 en flitst hij **meteen**, samen met de ander!

## Probeer het

Kijk naar de **twee micro:bits** op het scherm. Eerst flitsen ze waarschijnlijk **na elkaar**.

Wacht een paar flitsen. Komen ze steeds dichter bij elkaar, tot ze **tegelijk** flitsen? Klik op het **pijltje in een rondje** en kijk nog eens. ✨

![Twee micro:bits naast elkaar in de simulator](https://uitvindlab.nl/microbit/img/sim-twee-microbits.png)

## 🧩 Nu: Echte vuurvliegjes @showdialog

**Wat:** Je zet het programma op al je echte micro:bits.

**Waarom:** In het donker zie je ze echt samen flitsen.

**Nodig:** Twee of meer **micro:bits**, elk met een **batterijpakje**.

## Op je echte micro:bits

Sluit de eerste micro:bit aan met de **USB-kabel** en klik op ``|Downloaden|``. Doe daarna **hetzelfde** met alle andere micro:bits.

![De paarse knop Downloaden linksonder](https://uitvindlab.nl/microbit/img/downloaden.png)

## Vuurvliegjes in het donker

Doe de batterijpakjes erop en leg de micro:bits een stukje uit elkaar. Doe het licht uit en zet ze **één voor één** aan.

Kijk maar: eerst flitsen ze door elkaar, en na een tijdje allemaal **tegelijk**. 🌙

## Klaar! @showdialog

Prachtig! Je micro:bits zijn in de maat gekomen, **zonder baas**. Ze letten alleen op elkaar, net als echte vuurvliegjes. 🌟

🔑 **Geheime code: VUURVLIEG**. Typ hem op de lessenpagina bij deze les. Dan krijgt de les een vinkje en verdien je badges!

**Uitdagingen:**

1. Kies een ander plaatje voor de flits, zoals het **hart** of het **kleine vierkant**.
2. Verander **20** in **10**. Duurt het nu langer voordat ze tegelijk flitsen?
3. Laat bij elke flits ook een kort piepje horen met ``||music:speel toon||``. Zo hoor je of ze in de maat zijn, ook met je ogen dicht.
