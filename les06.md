# Les 6: Monsterdetector

## Welkom! @showdialog

In veel spellen komen de **monsters** tevoorschijn als het **donker** wordt. 👻

De micro:bit kan meten hoeveel licht er is. In deze les maak je een **monsterdetector**: in het licht is alles veilig, in het donker gaat het alarm af!

**Wat heb je nodig?** Je micro:bit, de USB-kabel en een donker plekje, zoals onder je deken.

## 💡 Wat is een sensor? @showdialog

Jij hebt **ogen** om te zien en **oren** om te horen. Een computer heeft daarvoor **sensoren**. 👀

Een sensor **meet** iets en maakt er een **getal** van. De micro:bit heeft er een paar: voor licht, warmte, schudden en geluid.

Het grappige: de **lichtsensor** zit in de lampjes zelf! Het getal gaat van **0** (pikdonker) tot **255** (heel fel licht).

**Wat:** Nu laat je het lichtniveau als getal zien.

**Waarom:** Zo weet je wat de micro:bit meet, voordat je er een detector van maakt.

## Een getal laten zien

Kijk naar het werkveld: het blok ``||basic:de hele tijd||`` staat al klaar. Sleep ``||basic:toon nummer||`` uit ``||basic:Basis||`` in dat blok.

```blocks
basic.forever(function () {
    basic.showNumber(0)
})
```

**Wat doet dit blokje?** Het laat een getal zien op de lampjes. Nu is dat nog een **0**.

## Het licht meten

Klik op ``||input:Invoer||`` en sleep ``||input:lichtniveau||`` op de **0**.

```blocks
basic.forever(function () {
    basic.showNumber(input.lightLevel())
})
```

**Wat doet dit blokje?** ``||input:lichtniveau||`` is een **rond** blokje: het geeft een getal terug. Hoe lichter, hoe hoger het getal.

## Speel met het licht

Zie je het **zonnetje** linksboven bij de micro:bit op het scherm? Sleep het **omhoog en omlaag**. ☀️

Kijk hoe het getal verandert. Hoe hoog wordt het? En hoe laag?

