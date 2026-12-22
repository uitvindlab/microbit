# Les 77: Horloge

## Welkom! @showdialog

Hoe laat is het? Kijk op je **eigen horloge**! ⌚

Je maakt van je micro:bit een echt horloge. Hij telt zelf de minuten en uren. Druk op **A** en je ziet hoe laat het is. Met **B** en **A+B** zet je de tijd gelijk.

Daarna maak je een **bandje** van karton, zodat je hem om je pols kunt dragen.

**Wat heb je nodig?** Je micro:bit, het **batterijpakje**, een strook stevig karton, **duct tape** (of stevig plakband), een schaar en twee elastiekjes.

![Een bandje van karton met de micro:bit erop, en aan de achterkant het batterijpakje](https://uitvindlab.nl/microbit/img/horloge-bandje.png)

## 💡 Hoe telt een klok? @showdialog

In een klok zit iets dat heel precies **tikt**. Vroeger was dat een slinger die heen en weer zwaaide. In een horloge zit nu een piepklein stukje **kristal** dat trilt: wel **32768 keer per seconde**! 🔬

De klok **telt** die tikjes. Na 32768 tikjes is er een seconde voorbij. Na 60 seconden een minuut. Na 60 minuten een uur.

Jouw micro:bit heeft ook zo'n tikker binnenin. Jij gaat hem leren tellen: elke minuut één minuut erbij.

**Wat:** Je maakt twee doosjes: **uren** en **minuten**.

**Waarom:** Daarin onthoudt het horloge hoe laat het is.

## Maak een variabele

Klik op ``||variables:Variabelen||`` en dan op **Maak een variabele...** Noem hem **uren** en klik op **Ok**.

```blocks
let uren = 0
```

**Wat is een variabele?** Een doosje met een naam erop. In het doosje **uren** zit straks het uur, bijvoorbeeld **12**.

## Nog een variabele

Maak nog een variabele en noem hem **minuten**.

```blocks
let uren = 0
let minuten = 0
```

## Twaalf uur

Sleep ``||variables:stel uren in op 0||`` in ``||basic:bij opstarten||``. Typ **12** in plaats van de **0**.

```blocks
let minuten = 0
let uren = 12
```

**Waarom?** Als het horloge aangaat, begint het om **12:00**. Straks zet je hem gelijk.

## 🧩 Nu: De tijd laten zien @showdialog

**Wat:** Druk je op **A**, dan schuift de tijd over het scherm, bijvoorbeeld **12:30**.

**Waarom:** Een horloge moet je kunnen aflezen!

## Knop A

Klik op ``||input:Invoer||`` en sleep ``||input:wanneer knop A wordt ingedrukt||`` naar het werkveld.

```blocks
let minuten = 0
let uren = 12
input.onButtonPressed(Button.A, function () {
})
```

## Tekens tonen

Sleep ``||basic:toon tekens||`` in ``||input:wanneer knop A wordt ingedrukt||``.

```blocks
let minuten = 0
let uren = 12
input.onButtonPressed(Button.A, function () {
    basic.showString("Hello!")
})
```

## Voeg samen

Klik op **Geavanceerd** en dan op ``||text:Tekst||``. Sleep ``||text:voeg samen||`` op het woordje in ``||basic:toon tekens||``.

```blocks
let minuten = 0
let uren = 12
input.onButtonPressed(Button.A, function () {
    basic.showString("Hello" + "World")
})
```

**Wat doet dit blokje?** Het plakt stukjes tekst **achter elkaar**. Zo maak je van **12**, **:** en **30** samen **12:30**.

## Drie vakjes

Klik op het **plusje** van ``||text:voeg samen||``. Nu heeft hij **drie** vakjes.

```blocks
let minuten = 0
let uren = 12
input.onButtonPressed(Button.A, function () {
    basic.showString("Hello" + "World" + "")
})
```

## Eerst de uren

Sleep ``||variables:uren||`` op het **eerste** vakje.

```blocks
let minuten = 0
let uren = 12
input.onButtonPressed(Button.A, function () {
    basic.showString("" + uren + "World" + "")
})
```

## De dubbele punt

Klik in het **tweede** vakje en typ een **dubbele punt**: **:**

```blocks
let minuten = 0
let uren = 12
input.onButtonPressed(Button.A, function () {
    basic.showString("" + uren + ":" + "")
})
```

## Dan de minuten

Sleep ``||variables:minuten||`` op het **derde** vakje.

```blocks
let minuten = 0
let uren = 12
input.onButtonPressed(Button.A, function () {
    basic.showString("" + uren + ":" + minuten)
})
```

## Probeer het

Klik op knop **A** van de micro:bit op het scherm. Zie je **12:0** voorbijschuiven? ⏰

**12:0** betekent **12:00**. Je horloge laat geen nulletje voor de minuten zien. Dat kun je straks bij de uitdagingen maken.

## 💡 Een wekker die steeds afgaat @showdialog

De tijd staat nog stil. Je horloge moet elke minuut **vanzelf** een minuut verder gaan.

Daarvoor heb je ``||loops:elk 500 ms||``. Dat is net een **wekker** die steeds opnieuw afgaat. Elke keer gebeurt wat erin zit.

De micro:bit rekent in **milliseconden**: 1000 ms is 1 seconde. Een minuut is 60 seconden, dus **60000** ms.

**Wat:** Elke 60000 ms komt er een minuut bij.

**Waarom:** Zo loopt je horloge vanzelf door.

## Elke minuut

Klik op ``||loops:Lussen||`` en sleep ``||loops:elk 500 ms||`` naar het werkveld. Klik op **500** en typ **60000**.

```blocks
let minuten = 0
let uren = 12
input.onButtonPressed(Button.A, function () {
    basic.showString("" + uren + ":" + minuten)
})
loops.everyInterval(60000, function () {
})
```

## Een minuut erbij

Sleep ``||variables:verander uren met 1||`` in ``||loops:elk 60000 ms||``. Klik op **uren** en kies **minuten**.

```blocks
let minuten = 0
let uren = 12
input.onButtonPressed(Button.A, function () {
    basic.showString("" + uren + ":" + minuten)
})
loops.everyInterval(60000, function () {
    minuten += 1
})
```

**Wat doet dit blokje?** Het doet er **1** bij in het doosje **minuten**. Elke minuut weer.

## 💡 Als het uur vol is @showdialog

Na **59** minuten komt er geen minuut 60. Dan begint een **nieuw uur**: de minuten worden weer **0** en de uren gaan **1** omhoog. Van 12:59 naar **13:00**.

Dat zeg je met ``||logic:als dan||``: **als** minuten 60 is, **dan** minuten op 0 en uren 1 erbij.

**Wat:** Je maakt het uur vol.

**Waarom:** Anders telt je horloge door tot 12:61, 12:62...

## Een keuze

Klik op ``||logic:Logisch||`` en sleep ``||logic:als dan||`` onder ``||variables:verander minuten met 1||``.

```blocks
let minuten = 0
let uren = 12
input.onButtonPressed(Button.A, function () {
    basic.showString("" + uren + ":" + minuten)
})
loops.everyInterval(60000, function () {
    minuten += 1
    if (true) {
    }
})
```

## Is het 60?

Sleep ``||logic:0 = 0||`` op het woord **waar**. Sleep ``||variables:minuten||`` op de **eerste 0** en typ **60** op de **tweede 0**.

```blocks
let minuten = 0
let uren = 12
input.onButtonPressed(Button.A, function () {
    basic.showString("" + uren + ":" + minuten)
})
loops.everyInterval(60000, function () {
    minuten += 1
    if (minuten == 60) {
    }
})
```

## Minuten op 0

Sleep ``||variables:stel uren in op 0||`` in het ``||logic:als||``-blok. Kies **minuten**.

```blocks
let minuten = 0
let uren = 12
input.onButtonPressed(Button.A, function () {
    basic.showString("" + uren + ":" + minuten)
})
loops.everyInterval(60000, function () {
    minuten += 1
    if (minuten == 60) {
        minuten = 0
    }
})
```

## Een uur erbij

Sleep ``||variables:verander uren met 1||`` onder ``||variables:stel minuten in op 0||``.

```blocks
let minuten = 0
let uren = 12
input.onButtonPressed(Button.A, function () {
    basic.showString("" + uren + ":" + minuten)
})
loops.everyInterval(60000, function () {
    minuten += 1
    if (minuten == 60) {
        minuten = 0
        uren += 1
    }
})
```

## Na middernacht

Klik met de **rechtermuisknop** op het ``||logic:als||``-blok en kies **Dupliceren**. Zet de kopie eronder.

```blocks
let minuten = 0
let uren = 12
input.onButtonPressed(Button.A, function () {
    basic.showString("" + uren + ":" + minuten)
})
loops.everyInterval(60000, function () {
    minuten += 1
    if (minuten == 60) {
        minuten = 0
        uren += 1
    }
    if (minuten == 60) {
        minuten = 0
        uren += 1
    }
})
```

## Uren op 0

Pas de kopie aan: **als uren = 24, dan stel uren in op 0**. Sleep ``||variables:verander uren met 1||`` uit de kopie naar de **prullenbak**.

```blocks
let minuten = 0
let uren = 12
input.onButtonPressed(Button.A, function () {
    basic.showString("" + uren + ":" + minuten)
})
loops.everyInterval(60000, function () {
    minuten += 1
    if (minuten == 60) {
        minuten = 0
        uren += 1
    }
    if (uren == 24) {
        uren = 0
    }
})
```

**Waarom?** Na **23:59** komt **0:00**: middernacht. Een dag heeft 24 uur.

## Een snelle testklok

Verander **60000** even in **1000**. Nu duurt een "minuut" maar 1 seconde.

```blocks
let minuten = 0
let uren = 12
input.onButtonPressed(Button.A, function () {
    basic.showString("" + uren + ":" + minuten)
})
loops.everyInterval(1000, function () {
    minuten += 1
    if (minuten == 60) {
        minuten = 0
        uren += 1
    }
    if (uren == 24) {
        uren = 0
    }
})
```

**Waarom?** Anders moet je bij het testen een uur wachten! 😄

## Probeer het

Wacht even en klik dan op knop **A** op het scherm. Is de tijd verder gegaan? Wacht ruim een minuut en druk weer op **A**: is het **13** uur geworden?

## Weer echt

Verander **1000** terug in **60000**. Vergeet dit niet, anders loopt je horloge 60 keer te snel!

```blocks
let minuten = 0
let uren = 12
input.onButtonPressed(Button.A, function () {
    basic.showString("" + uren + ":" + minuten)
})
loops.everyInterval(60000, function () {
    minuten += 1
    if (minuten == 60) {
        minuten = 0
        uren += 1
    }
    if (uren == 24) {
        uren = 0
    }
})
```

## 🧩 Nu: De tijd gelijkzetten @showdialog

**Wat:** Met knop **B** zet je de uren een uur verder. Met **A+B** de minuten een minuut verder.

**Waarom:** Je horloge weet zelf niet hoe laat het is. Dat moet jij het vertellen!

## Knop B

Sleep ``||input:wanneer knop A wordt ingedrukt||`` naar het werkveld. Klik op **A** en kies **B**.

```blocks
let minuten = 0
let uren = 12
input.onButtonPressed(Button.A, function () {
    basic.showString("" + uren + ":" + minuten)
})
input.onButtonPressed(Button.B, function () {
})
loops.everyInterval(60000, function () {
    minuten += 1
    if (minuten == 60) {
        minuten = 0
        uren += 1
    }
    if (uren == 24) {
        uren = 0
    }
})
```

## Een uur verder

Sleep ``||variables:verander uren met 1||`` in ``||input:wanneer knop B wordt ingedrukt||``.

```blocks
let minuten = 0
let uren = 12
input.onButtonPressed(Button.A, function () {
    basic.showString("" + uren + ":" + minuten)
})
input.onButtonPressed(Button.B, function () {
    uren += 1
})
loops.everyInterval(60000, function () {
    minuten += 1
    if (minuten == 60) {
        minuten = 0
        uren += 1
    }
    if (uren == 24) {
        uren = 0
    }
})
```

## Ook hier na 23

Klik met de **rechtermuisknop** op het blok **als uren = 24** en kies **Dupliceren**. Zet de kopie onder ``||variables:verander uren met 1||`` bij knop **B**.

```blocks
let minuten = 0
let uren = 12
input.onButtonPressed(Button.A, function () {
    basic.showString("" + uren + ":" + minuten)
})
input.onButtonPressed(Button.B, function () {
    uren += 1
    if (uren == 24) {
        uren = 0
    }
})
loops.everyInterval(60000, function () {
    minuten += 1
    if (minuten == 60) {
        minuten = 0
        uren += 1
    }
    if (uren == 24) {
        uren = 0
    }
})
```

## Laat het uur zien

Sleep ``||basic:toon nummer||`` onder het ``||logic:als||``-blok bij knop **B**. Sleep ``||variables:uren||`` op de **0**.

```blocks
let minuten = 0
let uren = 12
input.onButtonPressed(Button.A, function () {
    basic.showString("" + uren + ":" + minuten)
})
input.onButtonPressed(Button.B, function () {
    uren += 1
    if (uren == 24) {
        uren = 0
    }
    basic.showNumber(uren)
})
loops.everyInterval(60000, function () {
    minuten += 1
    if (minuten == 60) {
        minuten = 0
        uren += 1
    }
    if (uren == 24) {
        uren = 0
    }
})
```

## Knop A+B

Klik met de **rechtermuisknop** op ``||input:wanneer knop B wordt ingedrukt||`` en kies **Dupliceren**. Klik in de kopie op **B** en kies **A+B**.

```blocks
let minuten = 0
let uren = 12
input.onButtonPressed(Button.A, function () {
    basic.showString("" + uren + ":" + minuten)
})
input.onButtonPressed(Button.B, function () {
    uren += 1
    if (uren == 24) {
        uren = 0
    }
    basic.showNumber(uren)
})
input.onButtonPressed(Button.AB, function () {
    uren += 1
    if (uren == 24) {
        uren = 0
    }
    basic.showNumber(uren)
})
loops.everyInterval(60000, function () {
    minuten += 1
    if (minuten == 60) {
        minuten = 0
        uren += 1
    }
    if (uren == 24) {
        uren = 0
    }
})
```

## Minuten in plaats van uren

Klik in het **A+B**-blok **vier keer** op **uren** en kies **minuten**. Verander **24** in **60**.

```blocks
let minuten = 0
let uren = 12
input.onButtonPressed(Button.A, function () {
    basic.showString("" + uren + ":" + minuten)
})
input.onButtonPressed(Button.B, function () {
    uren += 1
    if (uren == 24) {
        uren = 0
    }
    basic.showNumber(uren)
})
input.onButtonPressed(Button.AB, function () {
    minuten += 1
    if (minuten == 60) {
        minuten = 0
    }
    basic.showNumber(minuten)
})
loops.everyInterval(60000, function () {
    minuten += 1
    if (minuten == 60) {
        minuten = 0
        uren += 1
    }
    if (uren == 24) {
        uren = 0
    }
})
```

**Wat staat er nu?** _Bij A+B: één minuut erbij. Is het 60? Dan weer 0._

## Probeer het

Klik op het scherm een paar keer op **B**: gaan de uren omhoog? Klik dan een paar keer op **A+B** voor de minuten.

Klik daarna op **A**. Zie je jouw tijd? ⌚

## 💡 Waarom loopt mijn horloge uit? @showdialog

De tikker in je micro:bit is goed, maar **niet perfect**. Na een dag kan je horloge een paar seconden of zelfs een minuut **voor** of **achter** lopen. Dat heet **uitlopen**.

Haal je het batterijpakje eraf? Dan **vergeet** de micro:bit de tijd. De doosjes **uren** en **minuten** worden leeg, en hij begint weer om 12:00.

Een echt horloge heeft daarom altijd een batterijtje dat **nooit** uitgaat. En een telefoon vraagt de tijd steeds op aan het **internet**. Daar staan superprecieze **atoomklokken**.

**Wat:** Nu maak je het bandje.

**Waarom:** Dan kun je je horloge echt dragen.

**Nodig:** Een strook karton, duct tape, een schaar, twee elastiekjes en het batterijpakje.

## Bouwen: de strook

Knip een strook stevig karton, **zo breed als de micro:bit hoog is** (ongeveer 4 cm). Hij moet zo lang zijn dat hij **om je pols** past, plus 3 vingers extra.

![Een bandje van karton met de micro:bit erop, en aan de achterkant het batterijpakje](https://uitvindlab.nl/microbit/img/horloge-bandje.png)

**Tip:** Buig het karton een paar keer, dan wordt het soepel en rond.

## Bouwen: stevig maken

Plak de hele strook aan **beide kanten** in met duct tape. Zo wordt hij sterk en kan hij tegen een spatje water.

## Bouwen: de micro:bit erop

Maak twee **rolletjes tape** met de plakkant naar buiten. Plak ze op de **achterkant** van de micro:bit. Druk hem in het **midden** van de strook, met het scherm naar boven.

Zo zit er geen tape over de knoppen **A** en **B** en over het scherm. Die moet je nog kunnen gebruiken!

## Bouwen: het batterijpakje

Draai de strook om. Plak het **batterijpakje** aan de **achterkant**, achter de micro:bit. Doe er twee elastiekjes omheen, dan zit hij extra vast.

Steek het stekkertje van het batterijpakje in de micro:bit. Het snoertje gaat over de **bovenrand**.

## Bouwen: om je pols

Leg het bandje om je pols. Plak de uiteinden aan elkaar met een stuk tape, of maak een **lus** van tape die je open en dicht kunt doen.

Niet te strak! Er moet nog een vinger tussen je pols en het bandje passen.

**Let op:** Doe het horloge af als je gaat slapen of zwemmen. Wordt het batterijpakje warm? Haal de batterijen er dan meteen uit.

## Op je echte micro:bit

Haal het batterijpakje even los. Sluit je micro:bit aan met de **USB-kabel** en klik op ``|Downloaden|``. Steek daarna het batterijpakje er weer in.

![De paarse knop Downloaden linksonder](https://uitvindlab.nl/microbit/img/downloaden.png)

## Zet je horloge gelijk

Kijk op een klok in huis hoe laat het is. Druk op **B** tot het uur klopt, en op **A+B** tot de minuten kloppen.

**Tip:** Zet hem gelijk precies **op het moment** dat de minuut verspringt. Dan loopt hij zo gelijk mogelijk.

## Hoe goed is je horloge?

Druk op **A** en vergelijk je horloge met de klok in huis. Doe dat na een uur nog eens, en morgen weer.

Loopt hij voor of achter? Hoeveel? Schrijf het op! 📝

## Klaar! @showdialog

Wauw! Je hebt een **echt horloge** gemaakt en je draagt het om je pols. Je weet nu hoe een klok tikjes telt. 🌟

🔑 **Geheime code: TIKTAK**. Typ hem op de lessenpagina bij deze les. Dan krijgt de les een vinkje en verdien je badges!

**Uitdagingen:**

1. Laat bij het opstarten een **klokje** of een **hart** zien, zodat je weet dat je horloge aan staat.
2. Maak een **nulletje**: laat **12:05** zien in plaats van **12:5**. Tip: gebruik ``||logic:als dan anders||`` met **minuten < 10**, en zet bij **dan** een **:0** in het middelste vakje.
3. Lastig: loopt je horloge een minuut **achter** per dag? Maak het getal **60000** een heel klein beetje **kleiner**, bijvoorbeeld **59960**. Test of hij nu beter gelijk loopt.
