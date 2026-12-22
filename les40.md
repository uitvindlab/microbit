# Les 40: Robot-estafette

## Welkom! @showdialog

Bij een **estafette** rent de eerste loper naar de tweede en geeft hem het **stokje**. Dan rent de tweede verder. 🏃

Dat doen jullie auto's ook! Auto 1 rijdt naar auto 2 en stopt vlak erachter. Dan roept hij via de radio: "**jij**!" Dat is het stokje. Nu rijdt auto 2.

Jullie zetten allebei **hetzelfde programma** op je eigen auto.

**Nodig:** twee robotauto's met batterijen, de USB-kabels, een doos of een paar boeken, en een lange vrije gang of vloer.

## 💡 Veilig rijden met twee auto's @showdialog

- De auto's staan altijd op de **grond**.
- Ze rijden **langzaam**: snelheid **30**. Dan kunnen ze op tijd remmen.
- Een auto rijdt pas als je op **A** drukt, of als hij het stokje krijgt.
- Knop **B** is de **noodstop**: de auto staat meteen stil en de lampjes gaan uit.

Blijf allebei bij je **eigen** auto staan, met je vinger klaar bij **B**. 🛑

**Wat:** Je kiest een radiokanaal en maakt een doosje **aan** dat eerst op **onwaar** staat.

**Waarom:** Zo horen de auto's elkaar, en staat je auto stil als je hem aanzet.

## Jullie kanaal

Klik op ``||radio:Radio||`` en sleep ``||radio:Radio instellen groep 1||`` in ``||basic:bij opstarten||``. Typ jullie afgesproken groepsgetal.

```blocks
radio.setGroup(23)
```

Net als in les 39: allebei **hetzelfde** getal, als hetzelfde kanaal op een walkietalkie. 📻

## Maak een variabele

Klik op ``||variables:Variabelen||`` en dan op **Maak een variabele...** Noem hem **aan** en klik op **Ok**.

```blocks
radio.setGroup(23)
let aan = 0
```

**Waarom?** De auto moet **onthouden** of hij aan de beurt is, net als in les 26. In het doosje **aan** zit straks **waar** (rijden!) of **onwaar** (stilstaan).

## Iets in het doosje

Sleep ``||variables:stel aan in op 0||`` in ``||basic:bij opstarten||``, onder het radioblok.

```blocks
radio.setGroup(23)
let aan = 0
```

## Eerst uit

Klik op ``||logic:Logisch||`` en sleep ``||logic:onwaar||`` op de **0**.

```blocks
radio.setGroup(23)
let aan = false
```

Als je de auto aanzet, staat hij eerst stil. Veilig!

## 🧩 Nu: Starten en noodstop @showdialog

**Wat:** Knop **A** start je auto en knop **B** is de noodstop.

**Waarom:** Een auto mag alleen rijden als jij dat wilt, en moet altijd kunnen stoppen.

## Knop A

Sleep ``||input:wanneer knop A wordt ingedrukt||`` naar het werkveld.

```blocks
radio.setGroup(23)
let aan = false
input.onButtonPressed(Button.A, function () {
})
```

## Start!

Dupliceer ``||variables:stel aan in op onwaar||`` en sleep de kopie in het blok van knop **A**. Kies **waar**.

```blocks
radio.setGroup(23)
let aan = false
input.onButtonPressed(Button.A, function () {
    aan = true
})
```

Met **A** start je de estafette: deze auto is als eerste aan de beurt.

## Knop B

Sleep nog een ``||input:wanneer knop A wordt ingedrukt||`` naar het werkveld en kies **B**.

```blocks
radio.setGroup(23)
let aan = false
input.onButtonPressed(Button.A, function () {
    aan = true
})
input.onButtonPressed(Button.B, function () {
})
```

## Noodstop

Dupliceer ``||variables:stel aan in op onwaar||`` uit ``||basic:bij opstarten||`` nog een keer. Sleep de kopie in het blok van knop **B**.

