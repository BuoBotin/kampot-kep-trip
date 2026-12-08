const gm = (q) => `https://www.google.com/maps/search/?api=1&query=${q}`;

export const TRIP_META = {
  title: 'ដំណើរកម្សាន្ត កំពត – កែប ២ ថ្ងៃ ១ យប់ (ក្រុម ៥ នាក់)',
  titleMain: 'ដំណើរកម្សាន្ត កំពត – កែប ២ ថ្ងៃ ១ យប់',
  titleGroup: '(ក្រុម ៥ នាក់)',
  subtitle: '១២–១៣ ធ្នូ ២០២៦ • រថភ្លើង + PG-1 • $60/នាក់',
  routeTag: 'ភ្នំពេញ → កំពត → កែប → ភ្នំបូកគោ',
  startTimeISO: '2026-12-12T07:00:00+07:00',
  endTimeISO: '2026-12-13T20:00:00+07:00',
  liveStatusText: 'ដំណើរកម្សាន្តកំពុងចាប់ផ្ដើមហើយ! 🚂🏍️',
  completedStatusText: 'ចប់ដំណើរកម្សាន្តដោយសប្បាយ ✨',
  khrRate: 4000,
  defaultGroupSize: 5,
  defaultTargetPerPerson: 60.0,
  summary: [
    '៥ នាក់ · Yamaha PG-1 (៣ គ្រឿង)',
    '$60 / នាក់',
    'រថភ្លើង 7:00 AM · ឡាន 4:00 PM',
    '20–32°C · ថ្ងៃលិច 5:41 PM',
  ],
};

export const CONFIRMED_BOOKINGS = {
  accommodation: {
    id: 'kampot-river-bungalow',
    badge: 'កក់រួច ✓',
    title: 'Kampot River Bungalow',
    location: 'ផ្លូវទឹកឈូ ហួសស្ពានដែក ៧០ ម៉ែត្រ ចម្ងាយ ៣ នាទីពីផ្សារ (ជិត Temple Club)',
    roomType: 'បន្ទប់គ្រែ ៣ ជាន់ផ្ទាល់ដី (៥ នាក់ / ១ យប់)',
    perks: 'ថែមអាហារពេលព្រឹក & ផ្ញើឥវ៉ាន់ហ្វ្រី',
    checkIn: '1:00 PM',
    checkOut: '11:30 AM',
    payment: {
      total: 75.0,
      perPerson: 15.0,
      originalPrice: 100.0,
      depositPaid: 37.25,
      receiptBalance: 37.25,
    },
    contacts: {
      phoneDisplay: '011 52 36 27',
      phoneHref: 'tel:011523627',
      telegramDisplay: '070 37 07 09',
      telegramHref: 'https://t.me/+85570370709',
      mapsHref: gm('Kampot+River+Bungalow+Cambodia'),
    },
  },
  motorbikes: {
    id: 'yamaha-pg1-rental',
    badge: 'កក់រួច ✓',
    title: 'Yamaha PG-1 (៣ គ្រឿង)',
    quantity: '៣ គ្រឿង ($13/គ្រឿង)',
    arrangement: 'ជិះគ្នា ២ គ្រឿង និងម្នាក់ឯង ១ គ្រឿង ស្រួលឡើងភ្នំបូកគោ',
    pickupTime: 'សៅរ៍ 11:00 AM',
    returnTime: 'អាទិត្យ 3:15 PM',
    payment: {
      total: 39.0,
      perPerson: 7.8,
      depositPaid: 19.5,
      balanceDue: 19.5,
    },
    note: 'សួរបញ្ជាក់ម៉ោងសងម៉ូតូថ្ងៃអាទិត្យ (3:15 PM) ពេលទៅដល់។',
  },
  summary: {
    totalDepositPaid: 56.75,
    depositPerPerson: 11.35,
    receiptBalanceDue: 56.75,
    balancePerPerson: 11.35,
    tip: 'ត្រៀម $57.00 ដើម្បីផ្ទៀងផ្ទាត់តួលេខ $0.50 លើវិក្កយបត្រ។',
  },
};

