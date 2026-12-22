# Les 8: Geheime berichten

## Welkom! @showdialog

Micro:bits kunnen met elkaar **praten** via de **radio**, zonder draadjes! 📡

In deze les stuur je geheime berichten van de ene micro:bit naar de andere: een **woord** met knop A en een **hartje** met knop B.

**Wat heb je nodig?** Eén micro:bit is genoeg om te oefenen: op het scherm verschijnt vanzelf een **tweede micro:bit**. Heb je er echt twee? Dan kun je straks berichten sturen naar een vriend of vriendin.

## 💡 Wat is radio? @showdialog

Ken je een **walkietalkie**? Jij praat in de ene, en een vriend hoort je in de andere. 📻

Dat gaat met **radiogolven**. Die zijn **onzichtbaar** en vliegen door de lucht, zelfs door muren heen.

Elke micro:bit heeft een klein **radiootje** ingebouwd. Daarmee kan hij berichten **versturen** en **ontvangen**.

## 💡 Wat is een radiogroep? @showdialog

Stel je voor dat de hele klas tegelijk walkietalkies gebruikt. Wat een herrie! 🙉

Daarom kies je een **groep**: een getal van **0 tot 255**. Het werkt als een **geheim kanaal**.

Alleen micro:bits in **dezelfde groep** horen elkaar. De rest hoort niets. 🤫

**Wat:** Nu kies je een geheim kanaal en laat je knop A het woord HOI versturen.

**Waarom:** Zo weet je micro:bit met wie hij praat en wat hij moet zeggen.

## Kies een groep

Klik op ``||radio:Radio||`` en sleep ``||radio:Radio instellen groep 1||`` in ``||basic:bij opstarten||``.

```blocks
radio.setGroup(1)
```

**Waarom bij opstarten?** De micro:bit moet maar **één keer** weten in welke groep hij zit, meteen als hij aangaat.

## Je geheime getal

Klik op de **1** en typ je eigen **geheime getal**, bijvoorbeeld **7**.

```blocks
radio.setGroup(7)
```

**Tip:** wil je straks met een vriend berichten sturen? Dan moeten jullie **hetzelfde getal** kiezen.

## Knop A

Sleep ``||input:wanneer knop A wordt ingedrukt||`` uit ``||input:Invoer||`` naar het werkveld.

```blocks
radio.setGroup(7)
input.onButtonPressed(Button.A, function () {
})
```

## Een woord versturen

Sleep ``||radio:Radio verzend zin||`` uit ``||radio:Radio||`` in het knop-A-blok.

```blocks
radio.setGroup(7)
input.onButtonPressed(Button.A, function () {
    radio.sendString("")
})
```

**Wat doet dit blokje?** Het stuurt een woord de lucht in, naar alle micro:bits in jouw groep. Een **zin** is gewoon een stukje tekst.

## Wat wil je zeggen?

Klik in het witte vakje en typ **HOI**. 👋

```blocks
radio.setGroup(7)
input.onButtonPressed(Button.A, function () {
    radio.sendString("HOI")
})
```

**Tip:** houd het kort. Een lang woord duurt lang om voorbij te schuiven.

## 🧩 Nu: het bericht ontvangen @showdialog

**Wat:** De micro:bit luistert naar woorden en laat zien wat er binnenkomt.

**Waarom:** Een bericht sturen heeft geen zin als niemand luistert.

## Luisteren

Sleep ``||radio:wanneer de radio ontvangt ontvangenTekenreeks||`` uit ``||radio:Radio||`` naar het werkveld.

```blocks
radio.setGroup(7)
input.onButtonPressed(Button.A, function () {
    radio.sendString("HOI")
})
radio.onReceivedString(function (receivedString) {
})
```

**Wat doet dit blokje?** Dit is het **oor** van de micro:bit. Komt er een woord binnen, dan doet hij wat erin staat.

## Laat het zien

Sleep ``||basic:toon tekens||`` uit ``||basic:Basis||`` in het radioblok.

```blocks
radio.setGroup(7)
input.onButtonPressed(Button.A, function () {
    radio.sendString("HOI")
})
radio.onReceivedString(function (receivedString) {
    basic.showString("Hello!")
})
```

## Het echte bericht

Sleep het blokje ``||variables:ontvangenTekenreeks||`` uit de bovenkant van het radioblok op **Hello!**.

```blocks
radio.setGroup(7)
input.onButtonPressed(Button.A, function () {
    radio.sendString("HOI")
})
radio.onReceivedString(function (receivedString) {
    basic.showString(receivedString)
})
```

**Wat doet dit blokje?** ``||variables:ontvangenTekenreeks||`` is een doosje met het woord dat **binnenkwam**. Zo laat je precies zien wat de ander stuurde.

## Stuur HOI

Kijk: er zijn nu **twee micro:bits** op het scherm! Druk bij de **eerste** op knop **A**.

Zie je **HOI** voorbij schuiven op de **tweede**? 📨

