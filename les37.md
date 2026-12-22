# Les 37: Steen, papier, schaar

## Welkom! @showdialog

Ken je **steen, papier, schaar**? Twee spelers kiezen tegelijk. Steen wint van schaar, schaar wint van papier en papier wint van steen. ✂️

In deze les speelt de micro:bit het voor je. Je **schudt** hem en hij kiest zelf. Via de **radio** vertelt hij de andere micro:bit wat hij koos. Dan rekent hij uit wie er wint: een **blij** gezicht, een **verdrietig** gezicht of **gelijkspel**.

**Wat heb je nodig?** Eén micro:bit is genoeg om te oefenen: op het scherm verschijnt vanzelf een **tweede micro:bit**. Om echt te spelen heb je er **twee** nodig, en iemand om tegen te spelen.

**Wat:** Eerst kies je een radiogroep en maak je de doosjes voor de keuzes.

**Waarom:** Zo kunnen de micro:bits elkaar horen en onthouden wat er gekozen is.

## Kies een radiogroep

Klik op ``||radio:Radio||`` en sleep ``||radio:Radio instellen groep 1||`` in ``||basic:bij opstarten||``. Typ **7**.

```blocks
radio.setGroup(7)
```

**Wat doet dit blokje?** Alleen micro:bits in **dezelfde groep** horen elkaar. Jouw micro:bit en die van je tegenspeler moeten dus hetzelfde getal hebben.

## 💡 Drie keuzes, drie getallen @showdialog

Een computer rekent het liefst met **getallen**. Daarom geven we elke keuze een nummer:

- **1** = steen 🪨
- **2** = papier 📄
- **3** = schaar ✂️

En **0** betekent: ik heb nog **niks gekozen**.

Jouw keuze bewaar je in een **variabele**: een doosje met een naam erop. Er zit een getal in.