export const MAP_LOCATIONS = {
  kampotStation: {
    id: 'kampotStation',
    name: 'ស្ថានីយរថភ្លើងកំពត (Kampot Station)',
    coords: [10.6275, 104.1708],
    googleMapsUrl: gm('Kampot+Railway+Station+Cambodia'),
  },
  kampotBungalow: {
    id: 'kampotBungalow',
    name: 'Kampot River Bungalow',
    coords: [10.6185, 104.1755],
    googleMapsUrl: gm('Kampot+River+Bungalow+Cambodia'),
  },
  kampotTown: {
    id: 'kampotTown',
    name: 'ក្រុងកំពត · នាឡិកាយក្ស & សេះសមុទ្រ',
    coords: [10.61, 104.18],
    googleMapsUrl: gm('Seahorse+Statue+Kampot+Cambodia'),
  },
  kepCrabMarket: {
    id: 'kepCrabMarket',
    name: 'ផ្សារក្ដាមកែប (Kep Crab Market)',
    coords: [10.4865, 104.3051],
    googleMapsUrl: gm('Kep+Crab+Market+Cambodia'),
  },
  ledZepCafe: {
    id: 'ledZepCafe',
    name: 'Led Zep Cafe (ឧទ្យានជាតិកែប)',
    coords: [10.489, 104.31],
    googleMapsUrl: gm('Led+Zep+Cafe+Kep+Cambodia'),
  },
  kepBeach: {
    id: 'kepBeach',
    name: 'ឆ្នេរកែប & រូបសំណាកក្ដាមសេះ',
    coords: [10.4829, 104.3167],
    googleMapsUrl: gm('Kep+Beach+Crab+Statue+Cambodia'),
  },
  angkolBeach: {
    id: 'angkolBeach',
    name: 'Angkol Beach',
    coords: [10.466, 104.395],
    googleMapsUrl: gm('Angkol+Beach+Kep+Cambodia'),
  },
  bokorHill: {
    id: 'bokorHill',
    name: 'ឧទ្យានជាតិភ្នំបូកគោ & វត្តសំពៅប្រាំ',
    coords: [10.6243, 104.0265],
    googleMapsUrl: gm('Wat+Sampov+Pram+Bokor+Cambodia'),
  },
  doungTeResort: {
    id: 'doungTeResort',
    name: 'Doung Te Resort',
    coords: [10.655, 104.165],
    googleMapsUrl: gm('Doung+Te+Kampot+Cambodia'),
  },
  kampotSaltFields: {
    id: 'kampotSaltFields',
    name: 'ស្រែអំបិលកំពត (កោះត្រើយកោះ)',
    coords: [10.585, 104.175],
    googleMapsUrl: gm('Kampot+Salt+Fields+Cambodia'),
  },
  greenCathedral: {
    id: 'greenCathedral',
    name: 'Green Cathedral (Kayak)',
    coords: [10.651, 104.162],
    googleMapsUrl: gm('Green+Cathedral+Kampot+Cambodia'),
  },
  kampotMuseum: {
    id: 'kampotMuseum',
    name: 'សារមន្ទីរខេត្តកំពត',
    coords: [10.6062, 104.1818],
    googleMapsUrl: gm('Kampot+Provincial+Museum+Cambodia'),
  },
};

