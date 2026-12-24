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
//            kb      Pesa rusa                  kbmn   Pesa rusa o mancuernas
//            mn      Mancuernas                 silla  Silla
//            chm     Chaleco con peso           mesa    Barra o escritorio firme
//            bar     Barra de dominadas         barch  Barra + chaleco
// Video      YT + 'shorts/...' is short for https://www.youtube.com/shorts/...
//            For any other site, write the full address in quotes.
//
// Rules: keep the quotes and commas, put a comma after every row except the last in a group,
// and write an apostrophe inside a name as \'. Renaming an exercise resets its history.
// If something here is wrong, the app shows the problem at the top of the page.

const YT = 'https://www.youtube.com/';

const EXERCISES = {
  push: [
    ['Flexiones abiertas con rodillas en piso', 'PE', '0', '', YT + 'shorts/zwb_m6n-qbo'],
    ['Flexiones abiertas en pared', 'PE', '0', '', YT + 'shorts/BApAd0yDt3Y'],
    ['Flexión con rodillas en piso', 'PE+TR', '0', '', YT + 'shorts/YN5pE2JmzHM'],
    ['Flexión en pared', 'PE+TR', '0', '', YT + 'shorts/p8ZpiJTMKew'],
    ['Plancha alta a baja de rodillas', 'TR+CO', '0', '', YT + 'watch?v=B6WKjq2qck0'],
    ['Flexión normal', 'PE+TR', '01', '', YT + 'shorts/cWrJFIdTje0'],
    ['Flexión abierta', 'PE', '01', '', YT + 'shorts/QcibV6-RWwg'],
    ['Flexión diamante', 'TR', '01', '', YT + 'shorts/bZJW_GR9jUk'],
    ['Elevaciones frontales con mancuernas', 'HF', '0123', 'mn', YT + 'watch?v=xagEKj2yDc8'],
    ['Elevaciones frontales con pesa rusa', 'HF', '0123', 'kb', YT + 'shorts/x2xfiBGRQ6c'],
    ['Press de hombro con mancuernas', 'HF+TR', '0123', 'mn', YT + 'shorts/UcakkCPy-rk'],
    ['Press de hombro con pesa rusa', 'HF+TR', '0123', 'kb', YT + 'shorts/wEDrFiuzzrs'],
    ['Press de pecho de pie', 'PE+HF', '0123', 'kb', YT + 'shorts/dMg2AzoEt_w'],
    ['Press de pecho unilateral con pesa rusa', 'PE+TR', '0123', 'kb', YT + 'shorts/CXNhE6vnE-E'],
    ['Press de pecho con agarre de presión (pesa rusa)', 'PE', '0123', 'kb', YT + 'shorts/bcLoDQuB_KI'],
    ['Extensión de tríceps con pesa rusa', 'TR', '0123', 'kb', YT + 'shorts/RvPRg5JieeA'],
    ['Pec fly en piso con mancuernas', 'PE', '0123', 'mn', YT + 'shorts/p0pBpLZ_d18'],
    ['Elevación frontal isométrica con mancuernas', 'HF', '0123', 'mn', YT + 'watch?v=7Bg8_IPzTyo'],
    ['Elevación frontal isométrica con pesa rusa', 'HF', '0123', 'kb', YT + 'shorts/nXlVZMTxqXU'],
    ['Plancha alta a baja', 'TR+CO', '12', '', YT + 'shorts/xmaeU-JozaI'],
    ['Flexión en pica con rodillas', 'HF+TR', '1', '', YT + 'shorts/rluAxBrb9VY'],
    ['Flexión en pica', 'HF+TR', '23', '', YT + 'shorts/plRzSDRd4Qs'],
    ['Flexión en pica con pies elevados', 'HF+TR', '3', '', YT + 'shorts/xk4NBMP1IJM'],
    ['Flexión normal con chaleco', 'PE+TR', '23', 'chm', YT + 'watch?v=rdpMZOr2Ars'],
    ['Flexión abierta con chaleco', 'PE', '23', 'chm', YT + 'shorts/z-8EP58LYOY'],
    ['Flexión diamante con chaleco', 'TR', '23', 'chm', YT + 'shorts/xTxK8rhMX10'],
    ['Flexión de esfinge', 'TR+CO', '23', '', YT + 'shorts/JvG2Kt2GgGs'],
    ['Flexión declinada (pies en la silla)', 'PE+HF', '23', 'silla', YT + 'shorts/x3XztsyxHp4'],
    ['Flexión de arquero', 'PE+TR', '3', '', YT + 'shorts/Ebu9H5yQEbY']
  ],
  pull: [
    ['Ángeles invertidos', 'ES', '01', '', YT + 'shorts/04RaU03kgEI'],
    ['Superman (mancuernas opcional)', 'ES+CO', '0123', 'nom', YT + 'watch?v=XMvTVF6IqP0'],
    ['Dominada', 'ES+BI', '01', 'bar', YT + 'shorts/BT3CSQKeEww'],
    ['Dominada con chaleco', 'ES+BI', '23', 'barch', YT + 'shorts/aLBlVXR8j08'],
    ['Dominada con elevación de rodillas', 'ES+CO', '23', 'bar', YT + 'watch?v=3k6CuDOgg6k'],
    ['Dominada supinada', 'ES+BI', '23', 'bar', YT + 'shorts/P-ewAI7ns5E'],
    ['Remo invertido (piernas dobladas)', 'ES+BI', '12', 'mesa', YT + 'watch?v=Eh5FY4dpC3c'],
    ['Remo invertido (piernas elevadas)', 'ES+BI', '23', 'mesa', YT + 'watch?v=8grT7NqpOxw'],
    ['Dominadas negativas', 'ES+BI', '1', 'bar', YT + 'shorts/0ZP86cDHXnM'],
    ['Elevaciones laterales a dobles manos', 'HL', '0123', 'mn', YT + 'watch?v=XPPfnSEATJA'],
    ['Elevación lateral a una mano', 'HL', '0123', 'kbmn', YT + 'shorts/0ft9b4kExh8'],
    ['Curl de bíceps elevado con mancuernas', 'HL+BI', '0123', 'mn', YT + 'watch?v=mmH9fT6YRas'],
    ['Curl de bíceps elevado', 'HL+BI', '0123', 'kbmn', YT + 'watch?v=mmH9fT6YRas'],
    ['Remo inclinado con pesa rusa', 'ES+BI', '0123', 'kb', YT + 'watch?v=vjM-TVScoao'],
    ['Remo inclinado a una mano', 'ES+BI', '0123', 'kb', YT + 'shorts/cBbkLv3ZcDs'],
    ['Horn curl', 'BI', '0123', 'kb', YT + 'shorts/1naOMuRpNqA'],
    ['Pullover', 'ES', '0123', 'kb', YT + 'shorts/96STTfPthqQ'],
    ['Remo vertical con pesa rusa', 'HL', '0123', 'kb', YT + 'shorts/6ARhwq3_2ws'],
    ['Halo con pesa rusa', 'HL', '0123', 'kb', YT + 'shorts/vPCAP-rHUR0'],
    ['Curl concentrado a una mano con pesa rusa', 'BI', '0123', 'kb', YT + 'watch?v=OfgQrQCLJsk&t=17'],
    ['Iso Hold Single Arm Bicep Curl', 'BI', '0123', 'mn', YT + 'watch?v=UUCCPX2CoBU'],
    ['Curl a elevación lateral', 'HL+BI', '0123', 'mn', YT + 'watch?v=I5yUufHMVJE'],
    ['Remo renegado', 'ES+CO', '123', 'kbmn', YT + 'shorts/6rWeJh_e2jA'],
    ['Up, Side to Side, and Over with Kettlebell', 'BI+ES', '23', 'kb', 'https://www.instagram.com/p/DgoqdAUSaQe/']
  ],
  pierna: [
    ['Sentadilla', 'CU+GL', '01', '', YT + 'shorts/zzKu_zgCH8c'],
    ['Sentadilla isométrica', 'CU', '01', '', YT + 'shorts/N2K_KXviL4w'],
    ['Sentadilla isométrica a una pierna', 'CU', '2', '', YT + 'shorts/V7sM8KtbxRk'],
    ['Sentadilla isométrica + peso', 'CU', '23', 'kb', YT + 'shorts/vfa2G-mKyI8'],
    ['Sentadilla asistida con silla', 'CU+GL', '0', 'silla', YT + 'shorts/0cR3trxOgAY'],
    ['Sentadilla pistola', 'CU+GL', '3', '', YT + 'shorts/uR0mlXTmfiI'],
    ['Sentadilla pistola asistida', 'CU+GL', '23', '', YT + 'shorts/4yvWPos4ark'],
    ['Sentadilla búlgara', 'CU+GL', '01', '', YT + 'shorts/vNoLabSf5Mk'],
    ['Sentadilla búlgara con peso', 'CU+GL', '23', 'kb', YT + 'shorts/9glgC3gTrg4'],
    ['Sentadilla con elevación de talones', 'CU+GE', '01', '', YT + 'watch?v=rhhShWpEhF8'],
    ['Sentadilla con elevación de talones + peso', 'CU+GE', '23', 'kb', YT + 'shorts/3wCp6MN2Z_Q'],
    ['Sentadilla con salto', 'CU+GE', '01', '', YT + 'shorts/9hi65bciMdA'],
    ['Sentadilla con salto + peso', 'CU+GE', '23', 'kb', YT + 'shorts/sCqllk6DR9w'],
    ['Sentadilla goblet', 'CU+GL', '23', 'kb', YT + 'shorts/7-80HiXX1K8'],
    ['Puente de glúteos', 'GL+CO', '01', '', YT + 'shorts/FfXq0AUz_Xw'],
    ['Puente de glúteos a una pierna', 'GL+CO', '01', '', YT + 'shorts/D3VXJN8AR2k'],
    ['Puente de glúteos con pies en la silla', 'GL+IS', '01', 'silla', YT + 'watch?v=3NR5UbLgQhE'],
    ['Puente de glúteos a una pierna + peso', 'GL+CO', '23', 'kb', YT + 'shorts/TCAWZbdNroA'],
    ['Zancada hacia atrás', 'CU+GL', '01', '', YT + 'shorts/8xtGoDqX4c8'],
    ['Zancada hacia atrás goblet', 'CU+GL', '23', 'kb', YT + 'shorts/oU7Z1lSbvA0'],
    ['Elevación de talones', 'GE', '01', '', YT + 'watch?v=Uyg2QR1WAq8'],
    ['Elevación de talones goblet', 'GE+CO', '0123', 'kb', YT + 'watch?v=ty9KkLffwKM'],
    ['Elevación de talones con pesa rusa', 'GE', '23', 'kb', YT + 'watch?v=AFVCk9s998Y'],
    ['Buenos días sin peso', 'GL+IS', '01', '', YT + 'watch?v=61zbhuRiwQg'],
    ['Buenos días con pesa rusa', 'GL+IS', '23', 'kb', YT + 'watch?v=A42LMU4iQWM'],
    ['Peso muerto rumano', 'GL+IS', '0123', 'kb', YT + 'shorts/YTg29FfdaQk'],
    ['Peso muerto rumano a una pierna', 'GL+IS', '23', 'kb', YT + 'shorts/Z3TRkamr5jA'],
    ['Swing de pesa rusa', 'GL+IS', '0123', 'kb', YT + 'shorts/ao4TqSb0zxQ'],
  ],
  core: [
    ['Dead bug', 'FR', '01', '', YT + 'watch?v=bxn9FBrt4-A'],
    ['Dead bug con pesa rusa', 'FR', '23', 'kbmn', YT + 'watch?v=oGasdDwUWSs'],
    ['Plancha', 'FR', '01', '', YT + 'shorts/ysX1CpHKGCo'],
    ['Plancha lateral', 'CS', '01', '', YT + 'shorts/GaugOQIlUPs'],
    ['Plancha estrella', 'CS', '3', '', YT + 'shorts/OfLBgIsyOaw'],
    ['Plancha lateral con rodillas en piso', 'CS', '0', '', YT + 'shorts/F0mMa36HPxQ'],
    ['Plancha de rodillas', 'FR', '0', '', YT + 'shorts/DKz50AGu8HE'],
    ['Plancha con toques de hombro', 'CS', '12', '', YT + 'shorts/ePIdW-pGUrA'],
    ['Plancha lateral con peso', 'CS', '23', 'kbmn', YT + 'shorts/BCnN6BFgCZM'],
    ['Plancha con peso', 'FR', '23', 'chm', YT + 'shorts/6veVg5Bs9AI'],
    ['Crunch de 90 grados', 'FR', '01', '', YT + 'shorts/v4Vf0hbBw4U'],
    ['Crunch de 90 grados + peso', 'FR', '23', 'kbmn', YT + 'watch?v=TY8NqXVCGLo'],
    ['Toques de talón', 'CS', '0', '', YT + 'shorts/Q6-lgOkv1Bo'],
    ['Toques de pie acostado', 'FR', '0', '', YT + 'watch?v=yvoIdwwwCpE'],
    ['Hollow hold', 'FR', '01', '', YT + 'shorts/YHBp6fvXYcI'],
    ['Hollow hold + peso', 'FR', '23', 'kbmn', YT + 'shorts/IR7JZPWA8oY'],
    ['Crunch inverso', 'FR', '12', '', YT + 'watch?v=hQ1QoEOojM0'],
    ['Crunch inverso con rodillas dobladas', 'FR', '01', '', YT + 'watch?v=Bf_Bxev3epc'],
    ['Russian twists', 'CS', '01', '', YT + 'shorts/iFQV6q4xRXM'],
    ['Russian twists con pesa rusa', 'CS', '23', 'kb', YT + 'shorts/K80odVvPnDk'],
    ['Elevación de piernas (manos en glúteos)', 'FR', '1', '', YT + 'watch?v=4oYU_1HjbtM'],
    ['Elevación de piernas (manos a los lados)', 'FR', '12', '', YT + 'shorts/rPBOgb4pUs0'],
    ['Elevación de piernas (+ cadera)', 'FR', '12', '', YT + 'shorts/PfXQJ1-s9A8'],
    ['Patadas de tijera', 'FR', '12', '', YT + 'watch?v=5V4CETRga4E'],
    ['Elevación de rodillas con barra', 'FR', '23', 'bar', YT + 'shorts/p_-7tJ2wN8U'],
    ['Elevación de piernas con barra', 'FR', '3', 'bar', YT + 'shorts/61kcJvPU2zI']
  ]
};