![Twee micro:bits naast elkaar in de simulator](https://uitvindlab.nl/microbit/img/sim-twee-microbits.png)

## 🧩 Nu: een geheime code @showdialog

**Wat:** Met knop B stuur je geen woord, maar een getal.

**Waarom:** Een getal kan een geheime code zijn die alleen jullie snappen.

## Knop B

Sleep nog een ``||input:wanneer knop A wordt ingedrukt||`` naar het werkveld. Klik op het pijltje en kies **B**.

```blocks
radio.setGroup(7)
input.onButtonPressed(Button.A, function () {
    radio.sendString("HOI")
})
radio.onReceivedString(function (receivedString) {
    basic.showString(receivedString)
})
input.onButtonPressed(Button.B, function () {
})
```

**Tip:** het blok is eerst **grijs**, omdat er al een blok voor knop A is. Kies **B** en hij doet weer mee.

## Een getal versturen

Sleep ``||radio:Radio verzend nummer 0||`` uit ``||radio:Radio||`` in het knop-B-blok.

```blocks
radio.setGroup(7)
input.onButtonPressed(Button.A, function () {
    radio.sendString("HOI")
})
radio.onReceivedString(function (receivedString) {
    basic.showString(receivedString)
})
input.onButtonPressed(Button.B, function () {
    radio.sendNumber(0)
})
```

**Wat doet dit blokje?** Het stuurt geen woord, maar een **getal**. Handig voor **geheime codes**!

## Een geheime code

Klik op de **0** en typ **1**.

```blocks
radio.setGroup(7)
input.onButtonPressed(Button.A, function () {
    radio.sendString("HOI")
})
radio.onReceivedString(function (receivedString) {
    basic.showString(receivedString)
})
input.onButtonPressed(Button.B, function () {
    radio.sendNumber(1)
})
```

**Geheime code:** jullie spreken af dat **1** betekent: _ik vind je lief!_ Alleen jullie weten dat. 🕵️

## 🧩 Nu: het hartje ontvangen @showdialog

**Wat:** Komt er een getal binnen, dan laat de micro:bit een hart zien.

**Waarom:** Zo wordt jouw geheime code een hartje op de andere micro:bit.

## Luisteren naar getallen

Sleep ``||radio:wanneer de radio ontvangt ontvangenNummer||`` uit ``||radio:Radio||`` naar het werkveld.

```blocks
radio.setGroup(7)
input.onButtonPressed(Button.A, function () {
    radio.sendString("HOI")
})
radio.onReceivedString(function (receivedString) {
    basic.showString(receivedString)
})
input.onButtonPressed(Button.B, function () {
    radio.sendNumber(1)
})
radio.onReceivedNumber(function (receivedNumber) {
})
```

**Let op:** dit is een **ander** radioblok dan bij stap 6. Dit oor luistert naar **getallen**, het andere naar **woorden**.

## Een hartje

Sleep ``||basic:toon pictogram||`` uit ``||basic:Basis||`` in het nieuwe radioblok. Laat het **hart** staan. ❤️

```blocks
radio.setGroup(7)
input.onButtonPressed(Button.A, function () {
    radio.sendString("HOI")
})
radio.onReceivedString(function (receivedString) {
    basic.showString(receivedString)
})
input.onButtonPressed(Button.B, function () {
    radio.sendNumber(1)
})
radio.onReceivedNumber(function (receivedNumber) {
    basic.showIcon(IconNames.Heart)
})
```

Komt er een getal binnen? Dan laat de micro:bit een **hart** zien.

## Stuur een hartje

Druk bij de **eerste** micro:bit op knop **B**. Verschijnt er een **hart** op de **tweede**? ❤️

Druk nu bij de **tweede** op knop **A**. Krijgt de eerste een **HOI**? Het werkt beide kanten op!

## 🧩 Nu: geheime agenten @showdialog

**Wat:** Je zet je programma op twee echte micro:bits.

**Waarom:** Dan kun je echt berichten sturen naar iemand anders.

**Nodig:** Een tweede micro:bit en iemand om mee te spelen.

## Op twee echte micro:bits

Heb je er twee? Sluit de eerste aan met de **USB-kabel** en klik op ``|Downloaden|``. Doe daarna **hetzelfde** met de tweede.

![De paarse knop Downloaden linksonder](https://uitvindlab.nl/microbit/img/downloaden.png)

**Waarom twee keer?** Allebei moeten ze **hetzelfde programma** hebben, en dus ook **dezelfde groep**.

## Geheime agenten

Geef één micro:bit aan iemand anders. Ga een stukje uit elkaar staan, of zelfs in een **andere kamer**.

Stuur elkaar **HOI** en hartjes. Hoe ver kun je gaan? 🕵️

## Klaar! @showdialog

Je bent nu een echte **geheim agent**! 🌟 Je hebt berichten door de lucht gestuurd met **radio**.

**Uitdagingen:**

1. Verander **HOI** in een ander geheim woord, zoals je lievelingsdier.
2. Laat het hart na een seconde weer verdwijnen met ``||basic:pauzeer (ms)||`` en ``||basic:wis scherm||``.
3. Verzin een **geheime code**: bij **schudden** stuur je nummer **2**. Laat de ontvanger met een ``||logic:als||`` blok kijken: is ``||variables:ontvangenNummer||`` gelijk aan 2? Laat dan het **huis** zien. Dat betekent: _kom naar huis!_ 🏠
