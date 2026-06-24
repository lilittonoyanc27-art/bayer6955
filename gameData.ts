export interface VerbTimeLine {
  verb: string;
  meaning: string;
  emoji: string;
  timeline: {
    presente: {
      sentence: string;
      translation: string;
      desc: string;
    };
    perfecto: {
      sentence: string;
      translation: string;
      desc: string;
    };
    indefinido: {
      sentence: string;
      translation: string;
      desc: string;
    };
    imperfecto: {
      sentence: string;
      translation: string;
      desc: string;
    };
  };
}

export interface QuizQuestion {
  id: number;
  sentence: string;
  highlightWords?: string;
  options: string[];
  correctAnswer: string; // matches one of options
  difficulty: "easy" | "medium" | "hard";
  translation: string;
  explanation: string; // in Armenian
  hint: string; // in Armenian
}

export interface SimonSaysQuestion {
  id: number;
  command: string; // e.g. "¡Simón dice: abran la puerta!"
  meaning: string; // in Armenian "Սիմոնն ասում է՝ բացեք դուռը"
  options: string[]; // ["tú", "usted", "vosotros", "ustedes"]
  correctAnswer: string;
  difficulty: "easy" | "medium" | "hard";
  explanation: string; // in Armenian
  hint: string; // in Armenian
}

