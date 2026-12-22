# Les 2: Knoppen

## Welkom! @showdialog

De micro:bit heeft twee **knoppen**: **A** links en **B** rechts.

In deze les bepaal jij wat er gebeurt als je erop drukt. Knop A maakt de micro:bit **blij** 😀, knop B maakt hem **verdrietig**, en samen geven ze een **hart**.

![De micro:bit met links knop A en rechts knop B](https://uitvindlab.nl/microbit/img/microbit.png)

## 💡 Wat is een gebeurtenis? @showdialog

Een **gebeurtenis** is iets dat ineens gebeurt, zoals de **deurbel** die gaat. 🔔

Jij zit niet de hele dag naar de deur te kijken. Je doet gewoon je ding, en pas **als de bel gaat** loop je naar de deur.

De micro:bit doet dat ook. Hij **wacht** tot er iets gebeurt, bijvoorbeeld dat jij op een knop drukt. Pas dan doet hij wat er in het blok staat.

**Wat:** Nu laat je knop A een blij gezicht zien.

**Waarom:** Zo maak je je eerste gebeurtenis-blok.

## Knop A

Klik op ``||input:Invoer||`` en sleep ``||input:wanneer knop A wordt ingedrukt||`` naar het werkveld.

```blocks
input.onButtonPressed(Button.A, function () {
})
```

**Wat doet dit blokje?** Het is een **gebeurtenis-blok**: het wacht tot iemand op knop A drukt. De blokken ``||basic:bij opstarten||`` en ``||basic:de hele tijd||`` mag je gewoon laten staan.

## Een plaatje

Klik op ``||basic:Basis||`` en sleep ``||basic:toon pictogram||`` **in** het knop-A-blok.

```blocks
input.onButtonPressed(Button.A, function () {
    basic.showIcon(IconNames.Heart)
})
```

**Wat doet dit blokje?** Je kent hem al uit les 1: hij zet een plaatje op de lampjes. Maar nu gebeurt dat pas **als je op A drukt**.

## Kies het blije gezicht

Klik op het pijltje naast het hart en kies het **blije gezicht**. 😀

```blocks
input.onButtonPressed(Button.A, function () {
    basic.showIcon(IconNames.Happy)
})
```

**Tip:** in de lijst heet dit plaatje **blij**. Houd je muis erboven om de naam te zien.

## Probeer het

Kijk naar de micro:bit op het scherm. Hij doet nog **niks**: hij wacht!

Klik nu op knop **A**. Zie je het blije gezicht? 😀

## 🧩 Nu: knop B maakt hem verdrietig @showdialog

**Wat:** Je geeft knop B een eigen blok met een verdrietig gezicht.

**Waarom:** Elke knop heeft zijn eigen gebeurtenis nodig.

## Een blok voor knop B

Sleep nog een ``||input:wanneer knop A wordt ingedrukt||`` naar het werkveld. Klik op de **A** in het nieuwe blok en kies **B**.

```blocks
input.onButtonPressed(Button.A, function () {
    basic.showIcon(IconNames.Happy)
})
input.onButtonPressed(Button.B, function () {
})
```

**Waarom B kiezen?** Twee blokken voor dezelfde knop kan niet. Dan wordt er één **grijs** en doet hij niks.

## Nog een plaatje

Sleep ``||basic:toon pictogram||`` **in** het knop-B-blok.

```blocks
input.onButtonPressed(Button.A, function () {
    basic.showIcon(IconNames.Happy)
})
input.onButtonPressed(Button.B, function () {
    basic.showIcon(IconNames.Heart)
})
```

**Let op:** zet hem echt **in** het B-blok, niet onder het blije gezicht.

## Kies het verdrietige gezicht

Klik op het pijltje naast het hart en kies het **verdrietige gezicht**. 😢

```blocks
input.onButtonPressed(Button.A, function () {
    basic.showIcon(IconNames.Happy)
})
input.onButtonPressed(Button.B, function () {
    basic.showIcon(IconNames.Sad)
})
```

**Tip:** in de lijst heet dit plaatje **verdrietig**.

## Probeer het

Klik op de micro:bit op het scherm op **A**, en dan op **B**. Blij, verdrietig, blij, verdrietig...

Zie je dat het plaatje **blijft staan** tot je op een andere knop drukt?

## 🧩 Nu: samen een hart @showdialog

**Wat:** Druk je A en B tegelijk in, dan verschijnt er een hart.

**Waarom:** Zo krijgt je programma drie gebeurtenissen die elk iets anders doen.

## Allebei tegelijk

Sleep nog een ``||input:wanneer knop A wordt ingedrukt||`` naar het werkveld. Klik op de **A** en kies **A+B**.

```blocks
input.onButtonPressed(Button.A, function () {
    basic.showIcon(IconNames.Happy)
})
input.onButtonPressed(Button.B, function () {
    basic.showIcon(IconNames.Sad)
})
input.onButtonPressed(Button.AB, function () {
})
```

**Wat betekent A+B?** Dit blok gaat af als je **allebei de knoppen tegelijk** indrukt.

## Een hart

Sleep ``||basic:toon pictogram||`` **in** het A+B-blok. ❤️

```blocks
input.onButtonPressed(Button.A, function () {
    basic.showIcon(IconNames.Happy)
})
input.onButtonPressed(Button.B, function () {
    basic.showIcon(IconNames.Sad)
})
input.onButtonPressed(Button.AB, function () {
    basic.showIcon(IconNames.Heart)
})
```

**Handig:** het hart staat er al in, dus je hoeft niks te kiezen.

## Probeer het

Op de micro:bit op het scherm is een extra knopje **A+B** verschenen. Klik erop. Zie je het hart? ❤️

Je programma heeft nu **drie gebeurtenissen**: A, B en A+B. Elke gebeurtenis heeft zijn eigen blok.

## 🧩 Nu: op je echte micro:bit @showdialog

**Wat:** Je zet je programma op je echte micro:bit.

**Waarom:** Dan druk je op echte knoppen in plaats van met de muis.

## Op je echte micro:bit

Sluit je micro:bit met de **USB-kabel** aan op de computer en klik op de paarse knop ``|Downloaden|``.

![De paarse knop Downloaden linksonder](https://uitvindlab.nl/microbit/img/downloaden.png)

## Druk op de echte knoppen

Druk op **A** en op **B**. Voor het hart druk je ze **allebei tegelijk** in. 🎉

Op de echte micro:bit is er geen knop A+B. Je gebruikt gewoon twee vingers!

## Klaar! @showdialog

Super! Nu weet je wat een **gebeurtenis** is en hoe knoppen werken. 🌟

🔑 **Geheime code: KNOPPENKONING**. Typ hem op de lessenpagina bij deze les. Dan krijgt de les een vinkje en verdien je badges!

**Uitdagingen:**

1. Laat bij knop B een **spook** zien in plaats van het verdrietige gezicht. 👻
2. Vervang het hart door ``||basic:toon lichtjes||`` en klik zelf de lampjes aan voor je **eigen plaatje**.
3. Sleep ``||input:bij schudden||`` uit ``||input:Invoer||`` naar het werkveld. Laat een **verrast** gezicht zien als je de micro:bit schudt.
