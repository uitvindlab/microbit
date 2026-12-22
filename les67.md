# Les 67: Fladdervogel

## Welkom! @showdialog

Je maakt je eigen **vliegspel**! Een klein vogeltje van één lampje fladdert door een rij **muren**. 🐦

Druk op **A** en het vogeltje fladdert omhoog. Druk je niet, dan **valt** het naar beneden. Van rechts komen muren met een **gat** erin. Vlieg door het gat en je krijgt een **punt**. Raak je een muur? Dan ben je af!

**Dit heb je nodig:** je micro:bit en de USB-kabel. Met een **batterijpakje** kun je overal spelen.

## 💡 Wat is een figuurtje? @showdialog

In een spel heb je dingen die bewegen: een vogeltje, een muur. Op de micro:bit heet zo'n ding een **figuurtje**. Het is één lampje dat zelf **onthoudt** waar het staat.

De plek zeg je met twee getallen, net als bij **zeeslag**:
- **x**: hoe ver naar **rechts**, van 0 tot 4
- **y**: hoe ver naar **beneden**, van 0 tot 4

Het vogeltje zet je op **x 1, y 2**: links, in het midden.

**Wat:** Je maakt een doosje **vogel** met een figuurtje erin. **Waarom:** Zonder vogel valt er niks te fladderen.

## Een doosje vogel

Klik op ``||variables:Variabelen||`` en dan op **Maak een variabele...** Typ **vogel** en klik op **Ok**. Sleep ``||variables:stel vogel in op 0||`` in ``||basic:bij opstarten||``.

```blocks
let vogel = 0
```

**Weet je nog?** Een variabele is een doosje met een naam erop. In dit doosje stop je zo je vogeltje.

## Het vogeltje

Klik op **Geavanceerd** en dan op ``||game:Spel||``. Sleep ``||game:maak figuurtje op x: 2 y: 2||`` op de **0**.

```blocks
let vogel = game.createSprite(2, 2)
```

## Naar links

Verander de **x** in een **1**.

```blocks
let vogel = game.createSprite(1, 2)
```

**Kijk eens:** brandt er op de micro:bit op het scherm een lampje links in het midden? Dat is je vogeltje! Links heb je veel ruimte om de muren aan te zien komen. 👀

## 🧩 Nu: Fladderen met A @showdialog

**Wat:** Druk je op **A**, dan gaat het vogeltje één lampje **omhoog**.

**Waarom:** Zo houd je het vogeltje in de lucht, net als een echte vogel met zijn vleugels.

## Knop A

Klik op ``||input:Invoer||`` en sleep ``||input:wanneer knop A wordt ingedrukt||`` naar het werkveld.

```blocks
let vogel = game.createSprite(1, 2)
input.onButtonPressed(Button.A, function () {
})
```

## Bewegen

Klik op ``||game:Spel||`` en sleep ``||game:verander x met 1||`` in het knop-A-blok. Kies met het pijltje **vogel**, als dat er nog niet staat.

```blocks
let vogel = game.createSprite(1, 2)
input.onButtonPressed(Button.A, function () {
    vogel.change(LedSpriteProperty.X, 1)
})
```

## Omhoog, niet opzij

Klik in dat blokje op het pijltje bij **x** en kies **y**.

```blocks
let vogel = game.createSprite(1, 2)
input.onButtonPressed(Button.A, function () {
    vogel.change(LedSpriteProperty.Y, 1)
})
```

## Min 1

Verander de **1** in **-1**. Vergeet het **minteken** niet!

```blocks
let vogel = game.createSprite(1, 2)
input.onButtonPressed(Button.A, function () {
    vogel.change(LedSpriteProperty.Y, -1)
})
```

**Waarom min?** **y** telt van boven naar beneden. Er **1 af** is dus één lampje **omhoog**. ⬆️

## Probeer het

Klik een paar keer op **A** op de micro:bit op het scherm. Gaat het vogeltje omhoog?

Bovenaan blijft het hangen. Maar het valt nog niet terug... Dat komt nu!

## 💡 Zwaartekracht en vliegen @showdialog

De aarde **trekt** alles naar beneden. Dat heet **zwaartekracht**. Laat je een bal los, dan valt hij. 🌍

Een vogel duwt met zijn vleugels de **lucht omlaag**. De lucht duwt de vogel dan **omhoog**, net als jij in het zwembad het water wegduwt. Stopt de vogel met fladderen? Dan valt hij.

