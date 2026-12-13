// 20 Mins al Día: exercise library
//
// Each exercise is one row:
//   ['Name', 'Muscles', 'Levels', 'Equipment', 'Video', 1],
//
// Name       A name with seconds in it, like "(45 s)", is a timed hold of that length.
// Muscles    Codes joined with +, e.g. 'Cu+Gl'. To fill a slot, they must match it exactly.
//            Pe Pecho, Tr Tríceps, HF Hombro (F), HL Hombro (L), Bi Bíceps, Es Espalda,
//            Co Core, Cu Cuádriceps, Gl Glúteos, Is Isquiotibiales, Ge Gemelos.
//            Core exercises use Fr (Core · Frente) or Cs (Core · Costados).
//            Slots used by each day:
//              Push:   Pe+Tr, Pe+HF, Pe, Tr, Tr+Co, HF, HF+Tr
//              Pull:   Es+Bi, Es+Co, Es, Bi, HL, HL+Bi
//              Pierna: Cu+Gl, Cu+Ge, Cu, Gl+Is, Gl+Co, Ge+Co
// Levels     Digits: 0 Principiante, 1 Int. Bajo, 2 Int. Alto, 3 Experto. '123' = Int. Bajo to Experto.
// Equipment  ''      Ninguno                    nom    Ninguno (o mancuernas)
//            kb      Pesa rusa                  kbm    Pesa rusa
//            kbmn    Pesa rusa o mancuernas     kbmm   Pesa rusa o mancuernas
//            kb2     2 pesas rusas o mancuernas mn     Mancuernas
//            silla   Silla
//            chm     Chaleco con peso           ban    Banda de resistencia
//            bar     Barra de dominadas         barch  Barra + chaleco
//            mesa    Barra o escritorio firme
// Video      YT + 'shorts/...' is short for https://www.youtube.com/shorts/...
//            For any other site, write the full address in quotes.
// 1          Optional. Marks the exercise with a ★ as a recommended one.
//
// Rules: keep the quotes and commas, put a comma after every row except the last in a group,
// and write an apostrophe inside a name as \'. Renaming an exercise resets its history.
// If something here is wrong, the app shows the problem at the top of the page.

const YT = 'https://www.youtube.com/';

