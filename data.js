// =====================================================
//  DATA FILE - This is the ONLY file you edit to add content.
//  Copy one block, paste it below, and change the text.
//
//  type   : "movie" or "series"
//  date   : YYYY-MM-DD (year-month-day)
//  phase  : 1 to 6 (number)
//  poster : path to your image, e.g. "images/iron-man.jpg"
//           (if the image is missing, a placeholder is shown)
//  watch  : optional link to an OFFICIAL platform (or leave "")
//
//  Remember the comma after each closing brace }, except
//  you may leave it off the very last one.
// =====================================================

const items = [
  {
    title: "Iron Man",
    type: "movie",
    date: "2008-05-02",
    phase: 1,
    duration: "2h 6m",
    poster: "images/movie-poster/iron-man.jpg",
    plot: "Billionaire inventor Tony Stark is captured and forced to build a weapon. Instead, he builds a powered suit of armor to escape and starts a new life as a hero.",
    watch: [
      { platform: "jiohotstar", url: "https://www.hotstar.com/in/movies/iron-man/1660000038" },
      { platform: "netflix",    url: "https://www.netflix.com/in/title/70080038" }
    ]
  },
  {
    title: "The Incredible Hulk",
    type: "movie",
    date: "2008-06-13",
    phase: 1,
    duration: "1h 52m",
    poster: "images/movie-poster/incrediblehulk.webp",
    plot: "An experiment gone wrong turns Dr. Bruce Banner into a hulking green monster when he grows angry and makes him a target of the military.",
    watch: [
      { platform: "jiohotstar", url: "https://www.hotstar.com/in/movies/the-incredible-hulk/1000046231" },
      { platform: "netflix",    url: "https://www.netflix.com/in/title/70087537" }
    ]
  },
  {
    title: "Iron Man 2",
    type: "movie",
    date: "2010-05-07",
    phase: 1,
    duration: "2h 5m",
    poster: "images/movie-poster/ironman2.jpg",
    plot: "Tony Stark is under pressure from various sources, to share his technology with the world. And, he needs to find a way to deal with his enemies.",
    watch: [
      { platform: "jiohotstar", url: "https://www.hotstar.com/in/movies/iron-man-2/1660000039" },
      { platform: "netflix",    url: "https://www.netflix.com/title/70111470" }
    ]
  },
  {
    title: "Thor",
    type: "movie",
    date: "2011-05-06",
    phase: 1,
    duration: "1h 54m",
    poster: "images/movie-poster/thor.webp",
    plot: "The powerful, but arrogant god Thor, is cast out of Asgard to live amongst humans on Earth, where he soon becomes one of their finest defenders.",
    watch: [
      { platform: "jiohotstar", url: "https://www.hotstar.com/in/movies/thor/1660000044" },
      { platform: "netflix",    url: "https://www.netflix.com/title/70141586" }
    ]
  },
  {
    title: "Captain America: The First Avenger",
    type: "movie",
    date: "2011-07-22",
    phase: 1,
    duration: "2h 4m",
    poster: "images/movie-poster/captainamerica2011.jpg",
    plot: "During World War II, frail weakling Steve Rogers volunteers for scientific experiments that turn him into Allied super soldier Captain America.",
    watch: [
      { platform: "jiohotstar", url: "https://www.hotstar.com/in/movies/captain-america-the-first-avenger/1660000034" },
      { platform: "netflix",    url: "https://www.netflix.com/in/title/70153850" }
    ]
  },
  {
    title: "The Avengers",
    type: "movie",
    date: "2012-05-04",
    phase: 1,
    duration: "2h 23m",
    poster: "images/movie-poster/theavengers.webp",
    plot: "Earth's mightiest heroes must learn to work together when Loki arrives with an alien army to conquer the planet.",
    watch: [
      { platform: "jiohotstar", url: "https://www.hotstar.com/in/movies/marvels-the-avengers/1660000015" },
      { platform: "netflix",    url: "https://www.netflix.com/in/title/70217913" }
    ]
  },
  {
    title: "Iron Man 3",
    type: "movie",
    date: "2013-05-03",
    phase: 2,
    duration: "2h 10m",
    poster: "images/movie-poster/ironman3.webp",
    plot: "When Tony Stark/Iron Man finds his world reduced to rubble, one question haunts him: Does the man make the suit, or does the suit make the man?",
    watch: [
      { platform: "jiohotstar", url: "https://www.hotstar.com/in/movies/iron-man-3/1660000042" },
      { platform: "netflix",    url: "https://www.netflix.com/in/title/70243360" }
    ]
  },
  {
    title: "Thor: The Dark World",
    type: "movie",
    date: "2013-11-08",
    phase: 2,
    duration: "1h 52m",
    poster: "images/movie-poster/thordw.webp",
    plot: "The God of Thunder strikes again as he fights to save the Nine Realms from mysterious villain Malekith, who plans to make the entire universe go dark.",
    watch: [
      { platform: "jiohotstar", url: "https://www.hotstar.com/in/movies/thor-the-dark-world/1260018142" },
      { platform: "netflix",    url: "https://www.netflix.com/in/title/70276333" }
    ]
  },
  {
    title: "Captain America: The Winter Soldier",
    type: "movie",
    date: "2014-04-04",
    phase: 2,
    duration: "2h 16m",
    poster: "images/movie-poster/twsoldier.jpg",
    plot: "When a deadly new foe surfaces, an increasingly restless Steve Rogers transforms into Captain America and allies with Black Widow.",
    watch: [
      { platform: "jiohotstar", url: "https://www.hotstar.com/in/movies/captain-america-the-winter-soldier/1260016410" },
      { platform: "netflix",    url: "https://www.netflix.com/in/title/70293704" }
    ]
  },
  {
    title: "Guardians of the Galaxy",
    type: "movie",
    date: "2014-08-01",
    phase: 2,
    duration: "2h 2m",
    poster: "images/movie-poster/gotg.webp",
    plot: "On the run from intergalactic warlord Ronan, hotshot space pilot Peter Quill unites a ragtag band of oddballs to form a team of unlikely heroes.",
    watch: [
      { platform: "jiohotstar", url: "https://www.hotstar.com/in/movies/guardians-of-the-galaxy/1260018294" },
      { platform: "netflix",    url: "https://www.netflix.com/in/title/70301645" }
    ]
  },
  {
    title: "Avengers: Age of Ultron",
    type: "movie",
    date: "2015-05-01",
    phase: 2,
    duration: "2h 21m",
    poster: "images/movie-poster/ageofultron.webp",
    plot: "Tony Stark builds an Al system named Ultron, and when things go wrong, it's up to Earth's mightiest heroes to stop the villain from enacting his terrible plan.",
    watch: [
      { platform: "jiohotstar", url: "https://www.hotstar.com/in/movies/marvels-avengers-age-of-ultron/1260018315" },
      { platform: "netflix",    url: "https://www.netflix.com/in/title/80023638" }
    ]
  },
  {
    title: "Ant-Man",
    type: "movie",
    date: "2015-07-17",
    phase: 2,
    duration: "1h 57m",
    poster: "images/movie-poster/antman.webp",
    plot: "A paroled thief steals a suit that can shrink him to insect-size with superhuman strength, but a rival uses the same technology as a weapon of war.",
    watch: [
      { platform: "jiohotstar", url: "https://www.hotstar.com/in/movies/ant-man/1260018141" },
      { platform: "netflix",    url: "https://www.netflix.com/in/title/80036148" }
    ]
  },
  {
    title: "Captain America: Civil War",
    type: "movie",
    date: "2016-05-06",
    phase: 3,
    duration: "2h 27m",
    poster: "images/movie-poster/civilwar.webp",
    plot: "It's Avengers vs. Avengers when Captain America fights to keep his superhero friends independent, while his pal Iron Man supports government control.",
    watch: [
      { platform: "jiohotstar", url: "https://www.hotstar.com/in/movies/captain-america-civil-war/1260016768" },
      { platform: "netflix",    url: "https://www.netflix.com/in/title/80088567" }
    ]
  },
  {
    title: "Doctor Strange",
    type: "movie",
    date: "2016-11-04",
    phase: 3,
    duration: "1h 55m",
    poster: "images/movie-poster/strange.webp",
    plot: "After a debilitating accident, a brilliant but arrogant neurosurgeon hopes to heal by learning the magical arts from an ancient mystic.",
    watch: [
      { platform: "jiohotstar", url: "https://www.hotstar.com/in/movies/doctor-strange/1260018179" },
      { platform: "netflix",    url: "https://www.netflix.com/in/title/80108237" }
    ]
  },
  {
    title: "Guardians of the Galaxy Vol. 2",
    type: "movie",
    date: "2017-05-05",
    phase: 3,
    duration: "2h 16m",
    poster: "images/movie-poster/gotg2.webp",
    plot: "The ragtag, wisecracking band of miscreants known as the Guardians of the Galaxy return to unravel the mystery of Peter Quill's origins.",
    watch: [
      { platform: "jiohotstar", url: "https://www.hotstar.com/in/movies/guardians-of-the-galaxy-vol-2/1260018295" },
      { platform: "netflix",    url: "https://www.netflix.com/in/title/80156386" }
    ]
  },
  {
    title: "Spider-Man: Homecoming",
    type: "movie",
    date: "2017-07-07",
    phase: 3,
    duration: "2h 13m",
    poster: "images/movie-poster/smhome.webp",
    plot: "Peter Parker returns to routine life as a high schooler until the Vulture's arrival gives him the chance to prove himself as a web-slinging superhero.",
    watch: [
      { platform: "jiohotstar", url: "https://www.hotstar.com/in/movies/spider-man-homecoming/1271667616" },
      { platform: "netflix",    url: "https://www.netflix.com/in/title/80166369" }
    ]
  },
  {
    title: "Thor: Ragnarok",
    type: "movie",
    date: "2017-11-03",
    phase: 3,
    duration: "2h 10m",
    poster: "images/movie-poster/ragnarok.webp",
    plot: "To save Asgard from a bloodthirsty goddess of death, the mighty Thor will have to battle his way to freedom and find a way back home.",
    watch: [
      { platform: "jiohotstar", url: "https://www.hotstar.com/in/movies/thor-ragnarok/1660010577" },
      { platform: "netflix",    url: "https://www.netflix.com/title/80186608" }
    ]
  },
  {
    title: "Black Panther",
    type: "movie",
    date: "2018-02-16",
    phase: 3,
    duration: "2h 14m",
    poster: "images/movie-poster/bpanther.webp",
    plot: "T'Challa, heir to the hidden kingdom of Wakanda, must lead his people into a new future and confront a challenger from his country's past.",
    watch: [
      { platform: "jiohotstar", url: "https://www.hotstar.com/in/movies/black-panther/1660010672" },
      { platform: "netflix",    url: "https://www.netflix.com/title/80201906" }
    ]
  },
  {
    title: "Avengers: Infinity War",
    type: "movie",
    date: "2018-04-27",
    phase: 3,
    duration: "2h 29m",
    poster: "images/movie-poster/infinitywar.webp",
    plot: "With the powerful Thanos on the verge of raining destruction upon the universe, the Avengers risk everything in the ultimate showdown of all time.",
    watch: [
      { platform: "jiohotstar", url: "https://www.hotstar.com/in/movies/avengers-infinity-war/1660010677" },
      { platform: "netflix",    url: "https://www.netflix.com/title/80219127" }
    ]
  },
  {
    title: "Ant-Man and the Wasp",
    type: "movie",
    date: "2018-07-06",
    phase: 3,
    duration: "1h 58m",
    poster: "images/movie-poster/wasp.webp",
    plot: "Accompanied by Hope van Dyne and Dr. Hank Pym, Scott Lang must once again don the Ant-Man suit and fight alongside the Wasp.",
    watch: [
      { platform: "jiohotstar", url: "https://www.hotstar.com/in/movies/ant-man-and-the-wasp/1660010696" },
      { platform: "netflix",    url: "https://www.netflix.com/title/80220813" }
    ]
  },
  {
    title: "Captain Marvel",
    type: "movie",
    date: "2019-03-08",
    phase: 3,
    duration: "2h 4m",
    poster: "images/movie-poster/cmarvel.webp",
    plot: "Carol Danvers becomes one of the universe's most powerful heroes when Earth is caught in the middle of a galactic war between two alien races.",
    watch: [
      { platform: "jiohotstar", url: "https://www.hotstar.com/in/movies/captain-marvel/1260014878" },
      { platform: "netflix",    url: "https://www.netflix.com/title/80221445" }
    ]
  },
  {
    title: "Avengers: Endgame",
    type: "movie",
    date: "2019-04-26",
    phase: 3,
    duration: "3h 1m",
    poster: "images/movie-poster/endgame.webp",
    plot: "After the devastating events of the Infinity War, the Avengers assemble once more to reverse Thanos' actions and restore balance to the universe.",
    watch: [
      { platform: "jiohotstar", url: "https://www.hotstar.com/in/movies/avengers-endgame/1260013556" },
      { platform: "primevideo", url: "https://www.primevideo.com/detail/0P5699HX4S6UTRBOYYMCIGWTK3" }
    ]
  },
  {
    title: "Spider-Man: Far From Home",
    type: "movie",
    date: "2019-07-02",
    phase: 3,
    duration: "2h 9m",
    poster: "images/movie-poster/ffhome.webp",
    plot: "Even your friendly neighborhood superhero can use a vacation. But a new threat forces Peter Parker to swing into action during a school trip to Europe.",
    watch: [
      { platform: "jiohotstar", url: "https://www.hotstar.com/in/movies/spider-man-far-from-home/1271663449" },
      { platform: "netflix",    url: "https://www.netflix.com/in/title/81055822" }
    ]
  },
  {
    title: "WandaVision",
    type: "series",
    date: "2021-01-15",
    phase: 4,
    duration: "9 episodes • 5h 16m",
    poster: "images/movie-poster/wandavision.webp",
    plot: "Blends the style of classic sitcoms with the MCU in which Wanda Maximoff and Vision live an ideal suburban life until they begin to suspect that everything is not as it seems.",
    episodes: [
      { title: "Episode 1: Filmed Before a Live Studio Audience", duration: "26m" },
      { title: "Episode 2: Don't Touch That Dial", duration: "33m" },
      { title: "Episode 3: Now in Color", duration: "30m" },
      { title: "Episode 4: We Interrupt This Program", duration: "32m" },
      { title: "Episode 5: On a Very Special Episode...", duration: "38m" },
      { title: "Episode 6: All-New Halloween Spooktacular!", duration: "34m" },
      { title: "Episode 7: Breaking the Fourth Wall", duration: "34m" },
      { title: "Episode 8: Previously On", duration: "43m" },
      { title: "Episode 9: The Series Finale", duration: "46m" }
    ],
    watch: [
      { platform: "jiohotstar", url: "https://www.hotstar.com/in/shows/wandavision/1260051344" }
    ]
  },
  {
    title: "The Falcon and the Winter Soldier",
    type: "series",
    date: "2021-03-19",
    phase: 4,
    duration: "6 episodes • 5h 0m",
    poster: "images/movie-poster/ftws.webp",
    plot: "After receiving Captain America's Shield, Sam Wilson, also known as the Falcon, teams up with Bucky Barnes, the Winter Soldier, and together they embark on various thrilling adventures.",
    episodes: [
      { title: "Episode 1: New World Order", duration: "47m" },
      { title: "Episode 2: The Star-Spangled Man", duration: "47m" },
      { title: "Episode 3: Power Broker", duration: "50m" },
      { title: "Episode 4: The Whole World Is Watching", duration: "51m" },
      { title: "Episode 5: Truth", duration: "57m" },
      { title: "Episode 6: One World, One People", duration: "48m" }
    ],
    watch: [
      { platform: "jiohotstar", url: "https://www.hotstar.com/in/shows/the-falcon-and-the-winter-soldier/1260055670" }
    ]
  },
   {
    title: "Loki Season 1",
    type: "series",
    date: "2021-06-09",
    phase: 4,
    duration: "6 episodes • 4h 44m",
    poster: "images/movie-poster/loki.webp",
    plot: "After stealing the Tesseract, Loki comes into contact with a mysterious organization that gives him an ominous ultimatum, either fix the timeline or cease to exist completely.",
    episodes: [
      { title: "Episode 1: Glorious Purpose", duration: "50m" },
      { title: "Episode 2: The Variant", duration: "53m" },
      { title: "Episode 3: Lamentis", duration: "41m" },
      { title: "Episode 4: The Nexus Event", duration: "47m" },
      { title: "Episode 5: Journey into Mystery", duration: "48m" },
      { title: "Episode 6: For All Time. Always.", duration: "45m" }
    ],
    watch: [
      { platform: "jiohotstar", url: "https://www.hotstar.com/in/shows/loki/1260063451" }
    ]
  },
  {
    title: "What If...? Season 1",
    type: "series",
    date: "2021-08-11",
    phase: 4,
    duration: "9 episodes • 4h 41m",
    poster: "images/movie-poster/whatif.webp",
    plot: "Reimagining noteworthy events in the Marvel Cinematic Universe and creating a multiverse of infinite possibilities.",
    episodes: [
      { title: "Episode 1: What If... Captain Carter Were the First Avenger?", duration: "31m" },
      { title: "Episode 2: What If... T'Challa Became a Star-Lord?", duration: "32m" },
      { title: "Episode 3: What If... the World Lost Its Mightiest Heroes?", duration: "30m" },
      { title: "Episode 4: What If... Doctor Strange Lost His Heart Instead of His Hands?", duration: "34m" },
      { title: "Episode 5: What If... Zombies?!", duration: "30m" },
      { title: "Episode 6: What If... Killmonger Rescued Tony Stark?", duration: "31m" },
      { title: "Episode 7: What If... Thor Were an Only Child?", duration: "32m" },
      { title: "Episode 8: What If... Ultron Won?", duration: "28m" },
      { title: "Episode 9: What If... the Watcher Broke His Oath?", duration: "33m" }
    ],
    watch: [
      { platform: "jiohotstar", url: "https://www.hotstar.com/in/shows/what-if/1260066057" }
    ]
  },
  {
    title: "Black Widow",
    type: "movie",
    date: "2021-07-09",
    phase: 4,
    duration: "2h 14m",
    poster: "images/movie-poster/blackwidow.webp",
    plot: "Natasha Romanoff aka Black Widow confronts the darker parts of her ledger when a dangerous conspiracy with ties to her past arises.",
    watch: [
      { platform: "jiohotstar", url: "https://www.hotstar.com/in/movies/black-widow/1260067485" },
      { platform: "netflix", url: "https://www.netflix.com/title/81198579" }
    ]
  },
  {
    title: "Shang-Chi and the Legend of the Ten Rings",
    type: "movie",
    date: "2021-09-03",
    phase: 4,
    duration: "2h 12m",
    poster: "images/movie-poster/shangchi.webp",
    plot: "Shang-Chi, a martial arts master, must confront the past he thought he left behind when he is drawn into the web of the mysterious Ten Rings organization.",
    watch: [
      { platform: "jiohotstar", url: "https://www.hotstar.com/in/movies/shangchi-and-the-legend-of-the-ten-rings/1260072682" },
      { platform: "primevideo", url: "https://www.primevideo.com/detail/0LI8OSE58NO8U2RUAF3P9XM62J" }
    ]
  },
  {
    title: "Eternals",
    type: "movie",
    date: "2021-11-05",
    phase: 4,
    duration: "2h 36m",
    poster: "images/movie-poster/eternals.webp",
    plot: "The saga of the Eternals, a race of immortal beings who lived on Earth and shaped its history, and civilization.",
    watch: [
      { platform: "jiohotstar", url: "https://www.hotstar.com/in/movies/eternals/1260077949" },
      { platform: "primevideo", url: "https://www.primevideo.com/detail/0HI2J93Y6PMGJCM0X52BR28R0Y" }
    ]
  },
  {
    title: "Spider-Man: No Way Home",
    type: "movie",
    date: "2021-12-17",
    phase: 4,
    duration: "2h 28m",
    poster: "images/movie-poster/nowayhome.webp",
    plot: "Peter Parker's identity is exposed, unleashing multiverse villains and forcing him to make a life-changing sacrifice to save everyone.",
    watch: [
      { platform: "jiohotstar", url: "https://www.hotstar.com/in/movies/spider-man-no-way-home/1271661204" },
      { platform: "netflix", url: "https://www.netflix.com/in/title/81465707" }
    ]
  },
  {
    title: "Doctor Strange in the Multiverse of Madness",
    type: "movie",
    date: "2022-05-06",
    phase: 4,
    duration: "2h 6m",
    poster: "images/movie-poster/mofmad.webp",
    plot: "When the Multiverse is unlocked, Doctor Strange must enlist help from old and new allies in order to confront a surprising adversary.",
    watch: [
      { platform: "jiohotstar", url: "https://www.hotstar.com/in/movies/doctor-strange-in-the-multiverse-of-madness/1260103761" },
      { platform: "primevideo", url: "https://www.primevideo.com/detail/0G06KFNM6QOVPT5CCA7GJRD5O7" }
    ]
  },
  {
    title: "Hawkeye",
    type: "series",
    date: "2021-11-24",
    phase: 4,
    duration: "6 episodes • 4h 34m",
    poster: "images/movie-poster/hawkeye.webp",
    plot: "Clint Barton and Kate Bishop shoot a few arrows and try to avoid becoming the target themselves.",
    episodes: [
      { title: "Episode 1: Never Meet Your Heroes", duration: "47m" },
      { title: "Episode 2: Hide and Seek", duration: "49m" },
      { title: "Episode 3: Echoes", duration: "41m" },
      { title: "Episode 4: Partners, Am I Right?", duration: "38m" },
      { title: "Episode 5: Ronin", duration: "42m" },
      { title: "Episode 6: So This Is Christmas?", duration: "59m" }
    ],
    watch: [
      { platform: "jiohotstar", url: "https://www.hotstar.com/in/shows/hawkeye/1260073683" }
    ]
  },
  {
    title: "Moon Knight",
    type: "series",
    date: "2022-03-30",
    phase: 4,
    duration: "6 episodes • 4h 45m",
    poster: "images/movie-poster/moonknight.webp",
    plot: "Moon Knight follows Steven Grant, a mild-mannered gift-shop employee, who becomes plagued with blackouts and memories of another life.",
    episodes: [
      { title: "Episode 1: The Goldfish Problem", duration: "45m" },
      { title: "Episode 2: Summon the Suit", duration: "50m" },
      { title: "Episode 3: The Friendly Type", duration: "50m" },
      { title: "Episode 4: The Tomb", duration: "51m" },
      { title: "Episode 5: Asylum", duration: "47m" },
      { title: "Episode 6: Gods and Monsters", duration: "42m" }
    ],
    watch: [
      { platform: "jiohotstar", url: "https://www.hotstar.com/in/shows/moon-knight/1260089681" }
    ]
  },
  {
    title: "Ms. Marvel",
    type: "series",
    date: "2022-06-08",
    phase: 4,
    duration: "6 episodes • 4h 29m",
    poster: "images/movie-poster/msmarvel.webp",
    plot: "Kamala Khan, a fan of the Avengers, particularly Carol Danvers, struggles to fit in until she gains her own powers.",
    episodes: [
      { title: "Episode 1: Generation Why", duration: "47m" },
      { title: "Episode 2: Crushed", duration: "48m" },
      { title: "Episode 3: Destined", duration: "45m" },
      { title: "Episode 4: Seeing Red", duration: "45m" },
      { title: "Episode 5: Time and Again", duration: "38m" },
      { title: "Episode 6: No Normal", duration: "46m" }
    ],
    watch: [
      { platform: "jiohotstar", url: "https://www.hotstar.com/in/shows/ms-marvel/1260098459" }
    ]
  },
  {
    title: "She-Hulk: Attorney at Law",
    type: "series",
    date: "2022-08-18",
    phase: 4,
    duration: "9 episodes • 4h 40m",
    poster: "images/movie-poster/shehulk.webp",
    plot: "Jennifer Walters, an attorney specialising in superhuman-oriented legal cases, must navigate the complicated life of a single, green 6-foot-7-inch hulk.",
    episodes: [
      { title: "Episode 1: A Normal Amount of Rage", duration: "35m" },
      { title: "Episode 2: Superhuman Law", duration: "27m" },
      { title: "Episode 3: The People vs. Emil Blonsky", duration: "32m" },
      { title: "Episode 4: Is This Not Real Magic?", duration: "33m" },
      { title: "Episode 5: Mean, Green, and Straight Poured into These Jeans", duration: "28m" },
      { title: "Episode 6: Just Jen", duration: "28m" },
      { title: "Episode 7: The Retreat", duration: "32m" },
      { title: "Episode 8: Ribbit and Rip It", duration: "33m" },
      { title: "Episode 9: Whose Show Is This?", duration: "32m" }
    ],
    watch: [
      { platform: "jiohotstar", url: "https://www.hotstar.com/in/shows/she-hulk-attorney-at-law/1260103788" }
    ]
  },
  {
    title: "Thor: Love and Thunder",
    type: "movie",
    date: "2022-07-08",
    phase: 4,
    duration: "1h 59m",
    poster: "images/movie-poster/thor4.webp",
    plot: "Thor teams up with King Valkyrie, Korg and ex-girlfriend-turned-Mighty-Thor Jane Foster to take on a galactic killer known as Gorr the God Butcher.",
    watch: [
      { platform: "jiohotstar", url: "https://www.hotstar.com/in/movies/thor-love-and-thunder/1260110008" },
      { platform: "primevideo", url: "https://www.primevideo.com/detail/0NH1IXGP1Q3KPHFFI00DRHOR4I" }
    ]
  },
  {
    title: "Black Panther: Wakanda Forever",
    type: "movie",
    date: "2022-11-11",
    phase: 4,
    duration: "2h 41m",
    poster: "images/movie-poster/wakanda.webp",
    plot: "Queen Ramonda, Shuri, M’Baku, Okoye and the mighty Dora Milaje fight to protect their nation from intervening world powers after the death of beloved King T’Challa. Banding together with War Dog Nakia and Everett Ross, the heroes strive to forge a new path.",
    watch: [
      { platform: "jiohotstar", url: "https://www.hotstar.com/in/movies/black-panther-wakanda-forever/1260118821" },
      { platform: "primevideo", url: "https://www.primevideo.com/detail/0HPHTOHGEPPDRBHPX9V4NLBVWC" }
    ]
  },
  {
    title: "Werewolf by Night",
    type: "special",
    date: "2022-10-07",
    phase: 4,
    duration: "53m",
    poster: "images/movie-poster/werewolf.webp",
    plot: "On a dark and somber night, a secret cabal of monster hunters emerge from the shadows and gather at the foreboding Bloodstone Temple following the death of their leader.",
    watch: [
      { platform: "jiohotstar", url: "https://www.hotstar.com/in/movies/werewolf-by-night/1260111093" }
    ]
  },
  {
    title: "The Guardians of the Galaxy Holiday Special",
    type: "special",
    date: "2022-11-25",
    phase: 4,
    duration: "42m",
    poster: "images/movie-poster/gotghs.webp",
    plot: "On a mission to make Christmas unforgettable for Quill, the Guardians head to Earth in search of the perfect present.",
    watch: [
      { platform: "jiohotstar", url: "https://www.hotstar.com/in/movies/the-guardians-of-the-galaxy-holiday-special/1260111097" }
    ]
  },
  {
    title: "I Am Groot Season 1",
    type: "short",
    date: "2022-08-10",
    phase: 4,
    duration: "5 episodes • 28m",
    poster: "images/movie-poster/groot.webp",
    plot: "There's no guarding the galaxy from this mischievous toddler! Get ready as Baby Groot takes center stage in his very own collection of shorts, exploring his glory days growing up—and getting into trouble—among the stars.",
    episodes: [
      { title: "Episode 1: Groot's First Steps", duration: "6m" },
      { title: "Episode 2: The Little Guy", duration: "5m" },
      { title: "Episode 3: Groot's Pursuit", duration: "6m" },
      { title: "Episode 4: Groot Takes a Bath", duration: "6m" },
      { title: "Episode 5: Magnum Opus", duration: "5m" }
    ],
    watch: [
      { platform: "appletv", url: "https://tv.apple.com/us/show/i-am-groot/umc.cmc.6vlwlmdy2y6whoiu7bw4kmznq" }
    ]
  },
  {
    title: "Ant-Man and the Wasp: Quantumania",
    type: "movie",
    date: "2023-02-17",
    phase: 5,
    duration: "2h 4m",
    poster: "images/movie-poster/antmanq.webp",
    plot: "Ant-Man and The Wasp, together with their families, explore the Quantum Realm and embark on an adventure that pushes them beyond what they thought possible.",
    watch: [
      { platform: "jiohotstar", url: "https://www.hotstar.com/in/movies/ant-man-and-the-wasp-quantumania/1260140795" },
      { platform: "primevideo", url: "https://www.primevideo.com/detail/0GX88EWUVKIC894NNR2ICM9K2X" }
    ]
  },
  {
    title: "Guardians of the Galaxy Vol. 3",
    type: "movie",
    date: "2023-05-05",
    phase: 5,
    duration: "2h 30m",
    poster: "images/movie-poster/gotg3.webp",
    plot: "Peter Quill rallies his unlikely team to embark on a dicey, action-packed mission to protect one of their own. And a new force threatens to bring the Guardians down for good.",
    watch: [
      { platform: "jiohotstar", url: "https://www.hotstar.com/in/movies/guardians-of-the-galaxy-vol-3/1260143699" },
      { platform: "primevideo", url: "https://www.primevideo.com/detail/0JQXZSUQ2REB90BOD1AOS5ND3E" }
    ]
  },
  {
    title: "Secret Invasion",
    type: "series",
    date: "2023-06-21",
    phase: 5,
    duration: "6 episodes • 4h 29m",
    poster: "images/movie-poster/secret.webp",
    plot: "Nick Fury learns of a secret invasion of Earth by a faction of shapeshifting Skrulls; Fury joins his allies, and together they race against time to thwart an imminent Skrull invasion and save humanity.",
    episodes: [
      { title: "Episode 1: Resurrection", duration: "52m" },
      { title: "Episode 2: Promises", duration: "55m" },
      { title: "Episode 3: Betrayed", duration: "41m" },
      { title: "Episode 4: Beloved", duration: "35m" },
      { title: "Episode 5: Harvest", duration: "36m" },
      { title: "Episode 6: Home", duration: "35m" }
    ],
    watch: [
      { platform: "jiohotstar", url: "https://www.hotstar.com/in/shows/secret-invasion/1260111182" }
    ]
  },
  {
    title: "Loki Season 2",
    type: "series",
    date: "2023-10-05",
    phase: 5,
    duration: "6 episodes • 4h 55m",
    poster: "images/movie-poster/loki.webp",
    plot: "Loki Season 2 picks up in the aftermath of the shocking season finale when Loki finds himself in a battle for the soul of the Time Variance Authority.",
    episodes: [
      { title: "Episode 1: Ouroboros", duration: "45m" },
      { title: "Episode 2: Breaking Brad", duration: "49m" },
      { title: "Episode 3: 1893", duration: "53m" },
      { title: "Episode 4: Heart of the TVA", duration: "48m" },
      { title: "Episode 5: Science/Fiction", duration: "44m" },
      { title: "Episode 6: Glorious Purpose", duration: "56m" }
    ],
    watch: [
      { platform: "jiohotstar", url: "https://www.hotstar.com/in/shows/loki/1260063451" }
    ]
  },
  {
    title: "What If...? Season 2",
    type: "series",
    date: "2023-12-22",
    phase: 5,
    duration: "9 episodes • 4h 25m",
    poster: "images/movie-poster/whatif.webp",
    plot: "In the second season, the Watcher continues to explore more strange worlds, meeting new heroes and keeping the multiverse safe.",
    episodes: [
      { title: "Episode 1: What If... Nebula Joined the Nova Corps?", duration: "28m" },
      { title: "Episode 2: What If... Peter Quill Attacked Earth's Mightiest Heroes?", duration: "29m" },
      { title: "Episode 3: What If... Happy Hogan Saved Christmas?", duration: "27m" },
      { title: "Episode 4: What If... What If... Iron Man Crashed into the Grandmaster?", duration: "31m" },
      { title: "Episode 5: What If... Captain Carter Fought the Hydra Stomper?", duration: "30m" },
      { title: "Episode 6: What If... Kahhori Reshaped the World?", duration: "32m" },
      { title: "Episode 7: What If... Hela Found the Ten Rings?", duration: "28m" },
      { title: "Episode 8: What If... the Avengers Assembled in 1602?", duration: "29m" },
      { title: "Episode 9: What If... Strange Supreme Intervened?", duration: "31m" }
    ],
    watch: [
      { platform: "jiohotstar", url: "https://www.hotstar.com/in/shows/what-if/1260066057" }
    ]
  },
  {
    title: "What If...? Season 3",
    type: "series",
    date: "2024-12-22",
    phase: 5,
    duration: "8 episodes • 3h 52m",
    poster: "images/movie-poster/whatif.webp",
    plot: "The series returns in Season 3 for its culminating adventure through the Multiverse. Watch as classic characters make unexpected choices.",
    episodes: [
      { title: "Episode 1: What If... the Hulk Fought the Mech Avengers?", duration: "28m" },
      { title: "Episode 2: What If... Agatha Went to Hollywood?", duration: "28m" },
      { title: "Episode 3: What If... the Red Guardian Stopped the Winter Soldier?", duration: "30m" },
      { title: "Episode 4: What If... What If... Howard the Duck Got Hitched?", duration: "29m" },
      { title: "Episode 5: What If... the Emergence Destroyed the Earth?", duration: "30m" },
      { title: "Episode 6: What If... 1872?", duration: "30m" },
      { title: "Episode 7: What If... the Watcher Disappeared?", duration: "25m" },
      { title: "Episode 8: What If... What If?", duration: "32m" }
    ],
    watch: [
      { platform: "jiohotstar", url: "https://www.hotstar.com/in/shows/what-if/1260066057" }
    ]
  },
  {
    title: "The Marvels",
    type: "movie",
    date: "2023-11-10",
    phase: 5,
    duration: "1h 45m",
    poster: "images/movie-poster/marvels.webp",
    plot: "Captain Marvel joins forces with her estranged niece, astronaut Captain Monica Rambeau and super-fan Kamala Khan, aka Ms. Marvel to save the universe.",
    watch: [
      { platform: "jiohotstar", url: "https://www.hotstar.com/in/movies/the-marvels/1260167860" },
      { platform: "primevideo", url: "https://www.primevideo.com/detail/0HAEG3W82VFPNUWNV6ZB2PEVK1" }
    ]
  },
  {
    title: "Deadpool & Wolverine",
    type: "movie",
    date: "2024-07-26",
    phase: 5,
    duration: "2h 8m",
    poster: "images/movie-poster/dpw.webp",
    plot: "His days as Deadpool behind him, Wade toils away. But a sudden threat has him reluctantly suiting up as he tries to convince Wolverine... oh hell, just watch.",
    watch: [
      { platform: "jiohotstar", url: "https://www.hotstar.com/in/movies/deadpool-and-wolverine/1271305185" },
      { platform: "primevideo", url: "https://www.primevideo.com/detail/0H9527P9L3A8T3L1YPJXZVDWWG" }
    ]
  },
  {
    title: "Captain America: Brave New World",
    type: "movie",
    date: "2025-02-14",
    phase: 5,
    duration: "1h 58m",
    poster: "images/movie-poster/brave.webp",
    plot: "As he takes on the mantle of Captain America, Sam Wilson soon finds himself in the middle of an international incident. In a race against time, Sam must unravel a nefarious global plot before the true mastermind has the entire world seeing red.",
    watch: [
      { platform: "jiohotstar", url: "https://www.hotstar.com/in/movies/captain-america-brave-new-world/1271337438" },
      { platform: "primevideo", url: "https://www.primevideo.com/detail/0PQWXONK7YBT2JKTFUF0ZXAKNF" }
    ]
  },
  {
    title: "Echo",
    type: "series",
    date: "2024-01-09",
    phase: 5,
    duration: "5 episodes • 3h 20m",
    poster: "images/movie-poster/echo.webp",
    plot: "Maya Lopez's ruthless behaviour in New York City catches up with her in her hometown. She must face her past, reconnect with her Native American roots and embrace the meaning of family and community.",
    episodes: [
      { title: "Episode 1: Chafa", duration: "48m" },
      { title: "Episode 2: Lowak", duration: "39m" },
      { title: "Episode 3: Tuklo", duration: "42m" },
      { title: "Episode 4: Taloa", duration: "37m" },
      { title: "Episode 5: Maya", duration: "34m" }
    ],
    watch: [
      { platform: "jiohotstar", url: "https://www.hotstar.com/in/shows/echo/1260157856" }
    ]
  },
  {
    title: "Agatha All Along",
    type: "series",
    date: "2024-09-18",
    phase: 5,
    duration: "9 episodes • 5h 16m",
    poster: "images/movie-poster/agatha.jpg",
    plot: "Set after the events of 'WandaVision', Agatha Harkness recruits some unlikely allies on her quest to regain her former powers and uncover the secrets of the Darkhold.",
    episodes: [
      { title: "Episode 1: Seekest Thou the Road", duration: "39m" },
      { title: "Episode 2: Circle Sewn with Fate / Unlock Thy Hidden Gate", duration: "41m" },
      { title: "Episode 3: Through Many Miles / Of Tricks and Trials", duration: "37m" },
      { title: "Episode 4: If I Can't Reach You / Let My Song Teach You", duration: "40m" },
      { title: "Episode 5: Darkest Hour / Wake Thy Power", duration: "30m" },
      { title: "Episode 6: Familiar by Thy Side", duration: "47m" },
      { title: "Episode 7: Death's Hand in Mine", duration: "34m" },
      { title: "Episode 8: Follow Me My Friend / To Glory at the End", duration: "46m" },
      { title: "Episode 9: Maiden Mother Crone", duration: "38m" }
    ],
    watch: [
      { platform: "jiohotstar", url: "https://www.hotstar.com/in/shows/agatha-all-along/1271321224" }
    ]
  },
  {
    title: "Your Friendly Neighborhood Spider-Man Season 1",
    type: "series",
    date: "2025-01-29",
    phase: 5,
    duration: "10 episodes • 4h 36m",
    poster: "images/movie-poster/yfnsm.jpg",
    plot: "Peter Parker is on his way to becoming a hero, but his path to get there is anything but ordinary.",
    episodes: [
      { title: "Episode 1: Amazing Fantasy", duration: "27m" },
      { title: "Episode 2: The Parker Luck", duration: "26m" },
      { title: "Episode 3: Secret Identity Crisis", duration: "28m" },
      { title: "Episode 4: Hitting the Big Time", duration: "29m" },
      { title: "Episode 5: The Unicorn Unleashed!", duration: "27m" },
      { title: "Episode 6: Duel with the Devil", duration: "27m" },
      { title: "Episode 7: Scorpion Rising", duration: "28m" },
      { title: "Episode 8: Tangled Web", duration: "29m" },
      { title: "Episode 9: Hero or Menace", duration: "27m" },
      { title: "Episode 10: If This Be My Destiny...", duration: "30m" }
    ],
    watch: [
      { platform: "jiohotstar", url: "https://www.hotstar.com/in/shows/your-friendly-neighborhood-spider-man/1271340192" }
    ]
  },
  {
    title: "Daredevil: Born Again Season 1",
    type: "series",
    date: "2025-03-04",
    phase: 5,
    duration: "9 episodes • 7h 6m",
    poster: "images/movie-poster/daredevilborn.webp",
    plot: "Blind Lawyer Matt Murdock fights for justice while Wilson Fisk pursues his campaign as the mayor of New York City, causing their past identities to collide.",
    episodes: [
      { title: "Episode 1: Heaven's Half Hour", duration: "58m" },
      { title: "Episode 2: Optics", duration: "46m" },
      { title: "Episode 3: The Hollow of His Hand", duration: "44m" },
      { title: "Episode 4: Sic Semper Systema", duration: "51m" },
      { title: "Episode 5: With Interest", duration: "39m" },
      { title: "Episode 6: Excessive Force", duration: "42m" },
      { title: "Episode 7: Art for Art's Sake", duration: "40m" },
      { title: "Episode 8: Isle of Joy", duration: "49m" },
      { title: "Episode 9: Straight to Hell", duration: "57m" }
    ],
    watch: [
      { platform: "jiohotstar", url: "https://www.hotstar.com/in/shows/daredevil-born-again/1271337449" }
    ]
  },
  {
    title: "Daredevil: Born Again Season 2",
    type: "series",
    date: "2026-03-24",
    phase: 6,
    duration: "8 episodes • 5h 16m",
    poster: "images/movie-poster/daredevilborn.webp",
    plot: "It sees blind vigilante Matt Murdock / Daredevil gathering allies to resist Wilson Fisk, who is the mayor of New York City, and his Anti-Vigilante Task Force (AVTF).",
    episodes: [
      { title: "Episode 1: The Northern Star", duration: "50m" },
      { title: "Episode 2: Shoot the Moon", duration: "46m" },
      { title: "Episode 3: The Scales & the Sword", duration: "47m" },
      { title: "Episode 4: Gloves Off", duration: "51m" },
      { title: "Episode 5: The Grand Design", duration: "50m" },
      { title: "Episode 6: Requiem", duration: "48m" },
      { title: "Episode 7: The Hateful Darkness", duration: "44m" },
      { title: "Episode 8: The Southern Cross", duration: "51m" }
    ],
    watch: [
      { platform: "jiohotstar", url: "https://www.hotstar.com/in/shows/daredevil-born-again/1271337449" }
    ]
  },
  {
    title: "Ironheart",
    type: "series",
    date: "2025-06-24",
    phase: 5,
    duration: "6 episodes • 4h 55m",
    poster: "images/movie-poster/ironheart.webp",
    plot: "Genius teenage inventor Riri Williams creates the most advanced suit of armour since Iron Man. Her life changes when she starts working with the mysterious Parker Robbins, aka The Hood.",
    episodes: [
      { title: "Episode 1: Take Me Home", duration: "41m" },
      { title: "Episode 2: Will the Real Natalie Please Stand Up?", duration: "47m" },
      { title: "Episode 3: We in Danger, Girl", duration: "53m" },
      { title: "Episode 4: Bad Magic", duration: "50m" },
      { title: "Episode 5: Karma's a Glitch", duration: "56m" },
      { title: "Episode 6: The Past Is the Past", duration: "39m" }
    ],
    watch: [
      { platform: "jiohotstar", url: "https://www.hotstar.com/in/shows/ironheart/1271341039" }
    ]
  },
  {
    title: "I Am Groot Season 2",
    type: "short",
    date: "2023-09-06",
    phase: 5,
    duration: "5 episodes • 21m",
    poster: "images/movie-poster/groot.webp",
    plot: "There's no guarding the galaxy from this mischievous toddler! Get ready as Baby Groot takes center stage in his very own collection of shorts, exploring his glory days growing up—and getting into trouble—among the stars.",
    episodes: [
      { title: "Episode 1: Are You My Groot?", duration: "4m" },
      { title: "Episode 2: Groot Noses Around", duration: "4m" },
      { title: "Episode 3: Groot's Snow Day", duration: "4m" },
      { title: "Episode 4: Groot's Sweet Treat", duration: "4m" },
      { title: "Episode 5: Groot and the Great Prophecy", duration: "5m" }
    ],
    watch: [
      { platform: "appletv", url: "https://tv.apple.com/us/show/i-am-groot/umc.cmc.6vlwlmdy2y6whoiu7bw4kmznq" }
    ]
  },
  {
    title: "Thunderbolts*",
    type: "movie",
    date: "2025-05-02",
    phase: 5,
    duration: "2h 7m",
    poster: "images/movie-poster/tbolts.webp",
    plot: "After being ensnared in a death trap, an unconventional team of antiheroes assembles and embarks on a dangerous mission. Forced to confront the darkest corners of their pasts, will the group tear themselves apart, or find redemption and prevail?",
    watch: [
      { platform: "jiohotstar", url: "https://www.hotstar.com/in/movies/thunderbolts/1271337437" },
      { platform: "primevideo", url: "https://www.primevideo.com/detail/0NHFIZLPDPLA503QCNMNCWG0LH" }
    ]
  },
  {
    title: "The Punisher: One Last Kill",
    type: "special",
    date: "2026-05-12",
    phase: 6,
    duration: "51m",
    poster: "images/movie-poster/punisherlastkill.webp",
    plot: "After avenging his family's deaths, Frank Castle searches for meaning beyond revenge while haunted by ghosts of his past, until he is drawn back into conflict by crime lord Ma Gnucci.",
    watch: [
      { platform: "jiohotstar", url: "https://www.hotstar.com/in/movies/the-punisher-one-last-kill/1271614656" }
    ]
  },
  {
    title: "Eyes of Wakanda",
    type: "series",
    date: "2025-08-01",
    phase: 6,
    duration: "4 episodes • 1h 53m",
    poster: "images/movie-poster/eyesofwakanda.webp",
    plot: "Wakandan warriors who, throughout history, have travelled the world to retrieve dangerous vibranium artefacts.",
    episodes: [
      { title: "Episode 1: Into the Lion's Den", duration: "29m" },
      { title: "Episode 2: Legends and Lies", duration: "29m" },
      { title: "Episode 3: Lost and Found", duration: "28m" },
      { title: "Episode 4: The Last Panther", duration: "27m" }
    ],
    watch: [
      { platform: "jiohotstar", url: "https://www.hotstar.com/in/shows/eyes-of-wakanda/1271341046" }
    ]
  },
  {
    title: "Marvel Zombies Season 1",
    type: "series",
    date: "2025-09-24",
    phase: 6,
    duration: "4 episodes • 2h 4m",
    poster: "images/movie-poster/zombies.webp",
    plot: "A group of survivors fight against former heroes and villains that have been turned into zombies.",
    episodes: [
      { title: "Episode 1", duration: "35m" },
      { title: "Episode 2", duration: "31m" },
      { title: "Episode 3", duration: "30m" },
      { title: "Episode 4", duration: "28m" }
    ],
    watch: [
      { platform: "jiohotstar", url: "https://www.hotstar.com/in/shows/marvel-zombies/1271435440" }
    ]
  },
  {
    title: "Wonder Man",
    type: "series",
    date: "2026-01-27",
    phase: 6,
    duration: "8 episodes • 4h 5m",
    poster: "images/movie-poster/wonderman.webp",
    plot: "Hollywood actor Simon Williams is thrust into the world of superheroes as he gets powers of his own, and becomes the new superhero Wonder Man.",
    episodes: [
      { title: "Episode 1: Matinee", duration: "32m" },
      { title: "Episode 2: Self-Tape", duration: "31m" },
      { title: "Episode 3: Pacoima", duration: "31m" },
      { title: "Episode 4: Doorman", duration: "30m" },
      { title: "Episode 5: Found Footage", duration: "23m" },
      { title: "Episode 6: Callback", duration: "34m" },
      { title: "Episode 7: Kathy Friedman", duration: "32m" },
      { title: "Episode 8: Yucca Valley", duration: "32m" }
    ],
    watch: [
      { platform: "jiohotstar", url: "https://www.hotstar.com/in/shows/wonder-man/1271460125" }
    ]
  },
  {
    title: "VisionQuest",
    type: "series",
    date: "2026-10-13",
    phase: 6,
    duration: "8 episodes • 7h 8m",
    poster: "images/movie-poster/vq.webp",
    plot: "With a bounty on his head, Vision must confront his nature and resist Ultron's influence to survive.",
    episodes: [
      { title: "Episode 1: No Strings", duration: "53m" },
      { title: "Episode 2: Theseus", duration: "45m" },
      { title: "Episode 3: Reboot", duration: "52m" },
      { title: "Episode 4: Malware", duration: "48m" },
      { title: "Episode 5: Firewall", duration: "45m" },
      { title: "Episode 6: Deadlock", duration: "54m" },
      { title: "Episode 7: Immolation", duration: "1h 2m" },
      { title: "Episode 8: Forever", duration: "1h 9m" }
    ],
    watch: [
      { platform: "jiohotstar", url: "https://www.hotstar.com/in/shows/visionquest/1271652472" }
    ]
  },
  {
    title: "The Fantastic Four: First Steps",
    type: "movie",
    date: "2025-07-25",
    phase: 6,
    duration: "1h 54m",
    poster: "images/movie-poster/f4fs.webp",
    plot: "Marvel's First Family is forced to balance being heroes with their family bond, when they must defend Earth from a space god and his enigmatic herald.",
    watch: [
      { platform: "jiohotstar", url: "https://www.hotstar.com/in/movies/the-fantastic-four-first-steps/1271406275" },
      { platform: "primevideo", url: "https://www.primevideo.com/detail/0LOERJPS7SZZLQ1XWVX2Q3DSDY" }
    ]
  },
  {
    title: "Spider-Man: Brand New Day",
    type: "movie",
    date: "2026-07-31",
    phase: 6,
    duration: "2h 25m",
    poster: "images/movie-poster/bnd.webp",
    plot: "New York's hometown superhero Spider-Man must stop a telepathic foe while everyone — including his best friends — has forgotten his identity.",
    watch: [
      { platform: "netflix", url: "https://www.netflix.com/in/title/82647423" },
      { platform: "primevideo", url: "https://www.primevideo.com/detail/0MH84EJKE2M4I598UISANJRS1X" }
    ]
  },
  {
    title: "Avengers: Endgame: Encore",
    type: "movie",
    date: "2026-09-25",
    phase: 6,
    duration: "3h 3m",
    poster: "images/movie-poster/encore.jpg",
    plot: "The 2026 Encore re-release of Avengers: Endgame featuring an extra added scene and bonus footage setting up the multiverse threat leading directly into Avengers: Doomsday.",
    watch: [
      { platform: "jiohotstar", url: "https://www.hotstar.com/in/movies/avengers-endgame-encore/1271685555" }
    ]
  },
  {
    title: "Avengers: Doomsday",
    type: "movie",
    date: "2026-12-18",
    phase: 6,
    duration: "2h 30m",
    poster: "images/movie-poster/doomsday.jpg",
    plot: "The Avengers join forces with the Fantastic Four, the Thunderbolts and Earth's other mightiest superheroes to save the multiverse from the evil Doctor Doom.",
  },
  {
    title: "Avengers: Secret Wars",
    type: "movie",
    date: "2027-12-17",
    phase: 6,
    duration: "unknown",
    poster: "images/movie-poster/secretwars.webp",
  },
  // --- MARVEL ONE-SHOTS ---
  {
    title: "Marvel One-Shot: The Consultant",
    type: "short",
    date: "2011-09-13",
    phase: 1,
    duration: "4m",
    poster: "images/movie-poster/the-consultant.jpg",
    plot: "S.H.I.E.L.D. Agents Phil Coulson and Jasper Sitwell scheme to prevent Emil Blonsky from joining the Avengers by sending Tony Stark to annoy General Ross.",
    watch: [
      { platform: "appletv", url: "https://tv.apple.com/us/movie/marvel-one-shot-the-consultant/umc.cmc.15tdi87mycejvnyovx74cu5pl" }
    ]
  },
  {
    title: "Marvel One-Shot: A Funny Thing Happened on the Way to Thor's Hammer",
    type: "short",
    date: "2011-10-25",
    phase: 1,
    duration: "4m",
    poster: "images/movie-poster/funny-thing-thors-hammer.webp",
    plot: "En route from Stark Expo to New Mexico, Agent Phil Coulson stops at a gas station and effortlessly foils an armed robbery.",
    watch: [
      { platform: "appletv", url: "https://tv.apple.com/us/movie/marvel-one-shot-a-funny-thing-happened-on-the-way-to-thors-hammer/umc.cmc.1duaqpnbaa4g03h2ox3iucqeo" }
    ]
  },
  {
    title: "Marvel One-Shot: Item 47",
    type: "short",
    date: "2012-09-25",
    phase: 1,
    duration: "12m",
    poster: "images/movie-poster/item-47.webp",
    plot: "A down-on-their-luck couple finds a functioning Chitauri weapon after the Battle of New York and goes on a bank-robbing spree before S.H.I.E.L.D. tracks them down.",
    watch: [
      { platform: "appletv", url: "https://tv.apple.com/gb/movie/marvel-one-shot-item-47/umc.cmc.6qclpjrrny1xs5chfcnairdpy" }
    ]
  },
  {
    title: "Marvel One-Shot: Agent Carter",
    type: "short",
    date: "2013-09-24",
    phase: 2,
    duration: "15m",
    poster: "images/movie-poster/one-shot-agent-carter.webp",
    plot: "In 1946, Peggy Carter defies her dismissive SSR superiors to execute a solo midnight raid for the Zodiac serum, earning Howard Stark's invitation to co-found S.H.I.E.L.D.",
    watch: [
      { platform: "jiohotstar", url: "https://www.hotstar.com/in/movies/marvel-one-shot-agent-carter/1260091482" }
    ]
  },
  {
    title: "Marvel One-Shot: All Hail the King",
    type: "short",
    date: "2014-02-25",
    phase: 2,
    duration: "14m",
    poster: "images/movie-poster/all-hail-the-king.webp",
    plot: "Imprisoned actor Trevor Slattery sits for a documentary interview in Seagate Prison, unaware that the real Mandarin's Ten Rings organization is coming for him.",
    watch: [
      { platform: "appletv", url: "https://tv.apple.com/gb/movie/one-shot-all-hail-the-king/umc.cmc.5u4b1sll382bzr6fk8qj9xdzz" }
    ]
  },

  // --- THOR MOCKUMENTARY ONE-SHOTS ---
  {
    title: "Marvel One-Shot: Team Thor: Part 1",
    type: "short",
    date: "2016-09-13",
    phase: 3,
    duration: "4m",
    poster: "images/movie-poster/team-thor-1.webp",
    plot: "While the Avengers fight each other in Captain America: Civil War, Thor takes a break in Australia with his ordinary roommate Darryl Jacobson.",
    watch: [
      { platform: "appletv", url: "https://tv.apple.com/us/movie/team-thor-part-1/umc.cmc.7hyctls3ufml7iid2bnms224o" }
    ]
  },
  {
    title: "Marvel One-Shot: Team Thor: Part 2",
    type: "short",
    date: "2017-02-28",
    phase: 3,
    duration: "5m",
    poster: "images/movie-poster/team-thor-2.webp",
    plot: "Thor continues living with Darryl in Australia, attempting to pay his share of the rent with Asgardian coins and pumpkins while hiring a servant.",
    watch: [
      { platform: "appletv", url: "https://tv.apple.com/us/movie/team-thor-part-2/umc.cmc.tfgjr4ijn7xzuil75ij1u7b9" }
    ]
  },
  {
    title: "Marvel One-Shot: Team Darryl",
    type: "short",
    date: "2018-03-06",
    phase: 3,
    duration: "6m",
    poster: "images/movie-poster/team-darryl.webp",
    plot: "After Thor leaves and Darryl moves to Los Angeles, the Grandmaster answers Darryl's Craigslist roommate ad and takes over the apartment.",
    watch: [
      { platform: "appletv", url: "https://tv.apple.com/us/movie/team-darryl/umc.cmc.464ehby5zgwnhboaxtgeafclk" }
    ]
  },

  // --- WHIH NEWSFRONT & THE DAILY BUGLE ---
  {
    title: "WHiH Newsfront Season 1",
    type: "short",
    date: "2015-07-02",
    phase: 2,
    duration: "5 episodes • 10m",
    poster: "images/movie-poster/whih-newsfront.webp",
    plot: "In-universe news broadcasts anchored by Christine Everhart covering Scott Lang's VistaCorp heist, Darren Cross's takeover of Pym Technologies, and Scott's release from prison.",
    episodes: [
      { title: "Episode 1: WHIH Newsfront Promo", duration: "1m" },
      { title: "Episode 2: WHIH Newsfront Top Stories", duration: "2m" },
      { title: "Episode 3: WHIH EXCLUSIVE: 2012 VistaCorp Heist Security Footage", duration: "2m" },
      { title: "Episode 4: WIRED Insider Interviews Darren Cross, CEO of Pym Technologies", duration: "3m" },
      { title: "Episode 5: WHIH EXCLUSIVE: Scott Lang Interview", duration: "3m" }
    ],
    watch: [
      { platform: "youtube", url: "https://www.youtube.com/playlist?list=PLPGMbbTf-OCoZQkOE8UTWurFVFv6i7cuP" }
    ]
  },
  {
    title: "WHiH Newsfront Season 2",
    type: "short",
    date: "2016-04-22",
    phase: 3,
    duration: "5 episodes • 13m",
    poster: "images/movie-poster/whih-newsfront2.webp",
    plot: "Christine Everhart and Will Adams report on growing public debate over Avengers oversight, President Ellis's response, and breaking news of the Lagos incident ahead of Civil War.",
    episodes: [
      { title: "Episode 1: AVENGERS IMPACT: A WHIH Newsfront Special Report", duration: "2m" },
      { title: "Episode 2: WHIH Newsfront: The Cost of Saving the World", duration: "2m" },
      { title: "Episode 3: WHIH Newsfront: The Avengers and The White House", duration: "3m" },
      { title: "Episode 4: WHIH Newsfront Exclusive: President Ellis Discusses the Avengers", duration: "3m" },
      { title: "Episode 5: WHIH Newsfront Exclusive: Attack in Lagos", duration: "3m" }
    ],
    watch: [
      { platform: "youtube", url: "https://www.youtube.com/playlist?list=PLPGMbbTf-OCoZQkOE8UTWurFVFv6i7cuP" }
    ]
  },
  {
    title: "The Daily Bugle Season 1",
    type: "short",
    date: "2019-10-23",
    phase: 3,
    duration: "6 episodes • 6m",
    poster: "images/movie-poster/daily-bugle.jpg",
    plot: "J. Jonah Jameson broadcasts breaking news reports exposing Spider-Man's identity after Mysterio's leak in Far From Home.",
    episodes: [
      { title: "Episode 1: EXCLUSIVE Mysterio Final Moments Full Story", duration: "1m" },
      { title: "Episode 2: TheDailyBugle.net: EXCLUSIVE! Spider-Man is a Menace!", duration: "1m" },
      { title: "Episode 3: TheDailyBugle.net: EXCLUSIVE! Coney Island re-opened years after devastating crash", duration: "1m" },
      { title: "Episode 4: TheDailyBugle.net: EXCLUSIVE! London Attack — Tower Bridge", duration: "1m" },
      { title: "Episode 5: TheDailyBugle.net: EXCLUSIVE! Spider-Man Unmasked", duration: "1m" },
      { title: "Episode 6: TheDailyBugle.net: EXCLUSIVE! Sticky Street Job", duration: "1m" }
    ],
    watch: [
      { platform: "youtube", url: "https://www.youtube.com/@thedailybugle" }
    ]
  },
  {
    title: "The Daily Bugle Season 2",
    type: "short",
    date: "2021-11-24",
    phase: 4,
    duration: "11 episodes • 11m",
    poster: "images/movie-poster/daily-bugle2.jpg",
    plot: "Intern Betty Brant joins J. Jonah Jameson on TikTok and digital broadcasts to cover Peter Parker's fallout, Flash Thompson's book, and sightings of multiverse villains.",
    episodes: [
      { title: "Episode 1: Hi TikTok!", duration: "1m" },
      { title: "Episode 2: Who Is Peter Parker?", duration: "1m" },
      { title: "Episode 3: Flash Thompson's Book", duration: "1m" },
      { title: "Episode 4: Spider-Menace Strikes Again!", duration: "1m" },
      { title: "Episode 5: Web of Lies", duration: "1m" },
      { title: "Episode 6: Get Your Daily Bugle Fix", duration: "1m" },
      { title: "Episode 7: Sighting on Liberty Island", duration: "1m" },
      { title: "Episode 8: Electro Spotted?", duration: "1m" },
      { title: "Episode 9: Green Goblin Sighting", duration: "1m" },
      { title: "Episode 10: Midtown High Update", duration: "1m" },
      { title: "Episode 11: Breaking News: Spider-Man", duration: "1m" }
    ],
    watch: [
      { platform: "youtube", url: "https://www.youtube.com/@thedailybugle" }
    ]
  },
  {
    title: "The Daily Bugle Season 3",
    type: "short",
    date: "2022-03-18",
    phase: 4,
    duration: "5 episodes • 5m",
    poster: "images/movie-poster/daily-bugle3.jpg",
    plot: "The Daily Bugle reports on strange vampire sightings, Dr. Michael Morbius, and Horizon Labs.",
    episodes: [
      { title: "Episode 1: Breaking News About Dr. Michael Morbius", duration: "1m" },
      { title: "Episode 2: He's Back!", duration: "1m" },
      { title: "Episode 3: A Supernatural Threat?", duration: "1m" },
      { title: "Episode 4: Horizon Labs Update", duration: "1m" },
      { title: "Episode 5: Morbius on the Loose", duration: "1m" }
    ],
    watch: [
      { platform: "youtube", url: "https://www.youtube.com/@thedailybugle" }
    ]
  },
  {
    title: "Your Friendly Neighborhood Spider-Man Season 2",
    type: "series",
    date: "2027-01-13",
    phase: 6,
    duration: "10 episodes",
    poster: "images/movie-poster/yfnsm2.webp",
    plot: "Peter Parker into sophomore year as he bonds with an alien symbiote 'Venom' while escalating threats and shifting loyalties push him to the edge of his moral code.",
    episodes: [
      { title: "Episode 1: ", duration: "" },
      { title: "Episode 2: ", duration: "" },
      { title: "Episode 3: ", duration: "" },
      { title: "Episode 4: ", duration: "" },
      { title: "Episode 5: ", duration: "" },
      { title: "Episode 6: ", duration: "" },
      { title: "Episode 7: ", duration: "" },
      { title: "Episode 8: ", duration: "" },
      { title: "Episode 9: ", duration: "" },
      { title: "Episode 10: ", duration: "" }
    ],
    watch: [
      { platform: "jiohotstar", url: "https://www.hotstar.com/in/shows/your-friendly-neighborhood-spider-man/1271340192" }
    ]
  },
  {
    title: "Untitled X-Men Film",
    type: "movie",
    date: "2028-05-05",
    phase: 7,
    duration: "",
    poster: "images/movie-poster/xmen.avif",
    plot: "The Plot will be added soon.",
  },
  {
    title: "Ghost Rider",
    type: "movie",
    date: "2028-07-28",
    phase: 7,
    duration: "",
    poster: "images/movie-poster/ghostrider.jpg",
    plot: "The Plot will be added soon.",
  },
  {
    title: "Black Panther 3",
    type: "movie",
    date: "2028-12-15",
    phase: 7,
    duration: "",
    poster: "images/movie-poster/bp3.webp",
    plot: "The Plot will be added soon.",
  },
];