In jouw spel doe je hetzelfde: elke halve seconde valt het vogeltje één lampje. Met **A** duw je het weer omhoog.

## 💡 De spel-lus @showdialog

Elk spel heeft een **hartslag**. Bij elke tik beweegt alles één stapje: het vogeltje valt, de muren schuiven op. Dan wacht het spel even, en dan komt de volgende tik. 💓

Net als een **flipboekje**: elke bladzijde is net iets anders. Blader je snel, dan lijkt het te bewegen.

Die hartslag bouw je in ``||basic:de hele tijd||``. Eerst **wachten**, dan **bewegen**.

**Wat:** Je laat het vogeltje elke halve seconde vallen. **Waarom:** Zonder vallen is er niks aan.

## Even wachten

Sleep ``||basic:pauzeer (ms) 100||`` uit ``||basic:Basis||`` in ``||basic:de hele tijd||``.

```blocks
let vogel = game.createSprite(1, 2)
input.onButtonPressed(Button.A, function () {
    vogel.change(LedSpriteProperty.Y, -1)
})
basic.forever(function () {
    basic.pause(100)
})
```

## Een halve seconde

Klik op de **100** en typ **500**.

```blocks
let vogel = game.createSprite(1, 2)
input.onButtonPressed(Button.A, function () {
    vogel.change(LedSpriteProperty.Y, -1)
})
basic.forever(function () {
    basic.pause(500)
})
```

**500 ms** is een **halve seconde**. Dat is één tik van je spel.

## Vallen

Sleep ``||game:verander x met 1||`` in ``||basic:de hele tijd||``, onder de pauze. Kies **vogel**.

```blocks
let vogel = game.createSprite(1, 2)
input.onButtonPressed(Button.A, function () {
    vogel.change(LedSpriteProperty.Y, -1)
})
basic.forever(function () {
    basic.pause(500)
    vogel.change(LedSpriteProperty.X, 1)
})
```

## Naar beneden

Klik op het pijltje bij **x** en kies **y**.

```blocks
let vogel = game.createSprite(1, 2)
input.onButtonPressed(Button.A, function () {
    vogel.change(LedSpriteProperty.Y, -1)
})
basic.forever(function () {
    basic.pause(500)
    vogel.change(LedSpriteProperty.Y, 1)
})
```

**Wat doet dit blokje?** Bij elke tik gaat het vogeltje één lampje **omlaag**. Dat is jouw zwaartekracht!

## Probeer het

Kijk: valt het vogeltje naar beneden? Klik op **A** om het omhoog te laten fladderen.

Kun je het in het **midden** houden? 🐦

## 🧩 Nu: Een muur @showdialog

**Wat:** Je maakt een muur van **twee stenen**: twee figuurtjes boven elkaar, helemaal rechts.

**Waarom:** Zonder muren hoef je nergens langs te vliegen.

Een figuurtje is maar één lampje. Daarom maak je **twee** doosjes: **muur1** en **muur2**.

## Een doosje muur1

Maak een variabele **muur1**. Sleep ``||variables:stel muur1 in op 0||`` in ``||basic:bij opstarten||``, onder het vogeltje.

```blocks
let vogel = game.createSprite(1, 2)
let muur1 = 0
input.onButtonPressed(Button.A, function () {
    vogel.change(LedSpriteProperty.Y, -1)
})
basic.forever(function () {
    basic.pause(500)
    vogel.change(LedSpriteProperty.Y, 1)
})
```

## De eerste steen

Sleep ``||game:maak figuurtje op x: 2 y: 2||`` op de **0** van ``||variables:stel muur1 in op||``.

```blocks
let vogel = game.createSprite(1, 2)
let muur1 = game.createSprite(2, 2)
input.onButtonPressed(Button.A, function () {
    vogel.change(LedSpriteProperty.Y, -1)
})
basic.forever(function () {
    basic.pause(500)
    vogel.change(LedSpriteProperty.Y, 1)
})
```

## Rechtsboven

Maak van **x** een **4** en van **y** een **0**.

```blocks
let vogel = game.createSprite(1, 2)
let muur1 = game.createSprite(4, 0)
input.onButtonPressed(Button.A, function () {
    vogel.change(LedSpriteProperty.Y, -1)
})
basic.forever(function () {
    basic.pause(500)
    vogel.change(LedSpriteProperty.Y, 1)
})
```

**x 4** is helemaal **rechts**. **y 0** is helemaal **boven**.

## Een doosje muur2

Maak een variabele **muur2**. Sleep ``||variables:stel muur2 in op 0||`` onder ``||variables:stel muur1 in op||``.

