import { useEffect, useMemo, useState, useRef } from "react";
import ETHeader from "@/components/ETHeader";

const PERSONAS = [
  { id: "aria", name: "Aria", style: "Professional", color: "#0F2557", initials: "AR" },
  { id: "zara", name: "Zara", style: "Sassy", color: "#B91C1C", initials: "ZA" },
  { id: "milo", name: "Milo", style: "Friendly", color: "#0369A1", initials: "MI" },
  { id: "nova", name: "Nova", style: "Energetic", color: "#7C3AED", initials: "NO" },
  { id: "rex", name: "Rex", style: "Serious", color: "#064E3B", initials: "RE" },
  { id: "sage", name: "Sage", style: "Academic", color: "#92400E", initials: "SA" },
];

const CATEGORIES = ["Markets","Business","Politics","Tech & AI","Startups","Economy","Sports","Weather","Feel Good","Global"];

const LANGUAGES = [
  { code: "hi", label: "Hindi", script: "हिंदी" },
  { code: "ta", label: "Tamil", script: "தமிழ்" },
  { code: "te", label: "Telugu", script: "తెలుగు" },
  { code: "bn", label: "Bengali", script: "বাংলা" },
  { code: "ml", label: "Malayalam", script: "മലയാളം" },
  { code: "kn", label: "Kannada", script: "ಕನ್ನಡ" },
  { code: "isl", label: "ISL", script: "Sign" },
];

const AGENTS = [
  { id: "research", label: "Research agent", letter: "R", color: "#DC2626",
    logs: ["Searching ET archives and web sources...","Found: ET Bureau article — FAME III delay confirmed","Fetching last 3 earnings calls for context...","Cross-referencing Reuters, Bloomberg sources...","Fact checking 4 claims — all verified","Citing 5 sources · research complete"] },
  { id: "image", label: "Image scout agent", letter: "I", color: "#D97706",
    logs: ["Scanning licensed news photo archives...","Found: Ather Energy launch photo (ET, licensed)","Found: EV charging station infographic (SIAM)","Found: FAME subsidy disbursement chart","Flagging 3 images for script injection points"] },
  { id: "thumbnail", label: "Thumbnail agent", letter: "T", color: "#DB2777",
    logs: ["Analysing script for key visual moment...","Selecting headline text for overlay...","Generating thumbnail composition...","Applying ET branding and colour scheme...","Thumbnail ready · 1280x720px"] },
  { id: "script", label: "Script agent", letter: "S", color: "#0891B2",
    logs: ["Ingesting research output...","Writing 90-second broadcast script...","Injecting visual cue markers at timestamps...","Optimising pacing — 127 words per minute","Script complete · 94 seconds"],
    script: `[INTRO — 0:00]\n"The electric revolution was supposed to change everything. But the government just blinked."\n\n[BODY — 0:08]\n"FAME III — India's flagship EV subsidy scheme — has been pushed to Q3 FY27. The delay hit Ather Energy shares by 2.54% today."\n\n[VISUAL CUE: Show Ather Energy stock chart here]\n\n[DATA — 0:32]\n"Your 45 shares are down ₹580 today. But Ather's Q3 deliveries were up 31% year on year."\n\n[VISUAL CUE: Show delivery growth infographic]\n\n[CLOSE — 1:18]\n"Watch for any government statement in the next 48 hours. That's what moves this stock next."` },
  { id: "av", label: "Video & audio agent", letter: "V", color: "#059669",
    logs: ["Generating avatar lip sync from script...","Rendering voice narration — Aria (Professional)...","Injecting image overlays at visual cue points...","Syncing audio track to avatar timeline...","Video rendered · 94 seconds · 1080p"],
    progress: [{ label: "Avatar lip sync", pct: 100 },{ label: "Voice narration", pct: 100 },{ label: "Visual overlays", pct: 100 },{ label: "Audio-video sync", pct: 100 }] },
  { id: "editor", label: "Final editor agent", letter: "E", color: "#7C3AED",
    logs: ["Adding 3-second branded intro sequence...","Appending headline banner at end...","Burning captions into video...","Final quality check — passed","Video ready for output"] },
  { id: "language", label: "Language agent", letter: "L", color: "#0F2557",
    logs: ["Generating parallel versions simultaneously..."],
    langs: [{ label: "Hindi", pct: 100 },{ label: "Tamil", pct: 85 },{ label: "ISL", pct: 60 }] },
];

const AUTOPILOT_TOPICS = [
  { id: 1, source: "Twitter/X", label: "Trending", signal: 94, title: "IPL 2026 — RCB vs MI match tonight triggers ad spend surge", category: "Sports", velocity: "+340% in 2h", status: "queued", thumb: "🏏", platforms: ["instagram","youtube","twitter"] },
  { id: 2, source: "Google Trends", label: "Spiking", signal: 88, title: "Sensex rebounds 800 points after RBI policy surprise", category: "Markets", velocity: "+210% in 1h", status: "generating", thumb: "📈", platforms: ["instagram","youtube","linkedin"] },
  { id: 3, source: "ET Bureau", label: "Breaking", signal: 97, title: "Tata Motors announces ₹15,000 cr EV investment plan", category: "Business", velocity: "Just published", status: "ready", thumb: "🚗", platforms: ["instagram","youtube","twitter","linkedin"] },
  { id: 4, source: "Calendar", label: "Scheduled", signal: 72, title: "Good morning India — feel-good stories to start your Sunday", category: "Feel Good", velocity: "Daily 7am trigger", status: "scheduled", thumb: "☀️", platforms: ["instagram","twitter"] },
  { id: 5, source: "Reddit India", label: "Viral", signal: 81, title: "Why Indian youth is choosing startups over MNCs in 2026", category: "Startups", velocity: "+180% in 3h", status: "queued", thumb: "🚀", platforms: ["youtube","linkedin"] },
];

const POSTED_VIDEOS = [
  { id: 1, title: "RBI holds rate at 6.5% — what it means for your SIP", views: "24.3k", time: "2h ago", platforms: ["IG","YT","LI"], thumb: "📊" },
  { id: 2, title: "IPL auction: Top 5 buys that shocked everyone", views: "61.2k", time: "5h ago", platforms: ["IG","YT"], thumb: "🏏" },
  { id: 3, title: "Tata Motors EV bet — 15k cr plan explained in 60s", views: "102k", time: "1d ago", platforms: ["YT","X","LI"], thumb: "🚗" },
];

const PLATFORM_LABEL = { instagram:"IG", youtube:"YT", twitter:"X", linkedin:"LI" };

const CHUNK_LABELS = ["10s","20s","30s","40s","50s","60s","70s","80s","90s","100s","110s","120s"];

