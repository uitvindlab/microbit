# Les 1: Hallo!

## Welkom! @showdialog

Hoi! Dit is je **micro:bit**: een klein computertje. 👋

Het heeft **25 lampjes** (die vormen samen een schermpje), twee **knoppen** (A en B) en allerlei slimme sensoren.

In deze les laat je de micro:bit **jouw naam** zien en een **kloppend hart**. 💖

![De micro:bit met de lampjes in het midden en links en rechts knop A en B](https://uitvindlab.nl/microbit/img/microbit.png)

## Zo werkt een les @showdialog

Bovenaan staat steeds **één opdracht**. Doe die, en klik dan op **Volgende**.

Links zie je een **micro:bit op het scherm**. Die doet meteen wat jouw blokjes zeggen. Zo kun je alles uitproberen voordat je het op je echte micro:bit zet.

Klik bij elke stap op het **lampje** onder de opdracht. Dan zie je welke blokjes je nodig hebt en wat ze doen. 💡

## Twee blokken staan klaar

Kijk naar het werkveld. Daar staan al twee blokken: ``||basic:bij opstarten||`` en ``||basic:de hele tijd||``.

```blocks
basic.forever(function () {
})
```

**bij opstarten** doet wat erin zit **één keer**, als de micro:bit aangaat. **de hele tijd** doet wat erin zit **steeds opnieuw**, zolang de micro:bit aan staat.

## 🧩 Nu: je naam op het scherm @showdialog

**Wat:** Je laat je eigen naam over de lampjes schuiven.

**Waarom:** Zo zegt je micro:bit hallo, en leer je hoe je een blokje in **bij opstarten** zet.

## Tekst laten zien

Klik op ``||basic:Basis||`` en sleep ``||basic:toon tekens||`` **in** het blok ``||basic:bij opstarten||``.

```blocks
basic.showString("Hello!")
```

**Wat doet dit blokje?** Het laat letters één voor één over de lampjes schuiven, van rechts naar links. Zo kan de micro:bit een woord laten zien, ook al heeft hij maar 25 lampjes.

## Kijk wat er gebeurt

Kijk naar de micro:bit op het scherm. Zie je **Hello!** voorbij schuiven? 👀

Gaat het te snel? Klik op het **pijltje in een rondje** onder de micro:bit, dan begint hij opnieuw.

## Je eigen naam

Klik in het blokje op het woord **Hello!** en typ **je eigen naam**.

```blocks
basic.showString("Sam")
```

**Tip:** je mag ook iets anders typen, zoals "Hoi!" of je lievelingsdier.

## Probeer het

Kijk weer naar de micro:bit op het scherm. Schuift jouw naam voorbij? 🎉

## 🧩 Nu: een kloppend hart @showdialog

**Wat:** Je maakt een hart dat steeds groot en klein wordt.

**Waarom:** Zo zie je het verschil tussen **bij opstarten** en **de hele tijd**.

## Een hart

Sleep ``||basic:toon pictogram||`` **in** het blok ``||basic:de hele tijd||``.

```blocks
basic.showString("Sam")
basic.forever(function () {
    basic.showIcon(IconNames.Heart)
})
```

**Wat doet dit blokje?** Het zet een **plaatje** op de lampjes. Er zijn er heel veel: een hart, een gezichtje, een eend, een spook...

## Een tweede plaatje

Sleep nog een ``||basic:toon pictogram||`` **onder** het eerste, ook in ``||basic:de hele tijd||``.

```blocks
basic.showString("Sam")
basic.forever(function () {
    basic.showIcon(IconNames.Heart)
    basic.showIcon(IconNames.Heart)
})
```

De blokken in **de hele tijd** gebeuren **na elkaar**, van boven naar beneden. Daarna begint hij weer bovenaan.

## Kies het kleine hart

Klik in het **tweede** blokje op het pijltje naast het hart. Kies het **kleine hart**.

```blocks
basic.showString("Sam")
basic.forever(function () {
    basic.showIcon(IconNames.Heart)
    basic.showIcon(IconNames.SmallHeart)
})
```

Nu wisselen ze elkaar af: groot, klein, groot, klein... Net als een hart dat klopt! 💓

## Kijk naar je hart

Kijk naar de micro:bit op het scherm. Eerst je naam, en daarna klopt het hart.

Zie je dat je naam maar **één keer** komt, en het hart **steeds** blijft kloppen? Dat is het verschil tussen **bij opstarten** en **de hele tijd**.

## 💡 Programmeren @showdialog

Wat je net deed heet **programmeren**: je vertelt een computer stap voor stap wat hij moet doen. 🧑‍💻

Die stappen samen heten een **programma**. Een computer doet **precies** wat er staat, niet meer en niet minder. Typ je je naam verkeerd, dan laat hij hem ook verkeerd zien!

**Wat:** Nu zet je je programma op je echte micro:bit.

**Waarom:** Dan zie je je naam en je hart op echte lampjes.

**Nodig:** Je micro:bit en de USB-kabel.

## Op je echte micro:bit

Sluit je micro:bit met de **USB-kabel** aan op de computer.

Klik onderaan op de paarse knop ``|Downloaden|``. De eerste keer vraagt de computer of hij met de micro:bit mag praten: klik op je micro:bit en dan op **Verbinden**.

![De paarse knop Downloaden linksonder](https://uitvindlab.nl/microbit/img/downloaden.png)

## Kijk naar je micro:bit

Op de achterkant knippert een **geel lampje** zolang je programma erop gezet wordt. Daarna start hij vanzelf.

Zie je je naam en het kloppende hart op je echte micro:bit? 🎉

## Klaar! @showdialog

Goed gedaan! Je hebt je eerste programma gemaakt. 🌟

🔑 **Geheime code: HARTSLAG**. Typ hem op de lessenpagina bij deze les. Dan krijgt de les een vinkje en verdien je badges!

**Uitdagingen:**

1. Kies in plaats van het hart een ander plaatje, zoals de **eend** of het **spook**.
2. Zet een derde ``||basic:toon pictogram||`` erbij, zodat je een filmpje van drie plaatjes krijgt.
3. Zet ook een ``||basic:toon tekens||`` in **de hele tijd**. Wat gebeurt er nu met je naam?