```blocks
let vogel = game.createSprite(1, 2)
let muur1 = game.createSprite(4, 0)
let muur2 = 0
input.onButtonPressed(Button.A, function () {
    vogel.change(LedSpriteProperty.Y, -1)
})
basic.forever(function () {
    basic.pause(500)
    vogel.change(LedSpriteProperty.Y, 1)
})
```

## De tweede steen

Klik met de **rechtermuisknop** op ``||game:maak figuurtje||`` van muur1 en kies **Dupliceren**. Sleep de kopie op de **0** van muur2.

```blocks
let vogel = game.createSprite(1, 2)
let muur1 = game.createSprite(4, 0)
let muur2 = game.createSprite(4, 0)
input.onButtonPressed(Button.A, function () {
    vogel.change(LedSpriteProperty.Y, -1)
})
basic.forever(function () {
    basic.pause(500)
    vogel.change(LedSpriteProperty.Y, 1)
})
```

## Eén lager

Maak bij muur2 van **y** een **1**.

```blocks
let vogel = game.createSprite(1, 2)
let muur1 = game.createSprite(4, 0)
let muur2 = game.createSprite(4, 1)
input.onButtonPressed(Button.A, function () {
    vogel.change(LedSpriteProperty.Y, -1)
})
basic.forever(function () {
    basic.pause(500)
    vogel.change(LedSpriteProperty.Y, 1)
})
```

Nu staan de twee stenen **boven elkaar**. Daaronder is het **gat**: daar vlieg je doorheen.

## Probeer het

Zie je rechtsboven **twee** lampjes? Dat is je muur. 🧱

Hij staat nog stil. Zo gaat hij rijden!

## 🧩 Nu: De muur komt eraan @showdialog

**Wat:** Bij elke tik schuift de muur één lampje naar **links**.

**Waarom:** Zo lijkt het alsof je vogeltje naar rechts vliegt. In echte spellen staat de held vaak stil en schuift de wereld voorbij! 🌍

## muur1 naar links

Sleep ``||game:verander x met 1||`` in ``||basic:de hele tijd||``, onderaan. Kies **muur1**.

```blocks
let vogel = game.createSprite(1, 2)
let muur1 = game.createSprite(4, 0)
let muur2 = game.createSprite(4, 1)
input.onButtonPressed(Button.A, function () {
    vogel.change(LedSpriteProperty.Y, -1)
})
basic.forever(function () {
    basic.pause(500)
    vogel.change(LedSpriteProperty.Y, 1)
    muur1.change(LedSpriteProperty.X, 1)
})
```

## Min 1

Verander de **1** in **-1**.

```blocks
let vogel = game.createSprite(1, 2)
let muur1 = game.createSprite(4, 0)
let muur2 = game.createSprite(4, 1)
input.onButtonPressed(Button.A, function () {
    vogel.change(LedSpriteProperty.Y, -1)
})
basic.forever(function () {
    basic.pause(500)
    vogel.change(LedSpriteProperty.Y, 1)
    muur1.change(LedSpriteProperty.X, -1)
})
```

**Waarom min?** **x** telt van links naar rechts. Er 1 **af** is één lampje naar **links**. ⬅️

## muur2 ook

Klik met de **rechtermuisknop** op het blok van muur1 en kies **Dupliceren**. Zet de kopie eronder en kies **muur2**.

```blocks
let vogel = game.createSprite(1, 2)
let muur1 = game.createSprite(4, 0)
let muur2 = game.createSprite(4, 1)
input.onButtonPressed(Button.A, function () {
    vogel.change(LedSpriteProperty.Y, -1)
})
basic.forever(function () {
    basic.pause(500)
    vogel.change(LedSpriteProperty.Y, 1)
    muur1.change(LedSpriteProperty.X, -1)
    muur2.change(LedSpriteProperty.X, -1)
})
```

## Probeer het

Komt de muur naar links? Vlieg met **A** door het gat!

Maar kijk: links blijft de muur **plakken**. Hij gaat niet verder dan de rand. 🤔

## 💡 Een muur hergebruiken @showdialog

Een spel kan niet duizend muren maken. Daarom doet het een **truc**: komt de muur links aan, dan **springt** hij terug naar rechts. Daar is hij weer een nieuwe muur! 🔁

Net als een **loopband** in de sportschool: het bandje draait steeds rond, en het lijkt alsof je kilometers loopt.