export const ITINERARY_DAYS = {
  day1: {
    id: 'day1',
    tabLabel: 'ថ្ងៃទី ១ (សៅរ៍ ១២ ធ្នូ)',
    tabSubtitle: 'រថភ្លើង, កែប & ដើរលេងកំពតយប់',
    fullHeading: 'ថ្ងៃសៅរ៍ ទី ១២ ធ្នូ — រថភ្លើង, កែប & កំពតយប់',
    polylineColor: '#0F5C6E',
    stops: [
      {
        id: 'd1-s1',
        pinNumber: 1,
        locationKey: 'kampotStation',
        time: '07:00 – 10:50',
        title: 'ជិះរថភ្លើង Royal Railway ពីភ្នំពេញ → ស្ថានីយកំពត',
        category: 'ធ្វើដំណើរ',
        description:
          'ចេញដំណើរម៉ោង 7:00 AM គយគន់ទេសភាពជនបទកាត់តាកែវ និងកែប ដល់កំពតប្រមាណ 10:45–11:15 AM (~$9/នាក់)។',
        proTip: 'ទៅដល់ស្ថានីយភ្នំពេញមុន 6:30 AM ដើម្បីរកកៅអីអង្គុយជុំគ្នាទាំង ៥ នាក់។',
        googleMapsUrl: gm('Kampot+Railway+Station+Cambodia'),
        connector: {
          mode: 'Tuk-tuk / PassApp ២ គ្រឿង',
          detail: '~១០ នាទី (~$2/គ្រឿង)',
        },
      },
      {
        id: 'd1-s2',
        pinNumber: 2,
        locationKey: 'kampotBungalow',
        time: '11:00 – 11:45',
        title: 'ផ្ញើឥវ៉ាន់ & ទទួល Yamaha PG-1 ទាំង ៣ គ្រឿងនៅ Kampot River Bungalow',
        category: 'ស្នាក់នៅ',
        description:
          'ផ្ញើកាបូបនៅកន្លែងទទួលភ្ញៀវ បង់លុយនៅខ្វះ $56.75 ទទួលម៉ូតូទាំង ៣ គ្រឿង រួចចាក់សាំងឱ្យពេញ។',
        proTip:
          'ពិនិត្យហ្វ្រាំង កញ្ចក់ និងមួកសុវត្ថិភាពទាំង ៥ ឱ្យច្បាស់សម្រាប់ឡើងភ្នំបូកគោ។ កុំភ្លេចសួរម៉ោងអាហារពេលព្រឹក និងបញ្ជាក់ម៉ោងសងម៉ូតូ 3:15 PM ថ្ងៃអាទិត្យ។',
        googleMapsUrl: gm('Kampot+River+Bungalow+Cambodia'),
        connector: {
          mode: 'ជិះ Yamaha PG-1 ៣ គ្រឿង',
          detail: '~៤០–៤៥ នាទី (២៥ គ.ម)',
        },
      },
      {
        id: 'd1-s3',
        pinNumber: 3,
        locationKey: 'kepCrabMarket',
        time: '12:30 – 14:00',
        title: 'ញ៉ាំបាយថ្ងៃត្រង់នៅផ្សារក្ដាមកែប',
        category: 'អាហារ',
        description:
          'ក្ដាមសេះឆាម្រេចខ្ចី មឹកអាំង និងបាយឆាក្ដាមជុំគ្នា ឆ្ងាញ់ហើយសន្សំសំចៃ។',
        proTip:
          'គន្លឹះសន្សំ ($35 / ៥ នាក់ = $7/នាក់)៖ ទិញក្ដាម និងមឹកស្រស់នៅតូបលក់គ្រឿងសមុទ្រខាងក្រោយផ្សារ រួចឱ្យតូបក្បែរនោះឆាឱ្យ (~$2 ថ្លៃឈ្នួល) ហើយសួរតម្លៃសរុបឱ្យច្បាស់មុនធ្វើ។',
        googleMapsUrl: gm('Kep+Crab+Market+Cambodia'),
        connector: {
          mode: 'ជិះម៉ូតូ',
          detail: '~៥–១០ នាទី',
        },
      },
      {
        id: 'd1-s4',
        pinNumber: 4,
        locationKey: 'ledZepCafe',
        time: '14:00 – 15:10',
        title: 'ផឹកកាហ្វេលើភ្នំ Led Zep Cafe (ឧទ្យានជាតិកែប)',
        category: 'កាហ្វេ',
        description:
          'គេចកម្ដៅថ្ងៃត្រង់ អង្គុយផឹកកាហ្វេត្រជាក់ក្រោមម្លប់ព្រៃ មើលទេសភាពឆ្នេរសមុទ្រកែប។',
        proTip:
          'បើកថ្ងៃសៅរ៍ 8:30 AM – 6:00 PM (~$2/នាក់)។ ហាងទទួលតែសាច់ប្រាក់សុទ្ធទេ កុំភ្លេចត្រៀមលុយរាយ។',
        googleMapsUrl: gm('Led+Zep+Cafe+Kep+Cambodia'),
        connector: {
          mode: 'ជិះម៉ូតូតាមផ្លូវមាត់សមុទ្រ',
          detail: '~៥–១០ នាទី',
        },
      },
      {
        id: 'd1-s5',
        pinNumber: 5,
        locationKey: 'kepBeach',
        time: '15:10 – 15:35',
        title: 'ឈប់ថតរូបនៅឆ្នេរកែប រូបសំណាកក្ដាមសេះ និងរូបសំណាកស្រីស',
        category: 'ថតរូប',
        description:
          'ឈប់ថតរូបជុំគ្នានៅចំណុចល្បីៗតាមមាត់សមុទ្រកែប តាមផ្លូវស្រាប់មិនបាច់វាង។',
        googleMapsUrl: gm('Kep+Beach+Crab+Statue+Cambodia'),
        connector: {
          mode: 'ជិះម៉ូតូតាមផ្លូវទៅ Angkol Beach',
          detail: '~២០–២៥ នាទី',
        },
      },
      {
        id: 'd1-s6',
        pinNumber: 6,
        locationKey: 'angkolBeach',
        time: '15:35 – 16:40',
        title: 'លំហែនៅ Angkol Beach',
        category: 'ធម្មជាតិ',
        description:
          'អង្គុយលេងស្រូបខ្យល់សមុទ្រស្ងប់ស្ងាត់ មើលដើមដូង និងទូកនេសាទអ្នកស្រុក។',
        isSunsetAlert: true,
        sunsetNote:
          '⚠️ ថ្ងៃលិចម៉ោង 5:41 PM — គួរចេញត្រឡប់មកកំពតវិញមុន 4:45 PM កុំឱ្យជិះម៉ូតូពេលងងឹត។',
        googleMapsUrl: gm('Angkol+Beach+Kep+Cambodia'),
        connector: {
          mode: 'ជិះម៉ូតូត្រឡប់កំពត',
          detail: '~៥៥–៦៥ នាទី (~៣៨ គ.ម)',
        },
      },
      {
        id: 'd1-s7',
        pinNumber: 2,
        locationKey: 'kampotBungalow',
        time: '17:45 – 19:00',
        title: 'Check-in បន្ទប់នៅ Kampot River Bungalow ងូតទឹក និងសម្រាក',
        category: 'ស្នាក់នៅ',
        description:
          'ចូលបន្ទប់គ្រែ ៣ ជាន់ផ្ទាល់ដី រៀបចំឥវ៉ាន់ ងូតទឹក និងសម្រាកបន្តិចមុនចេញដើរលេងយប់។',
        proTip: 'ដោតសាកទូរស័ព្ទ និង Power bank ឱ្យពេញទុកថតរូបយប់នេះ និងឡើងភ្នំបូកគោព្រឹកស្អែក។',
        googleMapsUrl: gm('Kampot+River+Bungalow+Cambodia'),
        connector: {
          mode: 'ជិះម៉ូតូ ឬដើរចូលក្រុង',
          detail: '~៥ នាទី',
        },
      },
      {
        id: 'd1-s8',
        pinNumber: 7,
        locationKey: 'kampotTown',
        time: '19:00 – 22:00',
        title: 'ញ៉ាំអាហារយប់នៅ Kampot Food Street & ដើរលេងក្រុងកំពត',
        category: 'អាហារ',
        description:
          'ញ៉ាំអាហារយប់ (~$3/នាក់) រួចដើរមើលនាឡិកាយក្ស ៣៥ ម៉ែត្រ សេះសមុទ្រ បាតដៃសុភមង្គល និងរង្វង់មូលទុរេន ត្រឡប់មកគេងម៉ោង 10:00 PM។',
        proTip: 'រូបសំណាកសេះសមុទ្របើកភ្លើង និងបាញ់ទឹកស្អាតខ្លាំងក្រោយម៉ោង 7:00 PM ស័ក្តិសមថតរូបក្រុម ៥ នាក់។',
        googleMapsUrl: gm('Seahorse+Statue+Kampot+Cambodia'),
      },
    ],
  },
  day2: {
    id: 'day2',
    tabLabel: 'ថ្ងៃទី ២ (អាទិត្យ ១៣ ធ្នូ)',
    tabSubtitle: 'ភ្នំបូកគោ & ដងព្រែកកំពត',
    fullHeading: 'ថ្ងៃអាទិត្យ ទី ១៣ ធ្នូ — ភ្នំបូកគោ & ដងព្រែកកំពត',
    polylineColor: '#2D6A4F',
    morningStops: [
      {
        id: 'd2-s1',
        pinNumber: 1,
        locationKey: 'kampotBungalow',
        time: '06:30 – 07:15',
        title: 'អាហារព្រឹកហ្វ្រី Check-out ផ្ញើឥវ៉ាន់ & ចាក់សាំងពេញ',
        category: 'ស្នាក់នៅ',
        description:
          'ញ៉ាំអាហារពេលព្រឹកហ្វ្រី ($0) រៀបឥវ៉ាន់ Check-out ផ្ញើទុកនៅកន្លែងទទួលភ្ញៀវ (ម៉ោង Check-out ផ្លូវការ 11:30 AM) រួចចាក់សាំងពេញទាំង ៣ គ្រឿង។',
        proTip: 'កុំភ្លេចពាក់អាវរងាស្ដើង ព្រោះលើកំពូលភ្នំបូកគោត្រជាក់ជាងក្រុងប្រហែល 10–12°C។',
        googleMapsUrl: gm('Kampot+River+Bungalow+Cambodia'),
        connector: {
          mode: 'ជិះឡើងភ្នំបូកគោ',
          detail: '~១ ម៉ោង ១៥ នាទី (៤២ គ.ម)',
        },
      },
      {
        id: 'd2-s2',
        pinNumber: 2,
        locationKey: 'bokorHill',
        time: '07:15 – 12:00',
        title: 'ដើរលេងឧទ្យានជាតិភ្នំបូកគោ',
        category: 'ធម្មជាតិ',
        description:
          'ទស្សនាដំណាក់ស្លាខ្មៅ លោកយាយម៉ៅ វិហារចាស់ Le Bokor Palace វត្តសំពៅប្រាំ និងទឹកជ្រោះពពកវិល ($0.50–$1.25)។',
        proTip:
          'ចូលឧទ្យានហ្វ្រី។ គួរចាប់ផ្ដើមចុះពីភ្នំប្រមាណ 10:45 AM ជិះផ្លូវកោងយឺតៗ និងរក្សាគម្លាតសុវត្ថិភាពរវាងម៉ូតូទាំង ៣ គ្រឿង។',
        googleMapsUrl: gm('Preah+Monivong+Bokor+National+Park+Cambodia'),
        connector: {
          mode: 'ជិះចុះពីភ្នំមកកំពត',
          detail: '~៥០–៦០ នាទី',
        },
      },
    ],
    afternoonOptions: {
      optionA: {
        id: 'optionA',
        label: 'Option A',
        tag: 'ណែនាំ · សន្សំសំចៃ',
        blurb: 'លំហែមាត់ព្រែក & ស្រែអំបិល',
        subtitle: 'លំហែស្រួលខ្លួន ហើយចំណាយនៅជាប់គោលដៅ $60/នាក់ល្អ។',
        stops: [
          {
            id: 'd2-optA-1',
            pinNumber: 3,
            locationKey: 'doungTeResort',
            time: '12:00 – 13:25',
            title: 'ញ៉ាំបាយថ្ងៃត្រង់ & លំហែមាត់ព្រែកនៅ Doung Te Resort',
            category: 'អាហារ',
            description:
              'អង្គុយញ៉ាំបាយថ្ងៃត្រង់ និងសម្រាកយកកម្លាំងមាត់ទឹកនៅ Doung Te Resort តាមផ្លូវទឹកឈូស្រាប់។',
            proTip: 'ហៅម្ហូបខ្មែរញ៉ាំជុំគ្នា អស់ប្រហែល $2.00–$2.50 ក្នុង ១ នាក់។',
            googleMapsUrl: gm('Doung+Te+Kampot+Cambodia'),
            connector: { mode: 'ជិះម៉ូតូ', detail: '~១៥–២០ នាទី' },
          },
          {
            id: 'd2-optA-2',
            pinNumber: 4,
            locationKey: 'kampotSaltFields',
            time: '13:25 – 14:15',
            title: 'ថតរូបស្រែអំបិលកំពត (កោះត្រើយកោះ)',
            category: 'ថតរូប',
            description:
              'ឈប់ថតរូបទេសភាពស្រែអំបិលកោះត្រើយកោះ — ចូលហ្វ្រី ហើយខែធ្នូចាប់ផ្ដើមរដូវធ្វើអំបិលល្មម។',
            proTip: 'រកមើលស្រែដែលមានទឹករាក់ស្ងប់ក្បែរឃ្លាំងអំបិល ថតឆ្លុះផ្ទៃមេឃ និងភ្នំស្អាតខ្លាំង។',
            googleMapsUrl: gm('Kampot+Salt+Fields+Cambodia'),
            connector: { mode: 'ជិះម៉ូតូ', detail: '~១០ នាទី' },
          },
          {
            id: 'd2-optA-3',
            pinNumber: 5,
            locationKey: 'kampotTown',
            time: '14:15 – 15:10',
            title: 'ដើរមើលក្រុងចាស់ កាហ្វេក្បែរផ្សារត្រីចាស់ ឬ The Laundry Cafe & ទិញម្រេចកំពត',
            category: 'កាហ្វេ',
            description:
              'ដើរមើលអគារសម័យបារាំង ផឹកកាហ្វេក្បែរផ្សារត្រីចាស់ ១៩៣៤ ឬ The Laundry Cafe និងទិញម្រេចកំពតទុកផ្ញើផ្ទះ។',
            proTip: 'ចេញពីហាងត្រឹមម៉ោង 3:00 PM គត់ ដើម្បីត្រឡប់ដល់ Kampot River Bungalow ទាន់ 3:10 PM។',
            googleMapsUrl: gm('The+Laundry+Cafe+Kampot+Cambodia'),
            connector: { mode: 'ជិះម៉ូតូឆ្លងស្ពានដែក', detail: '~៥ នាទី' },
          },
        ],
      },
      optionB: {
        id: 'optionB',
        label: 'Option B',
        tag: 'សកម្មភាព & វប្បធម៌',
        blurb: 'Kayak & សារមន្ទីរ',
        subtitle: 'ជិះ Kayak ថែមប្រហែល $5/ម៉ោង អាចធ្វើឱ្យចំណាយលើសគោលដៅ $60 បន្តិច។',
        stops: [
          {
            id: 'd2-optB-1',
            pinNumber: 3,
            locationKey: 'kampotTown',
            time: '12:00 – 12:55',
            title: 'ញ៉ាំបាយថ្ងៃត្រង់ក្នុងក្រុងកំពត',
            category: 'អាហារ',
            description:
              'ឈប់ញ៉ាំបាយម្ហូបខ្មែរតម្លៃសមរម្យក្នុងក្រុងកំពត ក្រោយចុះពីភ្នំបូកគោ។',
            proTip: 'ហាងបាយក្បែរផ្សារកំពត ម្ហូបឆាប់បានហើយអស់ប្រហែល $2.00–$2.50/នាក់។',
            googleMapsUrl: gm('Kampot+Town+Market+Cambodia'),
            connector: { mode: 'ជិះម៉ូតូតាមមាត់ព្រែក', detail: '~១២–១៥ នាទី' },
          },
          {
            id: 'd2-optB-2',
            pinNumber: 4,
            locationKey: 'greenCathedral',
            time: '12:55 – 14:20',
            title: 'ជិះ Kayak នៅ Green Cathedral',
            category: 'ធម្មជាតិ',
            description:
              'អុំ Kayak លេងតាមរូងដើមចាកត្រជាក់ស្រួលនៅ Green Cathedral (~$5/ម៉ោង)។',
            proTip: 'អាចលើសគោលដៅ $60/នាក់បន្តិច។ ត្រៀមថង់ការពារទឹកសម្រាប់ទូរស័ព្ទផង។',
            googleMapsUrl: gm('Green+Cathedral+Kampot+Cambodia'),
            connector: { mode: 'ជិះម៉ូតូត្រឡប់ចូលក្រុង', detail: '~១២–១៥ នាទី' },
          },
          {
            id: 'd2-optB-3',
            pinNumber: 5,
            locationKey: 'kampotMuseum',
            time: '14:20 – 15:10',
            title: 'ទស្សនាសារមន្ទីរខេត្តកំពត ឬដើរមាត់ព្រែក',
            category: 'ថតរូប',
            description:
              'ចូលមើលសារមន្ទីរខេត្តកំពត ($2 បើកម៉ោង 2:00 PM) ឬដើរលេងមាត់ព្រែកកំពត។',
            proTip: 'ចេញត្រឡប់ទៅផ្ទះសំណាក់ម៉ោង 3:00 PM ដើម្បីសងម៉ូតូឱ្យទាន់ម៉ោង។',
            googleMapsUrl: gm('Kampot+Provincial+Museum+Cambodia'),
            connector: { mode: 'ជិះម៉ូតូ', detail: '~៥ នាទី' },
          },
        ],
      },
    },
    closingStops: [
      {
        id: 'd2-s4',
        pinNumber: 1,
        locationKey: 'kampotBungalow',
        time: '15:10 – 16:00',
        title: 'សងម៉ូតូ Yamaha PG-1 យកឥវ៉ាន់ & ឡើងឡាន 4:00 PM ទៅភ្នំពេញ',
        category: 'ធ្វើដំណើរ',
        description:
          'សងម៉ូតូទាំង ៣ គ្រឿង យកឥវ៉ាន់នៅ Kampot River Bungalow ជិះ Tuk-tuk ២ គ្រឿងទៅចំណតឡានមុន 3:30 PM រួចឡើងឡានម៉ោង 4:00 PM (~$8/នាក់ ដល់ភ្នំពេញ 7:00–8:00 PM)។',
        proTip: 'ពិនិត្យយកអត្តសញ្ញាណប័ណ្ណ/Passport ខ្សែសាក និងម្រេចកំពតឱ្យគ្រប់មុនឡើង Tuk-tuk។',
        googleMapsUrl: gm('Kampot+River+Bungalow+Cambodia'),
      },
    ],
  },
};

