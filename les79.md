# Les 79: Telegraaf

## Welkom! @showdialog

Lang geleden, nog voor de telefoon, stuurden mensen berichten door een **draad**. Piep, piiiep, piep! 📡

Jij bouwt zo'n **telegraaf** met twee micro:bits en twee lange draden. Druk je op de ene micro:bit op **A**, dan piept de andere en zie je een stipje. Met korte en lange piepjes stuur je geheime **morse**-berichten.

**Wat heb je nodig?** **Twee** micro:bits, voor allebei een USB-kabel of batterijpakje, en **twee lange draden**: krokodillensnoertjes die je aan elkaar klemt, of lange foliedraadjes van keukenfolie. Ook plakband, papier en een potlood.

![Twee micro:bits: een draad van P1 van de zender naar P2 van de ontvanger, en een draad van GND naar GND](https://uitvindlab.nl/microbit/img/telegraaf.png)

## 💡 Wat is een telegraaf? @showdialog

Bijna 200 jaar geleden bedacht de uitvinder **Samuel Morse** de telegraaf. Hij spande lange **draden** tussen steden. Duwde iemand in de ene stad op een knop, dan klikte er iets in de andere stad. ⚡

Stroom gaat razendsnel door een draad. Een bericht was dus in een tel aan de andere kant! Later lag er zelfs een draad **onder de zee** door, van Europa naar Amerika.

Er was alleen geen scherm. Daarom bedacht Morse een **geheimtaal** van korte en lange piepjes: **morse**.

## 💡 Hoog of laag @showdialog

Een pin kan **aan** of **uit** staan. Dat heet **digitaal**: alleen **1** of **0**.

Schrijf je een **1** naar pin **P1**, dan zet de micro:bit er een klein beetje spanning op: **hoog**. Schrijf je een **0**, dan is hij **laag**.

Een andere micro:bit kan dat **lezen** via een draad: hoog of laag?

**Wat:** Je maakt de **zender**: zolang je knop A indrukt, is pin P1 hoog.

**Waarom:** Zo stuur je stroom-piepjes door de draad.

## Een keuze

Klik op ``||logic:Logisch||`` en sleep ``||logic:als dan anders||`` in ``||basic:de hele tijd||``.

```blocks
basic.forever(function () {
    if (true) {
    } else {
    }
})
```

## Knop A ingedrukt?

Klik op ``||input:Invoer||`` en sleep ``||input:knop A wordt ingedrukt||`` op het woord **waar**.

```blocks
basic.forever(function () {
    if (input.buttonIsPressed(Button.A)) {
    } else {
    }
})
```

**Wat doet dit blokje?** Het kijkt **steeds** of je knop A op dit moment indrukt. Ja of nee?

## P1 hoog

Klik op **Geavanceerd** en dan op ``||pins:Pinnen||``. Sleep ``||pins:schrijf digitaal pin P0 naar 0||`` in het **dan**-gat.

```blocks
basic.forever(function () {
    if (input.buttonIsPressed(Button.A)) {
        pins.digitalWritePin(DigitalPin.P0, 0)
    } else {
    }
})
```

## Kies P1 en 1

Klik op **P0** en kies **P1**. Typ een **1** op de laatste **0**.

```blocks
basic.forever(function () {
    if (input.buttonIsPressed(Button.A)) {
        pins.digitalWritePin(DigitalPin.P1, 1)
    } else {
    }
})
```

**Wat staat er nu?** _Als knop A ingedrukt is, dan pin P1 hoog._

## P1 laag

Klik met de **rechtermuisknop** op ``||pins:schrijf digitaal pin P1 naar 1||`` en kies **Dupliceren**. Zet de kopie in het **anders**-gat en maak van de **1** een **0**.

```blocks
basic.forever(function () {
    if (input.buttonIsPressed(Button.A)) {
        pins.digitalWritePin(DigitalPin.P1, 1)
    } else {
        pins.digitalWritePin(DigitalPin.P1, 0)
    }
})
```

**Waarom?** Laat je de knop los, dan moet de lijn weer **laag** worden. Anders blijft de andere micro:bit piepen.

## Probeer het

Druk op het scherm op knop **A** en houd hem vast. Kijk naar pin **P1** onderaan de micro:bit: staat er een **1**? Laat los: wordt het weer **0**?

## 🧩 Nu: De ontvanger @showdialog

**Wat:** De andere micro:bit leest pin **P2**. Is die hoog, dan piept hij en zie je een stipje.

**Waarom:** Zo hoor en zie je de piepjes die de zender stuurt.

**Tip:** Je zet de zender én de ontvanger in **hetzelfde** programma. Dan kun je het op beide micro:bits zetten.

## Nog een keer de hele tijd

Klik op ``||basic:Basis||`` en sleep nog een ``||basic:de hele tijd||`` naar het werkveld.

```blocks
basic.forever(function () {
    if (input.buttonIsPressed(Button.A)) {
        pins.digitalWritePin(DigitalPin.P1, 1)
    } else {
        pins.digitalWritePin(DigitalPin.P1, 0)
    }
})
basic.forever(function () {
})
```

**Mag dat, twee keer?** Ja! Ze werken allebei tegelijk. Eén voor het **zenden**, één voor het **ontvangen**.

## Weer een keuze

Sleep ``||logic:als dan anders||`` in de nieuwe ``||basic:de hele tijd||``.

```blocks
basic.forever(function () {
    if (input.buttonIsPressed(Button.A)) {
        pins.digitalWritePin(DigitalPin.P1, 1)
    } else {
        pins.digitalWritePin(DigitalPin.P1, 0)
    }
})
basic.forever(function () {
    if (true) {
    } else {
    }
})
```

## Is het gelijk?

Sleep ``||logic:0 = 0||`` op het woord **waar**.

```blocks
basic.forever(function () {
    if (input.buttonIsPressed(Button.A)) {
        pins.digitalWritePin(DigitalPin.P1, 1)
    } else {
        pins.digitalWritePin(DigitalPin.P1, 0)
    }
})
basic.forever(function () {
    if (0 == 0) {
    } else {
    }
})
```

## Lees pin P2

Sleep uit ``||pins:Pinnen||`` het blok ``||pins:lees digitaal pin P0||`` op de **eerste 0**. Klik op **P0** en kies **P2**.

```blocks
basic.forever(function () {
    if (input.buttonIsPressed(Button.A)) {
        pins.digitalWritePin(DigitalPin.P1, 1)
    } else {
        pins.digitalWritePin(DigitalPin.P1, 0)
    }
})
basic.forever(function () {
    if (pins.digitalReadPin(DigitalPin.P2) == 0) {
    } else {
    }
})
```

## Is hij hoog?

Typ een **1** op de **tweede 0**.

```blocks
basic.forever(function () {
    if (input.buttonIsPressed(Button.A)) {
        pins.digitalWritePin(DigitalPin.P1, 1)
    } else {
        pins.digitalWritePin(DigitalPin.P1, 0)
    }
})
basic.forever(function () {
    if (pins.digitalReadPin(DigitalPin.P2) == 1) {
    } else {
    }
})
```

**Wat staat er nu?** _Als pin P2 hoog is..._ Dan drukt iemand aan de andere kant op A!

## Een stipje

Klik op ``||led:Led||`` en sleep ``||led:teken x 0 y 0||`` in het **dan**-gat. Typ bij **x** een **2** en bij **y** een **2**.

```blocks
basic.forever(function () {
    if (input.buttonIsPressed(Button.A)) {
        pins.digitalWritePin(DigitalPin.P1, 1)
    } else {
        pins.digitalWritePin(DigitalPin.P1, 0)
    }
})
basic.forever(function () {
    if (pins.digitalReadPin(DigitalPin.P2) == 1) {
        led.plot(2, 2)
    } else {
    }
})
```

**Wat doet dit blokje?** Het zet het lampje **in het midden** aan.

## Een piep

Klik op ``||music:Muziek||`` en sleep ``||music:speel toon (Hz)||`` onder het stipje. Kies een **hoge** toets.

```blocks
basic.forever(function () {
    if (input.buttonIsPressed(Button.A)) {
        pins.digitalWritePin(DigitalPin.P1, 1)
    } else {
        pins.digitalWritePin(DigitalPin.P1, 0)
    }
})
basic.forever(function () {
    if (pins.digitalReadPin(DigitalPin.P2) == 1) {
        led.plot(2, 2)
        music.ringTone(523)
    } else {
    }
})
```

**Wat doet dit blokje?** Het speelt een toon die **niet** vanzelf stopt. Geluid hoor je op een micro:bit V2 (met luidsprekertje). 🔊

## Stil en leeg

Sleep ``||basic:Wis scherm||`` in het **anders**-gat. Sleep ``||music:stop alle geluiden||`` eronder.

```blocks
basic.forever(function () {
    if (input.buttonIsPressed(Button.A)) {
        pins.digitalWritePin(DigitalPin.P1, 1)
    } else {
        pins.digitalWritePin(DigitalPin.P1, 0)
    }
})
basic.forever(function () {
    if (pins.digitalReadPin(DigitalPin.P2) == 1) {
        led.plot(2, 2)
        music.ringTone(523)
    } else {
        basic.clearScreen()
        music.stopAllSounds()
    }
})
```

**Waarom?** Is de lijn weer laag, dan moet het piepje **stoppen** en het stipje **uit**.

## Laag als er niets is

Sleep uit ``||pins:Pinnen||`` het blok ``||pins:zet pull pin P0 op omhoog||`` in ``||basic:bij opstarten||``. Kies **P2** en **naar beneden**.

```blocks
pins.setPull(DigitalPin.P2, PinPullMode.PullDown)
basic.forever(function () {
    if (input.buttonIsPressed(Button.A)) {
        pins.digitalWritePin(DigitalPin.P1, 1)
    } else {
        pins.digitalWritePin(DigitalPin.P1, 0)
    }
})
basic.forever(function () {
    if (pins.digitalReadPin(DigitalPin.P2) == 1) {
        led.plot(2, 2)
        music.ringTone(523)
    } else {
        basic.clearScreen()
        music.stopAllSounds()
    }
})
```

**Waarom?** Hangt de draad los, dan weet P2 niet goed of hij hoog of laag is. Hij kan dan zomaar gaan piepen. Dit blok **trekt** P2 zachtjes naar **laag**, zolang er geen stroom uit de draad komt.

## Probeer het

Klik op het scherm op pin **P2** en sleep met de muis **omhoog**, tot er een **1** bij staat. Hoor je de piep en zie je het stipje? Sleep weer **omlaag** tot **0**: is het stil? 🔔

## 🧩 Nu: De draden leggen @showdialog

**Wat:** Je verbindt twee micro:bits met twee lange draden.

**Waarom:** Door de draad gaat het piepje van de zender naar de ontvanger.

**Nodig:** Een **tweede micro:bit**, voor allebei stroom (USB-kabel of batterijpakje), twee lange draden en plakband.

## Op allebei

Sluit de eerste micro:bit aan met de **USB-kabel** en klik op ``|Downloaden|``. Doe daarna precies hetzelfde met de **tweede** micro:bit.

![De paarse knop Downloaden linksonder](https://uitvindlab.nl/microbit/img/downloaden.png)

Leg een briefje bij de ene: **zender**. En bij de andere: **ontvanger**.

## 💡 Waarom ook GND aan GND? @showdialog

Stroom loopt altijd een **rondje**: van de ene micro:bit door de draad naar de andere, en weer terug. Daarom heb je **twee** draden nodig.

De **GND**-draad is de weg terug. Hij zorgt er ook voor dat allebei de micro:bits **hetzelfde nulpunt** hebben. Net als twee kinderen die hun lengte meten vanaf **dezelfde vloer**.

**Let op, belangrijk:**

- P1 van de zender gaat **altijd** naar **P2** van de ontvanger. Nooit P1 aan P1.
- Verbind **nooit** 3V aan 3V. Die pin heb je hier niet nodig.
- Laat de draden elkaar en de andere pinnen **niet** raken.

## Bouwen: draad 1

Klem (of plak) het ene eind van **draad 1** aan pin **P1** van de **zender**. Het andere eind gaat naar pin **P2** van de **ontvanger**.

![Twee micro:bits: een draad van P1 van de zender naar P2 van de ontvanger, en een draad van GND naar GND](https://uitvindlab.nl/microbit/img/telegraaf.png)

**Foliedraadje?** Plak hem op de vloer of op tafel vast met plakband, dan scheurt hij niet.

## Bouwen: draad 2

Verbind **draad 2** van **GND** van de zender naar **GND** van de ontvanger.

Kijk nog een keer goed: P1 → P2, en GND → GND. Raakt er niets anders? 👀

## Stroom erop

Geef **allebei** de micro:bits stroom: een USB-kabel of het batterijpakje.

**Waarom allebei?** Elke micro:bit moet zijn **eigen** stroom hebben. De draad stuurt alleen een seintje, geen stroom om op te werken.

## Test de lijn

Druk op de **zender** op knop **A** en houd hem even vast. Piept de **ontvanger** en zie je het stipje? 🎉

Piept er niets? Kijk of de draden goed vastzitten, en of je echt **P1** en **P2** hebt gebruikt.

## 💡 De morse-kaart @showdialog

Een **kort** piepje heet een **punt** (.). Een **lang** piepje, drie keer zo lang, heet een **streep** (-). Elke letter heeft zijn eigen rijtje:

`A .-` `B -...` `C -.-.` `D -..` `E .` `F ..-.` `G --.`

`H ....` `I ..` `J .---` `K -.-` `L .-..` `M --` `N -.`

`O ---` `P .--.` `Q --.-` `R .-.` `S ...` `T -` `U ..-`

`V ...-` `W .--` `X -..-` `Y -.--` `Z --..`

Schrijf deze kaart over op een papiertje. Eén voor de zender, één voor de ontvanger. 📝

## Je eerste letter

Stuur een **S**: drie **korte** piepjes. Piep, piep, piep.

Hoort de ontvanger het goed? Schrijf op wat je hoort: **...**

## SOS

Stuur nu **SOS**: **... --- ...** Wacht even tussen de letters.

SOS was vroeger het **noodsignaal** van schepen. Iedereen kende het, in elk land! 🚢

## Een geheim woord

Zet de ontvanger in een **andere kamer** (of achter een deur), zo ver als je draden reiken. Stuur een kort woord, zoals **HOI** of je lievelingsdier.

De ontvanger schrijft de punten en strepen op en zoekt de letters op de kaart. Klopt het woord?

## Klaar! @showdialog

Top! Je hebt een **echte telegraaf** gebouwd, net als lang geleden. En je kunt nu **morse** seinen! 🌟

🔑 **Geheime code: TELEGRAM**. Typ hem op de lessenpagina bij deze les. Dan krijgt de les een vinkje en verdien je badges!

**Uitdagingen:**

1. Laat de ontvanger bij een piepje **alle** lampjes aangaan, met ``||basic:toon pictogram||`` (vierkant). Dan zie je het van ver.
2. Leg een **derde** draad: P1 van de **ontvanger** naar P2 van de **zender**. Nu kunnen jullie allebei seinen en antwoorden!
3. Lastig: bouw een echte **seinsleutel**, zoals vroeger. Plak twee stukjes folie op karton, één aan **P0** en één aan **GND** (net als de drukmat). Druk je ze op elkaar, dan sein je. Vervang ``||input:knop A wordt ingedrukt||`` door ``||input:pin P0 wordt ingedrukt||``.