const EXERCISES = {
  push: [
    ['Elevaciones frontales con mancuernas', 'HF', '0123', 'mn', YT + 'watch?v=990t1zMfVko&t=5s'],
    ['Press de hombro con mancuernas', 'HF+Tr', '0123', 'mn', YT + 'watch?v=7UtpqhVAK_k', 1],
    ['Flexiones abiertas con rodillas en piso', 'Pe', '0', '', YT + 'shorts/zwb_m6n-qbo'],
    ['Flexiones abiertas en pared', 'Pe', '0', '', 'https://fitwill.app/es/exercise/2740/wide-push-up-wall/'],
    ['Flexión con rodillas en piso', 'Pe+Tr', '0', '', YT + 'shorts/YN5pE2JmzHM', 1],
    ['Flexión en pared', 'Pe+Tr', '0', '', YT + 'shorts/p8ZpiJTMKew', 1],
    ['Plancha alta a baja de rodillas', 'Tr+Co', '0', '', YT + 'watch?v=B6WKjq2qck0'],
    ['Elevaciones frontales con pesa rusa', 'HF', '0123', 'kbmm', YT + 'shorts/x2xfiBGRQ6c'],
    ['Press de pecho de pie', 'Pe+HF', '0123', 'kb', YT + 'watch?v=PH1jToFW4_8'],
    ['Press de pecho con 1 pesa rusa', 'Pe+Tr', '0123', 'kbm', YT + 'shorts/CXNhE6vnE-E'],
    ['Extensión de tríceps con pesa rusa', 'Tr', '0123', 'kbm', YT + 'shorts/RvPRg5JieeA'],
    ['Pec fly en piso con mancuernas', 'Pe', '0123', 'mn', YT + 'shorts/p0pBpLZ_d18'],
    ['Press de hombro con pesa rusa', 'HF+Tr', '0123', 'kbm', YT + 'shorts/wEDrFiuzzrs', 1],
    ['Flexión en pica con rodillas', 'HF+Tr', '1', '', YT + 'shorts/rluAxBrb9VY', 1],
    ['Flexión normal', 'Pe+Tr', '01', '', YT + 'shorts/cWrJFIdTje0', 1],
    ['Flexión abierta', 'Pe', '01', '', YT + 'shorts/QcibV6-RWwg'],
    ['Flexión diamante', 'Tr', '01', '', YT + 'shorts/bZJW_GR9jUk'],
    ['Plancha alta a baja', 'Tr+Co', '12', '', YT + 'shorts/xmaeU-JozaI'],
    ['Flexión en pica', 'HF+Tr', '23', '', YT + 'shorts/plRzSDRd4Qs', 1],
    ['Flexión normal con peso', 'Pe+Tr', '23', 'chm', YT + 'watch?v=rdpMZOr2Ars', 1],
    ['Flexión abierta con peso', 'Pe', '23', 'chm', YT + 'shorts/z-8EP58LYOY'],
    ['Flexión diamante con peso', 'Tr', '23', 'chm', YT + 'shorts/xTxK8rhMX10'],
    ['Flexión de esfinge', 'Tr+Co', '23', '', YT + 'shorts/JvG2Kt2GgGs'],
    ['Flexión en pica con pies elevados', 'HF+Tr', '3', '', YT + 'shorts/xk4NBMP1IJM', 1],
    ['Flexión de arquero', 'Pe+Tr', '3', '', YT + 'shorts/Ebu9H5yQEbY'],
    ['Flexión declinada (pies en la silla)', 'Pe+HF', '23', 'silla', YT + 'shorts/x3XztsyxHp4'],
    ['Elevación frontal isométrica con pesa rusa (45 s)', 'HF', '0123', 'kb', YT + 'watch?v=7Bg8_IPzTyo'],
    ['Press de piso con agarre de presión (pesa rusa)', 'Pe', '0123', 'kb', YT + 'shorts/bcLoDQuB_KI']
  ],
  pull: [
    ['Elevaciones laterales con mancuernas', 'HL', '0123', 'mn', YT + 'watch?v=NX4twx9uRok', 1],
    ['Curl de bíceps elevado con mancuernas', 'HL+Bi', '0123', 'mn', YT + 'watch?v=mmH9fT6YRas'],
    ['Remo inclinado con pesa rusa', 'Es+Bi', '0123', 'kb', YT + 'watch?v=vjM-TVScoao', 1],
    ['Ángeles invertidos', 'Es', '01', '', YT + 'shorts/04RaU03kgEI'],
    ['Superman con jalón', 'Es+Co', '01', 'nom', YT + 'watch?v=XMvTVF6IqP0'],
    ['Elevación lateral con pesas', 'HL', '0123', 'kb2', YT + 'shorts/zBqZqAjCnR4', 1],
    ['Horn curl', 'Bi', '0123', 'kb', YT + 'shorts/1naOMuRpNqA'],
    ['Curl con bandas', 'Bi', '0123', 'ban', YT + 'watch?v=eBXEQ3v8fSY'],
    ['Pullover', 'Es', '0123', 'kbm', YT + 'shorts/96STTfPthqQ'],
    ['Remo vertical con pesa rusa', 'HL', '0123', 'kbm', YT + 'shorts/6ARhwq3_2ws', 1],
    ['Halo con pesa rusa', 'HL', '0123', 'kb', YT + 'shorts/vPCAP-rHUR0'],
    ['Remo invertido (piernas dobladas)', 'Es+Bi', '1', 'mesa', YT + 'watch?v=Eh5FY4dpC3c', 1],
    ['Dominadas negativas', 'Es+Bi', '1', 'bar', YT + 'shorts/0ZP86cDHXnM', 1],
    ['Remo inclinado a una mano', 'Es+Bi', '0123', 'kbm', YT + 'shorts/cBbkLv3ZcDs', 1],
    ['Remo invertido (piernas estiradas)', 'Es+Bi', '12', 'mesa', YT + 'watch?v=cczgGh3YdWE', 1],
    ['Elevación lateral con banda', 'HL', '0123', 'ban', YT + 'watch?v=F_VNJ0busKc'],
    ['Remo en plancha', 'Es+Co', '23', 'kb2', YT + 'shorts/w9YWgj3r-kI'],
    ['Curl de bíceps elevado', 'HL+Bi', '0123', 'kbmn', YT + 'watch?v=mmH9fT6YRas'],
    ['Dominada supinada', 'Es+Bi', '2', 'bar', YT + 'shorts/P-ewAI7ns5E', 1],
    ['Remo invertido (piernas elevadas)', 'Es+Bi', '2', 'mesa', YT + 'watch?v=8grT7NqpOxw', 1],
    ['Dominada', 'Es+Bi', '01', 'bar', YT + 'shorts/BT3CSQKeEww', 1],
    ['Dominada con peso', 'Es+Bi', '23', 'barch', YT + 'shorts/aLBlVXR8j08'],
    ['Elevación lateral a una mano con pesa rusa', 'HL', '0123', 'kb', YT + 'watch?v=D3K6acqhHpQ'],
    ['Elevación lateral inclinada con pesa rusa', 'HL', '0123', 'kb', YT + 'watch?v=iywNsBvOY-g'],
    ['Remo renegado a una mano con pesa rusa', 'Es+Co', '23', 'kb', YT + 'shorts/6rWeJh_e2jA'],
    ['Superman con mancuernas', 'Es+Co', '0123', 'mn', YT + 'watch?v=G9OUDfToG0A'],
    ['Dominada con elevación de rodillas', 'Es+Co', '23', 'bar', YT + 'watch?v=3k6CuDOgg6k'],
    ['Curl concentrado a una mano con pesa rusa', 'Bi', '0123', 'kb', YT + 'watch?v=ik3rx5ncFMI'],
    ['Curl isométrico a 90° (30 s)', 'Bi', '0123', 'kb', YT + 'watch?v=UUCCPX2CoBU'],
    ['Curl a elevación lateral a una mano con pesa rusa', 'HL+Bi', '0123', 'kb', YT + 'watch?v=I5yUufHMVJE']
  ],
  pierna: [
    ['Sentadilla asistida con silla', 'Cu+Gl', '0', 'silla', YT + 'shorts/0cR3trxOgAY', 1],
    ['Sentadilla', 'Cu+Gl', '01', '', YT + 'shorts/zzKu_zgCH8c', 1],
    ['Buenos días con pesa rusa', 'Gl+Is', '23', 'kb', YT + 'watch?v=A42LMU4iQWM'],
    ['Puente de glúteos', 'Gl+Co', '01', '', YT + 'shorts/FfXq0AUz_Xw', 1],
    ['Zancada hacia atrás', 'Cu+Gl', '01', '', YT + 'shorts/8xtGoDqX4c8', 1],
    ['Sentadilla con elevación de talones', 'Cu+Ge', '01', '', YT + 'watch?v=rhhShWpEhF8'],
    ['Elevación de talones', 'Ge', '01', '', YT + 'watch?v=Uyg2QR1WAq8'],
    ['Elevación de talones con pesa rusa', 'Ge', '23', 'kb', YT + 'watch?v=AFVCk9s998Y'],
    ['Sentadilla isométrica (45 s)', 'Cu', '01', '', YT + 'shorts/N2K_KXviL4w'],
    ['Sentadilla búlgara', 'Cu+Gl', '01', '', YT + 'shorts/vNoLabSf5Mk', 1],
    ['Sentadilla con salto', 'Cu+Ge', '01', '', YT + 'shorts/9hi65bciMdA', 1],
    ['Sentadilla goblet', 'Cu+Gl', '23', 'kbm', YT + 'shorts/7-80HiXX1K8', 1],
    ['Zancada hacia atrás goblet', 'Cu+Gl', '23', 'kbm', YT + 'shorts/oU7Z1lSbvA0', 1],
    ['Peso muerto rumano', 'Gl+Is', '0123', 'kbm', YT + 'shorts/YTg29FfdaQk', 1],
    ['Sentadilla con elevación de talones + peso', 'Cu+Ge', '23', 'kbm', YT + 'shorts/3wCp6MN2Z_Q'],
    ['Sentadilla isométrica + peso (45 s)', 'Cu', '23', 'kbm', YT + 'shorts/vfa2G-mKyI8'],
    ['Puente de glúteos a una pierna', 'Gl+Co', '01', '', YT + 'shorts/D3VXJN8AR2k', 1],
    ['Sentadilla isométrica a una pierna (45 s)', 'Cu', '2', '', YT + 'shorts/V7sM8KtbxRk'],
    ['Puente de glúteos a una pierna + peso', 'Gl+Co', '23', 'kbm', YT + 'shorts/TCAWZbdNroA', 1],
    ['Swing de pesa rusa', 'Gl+Is', '0123', 'kb', YT + 'shorts/ao4TqSb0zxQ'],
    ['Sentadilla búlgara con peso', 'Cu+Gl', '23', 'kbm', YT + 'shorts/9glgC3gTrg4', 1],
    ['Peso muerto rumano a una pierna', 'Gl+Is', '23', 'kbm', YT + 'shorts/Z3TRkamr5jA', 1],
    ['Sentadilla pistola asistida', 'Cu+Gl', '23', '', YT + 'shorts/4yvWPos4ark'],
    ['Sentadilla con salto + peso', 'Cu+Ge', '23', 'kbm', YT + 'shorts/sCqllk6DR9w', 1],
    ['Sentadilla pistola', 'Cu+Gl', '3', '', YT + 'watch?v=LedPBQ4MdSw'],
    ['Puente de glúteos con pies en la silla', 'Gl+Is', '01', 'silla', YT + 'watch?v=3NR5UbLgQhE'],
    ['Buenos días sin peso', 'Gl+Is', '01', '', YT + 'watch?v=61zbhuRiwQg'],
    ['Elevación de talones goblet', 'Ge+Co', '0123', 'kb', YT + 'watch?v=ty9KkLffwKM']
  ],
  core: [
    ['Plancha lateral con rodillas en piso (45 s)', 'Cs', '0', '', YT + 'shorts/F0mMa36HPxQ', 1],
    ['Plancha de rodillas (45 s)', 'Fr', '0', '', YT + 'shorts/DKz50AGu8HE', 1],
    ['Toques de talón', 'Cs', '0', '', YT + 'shorts/Q6-lgOkv1Bo'],
    ['Crunch de 90 grados', 'Fr', '01', '', YT + 'shorts/v4Vf0hbBw4U', 1],
    ['Toques de pie acostado', 'Fr', '0', '', YT + 'watch?v=yvoIdwwwCpE'],
    ['Crunch inverso con rodillas dobladas', 'Fr', '01', '', YT + 'watch?v=Bf_Bxev3epc'],
    ['Dead bug', 'Fr', '01', '', YT + 'watch?v=bxn9FBrt4-A'],
    ['Plancha (45 s)', 'Fr', '01', '', YT + 'shorts/ysX1CpHKGCo', 1],
    ['Russian twists', 'Cs', '01', '', YT + 'shorts/iFQV6q4xRXM', 1],
    ['Elevación de piernas (manos en glúteos)', 'Fr', '1', '', YT + 'watch?v=4oYU_1HjbtM'],
    ['Plancha lateral (45 s)', 'Cs', '01', '', YT + 'shorts/GaugOQIlUPs', 1],
    ['Elevación de piernas (manos a los lados)', 'Fr', '12', '', YT + 'shorts/rPBOgb4pUs0'],
    ['Elevación de piernas (+ cadera)', 'Fr', '12', '', YT + 'shorts/PfXQJ1-s9A8'],
    ['Crunch inverso', 'Fr', '12', '', YT + 'watch?v=hQ1QoEOojM0'],
    ['Patadas de tijera', 'Fr', '12', '', YT + 'watch?v=5V4CETRga4E'],
    ['Hollow hold (45 s)', 'Fr', '01', '', YT + 'shorts/YHBp6fvXYcI'],
    ['Plancha con toques de hombro', 'Cs', '12', '', YT + 'shorts/ePIdW-pGUrA'],
    ['Russian twists con pesa rusa', 'Cs', '23', 'kbm', YT + 'shorts/K80odVvPnDk', 1],
    ['Press Pallof con banda', 'Cs', '0123', 'ban', YT + 'watch?v=qrjDv2wGL4I'],
    ['Hollow hold + peso (45 s)', 'Fr', '23', 'kbmm', YT + 'shorts/IR7JZPWA8oY'],
    ['Crunch de 90 grados + peso', 'Fr', '23', 'kbmm', YT + 'watch?v=TY8NqXVCGLo', 1],
    ['Dead bug con pesa rusa', 'Fr', '23', 'kbmm', YT + 'watch?v=oGasdDwUWSs'],
    ['Plancha con peso (45 s)', 'Fr', '23', 'chm', YT + 'shorts/6veVg5Bs9AI', 1],
    ['Elevación de rodillas con barra', 'Fr', '23', 'bar', YT + 'shorts/p_-7tJ2wN8U'],
    ['Plancha estrella (45 s)', 'Cs', '3', '', YT + 'shorts/OfLBgIsyOaw', 1],
    ['Elevación de piernas con barra', 'Fr', '3', 'bar', YT + 'shorts/61kcJvPU2zI'],
    ['Plancha lateral con peso (45 s)', 'Cs', '23', 'kbmm', YT + 'shorts/BCnN6BFgCZM']
  ]
};
