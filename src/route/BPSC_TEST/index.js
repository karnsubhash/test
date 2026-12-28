import React, { useEffect, useMemo, useRef, useState } from "react";
import MOCK_02 from "./testData";
import MOCK_03 from "./testData03";

/**
 * Timed mock test in BPSC CCE (Pre) format, with permanent attempt history and
 * per-attempt solution analysis. `MockTest` renders any test object shaped like
 * the one in testData.js; the default export is the "BPSC Test" tab, which lets
 * the user pick one of BPSC_MOCKS.
 *
 * Marking (as printed on the booklet):
 *   correct +1 · wrong −1/3 · (E) 0 · left blank −1/3
 * Papers whose questions carry five options use (E) as a real answer; there
 * a blank costs nothing — see hasRealE().
 *
 * Storage (localStorage), kept separately for each test id — see storageKeys():
 *   history  { attemptsStarted, records: [ { attemptNo, startedAt, submittedAt,
 *                  autoSubmitted, answers, times } ] }
 *                There is no reset. A single attempt can be deleted only after typing
 *                a password (today's date as DDMMYYYY, browser local time) in a modal;
 *                `deleted` counts those, and the attempt counter never goes down.
 *                or delete control. Starting a test counts as an attempt even if it
 *                is never submitted.
 *   current  the in-progress attempt { attemptNo, startedAt, answers, times },
 *                or a practice run { practice: true, startedAt, answers, times }
 *                `lastSeen` is saved every second while the test is open; the gap
 *                until it is reopened is added to `pausedMs`, so the clock is
 *                paused while the test is closed. `pausedAt` is set while the
 *                Pause button is in effect, and survives closing the test.
 *
 * Practice (only when `allowPractice` is set): untimed, shows the answer and
 * explanation as soon as an option is picked, and never enters the history.
 *
 * Scores are recomputed from the stored answers each time they are shown, so a
 * correction to the answer key in testData.js re-grades old attempts too.
 */

const LETTERS = ["A", "B", "C", "D", "E"];
const storageKeys = (id) => ({
  HISTORY_KEY: `bpsc-test-${id}-history-v1`,
  CURRENT_KEY: `bpsc-test-${id}-current-v1`,
  LEGACY_KEY: `bpsc-test-${id}-v1`,
});

const read = (key) => {
  try {
    return JSON.parse(localStorage.getItem(key)) || null;
  } catch {
    return null;
  }
};

const loadHistory = (testId) => {
  const { HISTORY_KEY, LEGACY_KEY } = storageKeys(testId);
  const h = read(HISTORY_KEY) || { attemptsStarted: 0, records: [] };
  h.deleted = h.deleted || 0;
  // One-time migration from the earlier single-attempt version.
  const legacy = read(LEGACY_KEY);
  if (legacy && legacy.startedAt) {
    if (legacy.submitted) {
      h.records.push({
        attemptNo: h.attemptsStarted + 1,
        startedAt: legacy.startedAt,
        submittedAt: legacy.startedAt,
        autoSubmitted: false,
        answers: legacy.answers || {},
        times: {},
      });
    }
    h.attemptsStarted += 1;
    localStorage.setItem(HISTORY_KEY, JSON.stringify(h));
  }
  localStorage.removeItem(LEGACY_KEY);
  return h;
};

/** The unfinished attempt, with the time it was closed added to `pausedMs`. */
const loadCurrent = (key) => {
  const att = read(key);
  // Paused with the button: resuming counts everything since `pausedAt`.
  if (!att?.lastSeen || att.pausedAt) return att;
  const closedMs = Math.max(0, Date.now() - att.lastSeen);
  return { ...att, pausedMs: (att.pausedMs || 0) + closedMs };
};

