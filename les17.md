# Les 17: Schattenjacht

## Welkom! @showdialog

Iemand verstopt een micro:bit: dat is de **schat**. 💎 Jij zoekt hem met een tweede micro:bit: de **zoeker**.

De schat roept steeds via de radio: "Hier ben ik!" De zoeker luistert hoe **hard** dat roepen binnenkomt. Hoe dichterbij, hoe hoger de piep en hoe voller het scherm.

**Wat heb je nodig?** Twee micro:bits, een **batterijpakje** voor de schat, en iemand om mee te spelen.

Geluid hoor je op een micro:bit V2 (met luidsprekertje).

![Een verstopte micro:bit stuurt radiogolven, de zoeker komt steeds dichterbij](https://uitvindlab.nl/microbit/img/schattenjacht.png)

**Wat:** Nu kies je een radiogroep en maak je een doosje rol.

**Waarom:** Zo horen de twee micro:bits elkaar, en weet elke micro:bit wie hij is.

## Kies een radiogroep

Klik op ``||radio:Radio||`` en sleep ``||radio:Radio instellen groep 1||`` in ``||basic:bij opstarten||``. Typ **7**.

```blocks
radio.setGroup(7)
```

**Wat doet dit blokje?** Alleen micro:bits in **dezelfde groep** horen elkaar. Spelen er meer kinderen in de buurt? Kies dan elk een ander getal.

## 💡 Eén programma, twee rollen @showdialog

Bij tikkertje is iedereen in **hetzelfde spel**. Maar één kind is **tikker**, de rest rent weg. Dat is je **rol**.

Jij zet straks **hetzelfde programma** op allebei de micro:bits. Met een knop kies je welke rol hij speelt:

- knop **A**: ik ben de **schat**
- knop **B**: ik ben de **zoeker**

De micro:bit onthoudt zijn rol in een **variabele**: een doosje met een naam erop. Er zit een getal in: **0** = nog niks, **1** = schat, **2** = zoeker.

![Een doosje met het label diamanten en een getal erin](https://uitvindlab.nl/microbit/img/variabele.png)

## Maak de variabele rol

Klik op ``||variables:Variabelen||`` en dan op **Maak een variabele...** Noem hem **rol** en klik op **Ok**.

```blocks
radio.setGroup(7)
let rol = 0
```

## Nog geen rol

Sleep ``||variables:stel rol in op 0||`` in ``||basic:bij opstarten||``, onder het radioblok.

```blocks
radio.setGroup(7)
let rol = 0
```

**Wat doet dit blokje?** Als de micro:bit aangaat, heeft hij nog **geen rol**. Daarom zit er een **0** in het doosje.

## 🧩 Nu: kies je rol @showdialog

**Wat:** Met knop A wordt de micro:bit de schat, met knop B de zoeker.

**Waarom:** Zo kun je hetzelfde programma op allebei de micro:bits zetten.

## Knop A

Klik op ``||input:Invoer||`` en sleep ``||input:wanneer knop A wordt ingedrukt||`` naar het werkveld.

```blocks
radio.setGroup(7)
let rol = 0
input.onButtonPressed(Button.A, function () {
})
```

## Ik ben de schat

Sleep ``||variables:stel rol in op 0||`` in het blok van knop A. Typ **1**.

```blocks
radio.setGroup(7)
let rol = 0
input.onButtonPressed(Button.A, function () {
    rol = 1
})
```

**Wat doet dit blokje?** Druk je op A, dan komt er een **1** in het doosje. Vanaf nu weet de micro:bit: ik ben de **schat**.

## Een glimmende schat

Sleep ``||basic:toon pictogram||`` onder ``||variables:stel rol in op 1||``. Kies de **diamant**. 💎

```blocks
radio.setGroup(7)
let rol = 0
input.onButtonPressed(Button.A, function () {
    rol = 1
    basic.showIcon(IconNames.Diamond)
})
```

**Wat doet dit blokje?** Zo zie je dat het gelukt is: deze micro:bit is nu de schat.

## Knop B

Sleep ``||input:wanneer knop A wordt ingedrukt||`` nog een keer naar het werkveld. Klik op de **A** en kies **B**.

```blocks
radio.setGroup(7)
let rol = 0
input.onButtonPressed(Button.A, function () {
    rol = 1
    basic.showIcon(IconNames.Diamond)
})
input.onButtonPressed(Button.B, function () {
})
```

## Ik ben de zoeker

Sleep ``||variables:stel rol in op 0||`` in het blok van knop B. Typ **2**.

```blocks
radio.setGroup(7)
let rol = 0
input.onButtonPressed(Button.A, function () {
    rol = 1
    basic.showIcon(IconNames.Diamond)
})
input.onButtonPressed(Button.B, function () {
    rol = 2
})
```

**Wat doet dit blokje?** Druk je op B, dan komt er een **2** in het doosje. Nu is deze micro:bit de **zoeker**.

## 🧩 Nu: de schat roept @showdialog

**Wat:** Als de micro:bit de schat is, stuurt hij steeds een berichtje via de radio.

**Waarom:** Zonder dat roepen kan de zoeker de schat niet vinden.

## Ben ik de schat?

Klik op ``||logic:Logisch||`` en sleep ``||logic:als dan||`` in ``||basic:de hele tijd||``.

```blocks
radio.setGroup(7)
let rol = 0
input.onButtonPressed(Button.A, function () {
    rol = 1
    basic.showIcon(IconNames.Diamond)
})
input.onButtonPressed(Button.B, function () {
    rol = 2
})
basic.forever(function () {
    if (true) {
    }
})
```

**Wat doet dit blokje?** Alleen de **schat** moet roepen. Met **als** laat je de micro:bit eerst kijken wat zijn rol is.

## Een vergelijking

Sleep ``||logic:0 = 0||`` uit ``||logic:Logisch||`` op **waar** in het ``||logic:als||`` blok.

```blocks
radio.setGroup(7)
let rol = 0
input.onButtonPressed(Button.A, function () {
    rol = 1
    basic.showIcon(IconNames.Diamond)
})
input.onButtonPressed(Button.B, function () {
    rol = 2
})
basic.forever(function () {
    if (0 == 0) {
    }
})
```

## Is rol 1?

Sleep het ronde blokje ``||variables:rol||`` op de **eerste 0**. Typ bij de tweede **1**.

```blocks
radio.setGroup(7)
let rol = 0
input.onButtonPressed(Button.A, function () {
    rol = 1
    basic.showIcon(IconNames.Diamond)
})
input.onButtonPressed(Button.B, function () {
    rol = 2
})
basic.forever(function () {
    if (rol == 1) {
    }
})
```

**Wat doet dit blokje?** Nu staat er: _als rol 1 is_. Dat betekent: als ik de schat ben.

## Hier ben ik!

Sleep ``||radio:Radio verzend nummer 0||`` in het ``||logic:als||`` blok. Typ **1**.

```blocks
radio.setGroup(7)
let rol = 0
input.onButtonPressed(Button.A, function () {
    rol = 1
    basic.showIcon(IconNames.Diamond)
})
input.onButtonPressed(Button.B, function () {
    rol = 2
})
basic.forever(function () {
    if (rol == 1) {
        radio.sendNumber(1)
    }
})
```

**Wat doet dit blokje?** De schat stuurt een berichtje door de lucht. Welk getal maakt niet uit: het gaat erom **dat** hij roept.

## Even wachten

Sleep ``||basic:pauzeer (ms) 100||`` onder het radioblok. Typ **200**.

```blocks
radio.setGroup(7)
let rol = 0
input.onButtonPressed(Button.A, function () {
    rol = 1
    basic.showIcon(IconNames.Diamond)
})
input.onButtonPressed(Button.B, function () {
    rol = 2
})
basic.forever(function () {
    if (rol == 1) {
        radio.sendNumber(1)
        basic.pause(200)
    }
})
```

**Wat doet dit blokje?** 200 milliseconden is een vijfde seconde. Zo roept de schat **5 keer per seconde**: "Hier ben ik!"

## Probeer het

Links staan nu **twee micro:bits**. Druk bij de **eerste** micro:bit op **A**.

Zie je de diamant? En rechtsboven op die micro:bit knipperen **golfjes**: dat is de radio die zendt. 📡

## Goed bezig! @showdialog

Je bent al een flink eind op weg! 💪

Even pauze nodig? Dat mag. MakeCode bewaart je werk. Wil je later verder? Open MakeCode en klik bij **Mijn projecten** op dit project. Dan ga je verder waar je was.

## 💡 Hoe sterk is het signaal? @showdialog

Een radiosignaal is een **onzichtbare golf** door de lucht. Gooi je een steen in het water, dan zie je zulke golven: vlakbij groot, verderop steeds kleiner.

De zoeker kan meten hoe **sterk** een bericht binnenkomt. Dat heet de **signaalsterkte**. Het is een getal van ongeveer **-100** (ver weg, zwak) tot **-40** (heel dichtbij, sterk).

Ja, die getallen zijn **negatief**, net als de temperatuur als het vriest. **-40** is meer dan **-100**.

Let op: muren en ook je eigen lijf houden het signaal een beetje tegen.

![Een verstopte micro:bit stuurt radiogolven, de zoeker komt steeds dichterbij](https://uitvindlab.nl/microbit/img/schattenjacht.png)

**Wat:** Nu laat je de zoeker luisteren naar de berichtjes van de schat.

**Waarom:** Alleen de zoeker moet iets met de berichtjes doen.

## Luisteren

Sleep ``||radio:wanneer de radio ontvangt ontvangenNummer||`` naar het werkveld.

```blocks
radio.setGroup(7)
let rol = 0
input.onButtonPressed(Button.A, function () {
    rol = 1
    basic.showIcon(IconNames.Diamond)
})
input.onButtonPressed(Button.B, function () {
    rol = 2
})
basic.forever(function () {
    if (rol == 1) {
        radio.sendNumber(1)
        basic.pause(200)
    }
})
radio.onReceivedNumber(function (receivedNumber) {
})
```

**Wat doet dit blokje?** Alles in dit blok gebeurt **elke keer** als er een berichtje van de schat binnenkomt.

## Ben ik de zoeker?

Sleep ``||logic:als dan||`` in het radioblok.

```blocks
radio.setGroup(7)
let rol = 0
input.onButtonPressed(Button.A, function () {
    rol = 1
    basic.showIcon(IconNames.Diamond)
})
input.onButtonPressed(Button.B, function () {
    rol = 2
})
basic.forever(function () {
    if (rol == 1) {
        radio.sendNumber(1)
        basic.pause(200)
    }
})
radio.onReceivedNumber(function (receivedNumber) {
    if (true) {
    }
})
```

## Is rol 2?

Klik met de **rechtermuisknop** op ``||logic:rol = 1||`` en kies **Dupliceren**. Sleep de kopie op **waar** in het nieuwe ``||logic:als||`` blok en typ **2**.

```blocks
radio.setGroup(7)
let rol = 0
input.onButtonPressed(Button.A, function () {
    rol = 1
    basic.showIcon(IconNames.Diamond)
})
input.onButtonPressed(Button.B, function () {
    rol = 2
})
basic.forever(function () {
    if (rol == 1) {
        radio.sendNumber(1)
        basic.pause(200)
    }
})
radio.onReceivedNumber(function (receivedNumber) {
    if (rol == 2) {
    }
})
```

**Tip:** met **Dupliceren** maak je een kopie van een blokje. Dat scheelt slepen!

## 🧩 Nu: het signaal meten @showdialog

**Wat:** De zoeker meet hoe sterk elk berichtje binnenkomt, en bewaart dat in een doosje sterkte.

**Waarom:** Hoe sterker het signaal, hoe dichter je bij de schat bent.

## Maak de variabele sterkte

Klik op ``||variables:Variabelen||`` en dan op **Maak een variabele...** Noem hem **sterkte** en klik op **Ok**.

```blocks
radio.setGroup(7)
let rol = 0
input.onButtonPressed(Button.A, function () {
    rol = 1
    basic.showIcon(IconNames.Diamond)
})
input.onButtonPressed(Button.B, function () {
    rol = 2
})
basic.forever(function () {
    if (rol == 1) {
        radio.sendNumber(1)
        basic.pause(200)
    }
})
radio.onReceivedNumber(function (receivedNumber) {
    if (rol == 2) {
    }
})
```

**Wat doet dit blokje?** In dit doosje bewaar je straks hoe sterk het signaal is.

## Stel sterkte in

Sleep ``||variables:stel sterkte in op 0||`` in het ``||logic:als rol = 2||`` blok.

```blocks
radio.setGroup(7)
let rol = 0
input.onButtonPressed(Button.A, function () {
    rol = 1
    basic.showIcon(IconNames.Diamond)
})
input.onButtonPressed(Button.B, function () {
    rol = 2
})
basic.forever(function () {
    if (rol == 1) {
        radio.sendNumber(1)
        basic.pause(200)
    }
})
radio.onReceivedNumber(function (receivedNumber) {
    if (rol == 2) {
        let sterkte = 0
    }
})
```

## Een plussom

Klik op ``||math:Rekenen||`` en sleep ``||math:0 + 0||`` op de **0** van ``||variables:stel sterkte in op||``.

```blocks
radio.setGroup(7)
let rol = 0
input.onButtonPressed(Button.A, function () {
    rol = 1
    basic.showIcon(IconNames.Diamond)
})
input.onButtonPressed(Button.B, function () {
    rol = 2
})
basic.forever(function () {
    if (rol == 1) {
        radio.sendNumber(1)
        basic.pause(200)
    }
})
radio.onReceivedNumber(function (receivedNumber) {
    if (rol == 2) {
        let sterkte = 0 + 0
    }
})
```

## Meet het signaal

Sleep ``||radio:pakket ontvangen signaalsterkte||`` uit ``||radio:Radio||`` op de **eerste 0** van de plussom.

```blocks
radio.setGroup(7)
let rol = 0
input.onButtonPressed(Button.A, function () {
    rol = 1
    basic.showIcon(IconNames.Diamond)
})
input.onButtonPressed(Button.B, function () {
    rol = 2
})
basic.forever(function () {
    if (rol == 1) {
        radio.sendNumber(1)
        basic.pause(200)
    }
})
radio.onReceivedNumber(function (receivedNumber) {
    if (rol == 2) {
        let sterkte = radio.receivedPacket(RadioPacketProperty.SignalStrength) + 0
    }
})
```

**Wat doet dit blokje?** Het geeft de signaalsterkte van het berichtje dat net binnenkwam: een getal van ongeveer -100 tot -40.

## Plus 100

Typ bij de **tweede 0** van de plussom **100**.

```blocks
radio.setGroup(7)
let rol = 0
input.onButtonPressed(Button.A, function () {
    rol = 1
    basic.showIcon(IconNames.Diamond)
})
input.onButtonPressed(Button.B, function () {
    rol = 2
})
basic.forever(function () {
    if (rol == 1) {
        radio.sendNumber(1)
        basic.pause(200)
    }
})
radio.onReceivedNumber(function (receivedNumber) {
    if (rol == 2) {
        let sterkte = radio.receivedPacket(RadioPacketProperty.SignalStrength) + 100
    }
})
```

**Waarom plus 100?** Dan worden de lastige min-getallen gewone getallen. Ver weg: -100 + 100 = **0**. Heel dichtbij: -40 + 100 = **60**. Hoe dichterbij, hoe groter het getal!

## 🧩 Nu: piepen als een metaaldetector @showdialog

**Wat:** De zoeker piept bij elk berichtje, en hoger als je dichterbij komt.

**Waarom:** Zo hoor je of je warmer of kouder wordt.

## Een piep

Klik op ``||music:Muziek||`` en sleep ``||music:speel toon voor 1 beat tot het klaar is||`` onder ``||variables:stel sterkte in||``. Klik op **1 beat** en kies **1/8**.

```blocks
radio.setGroup(7)
let rol = 0
input.onButtonPressed(Button.A, function () {
    rol = 1
    basic.showIcon(IconNames.Diamond)
})
input.onButtonPressed(Button.B, function () {
    rol = 2
})
basic.forever(function () {
    if (rol == 1) {
        radio.sendNumber(1)
        basic.pause(200)
    }
})
radio.onReceivedNumber(function (receivedNumber) {
    if (rol == 2) {
        let sterkte = radio.receivedPacket(RadioPacketProperty.SignalStrength) + 100
        music.play(music.tonePlayable(262, music.beat(BeatFraction.Eighth)), music.PlaybackMode.UntilDone)
    }
})
```

**Wat doet dit blokje?** Bij elk berichtje klinkt een **kort** piepje. Kort, want na een vijfde seconde komt het volgende berichtje al.

## Een keersom

Sleep ``||math:0 × 0||`` uit ``||math:Rekenen||`` op de **toon** (het pianootje).

```blocks
radio.setGroup(7)
let rol = 0
input.onButtonPressed(Button.A, function () {
    rol = 1
    basic.showIcon(IconNames.Diamond)
})
input.onButtonPressed(Button.B, function () {
    rol = 2
})
basic.forever(function () {
    if (rol == 1) {
        radio.sendNumber(1)
        basic.pause(200)
    }
})
radio.onReceivedNumber(function (receivedNumber) {
    if (rol == 2) {
        let sterkte = radio.receivedPacket(RadioPacketProperty.SignalStrength) + 100
        music.play(music.tonePlayable(0 * 0, music.beat(BeatFraction.Eighth)), music.PlaybackMode.UntilDone)
    }
})
```

## Hoger als je dichtbij bent

Sleep ``||variables:sterkte||`` op de **eerste 0** van de keersom. Typ bij de tweede **30**.

```blocks
radio.setGroup(7)
let rol = 0
input.onButtonPressed(Button.A, function () {
    rol = 1
    basic.showIcon(IconNames.Diamond)
})
input.onButtonPressed(Button.B, function () {
    rol = 2
})
basic.forever(function () {
    if (rol == 1) {
        radio.sendNumber(1)
        basic.pause(200)
    }
})
radio.onReceivedNumber(function (receivedNumber) {
    if (rol == 2) {
        let sterkte = radio.receivedPacket(RadioPacketProperty.SignalStrength) + 100
        music.play(music.tonePlayable(sterkte * 30, music.beat(BeatFraction.Eighth)), music.PlaybackMode.UntilDone)
    }
})
```

**Wat doet dit blokje?** Een hoger getal is een **hogere** toon. Ver weg (sterkte 10) piept hij laag: 300. Dichtbij (sterkte 55) piept hij hoog: 1650. Net een metaaldetector!

## Probeer het

Druk bij de **eerste** micro:bit op **A** (schat). Druk bij de **tweede** op **B** (zoeker). Hoor je de piepjes?

Klik nu op de **golfjes** rechtsboven op de schat. Er komt een getal bij, zoals -75. Meer naar **rechts** klikken = sterker signaal: alsof je dichterbij komt. Wordt de piep hoger? 🔊

## 🧩 Nu: heet of koud op het scherm @showdialog

**Wat:** De zoeker laat een meter van lampjes zien, en de diamant als je heel dichtbij bent.

**Waarom:** Zo zie je ook hoe dichtbij de schat is.

## Heet of koud?

Sleep ``||logic:als dan anders||`` onder de toon, in het ``||logic:als rol = 2||`` blok.

```blocks
radio.setGroup(7)
let rol = 0
input.onButtonPressed(Button.A, function () {
    rol = 1
    basic.showIcon(IconNames.Diamond)
})
input.onButtonPressed(Button.B, function () {
    rol = 2
})
basic.forever(function () {
    if (rol == 1) {
        radio.sendNumber(1)
        basic.pause(200)
    }
})
radio.onReceivedNumber(function (receivedNumber) {
    if (rol == 2) {
        let sterkte = radio.receivedPacket(RadioPacketProperty.SignalStrength) + 100
        music.play(music.tonePlayable(sterkte * 30, music.beat(BeatFraction.Eighth)), music.PlaybackMode.UntilDone)
        if (true) {
        } else {
        }
    }
})
```

**Wat doet dit blokje?** Ben je **heel** dichtbij, dan wil je dat goed kunnen zien. Daarvoor laat je de micro:bit kiezen: **heet** of nog niet.

## Groter dan

Sleep ``||logic:0 < 0||`` op **waar**. Klik op het **<** teken en kies **>**.

```blocks
radio.setGroup(7)
let rol = 0
input.onButtonPressed(Button.A, function () {
    rol = 1
    basic.showIcon(IconNames.Diamond)
})
input.onButtonPressed(Button.B, function () {
    rol = 2
})
basic.forever(function () {
    if (rol == 1) {
        radio.sendNumber(1)
        basic.pause(200)
    }
})
radio.onReceivedNumber(function (receivedNumber) {
    if (rol == 2) {
        let sterkte = radio.receivedPacket(RadioPacketProperty.SignalStrength) + 100
        music.play(music.tonePlayable(sterkte * 30, music.beat(BeatFraction.Eighth)), music.PlaybackMode.UntilDone)
        if (0 > 0) {
        } else {
        }
    }
})
```

**Tip:** het teken **>** betekent _groter dan_. De open kant wijst naar het grootste getal.

## Is sterkte groter dan 50?

Sleep ``||variables:sterkte||`` op de **eerste 0**. Typ bij de tweede **50**.

```blocks
radio.setGroup(7)
let rol = 0
input.onButtonPressed(Button.A, function () {
    rol = 1
    basic.showIcon(IconNames.Diamond)
})
input.onButtonPressed(Button.B, function () {
    rol = 2
})
basic.forever(function () {
    if (rol == 1) {
        radio.sendNumber(1)
        basic.pause(200)
    }
})
radio.onReceivedNumber(function (receivedNumber) {
    if (rol == 2) {
        let sterkte = radio.receivedPacket(RadioPacketProperty.SignalStrength) + 100
        music.play(music.tonePlayable(sterkte * 30, music.beat(BeatFraction.Eighth)), music.PlaybackMode.UntilDone)
        if (sterkte > 50) {
        } else {
        }
    }
})
```

**Wat doet dit blokje?** Sterkte 50 is een signaal van -50. Dan ben je echt vlakbij: **heet!** 🔥

## Gevonden!

Sleep ``||basic:toon pictogram||`` bij **dan**. Kies de **diamant**.

```blocks
radio.setGroup(7)
let rol = 0
input.onButtonPressed(Button.A, function () {
    rol = 1
    basic.showIcon(IconNames.Diamond)
})
input.onButtonPressed(Button.B, function () {
    rol = 2
})
basic.forever(function () {
    if (rol == 1) {
        radio.sendNumber(1)
        basic.pause(200)
    }
})
radio.onReceivedNumber(function (receivedNumber) {
    if (rol == 2) {
        let sterkte = radio.receivedPacket(RadioPacketProperty.SignalStrength) + 100
        music.play(music.tonePlayable(sterkte * 30, music.beat(BeatFraction.Eighth)), music.PlaybackMode.UntilDone)
        if (sterkte > 50) {
            basic.showIcon(IconNames.Diamond)
        } else {
        }
    }
})
```

## Een staafdiagram

Klik op ``||led:Led||`` en sleep ``||led:plot staafdiagram van 0 tot en met 0||`` bij **anders**.

```blocks
radio.setGroup(7)
let rol = 0
input.onButtonPressed(Button.A, function () {
    rol = 1
    basic.showIcon(IconNames.Diamond)
})
input.onButtonPressed(Button.B, function () {
    rol = 2
})
basic.forever(function () {
    if (rol == 1) {
        radio.sendNumber(1)
        basic.pause(200)
    }
})
radio.onReceivedNumber(function (receivedNumber) {
    if (rol == 2) {
        let sterkte = radio.receivedPacket(RadioPacketProperty.SignalStrength) + 100
        music.play(music.tonePlayable(sterkte * 30, music.beat(BeatFraction.Eighth)), music.PlaybackMode.UntilDone)
        if (sterkte > 50) {
            basic.showIcon(IconNames.Diamond)
        } else {
            led.plotBarGraph(0, 0)
        }
    }
})
```

**Wat doet dit blokje?** Een staafdiagram is een meter van lampjes, zoals de batterij op een telefoon. Hoe groter het getal, hoe meer lampjes er aan gaan.

## Vul de meter

Sleep ``||variables:sterkte||`` op de **eerste 0** van het staafdiagram. Typ bij **tot en met** het getal **60**.

```blocks
radio.setGroup(7)
let rol = 0
input.onButtonPressed(Button.A, function () {
    rol = 1
    basic.showIcon(IconNames.Diamond)
})
input.onButtonPressed(Button.B, function () {
    rol = 2
})
basic.forever(function () {
    if (rol == 1) {
        radio.sendNumber(1)
        basic.pause(200)
    }
})
radio.onReceivedNumber(function (receivedNumber) {
    if (rol == 2) {
        let sterkte = radio.receivedPacket(RadioPacketProperty.SignalStrength) + 100
        music.play(music.tonePlayable(sterkte * 30, music.beat(BeatFraction.Eighth)), music.PlaybackMode.UntilDone)
        if (sterkte > 50) {
            basic.showIcon(IconNames.Diamond)
        } else {
            led.plotBarGraph(sterkte, 60)
        }
    }
})
```

**Wat doet dit blokje?** **60** is het hoogste getal dat sterkte kan worden. Dan is de meter **vol**.

## Probeer het

Druk weer bij de eerste op **A** en bij de tweede op **B**. Zie je de meter op de zoeker?

Klik op de **golfjes** van de schat, steeds verder naar **rechts**. Wordt de meter voller? Helemaal rechts verschijnt de **diamant**. 💎

**Let op:** de computer kan niet echt meten hoe ver de micro:bits uit elkaar zijn. De echte jacht doe je met twee echte micro:bits!

## 🧩 Nu: op schattenjacht @showdialog

**Wat:** Je zet het programma op twee micro:bits, verstopt de schat en gaat zoeken.

**Waarom:** Pas met echte micro:bits meet je echt hoe ver de schat weg is.

**Nodig:** Twee micro:bits, het batterijpakje en iemand om mee te spelen.

## Op twee echte micro:bits

Zet **hetzelfde programma** op **allebei** de micro:bits. Sluit ze één voor één aan met de **USB-kabel** en klik op ``|Downloaden|``.

![De paarse knop Downloaden linksonder](https://uitvindlab.nl/microbit/img/downloaden.png)

## Verstop de schat

Doe het **batterijpakje** op één micro:bit en druk op **A**. Laat iemand anders hem verstoppen, terwijl jij niet kijkt. 🙈

**Tip:** leg hem met het scherm naar beneden, anders verraadt de diamant hem.

## Op jacht!

Druk op de andere micro:bit op **B**. Loop rond en luister: hoger en een voller scherm betekent **warmer**. Vind jij de schat? 🔍

**Tip:** draai ook eens langzaam rond op je plek. Je lijf houdt het signaal een beetje tegen, dus aan de kant van de schat wordt de meter voller.

## Klaar! @showdialog

Je hebt een echte **schatzoeker** gemaakt! Zo zoeken echte reddingswerkers en dierenonderzoekers ook naar zenders. 🌟

🔑 **Geheime code: SCHATKIST**. Typ hem op de lessenpagina bij deze les. Dan krijgt de les een vinkje en verdien je badges!

**Uitdagingen:**

1. Laat de zoeker bij **heet** in plaats van de diamant de tekst **heet!** zien met ``||basic:toon tekens||``.
2. Is het spel te makkelijk? Verander de **50** in **55**, zodat je nog dichterbij moet komen.
3. Verstop **twee** schatten (drie micro:bits). Kun je ze allebei vinden?
