const features = [
  {
    title: "보고서 자동 정리",
    desc: "미팅 메모를 붙여 넣으면 보고서 형식으로 깔끔하게 정리해요.",
  },
  {
    title: "결정 사항 추출",
    desc: "미팅에서 확정된 결정 사항만 골라 한눈에 보여 줘요.",
  },
  {
    title: "후속 할 일 추출",
    desc: "누가 언제까지 무엇을 할지 후속 할 일을 뽑아 줘요.",
  },
];

const steps = [
  "미팅 메모를 붙여 넣어요.",
  "AI가 보고서 초안을 만들어요.",
  "결정 사항과 후속 할 일을 확인하고 가져가요.",
];

function CtaButton() {
  return (
    <div className="flex flex-col gap-2">
      <button
        type="button"
        disabled
        className="w-fit cursor-not-allowed rounded-[var(--radius)] bg-accent px-5 py-3 font-semibold text-on-accent opacity-90"
      >
        지금 정리 시작하기
      </button>
      <p className="text-sm text-muted">본 서비스는 곧 열려요.</p>
    </div>
  );
}

export default function Home() {
  return (
    <main className="mx-auto w-full max-w-5xl px-5 md:px-8">
      <header className="flex items-center justify-between py-6">
        <span className="font-bold">미팅노트AI</span>
      </header>

      <section className="grid gap-10 py-16 md:grid-cols-2 md:items-center md:py-24">
        <div className="flex flex-col gap-6">
          <h1 className="break-keep text-4xl font-bold leading-tight tracking-tight md:text-5xl">
            받아 적거나 녹음하던 시간, 이제 결정과 판단에 집중하세요
          </h1>
          <p className="break-keep text-base leading-relaxed text-muted">
            고객사 미팅 메모를 붙여 넣으면 AI가 보고서 형식으로 정리하고, 결정 사항과 후속 할 일을 뽑아 드려요.
          </p>
          <CtaButton />
        </div>

        <div className="rounded-[var(--radius)] border border-line bg-surface p-6">
          <p className="text-sm text-muted">미팅 메모</p>
          <p className="mt-2 break-keep text-base leading-relaxed">
            납품 일정은 다음 달 둘째 주로 확정. 단가 재협의는 김 팀장님이 이번 주 금요일까지 자료 요청.
          </p>
          <hr className="my-5 border-line" />
          <p className="text-sm text-muted">결정 사항</p>
          <p className="mt-1 break-keep font-semibold">납품 일정: 다음 달 둘째 주 확정</p>
          <p className="mt-4 text-sm text-muted">후속 할 일</p>
          <p className="mt-1 break-keep font-semibold">
            김 팀장 · 금요일까지 · 단가 재협의 자료 요청
          </p>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <h2 className="text-2xl font-bold">이런 점이 번거로웠어요</h2>
        <ul className="mt-6 grid gap-4 md:grid-cols-2">
          <li className="break-keep rounded-[var(--radius)] border border-line bg-surface p-6 leading-relaxed">
            받아 적은 메모를 나중에 워드·PPT 보고서 형식으로 다시 옮기느라 시간이 많이 들어요.
          </li>
          <li className="break-keep rounded-[var(--radius)] border border-line bg-surface p-6 leading-relaxed">
            받아 적다가 중요한 내용을 놓치기도 해요.
          </li>
        </ul>
      </section>

      <section className="py-16 md:py-24">
        <h2 className="text-2xl font-bold">핵심 기능</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {features.map((f) => (
            <div
              key={f.title}
              className="rounded-[var(--radius)] border border-line bg-surface p-6"
            >
              <h3 className="font-bold">{f.title}</h3>
              <p className="mt-2 break-keep text-base leading-relaxed text-muted">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="py-16 md:py-24">
        <h2 className="text-2xl font-bold">이렇게 쓰세요</h2>
        <ol className="mt-6 flex flex-col gap-3">
          {steps.map((s, i) => (
            <li key={s} className="break-keep border-b border-line pb-3 leading-relaxed">
              <span className="font-semibold text-accent">{i + 1}단계</span> · {s}
            </li>
          ))}
        </ol>
      </section>

      <section className="flex flex-col gap-4 py-16 md:py-24">
        <h2 className="break-keep text-2xl font-bold">
          다음 미팅부터는 결정과 판단에 집중하세요
        </h2>
        <CtaButton />
      </section>
    </main>
  );
}
