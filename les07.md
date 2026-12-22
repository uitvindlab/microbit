# Les 7: Vang de diamant

## Welkom! @showdialog

Nu maak je een echt **spel**! 🎮

Bovenaan valt een **diamant** naar beneden. Jij staat onderaan en loopt met knop **A** naar links en met knop **B** naar rechts.

Vang de diamant! Valt hij op de grond, dan ben je af.

Dit is een grote les met veel kleine stapjes. Neem je tijd, je kunt het! 💪

## 💡 Wat is een figuurtje? @showdialog

In Minecraft heb je een **poppetje** dat rondloopt. Op de micro:bit heet zo'n poppetje een **figuurtje**. 🧍

Een figuurtje is **één lampje** dat kan bewegen. Het weet altijd **waar het staat**.

In ons spel zijn er twee figuurtjes: **jij** (de speler) en de **diamant**.

**Wat:** Nu maak je jouw eigen figuurtje: de speler.

**Waarom:** Zonder speler kun je geen diamant vangen.

## Een variabele voor jou

Klik op ``||variables:Variabelen||`` en dan op **Maak een variabele...** Noem hem **speler** en klik op **Ok**.

```blocks
let speler = 0
```

**Weet je nog?** Een variabele is een doosje met een naam erop. In dit doosje stoppen we straks jouw figuurtje.

## Het doosje vullen

Sleep ``||variables:stel speler in op 0||`` in ``||basic:bij opstarten||``.

```blocks
let speler = 0
```

**Waarom bij opstarten?** Je figuurtje moet er **één keer** komen, als het spel begint.

## Maak je figuurtje

Klik op **Geavanceerd** en dan op ``||game:Spel||``. Sleep ``||game:maak figuurtje op x: 2 y: 2||`` op de **0**.

```blocks
let speler = game.createSprite(2, 2)
```

**Wat doet dit blokje?** Het zet een figuurtje op de lampjes, precies **in het midden**.

## 💡 Waar staat iets? @showdialog

Elk lampje heeft een **adres** van twee getallen: **x** en **y**. 🗺️

**x** zegt hoe ver naar **rechts**: links is **0**, rechts is **4**.

**y** zegt hoe ver naar **beneden**: de bovenste rij is **0**, de onderste rij is **4**.

Dus **x: 2 y: 2** is het middelste lampje. En **x: 0 y: 0**? Dat is het lampje **linksboven**!

## Naar de onderste rij

Klik op de **y** in het blokje en typ **4**.

```blocks
let speler = game.createSprite(2, 4)
```

**Waarom 4?** De onderste rij is **y: 4**. Daar sta jij, op de grond.

## Waar sta je?

Kijk naar de micro:bit op het scherm. Zie je **één lampje** in het midden van de **onderste rij**? Dat ben jij! 🙋

## 🧩 Nu: lopen met A en B @showdialog

**Wat:** Met knop A loop je naar links en met knop B naar rechts.

**Waarom:** Je moet onder de diamant kunnen komen om hem te vangen.

## Knop A

Sleep ``||input:wanneer knop A wordt ingedrukt||`` uit ``||input:Invoer||`` naar het werkveld.

```blocks
let speler = game.createSprite(2, 4)
input.onButtonPressed(Button.A, function () {
})
```

## Een stapje zetten

Sleep ``||game:verander x met 1||`` uit ``||game:Spel||`` in het knop-A-blok.

```blocks
let speler = game.createSprite(2, 4)
input.onButtonPressed(Button.A, function () {
    speler.change(LedSpriteProperty.X, 1)
})
```

**Let op:** staat er niet **speler** voor in het blokje? Klik dan op het pijltje en kies **speler**.

## Naar links

Klik op de **1** en typ **-1** (een min-streepje en een 1). ⬅️

```blocks
let speler = game.createSprite(2, 4)
input.onButtonPressed(Button.A, function () {
    speler.change(LedSpriteProperty.X, -1)
})
```

**Waarom -1?** Bij **x** betekent **erbij** een stapje naar **rechts**. **Eraf** is een stapje naar **links**.

## Knop B