```blocks
radio.setGroup(23)
let aan = false
input.onButtonPressed(Button.A, function () {
    aan = true
})
input.onButtonPressed(Button.B, function () {
    aan = false
})
```

## 🧩 Nu: Rijden of stilstaan @showdialog

**Wat:** De auto kijkt steeds in het doosje: is hij aan de beurt? Zo niet, dan staat hij stil met de lampjes uit.

**Waarom:** Zo rijdt alleen de auto die aan de beurt is.

## Is hij aan de beurt?

Sleep ``||logic:als waar dan||`` in ``||basic:de hele tijd||``.

```blocks
radio.setGroup(23)
let aan = false
input.onButtonPressed(Button.A, function () {
    aan = true
})
input.onButtonPressed(Button.B, function () {
    aan = false
})
basic.forever(function () {
    if (true) {
    }
})
```

## Kijk in het doosje

Sleep ``||variables:aan||`` op **waar**.

```blocks
radio.setGroup(23)
let aan = false
input.onButtonPressed(Button.A, function () {
    aan = true
})
input.onButtonPressed(Button.B, function () {
    aan = false
})
basic.forever(function () {
    if (aan) {
    }
})
```

## Anders stilstaan

Klik op het **plusje** van het ``||logic:als||`` blok. Sleep ``||robot:stop de robot||`` in het nieuwe stukje **anders**. 🛑

```blocks
radio.setGroup(23)
let aan = false
input.onButtonPressed(Button.A, function () {
    aan = true
})
input.onButtonPressed(Button.B, function () {
    aan = false
})
basic.forever(function () {
    if (aan) {
    } else {
        robot.stop()
    }
})
```

**Wat doet dit?** Is de auto **niet** aan de beurt, dan staan de wielen stil. Zo werkt knop **B** ook: die zet **onwaar** in het doosje, en dan stopt de auto.

## Lampjes uit

Sleep ``||robot:zet lampjes op rood||`` onder ``||robot:stop de robot||`` en kies **uit**.

```blocks
radio.setGroup(23)
let aan = false
input.onButtonPressed(Button.A, function () {
    aan = true
})
input.onButtonPressed(Button.B, function () {
    aan = false
})
basic.forever(function () {
    if (aan) {
    } else {
        robot.stop()
        robot.lampjes(RobotKleur.Uit)
    }
})
```

## 🧩 Nu: Is er iets dichtbij? @showdialog

**Wat:** De auto kijkt met zijn afstandssensor of er iets dichter dan 10 centimeter voor hem staat.

**Waarom:** Zo weet hij wanneer hij moet stoppen.

## Kiezen

Sleep ``||logic:als waar dan anders||`` bij **dan** van het eerste ``||logic:als||`` blok.

```blocks
radio.setGroup(23)
let aan = false
input.onButtonPressed(Button.A, function () {
    aan = true
})
input.onButtonPressed(Button.B, function () {
    aan = false
})
basic.forever(function () {
    if (aan) {
        if (true) {
        } else {
        }
    } else {
        robot.stop()
        robot.lampjes(RobotKleur.Uit)
    }
})
```

## Dichtbij?

Sleep ``||logic:0 < 0||`` op **waar** van het binnenste blok. Typ rechts **10**.

```blocks
radio.setGroup(23)
let aan = false
input.onButtonPressed(Button.A, function () {
    aan = true
})
input.onButtonPressed(Button.B, function () {
    aan = false
})
basic.forever(function () {
    if (aan) {
        if (0 < 10) {
        } else {
        }
    } else {
        robot.stop()
        robot.lampjes(RobotKleur.Uit)
    }
})
```

## De afstand

Klik op ``||robot:Robot||`` en sleep ``||robot:afstand (cm)||`` op de **linker** 0.

```blocks
radio.setGroup(23)
let aan = false
input.onButtonPressed(Button.A, function () {
    aan = true
})
input.onButtonPressed(Button.B, function () {
    aan = false
})
basic.forever(function () {
    if (aan) {
        if (robot.afstand() < 10) {
        } else {
        }
    } else {
        robot.stop()
        robot.lampjes(RobotKleur.Uit)
    }
})
```