export const verbsData: VerbTimeLine[] = [
  {
    verb: "Desayunar",
    meaning: "Նախաճաշել",
    emoji: "🍳",
    timeline: {
      presente: {
        sentence: "Todos los días desayuno cereales con leche.",
        translation: "Ամեն օր ես նախաճաշում եմ փաթիլներ կաթով։",
        desc: "Սովորաբար կրկնվող գործողություն ներկայում (Rutina diaria)."
      },
      perfecto: {
        sentence: "Hoy he desayunado un cruasán muy rico.",
        translation: "Այսօր ես շատ համեղ կրուասան եմ նախաճաշել։",
        desc: "Անցյալ գործողություն, որը կապված է ներկայի հետ (օգտագործվում է 'hoy' - այսօր բառի հետ)։"
      },
      indefinido: {
        sentence: "Ayer desayuné tostadas con mermelada.",
        translation: "Երեկ ես նախաճաշեցի տոստեր ջեմով։",
        desc: "Ավարտված գործողություն անցյալի կոնկրետ ժամանակում (օգտագործվում է 'ayer' - երեկ բառի հետ)։"
      },
      imperfecto: {
        sentence: "De niño, siempre desayunaba leche con galletas.",
        translation: "Մանկությանս տարիներին ես միշտ կաթ ու թխվածքաբլիթ էի նախաճաշում։",
        desc: "Անցյալում կանոնավոր կերպով կրկնվող գործողություն կամ նկարագրություն։"
      }
    }
  },
  {
    verb: "Hacer la tarea",
    meaning: "Տնային աշխատանքը կատարել",
    emoji: "📝",
    timeline: {
      presente: {
        sentence: "Por las tardes hago la tarea en mi habitación.",
        translation: "Կեսօրից հետո ես տնայինս անում եմ իմ սենյակում։",
        desc: "Ներկա սովորական գործողություն (Hacer -> Hago, անկանոն է առաջին դեմքում)։"
      },
      perfecto: {
        sentence: "Esta tarde ya he hecho toda la tarea.",
        translation: "Այսօր կեսօրից հետո ես արդեն արել եմ ամբողջ տնայինը։",
        desc: "Արդեն ավարտված գործողություն այսօրվա ժամանակահատվածում (Hacer-ի Tercer participio-ն է՝ hecho)։"
      },
      indefinido: {
        sentence: "Anoche hice la tarea antes de ir a dormir.",
        translation: "Երեկ գիշեր ես տնայինս արեցի քնելուց առաջ։",
        desc: "Ավարտված անցյալ գործողություն (Hacer -> hice անկանոն հիմքով Indefinido-ում)։"
      },
      imperfecto: {
        sentence: "Antes hacie la tarea con la ayuda de mi madre.",
        translation: "Առաջ ես տնայինս անում էի մայրիկիս օգնությամբ։",
        desc: "Անցյալի շարունակական գործողություն կամ սովորություն (hacía)։"
      }
    }
  },
  {
    verb: "Limpiar la habitación",
    meaning: "Սենյակը մաքրել",
    emoji: "🧹",
    timeline: {
      presente: {
        sentence: "Yo limpio mi habitación los sábados.",
        translation: "Ես մաքրում եմ իմ սենյակը շաբաթ օրերին։",
        desc: "Ներկա սովորություն, շաբաթական գրաֆիկ։"
      },
      perfecto: {
        sentence: "Esta semana he limpiado el dormitorio dos veces.",
        translation: "Այս շաբաթ ես երկու անգամ մաքրել եմ ննջասենյակը։",
        desc: "Անցյալ գործողություն դեռ չավարտված ժամանակահատվածում (esta semana)։"
      },
      indefinido: {
        sentence: "El sábado pasado limpié todo mi cuarto.",
        translation: "Անցած շաբաթ օրը ես մաքրեցի իմ ամբողջ սենյակը։",
        desc: "Կոնկրետ ավարտված ժամանակ անցյալում (el sábado pasado)։"
      },
      imperfecto: {
        sentence: "De pequeño nunca limpiaba mi habitación.",
        translation: "Փոքր ժամանակ ես երբեք չէի մաքրում իմ սենյակը։",
        desc: "Անցյալի մշտական վիճակ, սովորություն կամ բնութագիր։"
      }
    }
  },
  {
    verb: "Jugar al fútbol",
    meaning: "Ֆուտբոլ խաղալ",
    emoji: "⚽",
    timeline: {
      presente: {
        sentence: "Juego al fútbol con mis amigos de la escuela.",
        translation: "Ես ֆուտբոլ եմ խաղում դպրոցական ընկերներիս հետ։",
        desc: "Ներկա սովորություն (Jugar -> juego, u->ue հնչյունափոխությամբ)։"
      },
      perfecto: {
        sentence: "Hoy hemos jugado un partido muy emocionante.",
        translation: "Այսօր մենք շատ հուզիչ խաղ ենք խաղացել։",
        desc: "Անցյալ գործողություն, որն առնչվում է այսօրվա հետ (hemos jugado)։"
      },
      indefinido: {
        sentence: "El año pasado jugué en el equipo del barrio.",
        translation: "Անցյալ տարի ես խաղացի թաղամասի թիմում։",
        desc: "Անցյալում ավարտված ժամանակահատված (jugué, g -> gu ուղղագրական փոփոխությամբ yo-ում)։"
      },
      imperfecto: {
        sentence: "Antes jugaba al fútbol todos las tardes.",
        translation: "Առաջ ես ամեն օր կեսօրից հետո ֆուտբոլ էի խաղում։",
        desc: "Անցյալում երկար ժամանակ կրկնվող սովորություն (jugaba)։"
      }
    }
  },
  {
    verb: "Ver una película",
    meaning: "Ֆիլմ դիտել",
    emoji: "🎬",
    timeline: {
      presente: {
        sentence: "A veces veo películas de aventuras por la noche.",
        translation: "Երբեմն ես արկածային ֆիլմեր եմ դիտում գիշերը։",
        desc: "Ներկայում երբեմն կրկնվող գործողություն (Ver -> veo)։"
      },
      perfecto: {
        sentence: "Este mes he visto tres películas de Disney.",
        translation: "Այս ամիս ես Դիսնեյի երեք ֆիլմ եմ դիտել։",
        desc: "Այս ամիս (չավարտված ժամանակ), Ver-ի Tercer participio-ն անկանոն է՝ visto։"
      },
      indefinido: {
        sentence: "Ayer vi una película de terror muy asustada.",
        translation: "Երեկ ես մի շատ վախենալու սարսափ ֆիլմ դիտեցի։",
        desc: "Կոնկրետ երեկ կայացած գործողություն (Ver -> vi, առանց tilde-ի)։"
      },
      imperfecto: {
        sentence: "Cuando era niño veía dibujos animados por la mañana.",
        translation: "Երբ երեխա էի, առավոտյան մուլտֆիլմեր էի դիտում։",
        desc: "Անցյալում սովորական դարձած գործողություն (Ver -> veía, անկանոն Imperfecto)։"
      }
    }
  },
  {
    verb: "Escribir una carta",
    meaning: "Նամակ գրել",
    emoji: "✉️",
    timeline: {
      presente: {
        sentence: "Hoy en día casi nunca escribo cartas físicas.",
        translation: "Այս օրերում ես գրեթե երբեք ֆիզիկական նամակներ չեմ գրում։",
        desc: "Ներկայում գործողության հաճախականություն։"
      },
      perfecto: {
        sentence: "Este año le he escrito dos cartas a mi abuela.",
        translation: "Այս տարի ես երկու նամակ եմ գրել տատիկիս։",
        desc: "Անցյալ իրադարձություն այս տարվա ընթացքում: Escribir -> escrito անկանոն participio է։"
      },
      indefinido: {
        sentence: "La semana pasada escribí un correo electrónico al profesor.",
        translation: "Անցած շաբաթ ես իմեյլ գրեցի ուսուցչին։",
        desc: "Կոնկրետ անցած շաբաթվա ավարտված գործողություն (escribí)։"
      },
      imperfecto: {
        sentence: "Antes la gente escribía cartas a mano más seguido.",
        translation: "Առաջ մարդիկ ավելի հաճախ ձեռքով նամակներ էին գրում։",
        desc: "Անցյալի ընդհանուր վիճակի կամ սովորության նկարագրություն (escribía)։"
      }
    }
  }
];

