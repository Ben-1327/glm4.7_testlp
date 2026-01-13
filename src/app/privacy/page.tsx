import type { Metadata } from "next";
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export const metadata: Metadata = {
  title: "プライバシーポリシー | AI学習の型",
  description: "AI学習の型のプライバシーポリシーについてご説明いたします。",
};

export default function PrivacyPolicy() {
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
              <h1 className="text-3xl font-bold mb-8">プライバシーポリシー</h1>

              <p className="text-sm text-gray-600 mb-8">
                最終更新日：2026年1月13日
              </p>

              <div className="space-y-8 text-gray-700">
                <section>
                  <h2 className="text-xl font-bold mb-4">1. 個人情報の取得について</h2>
                  <p className="mb-4">
                    当サービスは、お問い合わせの際に以下の個人情報を取得いたします。
                  </p>
                  <ul className="list-disc list-inside space-y-2">
                    <li>塾名（法人名）</li>
                    <li>担当者名</li>
                    <li>メールアドレス</li>
                    <li>役職（任意）</li>
                    <li>相談内容（任意）</li>
                  </ul>
                </section>

                <section>
                  <h2 className="text-xl font-bold mb-4">2. 個人情報の利用目的</h2>
                  <p className="mb-4">
                    取得した個人情報は、以下の目的でのみ利用いたします。
                  </p>
                  <ul className="list-disc list-inside space-y-2">
                    <li>お問い合わせへの回答・資料の送付</li>
                    <li>ご相談への対応</li>
                    <li>サービスの改善・分析</li>
                    <li>法規制に基づく対応</li>
                  </ul>
                </section>

                <section>
                  <h2 className="text-xl font-bold mb-4">3. 個人情報の第三者提供</h2>
                  <p>
                    当サービスは、ご本人の同意がある場合、または法令に基づく場合を除き、
                    第三者に個人情報を提供いたしません。
                  </p>
                </section>

                <section>
                  <h2 className="text-xl font-bold mb-4">4. 個人情報の安全管理</h2>
                  <p className="mb-4">
                    当サービスは、個人情報の漏洩、滅失、き損等を防止するため、
                    必要かつ適切な安全対策を講じます。
                  </p>
                  <ul className="list-disc list-inside space-y-2">
                    <li>アクセス権限の管理</li>
                    <li>データの暗号化</li>
                    <li>セキュリティ対策の定期的な見直し</li>
                  </ul>
                </section>

                <section>
                  <h2 className="text-xl font-bold mb-4">5. 個人情報の開示等の請求</h2>
                  <p className="mb-4">
                    ご本人から個人情報の開示、訂正、追加、削除、利用停止等の請求があった場合、
                    合理的な期間内に対応いたします。
                  </p>
                  <p>
                    詳細は、お問い合わせフォームよりご連絡ください。
                  </p>
                </section>

                <section>
                  <h2 className="text-xl font-bold mb-4">6. プライバシーポリシーの変更</h2>
                  <p className="mb-4">
                    当サービスは、本ポリシーの内容を適宜見直し、改善いたします。
                  </p>
                  <p>
                    変更した場合、本ページに更新日を記載し、お知らせいたします。
                  </p>
                </section>

                <section>
                  <h2 className="text-xl font-bold mb-4">7. お問い合わせ</h2>
                  <p className="mb-4">
                    本ポリシーに関するお問い合わせは、以下の連絡先までご連絡ください。
                  </p>
                  <ul className="list-none space-y-2">
                    <li>メール：info@example.com</li>
                    <li>電話：03-XXXX-XXXX</li>
                  </ul>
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
