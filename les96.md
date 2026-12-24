# Les 96: Quizknoppen

## Welkom! @showdialog

Ken je die tv-quiz waarbij de spelers op een **zoemer** slaan? Wie het eerst drukt, mag antwoorden. 🔔

Dat maak jij nu met micro:bits. Elke speler heeft een micro:bit als **quizknop**. Eén micro:bit is van de **quizmaster**. Druk je op A, dan vliegt **jouw naam** door de lucht naar de quizmaster. Hij laat zien wie er het **eerst** was. De rest telt niet meer mee, tot de volgende vraag.

**Wat heb je nodig?** Twee micro:bits is genoeg om te oefenen: een quizmaster en één speler. Echt spannend wordt het met **drie of meer**. Geef elke micro:bit een **batterijpakje**. Geluid hoor je op een micro:bit **V2**.

Eén micro:bit om te beginnen? Ook goed: op het scherm verschijnt vanzelf een **tweede**.

![Drie spelers met een micro:bit als quizknop. Hun namen vliegen via de radio naar de micro:bit van de quizmaster. Die laat de naam zien van wie het eerst was](https://uitvindlab.nl/microbit/img/quizknoppen.png)

## 💡 Iedereen hoort alles @showdialog

De radio van de micro:bit werkt als **roepen** in een gymzaal. Roep je iets, dan hoort **iedereen** het. Dat heet **uitzenden**. 📢

Alleen micro:bits in **dezelfde radiogroep** horen elkaar. Een groep is een getal van **0 tot 255**. Kies een getal dat de groepjes om je heen **niet** kiezen.

**In de klas?** Spreek af: groepje 1 kiest **21**, groepje 2 kiest **22**, groepje 3 kiest **23**, en zo verder. Dan zit je elkaar niet in de weg.

Alle micro:bits krijgen straks **hetzelfde programma**. Met een knop kies je wie de quizmaster is.

**Wat:** Je kiest een groep en geeft je micro:bit een **naam**.

## Kies een radiogroep

Klik op ``||radio:Radio||`` en sleep ``||radio:Radio instellen groep 1||`` in ``||basic:bij opstarten||``. Typ **21**, of het getal van jouw groepje.

```blocks
radio.setGroup(21)
```

## Jouw naam

Klik op ``||variables:Variabelen||`` en dan op **Maak een variabele...** Noem hem **mijnNaam**. Sleep ``||variables:stel mijnNaam in op 0||`` onder het radioblok.

Klik op ``||text:Tekst||`` en sleep het blokje ``||text:" "||`` op de **0**. Typ je naam erin, bijvoorbeeld **SAM**.

```blocks
radio.setGroup(21)
let mijnNaam = "SAM"
```

**Let op:** gebruik **hoogstens 8 letters**. Langer past straks niet in het radiobericht. En geef elke speler een **andere** naam.

## De quizmaster

Maak een variabele **meester**. Sleep ``||variables:stel meester in op 0||`` eronder. Klik op ``||logic:Logisch||`` en sleep ``||logic:onwaar||`` op de **0**.

```blocks
radio.setGroup(21)
let mijnNaam = "SAM"
let meester = false
```

**Waarom?** **meester** is een **vlaggetje**. Staat het op **waar**, dan is deze micro:bit de quizmaster. Bij het opstarten is hij nog gewoon een speler.

## Is de vraag open?

Maak nog een variabele: **vraagOpen**. Sleep ``||variables:stel vraagOpen in op 0||`` eronder, met ``||logic:onwaar||`` erop.

```blocks
radio.setGroup(21)
let mijnNaam = "SAM"
let meester = false
let vraagOpen = false
```

**Waarom?** De quizmaster luistert alleen naar zoemers als de vraag **open** is. Na de eerste zoemer gaat de vraag **dicht**.

## 🧩 Nu: Wie is de quizmaster? @showdialog

**Wat:** Druk je op **A+B**, dan wordt deze micro:bit de quizmaster. Hij laat een **Q** zien.

**Waarom:** Zo kan elke micro:bit hetzelfde programma hebben. Jullie spreken af wie de quizmaster is.

## Knop A+B

Klik op ``||input:Invoer||`` en sleep ``||input:wanneer knop A wordt ingedrukt||`` naar het werkveld. Kies **A+B**. Sleep ``||variables:stel meester in op 0||`` erin, met ``||logic:waar||`` erop.

```blocks
radio.setGroup(21)
let mijnNaam = "SAM"
let meester = false
let vraagOpen = false
input.onButtonPressed(Button.AB, function () {
    meester = true
})
```

## Een Q

Sleep ``||basic:toon tekens||`` uit ``||basic:Basis||`` eronder. Typ **Q**.

```blocks
radio.setGroup(21)
let mijnNaam = "SAM"
let meester = false
let vraagOpen = false
input.onButtonPressed(Button.AB, function () {
    meester = true
    basic.showString("Q")
})
```

**Q?** Van **quiz**. Zo zie je meteen welke micro:bit de quizmaster is.

## 🧩 Nu: De zoemer @showdialog

**Wat:** Knop A doet twee dingen. Bij de **quizmaster** opent A een nieuwe vraag. Bij een **speler** is A de zoemer: hij stuurt je naam.

**Waarom:** Zo heb je maar één knop nodig. De micro:bit kijkt zelf wie hij is.

## Knop A

Sleep nog een ``||input:wanneer knop A wordt ingedrukt||`` naar het werkveld. Laat hem op **A** staan. Sleep ``||logic:als dan anders||`` erin. Sleep het rondje ``||variables:meester||`` op **waar**.

```blocks
radio.setGroup(21)
let mijnNaam = "SAM"
let meester = false
let vraagOpen = false
input.onButtonPressed(Button.AB, function () {
    meester = true
    basic.showString("Q")
})
input.onButtonPressed(Button.A, function () {
    if (meester) {
    } else {
    }
})
```

## Zoem!

Sleep ``||radio:Radio verzend zin||`` in het **anders**-gat. Sleep het rondje ``||variables:mijnNaam||`` erop.

```blocks
radio.setGroup(21)
let mijnNaam = "SAM"
let meester = false
let vraagOpen = false
input.onButtonPressed(Button.AB, function () {
    meester = true
    basic.showString("Q")
})
input.onButtonPressed(Button.A, function () {
    if (meester) {
    } else {
        radio.sendString(mijnNaam)
    }
})
```

**Wat staat er nu?** _Ben ik niet de quizmaster? Stuur dan mijn naam._

**Let op:** dit blok werkt pas als je de knop weer **loslaat**. Druk dus kort en laat meteen los. Wie de knop vasthoudt, is te laat!

## Verstuurd

Sleep ``||basic:toon pictogram||`` onder het radioblok. Kies het **kleine ruitje**.

```blocks
radio.setGroup(21)
let mijnNaam = "SAM"
let meester = false
let vraagOpen = false
input.onButtonPressed(Button.AB, function () {
    meester = true
    basic.showString("Q")
})
input.onButtonPressed(Button.A, function () {
    if (meester) {
    } else {
        radio.sendString(mijnNaam)
        basic.showIcon(IconNames.SmallDiamond)
    }
})
```

**Waarom?** Het ruitje betekent: _ik heb gezoemd_. Of je de **eerste** was, hoor je straks van de quizmaster.

## Een nieuwe vraag

Sleep ``||variables:stel vraagOpen in op 0||`` in het **dan**-gat, met ``||logic:waar||`` erop. Sleep ``||basic:toon tekens||`` eronder en typ **?**.

```blocks
radio.setGroup(21)
let mijnNaam = "SAM"
let meester = false
let vraagOpen = false
input.onButtonPressed(Button.AB, function () {
    meester = true
    basic.showString("Q")
})
input.onButtonPressed(Button.A, function () {
    if (meester) {
        vraagOpen = true
        basic.showString("?")
    } else {
        radio.sendString(mijnNaam)
        basic.showIcon(IconNames.SmallDiamond)
    }
})
```

**Wat doet dit?** De quizmaster leest een vraag voor en drukt op A. Het vraagteken betekent: _zoemen mag!_

## Probeer het

Links zie je nu **twee** micro:bits. Klik bij de **bovenste** op **A+B**: zie je de **Q**? Klik daarna bij de bovenste op **A**: een **?**.

Klik nu bij de **onderste** op **A**. Zie je het ruitje? De quizmaster doet nog niks. Dat komt nu! 📡

![Twee micro:bits in de simulator](https://uitvindlab.nl/microbit/img/sim-twee-microbits.png)

## 💡 Drie soorten berichten @showdialog

In deze quiz vliegen er **drie soorten** berichten rond. Elke soort heeft een eigen radioblok:

- een **zin**: de naam van een speler die zoemt.
- een **waarde**: de quizmaster vertelt wie er won.
- een **nummer**: de quizmaster begint een nieuwe vraag.

Zo weet elke micro:bit meteen wat voor bericht er binnenkomt. Net als enveloppen in drie **kleuren**. Afspraken over hoe berichten eruitzien heten een **protocol**. Elk netwerk heeft er een, ook het internet. 🌐

**Wat:** De quizmaster luistert naar namen. De **eerste** naam laat hij zien. Daarna gaat de vraag dicht.

## Luisteren naar namen

Sleep ``||radio:wanneer de radio ontvangt ontvangenTekenreeks||`` uit ``||radio:Radio||`` naar het werkveld.

```blocks
radio.setGroup(21)
let mijnNaam = "SAM"
let meester = false
let vraagOpen = false
input.onButtonPressed(Button.AB, function () {
    meester = true
    basic.showString("Q")
})
input.onButtonPressed(Button.A, function () {
    if (meester) {
        vraagOpen = true
        basic.showString("?")
    } else {
        radio.sendString(mijnNaam)
        basic.showIcon(IconNames.SmallDiamond)
    }
})
radio.onReceivedString(function (receivedString) {
})
```

**Wat doet dit blok?** Komt er een zin binnen, dan zit die in ``||variables:ontvangenTekenreeks||``. Hier is dat de naam van de speler.

## Twee dingen tegelijk

Sleep ``||logic:als dan||`` in het radioblok. Sleep ``||logic:en||`` op **waar**. Sleep ``||variables:meester||`` in het linker gat en ``||variables:vraagOpen||`` in het rechter gat.

```blocks
radio.setGroup(21)
let mijnNaam = "SAM"
let meester = false
let vraagOpen = false
input.onButtonPressed(Button.AB, function () {
    meester = true
    basic.showString("Q")
})
input.onButtonPressed(Button.A, function () {
    if (meester) {
        vraagOpen = true
        basic.showString("?")
    } else {
        radio.sendString(mijnNaam)
        basic.showIcon(IconNames.SmallDiamond)
    }
})
radio.onReceivedString(function (receivedString) {
    if (meester && vraagOpen) {
    }
})
```

**Wat staat er nu?** _Ben ik de quizmaster, en is de vraag open?_ Spelers horen de namen ook, maar zij doen er niks mee.

## Vraag dicht

Sleep ``||variables:stel vraagOpen in op 0||`` in het **dan**-gat, met ``||logic:onwaar||`` erop.

```blocks
radio.setGroup(21)
let mijnNaam = "SAM"
let meester = false
let vraagOpen = false
input.onButtonPressed(Button.AB, function () {
    meester = true
    basic.showString("Q")
})
input.onButtonPressed(Button.A, function () {
    if (meester) {
        vraagOpen = true
        basic.showString("?")
    } else {
        radio.sendString(mijnNaam)
        basic.showIcon(IconNames.SmallDiamond)
    }
})
radio.onReceivedString(function (receivedString) {
    if (meester && vraagOpen) {
        vraagOpen = false
    }
})
```

**Waarom meteen dicht?** Komt er daarna nog een naam binnen, dan is de vraag al dicht. Die naam telt dus niet. Zo wint alleen de **eerste**. 🥇

## Ta-da!

Klik op ``||music:Muziek||`` en sleep ``||music:speel melodie dadadum op de achtergrond||`` eronder. Kies de melodie **opstarten**.

```blocks
radio.setGroup(21)
let mijnNaam = "SAM"
let meester = false
let vraagOpen = false
input.onButtonPressed(Button.AB, function () {
    meester = true
    basic.showString("Q")
})
input.onButtonPressed(Button.A, function () {
    if (meester) {
        vraagOpen = true
        basic.showString("?")
    } else {
        radio.sendString(mijnNaam)
        basic.showIcon(IconNames.SmallDiamond)
    }
})
radio.onReceivedString(function (receivedString) {
    if (meester && vraagOpen) {
        vraagOpen = false
        music.play(music.builtInPlayableMelody(Melodies.PowerUp), music.PlaybackMode.InBackground)
    }
})
```

## Wie was het?

Maak een variabele **winnaar**. Sleep ``||variables:stel winnaar in op 0||`` in ``||basic:bij opstarten||``, met een leeg tekstblok ``||text:" "||`` op de 0.

Sleep nog een ``||variables:stel winnaar in op 0||`` in het radioblok, onder de melodie. Sleep het rondje ``||variables:ontvangenTekenreeks||`` uit de bovenkant van het radioblok erop.

```blocks
radio.setGroup(21)
let mijnNaam = "SAM"
let meester = false
let vraagOpen = false
let winnaar = ""
input.onButtonPressed(Button.AB, function () {
    meester = true
    basic.showString("Q")
})
input.onButtonPressed(Button.A, function () {
    if (meester) {
        vraagOpen = true
        basic.showString("?")
    } else {
        radio.sendString(mijnNaam)
        basic.showIcon(IconNames.SmallDiamond)
    }
})
radio.onReceivedString(function (receivedString) {
    if (meester && vraagOpen) {
        vraagOpen = false
        music.play(music.builtInPlayableMelody(Melodies.PowerUp), music.PlaybackMode.InBackground)
        winnaar = receivedString
    }
})
```

**Waarom niet meteen laten zien?** Een naam over het scherm laten rollen duurt een paar seconden. Zo lang moet het **oor** van de radio vrij blijven. Daarom schrijft het radioblok de naam alleen op. Late zoemers worden dan meteen afgewezen.

## Laat de winnaar zien

Sleep ``||logic:als dan||`` in ``||basic:de hele tijd||``. Sleep ``||logic:0 = 0||`` op **waar** en kies **≠**. Zet het rondje ``||variables:winnaar||`` links en een leeg tekstblok ``||text:" "||`` rechts.

Sleep in het **dan**-gat ``||basic:toon tekens||`` met het rondje ``||variables:winnaar||``. Sleep ``||variables:stel winnaar in op 0||`` eronder, met een leeg tekstblok.

```blocks
radio.setGroup(21)
let mijnNaam = "SAM"
let meester = false
let vraagOpen = false
let winnaar = ""
input.onButtonPressed(Button.AB, function () {
    meester = true
    basic.showString("Q")
})
input.onButtonPressed(Button.A, function () {
    if (meester) {
        vraagOpen = true
        basic.showString("?")
    } else {
        radio.sendString(mijnNaam)
        basic.showIcon(IconNames.SmallDiamond)
    }
})
radio.onReceivedString(function (receivedString) {
    if (meester && vraagOpen) {
        vraagOpen = false
        music.play(music.builtInPlayableMelody(Melodies.PowerUp), music.PlaybackMode.InBackground)
        winnaar = receivedString
    }
})
basic.forever(function () {
    if (winnaar != "") {
        basic.showString(winnaar)
        winnaar = ""
    }
})
```

**Wat staat er nu?** _Staat er een naam in het doosje? Laat hem zien, en maak het doosje weer leeg._ Zo zie je elke winnaar **één keer**.

## Probeer het

Klik bij de **bovenste** op **A+B** en dan op **A**. Klik bij de **onderste** op **A**. Rolt de naam **SAM** over het scherm van de quizmaster? 🎉

Klik nog eens op A bij de onderste. Nu gebeurt er bij de quizmaster **niks**: de vraag is dicht. Klik bij de bovenste op **A** voor een nieuwe vraag. Nu werkt de zoemer weer.

## 💡 Wie was echt het eerst? @showdialog

Een radiobericht is supersnel: het is er in een **paar duizendste** van een seconde. Toch is het niet altijd helemaal eerlijk:

- De quizmaster ziet wie het eerst **aankomt**. Drukken twee spelers bijna precies tegelijk, dan kan de ander net winnen.
- Drukken twee spelers **echt** tegelijk, dan kunnen hun berichten **botsen**. Dan raken ze allebei kwijt. De quizmaster ziet niks.
- Een bericht kan ook zomaar **kwijtraken**, bijvoorbeeld door een muur of een lichaam ertussen.

Komt er niks? Dan druk je gewoon **nog een keer**. Zo gaat het in echte netwerken ook: berichten raken soms kwijt, en dan probeer je het opnieuw.

**Wat:** De quizmaster vertelt nu aan **iedereen** wie er won. Alleen de winnaar krijgt een blij gezicht.

## Vertel het iedereen

Sleep ``||radio:Radio verzend waarde||`` onder ``||variables:stel vraagOpen in op onwaar||``. Sleep het rondje ``||variables:ontvangenTekenreeks||`` op het woord **name**. Typ bij het getal een **1**.

```blocks
radio.setGroup(21)
let mijnNaam = "SAM"
let meester = false
let vraagOpen = false
let winnaar = ""
input.onButtonPressed(Button.AB, function () {
    meester = true
    basic.showString("Q")
})
input.onButtonPressed(Button.A, function () {
    if (meester) {
        vraagOpen = true
        basic.showString("?")
    } else {
        radio.sendString(mijnNaam)
        basic.showIcon(IconNames.SmallDiamond)
    }
})
radio.onReceivedString(function (receivedString) {
    if (meester && vraagOpen) {
        vraagOpen = false
        radio.sendValue(receivedString, 1)
        music.play(music.builtInPlayableMelody(Melodies.PowerUp), music.PlaybackMode.InBackground)
        winnaar = receivedString
    }
})
basic.forever(function () {
    if (winnaar != "") {
        basic.showString(winnaar)
        winnaar = ""
    }
})
```

**Wat doet dit?** De quizmaster roept de naam van de winnaar. **Alle** spelers horen het.

**Waarom 8 letters?** Bij ``||radio:Radio verzend waarde||`` past het woord maar **8 tekens** lang. Is een naam langer, dan valt de rest eraf.

## 💡 Een bericht met een naam erop @showdialog

Op het schoolplein roept de juf: _"Sam, kom even!"_ Iedereen **hoort** het. Maar alleen **Sam** komt. 🙋

Zo werkt jouw bericht ook. Het gaat naar **iedereen**, maar er staat een **naam** op. Elke speler kijkt: _is dat mijn naam?_ Alleen dan reageert hij.

In echte netwerken heeft elk apparaat ook een eigen **adres**. Je laptop thuis, je telefoon, de printer: allemaal een ander adres. Zo weet elk apparaat welk bericht voor hem is.

## Luisteren naar de winnaar

Sleep ``||radio:wanneer de radio ontvangt naam waarde||`` naar het werkveld.

```blocks
radio.setGroup(21)
let mijnNaam = "SAM"
let meester = false
let vraagOpen = false
let winnaar = ""
input.onButtonPressed(Button.AB, function () {
    meester = true
    basic.showString("Q")
})
input.onButtonPressed(Button.A, function () {
    if (meester) {
        vraagOpen = true
        basic.showString("?")
    } else {
        radio.sendString(mijnNaam)
        basic.showIcon(IconNames.SmallDiamond)
    }
})
radio.onReceivedString(function (receivedString) {
    if (meester && vraagOpen) {
        vraagOpen = false
        radio.sendValue(receivedString, 1)
        music.play(music.builtInPlayableMelody(Melodies.PowerUp), music.PlaybackMode.InBackground)
        winnaar = receivedString
    }
})
radio.onReceivedValue(function (name, value) {
})
basic.forever(function () {
    if (winnaar != "") {
        basic.showString(winnaar)
        winnaar = ""
    }
})
```

**Wat doet dit blok?** In **naam** zit de naam van de winnaar. In **waarde** zit de 1.

## Ben ik het?

Sleep ``||logic:als dan anders||`` in het nieuwe radioblok. Sleep ``||logic:0 = 0||`` op **waar**. Sleep **naam** uit de bovenkant van het radioblok op de eerste 0. Sleep het rondje ``||variables:mijnNaam||`` op de tweede 0.

```blocks
radio.setGroup(21)
let mijnNaam = "SAM"
let meester = false
let vraagOpen = false
let winnaar = ""
input.onButtonPressed(Button.AB, function () {
    meester = true
    basic.showString("Q")
})
input.onButtonPressed(Button.A, function () {
    if (meester) {
        vraagOpen = true
        basic.showString("?")
    } else {
        radio.sendString(mijnNaam)
        basic.showIcon(IconNames.SmallDiamond)
    }
})
radio.onReceivedString(function (receivedString) {
    if (meester && vraagOpen) {
        vraagOpen = false
        radio.sendValue(receivedString, 1)
        music.play(music.builtInPlayableMelody(Melodies.PowerUp), music.PlaybackMode.InBackground)
        winnaar = receivedString
    }
})
radio.onReceivedValue(function (name, value) {
    if (name == mijnNaam) {
    } else {
    }
})
basic.forever(function () {
    if (winnaar != "") {
        basic.showString(winnaar)
        winnaar = ""
    }
})
```

## Blij of jammer

Sleep ``||basic:toon pictogram||`` in het **dan**-gat en kies het **blije** gezicht. Sleep er nog een in het **anders**-gat en kies het **verdrietige** gezicht.

```blocks
radio.setGroup(21)
let mijnNaam = "SAM"
let meester = false
let vraagOpen = false
let winnaar = ""
input.onButtonPressed(Button.AB, function () {
    meester = true
    basic.showString("Q")
})
input.onButtonPressed(Button.A, function () {
    if (meester) {
        vraagOpen = true
        basic.showString("?")
    } else {
        radio.sendString(mijnNaam)
        basic.showIcon(IconNames.SmallDiamond)
    }
})
radio.onReceivedString(function (receivedString) {
    if (meester && vraagOpen) {
        vraagOpen = false
        radio.sendValue(receivedString, 1)
        music.play(music.builtInPlayableMelody(Melodies.PowerUp), music.PlaybackMode.InBackground)
        winnaar = receivedString
    }
})
radio.onReceivedValue(function (name, value) {
    if (name == mijnNaam) {
        basic.showIcon(IconNames.Happy)
    } else {
        basic.showIcon(IconNames.Sad)
    }
})
basic.forever(function () {
    if (winnaar != "") {
        basic.showString(winnaar)
        winnaar = ""
    }
})
```

**Wat staat er nu?** _Is de naam van de winnaar mijn naam? Dan blij. Anders: jammer, iemand anders was sneller._

## 🧩 Nu: Klaar voor de volgende vraag @showdialog

**Wat:** Opent de quizmaster een nieuwe vraag, dan stuurt hij een **nummer**. Alle spelers maken dan hun scherm leeg.

**Waarom:** Dan ziet niemand nog het blije of verdrietige gezicht van de vorige vraag.

## Nieuwe vraag voor iedereen

Sleep ``||radio:Radio verzend nummer 0||`` in het **dan**-gat van knop A, onder ``||variables:stel vraagOpen in op waar||``.

```blocks
radio.setGroup(21)
let mijnNaam = "SAM"
let meester = false
let vraagOpen = false
let winnaar = ""
input.onButtonPressed(Button.AB, function () {
    meester = true
    basic.showString("Q")
})
input.onButtonPressed(Button.A, function () {
    if (meester) {
        vraagOpen = true
        radio.sendNumber(0)
        basic.showString("?")
    } else {
        radio.sendString(mijnNaam)
        basic.showIcon(IconNames.SmallDiamond)
    }
})
radio.onReceivedString(function (receivedString) {
    if (meester && vraagOpen) {
        vraagOpen = false
        radio.sendValue(receivedString, 1)
        music.play(music.builtInPlayableMelody(Melodies.PowerUp), music.PlaybackMode.InBackground)
        winnaar = receivedString
    }
})
radio.onReceivedValue(function (name, value) {
    if (name == mijnNaam) {
        basic.showIcon(IconNames.Happy)
    } else {
        basic.showIcon(IconNames.Sad)
    }
})
basic.forever(function () {
    if (winnaar != "") {
        basic.showString(winnaar)
        winnaar = ""
    }
})
```

## Scherm leeg

Sleep ``||radio:wanneer de radio ontvangt ontvangenNummer||`` naar het werkveld. Sleep ``||basic:Wis scherm||`` erin. Je vindt hem onder ``||basic:Basis||`` bij **...meer**.

```blocks
radio.setGroup(21)
let mijnNaam = "SAM"
let meester = false
let vraagOpen = false
let winnaar = ""
input.onButtonPressed(Button.AB, function () {
    meester = true
    basic.showString("Q")
})
input.onButtonPressed(Button.A, function () {
    if (meester) {
        vraagOpen = true
        radio.sendNumber(0)
        basic.showString("?")
    } else {
        radio.sendString(mijnNaam)
        basic.showIcon(IconNames.SmallDiamond)
    }
})
radio.onReceivedString(function (receivedString) {
    if (meester && vraagOpen) {
        vraagOpen = false
        radio.sendValue(receivedString, 1)
        music.play(music.builtInPlayableMelody(Melodies.PowerUp), music.PlaybackMode.InBackground)
        winnaar = receivedString
    }
})
radio.onReceivedValue(function (name, value) {
    if (name == mijnNaam) {
        basic.showIcon(IconNames.Happy)
    } else {
        basic.showIcon(IconNames.Sad)
    }
})
radio.onReceivedNumber(function (receivedNumber) {
    basic.clearScreen()
})
basic.forever(function () {
    if (winnaar != "") {
        basic.showString(winnaar)
        winnaar = ""
    }
})
```

## Probeer het

Klik bij de **bovenste** op **A+B** en dan op **A**. Klik bij de **onderste** op **A**.

- De quizmaster laat **SAM** zien.
- De onderste krijgt een **blij** gezicht: hij was de eerste!
- Klik bij de bovenste weer op **A**. Wordt het scherm van de onderste leeg?

Op het scherm zijn er maar twee micro:bits. Het **verdrietige** gezicht zie je pas met twee spelers of meer, op echte micro:bits.

## 🧩 Nu: De echte quiz @showdialog

**Wat:** Je zet het programma op alle micro:bits. Elke speler krijgt zijn **eigen naam**.

**Nodig:** Twee of meer micro:bits met een batterijpakje, en een paar quizvragen.

## Op je echte micro:bits

Sluit de eerste micro:bit aan met de **USB-kabel**. Verander **SAM** in de naam van de speler. Klik op ``|Downloaden|``.

Doe dat met **elke** micro:bit, steeds met een **andere naam**. De quizmaster mag elke naam hebben.

![De paarse knop Downloaden linksonder](https://uitvindlab.nl/microbit/img/downloaden.png)

**Let op:** zet op alle micro:bits **dezelfde radiogroep**.

## Kies de quizmaster

Geef alle micro:bits stroom met het batterijpakje. Druk bij **één** micro:bit op **A+B**. Zie je de **Q**? Dat is de quizmaster.

**Tip:** Druk A en B precies tegelijk in, en laat ze samen los.

## 💡 Met drie of meer @showdialog

Hoe meer spelers, hoe spannender! Zo speel je:

- De quizmaster leest een vraag voor en drukt op **A**. Het **?** verschijnt.
- Weet je het? Druk kort op **A** en laat meteen los! Wie het eerst is, staat op het scherm van de quizmaster.
- Quizmaster: wacht tot de naam helemaal voorbij is. Open pas dan de volgende vraag.
- Alleen de winnaar ziet een **blij** gezicht. De rest ziet een **verdrietig** gezicht.
- Zegt de winnaar het goede antwoord? Dan krijgt hij een punt. Houd de punten bij op papier.

Ziet de winnaar geen blij gezicht? Dan is dat bericht kwijtgeraakt. De naam op het scherm van de quizmaster telt.

## Speel de quiz!

Ga in een kring zitten, met de quizmaster in het midden. Ver weg hoeft niet: de radio komt makkelijk door de kamer.

Bedenk samen tien vragen. Wie heeft de meeste punten? 🏆

## Klaar! @showdialog

Goed gedaan! Je hebt een echt **quiznetwerk** gemaakt. Je weet nu wat **uitzenden** is, wat een **protocol** is, en hoe een bericht met een **naam** erop alleen bij de goede speler aankomt. 🌟

🔑 **Geheime code: ZOEMER**. Typ hem op de lessenpagina bij deze les. Dan krijgt de les een vinkje en verdien je badges!

**Uitdagingen:**

1. Laat de winnaar ook een **geluidje** horen, op een V2.
2. Laat de quizmaster met knop **B** nog een keer de naam van de winnaar zien. Tip: bewaar ``||variables:ontvangenTekenreeks||`` in een nieuwe variabele.
3. Lastig: laat de quizmaster de **punten** tellen. Met knop B krijgt de winnaar een punt. Stuur het aantal punten mee met ``||radio:Radio verzend waarde||``, in plaats van de 1.