Sleep nog een ``||input:wanneer knop A wordt ingedrukt||`` naar het werkveld. Klik op het pijltje en kies **B**.

```blocks
let speler = game.createSprite(2, 4)
input.onButtonPressed(Button.A, function () {
    speler.change(LedSpriteProperty.X, -1)
})
input.onButtonPressed(Button.B, function () {
})
```

**Tip:** het blok is eerst **grijs**. Dat komt omdat er al een blok voor knop A is. Kies **B** en hij doet weer mee.

## Naar rechts

Sleep ``||game:verander x met 1||`` in het knop-B-blok. Laat de **1** zo staan. ➡️

```blocks
let speler = game.createSprite(2, 4)
input.onButtonPressed(Button.A, function () {
    speler.change(LedSpriteProperty.X, -1)
})
input.onButtonPressed(Button.B, function () {
    speler.change(LedSpriteProperty.X, 1)
})
```

## Loop rond

Klik op de micro:bit op het scherm op knop **A** en knop **B**. Loopt je lampje naar links en naar rechts? 🏃

Probeer ook van het scherm af te lopen. Dat lukt niet: een figuurtje blijft altijd **binnen de rand**.

## 🧩 Nu: een diamant bovenaan @showdialog

**Wat:** Je maakt een tweede figuurtje: de diamant, op de bovenste rij.

**Waarom:** Van daar valt hij straks naar beneden.

## Een variabele voor de diamant

Maak nog een variabele en noem hem **diamant**. 💎

```blocks
let speler = game.createSprite(2, 4)
let diamant = 0
input.onButtonPressed(Button.A, function () {
    speler.change(LedSpriteProperty.X, -1)
})
input.onButtonPressed(Button.B, function () {
    speler.change(LedSpriteProperty.X, 1)
})
```

## Het doosje van de diamant

Sleep ``||variables:stel diamant in op 0||`` in ``||basic:bij opstarten||``, **onder** het blok van de speler.

```blocks
let speler = game.createSprite(2, 4)
let diamant = 0
input.onButtonPressed(Button.A, function () {
    speler.change(LedSpriteProperty.X, -1)
})
input.onButtonPressed(Button.B, function () {
    speler.change(LedSpriteProperty.X, 1)
})
```

**Let op:** staat er **speler** in het nieuwe blok? Klik op het pijltje en kies **diamant**.

## Maak de diamant

Sleep ``||game:maak figuurtje op x: 2 y: 2||`` op de **0** van de diamant.

```blocks
let speler = game.createSprite(2, 4)
let diamant = game.createSprite(2, 2)
input.onButtonPressed(Button.A, function () {
    speler.change(LedSpriteProperty.X, -1)
})
input.onButtonPressed(Button.B, function () {
    speler.change(LedSpriteProperty.X, 1)
})
```

## Helemaal bovenaan

Klik bij de diamant op de **y** en typ **0**.

```blocks
let speler = game.createSprite(2, 4)
let diamant = game.createSprite(2, 0)
input.onButtonPressed(Button.A, function () {
    speler.change(LedSpriteProperty.X, -1)
})
input.onButtonPressed(Button.B, function () {
    speler.change(LedSpriteProperty.X, 1)
})
```

**Waarom 0?** De bovenste rij is **y: 0**. Daar begint de diamant, hoog in de lucht.

## 🧩 Nu: een verrassingsplek @showdialog

**Wat:** De micro:bit kiest zelf boven welk lampje de diamant begint.

**Waarom:** Als je al weet waar hij komt, is het spel te makkelijk.

## Een verrassingsplek

Klik op ``||math:Rekenen||`` en sleep ``||math:kies willekeurig 0 tot 10||`` op de **x** van de diamant.

```blocks
let speler = game.createSprite(2, 4)
let diamant = game.createSprite(randint(0, 10), 0)
input.onButtonPressed(Button.A, function () {
    speler.change(LedSpriteProperty.X, -1)
})
input.onButtonPressed(Button.B, function () {
    speler.change(LedSpriteProperty.X, 1)
})
```

