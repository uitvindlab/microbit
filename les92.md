# Les 92: Koelkast-spion

## Welkom! @showdialog

Gaat het lampje in de koelkast echt **uit** als de deur dicht is? Niemand kan het zien, want dan is de deur dicht! 🤔

Je micro:bit gaat het onderzoeken. Hij ligt een paar uur in de koelkast, in een dicht zakje. Hij meet hoe **licht** en hoe **koud** het is, en hij telt hoe vaak de deur **opengaat**. Alles schrijft hij op in zijn **logboek**.

**Wat heb je nodig?** Een micro:bit **V2** (met luidsprekertje op de achterkant), de USB-kabel, het **batterijpakje** met **nieuwe** batterijen, plakband, een **boterhamzakje met sluiting**, een papiertje, een potlood en een **koelkast**.

![De micro:bit in een dicht zakje op een plank in de koelkast, met het lampje aan en een grafiek van licht en temperatuur](https://uitvindlab.nl/microbit/img/koelkast-spion.png)

## 💡 Afspraken @showdialog

Elektronica houdt niet van kou en nattigheid. Daarom deze afspraken: ❄️

- Vraag eerst of je micro:bit in de koelkast **mag**.
- De micro:bit gaat **altijd** in een **dicht** zakje.
- Hooguit **3 uur** in de koelkast. Nooit in de **vriezer**.
- Haal je hem eruit? Laat het zakje dan eerst een **half uur dicht**, tot het niet meer koud is. Waarom? Dat leer je straks.
- Je spion meet alleen **licht** en **warmte**. Hij ziet en hoort niemand.

## 💡 Wat denk jij? @showdialog

Echte onderzoekers schrijven eerst op wat ze **denken**. Pak een papiertje en schrijf op: 📝

- Gaat het lampje **uit** als de deur dicht is? **Ja** of **nee**?
- Hoe **vaak** gaat de deur open in 3 uur?
- Hoe **koud** is het in de koelkast? Hoeveel graden?

Straks kijk je of je gelijk had.

## 💡 Een logboek met de tijd erbij @showdialog

Je micro:bit V2 heeft een **logboek** in zijn geheugen, net als het weerstation van les 48. Wat hij opschrijft, blijft bewaard, ook als je hem uitzet. 📒

Bij elke regel schrijft hij ook de **tijd** op. Normaal in seconden. Maar je spion meet een paar **uur**. Dan zijn **minuten** veel handiger.

**Wat:** Je zet de tijd in het logboek op minuten.

## De tijd in minuten

Klik op ``||datalogger:Data Logger||`` en sleep ``||datalogger:set timestamp||`` in ``||basic:bij opstarten||``. Klik op het pijltje en kies **minutes**.

```blocks
datalogger.includeTimestamp(FlashLogTimeStampFormat.Minutes)
```

**Engels?** De blokjes van het logboek zijn in het Engels. **minutes** betekent minuten.

## Maak een variabele

Klik op ``||variables:Variabelen||`` en dan op **Maak een variabele...** Noem hem **deur** en klik op **Ok**. Sleep ``||variables:stel deur in op 0||`` in ``||basic:bij opstarten||``.

```blocks
let deur = 0
datalogger.includeTimestamp(FlashLogTimeStampFormat.Minutes)
```

**Waarom?** In dit doosje telt de spion hoe vaak de deur **opengaat**.

## Elke minuut

Klik op ``||loops:Lussen||`` en sleep ``||loops:elk 500 ms||`` naar het werkveld. Klik op **500** en typ **60000**.

```blocks
let deur = 0
datalogger.includeTimestamp(FlashLogTimeStampFormat.Minutes)
loops.everyInterval(60000, function () {
})
```

**Waarom 60000?** De micro:bit rekent in milliseconden. 60 × 1000 = **60000**. Dat is precies **1 minuut**. ⏰

## Opschrijven

Sleep ``||datalogger:log data||`` in ``||loops:elk 60000 ms||``. Typ bij **column** het woord **temperatuur**.

```blocks
let deur = 0
datalogger.includeTimestamp(FlashLogTimeStampFormat.Minutes)
loops.everyInterval(60000, function () {
    datalogger.log(datalogger.createCV("temperatuur", 0))
})
```

## De temperatuur

Klik op ``||input:Invoer||`` en sleep ``||input:temperatuur (°C)||`` op de **0** achter **value**.

```blocks
let deur = 0
datalogger.includeTimestamp(FlashLogTimeStampFormat.Minutes)
loops.everyInterval(60000, function () {
    datalogger.log(datalogger.createCV("temperatuur", input.temperature()))
})
```

## Licht erbij

Klik op het **plusje** van ``||datalogger:log data||``. Typ bij de nieuwe **column** het woord **licht**. Sleep ``||input:lichtniveau||`` op de nieuwe **0**.

```blocks
let deur = 0
datalogger.includeTimestamp(FlashLogTimeStampFormat.Minutes)
loops.everyInterval(60000, function () {
    datalogger.log(datalogger.createCV("temperatuur", input.temperature()), datalogger.createCV("licht", input.lightLevel()))
})
```

## De deur erbij

Klik nog een keer op het **plusje**. Typ bij **column** het woord **deur**. Sleep het rondje ``||variables:deur||`` op de nieuwe **0**.

```blocks
let deur = 0
datalogger.includeTimestamp(FlashLogTimeStampFormat.Minutes)
loops.everyInterval(60000, function () {
    datalogger.log(datalogger.createCV("temperatuur", input.temperature()), datalogger.createCV("licht", input.lightLevel()), datalogger.createCV("deur", deur))
})
```

**Wat doet dit?** Elke minuut schrijft de spion een regel op: hoe warm, hoe licht, en hoe vaak de deur al open was.

## 💡 Hoe ziet de spion de deur? @showdialog

Je micro:bit meet licht met zijn **lampjes**. Dat weet je nog van les 36 en les 89. ☀️

- Deur **dicht**: is het lampje uit, dan is het helemaal **donker**. Het getal is bijna **0**.
- Deur **open**: het lampje gaat aan en er valt licht in. Het getal wordt **hoger**.

Wordt het ineens licht? Dan gaat de deur open: tel er **1** bij! Daarna wacht de spion tot het weer donker is. Zo telt hij elke keer maar **één** keer, net als de kattenluik-teller van les 87.

## Steeds kijken

Klik op ``||logic:Logisch||`` en sleep ``||logic:als dan||`` in ``||basic:de hele tijd||``. Sleep ``||logic:0 < 0||`` op het woord **waar**. Klik op het teken **<** en kies **>**.

```blocks
let deur = 0
datalogger.includeTimestamp(FlashLogTimeStampFormat.Minutes)
loops.everyInterval(60000, function () {
    datalogger.log(datalogger.createCV("temperatuur", input.temperature()), datalogger.createCV("licht", input.lightLevel()), datalogger.createCV("deur", deur))
})
basic.forever(function () {
    if (0 > 0) {
    }
})
```

## Wordt het licht?

Sleep ``||input:lichtniveau||`` op de **eerste 0**. Typ op de **tweede 0** het getal **15**.

```blocks
let deur = 0
datalogger.includeTimestamp(FlashLogTimeStampFormat.Minutes)
loops.everyInterval(60000, function () {
    datalogger.log(datalogger.createCV("temperatuur", input.temperature()), datalogger.createCV("licht", input.lightLevel()), datalogger.createCV("deur", deur))
})
basic.forever(function () {
    if (input.lightLevel() > 15) {
    }
})
```

**Wat staat er nu?** _Als het lichtniveau groter is dan 15..._ Dus: als de deur opengaat. Straks meet je of 15 bij jouw koelkast past.

## Eén keer open erbij

Sleep ``||variables:verander deur met 1||`` in het **dan**-gat.

```blocks
let deur = 0
datalogger.includeTimestamp(FlashLogTimeStampFormat.Minutes)
loops.everyInterval(60000, function () {
    datalogger.log(datalogger.createCV("temperatuur", input.temperature()), datalogger.createCV("licht", input.lightLevel()), datalogger.createCV("deur", deur))
})
basic.forever(function () {
    if (input.lightLevel() > 15) {
        deur += 1
    }
})
```

## Meteen opschrijven

Klik met de **rechtermuisknop** op ``||datalogger:log data||`` in ``||loops:elk 60000 ms||`` en kies **Dupliceren**. Sleep de kopie onder ``||variables:verander deur met 1||``.

```blocks
let deur = 0
datalogger.includeTimestamp(FlashLogTimeStampFormat.Minutes)
loops.everyInterval(60000, function () {
    datalogger.log(datalogger.createCV("temperatuur", input.temperature()), datalogger.createCV("licht", input.lightLevel()), datalogger.createCV("deur", deur))
})
basic.forever(function () {
    if (input.lightLevel() > 15) {
        deur += 1
        datalogger.log(datalogger.createCV("temperatuur", input.temperature()), datalogger.createCV("licht", input.lightLevel()), datalogger.createCV("deur", deur))
    }
})
```

**Waarom?** Nu staat er ook een regel in het logboek op het **moment** dat de deur opengaat. Zo zie je later precies **wanneer** dat was.

## Wachten tot het donker is

Klik op ``||loops:Lussen||`` en sleep ``||loops:terwijl||`` onder de kopie van ``||datalogger:log data||``.

```blocks
let deur = 0
datalogger.includeTimestamp(FlashLogTimeStampFormat.Minutes)
loops.everyInterval(60000, function () {
    datalogger.log(datalogger.createCV("temperatuur", input.temperature()), datalogger.createCV("licht", input.lightLevel()), datalogger.createCV("deur", deur))
})
basic.forever(function () {
    if (input.lightLevel() > 15) {
        deur += 1
        datalogger.log(datalogger.createCV("temperatuur", input.temperature()), datalogger.createCV("licht", input.lightLevel()), datalogger.createCV("deur", deur))
        while (false) {
        }
    }
})
```

## Is het nog licht?

Klik met de **rechtermuisknop** op het blok ``||logic:lichtniveau > 15||`` in het ``||logic:als||``-blok en kies **Dupliceren**. Sleep de kopie op het lege vakje van ``||loops:terwijl||``.

```blocks
let deur = 0
datalogger.includeTimestamp(FlashLogTimeStampFormat.Minutes)
loops.everyInterval(60000, function () {
    datalogger.log(datalogger.createCV("temperatuur", input.temperature()), datalogger.createCV("licht", input.lightLevel()), datalogger.createCV("deur", deur))
})
basic.forever(function () {
    if (input.lightLevel() > 15) {
        deur += 1
        datalogger.log(datalogger.createCV("temperatuur", input.temperature()), datalogger.createCV("licht", input.lightLevel()), datalogger.createCV("deur", deur))
        while (input.lightLevel() > 15) {
        }
    }
})
```

## Even wachten

Zet een ``||basic:pauzeer (ms)||`` **in** de ``||loops:terwijl||`` lus en typ **100**.

```blocks
let deur = 0
datalogger.includeTimestamp(FlashLogTimeStampFormat.Minutes)
loops.everyInterval(60000, function () {
    datalogger.log(datalogger.createCV("temperatuur", input.temperature()), datalogger.createCV("licht", input.lightLevel()), datalogger.createCV("deur", deur))
})
basic.forever(function () {
    if (input.lightLevel() > 15) {
        deur += 1
        datalogger.log(datalogger.createCV("temperatuur", input.temperature()), datalogger.createCV("licht", input.lightLevel()), datalogger.createCV("deur", deur))
        while (input.lightLevel() > 15) {
            basic.pause(100)
        }
    }
})
```

**Wat doet dit?** Zolang het licht is, wacht de spion steeds een tiende seconde. Pas als de deur weer **dicht** is, gaat hij verder met kijken.

## 🧩 Nu: De knoppen @showdialog

**Wat:** Knop **B** laat zien hoe vaak de deur open was. Met **A+B** gum je het logboek uit. Met **A** meet je het licht.

**Waarom:** Na het onderzoek wil je het getal meteen zien. En je begint je onderzoek met een **leeg** logboek, zonder je proefjes van nu.

**Let op:** na elk getal gaat het scherm weer **uit**. Lampjes die aan staan, kunnen het licht niet goed meten. Dat weet je nog van les 48.

## Knop B

Sleep ``||input:wanneer knop A wordt ingedrukt||`` naar het werkveld en kies **B**. Sleep ``||basic:toon nummer||`` erin, met het rondje ``||variables:deur||`` erop.

```blocks
input.onButtonPressed(Button.B, function () {
    basic.showNumber(deur)
})
let deur = 0
datalogger.includeTimestamp(FlashLogTimeStampFormat.Minutes)
loops.everyInterval(60000, function () {
    datalogger.log(datalogger.createCV("temperatuur", input.temperature()), datalogger.createCV("licht", input.lightLevel()), datalogger.createCV("deur", deur))
})
basic.forever(function () {
    if (input.lightLevel() > 15) {
        deur += 1
        datalogger.log(datalogger.createCV("temperatuur", input.temperature()), datalogger.createCV("licht", input.lightLevel()), datalogger.createCV("deur", deur))
        while (input.lightLevel() > 15) {
            basic.pause(100)
        }
    }
})
```

## Scherm weer uit

Sleep ``||basic:pauzeer (ms)||`` onder ``||basic:toon nummer||`` en typ **1000**. Sleep ``||basic:Wis scherm||`` eronder. Je vindt hem bij ``||basic:Basis||``, misschien onder **...meer**.

```blocks
input.onButtonPressed(Button.B, function () {
    basic.showNumber(deur)
    basic.pause(1000)
    basic.clearScreen()
})
let deur = 0
datalogger.includeTimestamp(FlashLogTimeStampFormat.Minutes)
loops.everyInterval(60000, function () {
    datalogger.log(datalogger.createCV("temperatuur", input.temperature()), datalogger.createCV("licht", input.lightLevel()), datalogger.createCV("deur", deur))
})
basic.forever(function () {
    if (input.lightLevel() > 15) {
        deur += 1
        datalogger.log(datalogger.createCV("temperatuur", input.temperature()), datalogger.createCV("licht", input.lightLevel()), datalogger.createCV("deur", deur))
        while (input.lightLevel() > 15) {
            basic.pause(100)
        }
    }
})
```

## Knop A: licht meten

Klik met de **rechtermuisknop** op het blok van knop **B** en kies **Dupliceren**. Klik in de kopie op **B** en kies **A**. Sleep ``||input:lichtniveau||`` op het rondje **deur**.

```blocks
input.onButtonPressed(Button.A, function () {
    basic.showNumber(input.lightLevel())
    basic.pause(1000)
    basic.clearScreen()
})
input.onButtonPressed(Button.B, function () {
    basic.showNumber(deur)
    basic.pause(1000)
    basic.clearScreen()
})
let deur = 0
datalogger.includeTimestamp(FlashLogTimeStampFormat.Minutes)
loops.everyInterval(60000, function () {
    datalogger.log(datalogger.createCV("temperatuur", input.temperature()), datalogger.createCV("licht", input.lightLevel()), datalogger.createCV("deur", deur))
})
basic.forever(function () {
    if (input.lightLevel() > 15) {
        deur += 1
        datalogger.log(datalogger.createCV("temperatuur", input.temperature()), datalogger.createCV("licht", input.lightLevel()), datalogger.createCV("deur", deur))
        while (input.lightLevel() > 15) {
            basic.pause(100)
        }
    }
})
```

**Zie je deur nog?** Sleep het rondje **deur** dan naar de prullenbak.

## Knop A+B: een leeg logboek

Sleep nog een ``||input:wanneer knop A wordt ingedrukt||`` naar het werkveld en kies **A+B**. Sleep ``||datalogger:delete log||`` erin. Sleep ``||variables:stel deur in op 0||`` eronder.

```blocks
input.onButtonPressed(Button.A, function () {
    basic.showNumber(input.lightLevel())
    basic.pause(1000)
    basic.clearScreen()
})
input.onButtonPressed(Button.AB, function () {
    datalogger.deleteLog()
    deur = 0
})
input.onButtonPressed(Button.B, function () {
    basic.showNumber(deur)
    basic.pause(1000)
    basic.clearScreen()
})
let deur = 0
datalogger.includeTimestamp(FlashLogTimeStampFormat.Minutes)
loops.everyInterval(60000, function () {
    datalogger.log(datalogger.createCV("temperatuur", input.temperature()), datalogger.createCV("licht", input.lightLevel()), datalogger.createCV("deur", deur))
})
basic.forever(function () {
    if (input.lightLevel() > 15) {
        deur += 1
        datalogger.log(datalogger.createCV("temperatuur", input.temperature()), datalogger.createCV("licht", input.lightLevel()), datalogger.createCV("deur", deur))
        while (input.lightLevel() > 15) {
            basic.pause(100)
        }
    }
})
```

**Wat doet dit?** **delete log** betekent: gum het logboek uit. En de teller gaat terug naar **0**.

## Een vinkje

Sleep ``||basic:toon pictogram||`` eronder en kies het **vinkje**. Sleep er ``||basic:pauzeer (ms)||`` onder met **1000**, en dan ``||basic:Wis scherm||``.

```blocks
input.onButtonPressed(Button.A, function () {
    basic.showNumber(input.lightLevel())
    basic.pause(1000)
    basic.clearScreen()
})
input.onButtonPressed(Button.AB, function () {
    datalogger.deleteLog()
    deur = 0
    basic.showIcon(IconNames.Yes)
    basic.pause(1000)
    basic.clearScreen()
})
input.onButtonPressed(Button.B, function () {
    basic.showNumber(deur)
    basic.pause(1000)
    basic.clearScreen()
})
let deur = 0
datalogger.includeTimestamp(FlashLogTimeStampFormat.Minutes)
loops.everyInterval(60000, function () {
    datalogger.log(datalogger.createCV("temperatuur", input.temperature()), datalogger.createCV("licht", input.lightLevel()), datalogger.createCV("deur", deur))
})
basic.forever(function () {
    if (input.lightLevel() > 15) {
        deur += 1
        datalogger.log(datalogger.createCV("temperatuur", input.temperature()), datalogger.createCV("licht", input.lightLevel()), datalogger.createCV("deur", deur))
        while (input.lightLevel() > 15) {
            basic.pause(100)
        }
    }
})
```

## Probeer het

Linksboven bij de micro:bit op het scherm zit een **zonnetje**. Sleep het helemaal **omlaag**: de deur is dicht. Klik op **A+B**: het logboek is leeg.

Sleep het zonnetje nu **omhoog** en weer **omlaag**: de deur gaat open en dicht. Doe dat **3 keer**. Klik dan op **B**. Zie je een **3**?

Klik onder de simulator op **Gegevens weergeven Simulator**. Staan je deuren in het logboek? 📋 Met **Terug** ga je terug naar je blokjes.

![Het schuifje met het zonnetje bij de micro:bit op het scherm](https://uitvindlab.nl/microbit/img/sim-licht.png)

## Op je echte micro:bit

Sluit je micro:bit aan met de **USB-kabel** en klik op ``|Downloaden|``. Het logboek werkt alleen op een micro:bit **V2**.

Haal de kabel eruit. Doe **nieuwe** batterijen in het batterijpakje en sluit het aan. Plak het pakje tegen de **achterkant** van de micro:bit. Plak ook de stekker vast.

![De paarse knop Downloaden linksonder](https://uitvindlab.nl/microbit/img/downloaden.png)

## Bouwen: in het zakje

Stop de micro:bit met het batterijpakje in het **boterhamzakje**. Druk de lucht eruit en doe het zakje goed **dicht**.

Plak het zakje met een stukje plakband dicht, zodat het niet vanzelf opengaat. Laat de knoppen vrij: je kunt ze door het zakje heen indrukken.

## Meet: koelkast open

Doe de koelkast open. Zet het zakje **rechtop** op een plank, tegen iets aan, met het **scherm** naar de deur. Druk op **A**. Welk getal zie je? Schrijf het op. Dit is je **open-getal**. 🔦

**Zie je 0?** Druk nog een keer. De eerste meting is soms 0: de lichtmeter moet even opstarten.

## 💡 Jouw drempel @showdialog

Met de deur **dicht** kun je niet kijken. Maar als het lampje uit is, is het **donker**: dan meet de spion bijna **0**.

Je drempel komt tussen 0 en je open-getal in, dichter bij 0. Gaf open **40**? Dan is **15** een goede drempel. Gaf open maar **20**? Kies dan **8**.

**Wat:** Typ jouw drempel op de plek van **15**: in het ``||logic:als||``-blok **en** in de ``||loops:terwijl||`` lus. Download daarna opnieuw.

## 🧩 Nu: De spion aan het werk @showdialog

**Wat:** Je legt de spion **3 uur** in de koelkast.

**Waarom:** In een paar uur gaat de deur vast een paar keer open. En de micro:bit krijgt de tijd om af te koelen.

**Nodig:** De spion in zijn zakje, een papiertje en een potlood.

## In de koelkast

Doe de koelkast open. Zet het zakje **rechtop** op een plank, tegen iets aan, met het **scherm** naar de deur. Zet het **niet** tussen het eten, en niet tegen de achterwand.

## Begin met een leeg logboek

Druk nu op **A+B**, door het zakje heen. Zie je het vinkje? Nu is het logboek leeg en staat de teller op 0. Druk op **B**. Zie je een **0**? Dan is je spion klaar. 🕵️

**Waarom pas in de koelkast?** Het is nu licht, dus de spion wacht tot het weer donker is. Het erin zetten telt hij dan **niet** mee.

Kijk hoe laat het is en schrijf het op. Bijvoorbeeld: **14:00**. Doe de deur dicht.

Vertel iedereen in huis dat er een spion ligt. Dan schrikt niemand. Gebruik de koelkast verder gewoon, zoals altijd.

## Turven

Doe jij de koelkast open? Zet dan een **streepje** op je papiertje. Zo kun je straks vergelijken: telt de spion net zoveel als jij? ✏️

Na **3 uur** haal je het zakje eruit. Niet langer! Dat openen telt de spion ook: zet er ook een streepje voor.

Druk **meteen** op **B**, door het dichte zakje heen. Hoe vaak ging de deur open, zegt de spion? Schrijf het getal op.

## 💡 Waarom eerst opwarmen? @showdialog

Pak eens een koude fles uit de koelkast. Na een minuutje is hij **nat** aan de buitenkant. Dat water komt uit de **lucht**! In de lucht zit altijd een beetje waterdamp. Tegen iets kouds wordt dat weer **water**: druppeltjes. Dat heet **condens**. 💧

Doe je het zakje meteen open, dan komen die druppeltjes **op** je micro:bit. Water en elektronica gaan niet samen!

Laat je het zakje **dicht**, dan komen de druppeltjes aan de **buitenkant** van het zakje. De micro:bit blijft droog.

## Opwarmen

Leg het dichte zakje op tafel en wacht een **half uur**. Voel aan het zakje: is het niet meer koud? Veeg de druppeltjes aan de buitenkant weg met een doekje.

Doe het zakje nu pas open.

## Hoe vaak ging de deur open?

Kijk naar het getal van de spion dat je opschreef. Tel dan je **streepjes**: zo vaak deed jij de koelkast open, ook het eruit halen.

Haal jouw streepjes van het getal van de spion af. Blijft er iets over? Dan deden **anderen** de koelkast ook open! 🙂 Blijft er 0 over? Dan was jij de enige.

## Het logboek openen

Sluit de micro:bit aan op de computer met de USB-kabel. Open de schijf **MICROBIT**, net als een USB-stick, en dubbelklik op **MY_DATA.HTM**.

Zie je de tabel? Klik op **Visual preview** voor een **grafiek**. Onderaan staat de tijd in **minuten**. 📈

## Onderzoek: gaat het lampje uit?

Kijk naar de lijn van **licht**. Waar ligt hij op **0**? Dan was de deur dicht.

Zie je hier en daar een **piek** omhoog? Dat was een deur die openging. Wat denk je nu: gaat het lampje uit als de deur dicht is? Had je het goed op je papiertje?

## Onderzoek: hoe koud?

Kijk naar de lijn van de **temperatuur**. In het begin is hij hoog: de micro:bit kwam uit de warme kamer. Daarna zakt hij langzaam. Hoe lang duurde het voordat hij niet verder zakte? 🥶

Dat laagste stuk is ongeveer de temperatuur van je koelkast. De micro:bit meet zijn eigen **chip**, en die is een paar graden **warmer**. Een koelkast is meestal ongeveer **4 tot 7** graden.

Zie je na een deur-piek ook een **bultje** in de temperatuur? Dan kwam er warme lucht naar binnen.

## Klaar! @showdialog

Super! Je spion heeft een echt **onderzoek** gedaan. Supermarkten doen dit ook: een **datalogger** in de koelcel let dag en nacht op of het eten koud genoeg blijft. 🌟

🔑 **Geheime code: NOORDPOOL**. Typ hem op de lessenpagina bij deze les. Dan krijgt de les een vinkje en verdien je badges!

**Uitdagingen:**

1. Leg je spion eens op een **andere plank**, of in het deurvak. Waar is het het koudst?
2. Laat knop A na het licht ook de **temperatuur** zien.
3. Lastig: houd bij hoe **lang** de deur open stond. Tip: kijk in de ``||loops:terwijl||`` lus hoe vaak je 100 ms wacht, met een nieuwe variabele.

```package
datalogger
```