Je vraagt dus bij elke tik: **staat muur1 helemaal links** (x is 0)? Dan terug naar rechts. **Anders** gewoon een stapje naar links.

## Een keuze maken

Klik op ``||logic:Logisch||`` en sleep ``||logic:als dan anders||`` in ``||basic:de hele tijd||``, **onder** het blok van het vogeltje.

```blocks
let vogel = game.createSprite(1, 2)
let muur1 = game.createSprite(4, 0)
let muur2 = game.createSprite(4, 1)
input.onButtonPressed(Button.A, function () {
    vogel.change(LedSpriteProperty.Y, -1)
})
basic.forever(function () {
    basic.pause(500)
    vogel.change(LedSpriteProperty.Y, 1)
    if (true) {
    } else {
    }
    muur1.change(LedSpriteProperty.X, -1)
    muur2.change(LedSpriteProperty.X, -1)
})
```

## Lopen in anders

Sleep de twee muur-blokken ``||game:verander x met -1||`` in het **anders**-gat.

```blocks
let vogel = game.createSprite(1, 2)
let muur1 = game.createSprite(4, 0)
let muur2 = game.createSprite(4, 1)
input.onButtonPressed(Button.A, function () {
    vogel.change(LedSpriteProperty.Y, -1)
})
basic.forever(function () {
    basic.pause(500)
    vogel.change(LedSpriteProperty.Y, 1)
    if (true) {
    } else {
        muur1.change(LedSpriteProperty.X, -1)
        muur2.change(LedSpriteProperty.X, -1)
    }
})
```

**Waarom?** Staat de muur **niet** links, dan loopt hij gewoon door.

## Is gelijk aan

Sleep ``||logic:0 = 0||`` op het woord **waar**.

```blocks
let vogel = game.createSprite(1, 2)
let muur1 = game.createSprite(4, 0)
let muur2 = game.createSprite(4, 1)
input.onButtonPressed(Button.A, function () {
    vogel.change(LedSpriteProperty.Y, -1)
})
basic.forever(function () {
    basic.pause(500)
    vogel.change(LedSpriteProperty.Y, 1)
    if (0 == 0) {
    } else {
        muur1.change(LedSpriteProperty.X, -1)
        muur2.change(LedSpriteProperty.X, -1)
    }
})
```

## Waar is muur1?

Klik op ``||game:Spel||`` en sleep het ronde blok ``||game:x||`` op de **eerste 0**. Kies **muur1**.

```blocks
let vogel = game.createSprite(1, 2)
let muur1 = game.createSprite(4, 0)
let muur2 = game.createSprite(4, 1)
input.onButtonPressed(Button.A, function () {
    vogel.change(LedSpriteProperty.Y, -1)
})
basic.forever(function () {
    basic.pause(500)
    vogel.change(LedSpriteProperty.Y, 1)
    if (muur1.get(LedSpriteProperty.X) == 0) {
    } else {
        muur1.change(LedSpriteProperty.X, -1)
        muur2.change(LedSpriteProperty.X, -1)
    }
})
```

**Wat staat er nu?** _Als de x van muur1 gelijk is aan 0..._ Dus: als de muur helemaal **links** staat.

## Terug naar rechts

Sleep ``||game:stel x in op 0||`` in het **dan**-gat. Kies **muur1**.

```blocks
let vogel = game.createSprite(1, 2)
let muur1 = game.createSprite(4, 0)
let muur2 = game.createSprite(4, 1)
input.onButtonPressed(Button.A, function () {
    vogel.change(LedSpriteProperty.Y, -1)
})
basic.forever(function () {
    basic.pause(500)
    vogel.change(LedSpriteProperty.Y, 1)
    if (muur1.get(LedSpriteProperty.X) == 0) {
        muur1.set(LedSpriteProperty.X, 0)
    } else {
        muur1.change(LedSpriteProperty.X, -1)
        muur2.change(LedSpriteProperty.X, -1)
    }
})
```

## Helemaal rechts

Verander de **0** in een **4**.

```blocks
let vogel = game.createSprite(1, 2)
let muur1 = game.createSprite(4, 0)
let muur2 = game.createSprite(4, 1)
input.onButtonPressed(Button.A, function () {
    vogel.change(LedSpriteProperty.Y, -1)
})
basic.forever(function () {
    basic.pause(500)
    vogel.change(LedSpriteProperty.Y, 1)
    if (muur1.get(LedSpriteProperty.X) == 0) {
        muur1.set(LedSpriteProperty.X, 4)
    } else {
        muur1.change(LedSpriteProperty.X, -1)
        muur2.change(LedSpriteProperty.X, -1)
    }
})
```

