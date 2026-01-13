'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X, ChevronDown, CheckCircle2, ArrowRight, BookOpen, Users, Shield, Clock, DollarSign, TrendingUp, FileText, Video, MessageSquare, AlertTriangle, Info, Phone, Mail, MapPin, Star, Zap, Target, Sparkles, ArrowUpRight } from 'lucide-react';

export default function LandingPage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('middle');
  const [openAccordion, setOpenAccordion] = useState<number | null>(null);
  const [showStickyCta, setShowStickyCta] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      setIsScrolled(scrollTop > 50);

      const contactSection = document.getElementById('contact');
      if (contactSection) {
        const contactRect = contactSection.getBoundingClientRect();
        setShowStickyCta(scrollTop > 300 && contactRect.top > window.innerHeight);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleAccordion = (index: number) => {
    setOpenAccordion(openAccordion === index ? null : index);
  };

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className={`fixed top-0 left-0 right-0 z-50 glass transition-all duration-300 ${isScrolled ? 'header-scrolled' : ''}`}>
        <div className="container flex items-center justify-between h-20">
          <Link href="/" className="text-2xl font-bold text-gradient">
            AI学習の型
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            <Link href="#problem" className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors">背景</Link>
            <Link href="#solution" className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors">仕組み</Link>
            <Link href="#curriculum" className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors">カリキュラム</Link>
            <Link href="#pricing" className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors">料金</Link>
            <Link href="#faq" className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors">FAQ</Link>
          </nav>

          <div className="hidden md:flex items-center gap-4">
            <Link href="#contact" className="btn btn-primary">
              資料請求
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <button
            className="md:hidden p-2 hover:bg-gray-100 rounded-lg transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden glass-dark">
            <nav className="flex flex-col p-6 space-y-4">
              <Link href="#problem" className="text-white hover:text-indigo-400 transition-colors" onClick={() => setIsMenuOpen(false)}>背景</Link>
              <Link href="#solution" className="text-white hover:text-indigo-400 transition-colors" onClick={() => setIsMenuOpen(false)}>仕組み</Link>
              <Link href="#curriculum" className="text-white hover:text-indigo-400 transition-colors" onClick={() => setIsMenuOpen(false)}>カリキュラム</Link>
              <Link href="#pricing" className="text-white hover:text-indigo-400 transition-colors" onClick={() => setIsMenuOpen(false)}>料金</Link>
              <Link href="#faq" className="text-white hover:text-indigo-400 transition-colors" onClick={() => setIsMenuOpen(false)}>FAQ</Link>
              <Link href="#contact" className="btn btn-primary w-full text-center" onClick={() => setIsMenuOpen(false)}>
                資料請求
                <ArrowRight className="w-4 h-4" />
              </Link>
            </nav>
          </div>
        )}

        {/* Mobile Sticky CTA */}
        <div className={`fixed bottom-0 left-0 right-0 z-50 glass border-t border-gray-200 p-4 md:hidden transition-transform duration-300 ${showStickyCta ? 'translate-y-0' : 'translate-y-full'}`}>
          <Link href="#contact" className="btn btn-primary w-full text-center">
            資料請求
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero-gradient pt-32 pb-20 md:pt-40 md:pb-32 relative">
        <div className="container">
          <div className="max-w-5xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 badge badge-primary mb-8 animate-fade-in-up">
              <Sparkles className="w-4 h-4" />
              <span>学習塾法人向け 新サービス</span>
            </div>

            <h1 className="mb-6 animate-fade-in-up animate-delay-100">
              生成AIを「ズル」にしない。
              <br />
              <span className="text-gradient">学習効率を上げる「使い方の型」</span>を、塾で。
            </h1>

            <p className="text-xl text-gray-600 mb-12 max-w-3xl mx-auto animate-fade-in-up animate-delay-200">
              授業不要・8週間のID課金で、教材＋課題＋小テスト＋講師マニュアルまで一式提供。
              塾が無理なくAI教育を始められます。
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16 animate-fade-in-up animate-delay-300">
              <Link href="#contact" className="btn btn-primary btn-large">
                資料請求（無料）
                <ArrowUpRight className="w-5 h-5" />
              </Link>
              <Link href="#contact" className="btn btn-secondary btn-large">
                15分だけ相談する
              </Link>
            </div>

            <div className="flex flex-wrap justify-center gap-4 animate-fade-in-up animate-delay-400">
              <div className="flex items-center gap-2 badge badge-success">
                <CheckCircle2 className="w-4 h-4" />
                <span>5〜10名からOK</span>
              </div>
              <div className="flex items-center gap-2 badge badge-success">
                <Zap className="w-4 h-4" />
                <span>講師稼働が増えにくい</span>
              </div>
              <div className="flex items-center gap-2 badge badge-success">
                <Shield className="w-4 h-4" />
                <span>保護者説明テンプレ付き</span>
              </div>
            </div>
          </div>

          {/* Hero Visual */}
          <div className="mt-20 relative">
            <div className="max-w-4xl mx-auto card-featured animate-fade-in-up animate-delay-400">
              <div className="flex items-center gap-2 mb-8">
                <div className="w-3 h-3 rounded-full bg-red-500" />
                <div className="w-3 h-3 rounded-full bg-yellow-500" />
                <div className="w-3 h-3 rounded-full bg-green-500" />
              </div>

              <div className="space-y-6">
                <div className="bg-white/50 backdrop-blur-sm rounded-xl p-6 border border-indigo-100">
                  <div className="flex items-center gap-3 mb-4">
                    <Target className="w-6 h-6 text-indigo-600" />
                    <h3 className="font-bold text-lg">学習計画の作成例</h3>
                  </div>
                  <div className="space-y-3 text-sm">
                    <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                      <span className="font-semibold text-indigo-600">Q:</span> 来週の期末試験に向けて学習計画を立ててほしい。科目は数学・英語・理科。
                    </div>
                    <div className="bg-gradient-to-r from-indigo-50 to-purple-50 p-4 rounded-lg border border-indigo-200">
                      <span className="font-semibold text-purple-600">A:</span> 1週間の学習計画を作成しました。各科目にバランスよく時間を配分し、復習時間も確保しています...
                    </div>
                  </div>
                </div>

                <div className="grid grid-2">
                  <div className="card bg-gradient-to-br from-green-50 to-emerald-50 border-green-200">
                    <div className="flex items-center gap-3 mb-3">
                      <CheckCircle2 className="w-6 h-6 text-green-600" />
                      <span className="font-semibold text-green-700">小テスト完了</span>
                    </div>
                    <div className="text-2xl font-bold text-green-600">85%</div>
                    <div className="text-sm text-gray-600">正答率</div>
                  </div>
                  <div className="card bg-gradient-to-br from-indigo-50 to-purple-50 border-indigo-200">
                    <div className="flex items-center gap-3 mb-3">
                      <FileText className="w-6 h-6 text-indigo-600" />
                      <span className="font-semibold text-indigo-700">課題提出中</span>
                    </div>
                    <div className="text-2xl font-bold text-indigo-600">3/4</div>
                    <div className="text-sm text-gray-600">進捗</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section id="problem" className="section bg-white">
        <div className="container">
          <div className="section-header">
            <div className="inline-flex items-center gap-2 badge badge-primary mb-6">
              <AlertTriangle className="w-4 h-4" />
              <span>現場の課題</span>
            </div>
            <h2>AI利用は止まらない。<br />だから<span className="text-highlight">「型」</span>が必要。</h2>
            <p>生徒はすでに生成AIを使い始めています。禁止ではなく、正しい使い方を教える時期が来ています。</p>
          </div>

          <div className="grid-3 max-w-6xl mx-auto">
            <div className="card card-featured">
              <div className="icon-box icon-box-gradient">
                <Users className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3">生徒は使う</h3>
              <p className="text-sm">ChatGPT等の利用は生徒側で既に進行中。塾が型を渡さないと、ただのツールで終わってしまいます。</p>
            </div>

            <div className="card card-featured">
              <div className="icon-box icon-box-gradient">
                <Clock className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3">現場は余力がない</h3>
              <p className="text-sm">AI教材を自作する余力が少なく、講師間のAIリテラシー差も大きく、統一教育が難しいのが現状です。</p>
            </div>

            <div className="card card-featured">
              <div className="icon-box icon-box-gradient">
                <AlertTriangle className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3">保護者不安が増える</h3>
              <p className="text-sm">「AIで丸写しされないか？」「学力が落ちないか？」といった保護者の不安に、塾が答えられないと信頼が揺らぎます。</p>
            </div>
          </div>
        </div>
      </section>

      {/* Solution Section */}
      <section id="solution" className="section hero-gradient">
        <div className="container">
          <div className="section-header">
            <div className="inline-flex items-center gap-2 badge badge-primary mb-6">
              <Target className="w-4 h-4" />
              <span>解決策</span>
            </div>
            <h2>塾がやることは最小。<br /><span className="text-highlight">生徒は自走</span>。</h2>
            <p>講師が授業をする必要はありません。生徒が自分のペースで学び、塾はサポートに徹します。</p>
          </div>

          <div className="grid-2 max-w-5xl mx-auto mb-16">
            <div className="card card-featured">
              <h3 className="text-2xl font-bold mb-8 flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center">
                  <Users className="w-6 h-6 text-white" />
                </div>
                塾の役割
              </h3>
              <ul className="space-y-4">
                {['生徒への販売・案内', 'ID配布（名簿提出/ID連携）', '提出状況の確認', '一次問い合わせ対応', '改善フィードバックの提供'].map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-indigo-600 mt-0.5 flex-shrink-0" />
                    <span className="text-sm">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="card card-featured">
              <h3 className="text-2xl font-bold mb-8 flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-pink-500 to-purple-500 flex items-center justify-center">
                  <BookOpen className="w-6 h-6 text-white" />
                </div>
                提供者の役割
              </h3>
              <ul className="space-y-4">
                {['ID発行・停止管理', '教材/課題の維持・更新', '塾からの問い合わせ対応', 'LMSシステム運用'].map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-pink-600 mt-0.5 flex-shrink-0" />
                    <span className="text-sm">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Student Flow */}
          <div className="max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold text-center mb-12">生徒の学習フロー</h3>
            <div className="card-featured p-8 md:p-12">
              <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                {['ID付与', '教材閲覧', '課題提出', '小テスト', '修了'].map((step, index) => (
                  <div key={index} className="flex-1 flex flex-col items-center text-center">
                    <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-4 ${
                      index === 4
                        ? 'bg-gradient-to-br from-green-500 to-emerald-500'
                        : 'bg-gradient-to-br from-indigo-500 to-purple-500'
                    }`}>
                      <span className="text-2xl font-bold text-white">{index + 1}</span>
                    </div>
                    <p className="font-semibold text-sm">{step}</p>
                    {index < 4 && (
                      <ArrowRight className="w-6 h-6 text-gray-400 rotate-90 md:rotate-0 mt-4 md:mt-0" />
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Deliverables Section */}
      <section id="deliverables" className="section bg-white">
        <div className="container">
          <div className="section-header">
            <div className="inline-flex items-center gap-2 badge badge-primary mb-6">
              <Sparkles className="w-4 h-4" />
              <span>提供物</span>
            </div>
            <h2>教材一式＋運用に必要なものまで、<br /><span className="text-highlight">最初から揃っています</span></h2>
            <p>教材だけでなく、講師が運用するためのツールもすべて提供します。</p>
          </div>

          <div className="grid-3 max-w-6xl mx-auto">
            {[
              { icon: Video, title: '教材（動画/テキスト）', desc: '各章の解説動画とテキスト。生徒が自分のペースで学べる形式です。', benefit: '自走学習が可能に' },
              { icon: FileText, title: '課題（提出）', desc: '理解度を確認するための実践課題。LMSで管理・提出できます。', benefit: '学習成果が見える化' },
              { icon: CheckCircle2, title: '小テスト（自動採点）', desc: '理解チェック用の確認テスト。自動採点で生徒も講師も負担軽減。', benefit: '運用負荷を最小化' },
              { icon: BookOpen, title: '講師向け簡易マニュアル', desc: '5〜10ページの手引き。ID配布から一次対応まで、塾の役割を明確化。', benefit: '誰でも運用開始可能' },
              { icon: Shield, title: '保護者同意テンプレ', desc: '外部AI利用の注意事項、個人情報保護、免責事項などを網羅。', benefit: '保護者の安心を担保' },
              { icon: MessageSquare, title: '進行テンプレート', desc: '2週間・4週間・6週間・8週間モデルの進行計画を提供。', benefit: '柔軟な運用が可能' },
            ].map((item, index) => (
              <div key={index} className="card card-featured group">
                <div className="icon-box icon-box-gradient">
                  <item.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-lg font-bold mb-2 group-hover:text-indigo-600 transition-colors">{item.title}</h3>
                <p className="text-sm text-gray-600 mb-4">{item.desc}</p>
                <span className="badge badge-success text-xs">{item.benefit}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Curriculum Section */}
      <section id="curriculum" className="section hero-gradient">
        <div className="container">
          <div className="section-header">
            <div className="inline-flex items-center gap-2 badge badge-primary mb-6">
              <BookOpen className="w-4 h-4" />
              <span>カリキュラム</span>
            </div>
            <h2>カリキュラム概要</h2>
            <p>中学生版・高校生版それぞれに最適化された内容を提供します。</p>
          </div>

          {/* Tabs */}
          <div className="max-w-4xl mx-auto">
            <div className="flex gap-3 mb-8 bg-white/50 backdrop-blur-sm p-2 rounded-2xl">
              <button
                onClick={() => setActiveTab('middle')}
                className={`flex-1 py-4 px-6 rounded-xl font-bold text-sm transition-all ${
                  activeTab === 'middle'
                    ? 'bg-gradient-to-r from-indigo-500 to-purple-500 text-white shadow-lg'
                    : 'text-gray-600 hover:bg-white'
                }`}
              >
                中学生版（8章）
              </button>
              <button
                onClick={() => setActiveTab('high')}
                className={`flex-1 py-4 px-6 rounded-xl font-bold text-sm transition-all ${
                  activeTab === 'high'
                    ? 'bg-gradient-to-r from-indigo-500 to-purple-500 text-white shadow-lg'
                    : 'text-gray-600 hover:bg-white'
                }`}
              >
                高校生版（9章）
              </button>
            </div>

            {/* Middle School Content */}
            <div className={`transition-opacity duration-300 ${activeTab === 'middle' ? 'block' : 'hidden'}`}>
              <div className="grid-2">
                {[
                  { title: 'AIはズルか？使い方のルール', desc: '丸写し禁止・テスト禁止など基本ルールの理解' },
                  { title: 'うまい質問の型', desc: '目的→条件→制約→出力のプロンプト構成' },
                  { title: 'まとめ・要約で理解を速くする', desc: '長文の要約技術と理解深化' },
                  { title: 'ミス分析', desc: 'なぜ間違えたかを言語化する技術' },
                  { title: '勉強計画テンプレ', desc: '1〜2週間の回し方と自己管理' },
                  { title: '英語：添削の使い方', desc: '丸写し防止しつつ添削を受ける方法' },
                  { title: '数学：解説の取り方', desc: '答え丸投げ禁止、解説の活用方法' },
                  { title: 'NG集', desc: '依存/誤情報/ルール違反を避ける方法' },
                ].map((item, index) => (
                  <div key={index} className="card card-featured group">
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center flex-shrink-0">
                        <span className="text-white font-bold">{index + 1}</span>
                      </div>
                      <div>
                        <h4 className="font-bold mb-2 group-hover:text-indigo-600 transition-colors">{item.title}</h4>
                        <p className="text-sm text-gray-600">{item.desc}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* High School Content */}
            <div className={`transition-opacity duration-300 ${activeTab === 'high' ? 'block' : 'hidden'}`}>
              <div className="grid-2">
                {[
                  { title: '生成AIの特性とルール', desc: '限界・幻覚の理解と適切なルール設定' },
                  { title: 'プロンプト中級', desc: '品質を再現する高度なプロンプト技術' },
                  { title: '誤答分析→復習設計', desc: '模試・定期試験の復習効率化' },
                  { title: '構造化要約', desc: 'ノート/教材を整理する方法' },
                  { title: 'レポート/探究の下準備', desc: 'テーマ・問い・仮説の立て方' },
                  { title: '引用・著作権・参考文献', desc: '事故防止のための情報リテラシー' },
                  { title: '推敲', desc: '論理チェック・冗長削除の技術' },
                  { title: '英語（作文/要約/添削）', desc: '実践的な英語学習へのAI活用' },
                  { title: '受験期の使いどころ', desc: '依存しない賢い利用方法' },
                ].map((item, index) => (
                  <div key={index} className="card card-featured group">
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-pink-500 to-purple-500 flex items-center justify-center flex-shrink-0">
                        <span className="text-white font-bold">{index + 1}</span>
                      </div>
                      <div>
                        <h4 className="font-bold mb-2 group-hover:text-pink-600 transition-colors">{item.title}</h4>
                        <p className="text-sm text-gray-600">{item.desc}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="section bg-white">
        <div className="container">
          <div className="section-header">
            <div className="inline-flex items-center gap-2 badge badge-primary mb-6">
              <DollarSign className="w-4 h-4" />
              <span>料金</span>
            </div>
            <h2>明確な料金体系</h2>
            <p>従量課金なので、小規模塾でも導入しやすい設計です。</p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="grid-2 mb-12">
              {/* Middle School Pricing */}
              <div className="pricing-card pricing-card-featured">
                <div className="absolute top-0 right-0 bg-gradient-to-r from-indigo-500 to-purple-500 text-white text-xs font-bold px-4 py-2 rounded-bl-2xl rounded-tr-xl">
                  中学生版
                </div>
                <div className="pt-8 pb-4 text-center">
                  <div className="text-6xl font-bold text-gradient-secondary mb-2">
                    6,000<span className="text-2xl text-gray-600">円</span>
                  </div>
                  <p className="text-gray-600">/ ID</p>
                </div>
                <div className="border-t border-gray-200 pt-4 mb-6">
                  <p className="text-sm text-gray-600 text-center">
                    有効期間：8週間
                  </p>
                </div>
                <ul className="space-y-4 mb-8 text-sm">
                  {['8章のカリキュラム', '動画・テキスト教材', '課題・小テスト付き', '講師マニュアル・同意テンプレ'].map((item, index) => (
                    <li key={index} className="flex items-center gap-3">
                      <CheckCircle2 className="w-5 h-5 text-indigo-600" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <Link href="#contact" className="btn btn-primary w-full">
                  資料請求（無料）
                </Link>
              </div>

              {/* High School Pricing */}
              <div className="pricing-card">
                <div className="absolute top-0 right-0 bg-gradient-to-r from-pink-500 to-purple-500 text-white text-xs font-bold px-4 py-2 rounded-bl-2xl rounded-tr-xl">
                  高校生版
                </div>
                <div className="pt-8 pb-4 text-center">
                  <div className="text-6xl font-bold text-gradient-secondary mb-2">
                    7,000<span className="text-2xl text-gray-600">円</span>
                  </div>
                  <p className="text-gray-600">/ ID</p>
                </div>
                <div className="border-t border-gray-200 pt-4 mb-6">
                  <p className="text-sm text-gray-600 text-center">
                    有効期間：8週間
                  </p>
                </div>
                <ul className="space-y-4 mb-8 text-sm">
                  {['9章のカリキュラム', '動画・テキスト教材', '課題・小テスト付き', '講師マニュアル・同意テンプレ'].map((item, index) => (
                    <li key={index} className="flex items-center gap-3">
                      <CheckCircle2 className="w-5 h-5 text-pink-600" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <Link href="#contact" className="btn btn-secondary w-full">
                  資料請求（無料）
                </Link>
              </div>
            </div>

            {/* Additional Info */}
            <div className="card-featured p-8 max-w-3xl mx-auto">
              <div className="grid-3 gap-6 text-sm">
                <div>
                  <h4 className="font-bold mb-2 flex items-center gap-2">
                    <DollarSign className="w-4 h-4" />
                    請求方法
                  </h4>
                  <p className="text-gray-600">月末締め、翌月請求</p>
                </div>
                <div>
                  <h4 className="font-bold mb-2 flex items-center gap-2">
                    <Clock className="w-4 h-4" />
                    再受講
                  </h4>
                  <p className="text-gray-600">再発行＝再課金</p>
                </div>
                <div>
                  <h4 className="font-bold mb-2 flex items-center gap-2">
                    <Users className="w-4 h-4" />
                    契約単位
                  </h4>
                  <p className="text-gray-600">法人単位（校舎数・ブランド無制限）</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Economics Section */}
      <section id="economics" className="section hero-gradient">
        <div className="container">
          <div className="section-header">
            <div className="inline-flex items-center gap-2 badge badge-primary mb-6">
              <TrendingUp className="w-4 h-4" />
              <span>収益性</span>
            </div>
            <h2>塾の利益が残る設計（人数別の例）</h2>
            <p>小規模から黒字になる設計です。価格は塾の裁量で決定できます。</p>
          </div>

          <div className="max-w-5xl mx-auto space-y-8">
            {/* Middle School Table */}
            <div className="card-featured">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8 gap-4">
                <h3 className="text-2xl font-bold flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center">
                    <span className="text-white font-bold text-lg">中</span>
                  </div>
                  中学生版の利益シミュレーション
                </h3>
                <span className="badge badge-primary">塾への単価：6,000円 / ID</span>
              </div>

              <div className="grid-2">
                <div className="card bg-gradient-to-br from-indigo-50 to-purple-50 border-indigo-200">
                  <h4 className="font-bold mb-4 text-indigo-700">売価 10,000円の場合</h4>
                  <p className="text-sm text-gray-600 mb-4">利益/人 = (10,000 - 6,000) - 500 = 3,500円</p>
                  <table>
                    <thead>
                      <tr>
                        <th>人数</th>
                        <th>塾利益</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>5人</td>
                        <td className="text-green-600 font-bold">12,500円</td>
                      </tr>
                      <tr>
                        <td>10人</td>
                        <td className="text-green-600 font-bold">30,000円</td>
                      </tr>
                      <tr>
                        <td>20人</td>
                        <td className="text-green-600 font-bold">65,000円</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="card bg-gradient-to-br from-purple-50 to-pink-50 border-purple-200">
                  <h4 className="font-bold mb-4 text-purple-700">売価 18,000円の場合</h4>
                  <p className="text-sm text-gray-600 mb-4">利益/人 = (18,000 - 6,000) - 500 = 11,500円</p>
                  <table>
                    <thead>
                      <tr>
                        <th>人数</th>
                        <th>塾利益</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>5人</td>
                        <td className="text-green-600 font-bold">52,500円</td>
                      </tr>
                      <tr>
                        <td>10人</td>
                        <td className="text-green-600 font-bold">110,000円</td>
                      </tr>
                      <tr>
                        <td>20人</td>
                        <td className="text-green-600 font-bold">225,000円</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            {/* High School Table */}
            <div className="card-featured">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8 gap-4">
                <h3 className="text-2xl font-bold flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-pink-500 to-purple-500 flex items-center justify-center">
                    <span className="text-white font-bold text-lg">高</span>
                  </div>
                  高校生版の利益シミュレーション
                </h3>
                <span className="badge badge-primary">塾への単価：7,000円 / ID</span>
              </div>

              <div className="card bg-gradient-to-br from-green-50 to-emerald-50 border-green-200">
                <h4 className="font-bold mb-4 text-green-700">売価 12,000円の場合（推奨価格帯）</h4>
                <p className="text-sm text-gray-600 mb-4">利益/人 = (12,000 - 7,000) - 500 = 4,500円</p>
                <table>
                  <thead>
                    <tr>
                      <th>人数</th>
                      <th>塾利益</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>5人</td>
                      <td className="text-green-600 font-bold">17,500円</td>
                    </tr>
                    <tr>
                      <td>10人</td>
                      <td className="text-green-600 font-bold">40,000円</td>
                    </tr>
                    <tr>
                      <td>20人</td>
                      <td className="text-green-600 font-bold">85,000円</td>
                    </tr>
                  </tbody>
                </table>
                <p className="text-xs text-gray-500 mt-4">
                  ※ 運用コスト：固定5,000円 + 500円/人（授業なし想定）
                </p>
              </div>
            </div>

            {/* CTA */}
            <div className="text-center">
              <Link href="#contact" className="btn btn-primary btn-large">
                資料請求（無料）
                <ArrowUpRight className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section id="trust" className="section bg-white">
        <div className="container">
          <div className="section-header">
            <div className="inline-flex items-center gap-2 badge badge-primary mb-6">
              <Shield className="w-4 h-4" />
              <span>信頼と対策</span>
            </div>
            <h2>リスクと対策</h2>
            <p>導入を迷う理由に対し、具体的な対策を用意しています。</p>
          </div>

          <div className="max-w-3xl mx-auto space-y-4">
            {[
              {
                question: 'ID共有・無断利用されない？',
                answer: 'LMSでID個別化・8週間期限で管理。契約で共有を禁止し、異常アクセス監視も実施します。',
                icon: Shield,
              },
              {
                question: '学習効果が見えないと更新されないのでは？',
                answer: '成果物テンプレ（学習計画・ミス分析・AI利用申告）を標準装備。「見える化」を最低限担保しています。',
                icon: TrendingUp,
              },
              {
                question: 'AIの誤答・不適切出力は？',
                answer: '保護者同意テンプレ・個人情報入力禁止・免責事項を整備。検証習慣もカリキュラムで教えます。',
                icon: AlertTriangle,
              },
              {
                question: 'サポートが増えすぎない？',
                answer: 'マニュアル/FAQを整備し、塾での一次対応。問い合わせ窓口は塾のみ（生徒直は受けません）。',
                icon: MessageSquare,
              },
            ].map((item, index) => (
              <div key={index} className="card card-featured">
                <button
                  onClick={() => toggleAccordion(index)}
                  className="w-full flex items-center justify-between text-left"
                >
                  <div className="flex items-center gap-4">
                    <div className="icon-box icon-box-gradient">
                      <item.icon className="w-5 h-5 text-white" />
                    </div>
                    <span className="font-bold">{item.question}</span>
                  </div>
                  <ChevronDown
                    className={`w-6 h-6 text-gray-400 transition-transform flex-shrink-0 ${
                      openAccordion === index ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                <div
                  className={`accordion-content ${openAccordion === index ? 'open' : ''}`}
                >
                  <div className="pt-6 pl-20 text-gray-600">
                    {item.answer}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LMS Requirements Section */}
      <section id="lms" className="section hero-gradient">
        <div className="container">
          <div className="section-header">
            <div className="inline-flex items-center gap-2 badge badge-primary mb-6">
              <Info className="w-4 h-4" />
              <span>LMS</span>
            </div>
            <h2>LMSの必須要件</h2>
            <p>LMS候補を比較・選定中ですが、要件は確定しています。</p>
          </div>

          <div className="max-w-3xl mx-auto">
            <div className="card-featured mb-8">
              <h3 className="font-bold text-xl mb-6 flex items-center gap-3">
                <CheckCircle2 className="w-7 h-7 text-indigo-600" />
                必須要件
              </h3>
              <ul className="space-y-4">
                {[
                  '法人別に受講者（ID）管理ができる',
                  'IDの期限（8週間）でアクセス制御できる',
                  '小テスト/課題提出（フォーム/テスト）が実装可能',
                  'CSVでの一括登録/一括発行ができる',
                ].map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-indigo-600 mt-0.5 flex-shrink-0" />
                    <span className="text-sm">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="card bg-gradient-to-br from-blue-50 to-indigo-50 border-blue-200">
              <h3 className="font-bold text-xl mb-4 flex items-center gap-3">
                <Info className="w-6 h-6 text-blue-600" />
                暫定運用案（LMS選定中）
              </h3>
              <p className="text-gray-600 text-sm mb-4">
                限定公開動画＋フォーム＋ID管理台帳で運用することも可能です。<br />
                ただし共有リスクと運用負荷が上がるため、原則としてLMS導入を推奨しています。
              </p>
              <p className="text-xs text-gray-500">
                ※ LMS費用は固定/従量で選定後に決定します。
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Steps Section */}
      <section id="steps" className="section bg-white">
        <div className="container">
          <div className="section-header">
            <div className="inline-flex items-center gap-2 badge badge-primary mb-6">
              <ArrowUpRight className="w-4 h-4" />
              <span>導入ステップ</span>
            </div>
            <h2>3ステップでスムーズに始められます</h2>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="space-y-8">
              <div className="flex gap-6">
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center">
                    <span className="text-2xl font-bold text-white">1</span>
                  </div>
                </div>
                <div className="flex-1 card-featured">
                  <h3 className="text-xl font-bold mb-2">相談／要件確認</h3>
                  <p className="text-gray-600 text-sm">
                    お気軽にご相談ください。塾の規模やニーズに合わせて最適なプランをご提案します。
                  </p>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center">
                    <span className="text-2xl font-bold text-white">2</span>
                  </div>
                </div>
                <div className="flex-1 card-featured">
                  <h3 className="text-xl font-bold mb-2">契約（法人）・ID運用確認</h3>
                  <p className="text-gray-600 text-sm">
                    法人単位で契約を結びます。ID運用の方法やスケジュールを確認します。
                  </p>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center">
                    <span className="text-2xl font-bold text-white">3</span>
                  </div>
                </div>
                <div className="flex-1 card-featured">
                  <h3 className="text-xl font-bold mb-2">配布開始</h3>
                  <p className="text-gray-600 text-sm">
                    最短〇日で生徒へのID配布を開始できます。講師マニュアル付きですぐに運用開始可能です。
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="section hero-gradient">
        <div className="container">
          <div className="section-header">
            <div className="inline-flex items-center gap-2 badge badge-primary mb-6">
              <MessageSquare className="w-4 h-4" />
              <span>FAQ</span>
            </div>
            <h2>よくある質問</h2>
            <p>よくいただく質問にお答えします。</p>
          </div>

          <div className="max-w-3xl mx-auto space-y-4">
            {[
              {
                question: '授業しないと効果ない？',
                answer: 'いいえ。生徒の自走が基本で、授業は必須ではありません。講師は「伴走者/管理者」としてID配布や一次対応を行います。',
              },
              {
                question: '丸写し防止は？',
                answer: 'カリキュラム内で「丸写し禁止」を明確にルール化しています。また、課題では理解した内容を自分の言葉で書き出すことを要求します。',
              },
              {
                question: '保護者への説明は？',
                answer: '保護者同意テンプレを用意しています。外部AI利用の注意事項、個人情報保護、免責事項などを網羅しているので、そのまま配布可能です。',
              },
              {
                question: 'LMSが未確定だがいつ決まる？',
                answer: '現在候補比較・選定中です。必須要件は固定済みで、選定次第お知らせします。',
              },
              {
                question: '1法人の校舎数は？',
                answer: '法人単位で契約で、校舎数・ブランド・オンライン校は当面無制限です。',
              },
              {
                question: 'ID延長は？',
                answer: '再受講＝再課金ですが、事前申請があれば内部的に延長処理も可能です（課金は発生）。',
              },
              {
                question: '問い合わせ窓口は？',
                answer: '塾を通じてのみ対応します。生徒からの直接問い合わせは受けません。',
              },
              {
                question: '返金は？',
                answer: '原則として返金はありませんが、特別な事情がある場合は相談に応じます。',
              },
            ].map((item, index) => (
              <div key={index} className="card card-featured">
                <button
                  onClick={() => toggleAccordion(index + 100)}
                  className="w-full flex items-center justify-between text-left"
                >
                  <span className="font-bold pr-4">{item.question}</span>
                  <ChevronDown
                    className={`w-6 h-6 text-gray-400 transition-transform flex-shrink-0 ${
                      openAccordion === index + 100 ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                <div
                  className={`accordion-content ${openAccordion === index + 100 ? 'open' : ''}`}
                >
                  <div className="pt-6 text-gray-600 text-sm">
                    {item.answer}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="section bg-white">
        <div className="container">
          <div className="max-w-3xl mx-auto">
            <div className="card-featured border-2 border-indigo-200 p-8 md:p-16">
              <div className="text-center mb-12">
                <div className="inline-flex items-center gap-2 badge badge-primary mb-6">
                  <Sparkles className="w-4 h-4" />
                  <span>お問い合わせ</span>
                </div>
                <h2 className="text-4xl font-bold mb-4">
                  まずは資料で全体像を確認
                </h2>
                <p className="text-xl text-gray-600 mb-2">
                  15分だけ相談する
                </p>
                <p className="text-sm text-gray-500">
                  営業電話しません。お気軽にご連絡ください。
                </p>
              </div>

              <form className="space-y-6">
                <div>
                  <label htmlFor="cramSchoolName" className="block text-sm font-bold mb-2">
                    塾名（法人名）<span className="text-pink-500">*</span>
                  </label>
                  <input
                    type="text"
                    id="cramSchoolName"
                    required
                    placeholder="例：〇〇進学塾"
                  />
                </div>

                <div>
                  <label htmlFor="personName" className="block text-sm font-bold mb-2">
                    担当者名<span className="text-pink-500">*</span>
                  </label>
                  <input
                    type="text"
                    id="personName"
                    required
                    placeholder="例：山田 太郎"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-bold mb-2">
                    メールアドレス<span className="text-pink-500">*</span>
                  </label>
                  <input
                    type="email"
                    id="email"
                    required
                    placeholder="例：example@cramschool.com"
                  />
                </div>

                <div>
                  <label htmlFor="position" className="block text-sm font-bold mb-2">
                    役職（任意）
                  </label>
                  <input
                    type="text"
                    id="position"
                    placeholder="例：塾長／教務責任者"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-bold mb-2">
                    相談内容（任意）
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    placeholder="お問い合わせ内容をご記入ください"
                  />
                </div>

                <button
                  type="submit"
                  className="btn btn-primary btn-large w-full"
                >
                  資料請求（無料）
                  <ArrowUpRight className="w-5 h-5" />
                </button>

                <p className="text-xs text-gray-500 text-center">
                  ※ 入力いただいた情報はお問い合わせへの返信のみに使用し、第三者には開示いたしません。
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="section bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-20 w-64 h-64 bg-white rounded-full blur-3xl" />
          <div className="absolute bottom-20 right-20 w-64 h-64 bg-white rounded-full blur-3xl" />
        </div>
        <div className="container relative">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              AI教育を塾の新しい価値に
            </h2>
            <p className="text-xl text-white/90 mb-8">
              生成AIを「ズル」ではなく「学習効率を上げる相棒」として。<br />
              正しい使い方の型を塾が提供できる時代を。
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="#contact" className="bg-white text-indigo-600 hover:bg-gray-50 btn btn-large">
                資料請求（無料）
                <ArrowUpRight className="w-5 h-5" />
              </Link>
              <Link href="#contact" className="border-2 border-white text-white hover:bg-white/10 btn btn-large">
                15分だけ相談する
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-16">
        <div className="container">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div>
              <h3 className="text-2xl font-bold mb-6">AI学習の型</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                生成AIを「ズル」にしない。学習効率を上げる「使い方の型」を、塾で。
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-6">サービス</h4>
              <ul className="space-y-3 text-sm text-gray-400">
                <li><Link href="#solution" className="hover:text-white transition-colors">サービス概要</Link></li>
                <li><Link href="#curriculum" className="hover:text-white transition-colors">カリキュラム</Link></li>
                <li><Link href="#pricing" className="hover:text-white transition-colors">料金プラン</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-6">お問い合わせ</h4>
              <ul className="space-y-3 text-sm text-gray-400">
                <li className="flex items-center gap-2">
                  <Mail className="w-4 h-4" />
                  <span>info@example.com</span>
                </li>
                <li className="flex items-center gap-2">
                  <Phone className="w-4 h-4" />
                  <span>03-XXXX-XXXX</span>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-6">法的事項</h4>
              <ul className="space-y-3 text-sm text-gray-400">
                <li><Link href="/privacy" className="hover:text-white transition-colors">プライバシーポリシー</Link></li>
                <li><Link href="/legal" className="hover:text-white transition-colors">特定商取引法に基づく表記</Link></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-gray-400">
              © 2026 AI学習の型 All rights reserved.
            </p>
            <div className="flex gap-6 text-sm text-gray-400">
              <Link href="/privacy" className="hover:text-white transition-colors">プライバシーポリシー</Link>
              <Link href="/legal" className="hover:text-white transition-colors">特定商取引法に基づく表記</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