export const pastTensesQuestions: QuizQuestion[] = [
  // EASY
  {
    id: 1,
    sentence: "Hoy yo ________ (desayunar) tostadas con chocolate.",
    highlightWords: "Hoy",
    options: ["desayuné", "he desayunado", "desayunaba"],
    correctAnswer: "he desayunado",
    difficulty: "easy",
    translation: "Այսօր ես նախաճաշել եմ տոստեր շոկոլադով։",
    hint: "Ուշադրություն դարձրու «Hoy» (Այսօր) բառին, որը ցույց է տալիս, որ գործողությունը կատարվել է այսօր և կապված է ներկայի հետ։",
    explanation: "«Hoy» (Այսօր) ժամանակային ցուցիչը միշտ պահանջում է Pretérito Perfecto (he desayunado) ժամանակաձևը, քանի որ օրը դեռ չի ավարտվել։"
  },
  {
    id: 2,
    sentence: "Ayer mi hermano ________ (jugar) al tenis.",
    highlightWords: "Ayer",
    options: ["ha jugado", "jugaba", "jugó"],
    correctAnswer: "jugó",
    difficulty: "easy",
    translation: "Երեկ եղբայրս թենիս խաղաց։",
    hint: "«Ayer» նշանակում է «երեկ»։ Այն մատնանշում է ամբողջությամբ ավարտված անցյալ օր։",
    explanation: "«Ayer» (երեկ) բառի առկայությունը պահանջում է Pretérito Indefinido (jugó - նա խաղաց), քանի որ գործողությունն ամբողջությամբ ավարտվել է երեկ:"
  },
  {
    id: 3,
    sentence: "Cuando yo ________ (ser) niño, vivía en Madrid.",
    highlightWords: "Cuando yo ... niño",
    options: ["fui", "era", "he sido"],
    correctAnswer: "era",
    difficulty: "easy",
    translation: "Երբ ես երեխա էի, ապրում էի Մադրիդում։",
    hint: "Մանկության ժամանակաշրջանը կամ տարիքը նկարագրելիս իսպաներենում սովորաբար օգտագործվում է անցյալ նկարագրական ժամանակը։",
    explanation: "Երեխա լինելը տևական վիճակ է անցյալում, իսկ տարիքի կամ մանկության նկարագրության համար օգտագործվում է Pretérito Imperfecto (ser -> era):"
  },
  {
    id: 4,
    sentence: "Este verano nosotros ________ (ir) a España.",
    highlightWords: "Este verano",
    options: ["fuimos", "íbamos", "hemos ido"],
    correctAnswer: "hemos ido",
    difficulty: "easy",
    translation: "Այս ամառ մենք գնացել ենք Իսպանիա։",
    hint: "«Este verano» նշանակում է «այս ամառ»՝ ժամանակ, որն ընթացիկ է կամ շատ մոտ է ներկային:",
    explanation: "«Este/esta...» (այս) ցուցիչները մատնանշում են ներկային մոտ անցյալ ժամանակափուլ, որի համար օգտագործում ենք Pretérito Perfecto (hemos ido)։"
  },
  {
    id: 5,
    sentence: "De repente, ________ (empezar) a llover intensamente.",
    highlightWords: "De repente",
    options: ["empezó", "ha empezado", "empezaba"],
    correctAnswer: "empezó",
    difficulty: "easy",
    translation: "Հանկարծ սկսեց ուժեղ անձրև գալ։",
    hint: "«De repente» հանկարծակի գործողություն է անցյալում, որը խախտում է իրավիճակը։",
    explanation: "Հանկարծակի կայացած, արագ ավարտված գործողությունների համար օգտագործում ենք Pretérito Indefinido (empezó):"
  },

  // MEDIUM
  {
    id: 6,
    sentence: "Antes nosotros ________ (ir) al parque todos los fines de semana.",
    highlightWords: "Antes ... todos los fines de semana",
    options: ["fuimos", "hemos ido", "íbamos"],
    correctAnswer: "íbamos",
    difficulty: "medium",
    translation: "Առաջ մենք ամեն շաբաթ-կիրակի գնում էինք այգի։",
    hint: "«Antes» (առաջ) և «todos los fines de semana» (ամեն շաբաթ-կիրակի) ցույց են տալիս անցյալի կանոնավոր սովորություն։",
    explanation: "Անցյալի կրկնվող գործողությունների, սովորությունների համար միշտ ընտրում ենք Pretérito Imperfecto (íbamos):"
  },
  {
    id: 7,
    sentence: "El año pasado yo ________ (visitar) Roma.",
    highlightWords: "El año pasado",
    options: ["visité", "he visitado", "visitaba"],
    correctAnswer: "visité",
    difficulty: "medium",
    translation: "Անցյալ տարի ես այցելեցի Հռոմ։",
    hint: "«El año pasado» (անցյալ տարի) ամբողջությամբ փակված ժամանակային միավոր է։",
    explanation: "Քանի որ նշված է կոնկրետ ավարտված տարի (անցյալ տարի), օգտագործվում է Pretérito Indefinido-ի առաջին դեմքը (visité)։"
  },
  {
    id: 8,
    sentence: "Todavía no ________ (nosotros / ver) la nueva película de Pixar.",
    highlightWords: "Todavía no",
    options: ["vimos", "hemos visto", "veíamos"],
    correctAnswer: "hemos visto",
    difficulty: "medium",
    translation: "Մենք դեռ չենք տեսել Պիքսարի նոր ֆիլմը։",
    hint: "«Todavía no» (դեռ ոչ) արտահայտությունը ցույց է տալիս, որ գործողությունը մինչև այժմ չի կատարվել, բայց կարող է կատարվել։",
    explanation: "«Todavía no» (դեռ չի եղել) ցուցիչը միշտ օգտագործվում է Pretérito Perfecto-ի հետ (hemos visto), քանի որ այն կապված է ներկա ակնկալիքի հետ։"
  },
  {
    id: 9,
    sentence: "Mientras mi madre cocinaba, yo ________ (leer) un libro.",
    highlightWords: "Mientras",
    options: ["leí", "leía", "he leído"],
    correctAnswer: "leía",
    difficulty: "medium",
    translation: "Մինչ մայրս պատրաստում էր ուտելիք, ես գիրք էի կարդում։",
    hint: "«Mientras» նշանակում է «մինչդեռ» կամ «նույն ընթացքում»։ Այն միացնում է անցյալում զուգահեռ ընթացող երկարատև գործողություններ։",
    explanation: "Անցյալում զուգահեռաբար կատարվող երկու գործողությունների դեպքում օգտագործվում է Pretérito Imperfecto (leía):"
  },
  {
    id: 10,
    sentence: "Hace dos horas, Paco ________ (volver) a casa.",
    highlightWords: "Hace dos horas",
    options: ["volvió", "ha vuelto", "volvía"],
    correctAnswer: "volvió",
    difficulty: "medium",
    translation: "Երկու ժամ առաջ Պակոն վերադարձավ տուն։",
    hint: "«Hace + ժամանակային միավոր» (օրինակ՝ Hace dos horas) ցույց է տալիս, որ գործողությունը տեղի է ունեցել անցյալում կոնկրետ պահի։",
    explanation: "Իսպանիայում «Hace ...» արտահայտությունը (բացառությամբ շատ մոտ անցյալի, բայց այստեղ 2 ժամը կոնկրետ անցյալ պահ է) սովորաբար պահանջում է Pretérito Indefinido (volvió): Որոշ դասագրքերում 'hace poco' օգտագործում է Perfecto, բայց 'hace dos horas'-ը՝ Indefinido:"
  },

  // HARD
  {
    id: 11,
    sentence: "En 2018 ellos ________ (comprar) una casa hermosa en Barcelona.",
    highlightWords: "En 2018",
    options: ["han comprado", "compraban", "compraron"],
    correctAnswer: "compraron",
    difficulty: "hard",
    translation: "2018 թվականին նրանք գեղեցիկ տուն գնեցին Բարսելոնայում։",
    hint: "Նշված է կոնկրետ թվական՝ «En 2018», որն ամբողջությամբ անցյալում է:",
    explanation: "Կոնկրետ պատմական թվականների կամ անցյալի ճշգրիտ տարեթվերի դեպքում օգտագործվում է միայն Pretérito Indefinido (compraron):"
  },
  {
    id: 12,
    sentence: "La casa ________ (ser) grande y ________ (tener) las paredes blancas.",
    highlightWords: "descripción de la casa",
    options: [
      "fue / tuvo",
      "ha sido / ha tenido",
      "era / tenía"
    ],
    correctAnswer: "era / tenía",
    difficulty: "hard",
    translation: "Տունը մեծ էր և ուներ սպիտակ պատեր։",
    hint: "Անցյալում առարկաների, վայրերի կամ մարդկանց նկարագրության համար օգտագործվում է մեկ կոնկրետ ժամանակաձև։",
    explanation: "Անցյալում նկարագրություններ կատարելու համար (առանց գործողության սկզբի կամ վերջի շեշտադրման) միշտ օգտագործվում է Pretérito Imperfecto (era / tenía)։"
  },
  {
    id: 13,
    sentence: "¿Alguna vez ________ (tú / comer) paella española?",
    highlightWords: "¿Alguna vez ... ?",
    options: ["comiste", "has comido", "comías"],
    correctAnswer: "has comido",
    difficulty: "hard",
    translation: "Դու երբևէ կերե՞լ ես իսպանական պաելյա։",
    hint: "«¿Alguna vez...?» (Երբևէ...?) հարցնում է կյանքի փորձի մասին, որն առնչվում է մինչև այսօր ընկած ժամանակահատվածին։",
    explanation: "Կյանքի փորձի մասին հարցնելիս (երբևէ արե՞լ ես) միշտ օգտագործվում է Pretérito Perfecto (has comido)։"
  },
  {
    id: 14,
    sentence: "Ayer yo estudiaba cuando de repente mi teléfono ________ (sonar).",
    highlightWords: "estudiaba cuando de repente ...",
    options: ["sonó", "ha sonado", "sonaba"],
    correctAnswer: "sonó",
    difficulty: "hard",
    translation: "Երեկ ես սովորում էի, երբ հանկարծ հեռախոսս զանգեց։",
    hint: "Շարունակական անցյալ գործողությունը (estudiaba) ընդհատվում է մեկ այլ կարճ գործողությամբ։",
    explanation: "Անցյալում տեղի ունեցող երկար գործողությունը (Imperfecto) ընդհատող կարճ գործողությունը միշտ դրվում է Pretérito Indefinido-ով (sonó)։"
  },
  {
    id: 15,
    sentence: "Siempre que nosotros ________ (ir) a la playa, hacíamos castillos de arena.",
    highlightWords: "Siempre que ...",
    options: ["fuimos", "íbamos", "hemos ido"],
    correctAnswer: "íbamos",
    difficulty: "hard",
    translation: "Ամեն անգամ, երբ մենք գնում էինք լողափ, ավազե ամրոցներ էինք սարքում։",
    hint: "«Siempre que...» (ամեն անգամ, երբ...) ցույց է տալիս կրկնվող, սովորական դարձած գործողություն անցյալում։",
    explanation: "Անցյալի կանոնավոր կերպով կրկնվող համատեքստային սովորությունը պահանջում է Pretérito Imperfecto (íbamos):"
  }
];

