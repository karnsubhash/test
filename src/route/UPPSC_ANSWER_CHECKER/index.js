import React, { useEffect, useMemo, useState } from "react";
import { GS1_2026 } from "./gs1_2026";

/**
 * UPPSC Answer Checker — attempt a Prelims paper in a table:
 * questions on the left, options A–D on the right.
 *
 * After submitting, answers are locked; "Edit answers" unlocks them (Save updates the
 * result, Cancel restores the submitted answers). The result is shown
 * coaching-wise (one score per coaching answer key: Drishti IAS, StudyIQ, …),
 * and each question shows what every coaching's key says.
 * Answers and the submitted state are kept in localStorage.
 *
 * Keys live in gs1_2026.js (COACHING_KEYS). To add another paper, create a data
 * file shaped like gs1_2026.js and add it to PAPERS.
 */

const PAPERS = { GS1_2026 };
const OPTIONS = ["A", "B", "C", "D"];
const STORAGE_KEY = "uppsc_answer_checker_test_v2";

const COLORS = {
  correct: "#16a34a",
  wrong: "#dc2626",
  unattempted: "#9ca3af",
  dropped: "#7c3aed",
  nokey: "#f59e0b",
  differ: "#7c3aed",
  selected: "#1e3a8a",
};
const ROW_BG = { correct: "#ecfdf5", wrong: "#fef2f2" };

const round2 = (x) => Math.round(x * 100) / 100;

const loadState = () => {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
  } catch {
    return {};
  }
};

/** Status of one answer against one key entry. */
const statusOf = (mine, key) => {
  if (key === "X") return "dropped";
  if (!mine) return "unattempted";
  if (!key) return "nokey";
  return key.includes(mine) ? "correct" : "wrong";
};

const btn = {
  padding: "7px 16px",
  borderRadius: 5,
  border: "1px solid #ccc",
  background: "#f7f7f7",
  cursor: "pointer",
  fontSize: 14,
};
const primaryBtn = { ...btn, background: "darkOrange", color: "#fff", border: "none", fontWeight: 600 };
const th = {
  position: "sticky",
  top: 0,
  background: "#1f2937",
  color: "#fff",
  padding: "8px 6px",
  fontWeight: 600,
  zIndex: 1,
};
const td = { padding: "8px 6px", borderBottom: "1px solid #e5e7eb", verticalAlign: "middle" };
const card = { background: "#fff", border: "1px solid #e5e7eb", borderRadius: 8, padding: 14, marginBottom: 14 };

