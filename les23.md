# Les 23: Afstandsbediening

## Welkom! @showdialog

Veel robots bestuur je met een **afstandsbediening**. Die maak je nu zelf! 🎮

Je **kantelt** de ene micro:bit naar links of rechts. Hij stuurt via de **radio** door welke kant je op wilt. De andere micro:bit laat een **pijl** zien.

Heb je maar één micro:bit? Geen probleem: op het scherm verschijnt vanzelf een **tweede micro:bit**.

## 💡 Wat is radio? @showdialog

Micro:bits kunnen met elkaar **praten** zonder draadjes, net als een **walkietalkie**. 📡

Ze moeten wel op **hetzelfde kanaal** staan. Bij de micro:bit heet dat een **groep**. Alleen micro:bits in dezelfde groep horen elkaar.

**Wat:** Eerst maak je de afstandsbediening: de micro:bit die je kantelt.

**Waarom:** Die vertelt via de radio welke kant je op wilt.

## Kies een groep

Klik op ``||radio:Radio||`` en sleep ``||radio:Radio instellen groep 1||`` **in** het blok ``||basic:bij opstarten||``.

```blocks
radio.setGroup(1)
```

**Wat doet dit blokje?** Het zet de radio op groep **1**. Allebei je micro:bits krijgen dit programma, dus ze zitten in dezelfde groep.

## 💡 Als ... dan ... anders @showdialog

Een afstandsbediening moet **kiezen**: welk bericht stuur ik?

Dat doe je met **als ... dan ... anders**. Net als: **als** het regent, **dan** neem je een jas, **anders** niet. ☔

Hier wordt het: **als** je naar links kantelt, **dan** stuur je "links", **anders** stuur je "rechtdoor".

