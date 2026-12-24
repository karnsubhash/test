import React, { useEffect, useMemo, useState } from "react";
import TEST from "./testData";

/**
 * BPSC Test — timed mock test in BPSC CCE (Pre) format.
 *
 * Marking (as printed on the booklet):
 *   correct        +1
 *   wrong          −1/3
 *   (E) chosen      0      ("Question not attempted")
 *   left blank     −1/3
 *
 * Progress (answers, start time, submitted flag) is saved to localStorage so a
 * page refresh does not lose the attempt.
 */

const LETTERS = ["A", "B", "C", "D"];
const STORAGE_KEY = `bpsc-test-${TEST.id}-v1`;

const loadState = () => {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || null;
  } catch {
    return null;
  }
};

const fmtTime = (sec) => {
  const s = Math.max(0, Math.floor(sec));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  return `${h}:${String(m).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
};

const multiline = (text) =>
  String(text)
    .split("\n")
    .map((line, i) => (
      <React.Fragment key={i}>
        {i > 0 && <br />}
        {line}
      </React.Fragment>
    ));

export default function BpscTest() {
  const saved = loadState();
  const [answers, setAnswers] = useState(saved?.answers || {}); // qid -> "A".."E"
  const [startedAt, setStartedAt] = useState(saved?.startedAt || null);
  const [submitted, setSubmitted] = useState(saved?.submitted || false);
  const [current, setCurrent] = useState(1);
  const [now, setNow] = useState(Date.now());
  const [reviewFilter, setReviewFilter] = useState("all");

  const total = TEST.questions.length;
  const durationMs = TEST.durationMin * 60 * 1000;

  useEffect(() => {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ answers, startedAt, submitted }),
    );
  }, [answers, startedAt, submitted]);

  useEffect(() => {
    if (!startedAt || submitted) return undefined;
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, [startedAt, submitted]);

  const remaining = startedAt ? (startedAt + durationMs - now) / 1000 : TEST.durationMin * 60;

  useEffect(() => {
    if (startedAt && !submitted && remaining <= 0) setSubmitted(true);
  }, [remaining, startedAt, submitted]);

  const result = useMemo(() => {
    let correct = 0;
    let wrong = 0;
    let skippedE = 0;
    let blank = 0;
    const bySubject = {};
    for (const q of TEST.questions) {
      const a = answers[q.id];
      const subj = q.subject.split(" · ")[0];
      bySubject[subj] = bySubject[subj] || { total: 0, correct: 0, wrong: 0 };
      bySubject[subj].total += 1;
      if (!a) blank += 1;
      else if (a === "E") skippedE += 1;
      else if (a === q.ans) {
        correct += 1;
        bySubject[subj].correct += 1;
      } else {
        wrong += 1;
        bySubject[subj].wrong += 1;
      }
    }
    const score = correct - (wrong + blank) / 3;
    return { correct, wrong, skippedE, blank, score, bySubject };
  }, [answers]);

  const answeredCount = Object.values(answers).filter(Boolean).length;

  const choose = (qid, letter) => {
    if (submitted) return;
    setAnswers((prev) => ({ ...prev, [qid]: letter }));
  };

  const clear = (qid) => {
    if (submitted) return;
    setAnswers((prev) => {
      const next = { ...prev };
      delete next[qid];
      return next;
    });
  };

  const start = () => {
    setStartedAt(Date.now());
    setNow(Date.now());
  };

  const submit = () => {
    const blanks = total - answeredCount;
    const msg = blanks
      ? `${blanks} question(s) are blank — each blank costs 1/3 mark (mark E to avoid this). Submit anyway?`
      : "Submit the test?";
    if (window.confirm(msg)) setSubmitted(true);
  };

  const restart = () => {
    if (!window.confirm("Clear all answers and restart the test?")) return;
    setAnswers({});
    setStartedAt(null);
    setSubmitted(false);
    setCurrent(1);
    setReviewFilter("all");
  };

  /* ───────────── Start screen ───────────── */
  if (!startedAt) {
    return (
      <div className="bt-root">
        <style>{styles}</style>
        <div className="bt-card bt-intro">
          <h2 className="bt-title">{TEST.title}</h2>
          <p className="bt-sub">{TEST.subtitle}</p>
          <ul className="bt-rules">
            <li>Time: <b>{TEST.durationMin / 60} hours</b>. The test auto-submits when time runs out.</li>
            <li>Each question has five responses. <b>(E) = "Question not attempted"</b>.</li>
            <li>Correct: <b>+1</b>. Wrong: <b>−⅓</b>. Left blank (no circle): <b>−⅓</b>. (E): <b>0</b>.</li>
            <li>Your progress is saved in this browser, so a refresh is safe.</li>
            <li className="bt-warn">
              The answer key was prepared without an official key. Questions tagged <b>verify</b> (mostly late-2026 current affairs) should be cross-checked.
            </li>
          </ul>
          <button className="bt-btn bt-primary" onClick={start}>Start test</button>
        </div>
      </div>
    );
  }

  /* ───────────── Result + review ───────────── */
  if (submitted) {
    const list = TEST.questions.filter((q) => {
      const a = answers[q.id];
      if (reviewFilter === "wrong") return a && a !== "E" && a !== q.ans;
      if (reviewFilter === "correct") return a === q.ans;
      if (reviewFilter === "skipped") return !a || a === "E";
      if (reviewFilter === "verify") return q.verify;
      return true;
    });
    return (
      <div className="bt-root">
        <style>{styles}</style>
        <div className="bt-card">
          <div className="bt-result-head">
            <div>
              <h2 className="bt-title">Result</h2>
              <p className="bt-sub">{TEST.title}</p>
            </div>
            <button className="bt-btn" onClick={restart}>Restart test</button>
          </div>
          <div className="bt-stats">
            <div className="bt-stat"><span>Score</span><b>{result.score.toFixed(2)} / {total}</b></div>
            <div className="bt-stat ok"><span>Correct</span><b>{result.correct}</b></div>
            <div className="bt-stat bad"><span>Wrong</span><b>{result.wrong}</b></div>
            <div className="bt-stat"><span>Marked (E)</span><b>{result.skippedE}</b></div>
            <div className="bt-stat bad"><span>Blank</span><b>{result.blank}</b></div>
            <div className="bt-stat">
              <span>Accuracy</span>
              <b>{result.correct + result.wrong ? Math.round((result.correct * 100) / (result.correct + result.wrong)) : 0}%</b>
            </div>
          </div>
          <table className="bt-table">
            <thead>
              <tr><th>Subject</th><th>Qs</th><th>Correct</th><th>Wrong</th></tr>
            </thead>
            <tbody>
              {Object.entries(result.bySubject).map(([s, v]) => (
                <tr key={s}><td>{s}</td><td>{v.total}</td><td>{v.correct}</td><td>{v.wrong}</td></tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="bt-filters">
          {[
            ["all", "All"],
            ["wrong", "Wrong"],
            ["correct", "Correct"],
            ["skipped", "Skipped / blank"],
            ["verify", "Verify key"],
          ].map(([k, label]) => (
            <button
              key={k}
              className={`bt-chip${reviewFilter === k ? " active" : ""}`}
              onClick={() => setReviewFilter(k)}
            >
              {label}
            </button>
          ))}
          <span className="bt-count">{list.length} question(s)</span>
        </div>

        {list.map((q) => {
          const a = answers[q.id];
          const state = !a || a === "E" ? "skip" : a === q.ans ? "ok" : "bad";
          return (
            <div key={q.id} className={`bt-card bt-q bt-${state}`}>
              <div className="bt-qhead">
                <span className="bt-qnum">Q{q.id}</span>
                <span className="bt-tag">{q.subject}</span>
                {q.verify && <span className="bt-tag bt-tag-verify">verify</span>}
                <span className="bt-yours">
                  Your answer: <b>{a || "—"}</b> · Key: <b>{q.ans}</b>
                </span>
              </div>
              <p className="bt-qtext">{multiline(q.question)}</p>
              <div className="bt-opts">
                {q.options.map((o, i) => {
                  const L = LETTERS[i];
                  const cls = L === q.ans ? " correct" : L === a ? " wrong" : "";
                  return (
                    <div key={L} className={`bt-opt static${cls}`}>
                      <span className="bt-opt-key">({L})</span>
                      <span>{o}</span>
                    </div>
                  );
                })}
              </div>
              <p className="bt-expl">{q.explanation}</p>
            </div>
          );
        })}
      </div>
    );
  }

  /* ───────────── Test in progress ───────────── */
  const q = TEST.questions[current - 1];
  const chosen = answers[q.id];
  const low = remaining < 10 * 60;

  return (
    <div className="bt-root">
      <style>{styles}</style>
      <div className="bt-topbar">
        <span className="bt-topbar-title">{TEST.title}</span>
        <span className={`bt-timer${low ? " low" : ""}`}>⏱ {fmtTime(remaining)}</span>
        <span className="bt-progress">Answered {answeredCount}/{total}</span>
        <button className="bt-btn bt-primary" onClick={submit}>Submit</button>
      </div>

      <div className="bt-layout">
        <div className="bt-card bt-q">
          <div className="bt-qhead">
            <span className="bt-qnum">Question {q.id} of {total}</span>
            <span className="bt-tag">{q.subject}</span>
          </div>
          <p className="bt-qtext">{multiline(q.question)}</p>
          <div className="bt-opts">
            {[...q.options, "Question not attempted"].map((o, i) => {
              const L = i < 4 ? LETTERS[i] : "E";
              return (
                <button
                  key={L}
                  className={`bt-opt${chosen === L ? " selected" : ""}${L === "E" ? " e" : ""}`}
                  onClick={() => choose(q.id, L)}
                >
                  <span className="bt-opt-key">({L})</span>
                  <span>{o}</span>
                </button>
              );
            })}
          </div>
          <div className="bt-nav">
            <button className="bt-btn" disabled={current === 1} onClick={() => setCurrent(current - 1)}>
              ← Previous
            </button>
            <button className="bt-btn" disabled={!chosen} onClick={() => clear(q.id)}>
              Clear response
            </button>
            <button className="bt-btn bt-primary" disabled={current === total} onClick={() => setCurrent(current + 1)}>
              Next →
            </button>
          </div>
        </div>

        <aside className="bt-card bt-palette">
          <div className="bt-legend">
            <span><i className="sw answered" /> Answered</span>
            <span><i className="sw e" /> (E)</span>
            <span><i className="sw" /> Blank</span>
          </div>
          <div className="bt-grid">
            {TEST.questions.map((x) => {
              const a = answers[x.id];
              const cls = !a ? "" : a === "E" ? " e" : " answered";
              return (
                <button
                  key={x.id}
                  className={`bt-cell${cls}${x.id === current ? " current" : ""}`}
                  onClick={() => setCurrent(x.id)}
                >
                  {x.id}
                </button>
              );
            })}
          </div>
        </aside>
      </div>
    </div>
  );
}

const styles = `
.bt-root {
  --ink:#1a2233; --muted:#5b6472; --line:#e2e6ee; --surface:#fff; --bg:#f7f8fb;
  --primary:#2d4a8a; --primary-soft:#eaf0fb; --ok:#1a7f5a; --ok-bg:#e8f5ee;
  --bad:#c0392b; --bad-bg:#fbecea; --warn:#9a6a00; --warn-bg:#fdf3d8;
  font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Helvetica,Arial,sans-serif;
  color:var(--ink); max-width:1100px; margin:12px auto; padding:0 16px 40px; line-height:1.55;
}
.bt-root *{box-sizing:border-box}
.bt-card{background:var(--surface);border:1px solid var(--line);border-radius:12px;padding:18px 20px;margin-bottom:14px}
.bt-title{margin:0 0 4px;font-size:22px}
.bt-sub{margin:0;color:var(--muted);font-size:14px}
.bt-intro{max-width:700px;margin:24px auto}
.bt-rules{padding-left:20px;margin:16px 0 20px}
.bt-rules li{margin-bottom:6px}
.bt-warn{color:var(--warn)}
.bt-btn{border:1px solid var(--line);background:var(--surface);color:var(--ink);font:inherit;font-size:14px;font-weight:600;padding:8px 14px;border-radius:8px;cursor:pointer}
.bt-btn:hover:not(:disabled){border-color:var(--primary);color:var(--primary)}
.bt-btn:disabled{opacity:.4;cursor:default}
.bt-primary{background:var(--primary);border-color:var(--primary);color:#fff}
.bt-primary:hover:not(:disabled){color:#fff;filter:brightness(1.1)}

.bt-topbar{position:sticky;top:0;z-index:2;display:flex;align-items:center;gap:16px;flex-wrap:wrap;background:var(--surface);border:1px solid var(--line);border-radius:12px;padding:10px 16px;margin-bottom:14px}
.bt-topbar-title{font-weight:700;flex:1}
.bt-timer{font-variant-numeric:tabular-nums;font-weight:700}
.bt-timer.low{color:var(--bad)}
.bt-progress{color:var(--muted);font-size:14px}

.bt-layout{display:grid;grid-template-columns:1fr 300px;gap:14px;align-items:start}
@media (max-width:860px){.bt-layout{grid-template-columns:1fr}}
.bt-qhead{display:flex;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px}
.bt-qnum{font-weight:700;color:var(--primary);font-size:14px}
.bt-tag{font-size:12px;color:var(--muted);background:var(--primary-soft);padding:2px 8px;border-radius:999px}
.bt-tag-verify{color:var(--warn);background:var(--warn-bg)}
.bt-qtext{font-size:16px;margin:0 0 14px;white-space:pre-wrap}
.bt-opts{display:grid;gap:8px}
.bt-opt{display:flex;gap:10px;text-align:left;font:inherit;font-size:15px;padding:10px 13px;border:1px solid var(--line);border-radius:9px;background:var(--surface);color:var(--ink);cursor:pointer}
.bt-opt:hover:not(.static){border-color:var(--primary);background:var(--primary-soft)}
.bt-opt.selected{border-color:var(--primary);background:var(--primary-soft);box-shadow:inset 3px 0 0 var(--primary)}
.bt-opt.e{color:var(--muted)}
.bt-opt.static{cursor:default}
.bt-opt.correct{border-color:var(--ok);background:var(--ok-bg)}
.bt-opt.wrong{border-color:var(--bad);background:var(--bad-bg)}
.bt-opt-key{font-weight:700;color:var(--muted);flex:0 0 auto}
.bt-nav{display:flex;justify-content:space-between;gap:8px;margin-top:16px}

.bt-palette{position:sticky;top:70px}
.bt-legend{display:flex;gap:12px;font-size:12px;color:var(--muted);margin-bottom:10px;flex-wrap:wrap}
.sw{display:inline-block;width:12px;height:12px;border-radius:3px;border:1px solid var(--line);vertical-align:-2px;margin-right:3px}
.sw.answered{background:var(--ok);border-color:var(--ok)}
.sw.e{background:var(--warn-bg);border-color:var(--warn)}
.bt-grid{display:grid;grid-template-columns:repeat(10,1fr);gap:4px;max-height:60vh;overflow:auto}
.bt-cell{font:inherit;font-size:11px;padding:4px 0;border:1px solid var(--line);border-radius:5px;background:var(--surface);cursor:pointer;color:var(--ink)}
.bt-cell.answered{background:var(--ok);border-color:var(--ok);color:#fff}
.bt-cell.e{background:var(--warn-bg);border-color:var(--warn)}
.bt-cell.current{outline:2px solid var(--primary);outline-offset:1px}

.bt-result-head{display:flex;justify-content:space-between;align-items:flex-start;gap:12px;margin-bottom:14px}
.bt-stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:10px;margin-bottom:16px}
.bt-stat{border:1px solid var(--line);border-radius:10px;padding:10px 12px;display:flex;flex-direction:column}
.bt-stat span{font-size:12px;color:var(--muted)}
.bt-stat b{font-size:20px;font-variant-numeric:tabular-nums}
.bt-stat.ok b{color:var(--ok)}
.bt-stat.bad b{color:var(--bad)}
.bt-table{width:100%;border-collapse:collapse;font-size:14px}
.bt-table th,.bt-table td{text-align:left;padding:6px 8px;border-bottom:1px solid var(--line)}
.bt-table td:not(:first-child),.bt-table th:not(:first-child){text-align:right;font-variant-numeric:tabular-nums}
.bt-filters{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-bottom:12px}
.bt-chip{font:inherit;font-size:13px;font-weight:600;padding:6px 12px;border-radius:999px;border:1px solid var(--line);background:var(--surface);color:var(--muted);cursor:pointer}
.bt-chip.active{background:var(--primary);border-color:var(--primary);color:#fff}
.bt-count{color:var(--muted);font-size:13px;margin-left:auto}
.bt-q.bt-ok{border-left:4px solid var(--ok)}
.bt-q.bt-bad{border-left:4px solid var(--bad)}
.bt-q.bt-skip{border-left:4px solid var(--line)}
.bt-yours{margin-left:auto;font-size:13px;color:var(--muted)}
.bt-expl{margin:12px 0 0;padding-top:10px;border-top:1px dashed var(--line);font-size:14px;color:var(--muted)}
`;
