export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-rose-50 via-orange-50 to-white px-6 py-12 text-slate-900">
      <section className="mx-auto flex min-h-[calc(100vh-6rem)] max-w-5xl flex-col items-center justify-center text-center">
        <p className="mb-4 rounded-full bg-white/80 px-4 py-2 text-sm font-medium text-rose-700 shadow-sm ring-1 ring-rose-100">
          復縁に悩むあなたへ
        </p>
        <h1 className="max-w-3xl text-4xl font-bold tracking-tight text-slate-950 sm:text-6xl">
          もう一度つながる可能性を、無料診断で見つめてみませんか？
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
          fukuen-uranai は、復縁に向けた気持ちを整理するための占いサービスです。
          まずはMVPとして、トップページと無料診断への導線だけを用意しています。
        </p>
        <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row">
          <a
            href="#free-diagnosis"
            className="rounded-full bg-rose-600 px-8 py-4 text-base font-semibold text-white shadow-lg shadow-rose-200 transition hover:bg-rose-700 focus:outline-none focus:ring-4 focus:ring-rose-200"
          >
            無料診断をはじめる
          </a>
          <span className="text-sm text-slate-500">
            API・Supabase連携は今後実装予定です
          </span>
        </div>
      </section>

      <section
        id="free-diagnosis"
        className="mx-auto mb-12 max-w-3xl rounded-3xl bg-white p-8 shadow-xl shadow-rose-100 ring-1 ring-rose-100"
      >
        <h2 className="text-2xl font-bold text-slate-950">無料診断</h2>
        <p className="mt-4 leading-7 text-slate-600">
          現在はデプロイ確認用のプレースホルダーです。次のステップで診断フォーム、結果表示、
          必要に応じたAPI連携を追加していきます。
        </p>
        <button
          type="button"
          disabled
          className="mt-6 rounded-full bg-slate-200 px-6 py-3 text-sm font-semibold text-slate-500"
        >
          準備中
        </button>
      </section>
    </main>
  );
}
