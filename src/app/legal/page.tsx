import type { Metadata } from "next";
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export const metadata: Metadata = {
  title: "特定商取引法に基づく表記 | AI学習の型",
  description: "AI学習の型の特定商取引法に基づく表記についてご説明いたします。",
};

export default function CommercialTransactions() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="container flex items-center justify-between h-16">
          <Link href="/" className="text-xl font-bold text-gray-900">AI学習の型</Link>
          <Link
            href="/"
            className="flex items-center gap-2 text-sm text-gray-600 hover:text-gray-900"
          >
            <ArrowLeft className="w-4 h-4" />
            トップに戻る
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <main className="section">
        <div className="container">
          <div className="max-w-3xl mx-auto">
            <div className="card">
              <h1 className="text-3xl font-bold mb-8">特定商取引法に基づく表記</h1>

              <div className="space-y-8">
                <section className="grid md:grid-cols-3 gap-4 items-start">
                  <h2 className="font-semibold text-gray-900">販売業者名</h2>
                  <div className="md:col-span-2 text-gray-700">
                    AI学習の型
                  </div>
                </section>

                <section className="grid md:grid-cols-3 gap-4 items-start">
                  <h2 className="font-semibold text-gray-900">運営責任者</h2>
                  <div className="md:col-span-2 text-gray-700">
                    代表者氏名
                  </div>
                </section>

                <section className="grid md:grid-cols-3 gap-4 items-start">
                  <h2 className="font-semibold text-gray-900">所在地</h2>
                  <div className="md:col-span-2 text-gray-700">
                    〒XXX-XXXX
                    <br />
                    東京都〇〇区〇〇1-2-3
                  </div>
                </section>

                <section className="grid md:grid-cols-3 gap-4 items-start">
                  <h2 className="font-semibold text-gray-900">連絡先</h2>
                  <div className="md:col-span-2 text-gray-700">
                    <p className="mb-2">メール：info@example.com</p>
                    <p>電話：03-XXXX-XXXX</p>
                    <p className="text-sm text-gray-500 mt-2">
                      ※お問い合わせは、お問い合わせフォームよりご連絡ください。
                    </p>
                  </div>
                </section>

                <section className="grid md:grid-cols-3 gap-4 items-start">
                  <h2 className="font-semibold text-gray-900">販売価格</h2>
                  <div className="md:col-span-2 text-gray-700">
                    <p className="mb-2">各プランページに記載の価格</p>
                    <ul className="list-disc list-inside space-y-2">
                      <li>中学生版：6,000円 / ID（8週間）</li>
                      <li>高校生版：7,000円 / ID（8週間）</li>
                    </ul>
                  </div>
                </section>

                <section className="grid md:grid-cols-3 gap-4 items-start">
                  <h2 className="font-semibold text-gray-900">代金の支払時期・方法</h2>
                  <div className="md:col-span-2 text-gray-700">
                    <p className="mb-2">
                      月末締め、翌月請求
                    </p>
                    <p>
                      お支払い方法：銀行振込（請求書を郵送いたします）
                    </p>
                  </div>
                </section>

                <section className="grid md:grid-cols-3 gap-4 items-start">
                  <h2 className="font-semibold text-gray-900">商品の引き渡し時期</h2>
                  <div className="md:col-span-2 text-gray-700">
                    <p className="mb-2">
                      契約後、最短〇日以内にIDを発行いたします。
                    </p>
                    <p className="text-sm text-gray-500">
                      ※ただし、契約内容の確認やLMSの設定等により、お時間をいただく場合がございます。
                    </p>
                  </div>
                </section>

                <section className="grid md:grid-cols-3 gap-4 items-start">
                  <h2 className="font-semibold text-gray-900">商品の引き渡し方法</h2>
                  <div className="md:col-span-2 text-gray-700">
                    <p>
                      LMS（学習管理システム）を通じてIDをお送りいたします。
                    </p>
                  </div>
                </section>

                <section className="grid md:grid-cols-3 gap-4 items-start">
                  <h2 className="font-semibold text-gray-900">返品・キャンセルについて</h2>
                  <div className="md:col-span-2 text-gray-700">
                    <p className="mb-4">
                      原則として、商品の特性上、返品・キャンセルはお受けできません。
                    </p>
                    <p className="text-sm text-gray-500">
                      ※ただし、特別な事情がある場合は、ご相談に応じます。
                    </p>
                  </div>
                </section>

                <section className="grid md:grid-cols-3 gap-4 items-start">
                  <h2 className="font-semibold text-gray-900">動作環境</h2>
                  <div className="md:col-span-2 text-gray-700">
                    <p className="mb-2">インターネット接続環境が必要です。</p>
                    <p className="text-sm text-gray-500">
                      ※推奨ブラウザ：Google Chrome、Safari、Firefox、Edge（最新版）
                    </p>
                  </div>
                </section>

                <section className="grid md:grid-cols-3 gap-4 items-start">
                  <h2 className="font-semibold text-gray-900">有効期限</h2>
                  <div className="md:col-span-2 text-gray-700">
                    <p>
                      IDの有効期間は発行日から8週間です。
                    </p>
                    <p className="text-sm text-gray-500 mt-2">
                      ※再受講には再発行が必要です（再課金されます）。
                    </p>
                  </div>
                </section>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8">
        <div className="container">
          <div className="text-center text-sm text-gray-400">
            <p>© 2026 AI学習の型 All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
