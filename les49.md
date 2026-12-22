# Les 49: Aardbevingsmeter

## Welkom! @showdialog

Je micro:bit wordt een **aardbevingsmeter**! 🌋 Hij voelt elke schok: een klop op de tafel, een stamp op de vloer, een deur die dichtslaat.

Je ziet de schok als een **staafje** op het scherm en als een **zigzaglijn** op de computer. Bij een zware schok gaat het **alarm** af. En hij onthoudt de **grootste** aardbeving.

**Wat heb je nodig?** Je micro:bit, de USB-kabel, het batterijpakje, plakband en een tafel.

![De micro:bit vastgeplakt op een tafel, een vuist klopt op de tafel en op de computer zie je een zigzaglijn](https://uitvindlab.nl/microbit/img/aardbevingsmeter.png)

## 💡 Een versnellingsmeter @showdialog

In je micro:bit zit een **versnellingsmeter**. Hij voelt het als de micro:bit beweegt, schudt of trilt.

Maar hij voelt ook iets als de micro:bit **stil** ligt: de **zwaartekracht**. De aarde trekt de hele tijd aan alles. Daarom val je niet de lucht in! 🌍

De micro:bit meet dat in **mg**: duizendsten van de zwaartekracht. Ligt hij stil, dan meet hij ongeveer **1024**. Trilt hij, dan wordt het getal groter of kleiner.

**Wat:** Eerst laat je dat getal zien. **Waarom:** Dan weet je wat jouw micro:bit meet als alles stil is.

## Een getal laten zien

Sleep ``||basic:toon nummer||`` in ``||basic:de hele tijd||``.

```blocks
basic.forever(function () {
    basic.showNumber(0)
})
```

## Versnelling

Klik op ``||input:Invoer||`` en sleep ``||input:versnelling (mg) x||`` op de **0**.

```blocks
basic.forever(function () {
    basic.showNumber(input.acceleration(Dimension.X))
})
```

## Kies kracht

Klik op het pijltje bij **x** en kies **kracht**.

```blocks
basic.forever(function () {
    basic.showNumber(input.acceleration(Dimension.Strength))
})
```

**Waarom kracht?** Met **x** meet je alleen links en rechts. Met **kracht** meet je alle richtingen samen. Een aardbeving kan alle kanten op schudden!

## Probeer het

Kijk naar de micro:bit op het scherm. Zie je ongeveer **1023**? Dat is de zwaartekracht.

Beweeg je muis nu snel naar de **hoek rechtsboven** van de micro:bit op het scherm. Wordt het getal groter? Zet de muis weer in het **midden**.

## Op je echte micro:bit

Sluit je micro:bit aan met de **USB-kabel** en klik op ``|Downloaden|``.

![De paarse knop Downloaden linksonder](https://uitvindlab.nl/microbit/img/downloaden.png)

## Meet: alles stil

Leg de micro:bit **plat** op tafel en raak hem niet aan. Schrijf het getal op. Dit is je **rust-getal**. Het is vast iets anders dan 1024, en dat is goed.

Klop dan op de tafel. Zie je het getal veranderen? 👊

## 💡 De schok uitrekenen @showdialog

Je wilt alleen de **schok** zien, niet de zwaartekracht. Dus haal je het rust-getal eraf: **kracht min rust-getal**.

Ligt alles stil? Dan is de schok bijna **0**. Klop je op tafel? Dan wordt de schok groter.

Die schok stop je in een **variabele**: een doosje met de naam **schok**. Zo kun je hem straks voor van alles gebruiken.

![Een doosje met het label diamanten en een getal erin](https://uitvindlab.nl/microbit/img/variabele.png)

## Maak een variabele

Klik op ``||variables:Variabelen||`` en dan op **Maak een variabele...** Noem hem **schok** en klik op **Ok**.

```blocks
let schok = 0
basic.forever(function () {
    basic.showNumber(input.acceleration(Dimension.Strength))
})
```

## De schok bewaren

Sleep ``||variables:stel schok in op 0||`` in ``||basic:de hele tijd||``, **boven** ``||basic:toon nummer||``.

```blocks
let schok = 0
basic.forever(function () {
    schok = 0
    basic.showNumber(input.acceleration(Dimension.Strength))
})
```

## Min

Klik op ``||math:Rekenen||`` en sleep ``||math:0 - 0||`` op de **0** van ``||variables:stel schok in op||``.

```blocks
let schok = 0
basic.forever(function () {
    schok = 0 - 0
    basic.showNumber(input.acceleration(Dimension.Strength))
})
```

## Versnelling verhuizen

Sleep ``||input:versnelling (mg) kracht||`` uit ``||basic:toon nummer||`` naar de **eerste 0** van ``||math:0 - 0||``.

```blocks
let schok = 0
basic.forever(function () {
    schok = input.acceleration(Dimension.Strength) - 0
    basic.showNumber(0)
})
```

## Jouw rust-getal

Typ op de **tweede 0** van ``||math:0 - 0||`` jouw **rust-getal**, bijvoorbeeld **1024**.

```blocks
let schok = 0
basic.forever(function () {
    schok = input.acceleration(Dimension.Strength) - 1024
    basic.showNumber(0)
})
```

## Laat de schok zien

Sleep ``||variables:schok||`` op de **0** van ``||basic:toon nummer||``.

```blocks
let schok = 0
basic.forever(function () {
    schok = input.acceleration(Dimension.Strength) - 1024
    basic.showNumber(schok)
})
```

## Probeer het

Laat de muis van de micro:bit op het scherm af. Zie je een getal **dicht bij 0**?

Beweeg je muis snel naar de **hoek rechtsboven** van de micro:bit. Nu wordt de schok groot!

## 🧩 Nu: een staafje @showdialog

**Wat:** Je ruilt het getal om voor een **staafje** van lampjes. Een kleine schok: een paar lampjes. Een grote schok: het hele scherm.

**Waarom:** Een schok duurt maar heel even. Een getal schuift te langzaam voorbij, een staafje zie je meteen.

## Het getal weg

Sleep ``||basic:toon nummer||`` naar de **prullenbak**.

```blocks
let schok = 0
basic.forever(function () {
    schok = input.acceleration(Dimension.Strength) - 1024
})
```

## Een staafdiagram

Klik op ``||led:Led||`` en sleep ``||led:plot staafdiagram van 0 tot en met 0||`` onder ``||variables:stel schok in op||``.

```blocks
let schok = 0
basic.forever(function () {
    schok = input.acceleration(Dimension.Strength) - 1024
    led.plotBarGraph(0, 0)
})
```

## Schok in het staafje

Sleep ``||variables:schok||`` op de **eerste 0**. Typ bij **tot en met** het getal **500**.

```blocks
let schok = 0
basic.forever(function () {
    schok = input.acceleration(Dimension.Strength) - 1024
    led.plotBarGraph(schok, 500)
})
```

**Wat doet dit?** Bij een schok van **500** is het staafje helemaal vol. Klop je hard, dan is 500 snel bereikt.

## Probeer het

Beweeg je muis snel heen en weer tussen het **midden** en de **hoek rechtsboven** van de micro:bit op het scherm. Springt het staafje op en neer? 📊

## 💡 Een seismograaf @showdialog

Een echte aardbevingsmeter heet een **seismograaf**. Vroeger tekende een pennetje een lijn op een rol papier. Trilde de grond, dan werd de lijn een **zigzag**. 〰️

De grond onder ons bestaat uit enorme stukken steen. Soms schuiven ze een stukje langs elkaar: **krak**! Dat is een aardbeving. Meestal zijn ze zo klein dat je ze niet eens voelt. Alleen een seismograaf merkt ze op.

Jouw micro:bit kan elk getal naar de **computer** sturen. Dat heet **serieel** schrijven: de getallen gaan één voor één, als kralen aan een ketting. De computer tekent er een zigzaglijn van, net als een echte seismograaf!

## Naar de computer

Klik op **Geavanceerd** en dan op ``||serial:Serieel||``. Sleep ``||serial:serieel schrijf waarde "x" = 0||`` onder ``||variables:stel schok in op||``. Typ in plaats van **x** het woord **schok**.

```blocks
let schok = 0
basic.forever(function () {
    schok = input.acceleration(Dimension.Strength) - 1024
    serial.writeValue("schok", 0)
    led.plotBarGraph(schok, 500)
})
```

**Wat doet dit blokje?** Het stuurt een getal naar de computer, met een naam erbij. Zo weet de computer welke lijn het is.

## De schok versturen

Sleep ``||variables:schok||`` op de **0** van ``||serial:serieel schrijf waarde||``.

```blocks
let schok = 0
basic.forever(function () {
    schok = input.acceleration(Dimension.Strength) - 1024
    serial.writeValue("schok", schok)
    led.plotBarGraph(schok, 500)
})
```

## Bekijk de zigzaglijn

Kijk onder de micro:bit op het scherm. Klik op de knop **Gegevens weergeven Simulator**.

Beweeg je muis nu snel naar de **hoek rechtsboven** van de micro:bit en terug. Zie je de lijn **pieken** maken? Klik op **Terug** om terug te gaan naar je blokjes.

## 🧩 Nu: de grootste aardbeving @showdialog

**Wat:** De micro:bit onthoudt de **grootste** schok. Houd je knop A ingedrukt, dan laat hij die zien.

**Waarom:** Een schok is zo voorbij. Zo kun je achteraf toch zien hoe groot hij was. Dat heet een **record**. 🏆

## Nog een variabele

Klik op ``||variables:Variabelen||`` en dan op **Maak een variabele...** Noem hem **grootste** en klik op **Ok**.

```blocks
let grootste = 0
let schok = 0
basic.forever(function () {
    schok = input.acceleration(Dimension.Strength) - 1024
    serial.writeValue("schok", schok)
    led.plotBarGraph(schok, 500)
})
```

**Tip:** in de hint zie je ook ``||variables:stel grootste in op 0||`` in ``||basic:bij opstarten||``. Die mag je erbij zetten: zo begint het record bij 0.

## Is het een record?

Klik op ``||logic:Logisch||`` en sleep ``||logic:als dan||`` **tussen** ``||serial:serieel schrijf waarde||`` en het staafdiagram.

```blocks
let grootste = 0
let schok = 0
basic.forever(function () {
    schok = input.acceleration(Dimension.Strength) - 1024
    serial.writeValue("schok", schok)
    if (true) {
    }
    led.plotBarGraph(schok, 500)
})
```

## Groter dan

Sleep ``||logic:0 < 0||`` op het woord **waar**. Klik op het teken **<** en kies **>**.

```blocks
let grootste = 0
let schok = 0
basic.forever(function () {
    schok = input.acceleration(Dimension.Strength) - 1024
    serial.writeValue("schok", schok)
    if (0 > 0) {
    }
    led.plotBarGraph(schok, 500)
})
```

## Schok groter dan grootste

Sleep ``||variables:schok||`` op de **eerste 0** en ``||variables:grootste||`` op de **tweede 0**.

```blocks
let grootste = 0
let schok = 0
basic.forever(function () {
    schok = input.acceleration(Dimension.Strength) - 1024
    serial.writeValue("schok", schok)
    if (schok > grootste) {
    }
    led.plotBarGraph(schok, 500)
})
```

**Wat staat er nu?** _Als de schok groter is dan de grootste tot nu toe..._ Dan heb je een nieuw record!

## Nieuw record

Sleep ``||variables:stel schok in op 0||`` in het **dan**-gat. Kies **grootste** in plaats van schok. Sleep ``||variables:schok||`` op de **0**.

```blocks
let grootste = 0
let schok = 0
basic.forever(function () {
    schok = input.acceleration(Dimension.Strength) - 1024
    serial.writeValue("schok", schok)
    if (schok > grootste) {
        grootste = schok
    }
    led.plotBarGraph(schok, 500)
})
```

**Wat doet dit?** Het nieuwe record gaat in het doosje **grootste**. Het oude record wordt overschreven.

## Knop A: kiezen

Sleep ``||logic:als dan anders||`` **onder** het staafdiagram.

```blocks
let grootste = 0
let schok = 0
basic.forever(function () {
    schok = input.acceleration(Dimension.Strength) - 1024
    serial.writeValue("schok", schok)
    if (schok > grootste) {
        grootste = schok
    }
    led.plotBarGraph(schok, 500)
    if (true) {
    } else {
    }
})
```

## Staafje in anders

Sleep het **staafdiagram** in het **anders**-gat.

```blocks
let grootste = 0
let schok = 0
basic.forever(function () {
    schok = input.acceleration(Dimension.Strength) - 1024
    serial.writeValue("schok", schok)
    if (schok > grootste) {
        grootste = schok
    }
    if (true) {
    } else {
        led.plotBarGraph(schok, 500)
    }
})
```

## Knop A ingedrukt?

Klik op ``||input:Invoer||`` en sleep ``||input:knop A wordt ingedrukt||`` op het woord **waar**.

```blocks
let grootste = 0
let schok = 0
basic.forever(function () {
    schok = input.acceleration(Dimension.Strength) - 1024
    serial.writeValue("schok", schok)
    if (schok > grootste) {
        grootste = schok
    }
    if (input.buttonIsPressed(Button.A)) {
    } else {
        led.plotBarGraph(schok, 500)
    }
})
```

## Het record laten zien

Sleep ``||basic:toon nummer||`` in het **dan**-gat. Sleep ``||variables:grootste||`` op de **0**.

```blocks
let grootste = 0
let schok = 0
basic.forever(function () {
    schok = input.acceleration(Dimension.Strength) - 1024
    serial.writeValue("schok", schok)
    if (schok > grootste) {
        grootste = schok
    }
    if (input.buttonIsPressed(Button.A)) {
        basic.showNumber(grootste)
    } else {
        led.plotBarGraph(schok, 500)
    }
})
```

**Waarom zo?** Zolang je A ingedrukt houdt, zie je het record. Laat je los, dan komt het staafje terug. Zo zitten het getal en het staafje elkaar niet in de weg.

## Probeer het

Beweeg je muis snel naar de **hoek rechtsboven** van de micro:bit op het scherm en terug. Klik daarna op knop **A**.

Zie je je record? Probeer het nog eens, helemaal in de hoek. Wordt het record groter?

## 🧩 Nu: het alarm @showdialog

**Wat:** Bij een **zware** schok piept de micro:bit.

**Waarom:** Echte meetstations geven ook alarm bij een zware aardbeving. Dan kunnen mensen op tijd naar een veilige plek.

## Een keuze maken

Sleep nog een ``||logic:als dan||`` **helemaal onderaan** in ``||basic:de hele tijd||``.

```blocks
let grootste = 0
let schok = 0
basic.forever(function () {
    schok = input.acceleration(Dimension.Strength) - 1024
    serial.writeValue("schok", schok)
    if (schok > grootste) {
        grootste = schok
    }
    if (input.buttonIsPressed(Button.A)) {
        basic.showNumber(grootste)
    } else {
        led.plotBarGraph(schok, 500)
    }
    if (true) {
    }
})
```

## Zware schok?

Sleep ``||logic:0 < 0||`` op **waar** en kies **>**. Sleep ``||variables:schok||`` op de **eerste 0** en typ **400** op de tweede.

```blocks
let grootste = 0
let schok = 0
basic.forever(function () {
    schok = input.acceleration(Dimension.Strength) - 1024
    serial.writeValue("schok", schok)
    if (schok > grootste) {
        grootste = schok
    }
    if (input.buttonIsPressed(Button.A)) {
        basic.showNumber(grootste)
    } else {
        led.plotBarGraph(schok, 500)
    }
    if (schok > 400) {
    }
})
```

## Piep!

Klik op ``||music:Muziek||`` en sleep ``||music:speel toon voor 1 beat tot het klaar is||`` in het **dan**-gat. Kies een **hoge** toets en **1/4 beat**.

```blocks
let grootste = 0
let schok = 0
basic.forever(function () {
    schok = input.acceleration(Dimension.Strength) - 1024
    serial.writeValue("schok", schok)
    if (schok > grootste) {
        grootste = schok
    }
    if (input.buttonIsPressed(Button.A)) {
        basic.showNumber(grootste)
    } else {
        led.plotBarGraph(schok, 500)
    }
    if (schok > 400) {
        music.play(music.tonePlayable(Note.C5, music.beat(BeatFraction.Quarter)), music.PlaybackMode.UntilDone)
    }
})
```

Geluid hoor je op een micro:bit V2 (met luidsprekertje). 🔊

## Probeer het

Beweeg je muis snel naar de **hoek rechtsboven** van de micro:bit op het scherm. Hoor je het alarm?

## 🧩 Nu: de aardbevingsproef @showdialog

**Wat:** Je plakt de micro:bit op een tafel en maakt zelf kleine aardbevingen.

**Waarom:** Zo zie je hoe een echte seismograaf werkt: hij staat stevig vast en voelt de grond trillen.

**Nodig:** Plakband, het batterijpakje en een tafel.

## Op je echte micro:bit

Sluit je micro:bit aan met de **USB-kabel** en klik op ``|Downloaden|``.

Haal daarna de USB-kabel eruit en sluit het **batterijpakje** aan.

## Bouwen: vastplakken

Leg de micro:bit **plat** op de tafel, met het scherm naar boven. Plak hem met twee stukjes plakband **stevig** vast.

**Waarom vastplakken?** Een seismograaf moet meebewegen met de grond. Ligt hij los, dan stuitert hij en meet hij onzin.

![De micro:bit vastgeplakt op een tafel, een vuist klopt op de tafel en op de computer zie je een zigzaglijn](https://uitvindlab.nl/microbit/img/aardbevingsmeter.png)

## Kalibreren: is het stil?

Raak de tafel niet aan. Staat het staafje bijna **stil**, met hooguit één lampje?

Zie je zonder iets te doen veel lampjes? Dan klopt je rust-getal niet. Meet het opnieuw met ``||basic:toon nummer||``, of typ een iets ander getal en download opnieuw.

## Aardbevingsproef

Maak kleine aardbevingen. Klop **zacht** op de tafel, dan **harder**. Laat een **knuffel** op de tafel vallen. Stamp naast de tafel op de vloer.

Welke schok geeft het grootste staafje? Houd A ingedrukt voor het record. Gaat bij een harde klop het alarm af? 🚨

## Hoe ver voel je het?

Klop met dezelfde kracht steeds **verder** van de micro:bit af: eerst vlakbij, dan aan de andere kant van de tafel.

Wordt het staafje kleiner? Echte aardbevingen voel je ook het sterkst **vlak bij** de plek waar het kraakt.

## Klaar! @showdialog

Super! Je hebt een echte **seismograaf** gebouwd. Hij meet schokken, onthoudt het record en geeft alarm. 🌟

🔑 **Geheime code: SEISMOGRAAF**. Typ hem op de lessenpagina bij deze les. Dan krijgt de les een vinkje en verdien je badges!

**Uitdagingen:**

1. Maak het alarm **gevoeliger** of **minder gevoelig**: verander de **400**. Welk getal past het best bij jouw tafel?
2. Zet het record terug op **0** met ``||input:wanneer knop B wordt ingedrukt||`` en ``||variables:stel grootste in op 0||``. Houd een wedstrijd: wie maakt de grootste aardbeving met een knuffel?
3. Lastig: is je micro:bit gekoppeld met de USB-kabel? Klik dan op **Gegevens weergeven Apparaat** en bekijk de zigzaglijn van je **echte** tafel.