export const DEFAULT_BUDGET_ITEMS = [
  {
    id: 'room-bungalow',
    section: 'booked',
    label: 'បន្ទប់គ្រែ ៣ នៅ Kampot River Bungalow (១ យប់ + អាហារព្រឹកហ្វ្រី)',
    mode: 'group',
    amount: 75.0,
    depositPaid: 37.25,
  },
  {
    id: 'bikes-pg1',
    section: 'booked',
    label: 'ជួលម៉ូតូ Yamaha PG-1 (៣ គ្រឿង)',
    mode: 'group',
    amount: 39.0,
    depositPaid: 19.5,
  },
  {
    id: 'outbound-train',
    section: 'trip',
    label: 'សំបុត្ររថភ្លើង Royal Railway (ភ្នំពេញ → កំពត)',
    mode: 'perPerson',
    amount: 9.0,
    depositPaid: 0,
  },
  {
    id: 'return-van',
    section: 'trip',
    label: 'សំបុត្រឡានត្រឡប់ (កំពត → ភ្នំពេញ ម៉ោង 4:00 PM)',
    mode: 'perPerson',
    amount: 8.0,
    depositPaid: 0,
  },
  {
    id: 'tuktuk-transfers',
    section: 'trip',
    label: 'Tuk-tuk / PassApp ទៅមក (២ គ្រឿង)',
    mode: 'group',
    amount: 8.0,
    depositPaid: 0,
  },
  {
    id: 'fuel-pg1',
    section: 'trip',
    label: 'សាំងម៉ូតូ Yamaha PG-1 ទាំង ៣ គ្រឿង (២ ថ្ងៃ)',
    mode: 'group',
    amount: 12.0,
    depositPaid: 0,
  },
  {
    id: 'kep-crab-lunch',
    section: 'trip',
    label: 'បាយថ្ងៃត្រង់ផ្សារក្ដាមកែប (ទិញគ្រឿងសមុទ្រស្រស់ + ថ្លៃឆា)',
    mode: 'perPerson',
    amount: 7.0,
    depositPaid: 0,
  },
  {
    id: 'led-zep-coffee',
    section: 'trip',
    label: 'កាហ្វេនៅ Led Zep Cafe',
    mode: 'perPerson',
    amount: 2.0,
    depositPaid: 0,
  },
  {
    id: 'kampot-night-dinner',
    section: 'trip',
    label: 'អាហារយប់នៅ Kampot Food Street',
    mode: 'perPerson',
    amount: 3.0,
    depositPaid: 0,
  },
  {
    id: 'sunday-lunch-coffee',
    section: 'trip',
    label: 'បាយថ្ងៃត្រង់ថ្ងៃអាទិត្យ & កាហ្វេ',
    mode: 'perPerson',
    amount: 3.0,
    depositPaid: 0,
  },
  {
    id: 'popokvil-water-snacks',
    section: 'trip',
    label: 'សំបុត្រទឹកជ្រោះពពកវិល ទឹកសុទ្ធ & អាហារសម្រន់',
    mode: 'perPerson',
    amount: 1.2,
    depositPaid: 0,
  },
];

