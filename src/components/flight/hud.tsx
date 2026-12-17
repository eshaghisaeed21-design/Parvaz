import { Pause, Play, Volume2, VolumeX } from "lucide-react";
import { useFlight } from "@/components/flight/store";

const fmt = new Intl.NumberFormat("fa-IR");

export function Hud() {
  const phase = useFlight((s) => s.phase);
  const score = useFlight((s) => s.score);
  const best = useFlight((s) => s.best);
  const newBest = useFlight((s) => s.newBest);
  const showHint = useFlight((s) => s.showHint);
  const muted = useFlight((s) => s.muted);
  const request = useFlight((s) => s.request);
  const toggleMuted = useFlight((s) => s.toggleMuted);

  const showCard = phase === "ready" || phase === "paused" || phase === "crashed";

  return (
    <div className="hud">
      <div className="hud-top">
        <div className="score-block">
          <p className="score-label">{phase === "ready" ? "بهترین" : "مسافت"}</p>
          <p className="score-value">
            {fmt.format(phase === "ready" ? best : score)}
            <span className="score-label"> متر</span>
          </p>
        </div>
        <div className="icon-row">
          <button
            type="button"
            className="icon-btn"
            data-ui="mute"
            aria-label={muted ? "روشن کردن صدا" : "قطع صدا"}
            aria-pressed={muted}
            onClick={toggleMuted}
          >
            {muted ? <VolumeX size={20} strokeWidth={2} /> : <Volume2 size={20} strokeWidth={2} />}
          </button>
          {phase === "playing" || phase === "paused" ? (
            <button
              type="button"
              className="icon-btn"
              data-ui="pause"
              aria-label={phase === "paused" ? "ادامه" : "توقف"}
              onClick={() => request(phase === "paused" ? "resume" : "pause")}
            >
              {phase === "paused" ? <Play size={20} strokeWidth={2} /> : <Pause size={20} strokeWidth={2} />}
            </button>
          ) : null}
        </div>
      </div>

      <div className="hud-bottom">
        {showHint ? <p className="hint-chip">انگشت را نگه دار تا اوج بگیری</p> : null}

        {showCard ? (
          <section className="card card-swap" data-ui="card" aria-live="polite">
            {phase === "ready" ? (
              <>
                <p className="eyebrow">بازی موبایل</p>
                <h1>پرواز</h1>
                <p className="lede">
                  هواپیما خودش جلو می‌رود. صفحه را نگه دار تا بالا بروی و رها کن تا پایین بیاید. به ابرها
                  نخور.
                </p>
                <p className="fine kbd-hint">در رایانه، کلید بالا یا فاصله برای اوج و کلید پایین برای فرود.</p>
                <button type="button" className="btn btn-primary" data-ui="start" onClick={() => request("start")}>
                  شروع
                </button>
              </>
            ) : null}

            {phase === "paused" ? (
              <>
                <p className="eyebrow">توقف</p>
                <h2>مکث</h2>
                <p className="lede">هر وقت خواستی ادامه بده. آسمان سرجایش می‌ماند.</p>
                <button type="button" className="btn btn-primary" data-ui="resume" onClick={() => request("resume")}>
                  ادامه
                </button>
              </>
            ) : null}

            {phase === "crashed" ? (
              <>
                <p className="eyebrow">پایان پرواز</p>
                <h2>فرود سخت</h2>
                {newBest ? <p className="record">رکورد جدید</p> : null}
                <div className="stat-row">
                  <dl className="stat">
                    <dt>مسافت</dt>
                    <dd>{fmt.format(score)}</dd>
                  </dl>
                  <dl className="stat">
                    <dt>بهترین</dt>
                    <dd>{fmt.format(best)}</dd>
                  </dl>
                </div>
                <button type="button" className="btn btn-primary" data-ui="retry" onClick={() => request("restart")}>
                  دوباره
                </button>
              </>
            ) : null}
          </section>
        ) : null}
      </div>
    </div>
  );
}