**Weet je nog?** Dit blokje kent je van de dobbelsteen. Het kiest zelf een getal, en jij weet niet welk. 🎲

## Niet verder dan 4

Klik op de **10** en typ **4**.

```blocks
let speler = game.createSprite(2, 4)
let diamant = game.createSprite(randint(0, 4), 0)
input.onButtonPressed(Button.A, function () {
    speler.change(LedSpriteProperty.X, -1)
})
input.onButtonPressed(Button.B, function () {
    speler.change(LedSpriteProperty.X, 1)
})
```

**Waarom 4?** Het scherm gaat maar van **x: 0** tot **x: 4**. Een diamant op plek 10 zou je nooit kunnen vangen!

## Waar is de diamant?

Kijk op de **bovenste rij**: daar is je diamant. 💎

Klik een paar keer op het **pijltje in een rondje** onder de micro:bit. Begint de diamant steeds op een andere plek?

## 💡 De motor van je spel @showdialog

Elk spel heeft een **motor**: iets dat steeds opnieuw draait en het spel laat bewegen. ⚙️

Bij ons is dat het blok ``||basic:de hele tijd||``.

Daarin laten we de diamant **één stapje vallen**, en dan nog een, en nog een... Net als een tekenfilm die uit heel veel plaatjes bestaat.

**Wat:** Nu laat je de diamant in **de hele tijd** naar beneden vallen.

**Waarom:** Een diamant die blijft hangen, hoef je niet te vangen.

## Laat hem vallen

Sleep ``||game:verander x met 1||`` in ``||basic:de hele tijd||``. Kies met het pijltje **diamant**.

```blocks
let speler = game.createSprite(2, 4)
let diamant = game.createSprite(randint(0, 4), 0)
input.onButtonPressed(Button.A, function () {
    speler.change(LedSpriteProperty.X, -1)
})
input.onButtonPressed(Button.B, function () {
    speler.change(LedSpriteProperty.X, 1)
})
basic.forever(function () {
    diamant.change(LedSpriteProperty.X, 1)
})
```

## Naar beneden, niet opzij

Klik in dat blokje op het pijltje bij **x** en kies **y**. ⬇️

```blocks
let speler = game.createSprite(2, 4)
let diamant = game.createSprite(randint(0, 4), 0)
input.onButtonPressed(Button.A, function () {
    speler.change(LedSpriteProperty.X, -1)
})
input.onButtonPressed(Button.B, function () {
    speler.change(LedSpriteProperty.X, 1)
})
basic.forever(function () {
    diamant.change(LedSpriteProperty.Y, 1)
})
```

**Waarom y?** **x** is opzij, **y** is omhoog en omlaag. Er **1 bij** is één rij **naar beneden**.

## Kijk eens

Kijk naar de micro:bit op het scherm. Wat doet de diamant?

Zoef! Hij ligt **meteen** onderaan. Veel te snel om te vangen! 😅 Dat lossen we op.

## 🧩 Nu: rustig vallen @showdialog

**Wat:** Je laat de micro:bit even wachten voor elke stap van de diamant.

**Waarom:** Anders valt hij te snel om te vangen.

## Even wachten

Sleep ``||basic:pauzeer (ms) 100||`` uit ``||basic:Basis||`` in ``||basic:de hele tijd||``, **boven** het blok van de diamant.

```blocks
let speler = game.createSprite(2, 4)
let diamant = game.createSprite(randint(0, 4), 0)
input.onButtonPressed(Button.A, function () {
    speler.change(LedSpriteProperty.X, -1)
})
input.onButtonPressed(Button.B, function () {
    speler.change(LedSpriteProperty.X, 1)
})
basic.forever(function () {
    basic.pause(100)
    diamant.change(LedSpriteProperty.Y, 1)
})
```

**Wat doet dit blokje?** De micro:bit wacht even voordat de diamant valt. **ms** betekent milliseconden: **1000 ms** is één seconde.

## Een halve seconde

Klik op de **100** en typ **500**.

