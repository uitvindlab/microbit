# Les 4: Diamantenteller

## Welkom! @showdialog

Ga je op diamantenjacht? Elke keer als je een diamant vindt, druk je op knop **A**. 💎

De micro:bit **telt mee** en onthoudt hoeveel diamanten je hebt.

Met knop **B** begin je weer bij nul.

## 💡 Wat is een variabele? @showdialog

Een **variabele** is een **doosje met een naam erop**. In het doosje zit een getal. 📦

Ons doosje heet **diamanten**. Vind je een diamant, dan stop je er één bij. Wil je weten hoeveel je er hebt, dan kijk je in het doosje.

Zo kan de micro:bit iets **onthouden**.

![Een doosje met het label diamanten, met een getal erin](https://uitvindlab.nl/microbit/img/variabele.png)

**Wat:** Nu maak je het doosje **diamanten** en laat je het bij 0 beginnen.

**Waarom:** Zonder doosje kan de micro:bit niks onthouden.

## Maak een variabele

Klik op ``||variables:Variabelen||`` en dan op **Maak een variabele...** Typ **diamanten** en klik op **OK**.

```blocks
let diamanten = 0
```

**Wat gebeurt er?** In ``||variables:Variabelen||`` staan nu nieuwe blokjes met de naam **diamanten**. Je doosje is klaar!

## Begin bij 0

Sleep ``||variables:stel diamanten in op 0||`` **in** ``||basic:bij opstarten||``.

```blocks
let diamanten = 0
```

**Waarom?** Bij het begin heb je nog **0** diamanten. Zo weet je zeker dat het doosje leeg begint.

## 🧩 Nu: knop A telt een diamant @showdialog

**Wat:** Elke keer als je op A drukt, komt er een diamant bij en zie je het aantal.

**Waarom:** Zo houdt de micro:bit bij hoeveel diamanten je hebt gevonden.

## Knop A

Klik op ``||input:Invoer||`` en sleep ``||input:wanneer knop A wordt ingedrukt||`` naar het werkveld.

```blocks
let diamanten = 0
input.onButtonPressed(Button.A, function () {
})
```

**Wat doet dit blokje?** Het wacht tot je op A drukt. Knop A betekent: "Ik heb een diamant gevonden!"

## Een diamant erbij

Sleep ``||variables:verander diamanten met 1||`` **in** het knop-A-blok.

```blocks
let diamanten = 0
input.onButtonPressed(Button.A, function () {
    diamanten += 1
})
```

**Wat doet dit blokje?** Het stopt **1** diamant extra in het doosje. Had je er 3, dan heb je er nu 4.

## Laat een getal zien

Klik op ``||basic:Basis||`` en sleep ``||basic:toon nummer||`` **onder** ``||variables:verander diamanten met 1||``.

```blocks
let diamanten = 0
input.onButtonPressed(Button.A, function () {
    diamanten += 1
    basic.showNumber(0)
})
```

**Let op:** zo laat hij nog steeds een **0** zien. Hij weet nog niet dat hij in het doosje moet kijken.

## Kijk in het doosje

Sleep het ronde blokje ``||variables:diamanten||`` op de **0** in ``||basic:toon nummer||``.

```blocks
let diamanten = 0
input.onButtonPressed(Button.A, function () {
    diamanten += 1
    basic.showNumber(diamanten)
})
```

**Wat doet dit blokje?** Het ronde blokje **diamanten** betekent: "wat zit er nu in het doosje?" Zo zie je het echte aantal.

## Tel maar!

Klik op de micro:bit op het scherm een paar keer op knop **A**. Telt hij mee? 1, 2, 3... 💎

Vanaf **10** schuift het getal voorbij, net als je naam in les 1.

## 🧩 Nu: knop B begint opnieuw @showdialog

**Wat:** Met knop B maak je het doosje weer leeg.

**Waarom:** Dan kun je een nieuwe jacht beginnen bij 0.

## Een blok voor knop B

Sleep nog een ``||input:wanneer knop A wordt ingedrukt||`` naar het werkveld. Klik op de **A** in het nieuwe blok en kies **B**.

```blocks
let diamanten = 0
input.onButtonPressed(Button.A, function () {
    diamanten += 1
    basic.showNumber(diamanten)
})
input.onButtonPressed(Button.B, function () {
})
```

**Waarom B?** Met knop **B** maak je het doosje weer leeg. Twee blokken voor dezelfde knop kan niet: dan wordt er één grijs.

## Weer naar nul

Sleep ``||variables:stel diamanten in op 0||`` **in** het knop-B-blok.

```blocks
let diamanten = 0
input.onButtonPressed(Button.A, function () {
    diamanten += 1
    basic.showNumber(diamanten)
})
input.onButtonPressed(Button.B, function () {
    diamanten = 0
})
```

**Wat is het verschil?** ``||variables:verander||`` doet er iets **bij**. ``||variables:stel in op||`` maakt het doosje leeg en stopt er precies dat getal in, hier een **0**.

## Laat het weer zien

Sleep ``||basic:toon nummer||`` **onder** ``||variables:stel diamanten in op 0||``.

```blocks
let diamanten = 0
input.onButtonPressed(Button.A, function () {
    diamanten += 1
    basic.showNumber(diamanten)
})
input.onButtonPressed(Button.B, function () {
    diamanten = 0
    basic.showNumber(0)
})
```

**Waarom?** Anders zie je niet dat je teller weer op nul staat.

## Kijk weer in het doosje

Sleep het ronde blokje ``||variables:diamanten||`` op de **0** in het knop-B-blok.

```blocks
let diamanten = 0
input.onButtonPressed(Button.A, function () {
    diamanten += 1
    basic.showNumber(diamanten)
})
input.onButtonPressed(Button.B, function () {
    diamanten = 0
    basic.showNumber(diamanten)
})
```

**Tip:** een gewone 0 werkt hier ook. Maar met **diamanten** laat hij zien wat er **echt** in het doosje zit. Zo weet je zeker dat het leeg is.

## Probeer het

Klik een paar keer op **A**. Klik dan op **B**: zie je de **0**?

Klik weer op **A**. Begint hij opnieuw bij **1**?

## 🧩 Nu: op diamantenjacht @showdialog

**Wat:** Je zet je teller op je echte micro:bit.

**Waarom:** Dan kun je overal diamanten tellen.

## Op je echte micro:bit

Sluit je micro:bit met de **USB-kabel** aan op de computer en klik op de paarse knop ``|Downloaden|``.

![De paarse knop Downloaden linksonder](https://uitvindlab.nl/microbit/img/downloaden.png)

## Op diamantenjacht

Druk op **A** voor elke diamant die je vindt. Nu kun je overal tellen! 🎉

**Goed om te weten:** gaat de micro:bit uit, dan vergeet hij wat er in het doosje zat. Als hij weer aangaat, begint hij bij **0**.

## Klaar! @showdialog

Goed gedaan! Je hebt je eerste **variabele** gemaakt. 🌟

🔑 **Geheime code: DIAMANT**. Typ hem op de lessenpagina bij deze les. Dan krijgt de les een vinkje en verdien je badges!

**Uitdagingen:**

1. Laat er bij knop A in één keer **10** diamanten bijkomen. Hoe snel ben je rijk? 💰
2. Maak een blok voor **A+B** dat een diamant **uitgeeft**: ``||variables:verander diamanten met -1||``.
3. Laat een **ja** zien als je **10 diamanten of meer** hebt. Gebruik ``||logic:als … dan||`` met een vergelijking uit ``||logic:Logisch||``.