const fmtClock = (sec) => {
  const s = Math.max(0, Math.floor(sec));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  return `${h}:${String(m).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
};
const fmtDur = (sec) => {
  const s = Math.max(0, Math.round(sec));
  const m = Math.floor(s / 60);
  return m ? `${m}m ${s % 60}s` : `${s}s`;
};
const fmtDate = (ms) =>
  new Date(ms).toLocaleString(undefined, {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

/** Today's date in the browser's local time zone as DDMMYYYY. */
const todayDDMMYYYY = () => {
  const d = new Date();
  return `${String(d.getDate()).padStart(2, "0")}${String(d.getMonth() + 1).padStart(2, "0")}${d.getFullYear()}`;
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

/** Number shown on screen; differs from the stored `id` when a test is shuffled. */
const numOf = (q) => q.no ?? q.id;

/** True when (E) is one of the answers, not "Question not attempted". */
const hasRealE = (q) => q.options.length > 4;
const paperHasRealE = (TEST) => hasRealE(TEST.questions[0]);

// "F" was "Question not attempted" in the first version of the science test; attempts
// saved then still count it as blank, which costs nothing in five-option papers.
const outcome = (q, a) => (!a || a === "F" ? "blank" : a === "E" && !hasRealE(q) ? "e" : a === q.ans ? "ok" : "bad");

/** Grades a stored record against the current answer key. */
const grade = (TEST, rec) => {
  const blankCost = paperHasRealE(TEST) ? 0 : 1 / 3;
  let correct = 0;
  let wrong = 0;
  let e = 0;
  let blank = 0;
  const bySubject = {};
  for (const q of TEST.questions) {
    const subj = q.subject.split(" · ")[0];
    const s = (bySubject[subj] = bySubject[subj] || {
      total: 0, correct: 0, wrong: 0, e: 0, blank: 0, time: 0,
    });
    s.total += 1;
    s.time += rec.times?.[q.id] || 0;
    const o = outcome(q, rec.answers[q.id]);
    if (o === "ok") { correct += 1; s.correct += 1; }
    else if (o === "bad") { wrong += 1; s.wrong += 1; }
    else if (o === "e") { e += 1; s.e += 1; }
    else { blank += 1; s.blank += 1; }
  }
  for (const s of Object.values(bySubject)) {
    // Same marking as the paper, so the subject marks add up to the total score.
    s.penalty = s.wrong / 3 + s.blank * blankCost;
    s.marks = s.correct - s.penalty;
  }
  const attempted = correct + wrong;
  const penalty = wrong / 3 + blank * blankCost;
  return {
    correct, wrong, e, blank, attempted,
    score: correct - penalty,
    accuracy: attempted ? (correct * 100) / attempted : 0,
    penalty,
    duration: Math.max(0, (rec.submittedAt || rec.startedAt) - rec.startedAt - (rec.pausedMs || 0)) / 1000,
    bySubject,
  };
};

// Newest first. Add further mock papers here.
const BPSC_MOCKS = [MOCK_03, MOCK_02];
const SELECTED_KEY = "bpsc-test-selected-v1";

/** An unfinished attempt wins, then the last paper picked, then the newest one. */
const initialMockId = (tests, selectedKey) => {
  const running = tests.find((t) => read(storageKeys(t.id).CURRENT_KEY));
  const saved = tests.find((t) => t.id === read(selectedKey));
  return (running || saved || tests[0]).id;
};

export default function BpscTest() {
  return <MockTestTab tests={BPSC_MOCKS} selectedKey={SELECTED_KEY} allowPractice />;
}

/**
 * A tab with several papers; `selectedKey` is where the last paper picked is stored.
 * `allowPractice` adds the practice button to the dashboard.
 */
export function MockTestTab({ tests, selectedKey, allowPractice }) {
  const [testId, setTestId] = useState(() => initialMockId(tests, selectedKey));
  const pick = (id) => {
    localStorage.setItem(selectedKey, JSON.stringify(id));
    setTestId(id);
  };
  const picker = (
    <div className="bt-picker" role="group" aria-label="Choose a mock test">
      {tests.map((t) => (
        <button
          key={t.id}
          className={`bt-btn${t.id === testId ? " bt-primary" : ""}`}
          aria-pressed={t.id === testId}
          onClick={() => pick(t.id)}
        >
          {t.title.split(" · ").pop()}
        </button>
      ))}
    </div>
  );
  // `key` remounts MockTest so one paper's state never leaks into another's storage.
  return (
    <MockTest
      key={testId}
      test={tests.find((t) => t.id === testId)}
      picker={picker}
      allowPractice={allowPractice}
    />
  );
}

/** `picker` is optional and shown only on the dashboard, never during a test. */
export function MockTest({ test: TEST, picker, allowPractice = false }) {
  const { HISTORY_KEY, CURRENT_KEY } = storageKeys(TEST.id);
  const [history, setHistory] = useState(() => loadHistory(TEST.id));
  const [current, setCurrentAttempt] = useState(() => loadCurrent(CURRENT_KEY));
  const [qIndex, setQIndex] = useState(1);
  const [now, setNow] = useState(Date.now());
  const [viewing, setViewing] = useState(null); // attemptNo whose analysis is open
  const [deleting, setDeleting] = useState(null); // attemptNo awaiting delete confirmation
  const lastSwitch = useRef(Date.now());
  const touchStart = useRef(null); // { x, y, t } for swipe navigation
  const [drawerOpen, setDrawerOpen] = useState(false); // mobile question drawer

  // While the mobile drawer is open: lock page scroll and close on Escape.
  useEffect(() => {
    if (!drawerOpen) return undefined;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e) => e.key === "Escape" && setDrawerOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [drawerOpen]);
  useEffect(() => {
    if (!current) setDrawerOpen(false);
  }, [current]);

  const total = TEST.questions.length;
  const realE = paperHasRealE(TEST);
  const durationMs = TEST.durationMin * 60 * 1000;

  useEffect(() => {
    localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
  }, [history, HISTORY_KEY]);

  useEffect(() => {
    if (!current) {
      localStorage.removeItem(CURRENT_KEY);
      return undefined;
    }
    const save = () =>
      localStorage.setItem(CURRENT_KEY, JSON.stringify({ ...current, lastSeen: Date.now() }));
    save();
    // Background tabs tick slowly, so also save at the moment the page closes.
    window.addEventListener("pagehide", save);
    return () => window.removeEventListener("pagehide", save);
  }, [current, now, CURRENT_KEY]); // `now` ticks every second, keeping lastSeen fresh

  useEffect(() => {
    if (!current || current.practice) return undefined;
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, [current]);

  /** Seconds spent on the visible question since the last switch (resets the clock). */
  const takeElapsed = () => {
    const t = Date.now();
    const spent = (t - lastSwitch.current) / 1000;
    lastSwitch.current = t;
    return spent;
  };
  const addTime = (att, qid, spent) =>
    !att || spent <= 0
      ? att
      : { ...att, times: { ...att.times, [qid]: (att.times?.[qid] || 0) + spent } };
  const withTimeLogged = (att) => addTime(att, TEST.questions[qIndex - 1].id, takeElapsed());

  const goTo = (n) => {
    const spent = takeElapsed();
    const qid = TEST.questions[qIndex - 1].id;
    setCurrentAttempt((att) => addTime(att, qid, spent));
    setQIndex(n);
  };

  const startAttempt = () => {
    const attemptNo = history.attemptsStarted + 1;
    const startedAt = Date.now();
    setHistory((h) => ({ ...h, attemptsStarted: h.attemptsStarted + 1 }));
    setCurrentAttempt({ attemptNo, startedAt, answers: {}, times: {} });
    setQIndex(1);
    setNow(startedAt);
    setViewing(null);
    lastSwitch.current = startedAt;
  };

  const startPractice = () => {
    const startedAt = Date.now();
    setCurrentAttempt({ practice: true, startedAt, answers: {}, times: {} });
    setQIndex(1);
    setViewing(null);
    lastSwitch.current = startedAt;
  };

  const pauseAttempt = () => {
    const spent = takeElapsed();
    const qid = TEST.questions[qIndex - 1].id;
    setCurrentAttempt((att) => ({ ...addTime(att, qid, spent), pausedAt: Date.now() }));
  };

  const resumeAttempt = () => {
    const t = Date.now();
    setCurrentAttempt(({ pausedAt, ...att }) => ({
      ...att,
      pausedMs: (att.pausedMs || 0) + Math.max(0, t - pausedAt),
    }));
    setNow(t);
    lastSwitch.current = t;
  };

  const finishAttempt = (auto) => {
    const att = withTimeLogged(current);
    const submittedAt = Math.min(Date.now(), att.startedAt + (att.pausedMs || 0) + durationMs);
    const record = { ...att, submittedAt, autoSubmitted: auto };
    setHistory((h) => ({ ...h, records: [...h.records, record] }));
    setCurrentAttempt(null);
    setViewing(record.attemptNo);
  };

  const remaining = current ? (current.startedAt + (current.pausedMs || 0) + durationMs - (current.pausedAt || now)) / 1000 : 0;

  useEffect(() => {
    if (current && !current.practice && remaining <= 0) finishAttempt(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [remaining, current]);

  const graded = useMemo(
    () => history.records.map((r) => ({ rec: r, res: grade(TEST, r) })),
    [TEST, history.records],
  );

  /* ═══════════════ Test paused (questions hidden) ═══════════════ */
  if (current?.pausedAt) {
    return (
      <div className="bt-root">
        <style>{styles}</style>
        <div className="bt-card bt-paused">
          <h2 className="bt-title">Test paused</h2>
          <p className="bt-sub">{TEST.title} · Attempt #{current.attemptNo}</p>
          <p className="bt-paused-clock">{fmtClock(remaining)} left</p>
          <p className="bt-muted">
            Answered {Object.values(current.answers).filter(Boolean).length}/{total}. Your answers are saved.
          </p>
          <button className="bt-btn bt-primary" autoFocus onClick={resumeAttempt}>Resume test</button>
        </div>
      </div>
    );
  }

  /* ═══════════════ Test in progress ═══════════════ */
  if (current) {
    const q = TEST.questions[qIndex - 1];
    const chosen = current.answers[q.id];
    const answeredCount = Object.values(current.answers).filter(Boolean).length;
    const { practice } = current;
    const revealed = practice && !!chosen; // answer and explanation are showing
    const tally = practice ? grade(TEST, current) : null;

    const choose = (letter) =>
      setCurrentAttempt((att) => ({ ...att, answers: { ...att.answers, [q.id]: letter } }));
    const clear = () =>
      setCurrentAttempt((att) => {
        const answers = { ...att.answers };
        delete answers[q.id];
        return { ...att, answers };
      });
    // Swipe navigation (touch devices): swipe left → next, swipe right → previous.
    // Only a quick, mostly-horizontal swipe counts, so vertical scrolling and
    // taps on options are not affected.
    const onTouchStart = (e) => {
      if (e.touches.length !== 1) {
        touchStart.current = null;
        return;
      }
      const t = e.touches[0];
      touchStart.current = { x: t.clientX, y: t.clientY, t: Date.now() };
    };
    const onTouchEnd = (e) => {
      const start = touchStart.current;
      touchStart.current = null;
      if (!start) return;
      const t = e.changedTouches[0];
      const dx = t.clientX - start.x;
      const dy = t.clientY - start.y;
      if (Math.abs(dx) < 60 || Math.abs(dx) < Math.abs(dy) * 1.5 || Date.now() - start.t > 800) return;
      if (dx < 0 && qIndex < total) goTo(qIndex + 1);
      else if (dx > 0 && qIndex > 1) goTo(qIndex - 1);
    };

    const submit = () => {
      const blanks = total - answeredCount;
      const msg = blanks
        ? `${blanks} question(s) are blank${realE ? "" : " — each blank costs 1/3 mark (mark E to avoid this)"}. Submit attempt #${current.attemptNo}?`
        : `Submit attempt #${current.attemptNo}?`;
      if (window.confirm(msg)) finishAttempt(false);
    };

    const endPractice = () => {
      const msg = `End practice? You answered ${answeredCount} of ${total}: ${tally.correct} correct, ${tally.wrong} wrong. Practice is not saved in the attempt history.`;
      if (window.confirm(msg)) setCurrentAttempt(null);
    };

    const optionClass = (L) => {
      if (!revealed) return chosen === L ? " selected" : "";
      if (L === q.ans) return " correct";
      if (L !== chosen) return "";
      return L === "E" && !realE ? " selected" : " wrong";
    };

    // Question palette — shown in the side column on desktop and in the drawer on mobile.
    const palette = (
      <>
            <div className="bt-legend">
              <span><i className="sw answered" /> {practice ? "Correct" : "Answered"}</span>
              {practice && <span><i className="sw wrong" /> Wrong</span>}
              {!realE && <span><i className="sw e" /> (E)</span>}
              <span><i className="sw" /> Blank</span>
            </div>
            <div className="bt-grid">
              {TEST.questions.map((x) => {
                const a = current.answers[x.id];
                const cls = !a
                  ? ""
                  : a === "E" && !realE
                    ? " e"
                    : practice && a !== x.ans
                      ? " wrong"
                      : " answered";
                return (
                  <button
                    key={x.id}
                    className={`bt-cell${cls}${numOf(x) === qIndex ? " current" : ""}`}
                    onClick={() => {
                      goTo(numOf(x));
                      setDrawerOpen(false);
                    }}
                  >
                    {numOf(x)}
                  </button>
                );
              })}
            </div>
      </>
    );

    return (
      <div className="bt-root">
        <style>{styles}</style>
        <div className="bt-topbar">
          <span className="bt-topbar-title">
            {TEST.title} · {practice ? "Practice" : `Attempt #${current.attemptNo}`}
          </span>
          {practice ? (
            <span className="bt-timer">
              <span className="ok">✓ {tally.correct}</span> · <span className="bad">✗ {tally.wrong}</span>
            </span>
          ) : (
            <span className={`bt-timer${remaining < 600 ? " low" : ""}`}>⏱ {fmtClock(remaining)}</span>
          )}
          <span className="bt-muted"><span className="bt-wide">Answered </span>{answeredCount}/{total}</span>
          {!practice && (
            <button className="bt-btn" onClick={pauseAttempt} aria-label="Pause test" title="Pause test">
              <span aria-hidden="true">❚❚</span><span className="bt-wide"> Pause</span>
            </button>
          )}
          <button className="bt-btn bt-primary" onClick={practice ? endPractice : submit}>
            {practice ? "End practice" : "Submit"}
          </button>
          <button
            className="bt-burger"
            aria-label="Open question list"
            aria-expanded={drawerOpen}
            aria-controls="bt-drawer"
            onClick={() => setDrawerOpen(true)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>

        <div className="bt-layout">
          <div
            className="bt-card bt-swipe"
            key={q.id}
            onTouchStart={onTouchStart}
            onTouchEnd={onTouchEnd}
            onTouchCancel={() => (touchStart.current = null)}
          >
            <div className="bt-qhead">
              <span className="bt-qnum">Question {numOf(q)} of {total}</span>
              <span className="bt-swipe-hint">← swipe →</span>
              <span className="bt-tag">{q.subject}</span>
            </div>
            <p className="bt-qtext">{multiline(q.question)}</p>
            <div className="bt-opts">
              {(realE ? q.options : [...q.options, "Question not attempted"]).map((o, i) => {
                const L = LETTERS[i];
                return (
                  <button
                    key={L}
                    className={`bt-opt${optionClass(L)}${L === "E" && !realE ? " e" : ""}${revealed ? " static" : ""}`}
                    disabled={revealed}
                    onClick={() => choose(L)}
                  >
                    <span className="bt-opt-key">({L})</span>
                    <span>{o}</span>
                  </button>
                );
              })}
            </div>
            <div aria-live="polite">
              {revealed && (
                <div className="bt-expl">
                  <b className={chosen === q.ans ? "ok" : chosen === "E" && !realE ? "" : "bad"}>
                    {chosen === q.ans ? "Correct." : chosen === "E" && !realE ? "Not attempted." : "Wrong."}
                  </b>{" "}
                  <b>Answer: ({q.ans})</b> {q.options[LETTERS.indexOf(q.ans)]}
                  {q.verify && <> <span className="bt-tag bt-tag-verify">verify</span></>}
                  <div><b>Explanation:</b> {multiline(q.explanation)}</div>
                </div>
              )}
            </div>
            <div className="bt-nav">
              <button className="bt-btn" disabled={qIndex === 1} onClick={() => goTo(qIndex - 1)}>
                ← Previous
              </button>
              <button className="bt-btn" disabled={!chosen} onClick={clear}>
                {practice ? "Try again" : "Clear response"}
              </button>
              <button className="bt-btn bt-primary" disabled={qIndex === total} onClick={() => goTo(qIndex + 1)}>
                Next →
              </button>
            </div>
          </div>

          <aside className="bt-card bt-palette">{palette}</aside>
        </div>

        <div
          className={`bt-drawer-backdrop${drawerOpen ? " open" : ""}`}
          onClick={() => setDrawerOpen(false)}
          aria-hidden="true"
        />
        <aside
          id="bt-drawer"
          className={`bt-drawer${drawerOpen ? " open" : ""}`}
          aria-hidden={!drawerOpen}
          aria-label="Questions"
        >
          <div className="bt-drawer-head">
            <b>Questions</b>
            <span className="bt-muted">Answered {answeredCount}/{total}</span>
            <button className="bt-drawer-close" aria-label="Close question list" onClick={() => setDrawerOpen(false)}>
              ✕
            </button>
          </div>
          {drawerOpen && palette}
        </aside>
      </div>
    );
  }

  const deleteAttempt = (attemptNo) => {
    setHistory((h) => ({
      ...h,
      deleted: (h.deleted || 0) + 1,
      records: h.records.filter((r) => r.attemptNo !== attemptNo),
    }));
    if (viewing === attemptNo) setViewing(null);
    setDeleting(null);
  };

  const deleteModal = deleting != null && (
    <DeleteModal
      onCancel={() => setDeleting(null)}
      onConfirm={() => deleteAttempt(deleting)}
    />
  );

  /* ═══════════════ Analysis of one attempt ═══════════════ */
  if (viewing != null) {
    const idx = graded.findIndex((g) => g.rec.attemptNo === viewing);
    if (idx !== -1) {
      return (
        <>
          <Analysis
            TEST={TEST}
            graded={graded}
            idx={idx}
            onBack={() => setViewing(null)}
            onNew={startAttempt}
            onDelete={() => setDeleting(viewing)}
          />
          {deleteModal}
        </>
      );
    }
  }

  /* ═══════════════ Dashboard ═══════════════ */
  const best = graded.reduce((m, g) => Math.max(m, g.res.score), -Infinity);
  const avg = graded.length ? graded.reduce((s, g) => s + g.res.score, 0) / graded.length : 0;
  const abandoned = history.attemptsStarted - history.records.length - history.deleted;

  return (
    <div className="bt-root">
      <style>{styles}</style>
      {picker}
      <div className="bt-card">
        <h2 className="bt-title">{TEST.title}</h2>
        <p className="bt-sub">{TEST.subtitle}</p>
        <ul className="bt-rules">
          <li>Time: <b>{TEST.durationMin % 60 ? `${TEST.durationMin} minutes` : `${TEST.durationMin / 60} hours`}</b>. The test submits itself when time runs out. The clock stops when you press <b>Pause</b> or close the test.</li>
          {realE ? (
            <li>Correct <b>+1</b> · Wrong <b>−⅓</b> · Left blank <b>0</b>. (E) is a real option here: choose it when none of A to D is right, or when two or more are.</li>
          ) : (
            <li>Correct <b>+1</b> · Wrong <b>−⅓</b> · Left blank <b>−⅓</b> · (E) "Question not attempted" <b>0</b>.</li>
          )}
          <li>Every attempt is recorded and the attempt count can never be reset. Starting a test counts as an attempt even if you leave it without submitting. A single attempt can be deleted with the password.</li>
          <li className="bt-warn">
            {TEST.keyText || (
              <>
                The answer key is self-prepared, not official.{TEST.keyNote ? ` ${TEST.keyNote}` : ""} Questions tagged <b>verify</b> are mostly late-2026 current affairs and should be cross-checked.
              </>
            )}
          </li>
        </ul>
        <div className="bt-actions">
          <button className="bt-btn bt-primary" onClick={startAttempt}>
            Start attempt #{history.attemptsStarted + 1}
          </button>
          {allowPractice && (
            <button className="bt-btn" onClick={startPractice}>
              Start practice (show answers)
            </button>
          )}
        </div>
        {allowPractice && (
          <p className="bt-muted">
            Practice shows the answer and explanation as soon as you pick an option. It has no time limit and is not
            counted as an attempt.
          </p>
        )}
      </div>

      <div className="bt-card">
        <h3 className="bt-h3">Attempt history</h3>
        <div className="bt-stats">
          <Stat label="Attempts" value={history.attemptsStarted} />
          <Stat label="Submitted" value={history.records.length} />
          <Stat label="Not submitted" value={abandoned} />
          {history.deleted > 0 && <Stat label="Deleted" value={history.deleted} />}
          <Stat label="Best score" value={graded.length ? best.toFixed(2) : "—"} tone="ok" />
          <Stat label="Average score" value={graded.length ? avg.toFixed(2) : "—"} />
        </div>
        {graded.length === 0 ? (
          <p className="bt-muted">No submitted attempts yet.</p>
        ) : (
          <>
            <ScoreTrend graded={graded} max={total} />
            <table className="bt-table bt-history">
              <thead>
                <tr>
                  <th>#</th><th>Date</th><th>Score</th><th>Correct</th><th>Wrong</th>
                  {!realE && <th>(E)</th>}<th>Blank</th><th>Accuracy</th><th>Time</th><th />
                </tr>
              </thead>
              <tbody>
                {[...graded].reverse().map(({ rec, res }) => (
                  <tr key={rec.attemptNo}>
                    <td className="bt-c-no" data-label="Attempt">#{rec.attemptNo}</td>
                    <td className="left bt-c-date" data-label="Date">{fmtDate(rec.submittedAt)}{rec.autoSubmitted ? " (time up)" : ""}</td>
                    <td className="bt-c-score" data-label="Score"><b>{res.score.toFixed(2)}</b></td>
                    <td className="ok" data-label="Correct">{res.correct}</td>
                    <td className="bad" data-label="Wrong">{res.wrong}</td>
                    {!realE && <td data-label="(E)">{res.e}</td>}
                    <td data-label="Blank">{res.blank}</td>
                    <td data-label="Accuracy">{res.accuracy.toFixed(0)}%</td>
                    <td data-label="Time">{fmtDur(res.duration)}</td>
                    <td className="bt-row-actions">
                      <button className="bt-link" onClick={() => setViewing(rec.attemptNo)}>
                        Analysis →
                      </button>
                      <button
                        className="bt-link bt-link-danger"
                        onClick={() => setDeleting(rec.attemptNo)}
                        aria-label={`Delete attempt ${rec.attemptNo}`}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </>
        )}
      </div>
      {deleteModal}
    </div>
  );
}

function Stat({ label, value, tone }) {
  return (
    <div className={`bt-stat${tone ? " " + tone : ""}`}>
      <span>{label}</span>
      <b>{value}</b>
    </div>
  );
}

function ScoreTrend({ graded, max, highlight }) {
  if (graded.length < 2) return null;
  return (
    <div className="bt-trend" aria-label="Score by attempt">
      {graded.map(({ rec, res }) => {
        const h = Math.max(2, (Math.max(0, res.score) / max) * 100);
        return (
          <div key={rec.attemptNo} className="bt-trend-col" title={`Attempt #${rec.attemptNo}: ${res.score.toFixed(2)}`}>
            <span className="bt-trend-val">{res.score.toFixed(0)}</span>
            <div className={`bt-trend-bar${rec.attemptNo === highlight ? " hl" : ""}`} style={{ height: `${h}%` }} />
            <span className="bt-trend-lbl">#{rec.attemptNo}</span>
          </div>
        );
      })}
    </div>
  );
}

function DeleteModal({ onCancel, onConfirm }) {
  const [value, setValue] = useState("");
  const inputRef = useRef(null);

  useEffect(() => {
    inputRef.current?.focus();
    const onKey = (e) => e.key === "Escape" && onCancel();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onCancel]);

  // Matching password deletes; anything else just closes the modal.
  const submit = (e) => {
    e.preventDefault();
    if (value.trim() === todayDDMMYYYY()) onConfirm();
    else onCancel();
  };

  return (
    <div className="bt-root bt-modal-backdrop" onMouseDown={(e) => e.target === e.currentTarget && onCancel()}>
      <form className="bt-modal" role="dialog" aria-modal="true" aria-label="Delete attempt" onSubmit={submit}>
        <input
          ref={inputRef}
          className="bt-input"
          type="password"
          autoComplete="off"
          aria-label="Password"
          value={value}
          enterKeyHint="done"
          onChange={(e) => setValue(e.target.value)}
        />
        <button type="submit" className="bt-btn bt-del-btn">
          Delete
        </button>
      </form>
    </div>
  );
}

function Analysis({ TEST, graded, idx, onBack, onNew, onDelete }) {
  const { rec, res } = graded[idx];
  const realE = paperHasRealE(TEST);
  const prev = idx > 0 ? graded[idx - 1] : null;
  const [filter, setFilter] = useState("all");
  const [subject, setSubject] = useState("all");
  const listRef = useRef(null);
  const subjOf = (q) => q.subject.split(" · ")[0];
  const pickSubject = (s) => {
    setSubject(s);
    listRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const delta = prev ? res.score - prev.res.score : null;

  const slowest = useMemo(
    () =>
      TEST.questions
        .map((q) => ({ q, t: rec.times?.[q.id] || 0 }))
        .filter((x) => x.t > 0)
        .sort((a, b) => b.t - a.t)
        .slice(0, 5),
    [TEST, rec],
  );

  // How each question went in the other attempts, oldest first.
  const otherAttempts = graded.filter((_, i) => i !== idx);

  const changed = prev
    ? TEST.questions.reduce(
        (acc, q) => {
          const before = outcome(q, prev.rec.answers[q.id]);
          const now = outcome(q, rec.answers[q.id]);
          if (before !== "ok" && now === "ok") acc.fixed += 1;
          if (before === "ok" && now !== "ok") acc.lost += 1;
          return acc;
        },
        { fixed: 0, lost: 0 },
      )
    : null;

  const filters = [
    ["all", "All"],
    ["bad", "Wrong"],
    ["ok", "Correct"],
    ["skip", "Skipped / blank"],
    ["repeat", "Wrong in another attempt too"],
    ...(TEST.questions.some((q) => q.verify) ? [["verify", "Verify key"]] : []),
  ];

  const list = TEST.questions.filter((q) => {
    if (subject !== "all" && subjOf(q) !== subject) return false;
    const o = outcome(q, rec.answers[q.id]);
    if (filter === "bad") return o === "bad";
    if (filter === "ok") return o === "ok";
    if (filter === "skip") return o === "e" || o === "blank";
    if (filter === "verify") return q.verify;
    if (filter === "repeat")
      return o === "bad" && otherAttempts.some((g) => outcome(q, g.rec.answers[q.id]) === "bad");
    return true;
  });

  const subjects = Object.entries(res.bySubject).sort(
    (a, b) => a[1].marks / a[1].total - b[1].marks / b[1].total,
  );
  const sel = subject !== "all" ? res.bySubject[subject] : null;

  return (
    <div className="bt-root">
      <style>{styles}</style>
      <div className="bt-card">
        <div className="bt-result-head">
          <div>
            <h2 className="bt-title">Attempt #{rec.attemptNo} · Solution analysis</h2>
            <p className="bt-sub">
              Submitted {fmtDate(rec.submittedAt)}
              {rec.autoSubmitted ? " (auto-submitted when time ran out)" : ""} · Time taken {fmtDur(res.duration)}
            </p>
          </div>
          <div className="bt-actions">
            <button className="bt-btn" onClick={onBack}>← All attempts</button>
            <button className="bt-btn bt-danger-outline" onClick={onDelete}>Delete attempt</button>
            <button className="bt-btn bt-primary" onClick={onNew}>Start new attempt</button>
          </div>
        </div>

        <div className="bt-stats">
          <Stat label="Score" value={`${res.score.toFixed(2)} / ${TEST.questions.length}`} />
          <Stat label="Correct (+1 each)" value={res.correct} tone="ok" />
          <Stat label="Wrong (−⅓ each)" value={res.wrong} tone="bad" />
          {!realE && <Stat label="Marked (E)" value={res.e} />}
          <Stat
            label={realE ? "Blank (0 each)" : "Blank (−⅓ each)"}
            value={res.blank}
            tone={res.blank && !realE ? "bad" : undefined}
          />
          <Stat label="Accuracy" value={`${res.accuracy.toFixed(1)}%`} />
          <Stat label="Marks lost to penalty" value={res.penalty.toFixed(2)} tone="bad" />
          {delta != null && (
            <Stat
              label={`vs attempt #${prev.rec.attemptNo}`}
              value={`${delta >= 0 ? "+" : ""}${delta.toFixed(2)}`}
              tone={delta >= 0 ? "ok" : "bad"}
            />
          )}
        </div>

        {changed && (
          <p className="bt-muted">
            Compared with attempt #{prev.rec.attemptNo}: <b className="ok">{changed.fixed}</b> question(s) newly correct,{" "}
            <b className="bad">{changed.lost}</b> question(s) that were correct before are now wrong or skipped.
          </p>
        )}

        <ScoreTrend graded={graded} max={TEST.questions.length} highlight={rec.attemptNo} />
      </div>

      <div className="bt-card">
        <h3 className="bt-h3">Subject-wise marks (weakest first)</h3>
        <p className="bt-muted bt-note">
          Marks per subject use the paper's rule: +1 correct, −⅓ wrong, {realE ? "0 blank" : "−⅓ blank, 0 for (E)"}. Click a subject to see its questions.
        </p>
        <div className="bt-table-scroll">
        <table className="bt-table bt-subject-table">
          <thead>
            <tr>
              <th className="left">Subject</th><th>Qs</th><th>Correct</th><th>Wrong</th>
              {!realE && <th>(E)</th>}<th>Blank</th><th>Accuracy</th><th>Penalty</th><th>Marks</th><th>%</th><th>Time</th>
            </tr>
          </thead>
          <tbody>
            {subjects.map(([s, v]) => {
              const att = v.correct + v.wrong;
              return (
                <tr
                  key={s}
                  className={`bt-row-click${subject === s ? " active" : ""}`}
                  onClick={() => pickSubject(s)}
                  title={`Show ${s} questions`}
                >
                  <td className="left">{s}</td>
                  <td>{v.total}</td>
                  <td className="ok">{v.correct}</td>
                  <td className="bad">{v.wrong}</td>
                  {!realE && <td>{v.e}</td>}
                  <td>{v.blank}</td>
                  <td>{att ? `${Math.round((v.correct * 100) / att)}%` : "—"}</td>
                  <td className="bad">{v.penalty ? `−${v.penalty.toFixed(2)}` : "0"}</td>
                  <td><b>{v.marks.toFixed(2)}</b> / {v.total}</td>
                  <td>{Math.round((Math.max(0, v.marks) * 100) / v.total)}%</td>
                  <td>{v.time ? fmtDur(v.time) : "—"}</td>
                </tr>
              );
            })}
          </tbody>
          <tfoot>
            <tr>
              <td className="left"><b>Total</b></td>
              <td>{TEST.questions.length}</td>
              <td className="ok">{res.correct}</td>
              <td className="bad">{res.wrong}</td>
              {!realE && <td>{res.e}</td>}
              <td>{res.blank}</td>
              <td>{res.accuracy.toFixed(0)}%</td>
              <td className="bad">{res.penalty ? `−${res.penalty.toFixed(2)}` : "0"}</td>
              <td><b>{res.score.toFixed(2)}</b> / {TEST.questions.length}</td>
              <td>{Math.round((Math.max(0, res.score) * 100) / TEST.questions.length)}%</td>
              <td>{fmtDur(res.duration)}</td>
            </tr>
          </tfoot>
        </table>
        </div>
        {slowest.length > 0 && (
          <p className="bt-muted">
            Most time spent on:{" "}
            {slowest.map(({ q, t }, i) => (
              <React.Fragment key={q.id}>
                {i > 0 && ", "}Q{numOf(q)} ({fmtDur(t)}, {outcome(q, rec.answers[q.id]) === "ok" ? "correct" : "not correct"})
              </React.Fragment>
            ))}
          </p>
        )}
      </div>

      <div className="bt-filters bt-subjects" ref={listRef}>
        <span className="bt-filter-lbl">Subject</span>
        <button className={`bt-chip${subject === "all" ? " active" : ""}`} onClick={() => setSubject("all")}>
          All · {res.score.toFixed(2)}/{TEST.questions.length}
        </button>
        {Object.entries(res.bySubject).map(([s, v]) => (
          <button key={s} className={`bt-chip${subject === s ? " active" : ""}`} onClick={() => setSubject(s)}>
            {s} · {v.marks.toFixed(2)}/{v.total}
          </button>
        ))}
      </div>

      {sel && (
        <div className="bt-card bt-subj-summary">
          <b>{subject}</b>: {sel.marks.toFixed(2)} / {sel.total} marks · <span className="ok">{sel.correct} correct</span> ·{" "}
          <span className="bad">{sel.wrong} wrong</span> · {realE ? "" : `${sel.e} marked (E) · `}{sel.blank} blank
          {sel.time ? ` · ${fmtDur(sel.time)} spent` : ""}
        </div>
      )}

      <div className="bt-filters">
        <span className="bt-filter-lbl">Show</span>
        {filters.map(([k, label]) => (
          <button key={k} className={`bt-chip${filter === k ? " active" : ""}`} onClick={() => setFilter(k)}>
            {label}
          </button>
        ))}
        <span className="bt-muted bt-count">{list.length} question(s)</span>
      </div>

      {list.map((q) => {
        const a = rec.answers[q.id];
        const o = outcome(q, a);
        const t = rec.times?.[q.id];
        return (
          <div key={q.id} className={`bt-card bt-q bt-${o}`}>
            <div className="bt-qhead">
              <span className="bt-qnum">Q{numOf(q)}</span>
              <span className="bt-tag">{q.subject}</span>
              {q.verify && <span className="bt-tag bt-tag-verify">verify</span>}
              <span className="bt-yours">
                Your answer: <b>{a || "blank"}</b> · Key: <b>{q.ans}</b>
                {" · "}
                <b className={o === "ok" ? "ok" : o === "bad" || (o === "blank" && !realE) ? "bad" : ""}>
                  {o === "ok" ? "+1" : o === "e" || (o === "blank" && realE) ? "0" : "−⅓"}
                </b>
                {t ? ` · ${fmtDur(t)}` : ""}
              </span>
            </div>
            <p className="bt-qtext">{multiline(q.question)}</p>
            <div className="bt-opts">
              {q.options.map((opt, i) => {
                const L = LETTERS[i];
                const cls = L === q.ans ? " correct" : L === a ? " wrong" : "";
                return (
                  <div key={L} className={`bt-opt static${cls}`}>
                    <span className="bt-opt-key">({L})</span>
                    <span>{opt}</span>
                  </div>
                );
              })}
            </div>
            <div className="bt-expl">
              <b>Solution:</b> {multiline(q.explanation)}
              {otherAttempts.length > 0 && (
                <div className="bt-qhist">
                  Other attempts:{" "}
                  {otherAttempts.map((g) => {
                    const oo = outcome(q, g.rec.answers[q.id]);
                    return (
                      <span key={g.rec.attemptNo} className={`bt-pill ${oo}`} title={`Answer: ${g.rec.answers[q.id] || "blank"}`}>
                        #{g.rec.attemptNo} {oo === "ok" ? "✓" : oo === "bad" ? "✗" : "–"}
                      </span>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}

const styles = `
.bt-picker { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 12px; }
.bt-root {
  --ink:#1a2233; --muted:#5b6472; --line:#e2e6ee; --surface:#fff; --bg:#f7f8fb;
  --primary:#2d4a8a; --primary-soft:#eaf0fb; --ok:#1a7f5a; --ok-bg:#e8f5ee;
  --bad:#c0392b; --bad-bg:#fbecea; --warn:#9a6a00; --warn-bg:#fdf3d8;
  font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Helvetica,Arial,sans-serif;
  color:var(--ink); max-width:1100px; margin:12px auto; padding:0 16px 40px; line-height:1.55; -webkit-text-size-adjust:100%; text-size-adjust:100%;
}
.bt-root *{box-sizing:border-box}
.bt-card{background:var(--surface);border:1px solid var(--line);border-radius:12px;padding:18px 20px;margin-bottom:14px}
.bt-title{margin:0 0 4px;font-size:22px}
.bt-h3{margin:0 0 12px;font-size:17px}
.bt-sub{margin:0;color:var(--muted);font-size:14px}
.bt-muted{color:var(--muted);font-size:14px}
.ok{color:var(--ok)} .bad{color:var(--bad)}
.bt-rules{padding-left:20px;margin:16px 0 20px}
.bt-rules li{margin-bottom:6px}
.bt-warn{color:var(--warn)}
.bt-btn{border:1px solid var(--line);background:var(--surface);color:var(--ink);font:inherit;font-size:14px;font-weight:600;padding:8px 14px;border-radius:8px;cursor:pointer}
.bt-btn:hover:not(:disabled){border-color:var(--primary);color:var(--primary)}
.bt-btn:disabled{opacity:.4;cursor:default}
.bt-primary{background:var(--primary);border-color:var(--primary);color:#fff}
.bt-primary:hover:not(:disabled){color:#fff;filter:brightness(1.1)}
.bt-link{border:0;background:none;color:var(--primary);font:inherit;font-size:13px;font-weight:600;cursor:pointer;padding:0}
.bt-link-danger{color:var(--bad);margin-left:12px}
.bt-row-actions{white-space:nowrap}
.bt-danger-outline{color:var(--bad);border-color:var(--bad)}
.bt-danger-outline:hover:not(:disabled){background:var(--bad-bg);color:var(--bad)!important;border-color:var(--bad)!important}
.bt-modal-backdrop{position:fixed;inset:0;z-index:2000;max-width:none;margin:0;padding:16px;background:rgba(15,20,30,.5);display:flex;align-items:center;justify-content:center}
.bt-modal{background:var(--surface);border-radius:12px;padding:20px;width:min(420px,100%);box-shadow:0 12px 40px rgba(0,0,0,.25)}
.bt-input{width:100%;font:inherit;font-size:18px;letter-spacing:.15em;padding:9px 12px;border:1px solid var(--line);border-radius:8px}
.bt-modal{display:flex;gap:8px;align-items:stretch}
.bt-modal .bt-input{flex:1;min-width:0;font-size:16px}
.bt-del-btn{flex:0 0 auto;background:var(--bad);border-color:var(--bad);color:#fff;min-height:44px;padding:0 18px;touch-action:manipulation;-webkit-tap-highlight-color:transparent}
.bt-del-btn:hover{color:#fff!important;border-color:var(--bad)!important;filter:brightness(1.08)}
.bt-del-btn:active{transform:scale(.96)}
.bt-input:focus{outline:2px solid var(--primary);outline-offset:1px}
.bt-actions{display:flex;gap:8px;flex-wrap:wrap}

.bt-topbar{position:sticky;top:var(--app-header-h,0px);z-index:2;display:flex;align-items:center;gap:16px;flex-wrap:wrap;background:var(--surface);border:1px solid var(--line);border-radius:12px;padding:10px 16px;margin-bottom:14px}
.bt-topbar-title{font-weight:700;flex:1}
.bt-timer{font-variant-numeric:tabular-nums;font-weight:700}
.bt-timer.low{color:var(--bad)}
.bt-paused{text-align:center;padding:40px 20px}
.bt-paused-clock{margin:18px 0 4px;font-size:30px;font-weight:700;font-variant-numeric:tabular-nums}

.bt-layout{display:grid;grid-template-columns:1fr 300px;gap:14px;align-items:start}
@media (max-width:860px){.bt-layout{grid-template-columns:1fr}}
.bt-burger{display:none;flex-direction:column;justify-content:center;gap:4px;width:40px;height:38px;padding:0 10px;border:1px solid var(--line);border-radius:8px;background:var(--surface);cursor:pointer}
.bt-burger span{display:block;height:2px;background:var(--ink);border-radius:2px}
.bt-drawer,.bt-drawer-backdrop{display:none}
@media (max-width:860px){
  .bt-palette{display:none}
  .bt-burger{display:flex}
  .bt-topbar{gap:8px;padding:8px 12px}
  .bt-topbar .bt-btn{padding:8px 10px}
  .bt-wide{display:none}
  .bt-topbar-title{flex-basis:100%;font-size:14px}
  .bt-topbar .bt-btn.bt-primary{margin-left:auto}
  .bt-drawer-backdrop{display:block;position:fixed;inset:0;z-index:1000;background:rgba(15,20,30,.45);opacity:0;pointer-events:none;transition:opacity .2s}
  .bt-drawer-backdrop.open{opacity:1;pointer-events:auto}
  .bt-drawer{display:flex;flex-direction:column;position:fixed;top:0;right:0;bottom:0;z-index:1001;width:min(320px,86vw);background:var(--surface);box-shadow:-8px 0 24px rgba(0,0,0,.18);padding:14px;transform:translateX(100%);visibility:hidden;transition:transform .22s ease,visibility 0s linear .22s}
  .bt-drawer.open{transform:none;visibility:visible;transition:transform .22s ease}
  .bt-drawer .bt-grid{grid-template-columns:repeat(6,1fr);gap:6px;max-height:none;overflow:auto;flex:1;align-content:start}
  .bt-drawer .bt-cell{font-size:14px;padding:9px 0}
}
.bt-drawer-head{display:flex;align-items:center;gap:10px;margin-bottom:12px}
.bt-drawer-close{margin-left:auto;border:1px solid var(--line);background:var(--surface);border-radius:8px;width:34px;height:34px;font-size:15px;cursor:pointer;color:var(--ink)}
/* Animate the card's contents, not the card: a transform on the card would
   un-pin the fixed .bt-nav inside it while the animation runs. */
.bt-swipe{touch-action:pan-y}
.bt-swipe>:not(.bt-nav){animation:bt-in .18s ease-out}
@keyframes bt-in{from{opacity:.4;transform:translateX(6px)}to{opacity:1;transform:none}}
.bt-swipe-hint{display:none;margin-left:auto;font-size:12px;color:var(--muted)}
@media (hover:none) and (pointer:coarse){.bt-swipe-hint{display:inline}}
@media (prefers-reduced-motion:reduce){.bt-swipe>:not(.bt-nav){animation:none}.bt-drawer,.bt-drawer-backdrop{transition:none!important}}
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
@media (max-width:860px){
  .bt-nav{position:fixed;left:0;right:0;bottom:0;z-index:10;margin:0;padding:8px 10px calc(8px + env(safe-area-inset-bottom,0px));background:var(--surface);border-top:1px solid var(--line);box-shadow:0 -2px 10px rgba(0,0,0,.08)}
  .bt-nav .bt-btn{flex:1 1 auto;min-height:44px;padding:8px;white-space:nowrap;touch-action:manipulation}
  .bt-layout{padding-bottom:calc(64px + env(safe-area-inset-bottom,0px))}
}

.bt-palette{position:sticky;top:calc(var(--app-header-h,0px) + 70px)}
.bt-legend{display:flex;gap:12px;font-size:12px;color:var(--muted);margin-bottom:10px;flex-wrap:wrap}
.sw{display:inline-block;width:12px;height:12px;border-radius:3px;border:1px solid var(--line);vertical-align:-2px;margin-right:3px}
.sw.answered{background:var(--ok);border-color:var(--ok)}
.sw.wrong{background:var(--bad);border-color:var(--bad)}
.sw.e{background:var(--warn-bg);border-color:var(--warn)}
.bt-grid{display:grid;grid-template-columns:repeat(10,1fr);gap:4px;max-height:60vh;overflow:auto}
.bt-cell{font:inherit;font-size:11px;padding:4px 0;border:1px solid var(--line);border-radius:5px;background:var(--surface);cursor:pointer;color:var(--ink)}
.bt-cell.answered{background:var(--ok);border-color:var(--ok);color:#fff}
.bt-cell.wrong{background:var(--bad);border-color:var(--bad);color:#fff}
.bt-cell.e{background:var(--warn-bg);border-color:var(--warn)}
.bt-cell.current{outline:2px solid var(--primary);outline-offset:1px}

.bt-result-head{display:flex;justify-content:space-between;align-items:flex-start;gap:12px;margin-bottom:14px;flex-wrap:wrap}
.bt-stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:10px;margin-bottom:14px}
.bt-stat{border:1px solid var(--line);border-radius:10px;padding:10px 12px;display:flex;flex-direction:column}
.bt-stat span{font-size:12px;color:var(--muted)}
.bt-stat b{font-size:20px;font-variant-numeric:tabular-nums}
.bt-stat.ok b{color:var(--ok)}
.bt-stat.bad b{color:var(--bad)}
.bt-table{width:100%;border-collapse:collapse;font-size:14px}
.bt-table th,.bt-table td{text-align:right;padding:6px 8px;border-bottom:1px solid var(--line);font-variant-numeric:tabular-nums}
.bt-table th{font-size:12px;color:var(--muted);font-weight:600}
.bt-table .left,.bt-table th:first-child,.bt-table td:first-child{text-align:left}

.bt-qtext,.bt-opt,.bt-expl,.bt-rules,.bt-sub{overflow-wrap:anywhere}
.bt-table-scroll{overflow-x:auto;-webkit-overflow-scrolling:touch;margin:0 -4px}
.bt-subject-table{min-width:640px}

/* Phones: stop any element from widening the page (Safari zooms out otherwise). */
@media (max-width:600px){
  .bt-root{padding:0 10px 32px;margin-top:8px}
  .bt-card{padding:14px}
  .bt-title{font-size:19px}
  .bt-rules{padding-left:18px;font-size:14px}
  .bt-stats{grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}
  .bt-stat{padding:8px 10px}
  .bt-stat b{font-size:18px}
  .bt-result-head .bt-actions{width:100%}
  .bt-result-head .bt-actions .bt-btn{flex:1 1 auto}
  .bt-yours{margin-left:0;flex-basis:100%}
  .bt-count{margin-left:0;flex-basis:100%}

  /* Attempt history: one card per attempt instead of a 10-column table. */
  .bt-history thead{display:none}
  .bt-history,.bt-history tbody{display:block}
  .bt-history tr{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px 10px;padding:12px 0;border-bottom:1px solid var(--line)}
  .bt-history td{display:flex;flex-direction:column;align-items:flex-start;text-align:left!important;border:0;padding:0;min-width:0}
  .bt-history td[data-label]::before{content:attr(data-label);font-size:11px;color:var(--muted);font-weight:600}
  .bt-history .bt-c-no{grid-column:1;font-weight:700;color:var(--primary)}
  .bt-history .bt-c-date{grid-column:2 / 4}
  .bt-history .bt-c-score b{font-size:17px}
  .bt-history .bt-row-actions{grid-column:1 / -1;flex-direction:row;justify-content:space-between;padding-top:4px}
  .bt-history .bt-row-actions .bt-link{font-size:14px;padding:6px 0;margin:0}
}
.bt-trend{display:flex;align-items:flex-end;gap:8px;height:130px;padding:6px 0 0;margin-bottom:14px;border-bottom:1px solid var(--line);overflow-x:auto}
.bt-trend-col{display:flex;flex-direction:column;align-items:center;justify-content:flex-end;height:100%;min-width:34px}
.bt-trend-bar{width:22px;background:#b8c6e6;border-radius:4px 4px 0 0}
.bt-trend-bar.hl{background:var(--primary)}
.bt-trend-val{font-size:11px;color:var(--muted)}
.bt-trend-lbl{font-size:11px;color:var(--muted);margin-top:2px}

.bt-note{margin:-6px 0 10px;font-size:13px}
.bt-row-click{cursor:pointer}
.bt-row-click:hover td{background:var(--primary-soft)}
.bt-row-click.active td{background:var(--primary-soft);font-weight:600}
.bt-table tfoot td{border-top:2px solid var(--line);border-bottom:0}
.bt-filter-lbl{font-size:12px;font-weight:700;color:var(--muted);text-transform:uppercase;letter-spacing:.04em;min-width:58px}
.bt-subjects{scroll-margin-top:calc(var(--app-header-h,0px) + 12px)}
.bt-subj-summary{padding:10px 16px;font-size:14px}
.bt-filters{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-bottom:12px}
.bt-chip{font:inherit;font-size:13px;font-weight:600;padding:6px 12px;border-radius:999px;border:1px solid var(--line);background:var(--surface);color:var(--muted);cursor:pointer}
.bt-chip.active{background:var(--primary);border-color:var(--primary);color:#fff}
.bt-count{margin-left:auto}
.bt-q.bt-ok{border-left:4px solid var(--ok)}
.bt-q.bt-bad{border-left:4px solid var(--bad)}
.bt-q.bt-e,.bt-q.bt-blank{border-left:4px solid var(--line)}
.bt-yours{margin-left:auto;font-size:13px;color:var(--muted)}
.bt-expl{margin:12px 0 0;padding-top:10px;border-top:1px dashed var(--line);font-size:14px;color:var(--muted)}
.bt-qhist{margin-top:8px;display:flex;gap:6px;flex-wrap:wrap;align-items:center}
.bt-pill{font-size:12px;padding:1px 8px;border-radius:999px;border:1px solid var(--line)}
.bt-pill.ok{color:var(--ok);border-color:var(--ok);background:var(--ok-bg)}
.bt-pill.bad{color:var(--bad);border-color:var(--bad);background:var(--bad-bg)}
`;