```blocks
let speler = game.createSprite(2, 4)
let diamant = game.createSprite(randint(0, 4), 0)
input.onButtonPressed(Button.A, function () {
    speler.change(LedSpriteProperty.X, -1)
})
input.onButtonPressed(Button.B, function () {
    speler.change(LedSpriteProperty.X, 1)
})
basic.forever(function () {
    basic.pause(500)
    diamant.change(LedSpriteProperty.Y, 1)
})
```

**500 ms** is een **halve seconde**. Nu zakt de diamant elke halve seconde één rij.

## Valt hij rustig?

Klik op het **pijltje in een rondje**. Valt de diamant nu rustig naar beneden? 💎

Hij blijft onderaan liggen, ook als je hem vangt. De micro:bit weet nog niet wat **vangen** is. Dat leer je hem nu!

## Goed bezig! @showdialog

Je bent al een flink eind op weg! 💪

Even pauze nodig? Dat mag. MakeCode bewaart je werk. Wil je later verder? Open MakeCode en klik bij **Mijn projecten** op dit project. Dan ga je verder waar je was.

**Wat:** Nu laat je de micro:bit kijken of je de diamant vangt, en krijg je een punt.

**Waarom:** Een spel zonder punten is maar half zo spannend.

## Een vraag stellen

Klik op ``||logic:Logisch||`` en sleep ``||logic:als dan||`` in ``||basic:de hele tijd||``, **onder** het blok van de diamant.

```blocks
let speler = game.createSprite(2, 4)
let diamant = game.createSprite(randint(0, 4), 0)
input.onButtonPressed(Button.A, function () {
    speler.change(LedSpriteProperty.X, -1)
})
input.onButtonPressed(Button.B, function () {
    speler.change(LedSpriteProperty.X, 1)
})
basic.forever(function () {
    basic.pause(500)
    diamant.change(LedSpriteProperty.Y, 1)
    if (true) {
    }
})
```

**Weet je nog?** Bij ``||logic:als||`` stelt de micro:bit een vraag. Is het antwoord **ja**, dan doet hij wat erin staat.

## Gevangen?

Sleep ``||game:raakt aan?||`` uit ``||game:Spel||`` op **waar**. Kies met de pijltjes: **diamant** raakt **speler** aan?

```blocks
let speler = game.createSprite(2, 4)
let diamant = game.createSprite(randint(0, 4), 0)
input.onButtonPressed(Button.A, function () {
    speler.change(LedSpriteProperty.X, -1)
})
input.onButtonPressed(Button.B, function () {
    speler.change(LedSpriteProperty.X, 1)
})
basic.forever(function () {
    basic.pause(500)
    diamant.change(LedSpriteProperty.Y, 1)
    if (diamant.isTouching(speler)) {
    }
})
```

**Wat doet dit blokje?** Het kijkt of de diamant en jij op **hetzelfde lampje** staan. Dan heb je hem gevangen!

## Een punt erbij

Sleep ``||game:score met 1 wijzigen||`` uit ``||game:Spel||`` in het ``||logic:als||`` blok.

```blocks
let speler = game.createSprite(2, 4)
let diamant = game.createSprite(randint(0, 4), 0)
input.onButtonPressed(Button.A, function () {
    speler.change(LedSpriteProperty.X, -1)
})
input.onButtonPressed(Button.B, function () {
    speler.change(LedSpriteProperty.X, 1)
})
basic.forever(function () {
    basic.pause(500)
    diamant.change(LedSpriteProperty.Y, 1)
    if (diamant.isTouching(speler)) {
        game.addScore(1)
    }
})
```

**Wat doet dit blokje?** De **score** telt je punten. Elke gevangen diamant is **1 punt** erbij. 🏆

## 🧩 Nu: weer naar boven @showdialog

**Wat:** Een gevangen diamant springt terug naar de bovenste rij.

**Waarom:** Dan kan hij opnieuw vallen en speel je verder.

## Terug naar boven

Sleep ``||game:stel x in op 0||`` onder het score-blok. Kies met het pijltje **diamant**.