export const DEFAULT_CHECKLIST_ITEMS = [
  {
    id: 'chk-room',
    text: 'កក់បន្ទប់គ្រែ ៣ នៅ Kampot River Bungalow (កក់មុន $37.25 រួចហើយ)',
    defaultChecked: true,
  },
  {
    id: 'chk-bikes',
    text: 'កក់ម៉ូតូ Yamaha PG-1 ទាំង ៣ គ្រឿង (កក់មុន $19.50 រួចហើយ)',
    defaultChecked: true,
  },
  {
    id: 'chk-train',
    text: 'កក់សំបុត្ររថភ្លើង Royal Railway (សៅរ៍ 7:00 AM — ៥ នាក់)',
    defaultChecked: false,
  },
  {
    id: 'chk-van',
    text: 'កក់សំបុត្រឡានត្រឡប់ភ្នំពេញ (អាទិត្យ 4:00 PM — ៥ នាក់)',
    defaultChecked: false,
  },
  {
    id: 'chk-confirm-bungalow',
    text: 'ផ្ញើសារសួរ Kampot River Bungalow បញ្ជាក់ម៉ោងអាហារព្រឹក និងម៉ោងសងម៉ូតូ 3:15 PM ថ្ងៃអាទិត្យ',
    defaultChecked: false,
  },
  {
    id: 'chk-cash',
    text: 'ត្រៀមលុយសុទ្ធ ~$48.65/នាក់ (+ $5–$10 បម្រុងផ្ទាល់ខ្លួន) និងលុយរាយសម្រាប់ Led Zep Cafe',
    defaultChecked: false,
  },
  {
    id: 'chk-id',
    text: 'អត្តសញ្ញាណប័ណ្ណ ឬ Passport (សម្រាប់ Check-in និងជួលម៉ូតូ)',
    defaultChecked: false,
  },
  {
    id: 'chk-jacket',
    text: 'អាវរងាស្ដើងសម្រាប់ឡើងភ្នំបូកគោ វ៉ែនតាការពារកម្ដៅថ្ងៃ និងក្រែមការពារកម្ដៅថ្ងៃ',
    defaultChecked: false,
  },
  {
    id: 'chk-power',
    text: 'Power bank ខ្សែសាកទូរស័ព្ទ និងទាញយក Google Maps Offline សម្រាប់កំពត – កែប',
    defaultChecked: false,
  },
];
