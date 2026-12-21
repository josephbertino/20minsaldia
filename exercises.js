// 20 Mins al Día: exercise library
//
// Each exercise is one row:
//   ['Name', 'Muscles', 'Levels', 'Equipment', 'Video'],
//
// Name       Exercise name
// Muscles    Codes joined with +, e.g. 'CU+GL'. To fill a slot, they must match it exactly.
//            PE Pecho, TR Tríceps, HF Hombro (F), HL Hombro (L), BI Bíceps, ES Espalda,
//            CO Core, CU Cuádriceps, GL Glúteos, IS Isquiotibiales, GE Gemelos.
//            Core exercises use FR (Core · Frente) or CS (Core · Costados).
//            Slots used by each day:
//              Push:   PE+TR, PE+HF, PE, TR, TR+CO, HF, HF+TR
//              Pull:   ES+BI, ES+CO, ES, BI, HL, HL+BI
//              Pierna: CU+GL, CU+GE, CU, GL+IS, GL+CO, GE, GE+CO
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
//
// Rules: keep the quotes and commas, put a comma after every row except the last in a group,
// and write an apostrophe inside a name as \'. Renaming an exercise resets its history.
// If something here is wrong, the app shows the problem at the top of the page.

const YT = 'https://www.youtube.com/';

const EXERCISES = {
  push: [
    ['Elevaciones frontales con mancuernas', 'HF', '0123', 'mn', YT + 'watch?v=990t1zMfVko&t=5s'],
    ['Press de hombro con mancuernas', 'HF+TR', '0123', 'mn', YT + 'watch?v=7UtpqhVAK_k'],
    ['Flexiones abiertas con rodillas en piso', 'PE', '0', '', YT + 'shorts/zwb_m6n-qbo'],
    ['Flexiones abiertas en pared', 'PE', '0', '', 'https://fitwill.app/es/exercise/2740/wide-push-up-wall/'],
    ['Flexión con rodillas en piso', 'PE+TR', '0', '', YT + 'shorts/YN5pE2JmzHM'],
    ['Flexión en pared', 'PE+TR', '0', '', YT + 'shorts/p8ZpiJTMKew'],
    ['Plancha alta a baja de rodillas', 'TR+CO', '0', '', YT + 'watch?v=B6WKjq2qck0'],
    ['Elevaciones frontales con pesa rusa', 'HF', '0123', 'kbmm', YT + 'shorts/x2xfiBGRQ6c'],
    ['Press de pecho de pie', 'PE+HF', '0123', 'kb', YT + 'watch?v=PH1jToFW4_8'],
    ['Press de pecho con 1 pesa rusa', 'PE+TR', '0123', 'kbm', YT + 'shorts/CXNhE6vnE-E'],
    ['Extensión de tríceps con pesa rusa', 'TR', '0123', 'kbm', YT + 'shorts/RvPRg5JieeA'],
    ['Pec fly en piso con mancuernas', 'PE', '0123', 'mn', YT + 'shorts/p0pBpLZ_d18'],
    ['Press de hombro con pesa rusa', 'HF+TR', '0123', 'kbm', YT + 'shorts/wEDrFiuzzrs'],
    ['Flexión en pica con rodillas', 'HF+TR', '1', '', YT + 'shorts/rluAxBrb9VY'],
    ['Flexión normal', 'PE+TR', '01', '', YT + 'shorts/cWrJFIdTje0'],
    ['Flexión abierta', 'PE', '01', '', YT + 'shorts/QcibV6-RWwg'],
    ['Flexión diamante', 'TR', '01', '', YT + 'shorts/bZJW_GR9jUk'],
    ['Plancha alta a baja', 'TR+CO', '12', '', YT + 'shorts/xmaeU-JozaI'],
    ['Flexión en pica', 'HF+TR', '23', '', YT + 'shorts/plRzSDRd4Qs'],
    ['Flexión normal con peso', 'PE+TR', '23', 'chm', YT + 'watch?v=rdpMZOr2Ars'],
    ['Flexión abierta con peso', 'PE', '23', 'chm', YT + 'shorts/z-8EP58LYOY'],
    ['Flexión diamante con peso', 'TR', '23', 'chm', YT + 'shorts/xTxK8rhMX10'],
    ['Flexión de esfinge', 'TR+CO', '23', '', YT + 'shorts/JvG2Kt2GgGs'],
    ['Flexión en pica con pies elevados', 'HF+TR', '3', '', YT + 'shorts/xk4NBMP1IJM'],
    ['Flexión de arquero', 'PE+TR', '3', '', YT + 'shorts/Ebu9H5yQEbY'],
    ['Flexión declinada (pies en la silla)', 'PE+HF', '23', 'silla', YT + 'shorts/x3XztsyxHp4'],
    ['Elevación frontal isométrica con pesa rusa (hold)', 'HF', '0123', 'kb', YT + 'watch?v=7Bg8_IPzTyo'],
    ['Elevación frontal isométrica con pesa rusa', 'HF', '0123', 'kb', YT + 'shorts/h9xfpTrAvkE'],
    ['Press de piso con agarre de presión (pesa rusa)', 'PE', '0123', 'kb', YT + 'shorts/bcLoDQuB_KI']
  ],
  pull: [
    ['Elevaciones laterales con mancuernas', 'HL', '0123', 'mn', YT + 'watch?v=NX4twx9uRok'],
    ['Curl de bíceps elevado con mancuernas', 'HL+BI', '0123', 'mn', YT + 'watch?v=mmH9fT6YRas'],
    ['Remo inclinado con pesa rusa', 'ES+BI', '0123', 'kb', YT + 'watch?v=vjM-TVScoao'],
    ['Ángeles invertidos', 'ES', '01', '', YT + 'shorts/04RaU03kgEI'],
    ['Superman con jalón', 'ES+CO', '01', 'nom', YT + 'watch?v=XMvTVF6IqP0'],
    ['Elevación lateral con pesas', 'HL', '0123', 'kb2', YT + 'shorts/zBqZqAjCnR4'],
    ['Horn curl', 'BI', '0123', 'kb', YT + 'shorts/1naOMuRpNqA'],
    ['Curl con bandas', 'BI', '0123', 'ban', YT + 'watch?v=eBXEQ3v8fSY'],
    ['Pullover', 'ES', '0123', 'kbm', YT + 'shorts/96STTfPthqQ'],
    ['Remo vertical con pesa rusa', 'HL', '0123', 'kbm', YT + 'shorts/6ARhwq3_2ws'],
    ['Halo con pesa rusa', 'HL', '0123', 'kb', YT + 'shorts/vPCAP-rHUR0'],
    ['Remo invertido (piernas dobladas)', 'ES+BI', '1', 'mesa', YT + 'watch?v=Eh5FY4dpC3c'],
    ['Dominadas negativas', 'ES+BI', '1', 'bar', YT + 'shorts/0ZP86cDHXnM'],
    ['Remo inclinado a una mano', 'ES+BI', '0123', 'kbm', YT + 'shorts/cBbkLv3ZcDs'],
    ['Remo invertido (piernas estiradas)', 'ES+BI', '12', 'mesa', YT + 'watch?v=cczgGh3YdWE'],
    ['Elevación lateral con banda', 'HL', '0123', 'ban', YT + 'watch?v=F_VNJ0busKc'],
    ['Remo en plancha', 'ES+CO', '23', 'kb2', YT + 'shorts/w9YWgj3r-kI'],
    ['Curl de bíceps elevado', 'HL+BI', '0123', 'kbmn', YT + 'watch?v=mmH9fT6YRas'],
    ['Dominada supinada', 'ES+BI', '2', 'bar', YT + 'shorts/P-ewAI7ns5E'],
    ['Remo invertido (piernas elevadas)', 'ES+BI', '2', 'mesa', YT + 'watch?v=8grT7NqpOxw'],
    ['Dominada', 'ES+BI', '01', 'bar', YT + 'shorts/BT3CSQKeEww'],
    ['Dominada con peso', 'ES+BI', '23', 'barch', YT + 'shorts/aLBlVXR8j08'],
    ['Elevación lateral a una mano con pesa rusa', 'HL', '0123', 'kb', YT + 'watch?v=D3K6acqhHpQ'],
    ['Elevación lateral inclinada con pesa rusa', 'HL', '0123', 'kb', YT + 'watch?v=iywNsBvOY-g'],
    ['Remo renegado a una mano con pesa rusa', 'ES+CO', '23', 'kb', YT + 'shorts/6rWeJh_e2jA'],
    ['Superman con mancuernas', 'ES+CO', '0123', 'mn', YT + 'watch?v=G9OUDfToG0A'],
    ['Dominada con elevación de rodillas', 'ES+CO', '23', 'bar', YT + 'watch?v=3k6CuDOgg6k'],
    ['Curl concentrado a una mano con pesa rusa', 'BI', '0123', 'kb', YT + 'watch?v=ik3rx5ncFMI'],
    ['Iso Hold Single Arm Bicep Curl', 'BI', '0123', 'kb', YT + 'watch?v=UUCCPX2CoBU'],
    ['Curl a elevación lateral a una mano con pesa rusa', 'HL+BI', '0123', 'kb', YT + 'watch?v=I5yUufHMVJE']
  ],
  pierna: [
    ['Sentadilla asistida con silla', 'CU+GL', '0', 'silla', YT + 'shorts/0cR3trxOgAY'],
    ['Sentadilla', 'CU+GL', '01', '', YT + 'shorts/zzKu_zgCH8c'],
    ['Buenos días con pesa rusa', 'GL+IS', '23', 'kb', YT + 'watch?v=A42LMU4iQWM'],
    ['Puente de glúteos', 'GL+CO', '01', '', YT + 'shorts/FfXq0AUz_Xw'],
    ['Zancada hacia atrás', 'CU+GL', '01', '', YT + 'shorts/8xtGoDqX4c8'],
    ['Sentadilla con elevación de talones', 'CU+GE', '01', '', YT + 'watch?v=rhhShWpEhF8'],
    ['Elevación de talones', 'GE', '01', '', YT + 'watch?v=Uyg2QR1WAq8'],
    ['Elevación de talones con pesa rusa', 'GE', '23', 'kb', YT + 'watch?v=AFVCk9s998Y'],
    ['Sentadilla isométrica', 'CU', '01', '', YT + 'shorts/N2K_KXviL4w'],
    ['Sentadilla búlgara', 'CU+GL', '01', '', YT + 'shorts/vNoLabSf5Mk'],
    ['Sentadilla con salto', 'CU+GE', '01', '', YT + 'shorts/9hi65bciMdA'],
    ['Sentadilla goblet', 'CU+GL', '23', 'kbm', YT + 'shorts/7-80HiXX1K8'],
    ['Zancada hacia atrás goblet', 'CU+GL', '23', 'kbm', YT + 'shorts/oU7Z1lSbvA0'],
    ['Peso muerto rumano', 'GL+IS', '0123', 'kbm', YT + 'shorts/YTg29FfdaQk'],
    ['Sentadilla con elevación de talones + peso', 'CU+GE', '23', 'kbm', YT + 'shorts/3wCp6MN2Z_Q'],
    ['Sentadilla isométrica + peso', 'CU', '23', 'kbm', YT + 'shorts/vfa2G-mKyI8'],
    ['Puente de glúteos a una pierna', 'GL+CO', '01', '', YT + 'shorts/D3VXJN8AR2k'],
    ['Sentadilla isométrica a una pierna', 'CU', '2', '', YT + 'shorts/V7sM8KtbxRk'],
    ['Puente de glúteos a una pierna + peso', 'GL+CO', '23', 'kbm', YT + 'shorts/TCAWZbdNroA'],
    ['Swing de pesa rusa', 'GL+IS', '0123', 'kb', YT + 'shorts/ao4TqSb0zxQ'],
    ['Sentadilla búlgara con peso', 'CU+GL', '23', 'kbm', YT + 'shorts/9glgC3gTrg4'],
    ['Peso muerto rumano a una pierna', 'GL+IS', '23', 'kbm', YT + 'shorts/Z3TRkamr5jA'],
    ['Sentadilla pistola asistida', 'CU+GL', '23', '', YT + 'shorts/4yvWPos4ark'],
    ['Sentadilla con salto + peso', 'CU+GE', '23', 'kbm', YT + 'shorts/sCqllk6DR9w'],
    ['Sentadilla pistola', 'CU+GL', '3', '', YT + 'watch?v=LedPBQ4MdSw'],
    ['Puente de glúteos con pies en la silla', 'GL+IS', '01', 'silla', YT + 'watch?v=3NR5UbLgQhE'],
    ['Buenos días sin peso', 'GL+IS', '01', '', YT + 'watch?v=61zbhuRiwQg'],
    ['Elevación de talones goblet', 'GE+CO', '0123', 'kb', YT + 'watch?v=ty9KkLffwKM']
  ],
  core: [
    ['Plancha lateral con rodillas en piso', 'CS', '0', '', YT + 'shorts/F0mMa36HPxQ'],
    ['Plancha de rodillas', 'FR', '0', '', YT + 'shorts/DKz50AGu8HE'],
    ['Toques de talón', 'CS', '0', '', YT + 'shorts/Q6-lgOkv1Bo'],
    ['Crunch de 90 grados', 'FR', '01', '', YT + 'shorts/v4Vf0hbBw4U'],
    ['Toques de pie acostado', 'FR', '0', '', YT + 'watch?v=yvoIdwwwCpE'],
    ['Crunch inverso con rodillas dobladas', 'FR', '01', '', YT + 'watch?v=Bf_Bxev3epc'],
    ['Dead bug', 'FR', '01', '', YT + 'watch?v=bxn9FBrt4-A'],
    ['Plancha', 'FR', '01', '', YT + 'shorts/ysX1CpHKGCo'],
    ['Russian twists', 'CS', '01', '', YT + 'shorts/iFQV6q4xRXM'],
    ['Elevación de piernas (manos en glúteos)', 'FR', '1', '', YT + 'watch?v=4oYU_1HjbtM'],
    ['Plancha lateral', 'CS', '01', '', YT + 'shorts/GaugOQIlUPs'],
    ['Elevación de piernas (manos a los lados)', 'FR', '12', '', YT + 'shorts/rPBOgb4pUs0'],
    ['Elevación de piernas (+ cadera)', 'FR', '12', '', YT + 'shorts/PfXQJ1-s9A8'],
    ['Crunch inverso', 'FR', '12', '', YT + 'watch?v=hQ1QoEOojM0'],
    ['Patadas de tijera', 'FR', '12', '', YT + 'watch?v=5V4CETRga4E'],
    ['Hollow hold', 'FR', '01', '', YT + 'shorts/YHBp6fvXYcI'],
    ['Plancha con toques de hombro', 'CS', '12', '', YT + 'shorts/ePIdW-pGUrA'],
    ['Russian twists con pesa rusa', 'CS', '23', 'kbm', YT + 'shorts/K80odVvPnDk'],
    ['Press Pallof con banda', 'CS', '0123', 'ban', YT + 'watch?v=qrjDv2wGL4I'],
    ['Hollow hold + peso', 'FR', '23', 'kbmm', YT + 'shorts/IR7JZPWA8oY'],
    ['Crunch de 90 grados + peso', 'FR', '23', 'kbmm', YT + 'watch?v=TY8NqXVCGLo'],
    ['Dead bug con pesa rusa', 'FR', '23', 'kbmm', YT + 'watch?v=oGasdDwUWSs'],
    ['Plancha con peso', 'FR', '23', 'chm', YT + 'shorts/6veVg5Bs9AI'],
    ['Elevación de rodillas con barra', 'FR', '23', 'bar', YT + 'shorts/p_-7tJ2wN8U'],
    ['Plancha estrella', 'CS', '3', '', YT + 'shorts/OfLBgIsyOaw'],
    ['Elevación de piernas con barra', 'FR', '3', 'bar', YT + 'shorts/61kcJvPU2zI'],
    ['Plancha lateral con peso', 'CS', '23', 'kbmm', YT + 'shorts/BCnN6BFgCZM']
  ]
};