```blocks
let speler = game.createSprite(2, 4)
let diamant = game.createSprite(randint(0, 4), 0)
input.onButtonPressed(Button.A, function () {
    speler.change(LedSpriteProperty.X, -1)
})
input.onButtonPressed(Button.B, function () {
    speler.change(LedSpriteProperty.X, 1)
})
basic.forever(function () {
    basic.pause(500)
    diamant.change(LedSpriteProperty.Y, 1)
    if (diamant.isTouching(speler)) {
        game.addScore(1)
        diamant.set(LedSpriteProperty.X, 0)
    }
})
```

## Kies y

Klik in dat blokje op het pijltje bij **x** en kies **y**.

```blocks
let speler = game.createSprite(2, 4)
let diamant = game.createSprite(randint(0, 4), 0)
input.onButtonPressed(Button.A, function () {
    speler.change(LedSpriteProperty.X, -1)
})
input.onButtonPressed(Button.B, function () {
    speler.change(LedSpriteProperty.X, 1)
})
basic.forever(function () {
    basic.pause(500)
    diamant.change(LedSpriteProperty.Y, 1)
    if (diamant.isTouching(speler)) {
        game.addScore(1)
        diamant.set(LedSpriteProperty.Y, 0)
    }
})
```

**Wat staat er nu?** _Zet de diamant op y: 0._ Dat is de bovenste rij: de diamant begint weer hoog in de lucht.

## Vang hem!

Klik op het **pijltje in een rondje**. Loop met **A** en **B** onder de diamant. 🏃

Vang je hem? Dan springt hij weer naar boven! Maar valt hij steeds in **dezelfde rij**? Dat is wel erg makkelijk...

## 🧩 Nu: steeds een andere plek @showdialog

**Wat:** Elke nieuwe diamant begint op een verrassingsplek.

**Waarom:** Zo moet je steeds goed opletten waar hij valt.

## Een nieuwe plek

Sleep nog een ``||game:stel x in op 0||`` eronder. Kies met het pijltje **diamant** en laat **x** staan.

```blocks
let speler = game.createSprite(2, 4)
let diamant = game.createSprite(randint(0, 4), 0)
input.onButtonPressed(Button.A, function () {
    speler.change(LedSpriteProperty.X, -1)
})
input.onButtonPressed(Button.B, function () {
    speler.change(LedSpriteProperty.X, 1)
})
basic.forever(function () {
    basic.pause(500)
    diamant.change(LedSpriteProperty.Y, 1)
    if (diamant.isTouching(speler)) {
        game.addScore(1)
        diamant.set(LedSpriteProperty.Y, 0)
        diamant.set(LedSpriteProperty.X, 0)
    }
})
```

**Wat doet dit blokje?** Het schuift de diamant **opzij**. Nu altijd naar plek **0**, maar dat maken we zo spannender.

## Een verrassingsplek

Sleep ``||math:kies willekeurig 0 tot 10||`` uit ``||math:Rekenen||`` op de **0** in dat blok.

```blocks
let speler = game.createSprite(2, 4)
let diamant = game.createSprite(randint(0, 4), 0)
input.onButtonPressed(Button.A, function () {
    speler.change(LedSpriteProperty.X, -1)
})
input.onButtonPressed(Button.B, function () {
    speler.change(LedSpriteProperty.X, 1)
})
basic.forever(function () {
    basic.pause(500)
    diamant.change(LedSpriteProperty.Y, 1)
    if (diamant.isTouching(speler)) {
        game.addScore(1)
        diamant.set(LedSpriteProperty.Y, 0)
        diamant.set(LedSpriteProperty.X, randint(0, 10))
    }
})
```

## Weer niet verder dan 4

Klik op de **10** en typ **4**.

```blocks
let speler = game.createSprite(2, 4)
let diamant = game.createSprite(randint(0, 4), 0)
input.onButtonPressed(Button.A, function () {
    speler.change(LedSpriteProperty.X, -1)
})
input.onButtonPressed(Button.B, function () {
    speler.change(LedSpriteProperty.X, 1)
})
basic.forever(function () {
    basic.pause(500)
    diamant.change(LedSpriteProperty.Y, 1)
    if (diamant.isTouching(speler)) {
        game.addScore(1)
        diamant.set(LedSpriteProperty.Y, 0)
        diamant.set(LedSpriteProperty.X, randint(0, 4))
    }
})
```