export const simonSaysQuestions: SimonSaysQuestion[] = [
  // EASY
  {
    id: 1,
    command: "¡Simón dice: habla más despacio!",
    meaning: "«Սիմոնն ասում է՝ խոսի՛ր ավելի դանդաղ»։",
    options: ["tú", "usted", "vosotros", "ustedes"],
    correctAnswer: "tú",
    difficulty: "easy",
    explanation: "«Habla»-ն «hablar» բայի հաստատական հրամայականն է (Imperativo Afirmativo) «tú» (դու) դեմքի համար (համընկնում է ներկա ժամանակի 3-րդ դեմքին)։",
    hint: "-ar վերջավորությամբ բայերի հրամայականը «tú»-ի համար վերջանում է «-a»-ով։"
  },
  {
    id: 2,
    command: "¡Simón dice: coma más verduras!",
    meaning: "«Սիմոնն ասում է՝ կերե՛ք (Դուք) ավելի շատ բանջարեղեն»։",
    options: ["tú", "usted", "vosotros", "ustedes"],
    correctAnswer: "usted",
    difficulty: "easy",
    explanation: "«Coma»-ն «comer» բայի հրամայականն է «usted» (Դուք՝ հարգական հոգնակի/եզակի) դեմքի համար (փոխվում է «-a»-ի, քանի որ -er բայ է)։",
    hint: "«Usted»-ի դեպքում -er/-ir բայերի վերջավորությունը դառնում է «-a»։"
  },
  {
    id: 3,
    command: "¡Simón dice: comed la fruta!",
    meaning: "«Սիմոնն ասում է՝ կերե՛ք (դուք՝ ընկերական) միրգը»։",
    options: ["tú", "usted", "vosotros", "ustedes"],
    correctAnswer: "vosotros",
    difficulty: "easy",
    explanation: "«Comed»-ը «comer» բայի հրամայականն է «vosotros» (դուք բոլորդ՝ Իսպանիայում) դեմքի համար։ Այն ստացվում է ինֆինիտիվից՝ «r»-ը փոխարինելով «d»-ով։",
    hint: "«Vosotros»-ի հաստատական հրամայականը միշտ ավարտվում է «-d» տառով (desayunad, comed, escribid):"
  },
  {
    id: 4,
    command: "¡Simón dice: escriban en la pizarra!",
    meaning: "«Սիմոնն ասում է՝ գրե՛ք (Դուք բոլորդ) գրատախտակին»։",
    options: ["tú", "usted", "vosotros", "ustedes"],
    correctAnswer: "ustedes",
    difficulty: "easy",
    explanation: "«Escriban»-ը «escribir» բայի հրամայականն է «ustedes» (Դուք՝ հարգական կամ ընդհանուր հոգնակի) դեմքի համար։",
    hint: "«Ustedes» դեմքի համար -er/-ir բայերի վերջավորությունը դառնում է «-an» (escriban, coman):"
  },

  // MEDIUM
  {
    id: 5,
    command: "¡Simón dice: no comas comida rápida!",
    meaning: "«Սիմոնն ասում է՝ արագ սնունդ մի՛ կեր»։",
    options: ["tú", "usted", "vosotros", "ustedes"],
    correctAnswer: "tú",
    difficulty: "medium",
    explanation: "Ժխտական հրամայականում (Imperativo Negativo) «tú» դեմքի համար «comer» բայը ստանում է «no comas» ձևը (օգտագործվում է Presente de Subjuntivo-ի վերջավորությունը)։",
    hint: "Ժխտական հրամայականում -er բայերը «tú»-ի համար ստանում են «-as» վերջավորություն (no comas):"
  },
  {
    id: 6,
    command: "¡Simón dice: haz los deberes ahora mismo!",
    meaning: "«Սիմոնն ասում է՝ հենց հիմա արա՛ տնայինդ»։",
    options: ["tú", "usted", "vosotros", "ustedes"],
    correctAnswer: "tú",
    difficulty: "medium",
    explanation: "«Haz»-ը «hacer» անկանոն բայի «tú» դեմքի հաստատական հրամայական ձևն է (haz, di, ve, pon, sal, sé, ten, ven):",
    hint: "Սա «hacer» բայի անկանոն ձևն է «tú»-ի համար (haz):"
  },
  {
    id: 7,
    command: "¡Simón dice: no abráis las ventanas!",
    meaning: "«Սիմոնն ասում է՝ մի՛ բացեք պատուհանները»։",
    options: ["tú", "usted", "vosotros", "ustedes"],
    correctAnswer: "vosotros",
    difficulty: "medium",
    explanation: "«No abráis»-ը «escribir»/«abrir» բայի ժխտական հրամայականն է «vosotros» դեմքի համար (օգտագործվում է subjuntivo-ի ձևը)։",
    hint: "Ժխտական հրամայականում «vosotros»-ը ստանում է «-éis» կամ «-áis» վերջավորություն (no abráis):"
  },
  {
    id: 8,
    command: "¡Simón dice: escuche con atención!",
    meaning: "«Սիմոնն ասում է՝ լսե՛ք ուշադիր (Դուք)»։",
    options: ["tú", "usted", "vosotros", "ustedes"],
    correctAnswer: "usted",
    difficulty: "medium",
    explanation: "«Escuche»-ն «escuchar» (-ar) բայի հրամայականն է «usted» հարգալից դեմքի համար (փոխվում է «-e»-ի):",
    hint: "-ar բայերի «usted» ձևը վերջանում է «-e»-ով (hable, escuche)։"
  },

  // HARD
  {
    id: 9,
    command: "¡Simón dice: sé sincero con tus amigos!",
    meaning: "«Սիմոնն ասում է՝ եղի՛ր անկեղծ ընկերներիդ հետ»։",
    options: ["tú", "usted", "vosotros", "ustedes"],
    correctAnswer: "tú",
    difficulty: "hard",
    explanation: "«Sé»-ն «ser» բայի անկանոն հաստատական հրամայականն է «tú» դեմքի համար։",
    hint: "«Ser» բայի հրամայականի եզակի երկրորդ դեմքի (tú) ձևն է «sé»՝ շեշտով, որպեսզի չշփոթվի անդրադարձ դերանվան հետ։"
  },
  {
    id: 10,
    command: "¡Simón dice: no tengan miedo de hablar!",
    meaning: "«Սիմոնն ասում է՝ մի՛ վախեցեք խոսելուց (Դուք բոլորդ)»։",
    options: ["tú", "usted", "vosotros", "ustedes"],
    correctAnswer: "ustedes",
    difficulty: "hard",
    explanation: "«No tengan»-ը «tener» բայի ժխտական հրամայականն է «ustedes» դեմքի համար (tener-ի հիմքը փոխվում է teng- և ավելանում է -an):",
    hint: "«Tener» բայի հոգնակի հարգական ժխտական ձևն է, որտեղ օգտագործվում է teng + an հիմքը։"
  },
  {
    id: 11,
    command: "¡Simón dice: haced todo con amor!",
    meaning: "«Սիմոնն ասում է՝ ամեն ինչ իմաստությամբ/սիրով արե՛ք (դուք)»։",
    options: ["tú", "usted", "vosotros", "ustedes"],
    correctAnswer: "vosotros",
    difficulty: "hard",
    explanation: "«Haced»-ը «hacer» բայի հաստատական հրամայականն է «vosotros»-ի համար (hacer -> haced, կանոնավոր է, քանի որ պարզապես r-ը փոխարինվում է d-ով)։",
    hint: "«Vosotros»-ի հաստատական հրամայականն անկանոն ձևեր չունի, պարզապես վերջին «r»-ը դառնում է «d»։"
  },
  {
    id: 12,
    command: "¡Simón dice: di la verdad siempre!",
    meaning: "«Սիմոնն ասում է՝ միշտ ճշմարտությունն ասա՛»։",
    options: ["tú", "usted", "vosotros", "ustedes"],
    correctAnswer: "tú",
    difficulty: "hard",
    explanation: "«Di»-ն «decir» բայի անկանոն հրամայական ձևն է «tú» (դու) դեմքի համար։",
    hint: "«Decir» բայը «tú»-ի համար դառնում է «di» հաստատական հրամայականում։"
  }
];
