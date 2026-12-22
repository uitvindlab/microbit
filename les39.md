# Les 39: Volg de leider

## Welkom! @showdialog

Twee robotauto's die **samen dansen**! 💃

Jullie zetten allebei **hetzelfde programma** op je eigen auto. Wie op **A** drukt, is de **leider**: die auto danst. De andere auto is de **volger**: die hoort via de radio wat de leider doet, en doet het na.

**Nodig:** twee robotauto's met batterijen, de USB-kabels, en een groot stuk **vrije vloer**.

## 💡 Twee auto's, één dans @showdialog

- Zet de auto's altijd op de **grond**, nooit op tafel.
- Haal de **USB-kabel** eruit voordat ze gaan rijden.
- Er drukt maar **één** van jullie op **A**. Dat is de leider.
- Gaat er iets mis? Pak je auto op en zet de schakelaar op **OFF**.

De micro:bit op het scherm kan niet rijden. Proberen doe je met de **echte** auto's.

## 💡 Wat is een radiogroep? @showdialog

Je auto's praten met elkaar via de **radio**, net als een **walkietalkie**. Weet je nog, les 8 en les 28?

Een walkietalkie heeft **kanalen**. Alleen wie op hetzelfde kanaal staat, hoort je. Bij de micro:bit heet een kanaal een **groep**.

Spreek samen een getal af tussen **0 en 255**. Kies een getal dat **niemand anders** gebruikt, anders danst er misschien een vreemde auto mee!

