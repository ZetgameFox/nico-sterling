/*
  Datos del artista, el disco y las canciones.

  Para cambiar una letra, edita aquí las líneas: "en" es el inglés y "es" la traducción.
  "t" es el segundo en el que empieza cada línea (para el karaoke).
  Mientras valga null, la letra se muestra normal, sin iluminar.
  Para rellenar los tiempos sin hacerlo a mano, abre la web con ?sincronizar al final
  de la dirección (lo explica el README).

  Audio: pon los archivos en la carpeta audio/ con estos nombres.
  Funciona igual con .mp3 que con .wav: solo cambia la extensión en "audio".
*/

const ARTIST = {
  name: "Nico Sterling",
  handle: "ZetgameFox",
  bio: [
    "Nico Sterling es un artista virtual de funk pop y soul con el corazón en los ochenta.",
    "Fuera del escenario es tranquilo y reservado, de los que observan más de lo que hablan. Cuando canta, se transforma: lo que no se atreve a decir en voz alta acaba en sus canciones.",
    "Blue Room es su primer disco, escrito de madrugada en un rincón con una sola luz encendida."
  ]
};

const ALBUM = {
  title: "Blue Room",
  cover: "images/cover.jpg",
  // Huecos opcionales para canciones que vienen, por ejemplo: ["Nombre de la canción"]
  comingSoon: []
};

/* Atajo para escribir líneas: L("inglés", "español") */
const L = (en, es, t = null) => ({ en, es, t });

/* Estribillos que se repiten (se copian en cada sitio donde suenan) */
const AFS_CHORUS = () => [
  L("It's all for show, all for show,", "Todo es un show, todo es un show,"),
  L("every word you say, every place you go.", "cada palabra que dices, cada sitio al que vas."),
  L("You want the applause more than you want the truth,", "Quieres el aplauso más que la verdad,"),
  L("baby that's not love, that's just proof.", "cariño, eso no es amor, solo es la prueba."),
  L("It's all for show, yeah, I finally know,", "Todo es un show, sí, por fin lo sé,"),
  L("you were never really mine to hold.", "nunca fuiste mía de verdad."),
  L("Take a bow, take your bow,", "Haz una reverencia, haz tu reverencia,"),
  L("'cause it's all for show, oh, it's all for show.", "porque todo es un show, oh, todo es un show.")
];
const AFS_PRE = () => [
  L("Oh, you love the lights, love the noise,", "Oh, te encantan las luces, te encanta el ruido,"),
  L("but you hate it when it's just us, just us, no toys.", "pero lo odias cuando estamos solos, solo nosotros, sin juegos."),
  L("I see right through the show you put on,", "Veo a través del show que montas,"),
  L("tell me who you really are when the crowd is gone.", "dime quién eres de verdad cuando se va la gente.")
];

const WHO_CHORUS = () => [
  L("Who even am I? (ooh)", "¿Quién soy yo ahora? (ooh)"),
  L("Writing poems in the middle of the night.", "Escribiendo poemas en mitad de la noche."),
  L("Learning things just to make you smile,", "Aprendiendo cosas solo para verte sonreír,"),
  L("going extra, going every mile.", "pasándome, llegando hasta el final."),
  L("Who even am I? I don't know,", "¿Quién soy yo ahora? No lo sé,"),
  L("but I like this version, let it show.", "pero me gusta esta versión, que se note.")
];

const BLUE_CHORUS = () => [
  L("In my blue room, I don't pretend,", "En mi cuarto azul no finjo,"),
  L("it's where I break and where I mend.", "es donde me rompo y donde me recompongo."),
  L("It feels like home, it feels alone,", "Se siente como hogar, se siente solo,")
];