Net als bij het begin: het scherm gaat maar tot **x: 4**.

## Overal diamanten

Vang een paar diamanten. Valt de volgende steeds op een **andere plek**? 💎

Mis je er een, dan blijft hij gewoon liggen. Daar maken we nu het **af** van.

## 🧩 Nu: ligt hij op de grond? @showdialog

**Wat:** De micro:bit kijkt of de diamant in de onderste rij ligt.

**Waarom:** Dan weet hij dat je de diamant gemist hebt.

## Nog een vraag

Sleep nog een ``||logic:als dan||`` in ``||basic:de hele tijd||``, **onder** het eerste ``||logic:als||`` blok (niet erin!).

```blocks
let speler = game.createSprite(2, 4)
let diamant = game.createSprite(randint(0, 4), 0)
input.onButtonPressed(Button.A, function () {
    speler.change(LedSpriteProperty.X, -1)
})
input.onButtonPressed(Button.B, function () {
    speler.change(LedSpriteProperty.X, 1)
})
basic.forever(function () {
    basic.pause(500)
    diamant.change(LedSpriteProperty.Y, 1)
    if (diamant.isTouching(speler)) {
        game.addScore(1)
        diamant.set(LedSpriteProperty.Y, 0)
        diamant.set(LedSpriteProperty.X, randint(0, 4))
    }
    if (true) {
    }
})
```

**Wat gaan we vragen?** _Ligt de diamant op de grond?_ Dan heb je hem gemist.

## Is het gelijk?

Sleep ``||logic:0 = 0||`` uit ``||logic:Logisch||`` op **waar** in het nieuwe blok.

```blocks
let speler = game.createSprite(2, 4)
let diamant = game.createSprite(randint(0, 4), 0)
input.onButtonPressed(Button.A, function () {
    speler.change(LedSpriteProperty.X, -1)
})
input.onButtonPressed(Button.B, function () {
    speler.change(LedSpriteProperty.X, 1)
})
basic.forever(function () {
    basic.pause(500)
    diamant.change(LedSpriteProperty.Y, 1)
    if (diamant.isTouching(speler)) {
        game.addScore(1)
        diamant.set(LedSpriteProperty.Y, 0)
        diamant.set(LedSpriteProperty.X, randint(0, 4))
    }
    if (0 == 0) {
    }
})
```

**Wat doet dit blokje?** Het vraagt: zijn de twee getallen **hetzelfde**?

## Waar is de diamant?

Sleep het ronde blokje ``||game:x||`` uit ``||game:Spel||`` op de **eerste 0**. Kies met het pijltje **diamant**.

```blocks
let speler = game.createSprite(2, 4)
let diamant = game.createSprite(randint(0, 4), 0)
input.onButtonPressed(Button.A, function () {
    speler.change(LedSpriteProperty.X, -1)
})
input.onButtonPressed(Button.B, function () {
    speler.change(LedSpriteProperty.X, 1)
})
basic.forever(function () {
    basic.pause(500)
    diamant.change(LedSpriteProperty.Y, 1)
    if (diamant.isTouching(speler)) {
        game.addScore(1)
        diamant.set(LedSpriteProperty.Y, 0)
        diamant.set(LedSpriteProperty.X, randint(0, 4))
    }
    if (diamant.get(LedSpriteProperty.X) == 0) {
    }
})
```

**Wat doet dit blokje?** Het vertelt **waar** de diamant nu staat.

## Hoe hoog?

Klik in dat ronde blokje op het pijltje bij **x** en kies **y**.

```blocks
let speler = game.createSprite(2, 4)
let diamant = game.createSprite(randint(0, 4), 0)
input.onButtonPressed(Button.A, function () {
    speler.change(LedSpriteProperty.X, -1)
})
input.onButtonPressed(Button.B, function () {
    speler.change(LedSpriteProperty.X, 1)
})
basic.forever(function () {
    basic.pause(500)
    diamant.change(LedSpriteProperty.Y, 1)
    if (diamant.isTouching(speler)) {
        game.addScore(1)
        diamant.set(LedSpriteProperty.Y, 0)
        diamant.set(LedSpriteProperty.X, randint(0, 4))
    }
    if (diamant.get(LedSpriteProperty.Y) == 0) {
    }
})
```