const UppscAnswerChecker = () => {
  const [paperId] = useState("GS1_2026");
  const paper = PAPERS[paperId];
  const saved = loadState()[paperId] || {};
  const [answers, setAnswers] = useState(saved.answers || {});
  const [submittedAt, setSubmittedAt] = useState(saved.submittedAt || null);
  const [compareId, setCompareId] = useState(paper.keys[0].id);
  const [filter, setFilter] = useState("all");
  // While editing after a submit, `backup` holds the submitted answers so Cancel can restore them.
  const [editing, setEditing] = useState(saved.editing || false);
  const [backup, setBackup] = useState(saved.backup || null);
  const submitted = Boolean(submittedAt);
  const showResult = submitted && !editing;

  useEffect(() => {
    const all = loadState();
    all[paperId] = { answers, submittedAt, editing, backup };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(all));
  }, [paperId, answers, submittedAt, editing, backup]);

  const total = paper.questions.length;
  const marksPerQ = paper.totalMarks / total;
  const answeredCount = Object.values(answers).filter(Boolean).length;
  const availableKeys = paper.keys.filter((k) => Object.keys(k.answers).length > 0);

  // One result per coaching key.
  const results = useMemo(
    () =>
      paper.keys.map((k) => {
        const status = {};
        const count = { correct: 0, wrong: 0, unattempted: 0, dropped: 0, nokey: 0 };
        paper.questions.forEach(({ n }) => {
          const s = statusOf(answers[n], k.answers[n]);
          status[n] = s;
          count[s]++;
        });
        const positive = count.correct * marksPerQ;
        const negative = count.wrong * marksPerQ * paper.negativeFraction;
        const attempted = count.correct + count.wrong;
        return {
          ...k,
          status,
          count,
          coverage: Object.keys(k.answers).length,
          positive,
          negative,
          score: positive - negative,
          accuracy: attempted ? (count.correct / attempted) * 100 : 0,
        };
      }),
    [answers, paper, marksPerQ]
  );

  const compare = results.find((r) => r.id === compareId) || results[0];

  // Questions where the available coaching keys disagree.
  const differs = useMemo(() => {
    const set = new Set();
    paper.questions.forEach(({ n }) => {
      const vals = availableKeys.map((k) => k.answers[n]).filter(Boolean);
      if (new Set(vals).size > 1) set.add(n);
    });
    return set;
  }, [paper, availableKeys]);

  const select = (n, opt) => {
    if (showResult) return;
    setAnswers((a) => ({ ...a, [n]: a[n] === opt ? "" : opt }));
  };

  const submit = () => {
    const left = total - answeredCount;
    const msg =
      (left ? `${left} question(s) are unattempted.\n` : "") +
      "Your answers will be locked after submitting (you can still use Edit answers later). Submit now?";
    if (window.confirm(msg)) {
      setSubmittedAt(new Date().toLocaleString());
      setFilter("all");
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const isEdited = (n) => editing && (backup?.[n] || "") !== (answers[n] || "");
  const editedCount = editing ? paper.questions.filter(({ n }) => isEdited(n)).length : 0;

  const startEdit = () => {
    setBackup(answers);
    setEditing(true);
  };

  const saveEdit = () => {
    if (!window.confirm(`${editedCount} answer(s) changed. Save and update the results?`)) return;
    setEditing(false);
    setBackup(null);
    setSubmittedAt(new Date().toLocaleString());
    setFilter("all");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const cancelEdit = () => {
    setAnswers(backup || {});
    setEditing(false);
    setBackup(null);
  };

  const rows = paper.questions.filter(({ n }) => {
    if (!showResult || filter === "all") return true;
    if (filter === "differ") return differs.has(n);
    return compare.status[n] === filter;
  });

  const optionCell = (q, opt, idx) => {
    const mine = answers[q.n] === opt;
    const key = compare.answers[q.n] || "";
    const isKey = showResult && key !== "X" && key.includes(opt);
    let bg = "#fff",
      color = "#333",
      border = "#bbb";
    if (mine) {
      bg = COLORS.selected;
      color = "#fff";
      border = COLORS.selected;
    }
    if (showResult) {
      if (isKey) {
        bg = COLORS.correct;
        color = "#fff";
        border = COLORS.correct;
      } else if (mine && key) {
        bg = COLORS.wrong;
        color = "#fff";
        border = COLORS.wrong;
      }
    }
    return (
      <td key={opt} style={{ ...td, textAlign: "center", width: q.o.length ? 150 : 56 }}>
        <button
          onClick={() => select(q.n, opt)}
          disabled={showResult}
          title={isKey ? `Answer as per ${compare.name}` : mine ? "Your answer" : `Option ${opt}`}
          style={{
            minWidth: 34,
            height: 34,
            borderRadius: q.o.length ? 6 : "50%",
            border: `2px solid ${border}`,
            background: bg,
            color,
            fontWeight: 700,
            cursor: showResult ? "default" : "pointer",
            padding: q.o.length ? "4px 8px" : 0,
            fontSize: 13,
            outline: showResult && mine ? `3px solid ${COLORS.selected}` : "none",
            outlineOffset: 2,
          }}
        >
          {opt}
          {q.o[idx] ? <span style={{ fontWeight: 400 }}>. {q.o[idx]}</span> : null}
        </button>
      </td>
    );
  };

  const keyCell = (k, n) => {
    const key = k.answers[n];
    const s = statusOf(answers[n], key);
    const color =
      s === "correct" ? COLORS.correct : s === "wrong" ? COLORS.wrong : s === "dropped" ? COLORS.dropped : "#555";
    return (
      <td key={k.id} style={{ ...td, textAlign: "center", fontWeight: 700, color, width: 80 }}>
        {!key ? "–" : key === "X" ? "Dropped" : key.split("").join("/")}
        {s === "correct" && " ✓"}
        {s === "wrong" && " ✗"}
      </td>
    );
  };

  return (
    <div style={{ maxWidth: 1150, margin: "12px auto", padding: "0 12px", fontFamily: "sans-serif" }}>
      <h2 style={{ textAlign: "center", margin: "8px 0 4px" }}>{paper.title}</h2>
      <div style={{ textAlign: "center", fontSize: 13, color: "#555", marginBottom: 12 }}>
        {total} questions · {paper.totalMarks} marks · {round2(marksPerQ)} per correct · −
        {round2(marksPerQ * paper.negativeFraction)} per wrong · answer keys:{" "}
        {paper.keys.map((k, i) => (
          <span key={k.id}>
            {i > 0 && ", "}
            <a href={k.source} target="_blank" rel="noopener noreferrer">
              {k.name}
            </a>
          </span>
        ))}
      </div>

      {!submitted && (
        <div style={{ ...card, background: "#fffbeb", borderColor: "#fcd34d", fontSize: 14 }}>
          After you submit, your answers are locked and your marks are shown according to each coaching's answer key.
          Use <b>Edit answers</b> afterwards if you need to correct a selection.
        </div>
      )}

      {editing && (
        <div style={{ ...card, background: "#eff6ff", borderColor: "#93c5fd", fontSize: 14 }}>
          <b>Editing answers.</b> Change your selections, then click <b>Save changes</b> to update the results, or{" "}
          <b>Cancel</b> to keep your submitted answers. Changed questions are marked with a yellow edge.
        </div>
      )}

      {showResult && (
        <div style={card}>
          <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 8 }}>
            Result by coaching <span style={{ fontWeight: 400, fontSize: 13, color: "#666" }}>· submitted {submittedAt}</span>
          </div>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14 }}>
            <thead>
              <tr style={{ background: "#f3f4f6", textAlign: "center" }}>
                <th style={{ padding: 8, textAlign: "left" }}>Coaching</th>
                <th>Marks</th>
                <th style={{ color: COLORS.correct }}>Correct</th>
                <th style={{ color: COLORS.wrong }}>Wrong</th>
                <th>Unattempted</th>
                <th>Accuracy</th>
                <th>Key coverage</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {results.map((r) => {
                const hasKey = r.coverage > 0;
                return (
                  <tr
                    key={r.id}
                    style={{
                      textAlign: "center",
                      borderBottom: "1px solid #e5e7eb",
                      background: r.id === compare.id ? "#eff6ff" : "#fff",
                    }}
                  >
                    <td style={{ padding: 8, textAlign: "left", fontWeight: 600 }}>{r.name}</td>
                    {hasKey ? (
                      <>
                        <td style={{ fontSize: 18, fontWeight: 700 }}>
                          {round2(r.score)} <span style={{ fontSize: 12, color: "#666" }}>/ {paper.totalMarks}</span>
                        </td>
                        <td style={{ color: COLORS.correct, fontWeight: 600 }}>{r.count.correct}</td>
                        <td style={{ color: COLORS.wrong, fontWeight: 600 }}>{r.count.wrong}</td>
                        <td>{r.count.unattempted}</td>
                        <td>{round2(r.accuracy)}%</td>
                        <td>
                          {r.coverage}/{total}
                          {r.count.nokey > 0 && (
                            <div style={{ fontSize: 11, color: COLORS.nokey }}>{r.count.nokey} answered Q not in key</div>
                          )}
                          {r.count.dropped > 0 && (
                            <div style={{ fontSize: 11, color: COLORS.dropped }}>{r.count.dropped} dropped</div>
                          )}
                        </td>
                        <td>
                          <button
                            style={{ ...btn, padding: "3px 10px" }}
                            disabled={r.id === compare.id}
                            onClick={() => setCompareId(r.id)}
                          >
                            {r.id === compare.id ? "Showing" : "Show answers"}
                          </button>
                        </td>
                      </>
                    ) : (
                      <td colSpan={7} style={{ color: "#888", padding: 8 }}>
                        Answer key not added yet
                      </td>
                    )}
                  </tr>
                );
              })}
            </tbody>
          </table>

          <div style={{ display: "flex", gap: 6, marginTop: 14, flexWrap: "wrap", alignItems: "center" }}>
            <b style={{ marginRight: 4 }}>Show ({compare.name}):</b>
            {["all", "correct", "wrong", "unattempted"].map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                style={{
                  ...btn,
                  padding: "4px 12px",
                  textTransform: "capitalize",
                  background: filter === f ? COLORS[f] || COLORS.selected : "#f7f7f7",
                  color: filter === f ? "#fff" : "#333",
                }}
              >
                {f} {f !== "all" && `(${compare.count[f]})`}
              </button>
            ))}
            {availableKeys.length > 1 && (
              <button
                onClick={() => setFilter("differ")}
                style={{
                  ...btn,
                  padding: "4px 12px",
                  background: filter === "differ" ? COLORS.differ : "#f7f7f7",
                  color: filter === "differ" ? "#fff" : "#333",
                }}
              >
                Keys differ ({differs.size})
              </button>
            )}
          </div>
        </div>
      )}

      <div style={{ border: "1px solid #e5e7eb", borderRadius: 8, overflow: "auto", maxHeight: "70vh" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14, background: "#fff" }}>
          <thead>
            <tr>
              <th style={{ ...th, width: 50 }}>Q.</th>
              <th style={{ ...th, textAlign: "left" }}>Question</th>
              {OPTIONS.map((o) => (
                <th key={o} style={th}>
                  {o}
                </th>
              ))}
              {showResult &&
                availableKeys.map((k) => (
                  <th key={k.id} style={{ ...th, background: "#374151", fontSize: 12 }}>
                    {k.name}
                  </th>
                ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((q) => {
              const s = showResult ? compare.status[q.n] : null;
              return (
                <tr key={q.n} style={{ background: (s && ROW_BG[s]) || "#fff" }}>
                  <td
                    style={{
                      ...td,
                      textAlign: "center",
                      fontWeight: 700,
                      borderLeft: `4px solid ${
                        s ? COLORS[s] : isEdited(q.n) ? "#facc15" : answers[q.n] ? COLORS.selected : "transparent"
                      }`,
                      background: isEdited(q.n) ? "#fef9c3" : undefined,
                    }}
                  >
                    {q.n}
                  </td>
                  <td style={{ ...td, whiteSpace: "pre-line" }}>
                    {q.q || q.topic}
                    {showResult && differs.has(q.n) && (
                      <div style={{ fontSize: 12, color: COLORS.differ }}>Coaching keys differ</div>
                    )}
                  </td>
                  {OPTIONS.map((o, i) => optionCell(q, o, i))}
                  {showResult && availableKeys.map((k) => keyCell(k, q.n))}
                </tr>
              );
            })}
            {rows.length === 0 && (
              <tr>
                <td colSpan={6 + availableKeys.length} style={{ ...td, textAlign: "center", color: "#888" }}>
                  No questions in this category.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div
        style={{
          position: "sticky",
          bottom: 0,
          background: "#fff",
          borderTop: "1px solid #e5e7eb",
          padding: "10px 0",
          marginTop: 10,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: 8,
        }}
      >
        <div style={{ fontSize: 14 }}>
          Answered <b>{answeredCount}</b> / {total}
          {showResult && <span style={{ marginLeft: 10, color: COLORS.correct }}>Submitted — answers locked</span>}
          {editing && <span style={{ marginLeft: 10, color: COLORS.selected }}>Editing — {editedCount} changed</span>}
        </div>
        {showResult && (
          <button style={btn} onClick={startEdit}>
            Edit answers
          </button>
        )}
        {editing && (
          <div style={{ display: "flex", gap: 8 }}>
            <button style={btn} onClick={cancelEdit}>
              Cancel
            </button>
            <button style={primaryBtn} onClick={saveEdit}>
              Save changes
            </button>
          </div>
        )}
        {!submitted && (
          <div style={{ display: "flex", gap: 8 }}>
            <button style={btn} onClick={() => window.confirm("Clear all selections?") && setAnswers({})}>
              Clear
            </button>
            <button style={primaryBtn} onClick={submit}>
              Submit
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default UppscAnswerChecker;
