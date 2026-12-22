# Les 11: Koekjestrommel-alarm

## Welkom! @showdialog

Wie snoept er stiekem uit de **koekjestrommel**? 🍪

Je legt een micro:bit **in** de trommel. Gaat het deksel open, dan komt er licht binnen. De micro:bit stuurt dan via de **radio** een bericht naar een tweede micro:bit: **Iemand zit aan de koekjes!**

Dit heb je nodig:

- **twee** micro:bits, de USB-kabel en een **batterijhouder** met batterijen
- een koekjestrommel (of een doos met een deksel)
- koekjes, natuurlijk 😋

**Wat:** Nu laat je de micro:bit een getal zien: hoeveel licht hij voelt.

**Waarom:** Zo weet je hoe licht het is als de trommel open of dicht is.

## Licht meten

Sleep ``||input:wanneer knop A wordt ingedrukt||`` naar het werkveld.

```blocks
input.onButtonPressed(Button.A, function () {
})
```

## Een getal laten zien

Sleep ``||basic:toon nummer||`` in het knop-A-blok.

```blocks
input.onButtonPressed(Button.A, function () {
    basic.showNumber(0)
})
```

## Hoeveel licht?

Klik op ``||input:Invoer||`` en sleep ``||input:lichtniveau||`` op de **0**.

```blocks
input.onButtonPressed(Button.A, function () {
    basic.showNumber(input.lightLevel())
})
```

**Wat doet dit blokje?** De lampjes van de micro:bit kunnen ook licht **voelen**. Het getal gaat van **0** (pikkedonker) tot **255** (heel licht). ☀️

## Probeer het

Druk op het scherm op **A**. Sleep daarna het **zonnetje** linksboven op de micro:bit omhoog of omlaag, en druk weer op **A**.

Verandert het getal?