## muur2 ook terug

Dupliceer dat blok, zet de kopie eronder en kies **muur2**.

```blocks
let vogel = game.createSprite(1, 2)
let muur1 = game.createSprite(4, 0)
let muur2 = game.createSprite(4, 1)
input.onButtonPressed(Button.A, function () {
    vogel.change(LedSpriteProperty.Y, -1)
})
basic.forever(function () {
    basic.pause(500)
    vogel.change(LedSpriteProperty.Y, 1)
    if (muur1.get(LedSpriteProperty.X) == 0) {
        muur1.set(LedSpriteProperty.X, 4)
        muur2.set(LedSpriteProperty.X, 4)
    } else {
        muur1.change(LedSpriteProperty.X, -1)
        muur2.change(LedSpriteProperty.X, -1)
    }
})
```

**Waarom alleen muur1 vragen?** De twee stenen lopen altijd samen. Staat muur1 links, dan muur2 ook.

## Probeer het

Komt de muur steeds opnieuw van rechts? Vlieg er maar doorheen!

Het gat zit wel steeds op dezelfde plek. Dat is te makkelijk. 😴

## 💡 Steeds een ander gat @showdialog

Wist je welk gat er kwam? Dan is het geen spel. Laat de micro:bit daarom **zelf kiezen** hoe hoog de muur staat, met ``||math:kies willekeurig||``. 🎲

**muur1** komt op een willekeurige rij van **0** tot **3**. **muur2** komt er **altijd net onder**: de y van muur1 **plus 1**.

Zo blijft het een muur van twee stenen, en zit het gat steeds ergens anders.

## Een nieuwe hoogte

Sleep nog een ``||game:stel x in op 0||`` onder de twee terug-blokken. Kies **muur1** en **y**.

```blocks
let vogel = game.createSprite(1, 2)
let muur1 = game.createSprite(4, 0)
let muur2 = game.createSprite(4, 1)
input.onButtonPressed(Button.A, function () {
    vogel.change(LedSpriteProperty.Y, -1)
})
basic.forever(function () {
    basic.pause(500)
    vogel.change(LedSpriteProperty.Y, 1)
    if (muur1.get(LedSpriteProperty.X) == 0) {
        muur1.set(LedSpriteProperty.X, 4)
        muur2.set(LedSpriteProperty.X, 4)
        muur1.set(LedSpriteProperty.Y, 0)
    } else {
        muur1.change(LedSpriteProperty.X, -1)
        muur2.change(LedSpriteProperty.X, -1)
    }
})
```

## Kies willekeurig

Klik op ``||math:Rekenen||`` en sleep ``||math:kies willekeurig 0 tot 10||`` op de **0**.

```blocks
let vogel = game.createSprite(1, 2)
let muur1 = game.createSprite(4, 0)
let muur2 = game.createSprite(4, 1)
input.onButtonPressed(Button.A, function () {
    vogel.change(LedSpriteProperty.Y, -1)
})
basic.forever(function () {
    basic.pause(500)
    vogel.change(LedSpriteProperty.Y, 1)
    if (muur1.get(LedSpriteProperty.X) == 0) {
        muur1.set(LedSpriteProperty.X, 4)
        muur2.set(LedSpriteProperty.X, 4)
        muur1.set(LedSpriteProperty.Y, randint(0, 10))
    } else {
        muur1.change(LedSpriteProperty.X, -1)
        muur2.change(LedSpriteProperty.X, -1)
    }
})
```

## Tot 3

Verander de **10** in een **3**.

```blocks
let vogel = game.createSprite(1, 2)
let muur1 = game.createSprite(4, 0)
let muur2 = game.createSprite(4, 1)
input.onButtonPressed(Button.A, function () {
    vogel.change(LedSpriteProperty.Y, -1)
})
basic.forever(function () {
    basic.pause(500)
    vogel.change(LedSpriteProperty.Y, 1)
    if (muur1.get(LedSpriteProperty.X) == 0) {
        muur1.set(LedSpriteProperty.X, 4)
        muur2.set(LedSpriteProperty.X, 4)
        muur1.set(LedSpriteProperty.Y, randint(0, 3))
    } else {
        muur1.change(LedSpriteProperty.X, -1)
        muur2.change(LedSpriteProperty.X, -1)
    }
})
```

**Waarom 3?** muur2 komt eronder. Bij **3** staat muur2 op **4**: de onderste rij. Lager kan niet.

