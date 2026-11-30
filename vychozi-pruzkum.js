/*
  Výchozí obsah Klubomatu – šablona pro nové průzkumy.
  Obsah se upravuje ve Studiu (studio.html), tento soubor není potřeba měnit ručně.
*/
window.KLUBOMAT_VYCHOZI = {
  id: 'ukazka',
  name: 'Ukázkový průzkum',
  version: 1,
  mascot: { emoji: '🤖', name: 'Klubík' },
  intro: {
    title: 'Vytvoř si klub',
    text: 'Jaký klub bys chtěl/a mít? Projdi {mise} misí a na konci získáš svoji klubovou průkazku.',
    info: 'Ptáme se, protože ve tvém městě chceme vymyslet místo, kam budou děti rády chodit. Hru připravilo Ministerstvo pro místní rozvoj.\n\nHra je dobrovolná. Můžeš kdykoli přestat a nic se neuloží. Otázku, na kterou nechceš odpovídat, můžeš přeskočit.\n\nNikam nepiš své jméno, adresu, telefon ani jména jiných lidí. Odpovědi se zašifrují a uvidí je jen výzkumníci.',
    button: 'Hrát'
  },
  missions: [
    {
      title: 'Kdo hraje?', prompt: 'Nejdřív pár věcí o tobě.', skippable: false,
      blocks: [
        { id: 'vek', type: 'number', question: 'Kolik ti je let?', min: 6, max: 19, required: true },
        { id: 'pohlavi', type: 'choice', question: 'Jsi…', max: 1, required: true, options: [
          { emoji: '💖', text: 'Holka' }, { emoji: '⚡', text: 'Kluk' }, { emoji: '🌈', text: 'Nebinární' }, { emoji: '🤐', text: 'Nechci říct' }] }
      ]
    },
    {
      title: 'Pojmenuj svůj klub', prompt: 'Vymysli jméno, které by zaujalo.', skippable: true,
      blocks: [{ id: 'nazev_klubu', type: 'text', role: 'clubName', question: 'Jak by se tvůj klub jmenoval?', placeholder: 'např. Sranda parta', required: true }]
    },
    {
      title: 'Kdy se scházíte?', prompt: 'Kdy bys chtěl/a, aby se klub konal?', skippable: true,
      blocks: [{ id: 'kdy', type: 'choice', question: 'Kdy se klub koná?', max: 0, required: true,
        options: [{ emoji: '📅', text: 'Jednou týdně v daný den a čas' }, { emoji: '⚡', text: 'Kdykoli je potřeba' }, { emoji: '🎒', text: 'Každý den po škole' }, { emoji: '🌟', text: 'O víkendu' }, { emoji: '☀️', text: 'O prázdninách' }, { emoji: '🎲', text: 'Jen občas, když je chuť' }],
        other: { label: 'Jinak', placeholder: 'Doplň vlastní čas' } }]
    },
    {
      title: 'Kdo tam patří?', prompt: 'Vyber, kdo má do klubu chodit.', skippable: true,
      blocks: [{ id: 'kdo_chodi', type: 'choice', question: 'Kdo má do klubu chodit?', max: 0, required: true,
        options: [{ emoji: '🔒', text: 'Jen lidi, které znám' }, { emoji: '🤝', text: 'Hlavně moji kámoši/kámošky' }, { emoji: '✨', text: 'Klidně i někdo nový' }, { emoji: '🧑‍🤝‍🧑', text: 'Sourozenci' }, { emoji: '🌈', text: 'Mix: známí i noví lidi' }, { emoji: '🎯', text: 'Jen děti podobného věku' }, { emoji: '😎', text: 'Je mi to jedno, hlavně když jsou v pohodě' }, { emoji: '💖', text: 'Jen holky' }, { emoji: '⚡', text: 'Jen kluci' }, { emoji: '⭐', text: 'Mix: holky a kluci' }] }]
    },
    {
      title: 'Jaký dospělý?', prompt: 'Popiš dospělého, který by do klubu mohl chodit nebo tam pomáhat. Nepiš jména.', skippable: true,
      blocks: [
        { id: 'dospely_jaky', type: 'text', multiline: true, question: 'Jaký dospělý do klubu může?', placeholder: 'např. někdo v pohodě, komu věřím', required: true },
        { id: 'dospely_odkud', type: 'text', multiline: true, question: 'Odkud ho znáš?', placeholder: 'např. ze školy, z rodiny, z kroužku', required: false }
      ]
    },
    {
      title: 'Kde má klub být?', prompt: 'Vyber nejvýš 2 místa.', skippable: true,
      blocks: [{ id: 'kde', type: 'choice', question: 'Kde by měl klub být?', max: 2, required: true,
        options: [{ emoji: '🏠', text: 'V nízkoprahovém klubu' }, { emoji: '🎭', text: 'V kulturním domě' }, { emoji: '🏫', text: 'Ve škole' }, { emoji: '🌳', text: 'Venku' }, { emoji: '⚽', text: 'Na hřišti' }],
        other: { label: 'Někde jinde', placeholder: 'Napiš vlastní místo' } }]
    },
    {
      title: 'Jak je pozveš?', prompt: 'Jak bys dal/a kámošům vědět o klubu?', skippable: true,
      blocks: [{ id: 'pozvani', type: 'choice', question: 'Jak pozveš lidi do klubu?', max: 0, required: true,
        options: [{ emoji: '🗣️', text: 'Řeknu jim o tom osobně' }, { emoji: '💬', text: 'Pošlu zprávu na WhatsApp' }, { emoji: '🪧', text: 'Udělám plakátek' }, { emoji: '📸', text: 'Udělám tomu Instagram' }, { emoji: '🎬', text: 'Udělám TikTok / krátké video' }, { emoji: '📣', text: 'Udělám tomu Facebook' }, { emoji: '📄', text: 'Dám leták do školy' }, { emoji: '🏫', text: 'Řeknu to učiteli/učitelce' }],
        other: { label: 'Jinak', placeholder: 'Doplň vlastní způsob' } }]
    },
    {
      title: 'Plakát klubu', prompt: 'Kam bys vylepil/a plakát, aby si ho všimli?', skippable: true,
      blocks: [{ id: 'plakat', type: 'text', question: 'Kam dáš plakát?', placeholder: 'např. škola, náměstí, hřiště', required: true }]
    },
    {
      title: 'Co se tam děje?', prompt: 'Vyber všechno, co by v klubu mělo být.', skippable: true,
      blocks: [{ id: 'aktivity', type: 'choice', question: 'Co se v klubu dělá?', max: 0, required: true,
        categories: [
          { title: 'Chill a pokec', options: [{ emoji: '💬', text: 'Povídání' }, { emoji: '💕', text: 'Holčičí povídání' }, { emoji: '🛋️', text: 'Odpočinek' }, { emoji: '🎧', text: 'Hudba' }, { emoji: '☁️', text: 'Místo, kde se dá jen být' }, { emoji: '🛟', text: 'Rady, když něco řeším' }] },
          { title: 'Sport a pohyb', options: [{ emoji: '⚽', text: 'Fotbal' }, { emoji: '💃', text: 'Tanec' }, { emoji: '💪', text: 'Posilování / cvičení' }, { emoji: '🛹', text: 'Skate / koloběžky' }, { emoji: '🌲', text: 'Výlety ven' }] },
          { title: 'Tvoření', options: [{ emoji: '🎨', text: 'Kreslení' }, { emoji: '🖌️', text: 'Graffiti / street art legálně' }, { emoji: '✂️', text: 'Vyrábění' }, { emoji: '📷', text: 'Focení' }, { emoji: '🎥', text: 'Natáčení videí' }] },
          { title: 'Hry a technologie', options: [{ emoji: '🎲', text: 'Deskovky' }, { emoji: '🖥️', text: 'Počítačové hry' }, { emoji: '🎮', text: 'Konzole' }, { emoji: '🤖', text: 'Programování / roboti' }] },
          { title: 'Jídlo', options: [{ emoji: '🍳', text: 'Vaření' }, { emoji: '🧁', text: 'Pečení' }, { emoji: '🥪', text: 'Společná svačina' }] },
          { title: 'Pomoc a učení', options: [{ emoji: '📚', text: 'Pomoc s úkoly' }, { emoji: '🧠', text: 'Doučování' }] },
          { title: 'Akce', options: [{ emoji: '🌙', text: 'Přespávačka' }, { emoji: '🚌', text: 'Výlet' }, { emoji: '🎤', text: 'Hudební akce' }, { emoji: '🍿', text: 'Pokec u filmu' }] },
          { title: 'Krása', options: [{ emoji: '💄', text: 'Líčení' }, { emoji: '💇', text: 'Vlasy' }, { emoji: '💅', text: 'Nehty' }] }
        ],
        other: { label: 'Něco jiného', placeholder: 'Doplň vlastní aktivitu' } }]
    },
    {
      title: 'Hlavní tahák', prompt: 'Kterou jednu věc bys chtěl/a dělat úplně nejvíc?', skippable: true,
      blocks: [{ id: 'oblibena', type: 'favorite', from: 'aktivity', question: 'Co je hlavní tahák?', required: true }]
    },
    {
      title: 'Pravidla klubu', prompt: 'Co se v klubu nesmí?', skippable: true,
      blocks: [
        { id: 'zakazy', type: 'choice', question: 'Co se v klubu nesmí?', max: 0, required: true,
          options: [{ emoji: '🚫', text: 'Nadávat lidem' }, { emoji: '🧱', text: 'Ničit věci' }, { emoji: '🥊', text: 'Prát se' }, { emoji: '⛔', text: 'Nutit někoho do aktivit' }, { emoji: '🚪', text: 'Vyhazovat někoho z party' }, { emoji: '🚭', text: 'Kouřit / pít alkohol' }, { emoji: '🗑️', text: 'Dělat nepořádek' }, { emoji: '🥱', text: 'Nudit se tam' }],
          other: { label: 'Jinak', placeholder: 'Doplň vlastní zákaz' } },
        { id: 'jedno_pravidlo', type: 'text', multiline: true, question: 'Jedno pravidlo, které by platilo', placeholder: 'např. Kdo nechce hrát, nemusí.', required: false }
      ]
    },
    {
      title: 'Co ti brání?', prompt: 'Co ti teď nejvíc brání chodit na podobné aktivity?', skippable: true,
      blocks: [{ id: 'prekazky', type: 'choice', question: 'Co ti brání?', max: 0, required: true,
        options: [{ emoji: '🧭', text: 'Nevím, kde něco takového je' }, { emoji: '👥', text: 'Nemám s kým jít' }, { emoji: '🚌', text: 'Je to daleko' }, { emoji: '⏱️', text: 'Nemám čas' }, { emoji: '💸', text: 'Je to drahé' }, { emoji: '😶', text: 'Bojím se, že tam nikoho neznám' }, { emoji: '✅', text: 'Nic mi nebrání' }],
        other: { label: 'Něco jiného', placeholder: 'Doplň vlastní překážku' } }]
    },
    {
      title: 'Šel/šla bys tam?', prompt: 'Kdyby takový klub vznikl příští týden, šel/šla bys tam?', skippable: true,
      blocks: [{ id: 'sel_bys', type: 'choice', question: 'Šel/šla bys tam?', max: 1, required: true,
        options: [{ emoji: '🔥', text: 'Jo, určitě' }, { emoji: '👍', text: 'Spíš jo' }, { emoji: '❔', text: 'Nevím' }, { emoji: '👎', text: 'Spíš ne' }, { emoji: '🙃', text: 'Ne, jen jsem si to vymyslel/a' }] }]
    }
  ],
  result: {
    title: 'Klub je založený!',
    text: 'Díky moc! Tvoje odpovědi nám pomůžou vymyslet místo, kam budou děti rády chodit.'
  }
};