![Twee micro:bits op het scherm die elkaar berichten sturen](https://uitvindlab.nl/microbit/img/sim-twee-microbits.png)

**Wat:** Jullie zetten allebei je auto op hetzelfde radiokanaal.

**Waarom:** Alleen dan hoort de volger wat de leider zegt.

## Jullie kanaal

Klik op ``||radio:Radio||`` en sleep ``||radio:Radio instellen groep 1||`` in ``||basic:bij opstarten||``. Typ het getal dat jullie samen kozen.

```blocks
radio.setGroup(23)
```

**Let op:** jullie typen allebei **precies hetzelfde** getal. Anders horen de auto's elkaar niet.

## 💡 Een geheime dans-code @showdialog

De leider kan niet roepen "rij vooruit!". Hij stuurt een **nummer** door de lucht. Jullie spreken af wat elk nummer betekent:

- **1** = vooruit
- **2** = achteruit
- **3** = draai links
- **4** = draai rechts

Net als een geheime code bij verstoppertje: één klap betekent "kom maar", twee klappen "blijf zitten". 🤫

![De vier wielen van de auto van bovenaf, met pijlen voor vooruit, opzij en draaien](https://uitvindlab.nl/microbit/img/mecanum.png)

**Wat:** Je maakt knop A: de leider roept "1" en rijdt dan zelf vooruit.

**Waarom:** Zo weet de volger welke danspas de leider doet.

## Knop A: de leider

Sleep ``||input:wanneer knop A wordt ingedrukt||`` naar het werkveld.

```blocks
radio.setGroup(23)
input.onButtonPressed(Button.A, function () {
})
```

De auto waarop je **A** drukt, wordt de leider.

## Leiderslicht

Klik op ``||robot:Robot||`` en sleep ``||robot:zet lampjes op rood||`` in het knopblok. Kies **blauw**.

```blocks
radio.setGroup(23)
input.onButtonPressed(Button.A, function () {
    robot.lampjes(RobotKleur.Blauw)
})
```

Blauw betekent: ik ben de **leider**. 🔵

## Vertel het de volger

Sleep ``||radio:Radio verzend nummer 0||`` onder het blauwe licht en typ **1**.

```blocks
radio.setGroup(23)
input.onButtonPressed(Button.A, function () {
    robot.lampjes(RobotKleur.Blauw)
    radio.sendNumber(1)
})
```

**Wat doet dit blokje?** Het roept door de lucht: "**1**!" Volgens jullie code betekent dat: vooruit.

## Zelf vooruit

Sleep ``||robot:rijd vooruit met snelheid 50||`` eronder. Maak van de **50** een **40**.

```blocks
radio.setGroup(23)
input.onButtonPressed(Button.A, function () {
    robot.lampjes(RobotKleur.Blauw)
    radio.sendNumber(1)
    robot.rijd(RobotRichting.Vooruit, 40)
})
```

De leider **vertelt** het eerst, en **doet** het dan zelf. Rustig aan, met 40: er rijdt nog een auto naast hem.

## 🧩 Nu: Netjes stoppen @showdialog

**Wat:** De leider rijdt 1 seconde en stopt dan.

**Waarom:** Zo duurt elke danspas even lang, en staat de auto daarna weer stil.

## Een seconde

Sleep ``||basic:pauzeer (ms) 100||`` eronder en typ **1000**.

```blocks
radio.setGroup(23)
input.onButtonPressed(Button.A, function () {
    robot.lampjes(RobotKleur.Blauw)
    radio.sendNumber(1)
    robot.rijd(RobotRichting.Vooruit, 40)
    basic.pause(1000)
})
```

## Stop!

Sleep ``||robot:stop de robot||`` eronder. 🛑

```blocks
radio.setGroup(23)
input.onButtonPressed(Button.A, function () {
    robot.lampjes(RobotKleur.Blauw)
    radio.sendNumber(1)
    robot.rijd(RobotRichting.Vooruit, 40)
    basic.pause(1000)
    robot.stop()
})
```

Vergeet hem nooit: zonder stop danst de leider door tot de muur!

## Licht uit

Sleep ``||robot:zet lampjes op rood||`` onder ``||robot:stop de robot||`` en kies **uit**.

```blocks
radio.setGroup(23)
input.onButtonPressed(Button.A, function () {
    robot.lampjes(RobotKleur.Blauw)
    radio.sendNumber(1)
    robot.rijd(RobotRichting.Vooruit, 40)
    basic.pause(1000)
    robot.stop()
    robot.lampjes(RobotKleur.Uit)
})
```

Lampjes uit betekent: de dans is klaar.

## 🧩 Nu: De volger luistert @showdialog

**Wat:** De volger luistert naar de radio en kijkt of er een 1 binnenkomt.

**Waarom:** Zo weet hij welke danspas hij moet nadoen.

## De volger luistert

Sleep ``||radio:wanneer de radio ontvangt ontvangenNummer||`` naar het werkveld.

```blocks
radio.setGroup(23)
input.onButtonPressed(Button.A, function () {
    robot.lampjes(RobotKleur.Blauw)
    radio.sendNumber(1)
    robot.rijd(RobotRichting.Vooruit, 40)
    basic.pause(1000)
    robot.stop()
    robot.lampjes(RobotKleur.Uit)
})
radio.onReceivedNumber(function (receivedNumber) {
})
```

**Wat doet dit blok?** Dit is het stuk voor de **volger**. Komt er een nummer binnen, dan zit het in het doosje ``||variables:ontvangenNummer||``.

## Volgerslicht

Sleep ``||robot:zet lampjes op rood||`` in het radioblok en kies **groen**.

```blocks
radio.setGroup(23)
input.onButtonPressed(Button.A, function () {
    robot.lampjes(RobotKleur.Blauw)
    radio.sendNumber(1)
    robot.rijd(RobotRichting.Vooruit, 40)
    basic.pause(1000)
    robot.stop()
    robot.lampjes(RobotKleur.Uit)
})
radio.onReceivedNumber(function (receivedNumber) {
    robot.lampjes(RobotKleur.Groen)
})
```

Groen betekent: ik ben de **volger**. 🟢 Zo zie je meteen wie wie is.

## Kiezen

Sleep ``||logic:als waar dan||`` onder het groene licht.

```blocks
radio.setGroup(23)
input.onButtonPressed(Button.A, function () {
    robot.lampjes(RobotKleur.Blauw)
    radio.sendNumber(1)
    robot.rijd(RobotRichting.Vooruit, 40)
    basic.pause(1000)
    robot.stop()
    robot.lampjes(RobotKleur.Uit)
})
radio.onReceivedNumber(function (receivedNumber) {
    robot.lampjes(RobotKleur.Groen)
    if (true) {
    }
})
```

De volger moet bij elk nummer **kiezen** wat hij doet, net als de auto in les 28.

## Is gelijk aan

Sleep ``||logic:0 = 0||`` op **waar**.

```blocks
radio.setGroup(23)
input.onButtonPressed(Button.A, function () {
    robot.lampjes(RobotKleur.Blauw)
    radio.sendNumber(1)
    robot.rijd(RobotRichting.Vooruit, 40)
    basic.pause(1000)
    robot.stop()
    robot.lampjes(RobotKleur.Uit)
})
radio.onReceivedNumber(function (receivedNumber) {
    robot.lampjes(RobotKleur.Groen)
    if (0 == 0) {
    }
})
```

## Is het een 1?

Sleep ``||variables:ontvangenNummer||`` uit het radioblok op de **linker** 0. Typ rechts **1**.

```blocks
radio.setGroup(23)
input.onButtonPressed(Button.A, function () {
    robot.lampjes(RobotKleur.Blauw)
    radio.sendNumber(1)
    robot.rijd(RobotRichting.Vooruit, 40)
    basic.pause(1000)
    robot.stop()
    robot.lampjes(RobotKleur.Uit)
})
radio.onReceivedNumber(function (receivedNumber) {
    robot.lampjes(RobotKleur.Groen)
    if (receivedNumber == 1) {
    }
})
```

## 🧩 Nu: Nadoen en stoppen @showdialog

**Wat:** Bij een 1 rijdt de volger 1 seconde vooruit en stopt dan vanzelf.

**Waarom:** Zo doet hij precies hetzelfde als de leider, en blijft het veilig.

## Doe het na

Sleep ``||robot:rijd vooruit met snelheid 50||`` bij **dan** en maak er **40** van.

```blocks
radio.setGroup(23)
input.onButtonPressed(Button.A, function () {
    robot.lampjes(RobotKleur.Blauw)
    radio.sendNumber(1)
    robot.rijd(RobotRichting.Vooruit, 40)
    basic.pause(1000)
    robot.stop()
    robot.lampjes(RobotKleur.Uit)
})
radio.onReceivedNumber(function (receivedNumber) {
    robot.lampjes(RobotKleur.Groen)
    if (receivedNumber == 1) {
        robot.rijd(RobotRichting.Vooruit, 40)
    }
})
```

Precies dezelfde snelheid als de leider. Anders loopt de volger voor of achter.

## Net zo lang

Sleep ``||basic:pauzeer (ms) 100||`` **onder** het ``||logic:als||`` blok, niet erin. Typ **1000**.

```blocks
radio.setGroup(23)
input.onButtonPressed(Button.A, function () {
    robot.lampjes(RobotKleur.Blauw)
    radio.sendNumber(1)
    robot.rijd(RobotRichting.Vooruit, 40)
    basic.pause(1000)
    robot.stop()
    robot.lampjes(RobotKleur.Uit)
})
radio.onReceivedNumber(function (receivedNumber) {
    robot.lampjes(RobotKleur.Groen)
    if (receivedNumber == 1) {
        robot.rijd(RobotRichting.Vooruit, 40)
    }
    basic.pause(1000)
})
```

Elke danspas duurt **1 seconde**, bij de leider en bij de volger.

## Vanzelf stoppen

Sleep ``||robot:stop de robot||`` onder ``||basic:pauzeer (ms) 1000||``. 🛑

```blocks
radio.setGroup(23)
input.onButtonPressed(Button.A, function () {
    robot.lampjes(RobotKleur.Blauw)
    radio.sendNumber(1)
    robot.rijd(RobotRichting.Vooruit, 40)
    basic.pause(1000)
    robot.stop()
    robot.lampjes(RobotKleur.Uit)
})
radio.onReceivedNumber(function (receivedNumber) {
    robot.lampjes(RobotKleur.Groen)
    if (receivedNumber == 1) {
        robot.rijd(RobotRichting.Vooruit, 40)
    }
    basic.pause(1000)
    robot.stop()
})
```

**Waarom hier een stop?** Valt er een radiobericht weg, dan stopt de volger toch vanzelf na 1 seconde. Veilig! 🛟

## Volger klaar

Sleep ``||robot:zet lampjes op rood||`` onder ``||robot:stop de robot||`` en kies **uit**.

```blocks
radio.setGroup(23)
input.onButtonPressed(Button.A, function () {
    robot.lampjes(RobotKleur.Blauw)
    radio.sendNumber(1)
    robot.rijd(RobotRichting.Vooruit, 40)
    basic.pause(1000)
    robot.stop()
    robot.lampjes(RobotKleur.Uit)
})
radio.onReceivedNumber(function (receivedNumber) {
    robot.lampjes(RobotKleur.Groen)
    if (receivedNumber == 1) {
        robot.rijd(RobotRichting.Vooruit, 40)
    }
    basic.pause(1000)
    robot.stop()
    robot.lampjes(RobotKleur.Uit)
})
```

## 🧩 Nu: Testen met de auto's @showdialog

**Wat:** Jullie zetten het programma op allebei de auto's en testen de eerste danspas.

**Waarom:** De micro:bit op het scherm kan niet rijden.

**Nodig:** Allebei jullie **robotauto's** en een stuk vrije vloer.

## Op allebei de auto's

Zet de schakelaar op **ON** en steek de USB-kabel in de micro:bit in **je eigen** auto. Klik op ``|Downloaden|``.

![De paarse knop Downloaden linksonder](https://uitvindlab.nl/microbit/img/downloaden.png)

Je maatje doet hetzelfde met zijn of haar auto. Haal daarna de kabels eruit.

## Probeer het

Zet de auto's **naast elkaar** op de grond, allebei met de neus dezelfde kant op. Laat een **grote stap** ruimte tussen ze, en vrije vloer ervoor.

Eén van jullie drukt op **A**. Rijdt de blauwe leider vooruit, en de groene volger mee? 🚗🚗

**Kijk goed:** de volger begint **een heel klein beetje later**. Hij moet eerst het radiobericht horen. Ook rijdt geen auto precies even hard, dus ze lopen een beetje uit elkaar. Daarom die ruimte ertussen!

## 🧩 Nu: Een draai voor de leider @showdialog

**Wat:** De leider stuurt een 4 en draait dan rechts.

**Waarom:** Met twee danspassen wordt het pas echt een dans.

## Tweede danspas

Sleep nog een ``||radio:Radio verzend nummer 0||`` in het blok van knop **A**, onder ``||basic:pauzeer (ms) 1000||``. Typ **4**.

```blocks
radio.setGroup(23)
input.onButtonPressed(Button.A, function () {
    robot.lampjes(RobotKleur.Blauw)
    radio.sendNumber(1)
    robot.rijd(RobotRichting.Vooruit, 40)
    basic.pause(1000)
    radio.sendNumber(4)
    robot.stop()
    robot.lampjes(RobotKleur.Uit)
})
radio.onReceivedNumber(function (receivedNumber) {
    robot.lampjes(RobotKleur.Groen)
    if (receivedNumber == 1) {
        robot.rijd(RobotRichting.Vooruit, 40)
    }
    basic.pause(1000)
    robot.stop()
    robot.lampjes(RobotKleur.Uit)
})
```

**4** betekent: draai rechts.

## Leider draait

Sleep ``||robot:rijd vooruit met snelheid 50||`` onder de **4**. Kies **draai rechts** en maak er **40** van.

```blocks
radio.setGroup(23)
input.onButtonPressed(Button.A, function () {
    robot.lampjes(RobotKleur.Blauw)
    radio.sendNumber(1)
    robot.rijd(RobotRichting.Vooruit, 40)
    basic.pause(1000)
    radio.sendNumber(4)
    robot.rijd(RobotRichting.DraaiRechts, 40)
    robot.stop()
    robot.lampjes(RobotKleur.Uit)
})
radio.onReceivedNumber(function (receivedNumber) {
    robot.lampjes(RobotKleur.Groen)
    if (receivedNumber == 1) {
        robot.rijd(RobotRichting.Vooruit, 40)
    }
    basic.pause(1000)
    robot.stop()
    robot.lampjes(RobotKleur.Uit)
})
```

## Draai een seconde

Sleep ``||basic:pauzeer (ms) 100||`` onder **draai rechts** en typ **1000**.

```blocks
radio.setGroup(23)
input.onButtonPressed(Button.A, function () {
    robot.lampjes(RobotKleur.Blauw)
    radio.sendNumber(1)
    robot.rijd(RobotRichting.Vooruit, 40)
    basic.pause(1000)
    radio.sendNumber(4)
    robot.rijd(RobotRichting.DraaiRechts, 40)
    basic.pause(1000)
    robot.stop()
    robot.lampjes(RobotKleur.Uit)
})
radio.onReceivedNumber(function (receivedNumber) {
    robot.lampjes(RobotKleur.Groen)
    if (receivedNumber == 1) {
        robot.rijd(RobotRichting.Vooruit, 40)
    }
    basic.pause(1000)
    robot.stop()
    robot.lampjes(RobotKleur.Uit)
})
```

Ook deze pas duurt 1 seconde, net als bij de volger.

## 🧩 Nu: De volger draait mee @showdialog

**Wat:** De volger krijgt een tweede als-blok voor de 4.

**Waarom:** Voor elk nummer heeft de volger een eigen als-blok nodig.

## Nog een keuze

Klik met de rechtermuisknop op het ``||logic:als||`` blok in het radioblok en kies **Dupliceren**. Sleep de kopie **onder** het eerste ``||logic:als||`` blok.

```blocks
radio.setGroup(23)
input.onButtonPressed(Button.A, function () {
    robot.lampjes(RobotKleur.Blauw)
    radio.sendNumber(1)
    robot.rijd(RobotRichting.Vooruit, 40)
    basic.pause(1000)
    radio.sendNumber(4)
    robot.rijd(RobotRichting.DraaiRechts, 40)
    basic.pause(1000)
    robot.stop()
    robot.lampjes(RobotKleur.Uit)
})
radio.onReceivedNumber(function (receivedNumber) {
    robot.lampjes(RobotKleur.Groen)
    if (receivedNumber == 1) {
        robot.rijd(RobotRichting.Vooruit, 40)
    }
    if (receivedNumber == 1) {
        robot.rijd(RobotRichting.Vooruit, 40)
    }
    basic.pause(1000)
    robot.stop()
    robot.lampjes(RobotKleur.Uit)
})
```

**Dupliceren** kopieert het hele blok, met alles wat erin zit.

## Is het een 4?

Typ in de kopie een **4** in plaats van de **1**.

```blocks
radio.setGroup(23)
input.onButtonPressed(Button.A, function () {
    robot.lampjes(RobotKleur.Blauw)
    radio.sendNumber(1)
    robot.rijd(RobotRichting.Vooruit, 40)
    basic.pause(1000)
    radio.sendNumber(4)
    robot.rijd(RobotRichting.DraaiRechts, 40)
    basic.pause(1000)
    robot.stop()
    robot.lampjes(RobotKleur.Uit)
})
radio.onReceivedNumber(function (receivedNumber) {
    robot.lampjes(RobotKleur.Groen)
    if (receivedNumber == 1) {
        robot.rijd(RobotRichting.Vooruit, 40)
    }
    if (receivedNumber == 4) {
        robot.rijd(RobotRichting.Vooruit, 40)
    }
    basic.pause(1000)
    robot.stop()
    robot.lampjes(RobotKleur.Uit)
})
```

## Volger draait

Klik in de kopie op **vooruit** en kies **draai rechts**.

```blocks
radio.setGroup(23)
input.onButtonPressed(Button.A, function () {
    robot.lampjes(RobotKleur.Blauw)
    radio.sendNumber(1)
    robot.rijd(RobotRichting.Vooruit, 40)
    basic.pause(1000)
    radio.sendNumber(4)
    robot.rijd(RobotRichting.DraaiRechts, 40)
    basic.pause(1000)
    robot.stop()
    robot.lampjes(RobotKleur.Uit)
})
radio.onReceivedNumber(function (receivedNumber) {
    robot.lampjes(RobotKleur.Groen)
    if (receivedNumber == 1) {
        robot.rijd(RobotRichting.Vooruit, 40)
    }
    if (receivedNumber == 4) {
        robot.rijd(RobotRichting.DraaiRechts, 40)
    }
    basic.pause(1000)
    robot.stop()
    robot.lampjes(RobotKleur.Uit)
})
```

Nu kent de volger twee danspassen: **1** en **4**. 🕺

## Dansen maar!

Download het programma weer naar **allebei** de auto's. Zet ze naast elkaar, met ruimte ertussen, en druk op **A**.

Rijden ze samen vooruit en draaien ze samen rechtsom? Wissel daarna: nu drukt de ander op **A** en is de andere auto de leider. 🎉

## Klaar! @showdialog

Jullie auto's dansen samen, zonder draadjes! 🎉

🔑 **Geheime code: SPIEGELDANS**. Typ hem op de lessenpagina bij deze les. Dan krijgt de les een vinkje en verdien je badges!

**Uitdagingen:**

1. Maak een tweede dans onder knop **B**. Laat de leider bijvoorbeeld eerst **draaien** en dan **vooruit** rijden.
2. Maak de dans **langer**: voeg **2** (achteruit) en **3** (draai links) toe. Vergeet niet: de volger heeft voor elk nieuw nummer een eigen ``||logic:als||`` blok nodig.
3. Laat de volger het **spiegelbeeld** dansen: draait de leider rechts, dan draait de volger **links**. Welk blokje in het radioblok moet je daarvoor veranderen?

```package
robotauto-nl=github:uitvindlab/microbit/robot
```