Nu weet je in welke **rij** de diamant is.

## De grond

Klik op de **tweede 0** en typ **4**.

```blocks
let speler = game.createSprite(2, 4)
let diamant = game.createSprite(randint(0, 4), 0)
input.onButtonPressed(Button.A, function () {
    speler.change(LedSpriteProperty.X, -1)
})
input.onButtonPressed(Button.B, function () {
    speler.change(LedSpriteProperty.X, 1)
})
basic.forever(function () {
    basic.pause(500)
    diamant.change(LedSpriteProperty.Y, 1)
    if (diamant.isTouching(speler)) {
        game.addScore(1)
        diamant.set(LedSpriteProperty.Y, 0)
        diamant.set(LedSpriteProperty.X, randint(0, 4))
    }
    if (diamant.get(LedSpriteProperty.Y) == 4) {
    }
})
```

**Wat staat er nu?** _Als de diamant in rij 4 is._ Rij 4 is de **grond**. Had je hem gevangen, dan stond hij allang weer bovenaan.

## 🧩 Nu: game over @showdialog

**Wat:** Mis je een diamant, dan ben je af en zie je je score.

**Waarom:** Een spel moet ook kunnen eindigen, anders valt er niks te winnen.

## Af!

Sleep ``||game:je bent af||`` uit ``||game:Spel||`` in het nieuwe ``||logic:als||`` blok. 💀

```blocks
let speler = game.createSprite(2, 4)
let diamant = game.createSprite(randint(0, 4), 0)
input.onButtonPressed(Button.A, function () {
    speler.change(LedSpriteProperty.X, -1)
})
input.onButtonPressed(Button.B, function () {
    speler.change(LedSpriteProperty.X, 1)
})
basic.forever(function () {
    basic.pause(500)
    diamant.change(LedSpriteProperty.Y, 1)
    if (diamant.isTouching(speler)) {
        game.addScore(1)
        diamant.set(LedSpriteProperty.Y, 0)
        diamant.set(LedSpriteProperty.X, randint(0, 4))
    }
    if (diamant.get(LedSpriteProperty.Y) == 4) {
        game.gameOver()
    }
})
```

**Wat doet dit blokje?** Het spel stopt. De micro:bit laat **GAME OVER** zien en daarna je **score**.

## Speel!

Klik op het **pijltje in een rondje** en speel met knop **A** en **B**. 🎮

Hoeveel diamanten vang jij? Als je af bent, zie je je **score**. 🏆

## Op je echte micro:bit

Sluit je micro:bit met de **USB-kabel** aan en klik op de paarse knop ``|Downloaden|``.

![De paarse knop Downloaden linksonder](https://uitvindlab.nl/microbit/img/downloaden.png)

## Wie wint?

Speel het spel op je echte micro:bit. Opnieuw beginnen? Druk op het **knopje op de achterkant** (naast de USB-stekker).

Laat iemand anders ook spelen. Wie haalt de hoogste score? 🎉

## Klaar! @showdialog

Je hebt je **eigen spel** gemaakt! 🌟 Je weet nu wat een **figuurtje** is en hoe **x** en **y** werken.

🔑 **Geheime code: VANGER**. Typ hem op de lessenpagina bij deze les. Dan krijgt de les een vinkje en verdien je badges!

**Uitdagingen:**

1. Maak het spel **sneller**: maak de **500** kleiner. Durf je **200**? 😱
2. Zet ``||basic:toon pictogram||`` met het **doodshoofd** vóór ``||game:je bent af||``, zodat je ziet dat je af bent.
3. Laat het spel steeds **sneller** gaan: maak een variabele **wachttijd** van 500, gebruik die in ``||basic:pauzeer||`` en haal er bij elke gevangen diamant **20** van af.
