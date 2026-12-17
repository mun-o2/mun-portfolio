window.MunFloatContent = window.MunFloatContent || {};

// 自己紹介の文章と項目はここで編集します。
window.MunFloatContent.profile = {
  description: '公立はこだて未来大学で、アプリ制作などをしています。',
  paragraphs: [
    'K-POPが好きです。munという名前は、BOYNEXTDOOR（アイドル）のモチーフである扉を韓国語の「문（扉）」から持ってきています。',
    'ハッカソンやチーム制作を通して、アイデアを形にすることや、使われる場面まで考えて開発することに楽しさを感じています。フロントからバックエンドまで触りながら、今は個人開発をしたいな〜と考えています。',
    'ダンスが好きなので、楽しく今はダンスを続けています。'
  ],
  // インターン等は { date: 'YYYY-MM', event: '活動名', note: '取り組んだこと' } を追加。
  // 作品に紐づく活動は work に作品IDを指定すると制作年月を自動表示。
  timeline: [
    { date: '2024-04', event: '公立はこだて未来大学 システム情報科学部に入学' },
    { work: 'Lumina', event: 'p2hacks 2025', award: '企業賞' },
    { work: 'nook.', event: 'GDGoC Japan Hackathon 2026', award: 'Gitty賞・LGTM賞・開催地賞' },
    { work: 'hituji', event: 'Hack1グランプリ 2026' },
    { work: 'shareme', event: '技育Campハッカソン 2026 Vol.4', award: '優秀賞' },
    { date: '2026-09', event: 'dipインターン', note: '企画職｜3日間' },
    { date: '2026-09', event: 'いい生活インターン', note: 'エンジニア職｜5日間' },
    { work: 'funif', event: 'fish 2026' },
    { work: 'bl!nk', event: 'p2hacks 2026（post部門）' },
    { date: '2026-12', event: 'ポートフォリオサイトを制作' }
  ],
  skills: [
    { label: '開発', items: ['フロントエンド', 'バックエンド', 'モバイルアプリ', 'チーム開発'] },
    { label: '制作', items: ['企画', 'プロトタイプ制作', 'プレゼンテーション'] },
    { label: '興味', items: ['個人開発', 'ハッカソン', '心理学'] }
  ],
  interests: ['K-POP', 'ダンス', 'アプリ制作', 'かえる'],
  links: [
    { label: 'GitHub', url: 'https://github.com/mun-o2', title: 'GitHub リポジトリ' },
    { label: 'X', url: 'https://x.com/peti_en', title: 'X' },
  ],
  email: 'mguofen400@gmail.com',
  techStack: [
    { label: '言語', items: ['JavaScript', 'TypeScript', 'HTML', 'CSS', 'Python', 'Swift'] },
    { label: 'フレームワーク・ライブラリ', items: ['SwiftUI', 'Flutter', 'React'] },
    { label: 'その他のツール・サービス', items: ['Firebase', 'Git', 'GitHub', 'Figma', 'Vercel'] }
  ],
};
