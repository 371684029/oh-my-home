import React from 'react';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import {
  CONTRAST_CHOICES,
  ENGINEERING_BETS,
  EvidenceTarget,
} from '../data/projects';

interface EngineeringStanceProps {
  onJumpToEvidence: (target: EvidenceTarget) => void;
}

export const EngineeringStance: React.FC<EngineeringStanceProps> = ({
  onJumpToEvidence,
}) => {
  return (
    <section
      id="stance"
      className="mx-auto max-w-[1200px] scroll-mt-20 border-t border-[var(--border-hairline)] px-6 py-14 md:px-10 md:py-18"
    >
      <div className="mb-10 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div className="space-y-2">
          <p className="text-xs font-medium text-[var(--text-muted)]">
            认知与取舍 · 一眼看懂不同
          </p>
          <h2 className="text-balance text-2xl font-semibold tracking-tight text-[var(--text-ink)] md:text-3xl">
            我不写形容词自夸，只把「拒绝了什么」摊开给你看
          </h2>
        </div>
        <p className="max-w-[36ch] text-balance text-xs leading-relaxed text-[var(--text-secondary)] md:text-right">
          每一条选择都直连首屏实拍帧或档案条款，点一下即落到证据现场。
        </p>
      </div>

      {/* Block A: Minimal hairline contrast ledger (Common Practice vs My Choice) */}
      <div className="border-t border-[var(--border-strong)]/60">
        <div className="hidden grid-cols-[1fr_1.15fr_auto] items-center gap-6 border-b border-[var(--border-hairline)] py-3 text-[11px] font-medium text-[var(--text-muted)] md:grid">
          <span>常见做法</span>
          <span>我的选择与依据</span>
          <span className="text-right">验证现场</span>
        </div>

        <ul className="divide-y divide-[var(--border-hairline)]">
          {CONTRAST_CHOICES.map((item) => (
            <li
              key={item.id}
              className="grid grid-cols-1 gap-3 py-5 md:grid-cols-[1fr_1.15fr_auto] md:items-center md:gap-6"
            >
              <div className="text-sm text-[var(--text-muted)]">
                <span className="mr-2 text-[11px] font-medium text-[var(--text-muted)] md:hidden">
                  常见：
                </span>
                <span>{item.common}</span>
              </div>

              <div className="space-y-1">
                <div className="text-sm font-semibold text-[var(--text-ink)] md:text-[15px]">
                  <span className="mr-2 text-[11px] font-medium text-[var(--accent)] md:hidden">
                    选择：
                  </span>
                  <span>{item.chosen}</span>
                </div>
                <div className="font-mono text-[11px] text-[var(--text-secondary)]">
                  {item.proofFact}
                </div>
              </div>

              <div className="md:text-right">
                <button
                  type="button"
                  onClick={() => onJumpToEvidence(item.target)}
                  className="inline-flex cursor-pointer items-center gap-1 text-xs font-medium text-[var(--accent)] underline decoration-[var(--border-hairline)] underline-offset-4 transition-colors hover:decoration-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] whitespace-nowrap"
                >
                  <span>{item.target.label}</span>
                  {item.target.kind === 'frame' ? (
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
                  ) : (
                    <ArrowDownRight className="h-3.5 w-3.5 shrink-0" />
                  )}
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>

      {/* Block B: Four Balanced Refusal Bets (2 oh-my-cursor + 2 oh-my-decode-vue) */}
      <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-x-12 md:gap-y-10">
        {ENGINEERING_BETS.map((bet) => (
          <div
            key={bet.id}
            className="flex flex-col justify-between gap-4 border-t border-[var(--border-strong)]/60 pt-5"
          >
            <div className="space-y-2">
              <div className="font-mono text-xs font-medium text-[var(--text-muted)] tabular-nums">
                {bet.index}.
              </div>
              <h3 className="text-base font-semibold tracking-tight text-[var(--text-ink)] md:text-[17px]">
                {bet.refusal}
              </h3>
              <p className="text-xs leading-relaxed text-[var(--text-secondary)] md:text-[13px]">
                {bet.why}
              </p>
            </div>

            <div className="flex items-center justify-between gap-3 border-t border-[var(--border-hairline)] pt-3 text-xs">
              <span className="truncate font-mono text-[11px] text-[var(--text-muted)]">
                {bet.fact}
              </span>
              <button
                type="button"
                onClick={() => onJumpToEvidence(bet.target)}
                className="inline-flex cursor-pointer items-center gap-1 font-medium text-[var(--accent)] transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] whitespace-nowrap shrink-0"
              >
                <span>{bet.target.label}</span>
                {bet.target.kind === 'frame' ? (
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
                ) : (
                  <ArrowDownRight className="h-3.5 w-3.5 shrink-0" />
                )}
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
