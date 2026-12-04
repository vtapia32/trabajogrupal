(function () {
  'use strict';

  // =========================================================================
  // 1. COMPLETE VERIFIED DATASET (1956–2025 · France Football)
  // =========================================================================
  const WINNERS = [
    {y:1956,p:"Stanley Matthews",c:"Blackpool",oc:"",n:"Inglaterra",r:"Delantero",ucl:0,liga:0,sel:0,ln:"",sd:"",top3:["2.º Alfredo Di Stefano (Real Madrid)","3.º Raymond Kopa (Stade de Reims)"]},
    {y:1957,p:"Alfredo Di Stefano",c:"Real Madrid",oc:"",n:"España",r:"Delantero",ucl:1,liga:1,sel:0,ln:"La Liga (Real Madrid)",sd:"",top3:["2.º Billy Wright (Wolverhampton)","3.º Raymond Kopa (Real Madrid)"]},
    {y:1958,p:"Raymond Kopa",c:"Real Madrid",oc:"",n:"Francia",r:"Delantero",ucl:1,liga:1,sel:0,ln:"La Liga (Real Madrid)",sd:"Mundial 1958: Participó (Francia)",top3:["2.º Helmut Rahn (Rot-Weiss Essen)","3.º Just Fontaine (Stade de Reims)"]},
    {y:1959,p:"Alfredo Di Stefano",c:"Real Madrid",oc:"",n:"España",r:"Delantero",ucl:1,liga:0,sel:0,ln:"",sd:"",top3:["2.º Raymond Kopa (Real Madrid)","3.º John Charles (Juventus)"]},
    {y:1960,p:"Luis Suárez",c:"Barcelona",oc:"",n:"España",r:"Delantero",ucl:0,liga:1,sel:0,ln:"La Liga (Barcelona)",sd:"Euro 1960: Participó (España)",top3:["2.º Ferenc Puskas (Real Madrid)","3.º Uwe Seeler (Hamburgo)"]},
    {y:1961,p:"Omar Sívori",c:"Juventus",oc:"",n:"Italia",r:"Delantero",ucl:0,liga:1,sel:0,ln:"Serie A (Juventus)",sd:"",top3:["2.º Luis Suárez (Barcelona)","3.º Johnny Haynes (Fulham)"]},
    {y:1962,p:"Josef Masopust",c:"Dukla Praga",oc:"",n:"Checoslovaquia",r:"Mediocampista",ucl:0,liga:1,sel:0,ln:"1. Liga Checoslovaquia",sd:"Mundial 1962: Subcampeón (Checoslovaquia)",top3:["2.º Eusebio (Benfica)","3.º Karl-Heinz Schnellinger (Köln)"]},
    {y:1963,p:"Lev Yashin",c:"Dinamo Moscú",oc:"",n:"Unión Soviética",r:"Arquero",ucl:0,liga:1,sel:0,ln:"Primera División URSS",sd:"",top3:["2.º Gianni Rivera (AC Milan)","3.º Jimmy Greaves (Tottenham Hotspur)"]},
    {y:1964,p:"Denis Law",c:"Manchester United",oc:"",n:"Escocia",r:"Delantero",ucl:0,liga:0,sel:0,ln:"",sd:"Euro 1964: No clasificó",top3:["2.º Luis Suárez (Inter de Milán)","3.º Amancio Amaro (Real Madrid)"]},
    {y:1965,p:"Eusébio",c:"Benfica",oc:"",n:"Portugal",r:"Delantero",ucl:0,liga:1,sel:0,ln:"Primeira Liga (Benfica)",sd:"",top3:["2.º Giacinto Facchetti (Inter de Milán)","3.º Luis Suárez (Inter de Milán)"]},
    {y:1966,p:"Bobby Charlton",c:"Manchester United",oc:"",n:"Inglaterra",r:"Delantero",ucl:0,liga:0,sel:1,ln:"",sd:"Mundial 1966: Campeón (Inglaterra)",top3:["2.º Eusébio (Benfica)","3.º Franz Beckenbauer (Bayern Múnich)"]},
    {y:1967,p:"Flórián Albert",c:"Ferencváros",oc:"",n:"Hungría",r:"Delantero",ucl:0,liga:1,sel:0,ln:"NB I Hungría",sd:"",top3:["2.º Bobby Charlton (Manchester United)","3.º Jimmy Johnstone (Celtic)"]},
    {y:1968,p:"George Best",c:"Manchester United",oc:"",n:"Irlanda del Norte",r:"Delantero",ucl:1,liga:0,sel:0,ln:"",sd:"Euro 1968: No clasificó",top3:["2.º Bobby Charlton (Manchester United)","3.º Dragan Džajić (Estrella Roja)"]},
    {y:1969,p:"Gianni Rivera",c:"AC Milan",oc:"",n:"Italia",r:"Mediocampista",ucl:1,liga:0,sel:0,ln:"",sd:"",top3:["2.º Luigi Riva (Cagliari)","3.º Gerd Müller (Bayern Múnich)"]},
    {y:1970,p:"Gerd Müller",c:"Bayern Múnich",oc:"",n:"Alemania",r:"Delantero",ucl:0,liga:0,sel:0,ln:"",sd:"Mundial 1970: Tercer lugar (Alemania)",top3:["2.º Bobby Moore (West Ham United)","3.º Luigi Riva (Cagliari)"]},
    {y:1971,p:"Johan Cruyff",c:"Ajax",oc:"",n:"Países Bajos",r:"Mediocampista",ucl:1,liga:0,sel:0,ln:"",sd:"",top3:["2.º Sandro Mazzola (Inter de Milán)","3.º George Best (Manchester United)"]},
    {y:1972,p:"Franz Beckenbauer",c:"Bayern Múnich",oc:"",n:"Alemania",r:"Defensor",ucl:0,liga:1,sel:1,ln:"Bundesliga (Bayern Múnich)",sd:"Euro 1972: Campeón (Alemania)",top3:["2.º Gerd Müller (Bayern Múnich)","3.º Günter Netzer (Borussia Mönchengladbach)"]},
    {y:1973,p:"Johan Cruyff",c:"Ajax",oc:"Barcelona",n:"Países Bajos",r:"Mediocampista",ucl:1,liga:1,sel:0,ln:"Eredivisie (Ajax)",sd:"",top3:["2.º Dino Zoff (Juventus)","3.º Gerd Müller (Bayern Múnich)"]},
    {y:1974,p:"Johan Cruyff",c:"Barcelona",oc:"",n:"Países Bajos",r:"Mediocampista",ucl:0,liga:1,sel:0,ln:"La Liga (Barcelona)",sd:"Mundial 1974: Subcampeón (Países Bajos)",top3:["2.º Franz Beckenbauer (Bayern Múnich)","3.º Kazimierz Deyna (Legia Varsovia)"]},
    {y:1975,p:"Oleg Blojín",c:"Dynamo Kiev",oc:"",n:"Unión Soviética",r:"Delantero",ucl:0,liga:1,sel:0,ln:"Primera División URSS",sd:"",top3:["2.º Franz Beckenbauer (Bayern Múnich)","3.º Johan Cruyff (Barcelona)"]},
    {y:1976,p:"Franz Beckenbauer",c:"Bayern Múnich",oc:"",n:"Alemania",r:"Defensor",ucl:1,liga:0,sel:0,ln:"",sd:"Euro 1976: Subcampeón (Alemania)",top3:["2.º Rob Rensenbrink (Anderlecht)","3.º Ivo Viktor (Dukla Praga)"]},
    {y:1977,p:"Allan Simonsen",c:"Borussia Mönchengladbach",oc:"",n:"Dinamarca",r:"Delantero",ucl:0,liga:1,sel:0,ln:"Bundesliga",sd:"",top3:["2.º Kevin Keegan (Liverpool / Hamburgo)","3.º Michel Platini (Nancy)"]},
    {y:1978,p:"Kevin Keegan",c:"Hamburgo",oc:"",n:"Inglaterra",r:"Delantero",ucl:0,liga:0,sel:0,ln:"",sd:"Mundial 1978: No clasificó",top3:["2.º Hans Krankl (Rapid Viena)","3.º Rob Rensenbrink (Anderlecht)"]},
    {y:1979,p:"Kevin Keegan",c:"Hamburgo",oc:"",n:"Inglaterra",r:"Delantero",ucl:0,liga:1,sel:0,ln:"Bundesliga (Hamburgo)",sd:"",top3:["2.º Karl-Heinz Rummenigge (Bayern Múnich)","3.º Ruud Krol (Ajax)"]},
    {y:1980,p:"Karl-Heinz Rummenigge",c:"Bayern Múnich",oc:"",n:"Alemania",r:"Delantero",ucl:0,liga:0,sel:1,ln:"",sd:"Euro 1980: Campeón (Alemania)",top3:["2.º Bernd Schuster (Köln)","3.º Michel Platini (Saint-Étienne)"]},
    {y:1981,p:"Karl-Heinz Rummenigge",c:"Bayern Múnich",oc:"",n:"Alemania",r:"Delantero",ucl:0,liga:1,sel:0,ln:"Bundesliga (Bayern Múnich)",sd:"",top3:["2.º Paul Breitner (Bayern Múnich)","3.º Bernd Schuster (Barcelona)"]},
    {y:1982,p:"Paolo Rossi",c:"Juventus",oc:"",n:"Italia",r:"Delantero",ucl:0,liga:1,sel:1,ln:"Serie A (Juventus)",sd:"Mundial 1982: Campeón (Italia)",top3:["2.º Alain Giresse (Girondins de Burdeos)","3.º Zbigniew Boniek (Widzew Łódź)"]},
    {y:1983,p:"Michel Platini",c:"Juventus",oc:"",n:"Francia",r:"Mediocampista",ucl:0,liga:0,sel:0,ln:"",sd:"",top3:["2.º Kenny Dalglish (Liverpool)","3.º Allan Simonsen (Vejle / Charlton)"]},
    {y:1984,p:"Michel Platini",c:"Juventus",oc:"",n:"Francia",r:"Mediocampista",ucl:0,liga:1,sel:1,ln:"Serie A (Juventus)",sd:"Euro 1984: Campeón (Francia)",top3:["2.º Jean Tigana (Girondins de Burdeos)","3.º Preben Elkjær (Lokeren)"]},
    {y:1985,p:"Michel Platini",c:"Juventus",oc:"",n:"Francia",r:"Mediocampista",ucl:1,liga:0,sel:1,ln:"",sd:"Copa Artemio Franchi 1985: Campeón (Francia)",top3:["2.º Preben Elkjær (Hellas Verona)","3.º Bernd Schuster (Barcelona)"]},
    {y:1986,p:"Igor Belanov",c:"Dynamo Kiev",oc:"",n:"Unión Soviética",r:"Delantero",ucl:0,liga:0,sel:0,ln:"",sd:"Mundial 1986: Octavos de final (URSS)",top3:["2.º Gary Lineker (Everton / Barcelona)","3.º Emilio Butragueño (Real Madrid)"]},
    {y:1987,p:"Ruud Gullit",c:"PSV Eindhoven",oc:"AC Milan",n:"Países Bajos",r:"Mediocampista",ucl:0,liga:1,sel:0,ln:"Eredivisie (PSV Eindhoven)",sd:"",top3:["2.º Paulo Futre (Porto / Atlético)","3.º Emilio Butragueño (Real Madrid)"]},
    {y:1988,p:"Marco van Basten",c:"AC Milan",oc:"",n:"Países Bajos",r:"Delantero",ucl:0,liga:0,sel:1,ln:"",sd:"Euro 1988: Campeón (Países Bajos)",top3:["2.º Ruud Gullit (AC Milan)","3.º Frank Rijkaard (Real Zaragoza / AC Milan)"]},
    {y:1989,p:"Marco van Basten",c:"AC Milan",oc:"",n:"Países Bajos",r:"Delantero",ucl:1,liga:0,sel:0,ln:"",sd:"",top3:["2.º Franco Baresi (AC Milan)","3.º Frank Rijkaard (AC Milan)"]},
    {y:1990,p:"Lothar Matthäus",c:"Inter de Milán",oc:"",n:"Alemania",r:"Mediocampista",ucl:0,liga:0,sel:1,ln:"",sd:"Mundial 1990: Campeón (Alemania)",top3:["2.º Salvatore Schillaci (Juventus)","3.º Andreas Brehme (Inter de Milán)"]},
    {y:1991,p:"Jean-Pierre Papin",c:"Olympique de Marsella",oc:"",n:"Francia",r:"Delantero",ucl:0,liga:1,sel:0,ln:"Ligue 1 (Marsella)",sd:"",top3:["2.º Dejan Savićević / Darko Pančev (Estrella Roja)","3.º Lothar Matthäus (Inter de Milán)"]},
    {y:1992,p:"Marco van Basten",c:"AC Milan",oc:"",n:"Países Bajos",r:"Delantero",ucl:0,liga:1,sel:0,ln:"Serie A (AC Milan)",sd:"Euro 1992: Semifinal (Países Bajos)",top3:["2.º Hristo Stoichkov (Barcelona)","3.º Dennis Bergkamp (Ajax)"]},
    {y:1993,p:"Roberto Baggio",c:"Juventus",oc:"",n:"Italia",r:"Delantero",ucl:0,liga:0,sel:0,ln:"",sd:"",top3:["2.º Dennis Bergkamp (Ajax / Inter)","3.º Éric Cantona (Manchester United)"]},
    {y:1994,p:"Hristo Stoichkov",c:"Barcelona",oc:"",n:"Bulgaria",r:"Delantero",ucl:0,liga:1,sel:0,ln:"La Liga (Barcelona)",sd:"Mundial 1994: Cuarto lugar (Bulgaria)",top3:["2.º Roberto Baggio (Juventus)","3.º Paolo Maldini (AC Milan)"]},
    {y:1995,p:"George Weah",c:"Paris Saint-Germain",oc:"AC Milan",n:"Liberia",r:"Delantero",ucl:0,liga:0,sel:0,ln:"",sd:"",top3:["2.º Jürgen Klinsmann (Tottenham / Bayern)","3.º Jari Litmanen (Ajax)"]},
    {y:1996,p:"Matthias Sammer",c:"Borussia Dortmund",oc:"",n:"Alemania",r:"Defensor",ucl:0,liga:1,sel:1,ln:"Bundesliga (Borussia Dortmund)",sd:"Euro 1996: Campeón (Alemania)",top3:["2.º Ronaldo (PSV / Barcelona)","3.º Alan Shearer (Blackburn / Newcastle)"]},
    {y:1997,p:"Ronaldo",c:"Barcelona",oc:"Inter de Milán",n:"Brasil",r:"Delantero",ucl:0,liga:0,sel:1,ln:"",sd:"Copa América y Confederaciones 1997: Campeón (Brasil)",top3:["2.º Predrag Mijatović (Real Madrid)","3.º Zinedine Zidane (Juventus)"]},
    {y:1998,p:"Zinedine Zidane",c:"Juventus",oc:"",n:"Francia",r:"Mediocampista",ucl:0,liga:1,sel:1,ln:"Serie A (Juventus)",sd:"Mundial 1998: Campeón (Francia)",top3:["2.º Davor Šuker (Real Madrid)","3.º Ronaldo (Inter de Milán)"]},
    {y:1999,p:"Rivaldo",c:"Barcelona",oc:"",n:"Brasil",r:"Delantero",ucl:0,liga:1,sel:1,ln:"La Liga (Barcelona)",sd:"Copa América 1999: Campeón (Brasil)",top3:["2.º David Beckham (Manchester United)","3.º Andriy Shevchenko (Dynamo Kiev / AC Milan)"]},
    {y:2000,p:"Luís Figo",c:"Real Madrid",oc:"Barcelona",n:"Portugal",r:"Mediocampista",ucl:0,liga:1,sel:0,ln:"La Liga",sd:"Euro 2000: Semifinal (Portugal)",top3:["2.º Zinedine Zidane (Juventus)","3.º Andriy Shevchenko (AC Milan)"]},
    {y:2001,p:"Michael Owen",c:"Liverpool",oc:"",n:"Inglaterra",r:"Delantero",ucl:0,liga:0,sel:0,ln:"",sd:"Copa UEFA 2001 (sin Champions)",top3:["2.º Raúl González (Real Madrid)","3.º Oliver Kahn (Bayern Múnich)"]},
    {y:2002,p:"Ronaldo Nazário",c:"Real Madrid",oc:"Inter de Milán",n:"Brasil",r:"Delantero",ucl:0,liga:0,sel:1,ln:"",sd:"Mundial 2002: Campeón (Brasil)",top3:["2.º Oliver Kahn (Bayern Múnich)","3.º Zinedine Zidane (Real Madrid)"]},
    {y:2003,p:"Pavel Nedvěd",c:"Juventus",oc:"",n:"República Checa",r:"Mediocampista",ucl:0,liga:1,sel:0,ln:"Serie A",sd:"",top3:["2.º Thierry Henry (Arsenal)","3.º Paolo Maldini (AC Milan)"]},
    {y:2004,p:"Andriy Shevchenko",c:"AC Milan",oc:"",n:"Ucrania",r:"Delantero",ucl:0,liga:1,sel:0,ln:"Serie A",sd:"Euro 2004: No clasificó",top3:["2.º Deco (Barcelona / Porto)","3.º Ronaldinho (Barcelona)"]},
    {y:2005,p:"Ronaldinho",c:"Barcelona",oc:"",n:"Brasil",r:"Delantero",ucl:0,liga:1,sel:1,ln:"La Liga",sd:"Copa Confederaciones 2005: Campeón",top3:["2.º Frank Lampard (Chelsea)","3.º Steven Gerrard (Liverpool)"]},
    {y:2006,p:"Fabio Cannavaro",c:"Real Madrid",oc:"Juventus",n:"Italia",r:"Defensor",ucl:0,liga:1,sel:1,ln:"Serie A (despojado)",sd:"Mundial 2006: Campeón (Italia)",top3:["2.º Gianluigi Buffon (Juventus)","3.º Thierry Henry (Arsenal)"]},
    {y:2007,p:"Kaká",c:"AC Milan",oc:"",n:"Brasil",r:"Mediocampista",ucl:1,liga:0,sel:0,ln:"",sd:"Copa América 2007: No asistió",top3:["2.º Cristiano Ronaldo (Manchester United)","3.º Lionel Messi (Barcelona)"]},
    {y:2008,p:"Cristiano Ronaldo",c:"Manchester United",oc:"",n:"Portugal",r:"Delantero",ucl:1,liga:1,sel:0,ln:"Premier League",sd:"Euro 2008: Cuartos de final (Portugal)",top3:["2.º Lionel Messi (Barcelona)","3.º Fernando Torres (Liverpool)"]},
    {y:2009,p:"Lionel Messi",c:"Barcelona",oc:"",n:"Argentina",r:"Delantero",ucl:1,liga:1,sel:0,ln:"La Liga",sd:"",top3:["2.º Cristiano Ronaldo (Real Madrid)","3.º Xavi Hernández (Barcelona)"]},
    {y:2010,p:"Lionel Messi",c:"Barcelona",oc:"",n:"Argentina",r:"Delantero",ucl:0,liga:1,sel:0,ln:"La Liga",sd:"Mundial 2010: Cuartos de final (Argentina)",top3:["2.º Andrés Iniesta (Barcelona)","3.º Xavi Hernández (Barcelona)"]},
    {y:2011,p:"Lionel Messi",c:"Barcelona",oc:"",n:"Argentina",r:"Delantero",ucl:1,liga:1,sel:0,ln:"La Liga",sd:"Copa América 2011: Cuartos de final (Argentina)",top3:["2.º Cristiano Ronaldo (Real Madrid)","3.º Xavi Hernández (Barcelona)"]},
    {y:2012,p:"Lionel Messi",c:"Barcelona",oc:"",n:"Argentina",r:"Delantero",ucl:0,liga:0,sel:0,ln:"",sd:"91 goles en el año calendario",top3:["2.º Cristiano Ronaldo (Real Madrid)","3.º Andrés Iniesta (Barcelona)"]},
    {y:2013,p:"Cristiano Ronaldo",c:"Real Madrid",oc:"",n:"Portugal",r:"Delantero",ucl:0,liga:0,sel:0,ln:"",sd:"69 goles en el año calendario",top3:["2.º Lionel Messi (Barcelona)","3.º Franck Ribéry (Bayern Múnich)"]},
    {y:2014,p:"Cristiano Ronaldo",c:"Real Madrid",oc:"",n:"Portugal",r:"Delantero",ucl:1,liga:0,sel:0,ln:"",sd:"Mundial 2014: Fase de grupos (Portugal)",top3:["2.º Lionel Messi (Barcelona)","3.º Manuel Neuer (Bayern Múnich)"]},
    {y:2015,p:"Lionel Messi",c:"Barcelona",oc:"",n:"Argentina",r:"Delantero",ucl:1,liga:1,sel:0,ln:"La Liga",sd:"Copa América 2015: Subcampeón (Argentina)",top3:["2.º Cristiano Ronaldo (Real Madrid)","3.º Neymar Jr. (Barcelona)"]},
    {y:2016,p:"Cristiano Ronaldo",c:"Real Madrid",oc:"",n:"Portugal",r:"Delantero",ucl:1,liga:0,sel:1,ln:"",sd:"Euro 2016: Campeón (Portugal)",top3:["2.º Lionel Messi (Barcelona)","3.º Antoine Griezmann (Atlético de Madrid)"]},
    {y:2017,p:"Cristiano Ronaldo",c:"Real Madrid",oc:"",n:"Portugal",r:"Delantero",ucl:1,liga:1,sel:0,ln:"La Liga",sd:"Copa Confederaciones 2017: Tercer lugar",top3:["2.º Lionel Messi (Barcelona)","3.º Neymar Jr. (Paris Saint-Germain)"]},
    {y:2018,p:"Luka Modrić",c:"Real Madrid",oc:"",n:"Croacia",r:"Mediocampista",ucl:1,liga:0,sel:0,ln:"",sd:"Mundial 2018: Subcampeón (Croacia)",top3:["2.º Cristiano Ronaldo (Juventus)","3.º Antoine Griezmann (Atlético de Madrid)"]},
    {y:2019,p:"Lionel Messi",c:"Barcelona",oc:"",n:"Argentina",r:"Delantero",ucl:0,liga:1,sel:0,ln:"La Liga",sd:"Copa América 2019: Tercer lugar (Argentina)",top3:["2.º Virgil van Dijk (Liverpool)","3.º Cristiano Ronaldo (Juventus)"]},
    {y:2020,p:"Cancelado (COVID-19)",c:"Edición suspendida",oc:"",n:"—",r:"—",ucl:0,liga:0,sel:0,ln:"",sd:"Primera y única cancelación desde 1956",top3:["Sin entrega oficial en 2020"]},
    {y:2021,p:"Lionel Messi",c:"Paris Saint-Germain",oc:"Barcelona",n:"Argentina",r:"Delantero",ucl:0,liga:0,sel:1,ln:"",sd:"Copa América 2021: Campeón (Argentina)",top3:["2.º Robert Lewandowski (Bayern Múnich)","3.º Jorginho (Chelsea)"]},
    {y:2022,p:"Karim Benzema",c:"Real Madrid",oc:"",n:"Francia",r:"Delantero",ucl:1,liga:1,sel:0,ln:"La Liga",sd:"Lesionado antes del Mundial 2022",top3:["2.º Sadio Mané (Bayern Múnich)","3.º Kevin De Bruyne (Manchester City)"]},
    {y:2023,p:"Lionel Messi",c:"Inter Miami",oc:"PSG",n:"Argentina",r:"Delantero",ucl:0,liga:1,sel:1,ln:"Ligue 1",sd:"Mundial 2022: Campeón (Argentina)",top3:["2.º Erling Haaland (Manchester City)","3.º Kylian Mbappé (Paris Saint-Germain)"]},
    {y:2024,p:"Rodri",c:"Manchester City",oc:"",n:"España",r:"Mediocampista",ucl:0,liga:1,sel:1,ln:"Premier League",sd:"Euro 2024: Campeón (España)",top3:["2.º Vinícius Júnior (Real Madrid)","3.º Jude Bellingham (Real Madrid)"]},
    {y:2025,p:"Ousmane Dembélé",c:"Paris Saint-Germain",oc:"",n:"Francia",r:"Delantero",ucl:1,liga:1,sel:0,ln:"Ligue 1",sd:"",top3:["2.º Lamine Yamal (Barcelona)","3.º Kylian Mbappé (Real Madrid)"]}
  ];

  // =========================================================================
  // 2. TOOLTIP ENGINE (Marfil surface per brand guide)
  // =========================================================================
  const tooltipEl = document.getElementById('chartTooltip');
  function showTooltip(evt, title, lines) {
    tooltipEl.innerHTML = '<strong>' + title + '</strong>' + lines.map(l => '<span>' + l + '</span>').join('');
    tooltipEl.classList.add('visible');
    moveTooltip(evt);
  }
  function moveTooltip(evt) {
    const pad = 14;
    const rect = tooltipEl.getBoundingClientRect();
    let x = evt.clientX + pad;
    let y = evt.clientY - rect.height - pad;
    if (x + rect.width > window.innerWidth - 12) x = evt.clientX - rect.width - pad;
    if (y < 12) y = evt.clientY + pad;
    tooltipEl.style.left = x + 'px';
    tooltipEl.style.top = y + 'px';
  }
  function hideTooltip() {
    tooltipEl.classList.remove('visible');
  }

  // Helper to create SVG elements
  const SVG_NS = 'http://www.w3.org/2000/svg';
  function el(tag, attrs = {}, text = null) {
    const node = document.createElementNS(SVG_NS, tag);
    for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, v);
    if (text !== null) node.textContent = text;
    return node;
  }

  function attachHover(target, title, lines) {
    target.style.cursor = 'pointer';
    target.addEventListener('mouseenter', (e) => showTooltip(e, title, lines));
    target.addEventListener('mousemove', moveTooltip);
    target.addEventListener('mouseleave', hideTooltip);
  }

  // =========================================================================
  // 3. TIMELINE (1956, 1995, 2007, 2020, 2022 - Document A exact copy)
  // =========================================================================
  const TIMELINE_DATA = {
    "1956": {
      tag: "Fundación · France Football",
      text: "En 1956, el Balón de Oro nació como una apuesta editorial de France Football para elegir al mejor futbolista de Europa, enfocada en los clubes del continente y en el año calendario. Stanley Matthews inauguró el palmarés con 41 años, y muy pronto nombres como Alfredo Di Stéfano o Raymond Kopa evidenciaron los límites de esa regla. Di Stéfano, nacido en Buenos Aires y nacionalizado español, se convirtió en símbolo de una era dorada mientras grandes figuras de Sudamérica quedaban fuera de competencia por no jugar en clubes europeos o no tener pasaporte del continente."
    },
    "1995": {
      tag: "Primera gran apertura",
      text: "Durante casi cuatro décadas, el reglamento dejó fuera de la disputa a leyendas como Pelé o Diego Maradona. En 1995, abrir la puerta a futbolistas de cualquier nacionalidad que compitieran en clubes europeos transformó de golpe el panorama, ese mismo año George Weah (Liberia) se quedó con el trofeo y se convirtió en el primer ganador africano. A partir de ahí, el premio dejó de ser un asunto cerrado entre europeos y empezó a reflejar el flujo migratorio y de talento que ya movía a las ligas del continente."
    },
    "2007": {
      tag: "Apertura global total",
      text: "Más de una década después de la apertura de 1995, France Football dio un paso más, eliminando las restricciones de nacionalidad y de liga para que cualquier futbolista del mundo pudiera ser elegido, ampliando además el panel de votantes. El cambio acompañó la globalización definitiva de la televisión, las transmisiones y el seguimiento del fútbol."
    },
    "2020": {
      tag: "Única interrupción histórica",
      text: "Por primera y única vez en su historia, el Balón de Oro no se entregó en 2020. La pandemia de COVID-19 paralizó las competencias, alteró formatos y obligó a suspender la gala, dejando un vacío singular en la serie de ediciones."
    },
    "2022": {
      tag: "Cambio a temporada europea",
      text: "Durante décadas, el Balón de Oro evaluó el rendimiento a lo largo del año calendario (de enero a diciembre), partiendo temporadas en dos y mezclando tramos dispares. En 2022, el premio ajustó su criterio a la temporada europea (de agosto a julio), evitando que un torneo jugado en diciembre o enero quedara partido entre dos ediciones distintas y acercando el jurado a la lógica de los calendarios de clubes y selecciones."
    }
  };

  const tlButtons = document.querySelectorAll('.timeline-node');
  const tlYearEl = document.getElementById('tlYear');
  const tlTagEl = document.getElementById('tlTag');
  const tlTextEl = document.getElementById('tlText');

  function setTimelineYear(yr) {
    const info = TIMELINE_DATA[yr];
    if (!info) return;
    tlYearEl.textContent = yr;
    tlTagEl.textContent = info.tag;
    tlTextEl.textContent = info.text;
    tlButtons.forEach(btn => {
      const isMatch = btn.dataset.year === yr;
      btn.classList.toggle('active', isMatch);
      btn.setAttribute('aria-selected', String(isMatch));
    });
  }
  tlButtons.forEach(btn => btn.addEventListener('click', () => setTimelineYear(btn.dataset.year)));
  setTimelineYear('1956');

  // =========================================================================
  // 4. ARCHIVE TABLE (Filter + Search + Expandable Podium)
  // =========================================================================
  let activeFilter = 'all';
  let showAllArchive = false;
  let expandedYear = null;
  const tbody = document.getElementById('archiveTbody');
  const countEl = document.getElementById('archiveCount');
  const toggleBtn = document.getElementById('archiveToggleBtn');
  const searchInput = document.getElementById('archiveSearch');
  const eraSelect = document.getElementById('archiveEra');

  function renderArchive() {
    const q = searchInput.value.trim().toLowerCase();
    const era = eraSelect.value;

    const filtered = WINNERS.filter(w => {
      if (era === '1956-1999' && w.y > 1999) return false;
      if (era === '2000-2025' && w.y < 2000) return false;
      if (activeFilter === 'ucl' && !w.ucl) return false;
      if (activeFilter === 'sel' && !w.sel) return false;
      if (activeFilter === 'liga' && !w.liga) return false;
      if (activeFilter === 'no-ucl' && (w.ucl || w.y === 2020)) return false;
      if (q) {
        const hay = (w.p + ' ' + w.c + ' ' + w.oc + ' ' + w.n + ' ' + w.y).toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const limit = (showAllArchive || q || activeFilter !== 'all' || era !== 'all') ? filtered.length : 10;
    const visible = filtered.slice(0, limit);

    tbody.innerHTML = '';
    if (visible.length === 0) {
      const tr = document.createElement('tr');
      tr.innerHTML = '<td colspan="5" style="text-align:center; color: var(--niebla); padding: 28px;">No se encontraron ediciones con ese criterio de búsqueda.</td>';
      tbody.appendChild(tr);
    } else {
      visible.forEach(w => {
        const tr = document.createElement('tr');
        const clubText = w.oc ? (w.c + ' / ' + w.oc) : w.c;
        const tags = [];
        if (w.y === 2020) {
          tags.push('<span class="tag-none">Sin entrega</span>');
        } else {
          if (w.ucl) tags.push('<span class="tag-ucl">Champions</span>');
          if (w.sel) tags.push('<span class="tag-sel">Selección</span>');
          if (w.liga) tags.push('<span class="tag-liga">Liga</span>');
          if (!w.ucl && !w.sel && !w.liga) tags.push('<span class="tag-none">Sin título mayor</span>');
        }

        tr.innerHTML =
          '<td class="td-player">' + w.p + '<span class="td-sub">' + w.r + '</span></td>' +
          '<td class="td-year">' + w.y + '</td>' +
          '<td>' + clubText + '</td>' +
          '<td>' + w.n + '</td>' +
          '<td><div class="trophy-tags">' + tags.join(' · ') + '</div></td>';

        tr.addEventListener('click', () => {
          expandedYear = expandedYear === w.y ? null : w.y;
          renderArchive();
        });
        tbody.appendChild(tr);

        if (expandedYear === w.y) {
          const pr = document.createElement('tr');
          pr.className = 'podium-row';
          const detailParts = [];
          if (w.top3 && w.top3.length) detailParts.push('<strong>Podio:</strong> ' + w.top3.join(' · '));
          if (w.ln) detailParts.push('<strong>Liga:</strong> ' + w.ln);
          if (w.sd) detailParts.push('<strong>Selección / Contexto:</strong> ' + w.sd);
          const ARCHIVE_IMAGES = {
            1956: '/assets/aistudio/MATTHEWS_56_a060f8db.png',
            1957: '/assets/aistudio/DI_STEFANO_57_c85b1cc0.png',
            1958: '/assets/aistudio/KOPA_58_9b34b52f.png',
            1959: '/assets/aistudio/DI_STEFANO_59_27de40f5.png',
            1960: '/assets/aistudio/SUAREZ_60_f945ee78.png',
            1961: '/assets/aistudio/SIVORI_61_2f8fab78.png',
            1962: '/assets/aistudio/MASOPUST_62_6b6c91c4.png',
            1963: '/assets/aistudio/YASHIN_63_c63ee4e5.png',
            1964: '/assets/aistudio/LAW_64_0289f3b5.png',
            1965: '/assets/aistudio/EUSEBIO_65_653b2128.png',
            1966: '/assets/aistudio/CHARLTON_66_7ab25a27.png',
            1967: '/assets/aistudio/ALBERT_67_474b1df4.png',
            1968: '/assets/aistudio/BEST_68_0d3caefa.png',
            1969: '/assets/aistudio/RIVERA_69_82e57755.png',
            1970: '/assets/aistudio/MULLER_70_8aa12702.png',
            1971: '/assets/aistudio/CRUYFF_71_ad82af8a.png',
            1972: '/assets/aistudio/BECKENBAUER_72_27ed818d.png',
            1973: '/assets/aistudio/CRUYFF_73_13a64b68.png',
            1974: '/assets/aistudio/CRUYFF_74_036d0e8c.png',
            1975: '/assets/aistudio/BLOJIN_75_6fcbc3f8.png',
            1976: '/assets/aistudio/BECKENBAUER_76_17bc808b.png',
            1977: '/assets/aistudio/SIMONSEN_77_59d891dd.png',
            1978: '/assets/aistudio/KEEGAN_78_48a1bb83.png',
            1979: '/assets/aistudio/KEEGAN_79_862300d1.png',
            1980: '/assets/aistudio/RUMMENIGGE_80_b177f8a0.png',
            1981: '/assets/aistudio/RUMMENIGGE_81_bf455c85.png',
            1982: '/assets/aistudio/ROSSI_82_4ac2937b.png',
            1983: '/assets/aistudio/PLATINI_83_11738d7e.png',
            1984: '/assets/aistudio/PLATINI_84_317358e0.png',
            1985: '/assets/aistudio/PLATINI_85_eec27704.png',
            1986: '/assets/aistudio/BELANOV_86_be09d5cf.png',
            1987: '/assets/aistudio/GULLIT_87_9b2097b0.png',
            1988: '/assets/aistudio/VAN_BASTEN_88_d79b3bb5.png',
            1989: '/assets/aistudio/VAN_BASTEN_89_f26a8b21.png',
            1990: '/assets/aistudio/MATTHAUS_90_527c8ddd.png',
            1991: '/assets/aistudio/PAPIN_91_b8a7c2a7.png',
            1992: '/assets/aistudio/VAN_BASTEN_92_0759ea40.png',
            1993: '/assets/aistudio/BAGGIO_93_bb1cfcca.png',
            1994: '/assets/aistudio/STOICHKOV_94_a0c2fa2d.png',
            1995: '/assets/aistudio/WEAH_95_7953205a.png',
            1996: '/assets/aistudio/SAMMER_96_8b25ddc9.png',
            1997: '/assets/aistudio/RONALDO_97_2a959f61.png',
            1998: '/assets/aistudio/ZIDANE_98_a03cd3a8.png',
            1999: '/assets/aistudio/RIVALDO_99_b5e0f00c.png',
            2000: '/assets/aistudio/FIGO_00_90cb4f00.png',
            2001: '/assets/aistudio/OWEN_01_ef1b920a.png',
            2002: '/assets/aistudio/NAZARIO_02_1b9c398d.png',
            2003: '/assets/aistudio/NEDVED_03_c5d13ee3.png',
            2004: '/assets/aistudio/SHEVCHENKO_04_c7bb6996.png',
            2005: '/assets/aistudio/RONALDINHO_05_493e5b0c.png',
            2006: '/assets/aistudio/CANNAVARO_06_2c90eb44.png',
            2007: '/assets/aistudio/KAKA_07_2424c22f.png',
            2008: '/assets/aistudio/CRISTIANO_08_7f927e3f.png',
            2009: '/assets/aistudio/MESSI_09_3dccaada.png',
            2010: '/assets/aistudio/MESSI_2010_a3ac4f20.png',
            2011: '/assets/aistudio/MESSI_11_58d31f93.png',
            2012: '/assets/aistudio/MESSI_12_e1d1ac6b.png',
            2013: '/assets/aistudio/CRISTIANO_13_4899b778.png',
            2014: '/assets/aistudio/CRISTIANO_14_e3cf08d6.png',
            2015: '/assets/aistudio/MESSI_15_61f8090f.png',
            2016: '/assets/aistudio/CRISTIANO_16_232e60ac.png',
            2017: '/assets/aistudio/CRISTIANO_17_5785f46f.png',
            2018: '/assets/aistudio/MODRIC_18_043434c5.png',
            2019: '/assets/aistudio/MESSI_19_60b31d75.png',
            2021: '/assets/aistudio/MESSI_21_71068084.png',
            2022: '/assets/aistudio/BENZEMA_22_17d1b612.png',
            2023: '/assets/aistudio/MESSI_23_c72e59ac.png',
            2024: '/assets/aistudio/RODRI_24_8111f47e.png',
            2025: '/assets/aistudio/DEMBELE_25_e987dee9.png'
          };
          const archiveImg = ARCHIVE_IMAGES[w.y];
          if (archiveImg) {
            const imgClass = [1958, 1968, 1973, 1976, 1983, 1984, 1988, 1992, 2005, 2008, 2010, 2012, 2013, 2014, 2015, 2018, 2021, 2023].includes(w.y) ? ' class="podium-photo--' + w.y + '"' : '';
            pr.innerHTML =
              '<td colspan="5">' +
                '<div class="podium-detail-wrap">' +
                  '<div class="podium-winner-photo">' +
                    '<img' + imgClass + ' src="' + archiveImg + '" alt="' + w.p + ' (' + w.y + ')" loading="lazy" />' +
                  '</div>' +
                  '<div>' + detailParts.join(' &nbsp;|&nbsp; ') + '</div>' +
                '</div>' +
              '</td>';
          } else {
            pr.innerHTML = '<td colspan="5">' + detailParts.join(' &nbsp;|&nbsp; ') + '</td>';
          }
          tbody.appendChild(pr);
        }
      });
    }

    countEl.textContent = 'Mostrando ' + visible.length + ' de ' + filtered.length + ' ediciones';
    if (q || activeFilter !== 'all' || era !== 'all') {
      toggleBtn.style.display = 'none';
    } else {
      toggleBtn.style.display = 'inline-flex';
      toggleBtn.textContent = showAllArchive ? 'Mostrar primeras 10' : 'Ver las 70 ediciones';
    }
  }

  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeFilter = btn.dataset.filter;
      renderArchive();
    });
  });
  searchInput.addEventListener('input', renderArchive);
  eraSelect.addEventListener('change', renderArchive);
  toggleBtn.addEventListener('click', () => {
    showAllArchive = !showAllArchive;
    renderArchive();
  });
  renderArchive();

  // =========================================================================
  // 5. CHART 1 — ¿Qué título acompañó a los ganadores? (1956–1999 vs 2000–2025)
  // =========================================================================
  (function renderChartTitulos() {
    const container = document.getElementById('chartTitulos');
    const W = 760, H = 330, pad = { t: 28, r: 24, b: 48, l: 56 };
    const pw = W - pad.l - pad.r, ph = H - pad.t - pad.b;
    const svg = el('svg', { viewBox: `0 0 ${W} ${H}`, role: 'img', 'aria-label': '¿Qué título acompañó a los ganadores? 1956-1999 vs 2000-2025' });

    const data = [
      { label: 'Champions', pre: 22.7, post: 44.0, preN: '10 de 44', postN: '11 de 25' },
      { label: 'Liga nacional', pre: 54.5, post: 64.0, preN: '24 de 44', postN: '16 de 25' },
      { label: 'Título selección', pre: 27.3, post: 28.0, preN: '12 de 44', postN: '7 de 25' }
    ];
    const maxY = 70;

    for (let y = 0; y <= 60; y += 10) {
      const py = pad.t + ph - (y / maxY) * ph;
      svg.appendChild(el('line', { x1: pad.l, y1: py, x2: W - pad.r, y2: py, stroke: 'rgba(142,153,189,0.16)', 'stroke-width': 1 }));
      svg.appendChild(el('text', { x: pad.l - 10, y: py + 4, 'text-anchor': 'end', fill: '#8E99BD', 'font-size': 11.5 }, y));
    }
    svg.appendChild(el('text', { x: 18, y: pad.t + ph / 2, transform: `rotate(-90 18 ${pad.t + ph / 2})`, 'text-anchor': 'middle', fill: '#8E99BD', 'font-size': 12, 'font-weight': 500 }, '% de ganadores'));

    const groupW = pw / data.length;
    const barW = 68;
    data.forEach((d, i) => {
      const cx = pad.l + i * groupW + groupW / 2;
      const h1 = (d.pre / maxY) * ph;
      const h2 = (d.post / maxY) * ph;
      const y1 = pad.t + ph - h1;
      const y2 = pad.t + ph - h2;

      const r1 = el('rect', { x: cx - barW - 4, y: y1, width: barW, height: h1, rx: 5, fill: '#4F7BFF' });
      const r2 = el('rect', { x: cx + 4, y: y2, width: barW, height: h2, rx: 5, fill: '#D4A93C' });
      attachHover(r1, `${d.label} · 1956–1999`, [`${d.pre.toFixed(1).replace('.', ',')} % de ganadores`, `${d.preN} ganadores`]);
      attachHover(r2, `${d.label} · 2000–2025`, [`${d.post.toFixed(1).replace('.', ',')} % de ganadores`, `${d.postN} ganadores`]);

      svg.appendChild(r1);
      svg.appendChild(r2);
      svg.appendChild(el('text', { x: cx - barW / 2 - 4, y: y1 - 8, 'text-anchor': 'middle', fill: '#4F7BFF', 'font-size': 12.5, 'font-weight': 600 }, `${d.pre.toFixed(1).replace('.', ',')} %`));
      svg.appendChild(el('text', { x: cx + barW / 2 + 4, y: y2 - 8, 'text-anchor': 'middle', fill: '#D4A93C', 'font-size': 12.5, 'font-weight': 600 }, `${d.post.toFixed(1).replace('.', ',')} %`));
      svg.appendChild(el('text', { x: cx, y: H - 16, 'text-anchor': 'middle', fill: '#F4EFE3', 'font-size': 13, 'font-weight': 500 }, d.label));
    });

    svg.appendChild(el('line', { x1: pad.l, y1: pad.t + ph, x2: W - pad.r, y2: pad.t + ph, stroke: 'rgba(244,239,227,0.35)', 'stroke-width': 1 }));
    container.appendChild(svg);
  })();

  // =========================================================================
  // 6. CHART 2 — El sesgo posicional del Balón de Oro (1956–2025)
  // =========================================================================
  (function renderChartPosicion() {
    const container = document.getElementById('chartPosicion');
    const W = 760, H = 340, pad = { t: 30, r: 24, b: 56, l: 58 };
    const pw = W - pad.l - pad.r, ph = H - pad.t - pad.b;
    const svg = el('svg', { viewBox: `0 0 ${W} ${H}`, role: 'img', 'aria-label': 'El sesgo posicional del Balón de Oro 1956-2025' });

    const data = [
      { pos: 'Delantero', all: 64.2, win: 69.6 },
      { pos: 'Mediocampista', all: 24.5, win: 23.2 },
      { pos: 'Defensor', all: 7.8, win: 5.8 },
      { pos: 'Arquero', all: 3.5, win: 1.4 }
    ];
    const maxY = 76;

    for (let y = 0; y <= 70; y += 10) {
      const py = pad.t + ph - (y / maxY) * ph;
      svg.appendChild(el('line', { x1: pad.l, y1: py, x2: W - pad.r, y2: py, stroke: 'rgba(142,153,189,0.16)', 'stroke-width': 1 }));
      svg.appendChild(el('text', { x: pad.l - 10, y: py + 4, 'text-anchor': 'end', fill: '#8E99BD', 'font-size': 11.5 }, y));
    }
    svg.appendChild(el('text', { x: 18, y: pad.t + ph / 2, transform: `rotate(-90 18 ${pad.t + ph / 2})`, 'text-anchor': 'middle', fill: '#8E99BD', 'font-size': 12, 'font-weight': 500 }, 'Participación dentro del grupo (%)'));

    const groupW = pw / data.length;
    const barW = 52;
    data.forEach((d, i) => {
      const cx = pad.l + i * groupW + groupW / 2;
      const h1 = (d.all / maxY) * ph;
      const h2 = (d.win / maxY) * ph;
      const y1 = pad.t + ph - h1;
      const y2 = pad.t + ph - h2;

      const r1 = el('rect', { x: cx - barW - 3, y: y1, width: barW, height: h1, rx: 5, fill: '#4F7BFF' });
      const r2 = el('rect', { x: cx + 3, y: y2, width: barW, height: h2, rx: 5, fill: '#D4A93C' });
      attachHover(r1, `${d.pos} · Todos los candidatos`, [`${d.all.toFixed(1)} % del total (1956–2025)`]);
      attachHover(r2, `${d.pos} · Ganadores`, [`${d.win.toFixed(1)} % de los ganadores (1956–2025)`]);

      svg.appendChild(r1);
      svg.appendChild(r2);
      svg.appendChild(el('text', { x: cx - barW / 2 - 3, y: y1 - 7, 'text-anchor': 'middle', fill: '#4F7BFF', 'font-size': 12, 'font-weight': 600 }, d.all.toFixed(1)));
      svg.appendChild(el('text', { x: cx + barW / 2 + 3, y: y2 - 7, 'text-anchor': 'middle', fill: '#D4A93C', 'font-size': 12, 'font-weight': 600 }, d.win.toFixed(1)));
      svg.appendChild(el('text', { x: cx, y: H - 22, 'text-anchor': 'middle', fill: '#F4EFE3', 'font-size': 13, 'font-weight': 500 }, d.pos));
    });

    svg.appendChild(el('line', { x1: pad.l, y1: pad.t + ph, x2: W - pad.r, y2: pad.t + ph, stroke: 'rgba(244,239,227,0.35)', 'stroke-width': 1 }));
    svg.appendChild(el('text', { x: pad.l + pw / 2, y: H - 4, 'text-anchor': 'middle', fill: '#8E99BD', 'font-size': 11.5 }, 'Posición en la cancha'));
    container.appendChild(svg);
  })();

  // =========================================================================
  // 7. CHART 3 — Grandes de Europa vs. resto (1956–2025)
  // =========================================================================
  (function renderChartClubes() {
    const container = document.getElementById('chartClubes');
    const W = 540, H = 410, pad = { t: 12, r: 30, b: 42, l: 138 };
    const pw = W - pad.l - pad.r, ph = H - pad.t - pad.b;
    const svg = el('svg', { viewBox: `0 0 ${W} ${H}`, role: 'img', 'aria-label': 'Grandes de Europa vs resto presencias y ganadores 1956-2025' });

    const clubs = [
      { name: 'Otros equipos', top: 88, win: 17 },
      { name: 'Barcelona', top: 54, win: 14 },
      { name: 'Real Madrid', top: 40, win: 12 },
      { name: 'Bayern Múnich', top: 24, win: 5 },
      { name: 'AC Milan', top: 21, win: 8 },
      { name: 'Juventus', top: 20, win: 9 },
      { name: 'Inter de Milán', top: 14, win: 3 },
      { name: 'Manchester United', top: 13, win: 4 },
      { name: 'Liverpool', top: 11, win: 1 },
      { name: 'Paris Saint-Germain', top: 8, win: 4 }
    ];
    const maxX = 92;

    for (let x = 0; x <= 90; x += 15) {
      const px = pad.l + (x / maxX) * pw;
      svg.appendChild(el('line', { x1: px, y1: pad.t, x2: px, y2: pad.t + ph, stroke: 'rgba(142,153,189,0.14)', 'stroke-width': 1 }));
      svg.appendChild(el('text', { x: px, y: pad.t + ph + 16, 'text-anchor': 'middle', fill: '#8E99BD', 'font-size': 11 }, x));
    }

    const rowH = ph / clubs.length;
    clubs.forEach((c, i) => {
      const ry = pad.t + i * rowH;
      const barH = 12;
      const wWin = (c.win / maxX) * pw;
      const wTop = (c.top / maxX) * pw;

      const rWin = el('rect', { x: pad.l, y: ry + 4, width: wWin, height: barH, rx: 3, fill: '#D4A93C' });
      const rTop = el('rect', { x: pad.l, y: ry + 18, width: wTop, height: barH, rx: 3, fill: '#4F7BFF' });

      attachHover(rWin, c.name, [`Ganadores (1.°): ${c.win}`, `Presencias en Top/Podio: ${c.top}`]);
      attachHover(rTop, c.name, [`Presencias en Top/Podio: ${c.top}`, `Ganadores (1.°): ${c.win}`]);

      svg.appendChild(rWin);
      svg.appendChild(rTop);
      svg.appendChild(el('text', { x: pad.l + wTop + 6, y: ry + 28, fill: '#8E99BD', 'font-size': 10.5 }, `${c.top} (${c.win})`));
      svg.appendChild(el('text', { x: pad.l - 10, y: ry + 20, 'text-anchor': 'end', fill: '#F4EFE3', 'font-size': 11.5 }, c.name));
    });

    svg.appendChild(el('line', { x1: pad.l, y1: pad.t, x2: pad.l, y2: pad.t + ph, stroke: 'rgba(244,239,227,0.3)', 'stroke-width': 1 }));
    svg.appendChild(el('text', { x: pad.l + pw / 2, y: H - 6, 'text-anchor': 'middle', fill: '#8E99BD', 'font-size': 11.5 }, 'Cantidad'));
    container.appendChild(svg);
  })();

  // =========================================================================
  // 8. CHART 4 — Futbolistas con más apariciones y veces que ganaron
  // =========================================================================
  (function renderChartFutbolistas() {
    const container = document.getElementById('chartFutbolistas');
    const W = 540, H = 410, pad = { t: 12, r: 24, b: 42, l: 148 };
    const pw = W - pad.l - pad.r, ph = H - pad.t - pad.b;
    const svg = el('svg', { viewBox: `0 0 ${W} ${H}`, role: 'img', 'aria-label': 'Futbolistas con más apariciones y veces que ganaron' });

    const players = [
      { name: 'Lionel Messi', wins: 8, total: 15 },
      { name: 'Cristiano Ronaldo', wins: 5, total: 13 },
      { name: 'Zinedine Zidane', wins: 1, total: 6 },
      { name: 'Michel Platini', wins: 3, total: 5 },
      { name: 'Franz Beckenbauer', wins: 2, total: 5 },
      { name: 'Andriy Shevchenko', wins: 1, total: 5 },
      { name: 'Xavi Hernández', wins: 0, total: 5 },
      { name: 'Johan Cruyff', wins: 3, total: 4 },
      { name: 'Gerd Müller', wins: 1, total: 4 },
      { name: 'Luis Suárez (España)', wins: 1, total: 4 },
      { name: 'Raymond Kopa', wins: 1, total: 4 },
      { name: 'Andrés Iniesta', wins: 0, total: 4 }
    ];
    const maxX = 16;

    for (let x = 0; x <= 16; x += 2) {
      const px = pad.l + (x / maxX) * pw;
      svg.appendChild(el('line', { x1: px, y1: pad.t, x2: px, y2: pad.t + ph, stroke: 'rgba(142,153,189,0.14)', 'stroke-width': 1 }));
      svg.appendChild(el('text', { x: px, y: pad.t + ph + 16, 'text-anchor': 'middle', fill: '#8E99BD', 'font-size': 11 }, x));
    }

    const rowH = ph / players.length;
    players.forEach((p, i) => {
      const ry = pad.t + i * rowH + 4;
      const barH = Math.max(16, rowH - 8);
      const wWins = (p.wins / maxX) * pw;
      const wOther = ((p.total - p.wins) / maxX) * pw;

      if (p.wins > 0) {
        const rw = el('rect', { x: pad.l, y: ry, width: wWins, height: barH, rx: 3, fill: '#D4A93C' });
        attachHover(rw, p.name, [`Ganados (1.er lugar): ${p.wins}`, `Otras apariciones: ${p.total - p.wins}`, `Total: ${p.total} apariciones`]);
        svg.appendChild(rw);
      }
      if (p.total - p.wins > 0) {
        const ro = el('rect', { x: pad.l + wWins, y: ry, width: wOther, height: barH, rx: 3, fill: '#4F7BFF' });
        attachHover(ro, p.name, [`Otras apariciones en top/podio: ${p.total - p.wins}`, `Ganados (1.er lugar): ${p.wins}`, `Total: ${p.total} apariciones`]);
        svg.appendChild(ro);
      }
      svg.appendChild(el('text', { x: pad.l + wWins + wOther + 6, y: ry + barH / 2 + 4, fill: '#8E99BD', 'font-size': 10.5 }, p.total));
      svg.appendChild(el('text', { x: pad.l - 10, y: ry + barH / 2 + 4, 'text-anchor': 'end', fill: '#F4EFE3', 'font-size': 11.5 }, p.name));
    });

    svg.appendChild(el('line', { x1: pad.l, y1: pad.t, x2: pad.l, y2: pad.t + ph, stroke: 'rgba(244,239,227,0.3)', 'stroke-width': 1 }));
    svg.appendChild(el('text', { x: pad.l + pw / 2, y: H - 6, 'text-anchor': 'middle', fill: '#8E99BD', 'font-size': 11.5 }, 'Apariciones en el dataset (1956–2025, excl. 2020)'));
    container.appendChild(svg);
  })();

  // =========================================================================
  // 9. CHART 5 — Ganadores por década + Champions (Brand Guide p. 9)
  // =========================================================================
  (function renderChartDecadasUcl() {
    const container = document.getElementById('chartDecadasUcl');
    const W = 760, H = 300, pad = { t: 24, r: 24, b: 40, l: 42 };
    const pw = W - pad.l - pad.r, ph = H - pad.t - pad.b;
    const svg = el('svg', { viewBox: `0 0 ${W} ${H}`, role: 'img', 'aria-label': 'Ganadores del Balón de Oro por década que también ganaron la Champions' });

    const decades = [
      { dec: '1950s', total: 4, ucl: 3 },
      { dec: '1960s', total: 10, ucl: 2 },
      { dec: '1970s', total: 10, ucl: 3 },
      { dec: '1980s', total: 10, ucl: 2 },
      { dec: '1990s', total: 10, ucl: 0 },
      { dec: '2000s', total: 10, ucl: 3 },
      { dec: '2010s', total: 10, ucl: 6 },
      { dec: '2020s', total: 5, ucl: 2 }
    ];
    const maxY = 10;

    [0, 5, 10].forEach(y => {
      const py = pad.t + ph - (y / maxY) * ph;
      svg.appendChild(el('line', { x1: pad.l, y1: py, x2: W - pad.r, y2: py, stroke: 'rgba(142,153,189,0.2)', 'stroke-width': 1 }));
      svg.appendChild(el('text', { x: pad.l - 10, y: py + 4, 'text-anchor': 'end', fill: '#8E99BD', 'font-size': 11.5 }, y));
    });

    const colW = pw / decades.length;
    const barW = 50;
    decades.forEach((d, i) => {
      const cx = pad.l + i * colW + colW / 2;
      const hTotal = (d.total / maxY) * ph;
      const hUcl = (d.ucl / maxY) * ph;

      const rt = el('rect', { x: cx - barW / 2, y: pad.t + ph - hTotal, width: barW, height: hTotal, rx: 4, fill: 'rgba(142,153,189,0.22)' });
      attachHover(rt, `Década ${d.dec}`, [`Total ganadores: ${d.total}`, `También ganaron Champions: ${d.ucl} (${Math.round((d.ucl / d.total) * 100)} %)`]);
      svg.appendChild(rt);

      if (d.ucl > 0) {
        const ru = el('rect', { x: cx - barW / 2, y: pad.t + ph - hUcl, width: barW, height: hUcl, rx: 4, fill: '#D4A93C' });
        attachHover(ru, `Década ${d.dec}`, [`Ganaron Champions ese año: ${d.ucl} de ${d.total}`, `Proporción: ${Math.round((d.ucl / d.total) * 100)} %`]);
        svg.appendChild(ru);
        svg.appendChild(el('text', { x: cx, y: pad.t + ph - hUcl - 7, 'text-anchor': 'middle', fill: '#D4A93C', 'font-size': 13, 'font-weight': 600 }, d.ucl));
      } else {
        svg.appendChild(el('text', { x: cx, y: pad.t + ph - 8, 'text-anchor': 'middle', fill: '#8E99BD', 'font-size': 12, 'font-weight': 500 }, '0'));
      }

      svg.appendChild(el('text', { x: cx, y: H - 14, 'text-anchor': 'middle', fill: '#F4EFE3', 'font-size': 12.5 }, d.dec));
    });

    container.appendChild(svg);
  })();

  // =========================================================================
  // 11. CHART 7 — Impacto de la Champions League en el Top 5 (2000–2025)
  // =========================================================================
  (function renderChartImpactoUcl() {
    const container = document.getElementById('chartImpactoUcl');
    const W = 500, H = 260, pad = { t: 18, r: 22, b: 44, l: 118 };
    const pw = W - pad.l - pad.r, ph = H - pad.t - pad.b;
    const svg = el('svg', { viewBox: `0 0 ${W} ${H}`, role: 'img', 'aria-label': 'Impacto de la Champions League en el Balón de Oro 2000-2025' });

    const tiers = [
      { label: '1° Balón de Oro', ucl: 44.0, no: 56.0, count: '11 de 25' },
      { label: '2° y 3° (Podio)', ucl: 30.0, no: 70.0, count: '15 de 50' },
      { label: '4° y 5° lugar', ucl: 32.0, no: 68.0, count: '16 de 50' }
    ];

    for (let x = 0; x <= 100; x += 20) {
      const px = pad.l + (x / 100) * pw;
      svg.appendChild(el('line', { x1: px, y1: pad.t, x2: px, y2: pad.t + ph, stroke: 'rgba(142,153,189,0.16)', 'stroke-width': 1 }));
      svg.appendChild(el('text', { x: px, y: pad.t + ph + 16, 'text-anchor': 'middle', fill: '#8E99BD', 'font-size': 10.5 }, x));
    }

    const rowH = ph / tiers.length;
    tiers.forEach((t, i) => {
      const ry = pad.t + i * rowH + 10;
      const barH = rowH - 20;
      const w1 = (t.ucl / 100) * pw;
      const w2 = (t.no / 100) * pw;

      const r1 = el('rect', { x: pad.l, y: ry, width: w1, height: barH, rx: 4, fill: '#D4A93C' });
      const r2 = el('rect', { x: pad.l + w1, y: ry, width: w2, height: barH, rx: 4, fill: 'rgba(142,153,189,0.45)' });

      attachHover(r1, t.label, [`Ganó Champions: ${t.ucl.toFixed(1).replace('.', ',')} %`, `${t.count} jugadores (2000–2025)`]);
      attachHover(r2, t.label, [`No ganó Champions: ${t.no.toFixed(1).replace('.', ',')} %`, `Periodo 2000–2025`]);

      svg.appendChild(r1);
      svg.appendChild(r2);
      svg.appendChild(el('text', { x: pad.l + w1 / 2, y: ry + barH / 2 + 4, 'text-anchor': 'middle', fill: '#060B24', 'font-size': 12, 'font-weight': 600 }, `${t.ucl.toFixed(0)} %`));
      svg.appendChild(el('text', { x: pad.l + w1 + w2 / 2, y: ry + barH / 2 + 4, 'text-anchor': 'middle', fill: '#F4EFE3', 'font-size': 12, 'font-weight': 500 }, `${t.no.toFixed(0)} %`));
      svg.appendChild(el('text', { x: pad.l - 10, y: ry + barH / 2 + 4, 'text-anchor': 'end', fill: '#F4EFE3', 'font-size': 11.5 }, t.label));
    });

    svg.appendChild(el('text', { x: pad.l + pw / 2, y: H - 6, 'text-anchor': 'middle', fill: '#8E99BD', 'font-size': 11 }, 'Porcentaje de jugadores (%)'));
    container.appendChild(svg);
  })();

  // =========================================================================
  // 12. WORLD CUP MATRIX (17 EDITIONS, 1958–2023)
  // =========================================================================
  const WC_YEARS = [1958,1962,1966,1970,1974,1978,1982,1986,1990,1994,1998,2002,2006,2010,2014,2018,2023];
  const wcWinners = WINNERS.filter(w => WC_YEARS.includes(w.y));

  (function renderWcBalance() {
    const container = document.getElementById('chartWcBalance');
    const W = 760, H = 350, pad = { t: 26, r: 24, b: 48, l: 58 };
    const pw = W - pad.l - pad.r, ph = H - pad.t - pad.b;
    const svg = el('svg', { viewBox: `0 0 ${W} ${H}`, role: 'img', 'aria-label': 'Ganadores con título: años de Mundial vs. años sin Mundial' });

    const data = [
      { titulo: 'Título de selección', mundialPct: 41.2, mundialCount: 7, mundialTotal: 17, sinPct: 23.1, sinCount: 12, sinTotal: 52 },
      { titulo: 'Champions', mundialPct: 17.6, mundialCount: 3, mundialTotal: 17, sinPct: 34.6, sinCount: 18, sinTotal: 52 },
      { titulo: 'Liga nacional', mundialPct: 52.9, mundialCount: 9, mundialTotal: 17, sinPct: 59.6, sinCount: 31, sinTotal: 52 }
    ];
    const maxY = 100;

    for (let y = 0; y <= 100; y += 10) {
      const py = pad.t + ph - (y / maxY) * ph;
      svg.appendChild(el('line', { x1: pad.l, y1: py, x2: W - pad.r, y2: py, stroke: 'rgba(142,153,189,0.16)', 'stroke-width': 1 }));
      svg.appendChild(el('text', { x: pad.l - 10, y: py + 4, 'text-anchor': 'end', fill: '#8E99BD', 'font-size': 11.5 }, y));
    }
    svg.appendChild(el('text', { x: 18, y: pad.t + ph / 2, transform: `rotate(-90 18 ${pad.t + ph / 2})`, 'text-anchor': 'middle', fill: '#8E99BD', 'font-size': 12, 'font-weight': 500 }, '% de ganadores'));

    const groupW = pw / data.length;
    const barW = 72;
    data.forEach((d, i) => {
      const cx = pad.l + i * groupW + groupW / 2;
      const h1 = (d.mundialPct / maxY) * ph;
      const h2 = (d.sinPct / maxY) * ph;
      const y1 = pad.t + ph - h1;
      const y2 = pad.t + ph - h2;

      const r1 = el('rect', { x: cx - barW - 3, y: y1, width: barW, height: h1, rx: 4, fill: '#D4A93C' });
      const r2 = el('rect', { x: cx + 3, y: y2, width: barW, height: h2, rx: 4, fill: '#4F7BFF' });

      attachHover(r1, `Año de Mundial · ${d.titulo}`, [
        `% ganadores: ${d.mundialPct.toFixed(1).replace('.', ',')} %`,
        `Ganadores con título: ${d.mundialCount} de ${d.mundialTotal}`
      ]);
      attachHover(r2, `Año sin Mundial · ${d.titulo}`, [
        `% ganadores: ${d.sinPct.toFixed(1).replace('.', ',')} %`,
        `Ganadores con título: ${d.sinCount} de ${d.sinTotal}`
      ]);

      svg.appendChild(r1);
      svg.appendChild(r2);
      svg.appendChild(el('text', { x: cx - barW / 2 - 3, y: y1 - 8, 'text-anchor': 'middle', fill: '#D4A93C', 'font-size': 12.5, 'font-weight': 600 }, `${d.mundialPct.toFixed(1).replace('.', ',')} %`));
      svg.appendChild(el('text', { x: cx + barW / 2 + 3, y: y2 - 8, 'text-anchor': 'middle', fill: '#4F7BFF', 'font-size': 12.5, 'font-weight': 600 }, `${d.sinPct.toFixed(1).replace('.', ',')} %`));
      svg.appendChild(el('text', { x: cx, y: H - 16, 'text-anchor': 'middle', fill: '#F4EFE3', 'font-size': 13, 'font-weight': 500 }, d.titulo));
    });

    svg.appendChild(el('line', { x1: pad.l, y1: pad.t + ph, x2: W - pad.r, y2: pad.t + ph, stroke: 'rgba(244,239,227,0.35)', 'stroke-width': 1 }));
    container.appendChild(svg);
  })();

  const WC_IMAGES = {
    1958: '/assets/aistudio/KOPA_58_9b34b52f.png',
    1962: '/assets/aistudio/MASOPUST_62_6b6c91c4.png',
    1966: '/assets/aistudio/CHARLTON_66_7ab25a27.png',
    1970: '/assets/aistudio/MULLER_70_8aa12702.png',
    1974: '/assets/aistudio/CRUYFF_74_036d0e8c.png',
    1978: '/assets/aistudio/KEEGAN_78_48a1bb83.png',
    1982: '/assets/aistudio/ROSSI_82_4ac2937b.png',
    1986: '/assets/aistudio/BELANOV_86_be09d5cf.png',
    1990: '/assets/aistudio/MATTHAUS_90_527c8ddd.png',
    1994: '/assets/aistudio/STOICHKOV_94_a0c2fa2d.png',
    1998: '/assets/aistudio/ZIDANE_98_a03cd3a8.png',
    2002: '/assets/aistudio/NAZARIO_02_1b9c398d.png',
    2006: '/assets/aistudio/CANNAVARO_06_2c90eb44.png',
    2010: '/assets/aistudio/MESSI_2010_a3ac4f20.png',
    2014: '/assets/aistudio/CRISTIANO_14_e3cf08d6.png',
    2018: '/assets/aistudio/MODRIC_18_043434c5.png',
    2023: '/assets/aistudio/MESSI_23_c72e59ac.png'
  };

  const wcMatrixEl = document.getElementById('wcMatrix');
  function renderWcMatrix(era) {
    wcMatrixEl.innerHTML = '';
    const list = wcWinners.filter(w => {
      if (era === '1958-1998') return w.y <= 1998;
      if (era === '2002-2023') return w.y >= 2002;
      return true;
    });

    list.forEach(w => {
      const card = document.createElement('div');
      card.className = 'wc-card';
      const badges = [];
      if (w.sel) badges.push('<span class="tag-sel">Campeón Mundial</span>');
      if (w.ucl) badges.push('<span class="tag-ucl">Ganó Champions</span>');
      if (w.liga) badges.push('<span class="tag-liga">Ganó Liga</span>');
      if (!w.sel && !w.ucl && !w.liga) badges.push('<span class="tag-none">Sin título mayor</span>');

      const imgSrc = WC_IMAGES[w.y];
      const photoClass = [2010, 2014, 2018, 2023].includes(w.y) ? 'wc-photo wc-photo--' + w.y : 'wc-photo';
      const photoHtml = imgSrc
        ? '<div class="wc-photo-wrap"><img class="' + photoClass + '" src="' + imgSrc + '" alt="' + w.p + ' (' + w.y + ')" loading="lazy" /></div>'
        : '';

      card.innerHTML =
        photoHtml +
        '<div class="wc-year">' + w.y + '</div>' +
        '<div class="wc-player">' + w.p + '</div>' +
        '<div class="wc-country">' + w.n + ' · ' + w.c + '</div>' +
        '<div class="wc-badges">' + badges.join('') + '</div>';

      attachHover(card, `${w.y} · ${w.p}`, [
        w.sd || 'Sin título de selección',
        `Champions: ${w.ucl ? 'Sí' : 'No'} · Liga: ${w.liga ? 'Sí' : 'No'}`
      ]);
      wcMatrixEl.appendChild(card);
    });
  }

  document.querySelectorAll('[data-wc-era]').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-wc-era]').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderWcMatrix(btn.dataset.wcEra);
    });
  });
  renderWcMatrix('all');

  // =========================================================================
  // 13. MESSI vs CR7 DUEL TIMELINE (2007–2023)
  // =========================================================================
  const DUEL_DATA = [
    { y: 2007, m: { pos: '3.º', txt: 'Sin títulos mayores', win: 0 }, c: { pos: '2.º', txt: 'Liga (Premier League)', win: 0 }, other: 'Ganó Kaká (Champions)' },
    { y: 2008, m: { pos: '2.º', txt: 'Oro Olímpico', win: 0 }, c: { pos: '1.º', txt: 'Champions + Premier League', win: 1 } },
    { y: 2009, m: { pos: '1.º', txt: 'Champions + La Liga', win: 1 }, c: { pos: '2.º', txt: 'Premier League', win: 0 } },
    { y: 2010, m: { pos: '1.º', txt: 'La Liga (sin Champions)', win: 1 }, c: { pos: '5.º', txt: 'Sin títulos mayores', win: 0 } },
    { y: 2011, m: { pos: '1.º', txt: 'Champions + La Liga', win: 1 }, c: { pos: '2.º', txt: 'Sin Champions ni Liga', win: 0 } },
    { y: 2012, m: { pos: '1.º', txt: '91 goles (sin Champions)', win: 1 }, c: { pos: '2.º', txt: 'La Liga', win: 0 } },
    { y: 2013, m: { pos: '2.º', txt: 'La Liga', win: 0 }, c: { pos: '1.º', txt: '69 goles (sin títulos mayores)', win: 1 } },
    { y: 2014, m: { pos: '2.º', txt: 'Subcampeón Mundial', win: 0 }, c: { pos: '1.º', txt: 'Champions League', win: 1 } },
    { y: 2015, m: { pos: '1.º', txt: 'Champions + La Liga', win: 1 }, c: { pos: '2.º', txt: 'Sin títulos mayores', win: 0 } },
    { y: 2016, m: { pos: '2.º', txt: 'La Liga', win: 0 }, c: { pos: '1.º', txt: 'Champions + Eurocopa', win: 1 } },
    { y: 2017, m: { pos: '2.º', txt: 'Sin Champions ni Liga', win: 0 }, c: { pos: '1.º', txt: 'Champions + La Liga', win: 1 } },
    { y: 2018, m: { pos: '5.º', txt: 'La Liga', win: 0 }, c: { pos: '2.º', txt: 'Champions League', win: 0 }, other: 'Ganó Luka Modrić (Champions + Subcamp. Mundial)' },
    { y: 2019, m: { pos: '1.º', txt: 'La Liga (sin Champions)', win: 1 }, c: { pos: '3.º', txt: 'Serie A + Nations League', win: 0 } },
    { y: 2021, m: { pos: '1.º', txt: 'Copa América (sin Champions)', win: 1 }, c: { pos: '6.º', txt: 'Fuera del Top 5', win: 0 } },
    { y: 2022, m: { pos: '—', txt: 'Fuera de nominados', win: 0 }, c: { pos: '—', txt: 'Fuera del Top 5', win: 0 }, other: 'Ganó Karim Benzema (Champions + La Liga)' },
    { y: 2023, m: { pos: '1.º', txt: 'Mundial 2022 + Ligue 1', win: 1 }, c: { pos: '—', txt: 'Fuera del Top 5', win: 0 } }
  ];

  (function renderDuelTimeline() {
    const wrap = document.getElementById('duelTimeline');
    const head = document.createElement('div');
    head.className = 'duel-row header';
    head.innerHTML = '<div>Año</div><div>Lionel Messi</div><div>Cristiano Ronaldo</div>';
    wrap.appendChild(head);

    DUEL_DATA.forEach(d => {
      const row = document.createElement('div');
      row.className = 'duel-row';

      const mClass = d.m.win ? 'duel-cell winner' : (d.other ? 'duel-cell disruptor' : 'duel-cell');
      const cClass = d.c.win ? 'duel-cell winner' : (d.other ? 'duel-cell disruptor' : 'duel-cell');

      const mBadge = d.m.win ? '<strong style="color:var(--oro)">1.º</strong>' : '<span style="color:var(--niebla)">' + d.m.pos + '</span>';
      const cBadge = d.c.win ? '<strong style="color:var(--oro)">1.º</strong>' : '<span style="color:var(--niebla)">' + d.c.pos + '</span>';

      row.innerHTML =
        '<div class="duel-year">' + d.y + '</div>' +
        '<div class="' + mClass + '"><span>' + d.m.txt + (d.other && !d.m.win && !d.c.win ? ' · <em style="color:var(--celeste)">' + d.other + '</em>' : '') + '</span>' + mBadge + '</div>' +
        '<div class="' + cClass + '"><span>' + d.c.txt + '</span>' + cBadge + '</div>';

      wrap.appendChild(row);
    });
  })();

  // =========================================================================
  // 14. NAVIGATION, PROGRESS BAR & METHODOLOGY MODAL
  // =========================================================================
  const progressFill = document.getElementById('storyProgressFill');
  const navLinks = document.querySelectorAll('.nav-links a');
  const sections = ['intro', 'champions', 'mundial', 'messi-cr7', 'conclusion'].map(id => document.getElementById(id));

  function onScroll() {
    const docH = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docH > 0 ? Math.min(100, Math.max(0, (window.scrollY / docH) * 100)) : 0;
    progressFill.style.width = pct.toFixed(1) + '%';

    let currentId = 'intro';
    const offset = 150;
    sections.forEach(sec => {
      if (sec && sec.getBoundingClientRect().top <= offset) currentId = sec.id;
    });
    navLinks.forEach(a => {
      a.classList.toggle('active', a.getAttribute('href') === '#' + currentId);
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Mobile drawer
  const mobileBtn = document.getElementById('mobileMenuBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');
  mobileBtn.addEventListener('click', () => {
    const open = mobileDrawer.classList.toggle('open');
    mobileBtn.setAttribute('aria-expanded', String(open));
  });
  mobileDrawer.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      mobileDrawer.classList.remove('open');
      mobileBtn.setAttribute('aria-expanded', 'false');
    });
  });

  // Modal
  const modal = document.getElementById('methodologyModal');
  const openBtns = [document.getElementById('openMethodologyBtn'), document.getElementById('openMethodologyFooterBtn')];
  const closeModalBtn = document.getElementById('closeModalBtn');

  openBtns.forEach(b => b && b.addEventListener('click', () => modal.classList.add('open')));
  closeModalBtn.addEventListener('click', () => modal.classList.remove('open'));
  modal.addEventListener('click', (e) => { if (e.target === modal) modal.classList.remove('open'); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') modal.classList.remove('open'); });
})();