Staat er iets **dichter dan 10 centimeter** voor de auto? Dat is ongeveer zo lang als je wijsvinger.

![De afstandssensor van de auto stuurt geluidsgolven die terugkaatsen tegen een muur](https://uitvindlab.nl/microbit/img/afstandssensor.png)

## 🧩 Nu: Rijden en aankomen @showdialog

**Wat:** Is de weg vrij, dan rijdt de auto langzaam met groen licht. Is hij er, dan is zijn beurt voorbij.

**Waarom:** Zo stopt hij netjes achter de andere auto, zonder te botsen.

**Nodig:** Je **robotauto** en een **doos**.

## Langzaam rijden

Sleep ``||robot:rijd vooruit met snelheid 50||`` bij **anders** van het binnenste blok. Maak van de **50** een **30**.

```blocks
radio.setGroup(23)
let aan = false
input.onButtonPressed(Button.A, function () {
    aan = true
})
input.onButtonPressed(Button.B, function () {
    aan = false
})
basic.forever(function () {
    if (aan) {
        if (robot.afstand() < 10) {
        } else {
            robot.rijd(RobotRichting.Vooruit, 30)
        }
    } else {
        robot.stop()
        robot.lampjes(RobotKleur.Uit)
    }
})
```

Is de weg vrij? Dan rijdt hij **langzaam** vooruit, zodat hij op tijd kan remmen.

## Groen licht

Sleep ``||robot:zet lampjes op rood||`` onder ``||robot:rijd vooruit||`` en kies **groen**.

```blocks
radio.setGroup(23)
let aan = false
input.onButtonPressed(Button.A, function () {
    aan = true
})
input.onButtonPressed(Button.B, function () {
    aan = false
})
basic.forever(function () {
    if (aan) {
        if (robot.afstand() < 10) {
        } else {
            robot.rijd(RobotRichting.Vooruit, 30)
            robot.lampjes(RobotKleur.Groen)
        }
    } else {
        robot.stop()
        robot.lampjes(RobotKleur.Uit)
    }
})
```

Groen = ik ben aan de beurt! 🟢

## Aangekomen

Dupliceer ``||variables:stel aan in op onwaar||`` en sleep de kopie bij **dan** van het binnenste blok.

```blocks
radio.setGroup(23)
let aan = false
input.onButtonPressed(Button.A, function () {
    aan = true
})
input.onButtonPressed(Button.B, function () {
    aan = false
})
basic.forever(function () {
    if (aan) {
        if (robot.afstand() < 10) {
            aan = false
        } else {
            robot.rijd(RobotRichting.Vooruit, 30)
            robot.lampjes(RobotKleur.Groen)
        }
    } else {
        robot.stop()
        robot.lampjes(RobotKleur.Uit)
    }
})
```

**Wat doet dit?** Is hij er bijna, dan is zijn beurt voorbij. De volgende keer in de lus stopt hij, en gaan de lampjes uit.

## Probeer het met je auto

Download het naar je eigen auto. Zet hem op de grond, een meter voor een **doos**, en druk op **A**. Stopt hij vlak voor de doos?

Zet nu de **andere auto** (uit) voor je auto en probeer het nog eens. Ziet hij de achterkant? Rijdt hij er bijna tegenaan? Druk op **B**!

## 💡 Kan hij de andere auto zien? @showdialog

De afstandssensor kijkt **recht vooruit**. De achterkant van een robotauto is laag en vol hoekjes. Soms kijkt de sensor er gewoon **overheen**!

**Oplossing:** plak een **rugnummer** op elke auto: een stuk karton, rechtop, met plakband achter op de auto. Zo groot als een speelkaart is genoeg.

Test het opnieuw. Stopt hij nu netjes achter de andere auto? Dan is het rugnummer goed. 🏷️

Wil je precies weten hoe ver hij kijkt? Open je meetprogramma uit les 26 en meet de achterkant van de andere auto.

**Wat:** Daarna geeft je auto het stokje door: hij roept "jij!" via de radio.

**Waarom:** Zo weet de andere auto dat hij mag rijden.

## Geef het stokje door

Sleep ``||radio:Radio verzend zin||`` onder ``||variables:stel aan in op onwaar||`` bij **dan**. Typ **jij**.

```blocks
radio.setGroup(23)
let aan = false
input.onButtonPressed(Button.A, function () {
    aan = true
})
input.onButtonPressed(Button.B, function () {
    aan = false
})
basic.forever(function () {
    if (aan) {
        if (robot.afstand() < 10) {
            aan = false
            radio.sendString("jij")
        } else {
            robot.rijd(RobotRichting.Vooruit, 30)
            robot.lampjes(RobotKleur.Groen)
        }
    } else {
        robot.stop()
        robot.lampjes(RobotKleur.Uit)
    }
})
```

**Wat doet dit blokje?** Het roept door de lucht: "**jij**!" Een radiozin mag kort zijn: hooguit **19 letters**.

## Het stokje vangen

Sleep ``||radio:wanneer de radio ontvangt ontvangenTekenreeks||`` naar het werkveld.

```blocks
radio.setGroup(23)
let aan = false
input.onButtonPressed(Button.A, function () {
    aan = true
})
input.onButtonPressed(Button.B, function () {
    aan = false
})
radio.onReceivedString(function (receivedString) {
})
basic.forever(function () {
    if (aan) {
        if (robot.afstand() < 10) {
            aan = false
            radio.sendString("jij")
        } else {
            robot.rijd(RobotRichting.Vooruit, 30)
            robot.lampjes(RobotKleur.Groen)
        }
    } else {
        robot.stop()
        robot.lampjes(RobotKleur.Uit)
    }
})
```

Dit stuk is voor de auto die **wacht**. Hij luistert tot er een zin binnenkomt.

## 🧩 Nu: Het stokje aannemen @showdialog

**Wat:** Krijgt de auto het stokje en is er ruimte, dan is hij aan de beurt.

**Waarom:** Zo rijdt hij alleen weg als hij nergens tegenaan botst.

## Is er ruimte?

Sleep ``||logic:als waar dan||`` in het radioblok.

```blocks
radio.setGroup(23)
let aan = false
input.onButtonPressed(Button.A, function () {
    aan = true
})
input.onButtonPressed(Button.B, function () {
    aan = false
})
radio.onReceivedString(function (receivedString) {
    if (true) {
    }
})
basic.forever(function () {
    if (aan) {
        if (robot.afstand() < 10) {
            aan = false
            radio.sendString("jij")
        } else {
            robot.rijd(RobotRichting.Vooruit, 30)
            robot.lampjes(RobotKleur.Groen)
        }
    } else {
        robot.stop()
        robot.lampjes(RobotKleur.Uit)
    }
})
```

**Waarom?** Staat er al iets vlak voor zijn neus, dan kan hij niet rijden. Dan moet hij het stokje ook niet terug gooien, anders gooien ze het eindeloos heen en weer.

## Meer dan 10

Sleep ``||logic:0 < 0||`` op **waar**. Typ **links** een **10**.

```blocks
radio.setGroup(23)
let aan = false
input.onButtonPressed(Button.A, function () {
    aan = true
})
input.onButtonPressed(Button.B, function () {
    aan = false
})
radio.onReceivedString(function (receivedString) {
    if (10 < 0) {
    }
})
basic.forever(function () {
    if (aan) {
        if (robot.afstand() < 10) {
            aan = false
            radio.sendString("jij")
        } else {
            robot.rijd(RobotRichting.Vooruit, 30)
            robot.lampjes(RobotKleur.Groen)
        }
    } else {
        robot.stop()
        robot.lampjes(RobotKleur.Uit)
    }
})
```

## Kijk vooruit

Sleep ``||robot:afstand (cm)||`` op de **rechter** 0.

```blocks
radio.setGroup(23)
let aan = false
input.onButtonPressed(Button.A, function () {
    aan = true
})
input.onButtonPressed(Button.B, function () {
    aan = false
})
radio.onReceivedString(function (receivedString) {
    if (10 < robot.afstand()) {
    }
})
basic.forever(function () {
    if (aan) {
        if (robot.afstand() < 10) {
            aan = false
            radio.sendString("jij")
        } else {
            robot.rijd(RobotRichting.Vooruit, 30)
            robot.lampjes(RobotKleur.Groen)
        }
    } else {
        robot.stop()
        robot.lampjes(RobotKleur.Uit)
    }
})
```

Lees het zo: "10 is kleiner dan de afstand". Dus: er is **meer** dan 10 centimeter ruimte.

## Jouw beurt!

Dupliceer ``||variables:stel aan in op waar||`` uit knop **A** en sleep de kopie bij **dan** in het radioblok.

```blocks
radio.setGroup(23)
let aan = false
input.onButtonPressed(Button.A, function () {
    aan = true
})
input.onButtonPressed(Button.B, function () {
    aan = false
})
radio.onReceivedString(function (receivedString) {
    if (10 < robot.afstand()) {
        aan = true
    }
})
basic.forever(function () {
    if (aan) {
        if (robot.afstand() < 10) {
            aan = false
            radio.sendString("jij")
        } else {
            robot.rijd(RobotRichting.Vooruit, 30)
            robot.lampjes(RobotKleur.Groen)
        }
    } else {
        robot.stop()
        robot.lampjes(RobotKleur.Uit)
    }
})
```

Nu doet het stokje precies hetzelfde als knop **A**: de auto is aan de beurt en rijdt weg. 🏃

## 🧩 Nu: De estafette @showdialog

**Wat:** Jullie zetten het programma op allebei de auto's en houden een estafette.

**Waarom:** Nu werken de twee auto's echt samen.

**Nodig:** Allebei jullie **robotauto's** en een lange vrije gang of vloer.

## Op allebei de auto's

Download het programma naar **je eigen** auto. Je maatje doet hetzelfde. Haal de kabels eruit.

![De paarse knop Downloaden linksonder](https://uitvindlab.nl/microbit/img/downloaden.png)

## 💡 De baan klaarzetten @showdialog

Zet de auto's **achter elkaar**, met de neus dezelfde kant op:

**auto 1** → ongeveer **een meter** → **auto 2** → een meter → **doos** (de finish)

De radio is als **roepen in een gang**: iedereen in jullie groep hoort "jij!". Met twee auto's is dat precies goed, want er is maar één andere auto. Met meer auto's zou iedereen tegelijk wegrijden! 😄

## Estafette!

Druk op **A** van **auto 1**. Rijdt hij naar auto 2, stopt hij en gaat auto 2 rijden? 🏁

Daarna geeft auto 2 het stokje terug, en rijdt auto 1 weer tot vlak achter auto 2. Staat er bij allebei iets voor de neus? Dan is de estafette klaar. Gaat er iets mis: druk op **B**.

## Klaar! @showdialog

Jullie auto's werken samen als een echt team! 🎉

🔑 **Geheime code: STOKJE**. Typ hem op de lessenpagina bij deze les. Dan krijgt de les een vinkje en verdien je badges!

**Uitdagingen:**

1. Laat de auto's iets sneller rijden, bijvoorbeeld **40**. Stoppen ze nog op tijd? Maak de **10** anders groter.
2. Laat knop **B** ook de **andere** auto stoppen. Tip: ``||radio:Radio verzend nummer||`` bij knop B, en een ``||radio:wanneer de radio ontvangt ontvangenNummer||`` die **onwaar** in het doosje zet.
3. Doen er **drie** auto's mee? Geef elke auto een eigen nummer. Stuur dan het nummer van de **volgende** auto in plaats van "jij", en laat een auto alleen wegrijden als hij **zijn eigen** nummer hoort.

```package
robotauto-nl=github:uitvindlab/microbit/robot
```