## muur2 eronder

Sleep nog een ``||game:stel x in op 0||`` eronder. Kies **muur2** en **y**.

```blocks
let vogel = game.createSprite(1, 2)
let muur1 = game.createSprite(4, 0)
let muur2 = game.createSprite(4, 1)
input.onButtonPressed(Button.A, function () {
    vogel.change(LedSpriteProperty.Y, -1)
})
basic.forever(function () {
    basic.pause(500)
    vogel.change(LedSpriteProperty.Y, 1)
    if (muur1.get(LedSpriteProperty.X) == 0) {
        muur1.set(LedSpriteProperty.X, 4)
        muur2.set(LedSpriteProperty.X, 4)
        muur1.set(LedSpriteProperty.Y, randint(0, 3))
        muur2.set(LedSpriteProperty.Y, 0)
    } else {
        muur1.change(LedSpriteProperty.X, -1)
        muur2.change(LedSpriteProperty.X, -1)
    }
})
```

## Plus

Sleep ``||math:0 + 0||`` op de **0**.

```blocks
let vogel = game.createSprite(1, 2)
let muur1 = game.createSprite(4, 0)
let muur2 = game.createSprite(4, 1)
input.onButtonPressed(Button.A, function () {
    vogel.change(LedSpriteProperty.Y, -1)
})
basic.forever(function () {
    basic.pause(500)
    vogel.change(LedSpriteProperty.Y, 1)
    if (muur1.get(LedSpriteProperty.X) == 0) {
        muur1.set(LedSpriteProperty.X, 4)
        muur2.set(LedSpriteProperty.X, 4)
        muur1.set(LedSpriteProperty.Y, randint(0, 3))
        muur2.set(LedSpriteProperty.Y, 0 + 0)
    } else {
        muur1.change(LedSpriteProperty.X, -1)
        muur2.change(LedSpriteProperty.X, -1)
    }
})
```

## De y van muur1

Sleep het ronde blok ``||game:x||`` op de **eerste 0**. Kies **muur1** en **y**.

```blocks
let vogel = game.createSprite(1, 2)
let muur1 = game.createSprite(4, 0)
let muur2 = game.createSprite(4, 1)
input.onButtonPressed(Button.A, function () {
    vogel.change(LedSpriteProperty.Y, -1)
})
basic.forever(function () {
    basic.pause(500)
    vogel.change(LedSpriteProperty.Y, 1)
    if (muur1.get(LedSpriteProperty.X) == 0) {
        muur1.set(LedSpriteProperty.X, 4)
        muur2.set(LedSpriteProperty.X, 4)
        muur1.set(LedSpriteProperty.Y, randint(0, 3))
        muur2.set(LedSpriteProperty.Y, muur1.get(LedSpriteProperty.Y) + 0)
    } else {
        muur1.change(LedSpriteProperty.X, -1)
        muur2.change(LedSpriteProperty.X, -1)
    }
})
```

## Eén lager

Typ op de **tweede 0** een **1**.

```blocks
let vogel = game.createSprite(1, 2)
let muur1 = game.createSprite(4, 0)
let muur2 = game.createSprite(4, 1)
input.onButtonPressed(Button.A, function () {
    vogel.change(LedSpriteProperty.Y, -1)
})
basic.forever(function () {
    basic.pause(500)
    vogel.change(LedSpriteProperty.Y, 1)
    if (muur1.get(LedSpriteProperty.X) == 0) {
        muur1.set(LedSpriteProperty.X, 4)
        muur2.set(LedSpriteProperty.X, 4)
        muur1.set(LedSpriteProperty.Y, randint(0, 3))
        muur2.set(LedSpriteProperty.Y, muur1.get(LedSpriteProperty.Y) + 1)
    } else {
        muur1.change(LedSpriteProperty.X, -1)
        muur2.change(LedSpriteProperty.X, -1)
    }
})
```

**Wat staat er nu?** _Zet muur2 op de y van muur1, plus 1._ Dus altijd **net onder** muur1.

## Probeer het

Komen de muren nu steeds op een andere hoogte? Soms zit het gat boven, soms onder, soms zijn er zelfs twee kleine gaatjes! 🐦

## 🧩 Nu: Botsen @showdialog

**Wat:** Raakt het vogeltje een steen? Dan ben je **af**.

**Waarom:** Zonder botsen kun je dwars door de muren vliegen. Dan is er geen spanning.

Het vogeltje kan **muur1** raken **of** **muur2**. Allebei is af. Daarvoor gebruik je het blok ``||logic:of||``: als het één waar is **of** het ander, dan...

