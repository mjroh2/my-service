"use client";

import { useState } from "react";

type Slide = { title: string; lines: string[] };

// Phase 1: 고정 샘플 데이터. Phase 2에서 Gemini 결과로 교체한다.
const SAMPLE: Slide[] = [
  {
    title: "미팅 개요",
    lines: ["일시: 이번 주 화요일 오후 2시", "참석자: 김 팀장(고객사), 담당 컨설턴트", "목적: 신제품 납품 일정 및 단가 협의"],
  },
  {
    title: "논의 내용",
    lines: ["신제품 납품 일정 조율", "단가 재협의 필요성 공유", "프로모션 시기와 납품 시점 맞추기"],
  },
  {
    title: "결정 사항",
    lines: ["납품 일정은 다음 달 둘째 주로 확정"],
  },
  {
    title: "후속 할 일",
    lines: ["단가 재협의 자료 요청 / 김 팀장 / 이번 주 금요일", "납품 일정 확정 메일 발송 / 담당 컨설턴트 / 내일"],
  },
];

function toText(s: Slide) {
  return `${s.title}\n${s.lines.map((l) => `- ${l}`).join("\n")}`;
}

export default function ServicePage() {
  const [memo, setMemo] = useState("");
  const [slides, setSlides] = useState<Slide[] | null>(null);
  const [copied, setCopied] = useState<string | null>(null);

  async function copy(key: string, text: string) {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(key);
      setTimeout(() => setCopied(null), 1500);
    } catch {
      setCopied(null);
    }
  }

  return (
    <main className="mx-auto w-full max-w-3xl px-5 py-10 md:px-8 md:py-16">
      <header className="mb-10 flex flex-col gap-2">
        <h1 className="break-keep text-4xl font-bold tracking-tight">미팅노트AI</h1>
        <p className="break-keep text-base leading-relaxed text-muted">
          미팅 메모를 붙여 넣으면 공통 양식의 보고서로 정리해요. 결과를 PPT에 그대로 옮겨 쓰세요.
        </p>
      </header>

      <section className="flex flex-col gap-3">
        <label htmlFor="memo" className="text-sm font-semibold">
          미팅 메모
        </label>
        <textarea
          id="memo"
          value={memo}
          onChange={(e) => setMemo(e.target.value)}
          rows={8}
          placeholder="예) 납품 일정은 다음 달 둘째 주로 확정. 단가 재협의는 김 팀장님이 이번 주 금요일까지 자료 요청."
          className="w-full resize-y rounded-[var(--radius)] border border-line bg-surface p-4 text-base leading-relaxed outline-none focus:ring-2 focus:ring-accent"
        />
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => setSlides(SAMPLE)}
            disabled={memo.trim() === ""}
            className="rounded-[var(--radius)] bg-accent px-5 py-3 font-semibold text-on-accent disabled:cursor-not-allowed disabled:opacity-50"
          >
            정리하기
          </button>
          <p className="text-sm text-muted">지금은 샘플 결과로 화면 구조만 보여 줘요. AI 연결은 다음 Phase예요.</p>
        </div>
      </section>

      <section className="mt-12">
        <div className="mb-4 flex items-center justify-between gap-3">
          <h2 className="text-2xl font-bold">보고서</h2>
          {slides && (
            <button
              type="button"
              onClick={() => copy("all", slides.map(toText).join("\n\n"))}
              className="rounded-[var(--radius)] border border-line bg-surface px-4 py-2 text-sm font-semibold"
            >
              {copied === "all" ? "복사했어요" : "전체 복사"}
            </button>
          )}
        </div>

        {!slides ? (
          <p className="rounded-[var(--radius)] border border-line bg-surface p-6 text-sm text-muted">
            아직 없어요. 위에 메모를 붙여 넣고 정리하기를 눌러 보세요.
          </p>
        ) : (
          <ol className="flex flex-col gap-4">
            {slides.map((s, i) => (
              <li key={s.title} className="rounded-[var(--radius)] border border-line bg-surface p-6">
                <div className="mb-3 flex items-center justify-between gap-3">
                  <h3 className="break-keep text-base font-bold">
                    <span className="mr-2 text-sm font-normal text-muted tabular-nums">슬라이드 {i + 1}</span>
                    {s.title}
                  </h3>
                  <button
                    type="button"
                    onClick={() => copy(s.title, toText(s))}
                    className="shrink-0 rounded-[var(--radius)] border border-line px-3 py-1.5 text-sm"
                  >
                    {copied === s.title ? "복사했어요" : "복사"}
                  </button>
                </div>
                <ul className="flex flex-col gap-1.5">
                  {s.lines.map((l) => (
                    <li key={l} className="break-keep text-base leading-relaxed">
                      {l}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        )}
      </section>
    </main>
  );
}
