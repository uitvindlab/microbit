# Les 74: Kompas

## Welkom! @showdialog

Ontdekkingsreizigers, piraten en wandelaars gebruiken een **kompas**. Dan verdwalen ze niet. 🧭

Jij maakt een kompas met een **pijl** die altijd naar het **noorden** wijst. Hoe je ook draait! Daarna maak je een **speurtocht** voor iemand anders.

**Wat heb je nodig?** Je micro:bit, de USB-kabel, het batterijpakje, een papiertje, een potlood en een klein "schatje" om te verstoppen.

![Een windroos met noord, noordoost, oost, zuidoost, zuid, zuidwest, west en noordwest, met hun graden](https://uitvindlab.nl/microbit/img/kompas-windroos.png)

## 💡 De aarde is een magneet @showdialog

Diep in de aarde zit heel veel heet, vloeibaar **ijzer**. Dat maakt van de hele aarde een reusachtige **magneet**. 🌍

Een gewoon kompas heeft een naaldje dat zelf een klein magneetje is. Dat naaldje draait altijd mee met de magneet van de aarde: één kant wijst naar het **noorden**.

In de micro:bit zit een **magneetmeter**: een chipje dat voelt waar de magneet van de aarde naartoe trekt. Zo weet hij waar het noorden is.

## 💡 Graden @showdialog

Een rondje is **360 graden** (°). Het blok ``||input:kompasrichting (°)||`` zegt naar welke kant de **bovenkant** van de micro:bit wijst (de kant met het logo).

- **0** is noord
- **90** is oost
- **180** is zuid
- **270** is west

![Een windroos met noord, noordoost, oost, zuidoost, zuid, zuidwest, west en noordwest, met hun graden](https://uitvindlab.nl/microbit/img/kompas-windroos.png)

**Wat:** Je laat de kompasrichting op het scherm zien.

**Waarom:** Zo zie je eerst welke getallen het kompas geeft.

## Een getal laten zien

Sleep ``||basic:toon nummer||`` in ``||basic:de hele tijd||``.

```blocks
basic.forever(function () {
    basic.showNumber(0)
})
```

## De richting meten

Klik op ``||input:Invoer||`` en sleep ``||input:kompasrichting (°)||`` op de **0**.

```blocks
basic.forever(function () {
    basic.showNumber(input.compassHeading())
})
```

**Wat doet dit blokje?** Het meet naar welke kant de micro:bit wijst, van **0** tot **359**.

## Probeer het

Linksboven op de micro:bit op het scherm staat nu **90°**, en het **logo** is een pijltje geworden. Sleep het logo-pijltje rond. Verandert het getal op de lampjes mee? 🧭

## 🧩 Nu: Het kompas ijken @showdialog

**Wat:** Je zet het programma op je echte micro:bit en **ijkt** het kompas.

**Waarom:** Het kompas moet eerst leren hoe de magneet van de aarde er bij jou uitziet.

## Op je echte micro:bit

Sluit je micro:bit aan met de **USB-kabel** en klik op ``|Downloaden|``.

![De paarse knop Downloaden linksonder](https://uitvindlab.nl/microbit/img/downloaden.png)

## 💡 Wat is ijken? @showdialog

Na het downloaden zegt de micro:bit iets als **TILT TO FILL SCREEN**. Dat is Engels voor: _kantel om het scherm te vullen_.

Kantel de micro:bit langzaam alle kanten op. Bij elke kant gaat er een lampje aan. Zijn **alle 25** lampjes aan? Dan is hij klaar. Dat heet **ijken**. 🎯

Waarom? De micro:bit zelf, de batterij en de tafel hebben ook een beetje magnetisme. Door te kantelen leert het kompas wat **van hem zelf** is, en wat van de **aarde**.

## IJken

Kantel de micro:bit tot **alle** lampjes aan zijn. Zie je een smiley? Dan is het gelukt en verschijnt het getal.

## 💡 Goed meten @showdialog

Het kompas is heel **gevoelig**. Andere magneten trekken ook aan hem, en dan wijst hij de verkeerde kant op.

- Houd de micro:bit **plat**, met het scherm naar boven.
- Blijf weg bij **magneten**, een **laptop**, luidsprekers en grote stukken **metaal**, zoals een metalen tafel of de radiator.
- Leg ook nooit een magneet bij een telefoon of bankpas. 🧲

## Draai rond

Houd de micro:bit **plat** voor je. Draai jezelf langzaam een rondje. Verandert het getal?

Kijk welke kant je op kijkt als het getal bijna **0** is. Dat is het **noorden**!

## 💡 Een pijl naar het noorden @showdialog

Een getal is lastig. Een **pijl** is veel handiger! De micro:bit heeft **8 pijlen**: noord, noordoost, oost, zuidoost, zuid, zuidwest, west en noordwest.

Die 8 pijlen verdelen het rondje van 360 graden in 8 stukken, net als een **pizza** in 8 punten. Eén punt is 360 ÷ 8 = **45 graden**. 🍕

De pijlen hebben een nummer: **0** is noord, **1** noordoost, **2** oost, ... tot **7** noordwest.

Draai jij naar rechts, dan moet de pijl naar **links** draaien, zodat hij naar het noorden blijft wijzen. Daarom reken je: **360 min de kompasrichting**, gedeeld door 45.

**Wat:** Je rekent uit welke pijl je moet laten zien, en bewaart dat in een doosje.

**Waarom:** Dan wijst je pijl altijd naar het noorden.

## Het getal weg

Sleep ``||basic:toon nummer||`` (met alles erin) naar de **prullenbak**.

```blocks
basic.forever(function () {
})
```

## Maak een variabele

Klik op ``||variables:Variabelen||`` en dan op **Maak een variabele...** Noem hem **pijl** en klik op **Ok**.

```blocks
let pijl = 0
basic.forever(function () {
})
```

## Stel pijl in

Sleep ``||variables:stel pijl in op 0||`` in ``||basic:de hele tijd||``.

```blocks
let pijl = 0
basic.forever(function () {
    pijl = 0
})
```

## Afronden

Klik op ``||math:Rekenen||`` en sleep ``||math:afronden||`` op de **0**.

```blocks
let pijl = 0
basic.forever(function () {
    pijl = Math.round(0)
})
```

**Wat doet dit blokje?** Het maakt van een kommagetal een **heel** getal. **2,3** wordt **2**, en **2,7** wordt **3**. Een pijl met nummer 2,3 bestaat namelijk niet!

## Delen

Sleep ``||math:0 / 0||`` (delen) op de **0** in ``||math:afronden||``. Typ **45** op de **tweede** 0.

```blocks
let pijl = 0
basic.forever(function () {
    pijl = Math.round(0 / 45)
})
```

## Min

Sleep ``||math:0 - 0||`` op de **eerste** 0 van het deel-blok. Typ **360** op de eerste 0.

```blocks
let pijl = 0
basic.forever(function () {
    pijl = Math.round((360 - 0) / 45)
})
```

## De kompasrichting

Klik op ``||input:Invoer||`` en sleep ``||input:kompasrichting (°)||`` op de **0** achter het minteken.

```blocks
let pijl = 0
basic.forever(function () {
    pijl = Math.round((360 - input.compassHeading()) / 45)
})
```

**Wat staat er nu?** Kijk je naar het oosten (90)? Dan is het (360 - 90) ÷ 45 = **6**. Pijl 6 is **west**: naar links. En als je naar het oosten kijkt, is het noorden echt aan je linkerkant!

## 🧩 Nu: De pijl laten zien @showdialog

**Wat:** Je laat de pijl met het nummer uit het doosje zien.

**Waarom:** Dan zie je in één oogopslag waar het noorden is.

## Toon een pijl

Klik op ``||basic:Basis||`` en dan op **...meer**. Sleep ``||basic:toon pijl||`` onder ``||variables:stel pijl in op||``.

```blocks
let pijl = 0
basic.forever(function () {
    pijl = Math.round((360 - input.compassHeading()) / 45)
    basic.showArrow(ArrowNames.North)
})
```

## 💡 Rest van @showdialog

Kijk je precies naar het noorden (0)? Dan reken je 360 ÷ 45 = **8**. Maar pijl 8 bestaat niet: ze gaan van 0 tot 7!

Denk aan een **klok**. Na 12 uur begint hij weer bij 1. Zo moet de pijl na 7 weer bij **0** beginnen.

Daarvoor is ``||math:rest van||``. Verdeel 8 snoepjes over 8 kinderen: iedereen krijgt er een en er blijven er **0** over. De **rest** van 8 ÷ 8 is dus **0**. En de rest van 6 ÷ 8? Dan kan niemand een hele ronde krijgen: de rest is gewoon **6**.

## Rest van

Klik op ``||math:Rekenen||`` en sleep ``||math:rest van 0 ÷ 1||`` op **Noord** in ``||basic:toon pijl||``.

```blocks
let pijl = 0
basic.forever(function () {
    pijl = Math.round((360 - input.compassHeading()) / 45)
    basic.showArrow(0 % 1)
})
```

## Pijl erin

Sleep het ronde blokje ``||variables:pijl||`` op de **0**. Typ **8** op de **1**.

```blocks
let pijl = 0
basic.forever(function () {
    pijl = Math.round((360 - input.compassHeading()) / 45)
    basic.showArrow(pijl % 8)
})
```

**Wat staat er nu?** _Toon de pijl met het nummer: rest van pijl ÷ 8._ Zo is het nummer altijd 0 tot 7.

## Probeer het

Sleep het logo-pijltje op de micro:bit op het scherm langzaam rond. Draait de pijl op de lampjes de **andere** kant op?

Draai terug tot er **90°** (oost) staat. Wijst de pijl dan naar **links**? 🧭

## Opnieuw ijken

Klik op ``||input:Invoer||`` en sleep ``||input:wanneer knop A wordt ingedrukt||`` naar het werkveld. Kies **A+B**. Sleep er ``||input:ijk kompas||`` in (bij **...meer**).

```blocks
let pijl = 0
input.onButtonPressed(Button.AB, function () {
    input.calibrateCompass()
})
basic.forever(function () {
    pijl = Math.round((360 - input.compassHeading()) / 45)
    basic.showArrow(pijl % 8)
})
```

**Waarom?** Wijst je kompas raar? Druk dan op A en B tegelijk en ijk hem **opnieuw**.

## 🧩 Nu: Op pad met je kompas @showdialog

**Wat:** Je zet het kompas op je micro:bit en gaat ermee door het huis.

**Waarom:** Nu kun je echt de weg vinden!

**Nodig:** Het **batterijpakje**.

## Download je kompas

Klik op ``|Downloaden|``. Haal de kabel eruit en sluit het **batterijpakje** aan. Moet je weer kantelen? Doe dat tot alle lampjes aan zijn.

## Zoek het noorden

Houd de micro:bit **plat**. Draai je om tot de pijl **recht naar voren** wijst, naar het logo. Nu kijk je naar het **noorden**!

Draai een rondje. Blijft de pijl steeds dezelfde kant op wijzen, naar hetzelfde raam of dezelfde muur? 🎉

## 💡 Lopen met de pijl @showdialog

Je pijl wijst altijd naar het noorden. Daarmee kun je ook de andere kanten vinden:

- Pijl wijst naar **voren**: je loopt naar het **noorden**
- Pijl wijst naar **links**: je loopt naar het **oosten**
- Pijl wijst naar **achteren**: je loopt naar het **zuiden**
- Pijl wijst naar **rechts**: je loopt naar het **westen**

Snap je het? Kijk je naar het oosten, dan ligt het noorden aan je linkerhand.

## Maak een speurtocht

Verstop een **schatje** in huis of in de tuin. Begin bij de voordeur, en schrijf op een papiertje hoe je er komt. Bijvoorbeeld:

_10 stappen naar het **oosten**. 5 stappen naar het **noorden**. 3 stappen naar het **westen**._

## Laat iemand zoeken

Geef de micro:bit en het papiertje aan iemand anders. Kan die met jouw kompas de schat vinden? 🏴‍☠️

Lukt het niet? Kijk samen: wijst de pijl ergens de verkeerde kant op? Misschien staat er een **laptop** of **magneet** in de buurt.

## Klaar! @showdialog

Goed gedaan, ontdekkingsreiziger! Je hebt een **kompas** gemaakt dat altijd het noorden vindt. Nu verdwaal je nooit meer. 🌟

🔑 **Geheime code: WINDROOS**. Typ hem op de lessenpagina bij deze les. Dan krijgt de les een vinkje en verdien je badges!

**Uitdagingen:**

1. Laat de micro:bit een **piepje** geven als je naar het noorden kijkt. Gebruik ``||logic:als||`` met ``||logic:0 < 0||``: is de ``||input:kompasrichting (°)||`` kleiner dan **10**?
2. Maak een speurtocht met **schuine** richtingen, zoals noordoost. Hoe wijst de pijl dan?
3. Lastig: laat de micro:bit met knop **A** de letter van jouw richting zien: **N**, **O**, **Z** of **W**. Gebruik ``||input:kompasrichting (°)||`` en een paar ``||logic:als||``-blokken.