## Nog een vraag

Sleep ``||logic:als dan||`` in ``||basic:de hele tijd||``, helemaal **onderaan**.

```blocks
let vogel = game.createSprite(1, 2)
let muur1 = game.createSprite(4, 0)
let muur2 = game.createSprite(4, 1)
input.onButtonPressed(Button.A, function () {
    vogel.change(LedSpriteProperty.Y, -1)
})
basic.forever(function () {
    basic.pause(500)
    vogel.change(LedSpriteProperty.Y, 1)
    if (muur1.get(LedSpriteProperty.X) == 0) {
        muur1.set(LedSpriteProperty.X, 4)
        muur2.set(LedSpriteProperty.X, 4)
        muur1.set(LedSpriteProperty.Y, randint(0, 3))
        muur2.set(LedSpriteProperty.Y, muur1.get(LedSpriteProperty.Y) + 1)
    } else {
        muur1.change(LedSpriteProperty.X, -1)
        muur2.change(LedSpriteProperty.X, -1)
    }
    if (true) {
    }
})
```

## Of

Sleep ``||logic:of||`` op het woord **waar**.

```blocks
let vogel = game.createSprite(1, 2)
let muur1 = game.createSprite(4, 0)
let muur2 = game.createSprite(4, 1)
input.onButtonPressed(Button.A, function () {
    vogel.change(LedSpriteProperty.Y, -1)
})
basic.forever(function () {
    basic.pause(500)
    vogel.change(LedSpriteProperty.Y, 1)
    if (muur1.get(LedSpriteProperty.X) == 0) {
        muur1.set(LedSpriteProperty.X, 4)
        muur2.set(LedSpriteProperty.X, 4)
        muur1.set(LedSpriteProperty.Y, randint(0, 3))
        muur2.set(LedSpriteProperty.Y, muur1.get(LedSpriteProperty.Y) + 1)
    } else {
        muur1.change(LedSpriteProperty.X, -1)
        muur2.change(LedSpriteProperty.X, -1)
    }
    if (false || false) {
    }
})
```

## Raakt muur1?

Klik op ``||game:Spel||`` en sleep ``||game:raakt aan?||`` in het **eerste** gat van ``||logic:of||``. Kies **vogel** raakt **muur1** aan?

```blocks
let vogel = game.createSprite(1, 2)
let muur1 = game.createSprite(4, 0)
let muur2 = game.createSprite(4, 1)
input.onButtonPressed(Button.A, function () {
    vogel.change(LedSpriteProperty.Y, -1)
})
basic.forever(function () {
    basic.pause(500)
    vogel.change(LedSpriteProperty.Y, 1)
    if (muur1.get(LedSpriteProperty.X) == 0) {
        muur1.set(LedSpriteProperty.X, 4)
        muur2.set(LedSpriteProperty.X, 4)
        muur1.set(LedSpriteProperty.Y, randint(0, 3))
        muur2.set(LedSpriteProperty.Y, muur1.get(LedSpriteProperty.Y) + 1)
    } else {
        muur1.change(LedSpriteProperty.X, -1)
        muur2.change(LedSpriteProperty.X, -1)
    }
    if (vogel.isTouching(muur1) || false) {
    }
})
```

## Raakt muur2?

Sleep nog een ``||game:raakt aan?||`` in het **tweede** gat. Kies **vogel** raakt **muur2** aan?

```blocks
let vogel = game.createSprite(1, 2)
let muur1 = game.createSprite(4, 0)
let muur2 = game.createSprite(4, 1)
input.onButtonPressed(Button.A, function () {
    vogel.change(LedSpriteProperty.Y, -1)
})
basic.forever(function () {
    basic.pause(500)
    vogel.change(LedSpriteProperty.Y, 1)
    if (muur1.get(LedSpriteProperty.X) == 0) {
        muur1.set(LedSpriteProperty.X, 4)
        muur2.set(LedSpriteProperty.X, 4)
        muur1.set(LedSpriteProperty.Y, randint(0, 3))
        muur2.set(LedSpriteProperty.Y, muur1.get(LedSpriteProperty.Y) + 1)
    } else {
        muur1.change(LedSpriteProperty.X, -1)
        muur2.change(LedSpriteProperty.X, -1)
    }
    if (vogel.isTouching(muur1) || vogel.isTouching(muur2)) {
    }
})
```

## Af!

Sleep ``||game:je bent af||`` uit ``||game:Spel||`` in het **dan**-gat.