![Een splitsing in de weg: Is het donker? Ja gaat naar een spook, nee naar een blij gezicht](https://uitvindlab.nl/microbit/img/als-dan.png)

## Kiezen

Klik op ``||logic:Logisch||`` en sleep ``||logic:als dan anders||`` **in** het blok ``||basic:de hele tijd||``.

```blocks
radio.setGroup(1)
basic.forever(function () {
    if (true) {
    } else {
    }
})
```

**Wat doet dit blokje?** De micro:bit kijkt steeds opnieuw: klopt het? Dan doet hij wat bij **dan** staat. Anders wat bij **anders** staat.

## Een vergelijking

Sleep ``||logic:0 < 0||`` uit ``||logic:Logisch||`` op het woordje **waar** in het ``||logic:als||`` blok.

```blocks
radio.setGroup(1)
basic.forever(function () {
    if (0 < 0) {
    } else {
    }
})
```

**<** betekent **kleiner dan**. Zo kun je twee getallen vergelijken.

## 💡 Hoe voelt de micro:bit dat hij scheef hangt? @showdialog

In de micro:bit zit een **kantelsensor**. Die meet hoe scheef hij hangt en geeft een **getal**. 📐

- Plat op tafel: ongeveer **0**
- Naar **links** gekanteld: een getal **onder 0**, zoals -500
- Naar **rechts** gekanteld: een getal **boven 0**, zoals 500

Op het scherm kantel je de micro:bit door je **muis** eroverheen te bewegen.

**Wat:** Nu meet je hoe scheef de micro:bit hangt en stuur je "links" of "rechtdoor".

**Waarom:** Zo weet de andere micro:bit straks welke kant je op wilt.

## Meet het kantelen

Klik op ``||input:Invoer||`` en sleep ``||input:versnelling (mg) x||`` op de **eerste 0**.

```blocks
radio.setGroup(1)
basic.forever(function () {
    if (input.acceleration(Dimension.X) < 0) {
    } else {
    }
})
```

**Wat doet dit blokje?** Dat is het getal van de kantelsensor. **x** betekent: naar links of naar rechts.

## Echt scheef

Klik op de **tweede 0** en typ **-300**. Vergeet het **min-teken** niet!

```blocks
radio.setGroup(1)
basic.forever(function () {
    if (input.acceleration(Dimension.X) < -300) {
    } else {
    }
})
```

**Waarom -300?** Je hand trilt altijd een beetje. Bij -300 weet je zeker dat je hem **echt** naar links kantelt.

## Stuur "links"

Klik op ``||radio:Radio||`` en sleep ``||radio:Radio verzend zin||`` bij **dan**. Typ **links**.

```blocks
radio.setGroup(1)
basic.forever(function () {
    if (input.acceleration(Dimension.X) < -300) {
        radio.sendString("links")
    } else {
    }
})
```

**Wat doet dit blokje?** Het stuurt het woord **links** door de lucht naar de andere micro:bit. 📡

## Stuur "rechtdoor"

Sleep nog een ``||radio:Radio verzend zin||`` bij **anders**. Typ **rechtdoor**.

```blocks
radio.setGroup(1)
basic.forever(function () {
    if (input.acceleration(Dimension.X) < -300) {
        radio.sendString("links")
    } else {
        radio.sendString("rechtdoor")
    }
})
```

Hang je **niet** naar links? Dan stuurt hij **rechtdoor**.

## 🧩 Nu: Ook naar rechts @showdialog

**Wat:** Je maakt een derde keuze: kantel je naar rechts, dan stuurt hij "rechts".

**Waarom:** Een auto moet ook naar rechts kunnen sturen.

## Nog een keuze

Klik op het **plusje** onderaan het ``||logic:als||`` blok. Sleep een ``||logic:0 < 0||`` op de lege plek bij **anders als**.

```blocks
radio.setGroup(1)
basic.forever(function () {
    if (input.acceleration(Dimension.X) < -300) {
        radio.sendString("links")
    } else if (0 < 0) {
    } else {
        radio.sendString("rechtdoor")
    }
})
```

**Waarom?** Er komt een derde keuze bij: **rechts**. Het plusje maakt daar ruimte voor.

## Groter dan

Klik in het nieuwe vergelijk-blokje op **<** en kies **>**.

```blocks
radio.setGroup(1)
basic.forever(function () {
    if (input.acceleration(Dimension.X) < -300) {
        radio.sendString("links")
    } else if (0 > 0) {
    } else {
        radio.sendString("rechtdoor")
    }
})
```

**>** betekent **groter dan**. Kantelen naar rechts geeft juist een **groot** getal.

## Kantelen naar rechts

Sleep ``||input:versnelling (mg) x||`` op de **eerste 0** van **anders als**. Typ bij de tweede **300**.

```blocks
radio.setGroup(1)
basic.forever(function () {
    if (input.acceleration(Dimension.X) < -300) {
        radio.sendString("links")
    } else if (input.acceleration(Dimension.X) > 300) {
    } else {
        radio.sendString("rechtdoor")
    }
})
```

Dit keer **zonder** min-teken: 300 is naar **rechts**.

## Stuur "rechts"

Sleep ``||radio:Radio verzend zin||`` bij **anders als**. Typ **rechts**.

```blocks
radio.setGroup(1)
basic.forever(function () {
    if (input.acceleration(Dimension.X) < -300) {
        radio.sendString("links")
    } else if (input.acceleration(Dimension.X) > 300) {
        radio.sendString("rechts")
    } else {
        radio.sendString("rechtdoor")
    }
})
```

Nu kiest de afstandsbediening uit **drie** berichten: links, rechts of rechtdoor.

## Niet te snel

Klik op ``||basic:Basis||`` en sleep ``||basic:pauzeer (ms)||`` **onderaan** in ``||basic:de hele tijd||``, onder het ``||logic:als||`` blok. Typ **200**.

```blocks
radio.setGroup(1)
basic.forever(function () {
    if (input.acceleration(Dimension.X) < -300) {
        radio.sendString("links")
    } else if (input.acceleration(Dimension.X) > 300) {
        radio.sendString("rechts")
    } else {
        radio.sendString("rechtdoor")
    }
    basic.pause(200)
})
```

**Waarom?** Zonder pauze stuurt hij duizenden berichten. Dan raakt de radio **verstopt**, net als iedereen die tegelijk door elkaar praat.

## 🧩 Nu: De ontvanger @showdialog

**Wat:** Je maakt het stuk dat de berichten ontvangt en kijkt welk woord er binnenkwam.

**Waarom:** De andere micro:bit moet weten wat de afstandsbediening stuurt.

## Berichten ontvangen

Klik op ``||radio:Radio||`` en sleep ``||radio:wanneer de radio ontvangt ontvangenTekenreeks||`` naar het werkveld.

```blocks
radio.onReceivedString(function (receivedString) {
})
radio.setGroup(1)
basic.forever(function () {
    if (input.acceleration(Dimension.X) < -300) {
        radio.sendString("links")
    } else if (input.acceleration(Dimension.X) > 300) {
        radio.sendString("rechts")
    } else {
        radio.sendString("rechtdoor")
    }
    basic.pause(200)
})
```

**Wat doet dit blokje?** Komt er een bericht binnen, dan gebeurt wat erin zit. Het bericht zelf zit in het doosje **ontvangenTekenreeks**.

## Wat kwam er binnen?

Klik op ``||logic:Logisch||`` en sleep ``||logic:als dan anders||`` **in** het radioblok.

```blocks
radio.onReceivedString(function (receivedString) {
    if (true) {
    } else {
    }
})
radio.setGroup(1)
basic.forever(function () {
    if (input.acceleration(Dimension.X) < -300) {
        radio.sendString("links")
    } else if (input.acceleration(Dimension.X) > 300) {
        radio.sendString("rechts")
    } else {
        radio.sendString("rechtdoor")
    }
    basic.pause(200)
})
```

**Waarom?** De ontvanger moet ook **kiezen**: welke pijl laat ik zien?

## Woorden vergelijken

Sleep ``||logic:"" = ""||`` uit ``||logic:Logisch||`` op het woordje **waar**.

```blocks
radio.onReceivedString(function (receivedString) {
    if ("" == "") {
    } else {
    }
})
radio.setGroup(1)
basic.forever(function () {
    if (input.acceleration(Dimension.X) < -300) {
        radio.sendString("links")
    } else if (input.acceleration(Dimension.X) > 300) {
        radio.sendString("rechts")
    } else {
        radio.sendString("rechtdoor")
    }
    basic.pause(200)
})
```

**Wat doet dit blokje?** Het kijkt of twee **woorden** precies hetzelfde zijn. Let op: dit blokje heeft aanhalingstekens, niet het blokje met de nullen.

## Het bericht

Sleep het blokje ``||variables:ontvangenTekenreeks||`` uit het radioblok op de **linkerkant** van de vergelijking.

```blocks
radio.onReceivedString(function (receivedString) {
    if (receivedString == "") {
    } else {
    }
})
radio.setGroup(1)
basic.forever(function () {
    if (input.acceleration(Dimension.X) < -300) {
        radio.sendString("links")
    } else if (input.acceleration(Dimension.X) > 300) {
        radio.sendString("rechts")
    } else {
        radio.sendString("rechtdoor")
    }
    basic.pause(200)
})
```

**Tip:** pak het vast **in** het radioblok en sleep het eruit. In het radioblok blijft er gewoon eentje staan.

## 🧩 Nu: Pijlen laten zien @showdialog

**Wat:** Komt "links" binnen, dan laat de ontvanger een pijl naar links zien. Anders een pijl omhoog.

**Waarom:** Zo zie je meteen welke kant de afstandsbediening op stuurt.

## Is het "links"?

Klik op de **rechterkant** van de vergelijking en typ **links**.

```blocks
radio.onReceivedString(function (receivedString) {
    if (receivedString == "links") {
    } else {
    }
})
radio.setGroup(1)
basic.forever(function () {
    if (input.acceleration(Dimension.X) < -300) {
        radio.sendString("links")
    } else if (input.acceleration(Dimension.X) > 300) {
        radio.sendString("rechts")
    } else {
        radio.sendString("rechtdoor")
    }
    basic.pause(200)
})
```

Typ het **precies** zoals bij het versturen: met een kleine letter. Anders zijn de woorden niet hetzelfde.

## Pijl naar links

Klik op ``||basic:Basis||`` en sleep ``||basic:toon pijl||`` bij **dan**. Klik op de pijl en kies **West**. ⬅️

```blocks
radio.onReceivedString(function (receivedString) {
    if (receivedString == "links") {
        basic.showArrow(ArrowNames.West)
    } else {
    }
})
radio.setGroup(1)
basic.forever(function () {
    if (input.acceleration(Dimension.X) < -300) {
        radio.sendString("links")
    } else if (input.acceleration(Dimension.X) > 300) {
        radio.sendString("rechts")
    } else {
        radio.sendString("rechtdoor")
    }
    basic.pause(200)
})
```

**West** is op een kaart links. Net als op een kompas: Noord, Oost, Zuid, West. 🧭

## Pijl rechtdoor

Sleep nog een ``||basic:toon pijl||`` bij **anders**. Kies **Noord**. ⬆️

```blocks
radio.onReceivedString(function (receivedString) {
    if (receivedString == "links") {
        basic.showArrow(ArrowNames.West)
    } else {
        basic.showArrow(ArrowNames.North)
    }
})
radio.setGroup(1)
basic.forever(function () {
    if (input.acceleration(Dimension.X) < -300) {
        radio.sendString("links")
    } else if (input.acceleration(Dimension.X) > 300) {
        radio.sendString("rechts")
    } else {
        radio.sendString("rechtdoor")
    }
    basic.pause(200)
})
```

**Noord** is omhoog: rechtdoor. Staat de pijl al op Noord? Dan is het goed.

## Probeer het

Er staan nu **twee micro:bits** op het scherm. Beweeg je muis helemaal naar links over de **eerste**, zodat hij kantelt.

Wijst de **tweede** naar links? En recht omhoog als je de eerste niet kantelt? 🎮

![Twee micro:bits naast elkaar in de simulator](https://uitvindlab.nl/microbit/img/sim-twee-microbits.png)

## 🧩 Nu: De pijl naar rechts @showdialog

**Wat:** Je maakt de laatste pijl: die naar rechts.

**Waarom:** De afstandsbediening stuurt drie woorden, dus de ontvanger heeft drie pijlen nodig.

## Nog een pijl

Klik op het **plusje** onderaan het ``||logic:als||`` blok in het radioblok. Sleep een ``||logic:"" = ""||`` op de lege plek bij **anders als**.

```blocks
radio.onReceivedString(function (receivedString) {
    if (receivedString == "links") {
        basic.showArrow(ArrowNames.West)
    } else if ("" == "") {
    } else {
        basic.showArrow(ArrowNames.North)
    }
})
radio.setGroup(1)
basic.forever(function () {
    if (input.acceleration(Dimension.X) < -300) {
        radio.sendString("links")
    } else if (input.acceleration(Dimension.X) > 300) {
        radio.sendString("rechts")
    } else {
        radio.sendString("rechtdoor")
    }
    basic.pause(200)
})
```

**Waarom?** Er mist nog één pijl: die naar **rechts**.

## Is het "rechts"?

Sleep ``||variables:ontvangenTekenreeks||`` op de linkerkant. Typ aan de rechterkant **rechts**.

```blocks
radio.onReceivedString(function (receivedString) {
    if (receivedString == "links") {
        basic.showArrow(ArrowNames.West)
    } else if (receivedString == "rechts") {
    } else {
        basic.showArrow(ArrowNames.North)
    }
})
radio.setGroup(1)
basic.forever(function () {
    if (input.acceleration(Dimension.X) < -300) {
        radio.sendString("links")
    } else if (input.acceleration(Dimension.X) > 300) {
        radio.sendString("rechts")
    } else {
        radio.sendString("rechtdoor")
    }
    basic.pause(200)
})
```

Dit deed je net ook al bij **links**. Nu is het precies hetzelfde, met een ander woord.

## Pijl naar rechts

Sleep ``||basic:toon pijl||`` bij **anders als**. Kies **Oost**. ➡️

```blocks
radio.onReceivedString(function (receivedString) {
    if (receivedString == "links") {
        basic.showArrow(ArrowNames.West)
    } else if (receivedString == "rechts") {
        basic.showArrow(ArrowNames.East)
    } else {
        basic.showArrow(ArrowNames.North)
    }
})
radio.setGroup(1)
basic.forever(function () {
    if (input.acceleration(Dimension.X) < -300) {
        radio.sendString("links")
    } else if (input.acceleration(Dimension.X) > 300) {
        radio.sendString("rechts")
    } else {
        radio.sendString("rechtdoor")
    }
    basic.pause(200)
})
```

**Oost** is op een kaart rechts. Nu heeft de ontvanger alle drie de pijlen.

## Stuur maar!

Kantel de **eerste** micro:bit naar **links**, naar **rechts** en weer **recht**. Beweeg je muis daarvoor over de eerste micro:bit.

Wijzen de pijlen op de **tweede** mee? 🎮

## 💡 Straks met wielen @showdialog

Een robotauto met een afstandsbediening werkt **precies zo**. 🚗

De afstandsbediening stuurt "links", "rechts" of "rechtdoor". Maar in plaats van een pijl te laten zien, laat de auto zijn **wielen** draaien:

- **links**: de wielen rechts draaien harder, de auto gaat naar links ↩️
- **rechts**: de wielen links draaien harder, de auto gaat naar rechts ↪️
- **rechtdoor**: alle wielen even hard ⬆️

## Op twee echte micro:bits

Heb je er twee? Sluit ze één voor één aan met de **USB-kabel** en zet het programma op **allebei** met ``|Downloaden|``.

Kantel de ene en kijk naar de andere. Wijzen de pijlen mee? Straks worden die pijlen echte bochten! 🚗

![De paarse knop Downloaden linksonder](https://uitvindlab.nl/microbit/img/downloaden.png)

## Klaar! @showdialog

Je hebt een echte **afstandsbediening** gemaakt! 🎮

🔑 **Geheime code: STUURKNUPPEL**. Typ hem op de lessenpagina bij deze les. Dan krijgt de les een vinkje en verdien je badges!

**Uitdagingen:**

1. Laat bij **rechtdoor** iets anders zien, bijvoorbeeld het **blije gezicht**.
2. Maak de afstandsbediening **gevoeliger**: verander **-300** en **300** in **-150** en **150**. Wat merk je?
3. Voeg **achteruit** toe: kantel naar voren en naar achteren met ``||input:versnelling (mg) y||``, verstuur **achteruit** en laat dan een pijl naar **Zuid** zien. Tip: zoek eerst uit welke kant op het getal onder 0 komt.
