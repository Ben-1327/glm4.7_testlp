'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X, ChevronDown, CheckCircle2, ArrowRight, BookOpen, Users, Shield, Clock, DollarSign, TrendingUp, FileText, Video, MessageSquare, AlertTriangle, Info, Phone, Mail, MapPin, Star } from 'lucide-react';

export default function LandingPage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('middle');
  const [openAccordion, setOpenAccordion] = useState<number | null>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);
  const [showStickyCta, setShowStickyCta] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = scrollTop / docHeight;
      setScrollProgress(progress);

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
      <header className={`fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-sm border-b border-gray-200 transition-all duration-300 ${isScrolled ? 'header-scrolled' : ''}`}>
        <div className="container flex items-center justify-between h-16">
          <div className="text-xl font-bold text-gray-900">AI学習の型</div>
          <nav className="hidden md:flex items-center gap-6">
            <a href="#problem" className="text-sm text-gray-600 hover:text-gray-900">背景</a>
            <a href="#solution" className="text-sm text-gray-600 hover:text-gray-900">仕組み</a>
            <a href="#curriculum" className="text-sm text-gray-600 hover:text-gray-900">カリキュラム</a>
            <a href="#pricing" className="text-sm text-gray-600 hover:text-gray-900">料金</a>
            <a href="#faq" className="text-sm text-gray-600 hover:text-gray-900">FAQ</a>
          </nav>
          <div className="hidden md:flex items-center gap-3">
            <a href="#contact" className="btn btn-primary text-sm py-2 px-4">資料請求（無料）</a>
          </div>
          <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-200 py-4 px-4">
            <nav className="flex flex-col gap-4">
              <a href="#problem" className="text-gray-600 hover:text-gray-900" onClick={() => setIsMenuOpen(false)}>背景</a>
              <a href="#solution" className="text-gray-600 hover:text-gray-900" onClick={() => setIsMenuOpen(false)}>仕組み</a>
              <a href="#curriculum" className="text-gray-600 hover:text-gray-900" onClick={() => setIsMenuOpen(false)}>カリキュラム</a>
              <a href="#pricing" className="text-gray-600 hover:text-gray-900" onClick={() => setIsMenuOpen(false)}>料金</a>
              <a href="#faq" className="text-gray-600 hover:text-gray-900" onClick={() => setIsMenuOpen(false)}>FAQ</a>
              <a href="#contact" className="btn btn-primary text-sm py-2 px-4 mt-2 text-center">資料請求（無料）</a>
            </nav>
          </div>
        )}

        {/* Mobile Sticky CTA */}
        <div className={`fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-gray-200 p-3 shadow-lg md:hidden transition-transform duration-300 ${showStickyCta ? 'translate-y-0' : 'translate-y-full'}`}>
          <a href="#contact" className="btn btn-primary w-full text-center text-sm py-2">
            資料請求（無料）
          </a>
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-24 pb-16 md:pt-32 md:pb-24 bg-gradient-to-b from-blue-50 to-white">
        <div className="container">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Star className="w-4 h-4 fill-current" />
              <span>学習塾法人向け 新サービス</span>
            </div>
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              生成AIを「ズル」にしない。<br />
              <span className="text-blue-600">学習効率を上げる「使い方の型」</span>を、塾で。
            </h1>
            <p className="text-lg md:text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
              授業不要・8週間のID課金で、教材＋課題＋小テスト＋講師マニュアルまで一式提供。
              塾が無理なくAI教育を始められます。
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <a href="#contact" className="btn btn-primary">
                資料請求（無料）
                <ArrowRight className="w-4 h-4 ml-2" />
              </a>
              <a href="#contact" className="btn btn-secondary">
                15分だけ相談する
              </a>
            </div>
            <div className="flex flex-wrap justify-center gap-4 text-sm text-gray-600">
              <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm">
                <CheckCircle2 className="w-4 h-4 text-green-600" />
                <span>5〜10名からOK</span>
              </div>
              <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm">
                <CheckCircle2 className="w-4 h-4 text-green-600" />
                <span>講師稼働が増えにくい</span>
              </div>
              <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm">
                <CheckCircle2 className="w-4 h-4 text-green-600" />
                <span>保護者説明テンプレ付き</span>
              </div>
            </div>
          </div>

          {/* UI Mockup */}
          <div className="mt-16 relative">
            <div className="bg-white rounded-2xl shadow-2xl p-6 md:p-8 max-w-3xl mx-auto border border-gray-200">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-3 h-3 rounded-full bg-red-500" />
                <div className="w-3 h-3 rounded-full bg-yellow-500" />
                <div className="w-3 h-3 rounded-full bg-green-500" />
              </div>
              <div className="space-y-4">
                <div className="bg-gray-50 rounded-lg p-4">
                  <h3 className="font-semibold mb-2 text-sm">学習計画の作成例</h3>
                  <div className="text-xs text-gray-600 space-y-1">
                    <div className="bg-white p-2 rounded border">Q: 来週の期末試験に向けて学習計画を立ててほしい。科目は数学・英語・理科。</div>
                    <div className="bg-blue-50 p-2 rounded border border-blue-200">
                      A: 1週間の学習計画を作成しました。各科目にバランスよく時間を配分し、復習時間も確保しています...
                    </div>
                  </div>
                </div>
                <div className="flex gap-2">
                  <div className="flex-1 bg-green-50 rounded-lg p-4 border border-green-200">
                    <div className="flex items-center gap-2 text-green-700 text-sm font-semibold mb-2">
                      <CheckCircle2 className="w-4 h-4" />
                      小テスト完了
                    </div>
                    <div className="text-xs text-gray-600">正答率: 85%</div>
                  </div>
                  <div className="flex-1 bg-blue-50 rounded-lg p-4 border border-blue-200">
                    <div className="flex items-center gap-2 text-blue-700 text-sm font-semibold mb-2">
                      <FileText className="w-4 h-4" />
                      課題提出中
                    </div>
                    <div className="text-xs text-gray-600">進捗: 3/4</div>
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
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              AI利用は止まらない。<br />だから「型」が必要。
            </h2>
            <p className="text-gray-600 text-lg">
              生徒はすでに生成AIを使い始めています。<br />
              禁止ではなく、正しい使い方を教える時期が来ています。
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="card">
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-4">
                <Users className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="text-lg font-semibold mb-2">生徒は使う</h3>
              <p className="text-gray-600 text-sm">
                ChatGPT等の利用は生徒側で既に進行中。塾が型を渡さないと、ただのツールで終わってしまいます。
              </p>
            </div>
            <div className="card">
              <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mb-4">
                <Clock className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="text-lg font-semibold mb-2">現場は余力がない</h3>
              <p className="text-gray-600 text-sm">
                AI教材を自作する余力が少なく、講師間のAIリテラシー差も大きく、統一教育が難しいのが現状です。
              </p>
            </div>
            <div className="card">
              <div className="w-12 h-12 bg-yellow-100 rounded-xl flex items-center justify-center mb-4">
                <AlertTriangle className="w-6 h-6 text-yellow-600" />
              </div>
              <h3 className="text-lg font-semibold mb-2">保護者不安が増える</h3>
              <p className="text-gray-600 text-sm">
                「AIで丸写しされないか？」「学力が落ちないか？」といった保護者の不安に、塾が答えられないと信頼が揺らぎます。
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Solution Section */}
      <section id="solution" className="section bg-gray-50">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              塾がやることは最小。生徒は自走。
            </h2>
            <p className="text-gray-600 text-lg">
              講師が授業をする必要はありません。生徒が自分のペースで学び、塾はサポートに徹します。
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto mb-12">
            <div className="card bg-white">
              <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                  <Users className="w-5 h-5 text-white" />
                </div>
                塾の役割
              </h3>
              <ul className="space-y-3 text-gray-600">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>生徒への販売・案内</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>ID配布（名簿提出/ID連携）</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>提出状況の確認</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>一次問い合わせ対応</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>改善フィードバックの提供</span>
                </li>
              </ul>
            </div>

            <div className="card bg-white">
              <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                <div className="w-8 h-8 bg-green-600 rounded-lg flex items-center justify-center">
                  <BookOpen className="w-5 h-5 text-white" />
                </div>
                提供者の役割
              </h3>
              <ul className="space-y-3 text-gray-600">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>ID発行・停止管理</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>教材/課題の維持・更新</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>塾からの問い合わせ対応</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>LMSシステム運用</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Student Flow */}
          <div className="max-w-4xl mx-auto">
            <h3 className="text-xl font-bold text-center mb-8">生徒の学習フロー</h3>
            <div className="bg-white rounded-2xl p-8 shadow-sm">
              <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                <div className="flex-1 text-center">
                  <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-2">
                    <span className="text-2xl font-bold text-blue-600">1</span>
                  </div>
                  <p className="font-semibold">ID付与</p>
                </div>
                <ArrowRight className="w-8 h-8 text-gray-400 hidden md:block" />
                <div className="flex-1 text-center">
                  <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-2">
                    <span className="text-2xl font-bold text-blue-600">2</span>
                  </div>
                  <p className="font-semibold">教材閲覧</p>
                </div>
                <ArrowRight className="w-8 h-8 text-gray-400 hidden md:block" />
                <div className="flex-1 text-center">
                  <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-2">
                    <span className="text-2xl font-bold text-blue-600">3</span>
                  </div>
                  <p className="font-semibold">課題提出</p>
                </div>
                <ArrowRight className="w-8 h-8 text-gray-400 hidden md:block" />
                <div className="flex-1 text-center">
                  <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-2">
                    <span className="text-2xl font-bold text-blue-600">4</span>
                  </div>
                  <p className="font-semibold">小テスト</p>
                </div>
                <ArrowRight className="w-8 h-8 text-gray-400 hidden md:block" />
                <div className="flex-1 text-center">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-2">
                    <span className="text-2xl font-bold text-green-600">5</span>
                  </div>
                  <p className="font-semibold">修了</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Deliverables Section */}
      <section id="deliverables" className="section bg-white">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              教材一式＋運用に必要なものまで、最初から揃っています
            </h2>
            <p className="text-gray-600 text-lg">
              教材だけでなく、講師が運用するためのツールもすべて提供します。
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            <div className="card">
              <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center mb-4">
                <Video className="w-6 h-6 text-purple-600" />
              </div>
              <h3 className="text-lg font-semibold mb-2">教材（動画/テキスト）</h3>
              <p className="text-gray-600 text-sm mb-4">
                各章の解説動画とテキスト。生徒が自分のペースで学べる形式です。
              </p>
              <p className="text-xs text-green-600 font-medium">自走学習が可能に</p>
            </div>

            <div className="card">
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-4">
                <FileText className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="text-lg font-semibold mb-2">課題（提出）</h3>
              <p className="text-gray-600 text-sm mb-4">
                理解度を確認するための実践課題。LMSで管理・提出できます。
              </p>
              <p className="text-xs text-green-600 font-medium">学習成果が見える化</p>
            </div>

            <div className="card">
              <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mb-4">
                <CheckCircle2 className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="text-lg font-semibold mb-2">小テスト（自動採点）</h3>
              <p className="text-gray-600 text-sm mb-4">
                理解チェック用の確認テスト。自動採点で生徒も講師も負担軽減。
              </p>
              <p className="text-xs text-green-600 font-medium">運用負荷を最小化</p>
            </div>

            <div className="card">
              <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center mb-4">
                <BookOpen className="w-6 h-6 text-orange-600" />
              </div>
              <h3 className="text-lg font-semibold mb-2">講師向け簡易マニュアル</h3>
              <p className="text-gray-600 text-sm mb-4">
                5〜10ページの手引き。ID配布から一次対応まで、塾の役割を明確化。
              </p>
              <p className="text-xs text-green-600 font-medium">誰でも運用開始可能</p>
            </div>

            <div className="card">
              <div className="w-12 h-12 bg-pink-100 rounded-xl flex items-center justify-center mb-4">
                <Shield className="w-6 h-6 text-pink-600" />
              </div>
              <h3 className="text-lg font-semibold mb-2">保護者同意テンプレ</h3>
              <p className="text-gray-600 text-sm mb-4">
                外部AI利用の注意事項、個人情報保護、免責事項などを網羅。
              </p>
              <p className="text-xs text-green-600 font-medium">保護者の安心を担保</p>
            </div>

            <div className="card">
              <div className="w-12 h-12 bg-cyan-100 rounded-xl flex items-center justify-center mb-4">
                <MessageSquare className="w-6 h-6 text-cyan-600" />
              </div>
              <h3 className="text-lg font-semibold mb-2">進行テンプレート</h3>
              <p className="text-gray-600 text-sm mb-4">
                2週間・4週間・6週間・8週間モデルの進行計画を提供。
              </p>
              <p className="text-xs text-green-600 font-medium">柔軟な運用が可能</p>
            </div>
          </div>
        </div>
      </section>

      {/* Curriculum Section */}
      <section id="curriculum" className="section bg-gray-50">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              カリキュラム概要
            </h2>
            <p className="text-gray-600 text-lg">
              中学生版・高校生版それぞれに最適化された内容を提供します。
            </p>
          </div>

          {/* Tabs */}
          <div className="max-w-4xl mx-auto">
            <div className="flex gap-2 mb-8">
              <button
                onClick={() => setActiveTab('middle')}
                className={`flex-1 py-3 px-6 rounded-lg font-semibold transition-all ${
                  activeTab === 'middle'
                    ? 'bg-blue-600 text-white shadow-lg'
                    : 'bg-white text-gray-600 hover:bg-gray-100'
                }`}
              >
                中学生版（8章）
              </button>
              <button
                onClick={() => setActiveTab('high')}
                className={`flex-1 py-3 px-6 rounded-lg font-semibold transition-all ${
                  activeTab === 'high'
                    ? 'bg-blue-600 text-white shadow-lg'
                    : 'bg-white text-gray-600 hover:bg-gray-100'
                }`}
              >
                高校生版（9章）
              </button>
            </div>

            {/* Middle School Content */}
            <div className={activeTab === 'middle' ? 'block' : 'hidden'}>
              <div className="grid md:grid-cols-2 gap-4">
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
                  <div key={index} className="card">
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                        <span className="text-blue-600 font-bold text-sm">{index + 1}</span>
                      </div>
                      <div>
                        <h4 className="font-semibold mb-1">{item.title}</h4>
                        <p className="text-sm text-gray-600">{item.desc}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* High School Content */}
            <div className={activeTab === 'high' ? 'block' : 'hidden'}>
              <div className="grid md:grid-cols-2 gap-4">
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
                  <div key={index} className="card">
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                        <span className="text-green-600 font-bold text-sm">{index + 1}</span>
                      </div>
                      <div>
                        <h4 className="font-semibold mb-1">{item.title}</h4>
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
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              明確な料金体系
            </h2>
            <p className="text-gray-600 text-lg">
              従量課金なので、小規模塾でも導入しやすい設計です。
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 gap-8 mb-12">
              {/* Middle School Pricing */}
              <div className="card border-2 border-blue-200 relative overflow-hidden">
                <div className="absolute top-0 left-0 right-0 bg-blue-600 text-white text-sm font-semibold py-2 text-center">
                  中学生版
                </div>
                <div className="pt-8 pb-4 text-center">
                  <div className="text-5xl font-bold text-blue-600 mb-2">
                    6,000<span className="text-2xl text-gray-600">円</span>
                  </div>
                  <p className="text-gray-600">/ ID</p>
                </div>
                <div className="border-t border-gray-200 pt-4 mb-4">
                  <p className="text-sm text-gray-600 text-center">
                    有効期間：8週間
                  </p>
                </div>
                <ul className="space-y-3 mb-6 text-sm">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-green-600" />
                    <span>8章のカリキュラム</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-green-600" />
                    <span>動画・テキスト教材</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-green-600" />
                    <span>課題・小テスト付き</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-green-600" />
                    <span>講師マニュアル・同意テンプレ</span>
                  </li>
                </ul>
                <a href="#contact" className="btn btn-primary w-full">
                  資料請求（無料）
                </a>
              </div>

              {/* High School Pricing */}
              <div className="card border-2 border-green-200 relative overflow-hidden">
                <div className="absolute top-0 left-0 right-0 bg-green-600 text-white text-sm font-semibold py-2 text-center">
                  高校生版
                </div>
                <div className="pt-8 pb-4 text-center">
                  <div className="text-5xl font-bold text-green-600 mb-2">
                    7,000<span className="text-2xl text-gray-600">円</span>
                  </div>
                  <p className="text-gray-600">/ ID</p>
                </div>
                <div className="border-t border-gray-200 pt-4 mb-4">
                  <p className="text-sm text-gray-600 text-center">
                    有効期間：8週間
                  </p>
                </div>
                <ul className="space-y-3 mb-6 text-sm">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-green-600" />
                    <span>9章のカリキュラム</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-green-600" />
                    <span>動画・テキスト教材</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-green-600" />
                    <span>課題・小テスト付き</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-green-600" />
                    <span>講師マニュアル・同意テンプレ</span>
                  </li>
                </ul>
                <a href="#contact" className="btn btn-primary w-full">
                  資料請求（無料）
                </a>
              </div>
            </div>

            {/* Additional Info */}
            <div className="bg-gray-50 rounded-xl p-6 max-w-3xl mx-auto">
              <div className="grid md:grid-cols-3 gap-6 text-sm">
                <div>
                  <h4 className="font-semibold mb-2 flex items-center gap-2">
                    <DollarSign className="w-4 h-4" />
                    請求方法
                  </h4>
                  <p className="text-gray-600">月末締め、翌月請求</p>
                </div>
                <div>
                  <h4 className="font-semibold mb-2 flex items-center gap-2">
                    <Clock className="w-4 h-4" />
                    再受講
                  </h4>
                  <p className="text-gray-600">再発行＝再課金</p>
                </div>
                <div>
                  <h4 className="font-semibold mb-2 flex items-center gap-2">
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
      <section id="economics" className="section bg-gray-50">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              塾の利益が残る設計（人数別の例）
            </h2>
            <p className="text-gray-600 text-lg">
              小規模から黒字になる設計です。価格は塾の裁量で決定できます。
            </p>
          </div>

          <div className="max-w-5xl mx-auto space-y-8">
            {/* Middle School Table */}
            <div className="card">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold flex items-center gap-2">
                  <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                    <span className="text-white font-bold text-sm">中</span>
                  </div>
                  中学生版の利益シミュレーション
                </h3>
                <span className="text-sm text-gray-600">塾への単価：6,000円 / ID</span>
              </div>

              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h4 className="font-semibold mb-3 text-blue-600">売価 10,000円の場合</h4>
                  <p className="text-sm text-gray-600 mb-4">利益/人 = (10,000 - 6,000) - 500 = 3,500円</p>
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr>
                          <th>人数</th>
                          <th>塾利益</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>5人</td>
                          <td className="text-green-600 font-semibold">12,500円</td>
                        </tr>
                        <tr>
                          <td>10人</td>
                          <td className="text-green-600 font-semibold">30,000円</td>
                        </tr>
                        <tr>
                          <td>20人</td>
                          <td className="text-green-600 font-semibold">65,000円</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold mb-3 text-green-600">売価 18,000円の場合</h4>
                  <p className="text-sm text-gray-600 mb-4">利益/人 = (18,000 - 6,000) - 500 = 11,500円</p>
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr>
                          <th>人数</th>
                          <th>塾利益</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>5人</td>
                          <td className="text-green-600 font-semibold">52,500円</td>
                        </tr>
                        <tr>
                          <td>10人</td>
                          <td className="text-green-600 font-semibold">110,000円</td>
                        </tr>
                        <tr>
                          <td>20人</td>
                          <td className="text-green-600 font-semibold">225,000円</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>

            {/* High School Table */}
            <div className="card">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold flex items-center gap-2">
                  <div className="w-8 h-8 bg-green-600 rounded-lg flex items-center justify-center">
                    <span className="text-white font-bold text-sm">高</span>
                  </div>
                  高校生版の利益シミュレーション
                </h3>
                <span className="text-sm text-gray-600">塾への単価：7,000円 / ID</span>
              </div>

              <div>
                <h4 className="font-semibold mb-3 text-green-600">売価 12,000円の場合（推奨価格帯）</h4>
                <p className="text-sm text-gray-600 mb-4">利益/人 = (12,000 - 7,000) - 500 = 4,500円</p>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr>
                        <th>人数</th>
                        <th>塾利益</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>5人</td>
                        <td className="text-green-600 font-semibold">17,500円</td>
                      </tr>
                      <tr>
                        <td>10人</td>
                        <td className="text-green-600 font-semibold">40,000円</td>
                      </tr>
                      <tr>
                        <td>20人</td>
                        <td className="text-green-600 font-semibold">85,000円</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p className="text-xs text-gray-500 mt-4">
                  ※ 運用コスト：固定5,000円 + 500円/人（授業なし想定）
                </p>
              </div>
            </div>

            {/* CTA */}
            <div className="text-center">
              <a href="#contact" className="btn btn-primary inline-flex">
                資料請求（無料）
                <ArrowRight className="w-4 h-4 ml-2" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section id="trust" className="section bg-white">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              リスクと対策
            </h2>
            <p className="text-gray-600 text-lg">
              導入を迷う理由に対し、具体的な対策を用意しています。
            </p>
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
              <div key={index} className="card">
                <button
                  onClick={() => toggleAccordion(index)}
                  className="w-full flex items-center justify-between text-left"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <item.icon className="w-5 h-5 text-blue-600" />
                    </div>
                    <span className="font-semibold">{item.question}</span>
                  </div>
                  <ChevronDown
                    className={`w-5 h-5 text-gray-400 transition-transform ${
                      openAccordion === index ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                <div
                  className={`accordion-content ${openAccordion === index ? 'open' : ''}`}
                >
                  <div className="pt-4 pl-13 text-gray-600">
                    {item.answer}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LMS Requirements Section */}
      <section id="lms" className="section bg-gray-50">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-yellow-100 text-yellow-800 px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Info className="w-4 h-4" />
              <span>LMSは未選定ですが要件は固定です</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              LMSの必須要件
            </h2>
            <p className="text-gray-600 text-lg">
              LMS候補を比較・選定中ですが、要件は確定しています。
            </p>
          </div>

          <div className="max-w-3xl mx-auto">
            <div className="card mb-8">
              <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                <CheckCircle2 className="w-6 h-6 text-green-600" />
                必須要件
              </h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>法人別に受講者（ID）管理ができる</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>IDの期限（8週間）でアクセス制御できる</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>小テスト/課題提出（フォーム/テスト）が実装可能</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>CSVでの一括登録/一括発行ができる</span>
                </li>
              </ul>
            </div>

            <div className="card bg-blue-50 border-blue-200">
              <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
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
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              導入ステップ
            </h2>
            <p className="text-gray-600 text-lg">
              3つのステップでスムーズに始められます。
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="space-y-8">
              <div className="flex gap-6">
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 bg-blue-600 rounded-xl flex items-center justify-center">
                    <span className="text-2xl font-bold text-white">1</span>
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold mb-2">相談／要件確認</h3>
                  <p className="text-gray-600">
                    お気軽にご相談ください。塾の規模やニーズに合わせて最適なプランをご提案します。
                  </p>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 bg-blue-600 rounded-xl flex items-center justify-center">
                    <span className="text-2xl font-bold text-white">2</span>
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold mb-2">契約（法人）・ID運用確認</h3>
                  <p className="text-gray-600">
                    法人単位で契約を結びます。ID運用の方法やスケジュールを確認します。
                  </p>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 bg-green-600 rounded-xl flex items-center justify-center">
                    <span className="text-2xl font-bold text-white">3</span>
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold mb-2">配布開始</h3>
                  <p className="text-gray-600">
                    最短〇日で生徒へのID配布を開始できます。講師マニュアル付きですぐに運用開始可能です。
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="section bg-gray-50">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              よくある質問
            </h2>
            <p className="text-gray-600 text-lg">
              よくいただく質問にお答えします。
            </p>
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
              <div key={index} className="card">
                <button
                  onClick={() => toggleAccordion(index + 100)}
                  className="w-full flex items-center justify-between text-left"
                >
                  <span className="font-semibold pr-4">{item.question}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-gray-400 transition-transform flex-shrink-0 ${
                      openAccordion === index + 100 ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                <div
                  className={`accordion-content ${openAccordion === index + 100 ? 'open' : ''}`}
                >
                  <div className="pt-4 text-gray-600">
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
            <div className="card border-2 border-blue-200 p-8 md:p-12">
              <div className="text-center mb-8">
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                  まずは資料で全体像を確認
                </h2>
                <p className="text-gray-600 text-lg">
                  15分だけ相談する
                </p>
                <p className="text-sm text-gray-500 mt-2">
                  営業電話しません。お気軽にご連絡ください。
                </p>
              </div>

              <form className="space-y-6">
                <div>
                  <label htmlFor="cramSchoolName" className="block text-sm font-semibold mb-2">
                    塾名（法人名）<span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    id="cramSchoolName"
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                    placeholder="例：〇〇進学塾"
                  />
                </div>

                <div>
                  <label htmlFor="personName" className="block text-sm font-semibold mb-2">
                    担当者名<span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    id="personName"
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                    placeholder="例：山田 太郎"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-semibold mb-2">
                    メールアドレス<span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    id="email"
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                    placeholder="例：example@cramschool.com"
                  />
                </div>

                <div>
                  <label htmlFor="position" className="block text-sm font-semibold mb-2">
                    役職（任意）
                  </label>
                  <input
                    type="text"
                    id="position"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                    placeholder="例：塾長／教務責任者"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-semibold mb-2">
                    相談内容（任意）
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                    placeholder="お問い合わせ内容をご記入ください"
                  />
                </div>

                <button
                  type="submit"
                  className="btn btn-primary w-full text-lg"
                >
                  資料請求（無料）
                  <ArrowRight className="w-4 h-4 ml-2" />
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
      <section className="section bg-gradient-to-b from-blue-50 to-white">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              AI教育を塾の新しい価値に
            </h2>
            <p className="text-gray-600 text-lg mb-8">
              生成AIを「ズル」ではなく「学習効率を上げる相棒」として。<br />
              正しい使い方の型を塾が提供できる時代を。
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="#contact" className="btn btn-primary">
                資料請求（無料）
                <ArrowRight className="w-4 h-4 ml-2" />
              </a>
              <a href="#contact" className="btn btn-secondary">
                15分だけ相談する
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="text-lg font-bold mb-4">AI学習の型</h3>
              <p className="text-gray-400 text-sm">
                生成AIを「ズル」にしない。学習効率を上げる「使い方の型」を、塾で。
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">サービス</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#solution" className="hover:text-white">サービス概要</a></li>
                <li><a href="#curriculum" className="hover:text-white">カリキュラム</a></li>
                <li><a href="#pricing" className="hover:text-white">料金プラン</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">お問い合わせ</h4>
              <ul className="space-y-2 text-sm text-gray-400">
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
          </div>
          <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-gray-400">
              © 2026 AI学習の型 All rights reserved.
            </p>
            <div className="flex gap-6 text-sm text-gray-400">
              <Link href="/privacy" className="hover:text-white">プライバシーポリシー</Link>
              <Link href="/legal" className="hover:text-white">特定商取引法に基づく表記</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
