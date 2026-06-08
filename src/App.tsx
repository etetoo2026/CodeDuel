import { useEffect, useState } from "react";
import Editor from "@monaco-editor/react";
import * as Diff from "diff";
import { useSessionStore, CHALLENGES } from "./store/sessionStore";

function fmt(s: number) {
  return `${Math.floor(s / 60).toString().padStart(2, "0")}:${(s % 60).toString().padStart(2, "0")}`;
}

export default function App() {
  const { challenge, userCode, timeLeft, running, showDiff,
          setChallenge, setUserCode, startTimer, tick, stopTimer, toggleDiff } = useSessionStore();
  const [duration, setDuration] = useState(30);

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => { tick(); }, 1000);
    return () => clearInterval(id);
  }, [running]);

  const diffLines = challenge
    ? Diff.diffLines(challenge.starterCode, userCode)
    : [];

  if (!challenge) {
    return (
      <div className="min-h-screen bg-gray-950 text-white flex flex-col items-center justify-center gap-6">
        <h1 className="text-3xl font-bold">CodeDuel</h1>
        <p className="text-gray-400">Choose a challenge to begin</p>
        <div className="flex gap-3 flex-wrap justify-center">
          {CHALLENGES.map(c => (
            <button key={c.id} onClick={() => setChallenge(c)}
              className="bg-gray-800 hover:bg-gray-700 border border-gray-700 rounded-lg px-6 py-4 text-left w-64">
              <div className="font-semibold">{c.title}</div>
              <div className="text-xs text-gray-400 mt-1 line-clamp-2">{c.description}</div>
            </button>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-950 text-white flex flex-col">
      <header className="flex items-center gap-4 px-4 py-2 border-b border-gray-800">
        <span className="font-bold">{challenge.title}</span>
        <span className={`ml-auto text-xl font-mono ${timeLeft < 60 && running ? "text-red-400" : "text-green-400"}`}>
          {fmt(timeLeft)}
        </span>
        {!running ? (
          <>
            <select value={duration} onChange={e => setDuration(+e.target.value)}
              className="bg-gray-800 text-sm rounded px-2 py-1 border border-gray-700">
              {[15,30,45,60].map(d => <option key={d} value={d * 60}>{d} min</option>)}
            </select>
            <button onClick={() => startTimer(duration)} className="bg-green-600 hover:bg-green-500 px-3 py-1 rounded text-sm">Start</button>
          </>
        ) : (
          <button onClick={stopTimer} className="bg-red-600 hover:bg-red-500 px-3 py-1 rounded text-sm">Stop</button>
        )}
        <button onClick={toggleDiff} className="bg-blue-600 hover:bg-blue-500 px-3 py-1 rounded text-sm">
          {showDiff ? "Edit" : "Diff"}
        </button>
        <button onClick={() => setChallenge(CHALLENGES[0])} className="text-gray-500 hover:text-gray-300 text-sm">← Back</button>
      </header>

      <div className="flex flex-1 overflow-hidden">
        <div className="w-72 border-r border-gray-800 p-4 text-sm text-gray-300 overflow-y-auto">
          <h2 className="font-semibold mb-2">{challenge.title}</h2>
          <p className="text-gray-400 text-xs leading-relaxed">{challenge.description}</p>
        </div>
        <div className="flex-1 flex overflow-hidden">
          {showDiff ? (
            <div className="flex-1 p-4 font-mono text-xs overflow-auto bg-gray-900">
              {diffLines.map((part, i) => (
                <div key={i} className={part.added ? "bg-green-900/40 text-green-300" : part.removed ? "bg-red-900/40 text-red-300" : "text-gray-400"}>
                  {part.value}
                </div>
              ))}
            </div>
          ) : (
            <Editor
              height="100%"
              language={challenge.language}
              value={userCode}
              onChange={v => setUserCode(v ?? "")}
              theme="vs-dark"
              options={{ fontSize: 14, minimap: { enabled: false } }}
            />
          )}
        </div>
      </div>
    </div>
  );
}
