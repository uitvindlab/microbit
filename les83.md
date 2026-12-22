# Les 83: Schopkracht

## Welkom! @showdialog

Hoe **hard** kun jij schoppen? Je micro:bit meet het! ⚽

Je doet de micro:bit in een sok om je **scheen**. Druk op A en schop tegen een **zachte bal**. De micro:bit voelt de schok en laat zien hoe hard het was. Haal jij een nieuw **record**?

**Wat heb je nodig?** Je micro:bit met het **batterijpakje** en de USB-kabel, een **washandje** (of een stuk schuim), plakband, een **lange sok** of kniekous en een **zachte bal** (een schuimbal of strandbal).

![De micro:bit in een sok aan de buitenkant van het onderbeen, boven de enkel](https://uitvindlab.nl/microbit/img/schopkracht.png)

## 💡 Wat voelt de micro:bit bij een schop? @showdialog

In de micro:bit zit een **versnellingsmeter**. Die voelt hoe snel hij **sneller** of **langzamer** gaat. 🎢

Bij een schop zwaait je been razendsnel naar voren. Dan raakt je voet de bal, en remt je been ineens af. Al dat **versnellen** en **afremmen** voelt de micro:bit als een grote schok.

Hoe harder je schopt, hoe groter de schok. Dat getal ga je meten.

**Wat:** Eerst laat je zien welk getal de versnellingsmeter geeft. **Waarom:** Dan weet je wat stil is, en wat hard.

## Een getal laten zien

Sleep ``||basic:toon nummer||`` in ``||basic:de hele tijd||``.

```blocks
basic.forever(function () {
    basic.showNumber(0)
})
```

## De versnellingsmeter

Klik op ``||input:Invoer||`` en sleep ``||input:versnelling (mg) x||`` op de **0**.

```blocks
basic.forever(function () {
    basic.showNumber(input.acceleration(Dimension.X))
})
```

## Kies kracht

Klik in het blokje op **x** en kies **kracht**.

```blocks
basic.forever(function () {
    basic.showNumber(input.acceleration(Dimension.Strength))
})
```

**Wat doet dit?** **kracht** meet alle kanten samen. Of je nu naar voren of opzij schopt: hij meet het allemaal.

## Probeer het

Kijk naar de micro:bit op het scherm. Hij ligt stil, en toch zie je ongeveer **1000**!

Beweeg je muis langzaam over het **midden** van de micro:bit. Hij kantelt een beetje, maar het getal blijft ongeveer 1000.

## 💡 Waarom 1000? @showdialog

De aarde trekt **altijd** aan alles. Dat heet **zwaartekracht**. De micro:bit voelt dat ook als hij stil ligt: dat is ongeveer **1000**.

Die 1000 heet ook wel **1 g** (zeg: 1 gee). Een achtbaan geeft je zo'n **4 g**: 4000. 🎢

Normaal meet de micro:bit maar tot ongeveer **2 g**. Een harde schop is veel sterker! Dan blijft het getal hangen, net als een liniaal van 20 centimeter die geen meter kan meten. Daarom zet je hem op **8 g**.

## Tot 8 g

Klik op ``||input:Invoer||`` en dan op **meer**, net eronder. Sleep ``||input:zet accelerometer bereik||`` in ``||basic:bij opstarten||`` en kies **8G**.

```blocks
input.setAccelerometerRange(AcceleratorRange.EightG)
basic.forever(function () {
    basic.showNumber(input.acceleration(Dimension.Strength))
})
```

**Wat doet dit blokje?** Nu kan de micro:bit meten tot **8000**: 8 keer de zwaartekracht.

## Op je echte micro:bit

Sluit je micro:bit aan met de **USB-kabel** en klik op ``|Downloaden|``.

![De paarse knop Downloaden linksonder](https://uitvindlab.nl/microbit/img/downloaden.png)

## Kijk naar de getallen

Leg de micro:bit **stil** op tafel. Welk getal zie je? Ongeveer 1000?

Pak hem dan op en **schud** hem hard heen en weer. Houd de kabel goed vast. Hoe hoog komt het getal? Schrijf het **hoogste** getal op dat je ziet. 📝

## Het testblok weg

Sleep ``||basic:de hele tijd||`` (met alles erin) naar de **prullenbak**. Je hebt het niet meer nodig.

```blocks
input.setAccelerometerRange(AcceleratorRange.EightG)
```

**Waarom?** Het getal komt voorbij als een **slak**. Een schop is in een flits voorbij! Straks meet de micro:bit 2 seconden lang **super snel**, en onthoudt hij het **grootste** getal.

## 💡 Twee doosjes @showdialog

De micro:bit moet twee getallen **onthouden**. Daarvoor maak je twee **variabelen**: doosjes met een naam erop.

- **piek**: de grootste schok van **deze** schop.
- **record**: de grootste schok **ooit**.

![Een doosje met het label diamanten en een getal erin](https://uitvindlab.nl/microbit/img/variabele.png)

## Maak de variabele record

Klik op ``||variables:Variabelen||`` en dan op **Maak een variabele...** Noem hem **record** en klik op **Ok**.

```blocks
input.setAccelerometerRange(AcceleratorRange.EightG)
let record = 0
```

## Record begint bij 0

Sleep ``||variables:stel record in op 0||`` in ``||basic:bij opstarten||``, onder het bereik-blok.

```blocks
input.setAccelerometerRange(AcceleratorRange.EightG)
let record = 0
```

## Maak de variabele piek

Maak nog een variabele: **piek**. Sleep ook ``||variables:stel piek in op 0||`` in ``||basic:bij opstarten||``.

```blocks
input.setAccelerometerRange(AcceleratorRange.EightG)
let record = 0
let piek = 0
```

## 🧩 Nu: Knop A meet 2 seconden @showdialog

**Wat:** Druk je op A, dan meet de micro:bit 2 seconden lang heel vaak de schok.

**Waarom:** In die 2 seconden schop jij tegen de bal. Zo mist hij je schop niet.

## Knop A

Sleep ``||input:wanneer knop A wordt ingedrukt||`` naar het werkveld.

```blocks
input.onButtonPressed(Button.A, function () {
})
input.setAccelerometerRange(AcceleratorRange.EightG)
let record = 0
let piek = 0
```

## Piek op 0

Sleep ``||variables:stel piek in op 0||`` in het knop-A-blok.

```blocks
input.onButtonPressed(Button.A, function () {
    piek = 0
})
input.setAccelerometerRange(AcceleratorRange.EightG)
let record = 0
let piek = 0
```

**Waarom?** Elke schop begint opnieuw. De piek van je vorige schop moet weg.

## Schop nu!

Sleep ``||basic:toon pictogram||`` eronder. Kies het **doelwit** (de rondjes in elkaar).

```blocks
input.onButtonPressed(Button.A, function () {
    piek = 0
    basic.showIcon(IconNames.Target)
})
input.setAccelerometerRange(AcceleratorRange.EightG)
let record = 0
let piek = 0
```

**Wat doet dit?** Als je het doelwit ziet, weet je: **nu** schoppen!

## Een lus

Klik op ``||loops:Lussen||`` en sleep ``||loops:4 keer herhalen||`` onder het pictogram.

```blocks
input.onButtonPressed(Button.A, function () {
    piek = 0
    basic.showIcon(IconNames.Target)
    for (let index = 0; index < 4; index++) {
    }
})
input.setAccelerometerRange(AcceleratorRange.EightG)
let record = 0
let piek = 0
```

## 100 keer

Klik op de **4** en typ **100**.

```blocks
input.onButtonPressed(Button.A, function () {
    piek = 0
    basic.showIcon(IconNames.Target)
    for (let index = 0; index < 100; index++) {
    }
})
input.setAccelerometerRange(AcceleratorRange.EightG)
let record = 0
let piek = 0
```

## Een kort pauzetje

Sleep ``||basic:pauzeer (ms)||`` **in** de lus. Typ **20**.

```blocks
input.onButtonPressed(Button.A, function () {
    piek = 0
    basic.showIcon(IconNames.Target)
    for (let index = 0; index < 100; index++) {
        basic.pause(20)
    }
})
input.setAccelerometerRange(AcceleratorRange.EightG)
let record = 0
let piek = 0
```

**Waarom 100 keer en 20?** 100 keer een pauze van 20 milliseconden is **2000** milliseconden. Dat is precies **2 seconden**! ⏱️

## 💡 De grootste onthouden @showdialog

Stel: je wilt weten wie de **langste** is in een rij kinderen. Hoe doe je dat?

Je loopt langs de rij. Je onthoudt steeds de langste tot nu toe. Is het volgende kind **nog langer**? Dan onthoud je dat kind. Aan het eind weet je wie de langste is! 📏

De micro:bit doet hetzelfde met de schokken. Is de schok van nu **groter** dan de piek? Dan wordt de schok van nu de nieuwe piek. Zo'n slim stappenplan heet een **algoritme**.

**Wat:** Dit bouw je nu in de lus.

## Is hij groter?

Klik op ``||logic:Logisch||`` en sleep ``||logic:als dan||`` in de lus, **boven** het pauzeblok.

```blocks
input.onButtonPressed(Button.A, function () {
    piek = 0
    basic.showIcon(IconNames.Target)
    for (let index = 0; index < 100; index++) {
        if (true) {
        }
        basic.pause(20)
    }
})
input.setAccelerometerRange(AcceleratorRange.EightG)
let record = 0
let piek = 0
```

## Groter dan

Sleep ``||logic:0 < 0||`` op het woord **waar**. Klik op het teken **<** en kies **>**.

```blocks
input.onButtonPressed(Button.A, function () {
    piek = 0
    basic.showIcon(IconNames.Target)
    for (let index = 0; index < 100; index++) {
        if (0 > 0) {
        }
        basic.pause(20)
    }
})
input.setAccelerometerRange(AcceleratorRange.EightG)
let record = 0
let piek = 0
```

## De schok van nu

Sleep ``||input:versnelling (mg) x||`` op de **eerste 0**. Kies **kracht**.

```blocks
input.onButtonPressed(Button.A, function () {
    piek = 0
    basic.showIcon(IconNames.Target)
    for (let index = 0; index < 100; index++) {
        if (input.acceleration(Dimension.Strength) > 0) {
        }
        basic.pause(20)
    }
})
input.setAccelerometerRange(AcceleratorRange.EightG)
let record = 0
let piek = 0
```

## De piek

Sleep het rondje ``||variables:piek||`` op de **tweede 0**.

```blocks
input.onButtonPressed(Button.A, function () {
    piek = 0
    basic.showIcon(IconNames.Target)
    for (let index = 0; index < 100; index++) {
        if (input.acceleration(Dimension.Strength) > piek) {
        }
        basic.pause(20)
    }
})
input.setAccelerometerRange(AcceleratorRange.EightG)
let record = 0
let piek = 0
```

**Wat staat er nu?** _Als de schok van nu groter is dan de piek..._

## Nieuwe piek

Sleep ``||variables:stel piek in op 0||`` in het **dan**-gat.

```blocks
input.onButtonPressed(Button.A, function () {
    piek = 0
    basic.showIcon(IconNames.Target)
    for (let index = 0; index < 100; index++) {
        if (input.acceleration(Dimension.Strength) > piek) {
            piek = 0
        }
        basic.pause(20)
    }
})
input.setAccelerometerRange(AcceleratorRange.EightG)
let record = 0
let piek = 0
```

## Onthoud de schok

Sleep ``||input:versnelling (mg) x||`` op de **0** van ``||variables:stel piek in op||``. Kies **kracht**.

```blocks
input.onButtonPressed(Button.A, function () {
    piek = 0
    basic.showIcon(IconNames.Target)
    for (let index = 0; index < 100; index++) {
        if (input.acceleration(Dimension.Strength) > piek) {
            piek = input.acceleration(Dimension.Strength)
        }
        basic.pause(20)
    }
})
input.setAccelerometerRange(AcceleratorRange.EightG)
let record = 0
let piek = 0
```

**Wat doet dit?** Nu onthoudt **piek** steeds de grootste schok tot nu toe. Precies zoals de langste in de rij!

## Laat de piek zien

Sleep ``||basic:toon nummer||`` **onder** de lus (niet erin). Sleep het rondje ``||variables:piek||`` op de **0**.

```blocks
input.onButtonPressed(Button.A, function () {
    piek = 0
    basic.showIcon(IconNames.Target)
    for (let index = 0; index < 100; index++) {
        if (input.acceleration(Dimension.Strength) > piek) {
            piek = input.acceleration(Dimension.Strength)
        }
        basic.pause(20)
    }
    basic.showNumber(piek)
})
input.setAccelerometerRange(AcceleratorRange.EightG)
let record = 0
let piek = 0
```

## Probeer het

Klik op de micro:bit op het scherm op **A**. Je ziet het doelwit.

Na 2 seconden zie je je **piek**: ongeveer **1000**, of iets meer. De micro:bit op het scherm kan niet echt schoppen. Het echte werk komt straks!

## 🧩 Nu: Een nieuw record! @showdialog

**Wat:** Is je piek hoger dan je record? Dan wordt het je nieuwe record, met een feestmuziekje.

**Waarom:** Zo kun je jezelf steeds proberen te verslaan. 🏆

## Is het een record?

Sleep ``||logic:als dan||`` onder ``||basic:toon nummer||``.

```blocks
input.onButtonPressed(Button.A, function () {
    piek = 0
    basic.showIcon(IconNames.Target)
    for (let index = 0; index < 100; index++) {
        if (input.acceleration(Dimension.Strength) > piek) {
            piek = input.acceleration(Dimension.Strength)
        }
        basic.pause(20)
    }
    basic.showNumber(piek)
    if (true) {
    }
})
input.setAccelerometerRange(AcceleratorRange.EightG)
let record = 0
let piek = 0
```

## Piek groter dan record

Sleep ``||logic:0 < 0||`` op **waar** en kies **>**. Sleep ``||variables:piek||`` op de **eerste 0** en ``||variables:record||`` op de **tweede 0**.

```blocks
input.onButtonPressed(Button.A, function () {
    piek = 0
    basic.showIcon(IconNames.Target)
    for (let index = 0; index < 100; index++) {
        if (input.acceleration(Dimension.Strength) > piek) {
            piek = input.acceleration(Dimension.Strength)
        }
        basic.pause(20)
    }
    basic.showNumber(piek)
    if (piek > record) {
    }
})
input.setAccelerometerRange(AcceleratorRange.EightG)
let record = 0
let piek = 0
```

## Nieuw record

Sleep ``||variables:stel record in op 0||`` in het **dan**-gat. Sleep ``||variables:piek||`` op de **0**.

```blocks
input.onButtonPressed(Button.A, function () {
    piek = 0
    basic.showIcon(IconNames.Target)
    for (let index = 0; index < 100; index++) {
        if (input.acceleration(Dimension.Strength) > piek) {
            piek = input.acceleration(Dimension.Strength)
        }
        basic.pause(20)
    }
    basic.showNumber(piek)
    if (piek > record) {
        record = piek
    }
})
input.setAccelerometerRange(AcceleratorRange.EightG)
let record = 0
let piek = 0
```

**Wat doet dit?** Het record wordt je piek. Nu moet je **die** zien te verslaan!

## Feestmuziek

Klik op ``||music:Muziek||`` en sleep ``||music:speel melodie||`` onder ``||variables:stel record in op||``. Kies de melodie **opstarten** en **op de achtergrond**.

```blocks
input.onButtonPressed(Button.A, function () {
    piek = 0
    basic.showIcon(IconNames.Target)
    for (let index = 0; index < 100; index++) {
        if (input.acceleration(Dimension.Strength) > piek) {
            piek = input.acceleration(Dimension.Strength)
        }
        basic.pause(20)
    }
    basic.showNumber(piek)
    if (piek > record) {
        record = piek
        music.play(music.builtInPlayableMelody(Melodies.PowerUp), music.PlaybackMode.InBackground)
    }
})
input.setAccelerometerRange(AcceleratorRange.EightG)
let record = 0
let piek = 0
```

Geluid hoor je op een micro:bit V2 (met luidsprekertje). 🔊

## Een vinkje

Sleep ``||basic:toon pictogram||`` onder de muziek. Kies de **ja** (het vinkje).

```blocks
input.onButtonPressed(Button.A, function () {
    piek = 0
    basic.showIcon(IconNames.Target)
    for (let index = 0; index < 100; index++) {
        if (input.acceleration(Dimension.Strength) > piek) {
            piek = input.acceleration(Dimension.Strength)
        }
        basic.pause(20)
    }
    basic.showNumber(piek)
    if (piek > record) {
        record = piek
        music.play(music.builtInPlayableMelody(Melodies.PowerUp), music.PlaybackMode.InBackground)
        basic.showIcon(IconNames.Yes)
    }
})
input.setAccelerometerRange(AcceleratorRange.EightG)
let record = 0
let piek = 0
```

**Wat doet dit?** Zie je het vinkje? Dan was het een **nieuw record**!

## Knop B: het record

Sleep nog een ``||input:wanneer knop A wordt ingedrukt||`` naar het werkveld en kies **B**. Sleep ``||basic:toon nummer||`` erin, met ``||variables:record||`` op de **0**.

```blocks
input.onButtonPressed(Button.A, function () {
    piek = 0
    basic.showIcon(IconNames.Target)
    for (let index = 0; index < 100; index++) {
        if (input.acceleration(Dimension.Strength) > piek) {
            piek = input.acceleration(Dimension.Strength)
        }
        basic.pause(20)
    }
    basic.showNumber(piek)
    if (piek > record) {
        record = piek
        music.play(music.builtInPlayableMelody(Melodies.PowerUp), music.PlaybackMode.InBackground)
        basic.showIcon(IconNames.Yes)
    }
})
input.onButtonPressed(Button.B, function () {
    basic.showNumber(record)
})
input.setAccelerometerRange(AcceleratorRange.EightG)
let record = 0
let piek = 0
```

## Probeer het

Klik op de micro:bit op het scherm op **A**. De eerste keer is het altijd een record: het record was nog 0. Krijg je het vinkje en het muziekje?

Klik nog eens op **A**, en beweeg je muis tijdens het meten snel naar een **hoek** van de micro:bit. Voor de micro:bit op het scherm is dat een flinke schok. Weer een record? Klik op **B** om je record te zien.

## 🧩 Nu: De sok-houder @showdialog

**Wat:** Je maakt een zachte houder voor de micro:bit, aan de **buitenkant** van je onderbeen.

**Waarom:** Zo zwaait de micro:bit precies mee met je been, en is hij goed beschermd.

**Nodig:** Een washandje, plakband en een lange sok.

## Downloaden

Klik op ``|Downloaden|``. Haal daarna de USB-kabel eruit en steek het **batterijpakje** in de micro:bit.

Een kabel past niet bij schoppen!

## Bouwen: het kussentje

Vouw het **washandje** dubbel. Leg de micro:bit erop, met het **scherm naar boven**. Plak het batterijpakje naast de micro:bit vast op het washandje.

Plak ook het draadje van het batterijpakje vast, zodat het niet kan flapperen.

![De micro:bit in een sok aan de buitenkant van het onderbeen, boven de enkel](https://uitvindlab.nl/microbit/img/schopkracht.png)

## Bouwen: aan je been

Leg het kussentje tegen de **buitenkant** van je onderbeen, een hand boven je **enkel**. Het washandje zit tegen je been, het scherm wijst naar buiten.

**Let op:** zet de micro:bit **nooit op je voet**. Daar komt de bal, en dan gaat hij kapot.

## Bouwen: de sok erover

Trek de **lange sok** over je voet en je been, over het kussentje heen. Zit de micro:bit stevig vast? Schud maar even met je been: hij mag niet wiebelen.

Voel door de sok heen waar **knop A** zit. 🧦

## 💡 Veilig schoppen @showdialog

Schoppen is leuk, maar doe het **veilig**:

- Gebruik een **zachte bal**: een schuimbal of een strandbal. Nooit een harde voetbal of iets anders.
- Schop **niet** tegen muren, ramen of kasten. Buiten op het gras, of in een grote lege ruimte.
- Er staat niemand **voor** je als je schopt.
- Doet iets pijn? Stop dan meteen.

## Je eerste schop

Leg de bal voor je neer. Druk door de sok op **A**. Zie je het doelwit? Schop dan **meteen** tegen de bal!

Trek de sok een stukje omlaag om je getal te lezen. Kreeg je het vinkje? 🎉

## Probeer: zacht en hard

Schop één keer **zacht** en één keer **hard**. Wat zie je?

Bij een harde schop moet het getal veel **hoger** zijn. Is dat zo? Dan werkt je schopmeter!

## 💡 Een eerlijke proef @showdialog

Wat geeft de hardste schop: met **aanloop** of **zonder**? Met je **linkerbeen** of je **rechterbeen**? Dat ga je onderzoeken!

Echte onderzoekers veranderen steeds maar **één ding** tegelijk. Alles anders blijft hetzelfde: dezelfde bal, dezelfde plek. Dat heet een **eerlijke proef**.

Schop elke keer **3 keer**, en schrijf alle drie de getallen op. Eén schop kan toevallig mislukken!

## Onderzoek het

Maak een tabelletje op papier: **zonder aanloop** en **met aanloop**. Schop 3 keer zonder en 3 keer met aanloop. Schrijf alle getallen op.

Welke geeft de hoogste getallen? Druk op **B** voor je record. 🏆

## Klaar! @showdialog

Super! Je hebt een echte **schopmeter** gemaakt, net als sportwetenschappers die meten hoe hard voetballers schieten. ⚽

```blocks
input.onButtonPressed(Button.A, function () {
    piek = 0
    basic.showIcon(IconNames.Target)
    for (let index = 0; index < 100; index++) {
        if (input.acceleration(Dimension.Strength) > piek) {
            piek = input.acceleration(Dimension.Strength)
        }
        basic.pause(20)
    }
    basic.showNumber(piek)
    if (piek > record) {
        record = piek
        music.play(music.builtInPlayableMelody(Melodies.PowerUp), music.PlaybackMode.InBackground)
        basic.showIcon(IconNames.Yes)
    }
})
input.onButtonPressed(Button.B, function () {
    basic.showNumber(record)
})
input.setAccelerometerRange(AcceleratorRange.EightG)
let record = 0
let piek = 0
```

🔑 **Geheime code: STRAFSCHOP**. Typ hem op de lessenpagina bij deze les. Dan krijgt de les een vinkje en verdien je badges!

**Uitdagingen:**

1. Laat de piek zien in **g** in plaats van in duizendsten. Tip: deel de piek door **1000**.
2. Laat een **staafje** zien in plaats van een getal. Tip: ``||led:plot staafdiagram van||`` met **tot en met 8000**.
3. Lastig: bewaar elke schop met de **datalogger**, net als in les 82. Dan kun je al je schoppen later in een tabel bekijken.
