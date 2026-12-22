# Les 22: Robotbrein

## Welkom! @showdialog

Een robot denkt niet zelf na. Hij doet **precies** wat jij hem vertelt, stap voor stap. 🧠

In deze les woont er een klein **robotje** op je micro:bit: één lampje. Eerst bestuur je hem zelf met de knoppen.

Daarna schrijf je een **stappenplan**, zodat hij **helemaal zelf** een rondje langs de randen rijdt. 🤖

## 💡 Wat is een variabele? @showdialog

Een **variabele** is een **doosje met een naam erop**. Je kunt er iets in bewaren en het later terugvinden. 📦

Jij maakt zo een doosje met de naam **robot**. Daar stop je het robotje in. Zo weet de micro:bit straks over **wie** je het hebt als je zegt: "robot, rij vooruit".

![Een doosje met het naamkaartje diamanten en een getal erin](https://uitvindlab.nl/microbit/img/variabele.png)

**Wat:** Nu maak je het doosje **robot** en zet je het robotje in de hoek linksboven.

**Waarom:** Zonder robotje is er niks om te besturen.

## Maak een variabele

Klik op ``||variables:Variabelen||`` en dan op **Maak een variabele...** Typ **robot** en klik op **OK**.

```blocks
let robot = 0
```

**Tip:** let goed op dat je **robot** typt, zonder spatie. Dan lijkt jouw programma straks op de hint.

## Vul het doosje

Sleep ``||variables:stel robot in op 0||`` **in** het blok ``||basic:bij opstarten||``.

```blocks
let robot = 0
```

**Wat doet dit blokje?** Het stopt iets in het doosje **robot**. Nu zit er nog een **0** in. Dat verander je zo.

## Het robotje

Klik op **Geavanceerd** en dan op ``||game:Spel||``. Sleep ``||game:maak figuurtje op x: 2 y: 2||`` op de **0**.

```blocks
let robot = game.createSprite(2, 2)
```

**Wat doet dit blokje?** Het zet een **figuurtje** op het scherm: één lampje dat kan rijden en draaien. Dat figuurtje is jouw robot. 🤖

## Naar de hoek

Maak van **x** een **0** en van **y** ook een **0**.

```blocks
let robot = game.createSprite(0, 0)
```

**x** is hoe ver naar **rechts**, **y** is hoe ver naar **beneden**. 0 en 0 is de hoek **linksboven**.

## Zie je hem?

Kijk naar de micro:bit op het scherm. Brandt het lampje **linksboven**?

Dat is je robotje! Hij kijkt nu naar **rechts**. ➡️

## 🧩 Nu: Besturen met de knoppen @showdialog

**Wat:** Met knop A laat je de robot rijden en met knop B laat je hem draaien.

**Waarom:** Eerst bestuur je hem zelf. Dan weet je straks welke stappen hij moet doen.

## Knop A

Klik op ``||input:Invoer||`` en sleep ``||input:wanneer knop A wordt ingedrukt||`` naar het werkveld.

```blocks
let robot = game.createSprite(0, 0)
input.onButtonPressed(Button.A, function () {
})
```

**Wat doet dit blokje?** Met knop A laat je de robot zo **rijden**.

## Rijden

Klik op ``||game:Spel||`` en sleep ``||game:robot verplaatst door 1||`` **in** het knop-A-blok.

```blocks
let robot = game.createSprite(0, 0)
input.onButtonPressed(Button.A, function () {
    robot.move(1)
})
```

**Wat doet dit blokje?** De robot rijdt **één lampje** vooruit, de kant op waar hij naar kijkt. Staat er **sprite** in plaats van **robot**? Klik op het pijltje en kies **robot**.

## Rij maar

Druk een paar keer op **A** op de micro:bit op het scherm.

Rijdt het lampje naar **rechts**? Bij de rand blijft hij staan. ➡️

## Knop B

Sleep nog een ``||input:wanneer knop A wordt ingedrukt||`` naar het werkveld. Klik op het pijltje bij **A** en kies **B**.

```blocks
let robot = game.createSprite(0, 0)
input.onButtonPressed(Button.A, function () {
    robot.move(1)
})
input.onButtonPressed(Button.B, function () {
})
```

**Waarom?** Met knop B laat je de robot zo **draaien**.

## Draaien

Sleep ``||game:robot draai naar rechts met (°) 45||`` **in** het knop-B-blok.

```blocks
let robot = game.createSprite(0, 0)
input.onButtonPressed(Button.A, function () {
    robot.move(1)
})
input.onButtonPressed(Button.B, function () {
    robot.turn(Direction.Right, 45)
})
```

**Wat doet dit blokje?** De robot draait op zijn plek. Hij rijdt nog niet, hij **kijkt** alleen een andere kant op.

## Een kwartslag

Klik op **45** en typ **90**.

```blocks
let robot = game.createSprite(0, 0)
input.onButtonPressed(Button.A, function () {
    robot.move(1)
})
input.onButtonPressed(Button.B, function () {
    robot.turn(Direction.Right, 90)
})
```

**90 graden** is een **kwartslag**: zoals jij de hoek om gaat bij een kruispunt. ↪️

## Rijden en draaien

Druk op **B** en daarna een paar keer op **A**. Welke kant rijdt hij nu op? ⬇️

Kun jij hem met A en B **helemaal rond** laten rijden, langs alle randen?

## 💡 Wat is een algoritme? @showdialog

Een **algoritme** is een **stappenplan**: een lijstje met stappen in de goede volgorde. 📋

Net als een **recept** voor pannenkoeken: eerst het meel, dan de melk, dan bakken. Zet je de stappen in de verkeerde volgorde, dan mislukt het. 🥞

Net deed **jij** de stappen met de knoppen. Nu schrijf je een algoritme, zodat de robot het **zelf** doet.

**Wat:** Nu laat je de robot met knop A+B zelf één kant van het rondje rijden.

**Waarom:** Eén kant is het eerste stukje van je stappenplan.

## Knop A+B

Sleep nog een ``||input:wanneer knop A wordt ingedrukt||`` naar het werkveld. Klik op het pijltje en kies **A + B**.

```blocks
let robot = game.createSprite(0, 0)
input.onButtonPressed(Button.A, function () {
    robot.move(1)
})
input.onButtonPressed(Button.B, function () {
    robot.turn(Direction.Right, 90)
})
input.onButtonPressed(Button.AB, function () {
})
```

**Wat doet dit blokje?** Hier komt je algoritme. Het start als je **A en B tegelijk** indrukt.

## 💡 Wat is een lus? @showdialog

Stel: je juf zegt "doe **4 push-ups**". Dan zegt ze niet vier keer "doe een push-up". Ze zegt het **één** keer, met een **getal** erbij. 💪

Zo werkt een **lus**: de blokjes erin gebeuren **een paar keer achter elkaar**.

![Blokjes die rondgaan in een cirkel met een pijl](https://uitvindlab.nl/microbit/img/lus.png)

## Een lus

Klik op ``||loops:Lussen||`` en sleep ``||loops:keer herhalen||`` **in** het A+B-blok.

```blocks
let robot = game.createSprite(0, 0)
input.onButtonPressed(Button.A, function () {
    robot.move(1)
})
input.onButtonPressed(Button.B, function () {
    robot.turn(Direction.Right, 90)
})
input.onButtonPressed(Button.AB, function () {
    for (let index = 0; index < 4; index++) {
    }
})
```

**Wat doet dit blokje?** Wat erin zit, gebeurt **4 keer**. Precies genoeg om van de ene hoek naar de andere te rijden.

## Rijden in de lus

Klik op ``||game:Spel||`` en sleep ``||game:robot verplaatst door 1||`` **in** de lus.

```blocks
let robot = game.createSprite(0, 0)
input.onButtonPressed(Button.A, function () {
    robot.move(1)
})
input.onButtonPressed(Button.B, function () {
    robot.turn(Direction.Right, 90)
})
input.onButtonPressed(Button.AB, function () {
    for (let index = 0; index < 4; index++) {
        robot.move(1)
    }
})
```

**Wat doet dit blokje?** 4 keer 1 stapje: de robot rijdt **4 lampjes** ver.

## Rustig aan

Klik op ``||basic:Basis||`` en sleep ``||basic:pauzeer (ms)||`` **onder** het rij-blokje in de lus. Typ **300**.

```blocks
let robot = game.createSprite(0, 0)
input.onButtonPressed(Button.A, function () {
    robot.move(1)
})
input.onButtonPressed(Button.B, function () {
    robot.turn(Direction.Right, 90)
})
input.onButtonPressed(Button.AB, function () {
    for (let index = 0; index < 4; index++) {
        robot.move(1)
        basic.pause(300)
    }
})
```

**Waarom?** Zonder pauze rijdt de robot zo snel dat je hem niet ziet bewegen. Nu wacht hij na elk stapje even.

## Eén kant

Klik eerst op het **pijltje in een rondje** onder de micro:bit. Dan begint de robot weer **linksboven**.

Klik dan op **A+B**. Rijdt de robot in z'n eentje naar de hoek **rechtsboven**? 🤖

## 💡 Een lus in een lus @showdialog

Eén kant is klaar. Een rondje heeft **4 kanten**. Bij elke kant doe je hetzelfde: **4 stapjes rijden** en dan **een kwartslag draaien**.

Dat is iets herhalen **binnen** iets dat je herhaalt. Net als bij gym: "doe **3 rondjes**: in elk rondje **10 sprongen** en dan een rondje rennen." 🏃

Daarvoor zet je een **lus in een lus**. De binnenste lus doet één kant. De buitenste lus doet dat **4 keer**. 🔁

**Wat:** Nu zet je je lus in een tweede lus en laat je de robot in elke hoek draaien.

**Waarom:** Zo rijdt de robot alle 4 de kanten, helemaal zelf.

## Een tweede lus

Sleep nog een ``||loops:keer herhalen||`` **in** het A+B-blok, **boven** de lus die er al staat.

```blocks
let robot = game.createSprite(0, 0)
input.onButtonPressed(Button.A, function () {
    robot.move(1)
})
input.onButtonPressed(Button.B, function () {
    robot.turn(Direction.Right, 90)
})
input.onButtonPressed(Button.AB, function () {
    for (let index = 0; index < 4; index++) {
    }
    for (let index2 = 0; index2 < 4; index2++) {
        robot.move(1)
        basic.pause(300)
    }
})
```

**Waarom?** Dit wordt de **buitenste** lus. Die laat de robot straks 4 kanten rijden.

## Lus in de lus

Pak de **onderste** lus vast bij het woordje **herhalen** en sleep hem **in** de nieuwe lus.

```blocks
let robot = game.createSprite(0, 0)
input.onButtonPressed(Button.A, function () {
    robot.move(1)
})
input.onButtonPressed(Button.B, function () {
    robot.turn(Direction.Right, 90)
})
input.onButtonPressed(Button.AB, function () {
    for (let index = 0; index < 4; index++) {
        for (let index2 = 0; index2 < 4; index2++) {
            robot.move(1)
            basic.pause(300)
        }
    }
})
```

Nu zit de ene lus **in** de andere. De binnenste lus rijdt één kant, en dat gebeurt 4 keer.

## Draai in de hoek

Sleep ``||game:robot draai naar rechts met (°) 45||`` **onder** de binnenste lus, maar nog **in** de buitenste lus. Typ **90**.

```blocks
let robot = game.createSprite(0, 0)
input.onButtonPressed(Button.A, function () {
    robot.move(1)
})
input.onButtonPressed(Button.B, function () {
    robot.turn(Direction.Right, 90)
})
input.onButtonPressed(Button.AB, function () {
    for (let index = 0; index < 4; index++) {
        for (let index2 = 0; index2 < 4; index2++) {
            robot.move(1)
            basic.pause(300)
        }
        robot.turn(Direction.Right, 90)
    }
})
```

**Wat doet dit blokje?** Na elke kant maakt de robot een **kwartslag**. Zo gaat hij in elke hoek de bocht om. ↪️

## Het hele rondje

Klik op het **pijltje in een rondje** onder de micro:bit, zodat de robot weer linksboven begint.

Klik op **A+B**. Rijdt de robot helemaal **langs alle randen** en komt hij terug in de hoek? 🎉

## Op je echte micro:bit

Sluit je micro:bit met de **USB-kabel** aan en klik op ``|Downloaden|``.

Druk op **A+B** en kijk hoe je robotje zijn rondje rijdt. Straks doet een echte robotauto precies hetzelfde: **rijden**, **draaien**, **herhalen**. 🚗

![De paarse knop Downloaden linksonder](https://uitvindlab.nl/microbit/img/downloaden.png)

## Klaar! @showdialog

Je hebt je eerste **algoritme** geschreven, met een **lus in een lus**! 🧠

🔑 **Geheime code: ALGORITME**. Typ hem op de lessenpagina bij deze les. Dan krijgt de les een vinkje en verdien je badges!

**Uitdagingen:**

1. Laat de robot **sneller** rijden. Tip: maak de pauze korter.
2. Laat de robot een **kleiner** rondje rijden. Tip: verander het getal in de **binnenste** lus.
3. Laat de robot het rondje **andersom** rijden: kies in het draai-blokje van A+B **links** in plaats van rechts. Tip: dan moet hij ergens anders beginnen. Waar?