const SINGLE_FINAL_VIDEO_SRC = "/studio-videos/v1final.mp4";
const SINGLE_CHUNK_VIDEOS = [
  { id: "v1", label: "v1", src: "/studio-videos/v1.mp4" },
  { id: "v2", label: "v2", src: "/studio-videos/v2.mp4" },
  { id: "v3", label: "v3", src: "/studio-videos/v3.mp4" },
  { id: "v4", label: "v4", src: "/studio-videos/v4.mp4" },
  { id: "v5", label: "v5", src: "/studio-videos/v5.mp4" },
  { id: "v6", label: "v6", src: "/studio-videos/v6.mp4" },
];

const DEBATE_FINAL_VIDEO_SRC = "/studio-videos/afinal.mp4";
const DEBATE_CHUNK_VIDEOS = [
  { id: "a1", label: "a1", src: "/studio-videos/a1.mp4" },
  { id: "a2", label: "a2", src: "/studio-videos/a2.mp4" },
  { id: "a3", label: "a3", src: "/studio-videos/a3.mp4" },
];

function ChunkPanel({ numChunks, chunkStatuses, chunkProgress, chunksDone, mergeProgress, mergeDone }) {
  return (
    <div style={{ background:"#0B1220", border:"1px solid #1E293B", borderRadius:14, padding:"14px 16px", marginTop:12 }}>
      <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:10 }}>
        <div>
          <p style={{ fontSize:12, fontWeight:600, color:"#E2E8F0", margin:0, fontFamily:"monospace" }}>Chunk rendering</p>
          <p style={{ fontSize:11, color:"#94A3B8", margin:"4px 0 0", fontFamily:"monospace" }}>{numChunks} clips × 10s · parallel render</p>
        </div>
        <div style={{ fontSize:11, color: mergeDone ? "#34D399" : mergeProgress > 0 ? "#D97706" : "#60A5FA", fontFamily:"monospace", fontWeight:600 }}>
          {mergeDone ? "DONE" : mergeProgress > 0 ? "MERGING" : "RENDERING"}
        </div>
      </div>

      {/* Chunk chips bar */}
      <div style={{ display: "flex", alignItems: "center", gap: 4, marginBottom: 10 }}>
        {CHUNK_LABELS.map((label, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 4, flex: 1 }}>
            <div style={{
              flex: 1,
              height: 28,
              borderRadius: 5,
              background: chunksDone > i ? "#1E3A5F" : "#1E293B",
              border: `1px solid ${chunksDone > i ? "#3B82F6" : "#334155"}`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 9,
              color: chunksDone > i ? "#93C5FD" : "#334155",
              fontFamily: "monospace",
              transition: "all 0.3s",
              fontWeight: 600,
            }}>
              {chunksDone > i ? `C${i+1}` : "·"}
            </div>
            {i < CHUNK_LABELS.length - 1 && (
              <div style={{ fontSize: 10, color: chunksDone > i + 1 ? "#3B82F6" : "#1E293B", transition: "color 0.3s" }}>▶</div>
            )}
          </div>
        ))}
        <div style={{ fontSize: 10, color: mergeProgress > 0 ? "#D97706" : "#1E293B", transition: "color 0.3s" }}>⟹</div>
        <div style={{
          width: 52,
          height: 28,
          borderRadius: 5,
          background: mergeDone ? "#064E3B" : mergeProgress > 0 ? "#1C1917" : "#0F172A",
          border: `1px solid ${mergeDone ? "#059669" : mergeProgress > 0 ? "#D97706" : "#334155"}`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 9,
          color: mergeDone ? "#34D399" : mergeProgress > 0 ? "#D97706" : "#334155",
          fontFamily: "monospace",
          fontWeight: 600,
          transition: "all 0.3s",
          flexShrink: 0,
        }}>
          {mergeDone ? "60s ✓" : mergeProgress > 0 ? "..." : "FINAL"}
        </div>
      </div>

      {/* Merge progress bar */}
      {mergeProgress > 0 && (
        <div>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
            <span style={{ fontSize: 10, color: "#64748B", fontFamily: "monospace" }}>Concatenating clips · re-encoding · syncing audio</span>
            <span style={{ fontSize: 10, color: "#D97706", fontFamily: "monospace" }}>{Math.round(mergeProgress)}%</span>
          </div>
          <div style={{ height: 3, background: "#1E293B", borderRadius: 2 }}>
            <div style={{ height: "100%", borderRadius: 2, background: mergeDone ? "#059669" : "linear-gradient(90deg, #D97706, #F59E0B)", width: `${mergeProgress}%`, transition: "width 0.3s" }} />
          </div>
          {!mergeDone && (
            <div style={{ marginTop: 8, display: "flex", gap: 8 }}>
              {["Concat clips","Encode H.264","Sync audio","Burn captions"].map((step, i) => (
                <div key={i} style={{ display: "flex", alignItems: "center", gap: 4 }}>
                  <div style={{ width: 6, height: 6, borderRadius: "50%", background: mergeProgress > i * 25 + 15 ? "#059669" : mergeProgress > i * 25 ? "#D97706" : "#334155", transition: "background 0.3s" }} />
                  <span style={{ fontSize: 9, color: mergeProgress > i * 25 ? "#94A3B8" : "#334155", fontFamily: "monospace" }}>{step}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default function Studio() {
  const [tab, setTab] = useState("manual");
  const [topic, setTopic] = useState("");
  const [format, setFormat] = useState("single");
  const [category, setCategory] = useState("Markets");
  const [selectedPersonas, setSelectedPersonas] = useState(["aria"]);
  const [selectedLangs, setSelectedLangs] = useState(["hi","ta"]);
  const [length, setLength] = useState(60);
  const [complexity, setComplexity] = useState("normal");
  const [biasMeter, setBiasMeter] = useState(false);
  const [sourceTrail, setSourceTrail] = useState(true);
  const [generating, setGenerating] = useState(false);
  const [activeAgent, setActiveAgent] = useState(-1);
  const [completedAgents, setCompletedAgents] = useState([]);
  const [agentLogs, setAgentLogs] = useState({});
  const [showScript, setShowScript] = useState(false);
  const [scriptText, setScriptText] = useState("");
  const [done, setDone] = useState(false);
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [autopilotOn, setAutopilotOn] = useState(true);
  const [approving, setApproving] = useState(null);
  const [approved, setApproved] = useState([]);
  const [skipped, setSkipped] = useState([]);

  // Chunk rendering state
  const [showChunkPanel, setShowChunkPanel] = useState(false);
  const [chunkStatuses, setChunkStatuses] = useState([]); // "waiting" | "rendering" | "done"
  const [chunkProgress, setChunkProgress] = useState([]);
  const [chunksDoneCount, setChunksDoneCount] = useState(0);
  const [mergeProgress, setMergeProgress] = useState(0);
  const [mergeDone, setMergeDone] = useState(false);
  const [renderPhase, setRenderPhase] = useState("idle"); // "idle" | "chunks" | "merging" | "done"

  const typewriterRef = useRef(null);
  const chunkPlayerRef = useRef(null);
  const chunkPlayerInAgentRef = useRef(null);
  const finalPlayerRef = useRef(null);
  const [activeChunk, setActiveChunk] = useState(SINGLE_CHUNK_VIDEOS[0]);

  const numChunks = Math.ceil(length / 10);
  const { finalVideoSrc, chunkVideos, renderChunkCount } = useMemo(() => {
    const isDebate = format === "debate";
    const chunkList = isDebate ? DEBATE_CHUNK_VIDEOS : SINGLE_CHUNK_VIDEOS;
    return {
      finalVideoSrc: isDebate ? DEBATE_FINAL_VIDEO_SRC : SINGLE_FINAL_VIDEO_SRC,
      chunkVideos: chunkList,
      renderChunkCount: chunkList.length,
    };
  }, [format]);
  const isFinalEditorDone = completedAgents.includes("editor");

  useEffect(() => {
    setActiveChunk(chunkVideos[0]);
  }, [chunkVideos]);

  // Treat chunk videos as part of the pipeline: auto-focus the latest completed chunk while rendering.
  useEffect(() => {
    if (!chunkVideos.length) return;
    if (mergeDone) return;
    if (renderPhase === "chunks") {
      const idx = Math.max(0, Math.min(chunksDoneCount - 1, chunkVideos.length - 1));
      if (chunksDoneCount > 0) setActiveChunk(chunkVideos[idx]);
    }
  }, [chunksDoneCount, chunkVideos, mergeDone, renderPhase]);

  const chunkStatusForIndex = (idx) => {
    if (chunkStatuses?.[idx]) return chunkStatuses[idx];
    if (chunksDoneCount > idx) return "done";
    return renderPhase === "chunks" && idx === chunksDoneCount ? "rendering" : "waiting";
  };

  const chunkPctForIndex = (idx) => {
    const p = chunkProgress?.[idx];
    if (typeof p === "number") return Math.round(p);
    return chunkStatusForIndex(idx) === "done" ? 100 : 0;
  };

  const togglePersona = (id) => {
    if (format === "debate") {
      if (selectedPersonas.includes(id)) setSelectedPersonas(selectedPersonas.filter(p => p !== id));
      else if (selectedPersonas.length < 2) setSelectedPersonas([...selectedPersonas, id]);
    } else setSelectedPersonas([id]);
  };

  const toggleLang = (code) => setSelectedLangs(prev => prev.includes(code) ? prev.filter(l => l !== code) : [...prev, code]);

  const addLog = (agentId, log) => setAgentLogs(prev => ({ ...prev, [agentId]: [...(prev[agentId] || []), log] }));

  const typeScript = (text) => {
    setShowScript(true); setScriptText("");
    let i = 0;
    const iv = setInterval(() => { if (i < text.length) { setScriptText(text.slice(0, i+1)); i++; } else clearInterval(iv); }, 18);
    typewriterRef.current = iv;
  };

  // Simulate rendering chunks one by one then merging
  const runChunkRendering = async (n) => {
    setShowChunkPanel(true);
    setRenderPhase("chunks");
    setMergeProgress(0);
    setMergeDone(false);
    setChunksDoneCount(0);

    const initStatuses = Array(n).fill("waiting");
    const initProgress = Array(n).fill(0);
    setChunkStatuses([...initStatuses]);
    setChunkProgress([...initProgress]);

    for (let i = 0; i < n; i++) {
      // Start rendering this chunk
      setChunkStatuses(prev => { const s = [...prev]; s[i] = "rendering"; return s; });

      // Simulate progress 0→100
      for (let p = 0; p <= 100; p += 8) {
        await new Promise(r => setTimeout(r, 60 + Math.random() * 40));
        setChunkProgress(prev => { const cp = [...prev]; cp[i] = Math.min(p, 100); return cp; });
      }

      setChunkProgress(prev => { const cp = [...prev]; cp[i] = 100; return cp; });
      setChunkStatuses(prev => { const s = [...prev]; s[i] = "done"; return s; });
      setChunksDoneCount(i + 1);

      await new Promise(r => setTimeout(r, 200));
    }

    // Now merge phase
    setRenderPhase("merging");
    for (let p = 0; p <= 100; p += 3) {
      await new Promise(r => setTimeout(r, 80 + Math.random() * 40));
      setMergeProgress(Math.min(p, 100));
    }
    setMergeProgress(100);
    setMergeDone(true);
    setRenderPhase("done");
  };

  const runPipeline = async () => {
    if (!topic.trim()) return;
    setGenerating(true);
    setActiveAgent(-1);
    setCompletedAgents([]);
    setAgentLogs({});
    setShowScript(false);
    setScriptText("");
    setDone(false);
    setShowChunkPanel(false);
    setChunkStatuses([]);
    setChunkProgress([]);
    setChunksDoneCount(0);
    setMergeProgress(0);
    setMergeDone(false);
    setRenderPhase("idle");

    for (let i = 0; i < AGENTS.length; i++) {
      const agent = AGENTS[i];
      setActiveAgent(i);
      for (let j = 0; j < agent.logs.length; j++) {
        await new Promise(r => setTimeout(r, 600 + Math.random() * 400));
        addLog(agent.id, agent.logs[j]);
        if (agent.id === "script" && j === 2) { await new Promise(r => setTimeout(r, 800)); typeScript(agent.script); }
      }
      await new Promise(r => setTimeout(r, 400));
      setCompletedAgents(prev => [...prev, agent.id]);

      // After AV agent starts, trigger chunk rendering in parallel
      if (agent.id === "av") {
        runChunkRendering(renderChunkCount);
      }

      if (i < AGENTS.length - 1) await new Promise(r => setTimeout(r, 200));
    }
    setActiveAgent(-1);
    setDone(true);
  };

  const reset = () => {
    setGenerating(false); setActiveAgent(-1); setCompletedAgents([]); setAgentLogs({});
    setShowScript(false); setScriptText(""); setDone(false);
    setShowChunkPanel(false); setChunkStatuses([]); setChunkProgress([]);
    setChunksDoneCount(0); setMergeProgress(0); setMergeDone(false); setRenderPhase("idle");
    if (typewriterRef.current) clearInterval(typewriterRef.current);
  };

  const handleApprove = (id) => {
    setApproving(id);
    setTimeout(() => { setApproved(p => [...p, id]); setApproving(null); }, 1200);
  };

  const handleSkip = (id) => setSkipped(p => [...p, id]);

  const getStatus = (agent, i) => completedAgents.includes(agent.id) ? "done" : activeAgent === i ? "active" : "waiting";

  const Toggle = ({ on, onToggle }) => (
    <button onClick={onToggle} style={{ width: 36, height: 20, borderRadius: 10, background: on ? "#0F2557" : "#E2E8F0", border: "none", cursor: "pointer", position: "relative", transition: "background 0.15s", flexShrink: 0 }}>
      <div style={{ width: 14, height: 14, borderRadius: "50%", background: "#fff", position: "absolute", top: 3, left: on ? 19 : 3, transition: "left 0.15s" }} />
    </button>
  );

  return (
    <div className="min-h-screen bg-background">
      <ETHeader brandTitle="ET Studio" />
      <main className="max-w-5xl xl:max-w-7xl mx-auto px-4 py-6">
        <div className="et-studio-scale">

        {/* Mode tabs */}
        <div style={{ display:"flex", gap:6, marginBottom:"1.25rem", flexWrap:"wrap" }}>
          {[
            ["manual","Manual mode"],
            ["autopilot","Autopilot"],
            ["posted","Posted videos"],
            ["settings","Settings"],
          ].map(([id,label]) => (
            <button
              key={id}
              onClick={() => setTab(id)}
              style={{
                fontSize:12,
                padding:"7px 14px",
                border:"0.5px solid #E2E8F0",
                borderRadius:20,
                cursor:"pointer",
                background: tab===id ? "#D85A30" : "#fff",
                color: tab===id ? "#fff" : "#475569",
                transition:"all 0.15s",
                fontWeight: tab===id ? 500 : 400,
                fontFamily:"inherit",
              }}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Sections */}
        {tab === "manual" && (
          <div style={{ display:"grid", gridTemplateColumns:"360px 1fr", gap:16, alignItems:"stretch", minHeight: 720 }}>
            {/* LEFT */}
            <div style={{ display:"flex", flexDirection:"column", gap:12 }}>
              <div style={{ background:"#fff", border:"0.5px solid #E2E8F0", borderRadius:14, padding:"16px 18px" }}>
                <p style={{ fontSize:11, fontWeight:500, color:"#64748B", letterSpacing:".06em", textTransform:"uppercase", margin:"0 0 8px" }}>Topic</p>
                <div style={{ display:"flex", gap:8, alignItems:"flex-start", marginBottom:12 }}>
                  <textarea
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    placeholder="Paste a headline or type a topic to generate a video script..."
                    style={{
                      flex:1,
                      minHeight:56,
                      resize:"none",
                      fontSize:13,
                      padding:"10px 12px",
                      border:"0.5px solid #E2E8F0",
                      borderRadius:10,
                      fontFamily:"inherit",
                      color:"#0F172A",
                      background:"#fff",
                    }}
                  />
                  <button
                    onClick={() => setTopic("FAME III delayed — what it means for Ather Energy and your holding")}
                    style={{ background:"#D85A30", color:"#fff", border:"none", borderRadius:10, padding:"10px 14px", fontSize:13, fontWeight:500, cursor:"pointer", whiteSpace:"nowrap", fontFamily:"inherit" }}
                  >
                    Use sample
                  </button>
                </div>

                <p style={{ fontSize:11, fontWeight:500, color:"#64748B", letterSpacing:".06em", textTransform:"uppercase", margin:"0 0 8px" }}>Format</p>
                <div style={{ display:"flex", gap:6, marginBottom:12 }}>
                  {[
                    ["single","Single anchor"],
                    ["debate","Debate"],
                    ["chart","Chart explainer"],
                  ].map(([id,label]) => (
                    <button
                      key={id}
                      onClick={() => setFormat(id)}
                      style={{
                        flex:1,
                        padding:8,
                        border:`0.5px solid ${format===id ? "#D85A30" : "#E2E8F0"}`,
                        borderRadius:10,
                        cursor:"pointer",
                        background: format===id ? "#FAECE7" : "#fff",
                        fontSize:12,
                        fontWeight:500,
                        color: format===id ? "#712B13" : "#475569",
                        fontFamily:"inherit",
                      }}
                    >
                      {label}
                    </button>
                  ))}
                </div>

                <p style={{ fontSize:11, fontWeight:500, color:"#64748B", letterSpacing:".06em", textTransform:"uppercase", margin:"0 0 8px" }}>Category</p>
                <div style={{ display:"flex", flexWrap:"wrap", gap:6, marginBottom:12 }}>
                  {CATEGORIES.map((c) => (
                    <button
                      key={c}
                      onClick={() => setCategory(c)}
                      style={{
                        padding:"6px 10px",
                        borderRadius:20,
                        border:`0.5px solid ${category===c ? "#0F2557" : "#E2E8F0"}`,
                        background: category===c ? "#EFF6FF" : "#fff",
                        color: category===c ? "#0F2557" : "#64748B",
                        fontSize:12,
                        cursor:"pointer",
                        fontFamily:"inherit",
                      }}
                    >
                      {c}
                    </button>
                  ))}
                </div>

                <p style={{ fontSize:11, fontWeight:500, color:"#64748B", letterSpacing:".06em", textTransform:"uppercase", margin:"0 0 8px" }}>Persona</p>
                <div style={{ display:"grid", gridTemplateColumns:"repeat(3,minmax(0,1fr))", gap:6, marginBottom:12 }}>
                  {PERSONAS.map((p) => {
                    const sel = selectedPersonas.includes(p.id);
                    return (
                      <button
                        key={p.id}
                        onClick={() => togglePersona(p.id)}
                        style={{
                          border:"0.5px solid #E2E8F0",
                          borderRadius:10,
                          padding:"10px 10px",
                          cursor:"pointer",
                          background: sel ? "#EFF6FF" : "#fff",
                          transition:"all .15s",
                          textAlign:"left",
                          fontFamily:"inherit",
                          outline: sel ? "1px solid #0F2557" : "none",
                        }}
                      >
                        <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:6 }}>
                          <div style={{ width:26, height:26, borderRadius:8, background:p.color, display:"flex", alignItems:"center", justifyContent:"center", fontSize:10, fontWeight:600, color:"#fff" }}>{p.initials}</div>
                          <div style={{ width:8, height:8, borderRadius:"50%", background: sel ? "#0F2557" : "#E2E8F0" }} />
                        </div>
                        <div style={{ fontSize:12, fontWeight:600, color:"#0F172A" }}>{p.name}</div>
                        <div style={{ fontSize:10, color:"#64748B" }}>{p.style}</div>
                      </button>
                    );
                  })}
                </div>

                <p style={{ fontSize:11, fontWeight:500, color:"#64748B", letterSpacing:".06em", textTransform:"uppercase", margin:"0 0 8px" }}>Languages</p>
                <div style={{ display:"grid", gridTemplateColumns:"repeat(3,minmax(0,1fr))", gap:6, marginBottom:12 }}>
                  {LANGUAGES.map((l) => {
                    const sel = selectedLangs.includes(l.code);
                    return (
                      <button
                        key={l.code}
                        onClick={() => toggleLang(l.code)}
                        style={{
                          border:"0.5px solid #E2E8F0",
                          borderRadius:10,
                          padding:"10px 10px",
                          cursor:"pointer",
                          background: sel ? "#FAECE7" : "#fff",
                          textAlign:"left",
                          fontFamily:"inherit",
                          outline: sel ? "1px solid #D85A30" : "none",
                        }}
                      >
                        <div style={{ fontSize:12, fontWeight:600, color:"#0F172A" }}>{l.label}</div>
                        <div style={{ fontSize:10, color:"#64748B" }}>{l.script}</div>
                      </button>
                    );
                  })}
                </div>

                <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between" }}>
                  <button
                    onClick={() => setShowAdvanced(!showAdvanced)}
                    style={{ fontSize:12, color:"#0F2557", background:"none", border:"none", cursor:"pointer", fontFamily:"inherit" }}
                  >
                    {showAdvanced ? "Hide" : "Show"} advanced
                  </button>
                  <span style={{ fontSize:11, color:"#94A3B8" }}>{renderChunkCount} clips × 10s each</span>
                </div>

                {showAdvanced && (
                  <div style={{ marginTop:10 }}>
                    <p style={{ fontSize:11, fontWeight:500, color:"#94A3B8", letterSpacing:"0.08em", textTransform:"uppercase", margin:"0 0 6px" }}>Length</p>
                    <div style={{ display:"flex", alignItems:"center", gap:10 }}>
                      <input type="range" min={30} max={120} step={10} value={length} onChange={e => setLength(Number(e.target.value))} style={{ flex:1, accentColor:"#0F2557" }} />
                      <span style={{ fontSize:13, fontWeight:500, color:"#0F172A", minWidth:36, textAlign:"right" }}>{length}s</span>
                    </div>
                    {/* Clip count visual */}
                    <div style={{ display:"flex", gap:3, marginTop:8 }}>
                    {Array.from({length: renderChunkCount}).map((_, i) => (
                      <div key={i} style={{ flex:1, height:6, borderRadius:3, background:"#0F2557", opacity: 0.3 + (i / renderChunkCount) * 0.7 }} />
                    ))}
                  </div>
                  <p style={{ fontSize:10, color:"#94A3B8", marginTop:4 }}>{renderChunkCount} × 10-second clips will be generated and merged into a {length}s video</p>
                    <div style={{ height:"0.5px", background:"#E2E8F0", margin:"10px 0" }} />
                    <p style={{ fontSize:11, fontWeight:500, color:"#94A3B8", letterSpacing:"0.08em", textTransform:"uppercase", margin:"0 0 6px" }}>Complexity</p>
                    <div style={{ display:"flex", gap:6 }}>
                      {["eli5","normal","expert"].map(c => <button key={c} onClick={() => setComplexity(c)} style={{ flex:1, padding:6, border:`0.5px solid ${complexity===c ? "#0F2557" : "#E2E8F0"}`, borderRadius:6, fontSize:12, color: complexity===c ? "#fff" : "#475569", cursor:"pointer", background: complexity===c ? "#0F2557" : "#fff", fontFamily:"inherit" }}>{c==="eli5"?"ELI5":c==="normal"?"Normal":"Expert"}</button>)}
                    </div>
                    {format==="debate" && (
                      <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", padding:"8px 0" }}>
                        <span style={{ fontSize:13, color:"#475569" }}>Bias meter</span>
                        <Toggle on={biasMeter} onToggle={() => setBiasMeter(!biasMeter)} />
                      </div>
                    )}
                    <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", padding:"6px 0" }}>
                      <span style={{ fontSize:13, color:"#475569" }}>Source trail</span>
                      <Toggle on={sourceTrail} onToggle={() => setSourceTrail(!sourceTrail)} />
                    </div>
                  </div>
                )}
              </div>

              <button onClick={runPipeline} disabled={generating || !topic.trim()} style={{ width:"100%", padding:14, background: generating || !topic.trim() ? "#94A3B8" : "#0F2557", color:"#fff", border:"none", borderRadius:10, fontSize:15, fontWeight:500, cursor: generating || !topic.trim() ? "not-allowed" : "pointer", fontFamily:"inherit" }}>
                {generating ? "Generating..." : `⚡ Generate ${length}s video`}
              </button>
              {!generating && !done && (
                <p style={{ textAlign:"center", fontSize:11, color:"#94A3B8", marginTop:8 }}>{numChunks} clips × 10s will be rendered & merged</p>
              )}
            </div>

            {/* WORKSPACE */}
            <div style={{ background:"#F8F7F4", padding:"1.5rem", overflowY:"auto" }}>
              {/* Output preview (frontend-only) */}
              <div style={{ background:"#fff", border:"0.5px solid #E2E8F0", borderRadius:12, padding:"1rem 1.25rem", marginBottom:14 }}>
                <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:10 }}>
                  <p style={{ fontSize:14, fontWeight:600, color:"#0F172A", margin:0 }}>Studio output</p>
                  <span style={{ fontSize:11, color:"#64748B", fontFamily:"monospace" }}>
                    {done && format !== "debate" ? "FINAL" : renderPhase === "idle" ? "IDLE" : renderPhase.toUpperCase()}
                  </span>
                </div>

                {!done || format === "debate" ? (
                  <div style={{ borderRadius:12, padding:14, background:"#F8F7F4", color:"#94A3B8", fontSize:12, lineHeight:1.6, minHeight: 180, display:"flex", alignItems:"center", justifyContent:"center", textAlign:"center" }}>
                    {format === "debate"
                      ? "Debate final output appears in the Final editor agent block."
                      : "Final video appears here after all agents complete."}
                  </div>
                ) : (
                  <div style={{ borderRadius:12, overflow:"hidden", background:"#0B1220", border:"0.5px solid #E2E8F0" }}>
                    <video ref={finalPlayerRef} controls src={finalVideoSrc} style={{ width:"100%", display:"block" }} />
                  </div>
                )}
              </div>
              {!generating && !done && (
                <div style={{ display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", height:"60%", textAlign:"center", gap:12 }}>
                  <div style={{ width:56, height:56, borderRadius:"50%", background:"#EFF6FF", display:"flex", alignItems:"center", justifyContent:"center" }}>
                    <svg width="24" height="24" fill="none" stroke="#0F2557" strokeWidth="1.5" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><polygon points="10,8 16,12 10,16" fill="#0F2557" stroke="none"/></svg>
                  </div>
                  <p style={{ fontSize:16, fontWeight:500, fontFamily:"'Playfair Display',serif", color:"#0F172A", margin:0 }}>Your studio is ready</p>
                  <p style={{ fontSize:13, color:"#94A3B8", margin:0, maxWidth:280, lineHeight:1.6 }}>Enter a topic on the left and click Generate to watch the AI agents create your video in real time.</p>
                </div>
              )}

              {(generating || done) && (
                <>
                  <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:"1rem" }}>
                    <div>
                      <p style={{ fontSize:18, fontWeight:500, fontFamily:"'Playfair Display',serif", color:"#0F172A", margin:"0 0 2px" }}>Agent pipeline — live</p>
                      <p style={{ fontSize:13, color:"#94A3B8", margin:0 }}>Watch the agents work in real time</p>
                    </div>
                    {done && <button onClick={reset} style={{ fontSize:13, color:"#0F2557", background:"none", border:"0.5px solid #E2E8F0", borderRadius:8, padding:"6px 14px", cursor:"pointer", fontFamily:"inherit" }}>New video</button>}
                  </div>

                  <div style={{ display:"flex", gap:4, marginBottom:"1.5rem" }}>
                    {AGENTS.map((a,i) => <div key={a.id} style={{ flex:1, height:3, borderRadius:2, background: completedAgents.includes(a.id) ? "#059669" : activeAgent===i ? "#0F2557" : "#E2E8F0", transition:"background 0.3s" }} />)}
                  </div>

                  {AGENTS.map((agent, i) => {
                    const status = getStatus(agent, i);
                    const logs = agentLogs[agent.id] || [];
                    return (
                      <div key={agent.id} style={{ background:"#fff", border:`0.5px solid ${status==="done" ? "#059669" : status==="active" ? "#0F2557" : "#E2E8F0"}`, borderRadius:12, padding:"1rem 1.25rem", marginBottom:10, opacity: status==="waiting" ? 0.5 : 1, boxShadow: status==="active" ? "0 0 0 1px #0F2557 inset" : "none" }}>
                        <div style={{ display:"flex", alignItems:"center", gap:10 }}>
                          <div style={{ width:28, height:28, borderRadius:"50%", background:agent.color, display:"flex", alignItems:"center", justifyContent:"center", fontSize:12, fontWeight:500, color:"#fff", flexShrink:0 }}>{agent.letter}</div>
                          <span style={{ fontSize:14, fontWeight:500, color:"#0F172A" }}>{agent.label}</span>
                          <span style={{ fontSize:12, marginLeft:"auto", color: status==="done" ? "#059669" : status==="active" ? "#0F2557" : "#94A3B8" }}>{status==="done" ? "Complete ✓" : status==="active" ? "Running..." : "Waiting"}</span>
                        </div>

                        {logs.length > 0 && (
                          <div style={{ marginTop:10, display:"flex", flexDirection:"column", gap:5 }}>
                            {logs.map((log,j) => <div key={j} className="log-in" style={{ fontSize:12, color:"#475569", background:"#F8F7F4", borderRadius:6, padding:"6px 10px", fontFamily:"monospace" }}>→ {log}</div>)}
                          </div>
                        )}

                        {agent.id==="script" && showScript && (
                          <div style={{ background:"#0F172A", borderRadius:10, padding:"1rem 1.25rem", marginTop:10 }}>
                            <p style={{ fontSize:10, color:"#64748B", margin:"0 0 6px", fontFamily:"monospace" }}>GENERATED SCRIPT</p>
                            <pre style={{ fontSize:12, color:"#93C5FD", fontFamily:"monospace", whiteSpace:"pre-wrap", lineHeight:1.7, margin:0 }}>
                              {scriptText.split(/(\\[VISUAL CUE:[^\\]]+\\])/).map((part,k) =>
                                part.startsWith("[VISUAL CUE:") ? <span key={k} style={{ color:"#FCD34D" }}>{part}</span> : <span key={k}>{part}</span>
                              )}
                            </pre>
                          </div>
                        )}

                        {agent.id==="av" && showChunkPanel && (
                          <>
                            <ChunkPanel
                              numChunks={numChunks}
                              chunkStatuses={chunkStatuses}
                              chunkProgress={chunkProgress}
                              chunksDone={chunksDoneCount}
                              mergeProgress={mergeProgress}
                              mergeDone={mergeDone}
                            />

                            <div style={{ marginTop: 10, background: "#fff", border: "0.5px solid #E2E8F0", borderRadius: 12, padding: "12px 14px" }}>
                              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 10 }}>
                                <p style={{ fontSize: 13, fontWeight: 700, color: "#0F172A", margin: 0 }}>Video &amp; audio preview</p>
                                <span style={{ fontSize: 11, color: "#64748B", fontFamily: "monospace" }}>
                                  {mergeDone ? "FINAL" : renderPhase === "idle" ? "IDLE" : renderPhase.toUpperCase()}
                                </span>
                              </div>

                              <div style={{ borderRadius: 12, overflow: "hidden", background: "#0B1220", border: "0.5px solid #E2E8F0" }}>
                                <video ref={chunkPlayerInAgentRef} controls src={activeChunk?.src} style={{ width: "100%", display: "block" }} />
                              </div>

                              <div style={{ height: "0.5px", background: "#F1F5F9", margin: "12px 0" }} />
                              <div style={{ display: "grid", gridTemplateColumns: "repeat(3,minmax(0,1fr))", gap: 8 }}>
                                {chunkVideos.map((c, idx) => {
                                  const st = chunkStatusForIndex(idx);
                                  const pct = chunkPctForIndex(idx);
                                  return (
                                    <button
                                      key={c.id}
                                      type="button"
                                      onClick={() => {
                                        setActiveChunk(c);
                                        setTimeout(() => chunkPlayerInAgentRef.current?.play?.(), 0);
                                      }}
                                      style={{
                                        padding: "10px 10px",
                                        borderRadius: 12,
                                        border: `0.5px solid ${activeChunk?.id === c.id ? "#0F2557" : "#E2E8F0"}`,
                                        background: activeChunk?.id === c.id ? "#EFF6FF" : "#fff",
                                        cursor: "pointer",
                                        textAlign: "left",
                                        fontFamily: "inherit",
                                        opacity: st === "waiting" ? 0.6 : 1,
                                      }}
                                    >
                                      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 4 }}>
                                        <span style={{ fontSize: 12, fontWeight: 600, color: "#0F172A" }}>{c.label}</span>
                                        <span style={{ fontSize: 10, color: st === "done" ? "#059669" : st === "rendering" ? "#D97706" : "#94A3B8", fontFamily:"monospace" }}>
                                          {st === "done" ? "DONE" : st === "rendering" ? `${pct}%` : "WAIT"}
                                        </span>
                                      </div>
                                      <div style={{ fontSize: 11, color: "#94A3B8" }}>{c.src.split("/").slice(-1)[0]}</div>
                                    </button>
                                  );
                                })}
                              </div>

                            </div>
                          </>
                        )}

                        {agent.id==="language" && completedAgents.includes("language") && (
                          <div style={{ marginTop:10, display:"grid", gridTemplateColumns:"repeat(3,minmax(0,1fr))", gap:8 }}>
                            {agent.langs.map((l) => (
                              <div key={l.label} style={{ background:"#F8F7F4", borderRadius:10, padding:"10px 12px" }}>
                                <div style={{ display:"flex", justifyContent:"space-between", marginBottom:6 }}>
                                  <span style={{ fontSize:12, fontWeight:500, color:"#0F172A" }}>{l.label}</span>
                                  <span style={{ fontSize:11, color:"#0F2557", fontFamily:"monospace" }}>{l.pct}%</span>
                                </div>
                                <div style={{ height:4, background:"#E2E8F0", borderRadius:2, overflow:"hidden" }}>
                                  <div style={{ height:"100%", width:`${l.pct}%`, background:"#0F2557" }} />
                                </div>
                              </div>
                            ))}
                          </div>
                        )}

                        {agent.id==="editor" && completedAgents.includes("editor") && (
                          <div style={{ marginTop: 10, background:"#0F172A", borderRadius:12, padding:"12px 14px" }}>
                            <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:8 }}>
                              <p style={{ margin:0, fontSize:12, fontWeight:700, color:"#E2E8F0", letterSpacing:".08em", textTransform:"uppercase" }}>
                                Final output (vfinal)
                              </p>
                              <span style={{ fontSize:11, color:"#34D399", fontFamily:"monospace", fontWeight:700 }}>READY</span>
                            </div>
                            <div style={{ borderRadius:12, overflow:"hidden", background:"#0B1220", border:"1px solid #1E293B" }}>
                              <video controls src={finalVideoSrc} style={{ width:"100%", display:"block" }} />
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}

                  {done && (
                    <div style={{ background:"#0F2557", borderRadius:12, padding:"1rem 1.25rem", marginTop:14 }}>
                      <p style={{ color:"#fff", fontSize:14, fontWeight:600, margin:"0 0 6px" }}>Video ready</p>
                      <p style={{ color:"rgba(255,255,255,0.75)", fontSize:12, margin:"0 0 12px" }}>Download, publish, or send to the newsroom.</p>
                      <div style={{ display:"flex", gap:8, flexWrap:"wrap" }}>
                        {["Download MP4","Publish to IG/YT","Send to Newsroom","Create thumbnail pack"].map((a) => (
                          <button key={a} style={{ padding:"8px 12px", borderRadius:10, border:"1px solid rgba(255,255,255,0.2)", background:"rgba(255,255,255,0.08)", color:"#fff", cursor:"pointer", fontSize:12, fontWeight:500, fontFamily:"inherit" }}>
                            {a}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                </>
              )}
            </div>
          </div>
        )}

        {tab === "autopilot" && (
          <div style={{ display:"grid", gridTemplateColumns:"1fr 360px", gap:16 }}>
            <div style={{ display:"flex", flexDirection:"column", gap:12 }}>
              <div style={{ background:"#fff", border:"0.5px solid #E2E8F0", borderRadius:14, padding:"16px 18px" }}>
                <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:10 }}>
                  <div>
                    <p style={{ fontSize:18, fontWeight:500, fontFamily:"'Playfair Display',serif", color:"#0F172A", margin:"0 0 2px" }}>Autopilot queue</p>
                    <p style={{ fontSize:13, color:"#94A3B8", margin:0 }}>Topics being detected and produced automatically</p>
                  </div>
                  <Toggle on={autopilotOn} onToggle={() => setAutopilotOn(!autopilotOn)} />
                </div>

                <div style={{ display:"flex", gap:8, flexWrap:"wrap", marginBottom:12 }}>
                  {["All","Markets","Business","Sports","Startups","Feel Good"].map((c) => (
                    <button key={c} style={{ fontSize:12, padding:"6px 10px", border:"0.5px solid #E2E8F0", borderRadius:20, background:"#fff", color:"#64748B", cursor:"pointer", fontFamily:"inherit" }}>{c}</button>
                  ))}
                </div>

                <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
                  {AUTOPILOT_TOPICS.map((t) => {
                    const ready = t.status === "ready";
                    const approvedNow = approved.includes(t.id);
                    const skippedNow = skipped.includes(t.id);
                    return (
                      <div key={t.id} style={{ border:"0.5px solid #E2E8F0", borderRadius:14, padding:"12px 14px", background: ready ? "#F0FDF4" : "#fff" }}>
                        <div style={{ display:"flex", alignItems:"center", gap:10 }}>
                          <div style={{ width:34, height:34, borderRadius:10, background:"#F8F7F4", display:"flex", alignItems:"center", justifyContent:"center", fontSize:16 }}>{t.thumb}</div>
                          <div style={{ flex:1 }}>
                            <div style={{ display:"flex", alignItems:"center", gap:8, flexWrap:"wrap" }}>
                              <span style={{ fontSize:10, padding:"2px 6px", borderRadius:20, background:"#EFF6FF", color:"#0F2557", fontWeight:600 }}>{t.source}</span>
                              <span style={{ fontSize:10, padding:"2px 6px", borderRadius:20, background:"#F8F7F4", color:"#64748B", fontWeight:600 }}>{t.label}</span>
                              <span style={{ fontSize:10, padding:"2px 6px", borderRadius:20, background:"#FAECE7", color:"#712B13", fontWeight:600 }}>{t.category}</span>
                              <span style={{ fontSize:10, color:"#94A3B8" }}>{t.velocity}</span>
                            </div>
                            <p style={{ margin:"6px 0 0", fontSize:13, fontWeight:600, color:"#0F172A" }}>{t.title}</p>
                          </div>
                          <div style={{ textAlign:"right" }}>
                            <div style={{ fontSize:11, fontFamily:"monospace", color:"#0F2557", fontWeight:700 }}>{t.signal}</div>
                            <div style={{ fontSize:10, color:"#94A3B8" }}>signal</div>
                          </div>
                        </div>

                        <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginTop:10 }}>
                          <div style={{ display:"flex", gap:6, flexWrap:"wrap" }}>
                            {t.platforms.map((p) => (
                              <span key={p} style={{ fontSize:10, padding:"2px 6px", borderRadius:20, background:"#0F172A", color:"#fff" }}>{PLATFORM_LABEL[p]}</span>
                            ))}
                          </div>

                          <div style={{ display:"flex", gap:8 }}>
                            <button
                              onClick={() => handleSkip(t.id)}
                              disabled={!ready || skippedNow || approvedNow}
                              style={{ fontSize:12, padding:"7px 12px", borderRadius:10, border:"0.5px solid #E2E8F0", background:"#fff", color:"#64748B", cursor: ready && !skippedNow && !approvedNow ? "pointer" : "not-allowed", fontFamily:"inherit", opacity: ready && !skippedNow && !approvedNow ? 1 : 0.6 }}
                            >
                              {skippedNow ? "Skipped" : "Skip"}
                            </button>
                            <button
                              onClick={() => handleApprove(t.id)}
                              disabled={!ready || skippedNow || approvedNow}
                              style={{ fontSize:12, padding:"7px 12px", borderRadius:10, border:"none", background: ready && !skippedNow && !approvedNow ? "#0F2557" : "#94A3B8", color:"#fff", cursor: ready && !skippedNow && !approvedNow ? "pointer" : "not-allowed", fontFamily:"inherit" }}
                            >
                              {approving === t.id ? "Approving..." : approvedNow ? "Approved ✓" : "Approve & post"}
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right rail */}
            <div style={{ display:"flex", flexDirection:"column", gap:12 }}>
              <div style={{ background:"#fff", border:"0.5px solid #E2E8F0", borderRadius:12, padding:"1rem 1.25rem" }}>
                <p style={{ fontSize:14, fontWeight:500, color:"#0F172A", margin:"0 0 10px" }}>Sources monitored</p>
                {[["Twitter/X Trending India","12 topics"],["Google Trends IN","8 spikes"],["ET Bureau RSS","Live"],["Reddit r/india","4 viral"],["LinkedIn India","3 debates"],["IPL 2026 Schedule","Match tonight"]].map(([name,count]) => (
                  <div key={name} style={{ display:"flex", alignItems:"center", justifyContent:"space-between", padding:"5px 0", borderBottom:"0.5px solid #F8F7F4" }}>
                    <span style={{ fontSize:13, color:"#475569" }}>{name}</span>
                    <span style={{ fontSize:12, fontWeight:500, color:"#0F2557" }}>{count}</span>
                  </div>
                ))}
              </div>

              <div style={{ background:"#fff", border:"0.5px solid #E2E8F0", borderRadius:12, padding:"1rem 1.25rem" }}>
                <p style={{ fontSize:14, fontWeight:500, color:"#0F172A", margin:"0 0 10px" }}>Today's scheduled triggers</p>
                {[["7:00 AM","Good morning briefing","Feel Good"],["9:30 AM","Market open summary","Markets"],["12:30 PM","Midday markets","Markets"],["6:00 PM","IPL match preview","Sports"],["9:00 PM","Evening wrap","Business"]].map(([time,label,cat]) => (
                  <div key={time} style={{ display:"flex", alignItems:"center", gap:10, padding:"6px 0", borderBottom:"0.5px solid #F8F7F4" }}>
                    <span style={{ fontSize:12, fontWeight:500, color:"#0F2557", minWidth:52 }}>{time}</span>
                    <span style={{ fontSize:12, color:"#475569", flex:1 }}>{label}</span>
                    <span style={{ fontSize:10, padding:"2px 6px", borderRadius:20, background:"#EFF6FF", color:"#0F2557" }}>{cat}</span>
                  </div>
                ))}
              </div>

              <div style={{ background:"#fff", border:"0.5px solid #E2E8F0", borderRadius:12, padding:"1rem 1.25rem" }}>
                <p style={{ fontSize:14, fontWeight:500, color:"#0F172A", margin:"0 0 10px" }}>Auto-post platforms</p>
                {[["IG","Instagram Reels","#E1306C",true],["YT","YouTube Shorts","#FF0000",true],["X","Twitter/X","#1DA1F2",true],["LI","LinkedIn","#0077B5",false]].map(([icon,name,color,on]) => (
                  <div key={name} style={{ display:"flex", alignItems:"center", justifyContent:"space-between", padding:"6px 0" }}>
                    <div style={{ display:"flex", alignItems:"center", gap:8 }}>
                      <div style={{ width:18, height:18, borderRadius:4, background:color, display:"flex", alignItems:"center", justifyContent:"center", fontSize:9, fontWeight:500, color:"#fff" }}>{icon}</div>
                      <span style={{ fontSize:13, color:"#475569" }}>{name}</span>
                    </div>
                    <Toggle on={on} onToggle={() => {}} />
                  </div>
                ))}
                <p style={{ fontSize:11, color:"#94A3B8", marginTop:10 }}>All posts require your approval before going live</p>
              </div>

              <div style={{ background:"#0F2557", border:"none", borderRadius:12, padding:"1rem 1.25rem" }}>
                <p style={{ fontSize:14, fontWeight:500, color:"#fff", margin:"0 0 10px" }}>Autopilot mode</p>
                {[["Review mode","You approve each video before posting",true],["Full auto","Posts immediately after generation",false],["Suggestion only","Creates drafts, no posting",false]].map(([label,desc,active]) => (
                  <div key={label} style={{ display:"flex", alignItems:"flex-start", gap:10, padding:"8px 0", borderBottom:"0.5px solid rgba(255,255,255,0.1)" }}>
                    <div style={{ width:14, height:14, borderRadius:"50%", background: active ? "#C9A227" : "transparent", border: active ? "none" : "1.5px solid rgba(255,255,255,0.3)", marginTop:2, flexShrink:0 }} />
                    <div>
                      <p style={{ fontSize:12, fontWeight:600, color:"#fff", margin:"0 0 2px" }}>{label}</p>
                      <p style={{ fontSize:11, color:"rgba(255,255,255,0.65)", margin:0 }}>{desc}</p>
                    </div>
                  </div>
                ))}
                <p style={{ fontSize:11, color:"rgba(255,255,255,0.65)", marginTop:10 }}>This is a prototype — no real posting occurs.</p>
              </div>
            </div>
          </div>
        )}

        {tab === "posted" && (
          <div style={{ background:"#fff", border:"0.5px solid #E2E8F0", borderRadius:14, padding:"16px 18px" }}>
            <p style={{ fontSize:18, fontWeight:500, fontFamily:"'Playfair Display',serif", color:"#0F172A", margin:"0 0 2px" }}>Posted videos</p>
            <p style={{ fontSize:13, color:"#94A3B8", margin:"0 0 14px" }}>Recent videos published from the studio</p>
            <div style={{ display:"grid", gridTemplateColumns:"repeat(3,minmax(0,1fr))", gap:10 }}>
              {POSTED_VIDEOS.map((v) => (
                <div key={v.id} style={{ border:"0.5px solid #E2E8F0", borderRadius:14, padding:"12px 14px", background:"#fff" }}>
                  <div style={{ width:"100%", height:96, borderRadius:12, background:"#F8F7F4", display:"flex", alignItems:"center", justifyContent:"center", fontSize:24, marginBottom:10 }}>{v.thumb}</div>
                  <p style={{ fontSize:13, fontWeight:600, color:"#0F172A", margin:"0 0 6px", lineHeight:1.4 }}>{v.title}</p>
                  <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between" }}>
                    <span style={{ fontSize:11, color:"#94A3B8" }}>{v.views} views · {v.time}</span>
                    <div style={{ display:"flex", gap:4 }}>
                      {v.platforms.map((p) => (
                        <span key={p} style={{ fontSize:10, padding:"2px 6px", borderRadius:20, background:"#0F172A", color:"#fff" }}>{p}</span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === "settings" && (
          <div style={{ background:"#fff", border:"0.5px solid #E2E8F0", borderRadius:14, padding:"16px 18px" }}>
            <p style={{ fontSize:18, fontWeight:500, fontFamily:"'Playfair Display',serif", color:"#0F172A", margin:"0 0 2px" }}>Settings</p>
            <p style={{ fontSize:13, color:"#94A3B8", margin:"0 0 14px" }}>Studio preferences and safety controls</p>
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12 }}>
              {[
                ["Branding","ET intro/outro, watermark, and captions"],
                ["Source policy","Only verified sources, cite trail always"],
                ["Publishing","Approval gates and platform toggles"],
                ["Compliance","Moderation and disallowed content filters"],
              ].map(([t, d]) => (
                <div key={t} style={{ border:"0.5px solid #E2E8F0", borderRadius:14, padding:"12px 14px", background:"#fff" }}>
                  <p style={{ fontSize:13, fontWeight:600, color:"#0F172A", margin:"0 0 4px" }}>{t}</p>
                  <p style={{ fontSize:12, color:"#94A3B8", margin:0 }}>{d}</p>
                </div>
              ))}
            </div>
          </div>
        )}
        </div>
      </main>
    </div>
  );
}
