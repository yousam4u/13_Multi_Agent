/** Dashboard 카드 8개 + 빠른 실행 8개 (PRD §5, D-07). 데이터 연결은 Phase 1~3. */
const cards = [
  "이번 달 강의", "예정 강의", "이번 주 방과후 수업", "신규 문의",
  "SNS 예약", "Agent 실행", "Wiki 문서", "최근 콘텐츠",
];
const quickActions = [
  "+ 강의 등록", "+ 자격사항 등록", "+ 콘텐츠 작성", "+ SNS 작성",
  "+ Wiki 작성", "+ Agent 실행", "AfterSchool Engine 열기", "YouRecall 열기",
];

export default function AdminDashboardPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <p className="mt-1 text-sm text-muted">
          Phase 0 골격입니다. 인증은 Phase 1, 데이터 연결은 Phase 3부터 채워집니다.
        </p>
      </div>
      <section aria-labelledby="quick">
        <h2 id="quick" className="text-sm font-semibold text-muted">빠른 실행</h2>
        <div className="mt-2 flex flex-wrap gap-2">
          {quickActions.map((a) => (
            <button key={a} type="button" disabled className="rounded-md border border-border px-3 py-1.5 text-sm disabled:opacity-60">
              {a}
            </button>
          ))}
        </div>
      </section>
      <section aria-labelledby="cards" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <h2 id="cards" className="sr-only">요약 카드</h2>
        {cards.map((c) => (
          <div key={c} className="rounded-lg border border-border p-4">
            <p className="text-xs text-muted">{c}</p>
            <p className="mt-2 text-2xl font-bold">—</p>
          </div>
        ))}
      </section>
    </div>
  );
}
