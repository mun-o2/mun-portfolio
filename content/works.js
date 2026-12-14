window.MunFloatContent = window.MunFloatContent || {};

// 作品の追加・編集はここで行います。facts の空欄はページ上で非表示になります。
window.MunFloatContent.works = [
  {
    id: 'bl!nk',
    name: 'bl!nk',
    image: new URL('../assets/blink.png', import.meta.url).href,
    imageFit: 'cover',
    imagePosition: 'center',
    year: '2026/12 (学内ハッカソン：p2hacks 2026)',
    description: '目の負担を測り、自然な区切りで休憩を届けるアプリ。',
    new: true,
    tools: ['Swift', 'SwiftUI', 'Python', 'Figma', 'Git', 'GitHub', 'Firebase'],
    floatDuration: '3.4s',
    floatDelay: '-.4s',
    facts: [
      { label: '概要', value: '「！」をテーマに、4人で開発しました。目の負担を測り、自然な区切りで休憩を届けるアプリです。ターゲットは、長時間パソコンを使う人。ミーアキャットが目を一緒に守ってくれます。Mac, iPhone, Apple Watchの3つのデバイスで利用できます。' },
      { label: '担当', value: 'フロント / バック' },
      { label: '工夫', value: 'Macでの計測と、別の端末での記録の確認を分け、PC作業の流れを止めずに使えるように設計。端末間でデータを受け渡す部分をメインで担当。' },
    ],
    links: [
      {
        label: 'GitHub',
        title: 'GitHub リポジトリ',
        url: 'https://github.com/p2hacks2025/pre-06'
      },
      {
        label: 'LP',
        title: 'bl!nk LP',
        url: 'https://blinklp.vercel.app/#web-demo'
      }]
  },
  {
    id: 'nook.',
    name: 'nook',
    image: new URL('../assets/nook.png', import.meta.url).href,
    imageFit: 'cover',
    imagePosition: 'center',
    year: '2026/03 (GDGoC Japan Hackathon 2026)',
    description: '今日の予定や天気を小さな世界として表示するアプリ。',
    tools: ['Flutter', 'Firebase', 'Figma', 'Git', 'GitHub'],
    floatDuration: '3.9s',
    floatDelay: '-2.6s',
    facts: [
      { label: '概要', value: '今日の天気や予定を小さな世界の箱庭として表示させます。スケジュールをただの情報にとどまらせず、「毎日の体験」として繰り返される日常の中にも、今日というにを少し特別に感じることができます。GDGoC Japan Hackathon 2026に4人で参加し、複数の賞を受賞しました。' },
      { label: '担当', value: 'フロント / バック' },
      { label: '工夫', value: '重くならないように、ウィジェットの使い回しをするように気をつけました。また、UIの調整は、ユーザーが違和感なく使えるよう、視覚的な情報量や動きの自然さを意識して調整しました。' },
      {
        label: '結果',
        value: [
          'GDGoC Japan Hackathon 2026 Gitty賞',
          'GDGoC Japan Hackathon 2026 LGTM賞',
          'GDGoC Japan Hackathon 2026 開催地賞',
          '技育博 2026'
        ]
      }
    ],
    links: [
      {
        label: 'GitHub',
        title: 'GitHub リポジトリ',
        url: 'https://github.com/Justhiro55/living-room'
      },
      {
        label: 'LP',
        title: 'nook LP',
        url: 'https://nook-lp.netlify.app/'
      }]
  },
  {
    id: 'funif',
    name: 'FUNIF',
    image: new URL('../assets/funif.png', import.meta.url).href,
    imageFit: 'cover',
    imagePosition: 'center',
    year: '2026/10 (学内ハッカソン：fish 2026)',
    description: '公立はこだて未来大学の4年間を疑似体験するWebページ',
    tools: ['TypeScript', 'HTML', 'CSS', 'Figma', 'Git', 'GitHub', 'Vercel', 'React'],
    floatDuration: '3.6s',
    floatDelay: '-1.5s',
    facts: [
      { label: '概要', value: '高校生向けに未来大をPRするためにチーム3人で制作しました。高校生の大学生に対する解像度の低さに注目し、自分がもし未来大に入学したら...を想像できるページにしました。' },
      { label: '担当', value: 'フロント' },
      { label: '工夫', value: '高校生の視点に立って、わかりやすいUIを設計しました。２日間という開発期間の中でも、開発と修正を繰り返し、使いやすさを追求しました。' },
    ],
    links: [
      {
        label: 'GitHub',
        title: 'GitHub リポジトリ',
        url: 'https://github.com/FISH-HACKATHON2026/mitsuba'
      },
      {
        label: '実際に体験',
        title: 'FUNIFページ',
        url: 'https://mitsuba-blush.vercel.app/'
      }
    ]
  },
  // 追加作品が決まったら、以下の3件を差し替えます。
  {
    id: 'hituji',
    name: 'ひつじのしおり',
    image: new URL('../assets/hituji.png', import.meta.url).href,
    imageFit: 'cover',
    imagePosition: 'center',
    year: '2026/05 (Hack1グランプリ 2026)',
    description: '高齢者が持つ経験や思い出、日常の小さな話を“語れる場”を増やし、若者とのゆるやかな交流を生み出すアプリ。',
    tools: ['Flutter', 'Firebase', 'Figma', 'Git', 'GitHub'],
    floatDuration: '3.7s',
    floatDelay: '-0.9s',
    facts: [
      { label: '概要', value: '高齢者と若者が緩やかに繋がれるアプリです。「話したいことはあるけれど、話す相手や場が少ない」という高齢者と、「もっと気軽に話せる相手がいたらいいな」感じる若者をつなげます。自分とは違う価値観や経験を持っている相手と、気楽に話すことができます。4人で開発し、Hack1グランプリ 2026で発表しました。' },
      { label: '担当', value: 'フロント / バック' },
      { label: '工夫', value: '通話機能やFirestoreとの連携など、リアルタイム性が必要な部分の実装にこだわりました。また、高齢者でも使用しやすいUIについて、チームで検討を繰り返しました。' },
    ],
    links: [
      {
        label: 'GitHub',
        title: 'GitHub リポジトリ',
        url: 'https://github.com/mun-o2/hack1'
      }
    ]
  },
  {
    id: 'Lumina',
    name: 'Lumina',
    image: new URL('../assets/lumina.png', import.meta.url).href,
    imageFit: 'cover',
    imagePosition: 'center',
    year: '2025/12 (学内ハッカソン：p2hacks 2025)',
    description: '心の中で光った一瞬を集める静かなSNSアプリ',
    tools: ['Flutter', 'Firebase', 'Figma', 'Git', 'GitHub'],
    floatDuration: '3.7s',
    floatDelay: '-1.9s',
    facts: [
      { label: '概要', value: '現代にあるSNSよりも、もっと気楽に楽しめるようになれば良いなという思いで作りました。毎日でるお題に沿って投稿することで、自らの一日を振り返るきっかけにもなります。' },
      { label: '担当', value: 'フロント' },
      { label: '工夫', value: '必要以上に繋がりすぎないことを意識して、作成しました。また、短期間のハッカソンは初めてであったため、チームメンバーとも協力しながら、探り探りで作品を完成させました。' },
      { label: '結果', value: 'p2hacks 2025 企業賞' }
    ],
    links: [
      {
        label: 'GitHub',
        title: 'GitHub リポジトリ',
        url: 'https://github.com/p2hacks2025/pre-06'
      }
    ]
  },
  {
    id: 'shareme',
    name: 'しぇあme',
    image: new URL('../assets/shareme.png', import.meta.url).href,
    imageFit: 'cover',
    imagePosition: 'center',
    tools: ['Flutter', 'Firebase', 'Figma', 'Git', 'GitHub'],
    year: '2026/08 (技育Campハッカソン 2026 Vol.4)',
    description: '懐かしのプロフィール帳をスマホで',
    floatDuration: '3.7s',
    floatDelay: '-2.8s',
    facts: [
      { label: '概要', value: 'みんな一度はやったであろう、プロフィール帳をデジタルで使用したい！という思いから生まれたアプリです。友達と交換することで、自分だけのプロフィール帳がスマホの中で出来上がっていきます。5人チームで開発しました。' },
      { label: '担当', value: 'フロント / バック' },
      { label: '工夫', value: 'アナログをデジタルにする、ということで、アナログの良さとデジタルのよさを両立させることにこだわりました。あえて、近くにいる人としか交換できないようにしました。懐かしさで使うのみではなく、あの人ってどんな人だったっけを思い出す手がかりにしたり、初対面の相手と交換することで会話のきっかけを作りたい場面でも使用することができます。' },
      { label: '結果', value: '技育Camp ハッカソン Vol.4　優秀賞' }
    ],
    links: [
      {
        label: 'GitHub',
        title: 'GitHub リポジトリ',
        url: 'https://github.com/mun-o2/hakocha'
      }
    ]
  },
];