```blocks
let vogel = game.createSprite(1, 2)
let muur1 = game.createSprite(4, 0)
let muur2 = game.createSprite(4, 1)
input.onButtonPressed(Button.A, function () {
    vogel.change(LedSpriteProperty.Y, -1)
})
basic.forever(function () {
    basic.pause(500)
    vogel.change(LedSpriteProperty.Y, 1)
    if (muur1.get(LedSpriteProperty.X) == 0) {
        muur1.set(LedSpriteProperty.X, 4)
        muur2.set(LedSpriteProperty.X, 4)
        muur1.set(LedSpriteProperty.Y, randint(0, 3))
        muur2.set(LedSpriteProperty.Y, muur1.get(LedSpriteProperty.Y) + 1)
    } else {
        muur1.change(LedSpriteProperty.X, -1)
        muur2.change(LedSpriteProperty.X, -1)
    }
    if (vogel.isTouching(muur1) || vogel.isTouching(muur2)) {
        game.gameOver()
    }
})
```

## Probeer het

Laat het vogeltje expres tegen een muur vliegen. Zie je **GAME OVER**? 💥

Klik op het **pijltje in een rondje** onder de micro:bit om opnieuw te beginnen.

## 🧩 Nu: Punten @showdialog

**Wat:** Elke keer dat een muur terugspringt naar rechts, ben je er langs gekomen. Dan krijg je een **punt**.

**Waarom:** Met punten kun je een **record** halen. Na **je bent af** laat de micro:bit vanzelf je score zien.

## Een punt

Sleep ``||game:score met 1 wijzigen||`` in het **dan**-gat van de muur, onder muur2.

```blocks
let vogel = game.createSprite(1, 2)
let muur1 = game.createSprite(4, 0)
let muur2 = game.createSprite(4, 1)
input.onButtonPressed(Button.A, function () {
    vogel.change(LedSpriteProperty.Y, -1)
})
basic.forever(function () {
    basic.pause(500)
    vogel.change(LedSpriteProperty.Y, 1)
    if (muur1.get(LedSpriteProperty.X) == 0) {
        muur1.set(LedSpriteProperty.X, 4)
        muur2.set(LedSpriteProperty.X, 4)
        muur1.set(LedSpriteProperty.Y, randint(0, 3))
        muur2.set(LedSpriteProperty.Y, muur1.get(LedSpriteProperty.Y) + 1)
        game.addScore(1)
    } else {
        muur1.change(LedSpriteProperty.X, -1)
        muur2.change(LedSpriteProperty.X, -1)
    }
    if (vogel.isTouching(muur1) || vogel.isTouching(muur2)) {
        game.gameOver()
    }
})
```

**Waarom hier?** Dit stukje gebeurt precies als de muur links weg is. Leef je dan nog? Dan was je er **langs**!

## Probeer het

Vlieg door een paar muren en bots dan expres. Hoeveel punten zie je na **GAME OVER**? 🏆

## Op je echte micro:bit

Sluit je micro:bit aan met de **USB-kabel** en klik op ``|Downloaden|``.

![De paarse knop Downloaden linksonder](https://uitvindlab.nl/microbit/img/downloaden.png)

## Speel!

Houd je micro:bit vast en druk op **A** om te fladderen. Druk op de **reset-knop** achterop om opnieuw te beginnen.

**Tip:** kijk niet naar het vogeltje, maar naar de muur die eraan komt. Waar zit het gat? 👀

## Klaar! @showdialog

Wauw, je hebt een echt **vliegspel** gemaakt! Met zwaartekracht, bewegende muren, botsen en punten. Zo werken grote spellen ook. 🐦🎮

🔑 **Geheime code: VLEUGELSLAG**. Typ hem op de lessenpagina bij deze les. Dan krijgt de les een vinkje en verdien je badges!

**Uitdagingen:**

1. Maak de muren **minder fel**, zodat je het vogeltje beter ziet. Sleep ``||game:stel x in op 0||`` in ``||basic:bij opstarten||``, kies **helderheid** en typ **60**. Doe het voor muur1 en muur2.
2. Maak het spel **sneller** bij elke punt. Maak een variabele **wachten** van **500**, zet die in de pauze, en ``||variables:verander wachten met -20||`` als je een punt krijgt.
3. Lastig: maak de muur **drie** stenen hoog met **muur3**. Kies muur1 dan van 0 tot **2**, en zet muur3 op de y van muur1 **plus 2**. Lukt het je nog?