![Het zonnetje linksboven op de micro:bit op het scherm](https://uitvindlab.nl/microbit/img/sim-licht.png)

## Meet je echte trommel

Sluit je micro:bit aan met de **USB-kabel** en klik op ``|Downloaden|``. Leg hem in de **open** trommel, met de lampjes naar boven, en druk op **A**.

Onthoud het getal. Met het deksel dicht is het pikkedonker: dan is het **0** of bijna 0.

**Tip:** zie je de eerste keer een **0**? Druk dan nog een keer op A. De lichtsensor moet even wakker worden.

## 💡 Een grens kiezen @showdialog

Stel: dicht meet je **0** en open meet je **60**. Waar ligt dan de grens tussen _dicht_ en _open_?

Kies een getal **ertussenin**, bijvoorbeeld de helft: **30**. Meer dan 30? Dan is het deksel open! 🍪

Zo doen echte uitvinders het ook: **eerst meten**, dan een **grens** kiezen. Zo'n grens heet een **drempel**, net als de drempel bij een deur: kom je eroverheen, dan ben je binnen.

**Wat:** Nu zet je met knop B de bewaker aan. Daarna gaan de lampjes uit.

**Waarom:** Zo heb je tijd om het deksel dicht te doen, en ziet de dief niets.

## Op wacht

Maak een blok voor knop **B**. Daarmee zet je straks de bewaker aan.

```blocks
input.onButtonPressed(Button.A, function () {
    basic.showNumber(input.lightLevel())
})
input.onButtonPressed(Button.B, function () {
})
```

## Ik let op!

Zet ``||basic:toon pictogram||`` in het knop-B-blok en kies het **vinkje** (ja).

```blocks
input.onButtonPressed(Button.A, function () {
    basic.showNumber(input.lightLevel())
})
input.onButtonPressed(Button.B, function () {
    basic.showIcon(IconNames.Yes)
})
```

## Tijd om het deksel dicht te doen

Sleep ``||basic:pauzeer (ms)||`` onder het vinkje en typ **5000**.

```blocks
input.onButtonPressed(Button.A, function () {
    basic.showNumber(input.lightLevel())
})
input.onButtonPressed(Button.B, function () {
    basic.showIcon(IconNames.Yes)
    basic.pause(5000)
})
```

**Wat doet dit blokje?** De micro:bit wacht **5000 milliseconden**. Dat is 5 seconden: genoeg tijd om het deksel dicht te doen.

## Lampjes uit

Sleep ``||basic:Wis scherm||`` onder de pauze. Je vindt hem bij ``||basic:Basis||`` onder **...meer**.

```blocks
input.onButtonPressed(Button.A, function () {
    basic.showNumber(input.lightLevel())
})
input.onButtonPressed(Button.B, function () {
    basic.showIcon(IconNames.Yes)
    basic.pause(5000)
    basic.clearScreen()
})
```

**Waarom?** Brandende lampjes geven zelf licht. En met de lampjes uit ziet de dief niet dat er een bewaker in de trommel ligt. 🤫

## 💡 Wat is terwijl? @showdialog

Je kent al **herhalen**: iets een paar keer doen. **terwijl** herhaalt zolang iets **waar** is.

Bijvoorbeeld: _terwijl het regent, blijf je binnen_. Stopt de regen? Dan ga je naar buiten.

Onze bewaker doet: _terwijl het donker is, wacht even_. Wordt het licht? Dan gaat hij verder met het alarm!

**Wat:** Nu laat je de bewaker wachten zolang het donker is in de trommel.

**Waarom:** Pas als het deksel opengaat, moet het alarm afgaan.

## Wachten in het donker

Klik op ``||loops:Lussen||`` en sleep ``||loops:terwijl||`` onder ``||basic:Wis scherm||``.

```blocks
input.onButtonPressed(Button.A, function () {
    basic.showNumber(input.lightLevel())
})
input.onButtonPressed(Button.B, function () {
    basic.showIcon(IconNames.Yes)
    basic.pause(5000)
    basic.clearScreen()
    while (false) {
    }
})
```

## Vergelijken

Sleep ``||logic:0 < 0||`` uit ``||logic:Logisch||`` op het lege vakje van ``||loops:terwijl||``.

```blocks
input.onButtonPressed(Button.A, function () {
    basic.showNumber(input.lightLevel())
})
input.onButtonPressed(Button.B, function () {
    basic.showIcon(IconNames.Yes)
    basic.pause(5000)
    basic.clearScreen()
    while (0 < 0) {
    }
})
```

## Is het nog donker?

Sleep ``||input:lichtniveau||`` op de **eerste 0**.

```blocks
input.onButtonPressed(Button.A, function () {
    basic.showNumber(input.lightLevel())
})
input.onButtonPressed(Button.B, function () {
    basic.showIcon(IconNames.Yes)
    basic.pause(5000)
    basic.clearScreen()
    while (input.lightLevel() < 0) {
    }
})
```

## Jouw drempel

Typ op de **tweede 0** de drempel die jij gekozen hebt, bijvoorbeeld **30**.

```blocks
input.onButtonPressed(Button.A, function () {
    basic.showNumber(input.lightLevel())
})
input.onButtonPressed(Button.B, function () {
    basic.showIcon(IconNames.Yes)
    basic.pause(5000)
    basic.clearScreen()
    while (input.lightLevel() < 30) {
    }
})
```

**Wat staat er nu?** _Terwijl het lichtniveau kleiner is dan 30..._ Dus: zolang het deksel dicht is.

## 🧩 Nu: het alarm versturen @showdialog

**Wat:** De bewaker kijkt steeds opnieuw, en stuurt een codewoord via de radio zodra het licht wordt.

**Waarom:** Zo weet de melder in jouw kamer dat er iemand aan de koekjes zit.

## Even wachten

Zet een ``||basic:pauzeer (ms)||`` **in** de ``||loops:terwijl||`` lus en typ **100**.

```blocks
input.onButtonPressed(Button.A, function () {
    basic.showNumber(input.lightLevel())
})
input.onButtonPressed(Button.B, function () {
    basic.showIcon(IconNames.Yes)
    basic.pause(5000)
    basic.clearScreen()
    while (input.lightLevel() < 30) {
        basic.pause(100)
    }
})
```

**Wat doet dit blokje?** De bewaker wacht een tiende seconde en kijkt dan weer. Zo kijkt hij **10 keer per seconde** of het deksel open is.

## Deksel helemaal open

Sleep nog een ``||basic:pauzeer (ms)||`` **onder** de lus en typ **1000**.

```blocks
input.onButtonPressed(Button.A, function () {
    basic.showNumber(input.lightLevel())
})
input.onButtonPressed(Button.B, function () {
    basic.showIcon(IconNames.Yes)
    basic.pause(5000)
    basic.clearScreen()
    while (input.lightLevel() < 30) {
        basic.pause(100)
    }
    basic.pause(1000)
})
```

**Waarom?** Een metalen trommel houdt **radiogolven** tegen. Na een seconde is het deksel echt open, en kan het bericht naar buiten.

## Kies een radiogroep

Klik op ``||radio:Radio||`` en sleep ``||radio:Radio instellen groep 1||`` in ``||basic:bij opstarten||``.

```blocks
radio.setGroup(1)
input.onButtonPressed(Button.A, function () {
    basic.showNumber(input.lightLevel())
})
input.onButtonPressed(Button.B, function () {
    basic.showIcon(IconNames.Yes)
    basic.pause(5000)
    basic.clearScreen()
    while (input.lightLevel() < 30) {
        basic.pause(100)
    }
    basic.pause(1000)
})
```

**Weet je nog?** Micro:bits in **dezelfde groep** kunnen elkaar berichten sturen, zonder draadjes. 📡

## Verklik de dief!

Sleep ``||radio:Radio verzend zin||`` onder de laatste pauze en typ **KOEKJES**.

```blocks
radio.setGroup(1)
input.onButtonPressed(Button.A, function () {
    basic.showNumber(input.lightLevel())
})
input.onButtonPressed(Button.B, function () {
    basic.showIcon(IconNames.Yes)
    basic.pause(5000)
    basic.clearScreen()
    while (input.lightLevel() < 30) {
        basic.pause(100)
    }
    basic.pause(1000)
    radio.sendString("KOEKJES")
})
```

**Waarom zo kort?** Een radiobericht mag maar **19 tekens** lang zijn. Daarom stuur je een kort **codewoord**. De andere micro:bit weet wat het betekent.

## 🧩 Nu: de melder @showdialog

**Wat:** De tweede micro:bit luistert naar de radio en laat het alarm horen en zien.

**Waarom:** De bewaker ligt verstopt in de trommel. De melder ligt bij jou.

## Een bericht ontvangen

Sleep ``||radio:wanneer de radio ontvangt ontvangenTekenreeks||`` naar het werkveld.

```blocks
radio.setGroup(1)
input.onButtonPressed(Button.A, function () {
    basic.showNumber(input.lightLevel())
})
input.onButtonPressed(Button.B, function () {
    basic.showIcon(IconNames.Yes)
    basic.pause(5000)
    basic.clearScreen()
    while (input.lightLevel() < 30) {
        basic.pause(100)
    }
    basic.pause(1000)
    radio.sendString("KOEKJES")
})
radio.onReceivedString(function (receivedString) {
})
```

## Boevenmuziek

Klik op ``||music:Muziek||`` en sleep ``||music:speel melodie||`` in het radioblok. Kies de melodie **boef** en **op de achtergrond**.

```blocks
radio.setGroup(1)
input.onButtonPressed(Button.A, function () {
    basic.showNumber(input.lightLevel())
})
input.onButtonPressed(Button.B, function () {
    basic.showIcon(IconNames.Yes)
    basic.pause(5000)
    basic.clearScreen()
    while (input.lightLevel() < 30) {
        basic.pause(100)
    }
    basic.pause(1000)
    radio.sendString("KOEKJES")
})
radio.onReceivedString(function (receivedString) {
    music.play(music.builtInPlayableMelody(Melodies.Baddy), music.PlaybackMode.InBackground)
})
```

**Tip:** geluid hoor je op een micro:bit **V2** (met luidsprekertje). **Op de achtergrond** betekent: de muziek speelt, en tegelijk gaat de micro:bit verder met het volgende blokje.

## Het hele verhaal

Sleep ``||basic:toon tekens||`` onder de melodie en typ **Iemand zit aan de koekjes!**

```blocks
radio.setGroup(1)
input.onButtonPressed(Button.A, function () {
    basic.showNumber(input.lightLevel())
})
input.onButtonPressed(Button.B, function () {
    basic.showIcon(IconNames.Yes)
    basic.pause(5000)
    basic.clearScreen()
    while (input.lightLevel() < 30) {
        basic.pause(100)
    }
    basic.pause(1000)
    radio.sendString("KOEKJES")
})
radio.onReceivedString(function (receivedString) {
    music.play(music.builtInPlayableMelody(Melodies.Baddy), music.PlaybackMode.InBackground)
    basic.showString("Iemand zit aan de koekjes!")
})
```

**Wat doet dit blokje?** Hier mag de zin wél lang zijn: hij gaat niet door de radio. De micro:bit die het codewoord krijgt, laat de hele zin zien.

## Probeer het

Er staan nu **twee micro:bits** op het scherm. Sleep bij de **eerste** het zonnetje helemaal naar **beneden**: het deksel is dicht.

Druk bij de eerste op **B** en wacht tot het vinkje weg is. Sleep dan het zonnetje omhoog. Wat zegt de **tweede** micro:bit? 🍪

![Twee micro:bits naast elkaar op het scherm](https://uitvindlab.nl/microbit/img/sim-twee-microbits.png)

## 🧩 Nu: de echte koekjestrommel @showdialog

**Wat:** Je zet het programma op twee micro:bits en legt de bewaker in de trommel.

**Waarom:** Zo betrap je een echte koekjesdief.

**Nodig:** Twee micro:bits, de batterijhouder met batterijen en de koekjestrommel.

## Op twee echte micro:bits

Zet het programma met ``|Downloaden|`` op **allebei** je micro:bits. Het is **hetzelfde** programma: de micro:bit waarop je **B** drukt, wordt de bewaker.

De andere micro:bit is de **melder**. Leg hem in jouw kamer.

## Bouwen: de bewaker in de trommel

Sluit de **batterijhouder** aan op de bewaker. Leg hem in de trommel, met de **lampjes naar boven** en de koekjes ernaast.

Druk op **B** en doe binnen 5 seconden het deksel dicht. 🤫

## Betrap de koekjesdief!

Laat iemand de trommel openmaken. Hoor je de boevenmuziek op de melder? 🎵🍪

**Gaat hij te vroeg af?** Kies een hogere drempel. **Gaat hij niet af?** Kies een lagere drempel, of leg de melder wat dichterbij. Druk daarna weer op **B** om opnieuw op wacht te gaan.

## Klaar! @showdialog

Goed gedaan! Geen koekje is nog veilig voor jou... of juist wel! 🍪🌟

🔑 **Geheime code: KOEKJESDIEF**. Typ hem op de lessenpagina bij deze les. Dan krijgt de les een vinkje en verdien je badges!

**Uitdagingen:**

1. Laat de bewaker ook een plaatje zien als het deksel opengaat. Schrikt de dief? 😱
2. Tel op de melder hoe vaak de trommel is opengegaan, met een variabele. Laat het getal zien als je op **A+B** drukt.
3. Leg de bewaker op een donkere plek in je kamer, zoals in een la. Wie maakt jouw la open?