![Een doosje met het label diamanten en een getal erin](https://uitvindlab.nl/microbit/img/variabele.png)

## Maak drie variabelen

Klik op ``||variables:Variabelen||`` en dan op **Maak een variabele...** Noem hem **jij**. Maak er daarna nog twee: **ander** en **verschil**.

```blocks
radio.setGroup(7)
let jij = 0
```

**Wat zit erin?** In **jij** komt jouw keuze. In **ander** komt de keuze van je tegenspeler. Met **verschil** reken je straks uit wie er wint.

## Nog niks gekozen

Sleep ``||variables:stel jij in op 0||`` in ``||basic:bij opstarten||``, onder het radioblok.

```blocks
radio.setGroup(7)
let jij = 0
```

**Wat doet dit blokje?** Als de micro:bit aangaat, heb je nog niks gekozen. Daarom zit er een **0** in het doosje **jij**.

## 🧩 Nu: Schudden en kiezen @showdialog

**Wat:** Als je schudt, kiest de micro:bit steen, papier of schaar en stuurt hij dat naar de ander.

**Waarom:** Zo weet je tegenspeler wat jij koos.

## Schudden

Klik op ``||input:Invoer||`` en sleep ``||input:bij schudden||`` naar het werkveld.

```blocks
radio.setGroup(7)
let jij = 0
input.onGesture(Gesture.Shake, function () {
})
```

## Stel jij in

Sleep nog een ``||variables:stel jij in op 0||`` in het blok ``||input:bij schudden||``.

```blocks
radio.setGroup(7)
let jij = 0
input.onGesture(Gesture.Shake, function () {
    jij = 0
})
```

## Kies maar!

Klik op ``||math:Rekenen||`` en sleep ``||math:kies willekeurig 0 tot 10||`` op de **0**. Typ **1** en **3**.

```blocks
radio.setGroup(7)
let jij = 0
input.onGesture(Gesture.Shake, function () {
    jij = randint(1, 3)
})
```

**Wat doet dit blokje?** De micro:bit kiest zelf 1, 2 of 3. Dus steen, papier of schaar. Niemand weet welke! 🎲

## Vertel het de ander

Sleep ``||radio:Radio verzend nummer 0||`` uit ``||radio:Radio||`` onder ``||variables:stel jij in||``.

```blocks
radio.setGroup(7)
let jij = 0
input.onGesture(Gesture.Shake, function () {
    jij = randint(1, 3)
    radio.sendNumber(0)
})
```

## Jouw keuze versturen

Sleep het ronde blokje ``||variables:jij||`` op de **0** van het radioblok.

```blocks
radio.setGroup(7)
let jij = 0
input.onGesture(Gesture.Shake, function () {
    jij = randint(1, 3)
    radio.sendNumber(jij)
})
```

**Wat doet dit blokje?** Nu vliegt jouw keuze door de lucht naar de andere micro:bit. 📡

## 💡 Als ... anders als ... anders @showdialog

De micro:bit moet het juiste plaatje laten zien. Daarvoor stelt hij vragen, net als jij bij het aankleden:

- **Als** het regent, trek je je regenjas aan.
- **Anders als** het koud is, trek je een trui aan.
- **Anders** ga je in je T-shirt.

Hij kijkt van boven naar beneden en doet alleen het **eerste** stukje dat klopt.

![Een splitsing in de weg: ja gaat de ene kant op, nee de andere](https://uitvindlab.nl/microbit/img/als-dan.png)

**Wat:** De micro:bit laat een plaatje zien van wat hij koos. Eerst de steen.

**Waarom:** Dan zie je meteen wat jouw keuze is.

## Een keuze maken

Klik op ``||logic:Logisch||`` en sleep ``||logic:als waar dan anders||`` onder het radioblok, in ``||input:bij schudden||``.

```blocks
radio.setGroup(7)
let jij = 0
input.onGesture(Gesture.Shake, function () {
    jij = randint(1, 3)
    radio.sendNumber(jij)
    if (true) {
    } else {
    }
})
```

## Een vergelijking

Sleep ``||logic:0 = 0||`` uit ``||logic:Logisch||`` op **waar**.

```blocks
radio.setGroup(7)
let jij = 0
input.onGesture(Gesture.Shake, function () {
    jij = randint(1, 3)
    radio.sendNumber(jij)
    if (0 == 0) {
    } else {
    }
})
```

## Is het steen?

Sleep ``||variables:jij||`` op de **eerste 0**. Typ bij de tweede **1**.

```blocks
radio.setGroup(7)
let jij = 0
input.onGesture(Gesture.Shake, function () {
    jij = randint(1, 3)
    radio.sendNumber(jij)
    if (jij == 1) {
    } else {
    }
})
```

**Wat doet dit blokje?** Nu staat er: _als jij 1 is_. En 1 betekent **steen**.

## Een steen

Sleep ``||basic:toon pictogram||`` in het bovenste stukje van ``||logic:als||``. Kies het **kleine vierkant**.

```blocks
radio.setGroup(7)
let jij = 0
input.onGesture(Gesture.Shake, function () {
    jij = randint(1, 3)
    radio.sendNumber(jij)
    if (jij == 1) {
        basic.showIcon(IconNames.SmallSquare)
    } else {
    }
})
```

**Wat doet dit blokje?** Een klein, stevig blokje: dat is je **steen**. 🪨

## 🧩 Nu: Papier en schaar @showdialog

**Wat:** Je maakt ook een plaatje voor papier en voor schaar.

**Waarom:** Er zijn drie keuzes, dus je hebt drie plaatjes nodig.

## Het plusje

Klik op het **plusje** onderaan het ``||logic:als||`` blok. Sleep een ``||logic:0 = 0||`` op de lege plek bij **anders als**.

```blocks
radio.setGroup(7)
let jij = 0
input.onGesture(Gesture.Shake, function () {
    jij = randint(1, 3)
    radio.sendNumber(jij)
    if (jij == 1) {
        basic.showIcon(IconNames.SmallSquare)
    } else if (0 == 0) {
    } else {
    }
})
```

**Waarom?** Er zijn **drie** keuzes. Het plusje maakt ruimte voor een extra vraag.

## Is het papier?

Sleep ``||variables:jij||`` op de **eerste 0** bij **anders als**. Typ bij de tweede **2**.

```blocks
radio.setGroup(7)
let jij = 0
input.onGesture(Gesture.Shake, function () {
    jij = randint(1, 3)
    radio.sendNumber(jij)
    if (jij == 1) {
        basic.showIcon(IconNames.SmallSquare)
    } else if (jij == 2) {
    } else {
    }
})
```

## Een vel papier

Sleep ``||basic:toon pictogram||`` bij **anders als**. Kies het **grote vierkant**.

```blocks
radio.setGroup(7)
let jij = 0
input.onGesture(Gesture.Shake, function () {
    jij = randint(1, 3)
    radio.sendNumber(jij)
    if (jij == 1) {
        basic.showIcon(IconNames.SmallSquare)
    } else if (jij == 2) {
        basic.showIcon(IconNames.Square)
    } else {
    }
})
```

**Wat doet dit blokje?** Een groot, plat vierkant: dat is je **papier**. 📄

## Een schaar

Sleep ``||basic:toon pictogram||`` bij **anders**. Kies de **schaar**.

```blocks
radio.setGroup(7)
let jij = 0
input.onGesture(Gesture.Shake, function () {
    jij = randint(1, 3)
    radio.sendNumber(jij)
    if (jij == 1) {
        basic.showIcon(IconNames.SmallSquare)
    } else if (jij == 2) {
        basic.showIcon(IconNames.Square)
    } else {
        basic.showIcon(IconNames.Scissors)
    }
})
```

**Waarom hier geen vraag?** Is het geen 1 en geen 2? Dan **moet** het wel 3 zijn: de schaar. ✂️

## Probeer het

Links staan nu **twee micro:bits**. Klik bij de **eerste** een paar keer op **SHAKE**.

Zie je steeds een steen, papier of schaar? Klik daarna ook bij de **tweede** op **SHAKE**.

![Twee micro:bits naast elkaar in de simulator](https://uitvindlab.nl/microbit/img/sim-twee-microbits.png)

## Goed bezig! @showdialog

Je micro:bit kan al kiezen en zijn keuze versturen. 💪

Nu komt het slimste stuk: de micro:bit gaat **luisteren** naar de ander en uitrekenen **wie er wint**.

**Wat:** Je micro:bit luistert naar de radio en onthoudt wat de ander koos.

**Waarom:** Zonder de keuze van de ander weet je niet wie er wint.

## Luisteren

Sleep ``||radio:wanneer de radio ontvangt ontvangenNummer||`` uit ``||radio:Radio||`` naar het werkveld.

```blocks
radio.setGroup(7)
let jij = 0
input.onGesture(Gesture.Shake, function () {
    jij = randint(1, 3)
    radio.sendNumber(jij)
    if (jij == 1) {
        basic.showIcon(IconNames.SmallSquare)
    } else if (jij == 2) {
        basic.showIcon(IconNames.Square)
    } else {
        basic.showIcon(IconNames.Scissors)
    }
})
radio.onReceivedNumber(function (receivedNumber) {
})
```

**Wat doet dit blokje?** Dit is het **oor** van de micro:bit. Het luistert naar de keuze van je tegenspeler.

## Onthoud de ander

Sleep ``||variables:stel ander in op 0||`` in het radioblok. Sleep dan ``||variables:ontvangenNummer||`` uit de bovenkant van het radioblok op de **0**.

```blocks
radio.setGroup(7)
let jij = 0
input.onGesture(Gesture.Shake, function () {
    jij = randint(1, 3)
    radio.sendNumber(jij)
    if (jij == 1) {
        basic.showIcon(IconNames.SmallSquare)
    } else if (jij == 2) {
        basic.showIcon(IconNames.Square)
    } else {
        basic.showIcon(IconNames.Scissors)
    }
})
radio.onReceivedNumber(function (receivedNumber) {
    let ander = receivedNumber
})
```

**Wat doet dit blokje?** Het getal dat binnenkwam, gaat in het doosje **ander**. Nu weet je wat je tegenspeler koos.

## 💡 Op elkaar wachten @showdialog

Stel: je tegenspeler schudt **eerder** dan jij. Dan komt zijn keuze al binnen, maar jij hebt nog **niks** gekozen!

Dan moet de micro:bit even **wachten**. Dat doe je met een ``||loops:terwijl||`` lus: **terwijl** jij nog 0 is, wacht hij steeds een heel klein beetje.

Net als bij het eten: **terwijl** niet iedereen aan tafel zit, wacht je met beginnen. 🍽️

![Blokjes die rondgaan in een cirkel met een pijl](https://uitvindlab.nl/microbit/img/lus.png)

**Wat:** De micro:bit wacht tot jij ook gekozen hebt.

**Waarom:** Anders rekent hij met een 0 en klopt de uitslag niet.

## Wachten

Klik op ``||loops:Lussen||`` en sleep ``||loops:terwijl||`` onder ``||variables:stel ander in||``.

```blocks
radio.setGroup(7)
let jij = 0
input.onGesture(Gesture.Shake, function () {
    jij = randint(1, 3)
    radio.sendNumber(jij)
    if (jij == 1) {
        basic.showIcon(IconNames.SmallSquare)
    } else if (jij == 2) {
        basic.showIcon(IconNames.Square)
    } else {
        basic.showIcon(IconNames.Scissors)
    }
})
radio.onReceivedNumber(function (receivedNumber) {
    let ander = receivedNumber
    while (true) {
    }
})
```

## Heb ik al gekozen?

Sleep ``||logic:0 = 0||`` uit ``||logic:Logisch||`` op **waar** in de lus.

```blocks
radio.setGroup(7)
let jij = 0
input.onGesture(Gesture.Shake, function () {
    jij = randint(1, 3)
    radio.sendNumber(jij)
    if (jij == 1) {
        basic.showIcon(IconNames.SmallSquare)
    } else if (jij == 2) {
        basic.showIcon(IconNames.Square)
    } else {
        basic.showIcon(IconNames.Scissors)
    }
})
radio.onReceivedNumber(function (receivedNumber) {
    let ander = receivedNumber
    while (0 == 0) {
    }
})
```

## Nog niks gekozen?

Sleep ``||variables:jij||`` op de **eerste 0**. De tweede blijft **0**.

```blocks
radio.setGroup(7)
let jij = 0
input.onGesture(Gesture.Shake, function () {
    jij = randint(1, 3)
    radio.sendNumber(jij)
    if (jij == 1) {
        basic.showIcon(IconNames.SmallSquare)
    } else if (jij == 2) {
        basic.showIcon(IconNames.Square)
    } else {
        basic.showIcon(IconNames.Scissors)
    }
})
radio.onReceivedNumber(function (receivedNumber) {
    let ander = receivedNumber
    while (jij == 0) {
    }
})
```

**Wat doet dit blokje?** Nu staat er: _terwijl jij 0 is_. Dus zolang jij nog niks gekozen hebt.

## Even wachten

Sleep ``||basic:pauzeer (ms) 100||`` uit ``||basic:Basis||`` **in** de terwijl-lus.

```blocks
radio.setGroup(7)
let jij = 0
input.onGesture(Gesture.Shake, function () {
    jij = randint(1, 3)
    radio.sendNumber(jij)
    if (jij == 1) {
        basic.showIcon(IconNames.SmallSquare)
    } else if (jij == 2) {
        basic.showIcon(IconNames.Square)
    } else {
        basic.showIcon(IconNames.Scissors)
    }
})
radio.onReceivedNumber(function (receivedNumber) {
    let ander = receivedNumber
    while (jij == 0) {
        basic.pause(100)
    }
})
```

**Waarom?** Zo wacht hij steeds een tiende seconde en kijkt dan opnieuw. In die tijd kan de micro:bit merken dat jij schudt.

## Kijk naar elkaar

Sleep nog een ``||basic:pauzeer (ms) 100||`` **onder** de terwijl-lus, niet erin. Typ **1000**.

```blocks
radio.setGroup(7)
let jij = 0
input.onGesture(Gesture.Shake, function () {
    jij = randint(1, 3)
    radio.sendNumber(jij)
    if (jij == 1) {
        basic.showIcon(IconNames.SmallSquare)
    } else if (jij == 2) {
        basic.showIcon(IconNames.Square)
    } else {
        basic.showIcon(IconNames.Scissors)
    }
})
radio.onReceivedNumber(function (receivedNumber) {
    let ander = receivedNumber
    while (jij == 0) {
        basic.pause(100)
    }
    basic.pause(1000)
})
```

**Wat doet dit blokje?** Eén seconde lang zie je allebei je keuze. Kijk snel naar het scherm van de ander! 👀

## 🧩 Nu: Het verschil uitrekenen @showdialog

**Wat:** Je rekent: jouw getal min het getal van de ander.

**Waarom:** Zo hoef je niet alle 9 mogelijke rondjes apart te bekijken.

## Het verschil

Sleep ``||variables:stel verschil in op 0||`` onder het pauzeer-blok.

```blocks
radio.setGroup(7)
let jij = 0
input.onGesture(Gesture.Shake, function () {
    jij = randint(1, 3)
    radio.sendNumber(jij)
    if (jij == 1) {
        basic.showIcon(IconNames.SmallSquare)
    } else if (jij == 2) {
        basic.showIcon(IconNames.Square)
    } else {
        basic.showIcon(IconNames.Scissors)
    }
})
radio.onReceivedNumber(function (receivedNumber) {
    let ander = receivedNumber
    while (jij == 0) {
        basic.pause(100)
    }
    basic.pause(1000)
    let verschil = 0
})
```

## Een minsom

Klik op ``||math:Rekenen||`` en sleep ``||math:0 - 0||`` op de **0** van ``||variables:stel verschil in op||``.

```blocks
radio.setGroup(7)
let jij = 0
input.onGesture(Gesture.Shake, function () {
    jij = randint(1, 3)
    radio.sendNumber(jij)
    if (jij == 1) {
        basic.showIcon(IconNames.SmallSquare)
    } else if (jij == 2) {
        basic.showIcon(IconNames.Square)
    } else {
        basic.showIcon(IconNames.Scissors)
    }
})
radio.onReceivedNumber(function (receivedNumber) {
    let ander = receivedNumber
    while (jij == 0) {
        basic.pause(100)
    }
    basic.pause(1000)
    let verschil = 0 - 0
})
```

## Jij min ...

Sleep ``||variables:jij||`` op de **eerste 0** van de minsom.

```blocks
radio.setGroup(7)
let jij = 0
input.onGesture(Gesture.Shake, function () {
    jij = randint(1, 3)
    radio.sendNumber(jij)
    if (jij == 1) {
        basic.showIcon(IconNames.SmallSquare)
    } else if (jij == 2) {
        basic.showIcon(IconNames.Square)
    } else {
        basic.showIcon(IconNames.Scissors)
    }
})
radio.onReceivedNumber(function (receivedNumber) {
    let ander = receivedNumber
    while (jij == 0) {
        basic.pause(100)
    }
    basic.pause(1000)
    let verschil = jij - 0
})
```

## ... min de ander

Sleep ``||variables:ander||`` op de **tweede 0** van de minsom.

```blocks
radio.setGroup(7)
let jij = 0
input.onGesture(Gesture.Shake, function () {
    jij = randint(1, 3)
    radio.sendNumber(jij)
    if (jij == 1) {
        basic.showIcon(IconNames.SmallSquare)
    } else if (jij == 2) {
        basic.showIcon(IconNames.Square)
    } else {
        basic.showIcon(IconNames.Scissors)
    }
})
radio.onReceivedNumber(function (receivedNumber) {
    let ander = receivedNumber
    while (jij == 0) {
        basic.pause(100)
    }
    basic.pause(1000)
    let verschil = jij - ander
})
```

**Wat doet dit blokje?** Nu staat er: _verschil = jij min ander_. Met dat ene getal weet je straks wie er wint.

## 💡 Wie wint er? @showdialog

Kijk naar de **drie manieren** waarop jij wint. Jouw getal min het getal van de ander:

- papier (2) min steen (1) = **1**
- schaar (3) min papier (2) = **1**
- steen (1) min schaar (3) = **-2**

Is het verschil **1** of **-2**? Dan heb jij **gewonnen**! 🏆

Is het verschil **0**? Dan kozen jullie hetzelfde: **gelijkspel**. Bij elk ander verschil heb je **verloren**.

**Wat:** Je bouwt de vragen die de uitslag kiezen. Eerst: gelijkspel.

**Waarom:** Bij gelijkspel wint niemand. Dat is de makkelijkste vraag.

## Wie wint?

Sleep ``||logic:als waar dan anders||`` onder ``||variables:stel verschil in||``. Klik op het **plusje** zodat er ook **anders als** bij komt.

```blocks
radio.setGroup(7)
let jij = 0
input.onGesture(Gesture.Shake, function () {
    jij = randint(1, 3)
    radio.sendNumber(jij)
    if (jij == 1) {
        basic.showIcon(IconNames.SmallSquare)
    } else if (jij == 2) {
        basic.showIcon(IconNames.Square)
    } else {
        basic.showIcon(IconNames.Scissors)
    }
})
radio.onReceivedNumber(function (receivedNumber) {
    let ander = receivedNumber
    while (jij == 0) {
        basic.pause(100)
    }
    basic.pause(1000)
    let verschil = jij - ander
    if (true) {
    } else if (false) {
    } else {
    }
})
```

## Gelijkspel?

Sleep ``||logic:0 = 0||`` op **waar**. Sleep dan ``||variables:verschil||`` op de **eerste 0**. De tweede blijft **0**.

```blocks
radio.setGroup(7)
let jij = 0
input.onGesture(Gesture.Shake, function () {
    jij = randint(1, 3)
    radio.sendNumber(jij)
    if (jij == 1) {
        basic.showIcon(IconNames.SmallSquare)
    } else if (jij == 2) {
        basic.showIcon(IconNames.Square)
    } else {
        basic.showIcon(IconNames.Scissors)
    }
})
radio.onReceivedNumber(function (receivedNumber) {
    let ander = receivedNumber
    while (jij == 0) {
        basic.pause(100)
    }
    basic.pause(1000)
    let verschil = jij - ander
    if (verschil == 0) {
    } else if (false) {
    } else {
    }
})
```

## Meh

Sleep ``||basic:toon pictogram||`` in het bovenste stukje. Kies het gezichtje **meh**. 😐

```blocks
radio.setGroup(7)
let jij = 0
input.onGesture(Gesture.Shake, function () {
    jij = randint(1, 3)
    radio.sendNumber(jij)
    if (jij == 1) {
        basic.showIcon(IconNames.SmallSquare)
    } else if (jij == 2) {
        basic.showIcon(IconNames.Square)
    } else {
        basic.showIcon(IconNames.Scissors)
    }
})
radio.onReceivedNumber(function (receivedNumber) {
    let ander = receivedNumber
    while (jij == 0) {
        basic.pause(100)
    }
    basic.pause(1000)
    let verschil = jij - ander
    if (verschil == 0) {
        basic.showIcon(IconNames.Meh)
    } else if (false) {
    } else {
    }
})
```

**Wat doet dit blokje?** Kozen jullie hetzelfde? Dan wint niemand: een **meh**-gezicht.

## 🧩 Nu: Gewonnen of verloren @showdialog

**Wat:** Is het verschil 1 of -2, dan ben je blij. Anders ben je verdrietig.

**Waarom:** Zo laat de micro:bit zien wie de ronde wint.

## Of ...

Sleep ``||logic:of||`` uit ``||logic:Logisch||`` op de lege plek bij **anders als**.

```blocks
radio.setGroup(7)
let jij = 0
input.onGesture(Gesture.Shake, function () {
    jij = randint(1, 3)
    radio.sendNumber(jij)
    if (jij == 1) {
        basic.showIcon(IconNames.SmallSquare)
    } else if (jij == 2) {
        basic.showIcon(IconNames.Square)
    } else {
        basic.showIcon(IconNames.Scissors)
    }
})
radio.onReceivedNumber(function (receivedNumber) {
    let ander = receivedNumber
    while (jij == 0) {
        basic.pause(100)
    }
    basic.pause(1000)
    let verschil = jij - ander
    if (verschil == 0) {
        basic.showIcon(IconNames.Meh)
    } else if (false || false) {
    } else {
    }
})
```

**Wat doet dit blokje?** **of** is waar als **één van de twee** kanten klopt. Er zijn twee verschillen waarbij je wint, dus heb je twee vragen nodig.

## Verschil 1?

Sleep ``||logic:0 = 0||`` in het **linker** vakje van ``||logic:of||``. Sleep ``||variables:verschil||`` op de eerste 0 en typ bij de tweede **1**.

```blocks
radio.setGroup(7)
let jij = 0
input.onGesture(Gesture.Shake, function () {
    jij = randint(1, 3)
    radio.sendNumber(jij)
    if (jij == 1) {
        basic.showIcon(IconNames.SmallSquare)
    } else if (jij == 2) {
        basic.showIcon(IconNames.Square)
    } else {
        basic.showIcon(IconNames.Scissors)
    }
})
radio.onReceivedNumber(function (receivedNumber) {
    let ander = receivedNumber
    while (jij == 0) {
        basic.pause(100)
    }
    basic.pause(1000)
    let verschil = jij - ander
    if (verschil == 0) {
        basic.showIcon(IconNames.Meh)
    } else if (verschil == 1 || false) {
    } else {
    }
})
```

## Verschil -2?

Sleep ``||logic:0 = 0||`` in het **rechter** vakje van ``||logic:of||``. Sleep ``||variables:verschil||`` op de eerste 0 en typ bij de tweede **-2**.

```blocks
radio.setGroup(7)
let jij = 0
input.onGesture(Gesture.Shake, function () {
    jij = randint(1, 3)
    radio.sendNumber(jij)
    if (jij == 1) {
        basic.showIcon(IconNames.SmallSquare)
    } else if (jij == 2) {
        basic.showIcon(IconNames.Square)
    } else {
        basic.showIcon(IconNames.Scissors)
    }
})
radio.onReceivedNumber(function (receivedNumber) {
    let ander = receivedNumber
    while (jij == 0) {
        basic.pause(100)
    }
    basic.pause(1000)
    let verschil = jij - ander
    if (verschil == 0) {
        basic.showIcon(IconNames.Meh)
    } else if (verschil == 1 || verschil == -2) {
    } else {
    }
})
```

**Tip:** het minteken typ je gewoon met de **-** toets, vóór de 2.

## Gewonnen!

Sleep ``||basic:toon pictogram||`` bij **anders als**. Kies **blij**. 😃

```blocks
radio.setGroup(7)
let jij = 0
input.onGesture(Gesture.Shake, function () {
    jij = randint(1, 3)
    radio.sendNumber(jij)
    if (jij == 1) {
        basic.showIcon(IconNames.SmallSquare)
    } else if (jij == 2) {
        basic.showIcon(IconNames.Square)
    } else {
        basic.showIcon(IconNames.Scissors)
    }
})
radio.onReceivedNumber(function (receivedNumber) {
    let ander = receivedNumber
    while (jij == 0) {
        basic.pause(100)
    }
    basic.pause(1000)
    let verschil = jij - ander
    if (verschil == 0) {
        basic.showIcon(IconNames.Meh)
    } else if (verschil == 1 || verschil == -2) {
        basic.showIcon(IconNames.Happy)
    } else {
    }
})
```

## Verloren

Sleep ``||basic:toon pictogram||`` bij **anders**. Kies **verdrietig**. 😢

```blocks
radio.setGroup(7)
let jij = 0
input.onGesture(Gesture.Shake, function () {
    jij = randint(1, 3)
    radio.sendNumber(jij)
    if (jij == 1) {
        basic.showIcon(IconNames.SmallSquare)
    } else if (jij == 2) {
        basic.showIcon(IconNames.Square)
    } else {
        basic.showIcon(IconNames.Scissors)
    }
})
radio.onReceivedNumber(function (receivedNumber) {
    let ander = receivedNumber
    while (jij == 0) {
        basic.pause(100)
    }
    basic.pause(1000)
    let verschil = jij - ander
    if (verschil == 0) {
        basic.showIcon(IconNames.Meh)
    } else if (verschil == 1 || verschil == -2) {
        basic.showIcon(IconNames.Happy)
    } else {
        basic.showIcon(IconNames.Sad)
    }
})
```

## Klaar voor de volgende ronde

Sleep ``||variables:stel jij in op 0||`` **onder** het ``||logic:als||`` blok, nog in het radioblok.

```blocks
radio.setGroup(7)
let jij = 0
input.onGesture(Gesture.Shake, function () {
    jij = randint(1, 3)
    radio.sendNumber(jij)
    if (jij == 1) {
        basic.showIcon(IconNames.SmallSquare)
    } else if (jij == 2) {
        basic.showIcon(IconNames.Square)
    } else {
        basic.showIcon(IconNames.Scissors)
    }
})
radio.onReceivedNumber(function (receivedNumber) {
    let ander = receivedNumber
    while (jij == 0) {
        basic.pause(100)
    }
    basic.pause(1000)
    let verschil = jij - ander
    if (verschil == 0) {
        basic.showIcon(IconNames.Meh)
    } else if (verschil == 1 || verschil == -2) {
        basic.showIcon(IconNames.Happy)
    } else {
        basic.showIcon(IconNames.Sad)
    }
    jij = 0
})
```

**Wat doet dit blokje?** De ronde is voorbij, dus je hebt weer **niks gekozen**. Zonder dit blokje zou de volgende ronde je oude keuze gebruiken.

## Probeer het

Klik bij de **eerste** micro:bit op **SHAKE**, en daarna bij de **tweede**.

Na een seconde zie je de uitslag op **allebei**. Is de één blij, dan is de ander verdrietig. Of allebei meh! Speel een paar rondjes. 🎮

## 🧩 Nu: Echt spelen @showdialog

**Wat:** Je zet het spel op twee echte micro:bits en speelt tegen iemand.

**Waarom:** Samen spelen is veel leuker dan op het scherm.

**Nodig:** Een **tweede micro:bit** en iemand om tegen te spelen.

## Op twee echte micro:bits

Sluit de eerste micro:bit aan met de **USB-kabel** en klik op ``|Downloaden|``. Doe daarna **hetzelfde** met de tweede.

![De paarse knop Downloaden linksonder](https://uitvindlab.nl/microbit/img/downloaden.png)

**Waarom twee keer?** Allebei moeten ze **hetzelfde programma** hebben, met **dezelfde groep**.

## Speel!

Geef één micro:bit aan je tegenspeler. Tel samen: **1, 2, 3...** en schud allebei **één keer**.

Wie is er blij? Speel tot 5 punten! 🏆

## Klaar! @showdialog

Super! Je micro:bits spelen samen een spel én rekenen zelf uit wie er wint. 🌟

🔑 **Geheime code: SCHAARTJE**. Typ hem op de lessenpagina bij deze les. Dan krijgt de les een vinkje en verdien je badges!

**Uitdagingen:**

1. Kies andere plaatjes voor steen, papier en schaar. Of teken ze zelf met ``||basic:toon lichtjes||``.
2. Speel bij **gewonnen** een vrolijk geluidje met ``||music:speel melodie||``, bijvoorbeeld **opstarten**.
3. Lastig: maak een variabele **punten**. Tel er 1 bij als je wint, en laat bij knop A zien hoeveel punten je hebt.