![Het zonnetje links naast de micro:bit in de simulator, met een schuifje voor het licht](https://uitvindlab.nl/microbit/img/sim-licht.png)

## Weg met het getal

Je weet nu hoe het licht werkt. Sleep ``||basic:toon nummer||`` terug naar het menu aan de linkerkant om het weg te gooien. 🗑️

```blocks
basic.forever(function () {
})
```

**Tip:** een blok dat je naar het menu sleept, verdwijnt. Het ronde blokje erin gaat mee.

## 💡 Wat is als ... anders? @showdialog

Jij maakt de hele dag keuzes. **Als** het regent, neem je een jas. **Anders** niet. ☔

De micro:bit kan dat ook! Hij stelt een **vraag** en kiest dan de ene of de andere weg.

Onze vraag is: **is het donker?** Ja: laat een spook zien. Nee: laat een blij gezicht zien.

![Een splitsing in de weg: is het donker? Ja gaat naar een spook, nee gaat naar een blij gezicht](https://uitvindlab.nl/microbit/img/als-dan.png)

**Wat:** Nu laat je de micro:bit vragen: is het donker?

**Waarom:** Je detector moet weten wanneer de monsters komen.

## Een keuze maken

Klik op ``||logic:Logisch||`` en sleep ``||logic:als dan anders||`` in ``||basic:de hele tijd||``.

```blocks
basic.forever(function () {
    if (true) {
    } else {
    }
})
```

**Wat doet dit blokje?** Het heeft twee vakjes: **dan** en **anders**. Is het antwoord op de vraag **ja**, dan gebeurt wat bij **dan** staat. Anders gebeurt wat bij **anders** staat.

## Een vraag stellen

Sleep uit ``||logic:Logisch||`` het blokje ``||logic:0 < 0||`` op het woord **waar**.

```blocks
basic.forever(function () {
    if (0 < 0) {
    } else {
    }
})
```

**Wat doet dit blokje?** Het teken **<** betekent **kleiner dan**. Het blokje vraagt: is het linker getal kleiner dan het rechter?

## Het licht in de vraag

Sleep ``||input:lichtniveau||`` uit ``||input:Invoer||`` op de **eerste 0**.

```blocks
basic.forever(function () {
    if (input.lightLevel() < 0) {
    } else {
    }
})
```

**Wat doet dit blokje?** Nu vraagt de micro:bit: is het licht kleiner dan 0? Dat klopt nooit, dus we maken het getal groter.

## Wanneer is het donker?

Klik op de **tweede 0** en typ **50**.

```blocks
basic.forever(function () {
    if (input.lightLevel() < 50) {
    } else {
    }
})
```

**Wat staat er nu?** _Als het lichtniveau kleiner is dan 50._ Dat betekent: **als het donker is**. 🌙

## 🧩 Nu: spook of blij gezicht @showdialog

**Wat:** In het donker zie je een spook, anders een blij gezicht.

**Waarom:** Zo zie je meteen of het veilig is.

## Een plaatje bij dan

Sleep ``||basic:toon pictogram||`` uit ``||basic:Basis||`` in het vakje **dan**.

```blocks
basic.forever(function () {
    if (input.lightLevel() < 50) {
        basic.showIcon(IconNames.Heart)
    } else {
    }
})
```

Dit plaatje komt alleen als het **donker** is.

## Kies het spook

Klik op het pijltje naast het hart en kies het **spook**. 👻

```blocks
basic.forever(function () {
    if (input.lightLevel() < 50) {
        basic.showIcon(IconNames.Ghost)
    } else {
    }
})
```

## Een plaatje bij anders

Sleep nog een ``||basic:toon pictogram||`` in het vakje **anders**.

```blocks
basic.forever(function () {
    if (input.lightLevel() < 50) {
        basic.showIcon(IconNames.Ghost)
    } else {
        basic.showIcon(IconNames.Heart)
    }
})
```

Dit plaatje komt als het **niet** donker is.

## Kies het blije gezicht

Klik op het pijltje en kies het **blije gezicht**. 😀

```blocks
basic.forever(function () {
    if (input.lightLevel() < 50) {
        basic.showIcon(IconNames.Ghost)
    } else {
        basic.showIcon(IconNames.Happy)
    }
})
```

## Maak het donker

Sleep het **zonnetje** helemaal naar **beneden**. Komt het spook tevoorschijn? 👻

Sleep het daarna weer **omhoog**. Is het blije gezicht terug?

![Het zonnetje links naast de micro:bit in de simulator, met een schuifje voor het licht](https://uitvindlab.nl/microbit/img/sim-licht.png)

## 🧩 Nu: het alarm @showdialog

**Wat:** Je laat een eng geluid horen als het donker is.

**Waarom:** Een alarm moet je ook kunnen horen, niet alleen zien.

## Alarm!

Klik op ``||music:Muziek||`` en sleep ``||music:speel giechelen tot het klaar is||`` **onder** het spook.

```blocks
basic.forever(function () {
    if (input.lightLevel() < 50) {
        basic.showIcon(IconNames.Ghost)
        music.play(music.builtinPlayableSoundEffect(soundExpression.giggle), music.PlaybackMode.UntilDone)
    } else {
        basic.showIcon(IconNames.Happy)
    }
})
```

**Wat doet dit blokje?** Het speelt een geluidje. Omdat het bij **dan** staat, hoor je het alleen in het donker.

## Een eng geluid

Klik op het pijltje bij **giechelen** en kies **mysterieus**. 🔊

```blocks
basic.forever(function () {
    if (input.lightLevel() < 50) {
        basic.showIcon(IconNames.Ghost)
        music.play(music.builtinPlayableSoundEffect(soundExpression.mysterious), music.PlaybackMode.UntilDone)
    } else {
        basic.showIcon(IconNames.Happy)
    }
})
```

**Tip:** geluid hoor je op een micro:bit V2 (met luidsprekertje). Op de computer hoor je het via de speakers.

## Test je alarm

Maak het weer **donker** met het zonnetje. Zie je het spook **en** hoor je het enge geluid? 😱

Maak het licht: dan is het stil en zie je het blije gezicht.

## 🧩 Nu: op monsterjacht @showdialog

**Wat:** Je zet je detector op je echte micro:bit.

**Waarom:** Pas dan meet hij het echte licht in je kamer.

**Nodig:** Een donker plekje, zoals onder je deken.

## Op je echte micro:bit

Sluit je micro:bit met de **USB-kabel** aan en klik op de paarse knop ``|Downloaden|``.

![De paarse knop Downloaden linksonder](https://uitvindlab.nl/microbit/img/downloaden.png)

## Op monsterjacht

Leg je **hand** over de lampjes, of kruip met de micro:bit onder je **deken**. Komt het spook? 🔦

Werkt het niet goed? Het licht is in elke kamer anders. Probeer dan een ander getal dan **50**.

## Klaar! @showdialog

Je bent nu een echte uitvinder! 🌟 Je hebt een **sensor** gebruikt en de micro:bit laten **kiezen** met **als ... anders**.

🔑 **Geheime code: SPOOKJAGER**. Typ hem op de lessenpagina bij deze les. Dan krijgt de les een vinkje en verdien je badges!

**Uitdagingen:**

1. Gaat het alarm te snel of te laat af? Verander de **50** in een ander getal.
2. Zet ook een geluid bij **anders**, bijvoorbeeld **blij**, zodat je hoort dat het veilig is.
3. Klik op het **plusje** onderaan het ``||logic:als||`` blok. Maak een **schemer**-stand: als het lichtniveau kleiner is dan **120**, laat je het **meh**-gezicht zien.