const SONGS = [
  {
    id: "all-for-show",
    title: "All For Show",
    audio: "audio/all-for-show.mp3",
    duration: "3:49",
    genre: "Pop rock, funk pop, soul",
    story: [
      "Va de darte cuenta de que la persona con la que estabas solo hacía de pareja cuando había público: fotos, cámaras, gente mirando. En privado era otra.",
      "Nico no lo canta con rabia. Lo canta con la calma de quien por fin lo ve claro y le deja hacer su última reverencia."
    ],
    sections: [
      { name: "Verse 1", lines: [
        L("You post it up for everyone to see,", "Lo subes todo para que lo vea todo el mundo,"),
        L("but you never post a single one with me.", "pero nunca subes ni una conmigo."),
        L("Funny how you dance around the truth,", "Qué curioso cómo esquivas la verdad,"),
        L("acting brand new when you know I know you.", "haciéndote la nueva cuando sabes que te conozco.")
      ]},
      { name: "Pre-chorus", lines: AFS_PRE() },
      { name: "Chorus", lines: AFS_CHORUS() },
      { name: "Verse 2", lines: [
        L("You call me up when the cameras stop,", "Me llamas cuando se apagan las cámaras,"),
        L("but the second that they're back you switch it up.", "pero en cuanto vuelven, cambias."),
        L("I used to think that this was something real,", "Antes pensaba que esto era algo real,"),
        L("now I can't even tell you how I feel.", "ahora ni siquiera sé decirte cómo me siento.")
      ]},
      { name: "Pre-chorus", lines: AFS_PRE() },
      { name: "Chorus", lines: AFS_CHORUS() },
      { name: "Bridge", lines: [
        L("No, no, you don't gotta lie to me no more,", "No, no, ya no hace falta que me mientas,"),
        L("I already saw you sneak out through that door.", "ya te vi escabullirte por esa puerta."),
        L("Keep the crowd, keep the noise, keep the fame,", "Quédate el público, el ruido y la fama,"),
        L("I don't wanna play a part in your game.", "no quiero tener un papel en tu juego.")
      ]},
      { name: "Final chorus", lines: [...AFS_CHORUS(), L("All for show.", "Todo es un show.")] }
    ]
  },

  {
    id: "who-even-am-i",
    title: "Who Even Am I",
    audio: "audio/who-even-am-i.mp3",
    duration: "3:21",
    genre: "Funk pop, disco, soul",
    story: [
      "El chico que nunca escribía primero, el que decía que las canciones de amor no eran para él, se enamora y se convierte en un desastre adorable: poemas de madrugada, tutoriales de rosas de papel y un plato que se quema dos veces.",
      "En el puente confiesa lo más importante: esta canción también la escribió él."
    ],
    sections: [
      { name: "Verse 1", lines: [
        L("I used to leave 'em all on read,", "Antes dejaba a todo el mundo en visto,"),
        L("kept it cool inside my head.", "me lo guardaba todo en la cabeza."),
        L("Never wrote a single line,", "Nunca escribí ni una línea,"),
        L("\"Love songs? Nah, not me, I'm fine.\"", "\"¿Canciones de amor? Qué va, yo no, estoy bien.\"")
      ]},
      { name: "Pre-chorus", lines: [
        L("Then you smiled and, just like that,", "Entonces sonreíste y, así sin más,"),
        L("I forgot where I was at.", "se me olvidó dónde estaba.")
      ]},
      { name: "Chorus", lines: WHO_CHORUS() },
      { name: "Verse 2", lines: [
        L("Watched tutorials till three a.m.,", "Viendo tutoriales hasta las tres,"),
        L("paper roses, tried again.", "rosas de papel, otro intento más."),
        L("Learned your favorite dish by heart,", "Me aprendí tu plato favorito de memoria,"),
        L("burned it twice, but that's a start.", "lo quemé dos veces, pero algo es algo.")
      ]},
      { name: "Pre-chorus", lines: [
        L("'Cause you smiled and, just like that,", "Porque sonreíste y, así sin más,"),
        L("I forgot where I was at.", "se me olvidó dónde estaba.")
      ]},
      { name: "Chorus", lines: WHO_CHORUS() },
      { name: "Bridge", lines: [
        L("My friends all laugh and call me soft,", "Mis amigos se ríen y me llaman blando,"),
        L("\"Bro, you've changed,\" yeah, quite a lot.", "\"Tío, has cambiado\", sí, y bastante."),
        L("And every word you're hearing now?", "¿Y cada palabra que estás oyendo ahora?"),
        L("I wrote it all, don't ask me how.", "La escribí yo, no me preguntes cómo.")
      ]},
      { name: "Final chorus", lines: [
        ...WHO_CHORUS(),
        L("Who even am I?", "¿Quién soy yo ahora?"),
        L("Just a guy who wrote this song for you.", "Solo un chico que escribió esta canción para ti.")
      ]}
    ]
  },

  {
    id: "blue-room",
    title: "Blue Room",
    audio: "audio/blue-room.mp3",
    duration: "3:26",
    genre: "80s soul, soft-soul, neo-soul",
    story: [
      "Sale de un rincón real: una mesa, un ordenador y la noche, cuando todo está en silencio. Es donde vuelven los recuerdos y donde uno se habla a sí mismo, a veces para darse ánimos y a veces para ser demasiado duro.",
      "Ahí se guardan pedacitos de amores pasados. No por ellas, sino por el chico que era cuando fue feliz. Y ahí se queda una luz encendida para alguien que todavía no ha llegado."
    ],
    sections: [
      { name: "Intro", instrumental: true, lines: [] },
      { name: "Verse 1", lines: [
        L("There's a corner with a desk and a chair,", "Hay un rincón con una mesa y una silla,"),
        L("the screen's the only light in there.", "la pantalla es la única luz que hay."),
        L("Everybody's sleeping now,", "Ahora todos duermen,"),
        L("and I can drop the act somehow.", "y por fin puedo dejar de fingir."),
        L("Here in my blue room.", "Aquí, en mi cuarto azul.")
      ]},
      { name: "Verse 2", lines: [
        L("\"Come on,\" I say, \"you'll be okay,\"", "\"Venga\", me digo, \"vas a estar bien\","),
        L("I tell myself most every day.", "me lo repito casi cada día."),
        L("Then I'm the hardest voice I know,", "Luego soy la voz más dura que conozco,"),
        L("the one who never lets it go.", "la que nunca deja nada pasar."),
        L("Here in my blue room.", "Aquí, en mi cuarto azul.")
      ]},
      { name: "Chorus", lines: [
        ...BLUE_CHORUS(),
        L("the only place that's all my own.", "el único sitio que es solo mío.")
      ]},
      { name: "Verse 3", lines: [
        L("I keep pieces of the past,", "Guardo pedazos del pasado,"),
        L("little things from loves that didn't last.", "cositas de amores que no duraron."),
        L("It's not them I'm missing, no,", "No es a ellas a quienes echo de menos, no,"),
        L("it's the guy I was back then, you know.", "es al chico que era entonces, ¿sabes?"),
        L("Here in my blue room.", "Aquí, en mi cuarto azul.")
      ]},
      { name: "Bridge", lines: [
        L("And I wonder who you'll be,", "Y me pregunto quién serás,"),
        L("the one who'll let me just be me.", "la que me deje ser yo sin más."),
        L("Who won't ask me to be less,", "La que no me pida ser menos,"),
        L("who'll love my quiet and my mess.", "la que quiera mi silencio y mi desorden."),
        L("Who'll sit with me when it gets late,", "La que se quede conmigo cuando se haga tarde,"),
        L("and tell me it was worth the wait.", "y me diga que valió la pena esperar.")
      ]},
      { name: "Final chorus", lines: [
        ...BLUE_CHORUS(),
        L("I'll leave the light on till you're home.", "Dejaré la luz encendida hasta que llegues.")
      ]},
      { name: "Outro", lines: [
        L("Here in my blue room...", "Aquí, en mi cuarto azul..."),
        L("I'll leave the light on.", "Dejaré la luz encendida.")
      ]}
    ]
  }
];

/*
  Tiempos del karaoke: el segundo en que empieza cada línea, en orden,
  de la primera línea de la canción a la última.
  Se rellenan solos con el modo sincronizar (?sincronizar): copia lo que te da
  y pégalo aquí, sustituyendo la lista de esa canción.
*/
const TIMINGS = {
  "all-for-show": [],
  "who-even-am-i": [],
  "blue-room": [21.11, 25.12, 28.7, 32.68, 39.82, 43.27, 47.16, 51.14, 55.43, 62.5, 70.09, 77.55, 85.1, 95.41, 99.06, 102.67, 105.47, 111.44, 117.94, 120.7, 124.56, 132.25, 135.94, 143.4, 149.27, 156.37, 163.97, 171.57, 183.15, 189.72],
};
