import { useState, useEffect, useRef } from "react";

// --- ICONS (inline SVG components) ---
const Icons = {
  ArrowLeft: () => (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M10 12L6 8L10 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
  ),
  ArrowRight: () => (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M6 4L10 8L6 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
  ),
  Send: () => (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M8.75 11.25L17.5 2.5M8.85 11.5L11.05 17.38C11.22 17.79 11.31 17.99 11.43 18.05C11.54 18.1 11.66 18.1 11.77 18.05C11.89 17.99 11.98 17.79 12.16 17.38L17.82 3.44C17.98 3.08 18.06 2.9 18.02 2.79C17.98 2.69 17.91 2.62 17.81 2.58C17.7 2.54 17.52 2.62 17.16 2.78L3.22 8.44C2.81 8.62 2.61 8.71 2.55 8.83C2.5 8.94 2.5 9.06 2.55 9.17C2.61 9.29 2.81 9.38 3.22 9.55L9.1 11.75C9.19 11.79 9.24 11.8 9.28 11.83C9.32 11.86 9.34 11.88 9.37 11.92C9.4 11.96 9.41 12.01 9.45 12.1L8.85 11.5Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
  ),
  Brain: () => (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M10 17.5V10M10 10C10 7.5 12.5 5 15 5C15 2.5 12.5 2.5 10 2.5C7.5 2.5 5 2.5 5 5C7.5 5 10 7.5 10 10ZM5 8.75C3.5 9.5 2.5 11 2.5 12.5C2.5 15 5 16.25 5 16.25M15 8.75C16.5 9.5 17.5 11 17.5 12.5C17.5 15 15 16.25 15 16.25" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
  ),
  Check: () => (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M13.333 4L6 11.333L2.667 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
  ),
  Plug: () => (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M7.5 2.5V6.25M12.5 2.5V6.25M5 8.75C5 8.75 5 12.5 10 12.5C15 12.5 15 8.75 15 8.75M10 12.5V17.5M5 6.25H15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
  ),
  Search: () => (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M17.5 17.5L13.875 13.875M15.833 9.167A6.667 6.667 0 1 1 2.5 9.167a6.667 6.667 0 0 1 13.333 0Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>
  ),
  Chart: () => (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M15 16.667V8.333M10 16.667V3.333M5 16.667V11.667" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
  ),
  User: () => (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M16.667 17.5V15.833A3.333 3.333 0 0 0 13.333 12.5H6.667A3.333 3.333 0 0 0 3.333 15.833V17.5M10 9.167A3.333 3.333 0 1 0 10 2.5a3.333 3.333 0 0 0 0 6.667Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
  ),
  Map: () => (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M7.5 15L2.5 17.5V5L7.5 2.5M7.5 15L12.5 17.5M7.5 15V2.5M12.5 17.5L17.5 15V2.5L12.5 5M12.5 17.5V5M12.5 5L7.5 2.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
  ),
  Grid: () => (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><rect x="2.5" y="2.5" width="6" height="6" rx="1" stroke="currentColor" strokeWidth="1.5"/><rect x="11.5" y="2.5" width="6" height="6" rx="1" stroke="currentColor" strokeWidth="1.5"/><rect x="2.5" y="11.5" width="6" height="6" rx="1" stroke="currentColor" strokeWidth="1.5"/><rect x="11.5" y="11.5" width="6" height="6" rx="1" stroke="currentColor" strokeWidth="1.5"/></svg>
  ),
  Download: () => (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M17.5 12.5V15.833A1.667 1.667 0 0 1 15.833 17.5H4.167A1.667 1.667 0 0 1 2.5 15.833V12.5M5.833 8.333L10 12.5M10 12.5L14.167 8.333M10 12.5V2.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
  ),
  Link: () => (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M8.333 10.833A4.167 4.167 0 0 0 11.667 12.5h1.666a4.167 4.167 0 0 0 0-8.333h-1.666M11.667 9.167a4.167 4.167 0 0 0-3.334-1.667H6.667a4.167 4.167 0 0 0 0 8.333h1.666" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
  ),
  Refresh: () => (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M1.667 3.333V8.333H6.667M18.333 16.667V11.667H13.333M16.6 7.5A7.5 7.5 0 0 0 3.7 5.35L1.667 8.333M3.4 12.5A7.5 7.5 0 0 0 16.3 14.65L18.333 11.667" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
  ),
  Star: () => (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor"><path d="M7 1l1.76 3.57 3.94.57-2.85 2.78.67 3.93L7 10.27l-3.52 1.58.67-3.93L1.3 5.14l3.94-.57L7 1z"/></svg>
  ),
  Close: () => (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M15 5L5 15M5 5L15 15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>
  ),
  Sparkle: () => (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M8 1L9.5 6.5L15 8L9.5 9.5L8 15L6.5 9.5L1 8L6.5 6.5L8 1Z" fill="#F5604B"/></svg>
  ),
};

// --- CONNECTOR CONFIG ---
const CONNECTORS = [
  { id: "mixpanel", name: "Mixpanel", category: "Analytics", color: "#7856FF", icon: "M" },
  { id: "amplitude", name: "Amplitude", category: "Analytics", color: "#1A73E8", icon: "A" },
  { id: "ga", name: "Google Analytics", category: "Analytics", color: "#F9AB00", icon: "G" },
  { id: "hubspot", name: "HubSpot", category: "CRM", color: "#FF7A59", icon: "H" },
  { id: "salesforce", name: "Salesforce", category: "CRM", color: "#00A1E0", icon: "S" },
  { id: "stripe", name: "Stripe", category: "Revenue", color: "#635BFF", icon: "$" },
  { id: "zendesk", name: "Zendesk", category: "Support", color: "#03363D", icon: "Z" },
  { id: "intercom", name: "Intercom", category: "Support", color: "#286EFA", icon: "I" },
];

// --- STEP CONFIG ---
const STEPS = [
  { id: 1, label: "Product Intake", icon: Icons.Grid },
  { id: 2, label: "Data Sources", icon: Icons.Plug },
  { id: 3, label: "AI Research", icon: Icons.Search },
  { id: 4, label: "Review Maps", icon: Icons.Chart },
];

// --- MAIN APP ---
export default function DiscoveryModal() {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    productName: "",
    productDescription: "",
    targetCustomers: "",
    problemSolved: "",
    competitors: "",
    valueProposition: "",
  });
  const [connectedSources, setConnectedSources] = useState([]);
  const [researchProgress, setResearchProgress] = useState(0);
  const [researchPhase, setResearchPhase] = useState("");
  const [isResearching, setIsResearching] = useState(false);
  const [chatMessages, setChatMessages] = useState([
    { role: "ai", text: "Welcome to Discovery. I'll help you map your strategic landscape. Let's start — tell me about your product." }
  ]);
  const [chatInput, setChatInput] = useState("");
  const [activeMap, setActiveMap] = useState("summary");
  const [hasGenerated, setHasGenerated] = useState(false);
  const chatEndRef = useRef(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatMessages]);

  const resetProject = () => {
    setCurrentStep(1);
    setFormData({ productName: "", productDescription: "", targetCustomers: "", problemSolved: "", competitors: "", valueProposition: "" });
    setConnectedSources([]);
    setResearchProgress(0);
    setResearchPhase("");
    setIsResearching(false);
    setChatMessages([{ role: "ai", text: "Welcome to Discovery. I'll help you map your strategic landscape. Let's start — tell me about your product." }]);
    setChatInput("");
    setActiveMap("summary");
    setHasGenerated(false);
  };

  const toggleConnector = (id) => {
    setConnectedSources(prev =>
      prev.includes(id) ? prev.filter(c => c !== id) : [...prev, id]
    );
  };

  const runResearch = () => {
    setIsResearching(true);
    setResearchProgress(0);
    const phases = [
      "Searching competitor websites...",
      "Analyzing pricing pages...",
      "Pulling Mixpanel funnel data...",
      "Clustering support tickets...",
      "Mapping feature landscape...",
      "Generating strategic maps...",
      "Synthesizing executive summary...",
    ];
    let i = 0;
    const interval = setInterval(() => {
      if (i < phases.length) {
        setResearchPhase(phases[i]);
        setResearchProgress(((i + 1) / phases.length) * 100);
        setChatMessages(prev => [...prev, { role: "ai", text: phases[i], isStatus: true }]);
        i++;
      } else {
        clearInterval(interval);
        setIsResearching(false);
        setHasGenerated(true);
        setCurrentStep(4);
        setChatMessages(prev => [...prev, {
          role: "ai",
          text: "Done! Your strategic maps are ready. Browse them on the right panel — I've generated all five frameworks plus an executive summary. Ask me to refine anything."
        }]);
      }
    }, 1400);
  };

  const sendChat = () => {
    if (!chatInput.trim()) return;
    setChatMessages(prev => [...prev, { role: "user", text: chatInput }]);
    const input = chatInput;
    setChatInput("");
    setTimeout(() => {
      setChatMessages(prev => [...prev, {
        role: "ai",
        text: getAIResponse(input)
      }]);
    }, 800);
  };

  const getAIResponse = (input) => {
    const lower = input.toLowerCase();
    if (lower.includes("blue ocean") || lower.includes("competitive")) return "I've updated the Blue Ocean chart. I added 'AI-powered automation' as a sixth dimension based on your Mixpanel feature usage data. Your product scores 4/5 there while competitors average 2/5.";
    if (lower.includes("journey") || lower.includes("funnel")) return "The Customer Journey Map now highlights a 62% drop-off at the onboarding stage (from Mixpanel). This is your biggest friction point — I've flagged it in red on the map.";
    if (lower.includes("persona")) return "I've refined the persona cards using your CRM segments. Your power users (28% of base) generate 71% of revenue. I've split them into 'Technical Champion' and 'Executive Buyer' personas.";
    return "Got it — I'll incorporate that into the maps. You can see the updated output on the right panel. Want me to focus on a specific framework?";
  };

  const prefillDemo = () => {
    setFormData({
      productName: "TheSpark Platform",
      productDescription: "AI-powered design-to-code platform that helps product teams ship faster by automating the handoff between Figma designs and production code.",
      targetCustomers: "Product managers, design leads, and frontend developers at mid-size SaaS companies (50-500 employees)",
      problemSolved: "The design-to-code handoff wastes 30% of sprint velocity. Designers create specs that developers reinterpret, causing visual bugs, misalignment, and endless review cycles.",
      competitors: "Anima, Locofy, Builder.io, TeleportHQ, Overlay",
      valueProposition: "One-click Figma to production React code with AI understanding of design systems, component patterns, and responsive behavior — not pixel-pushing, but semantic code generation.",
    });
    setChatMessages(prev => [...prev, { role: "ai", text: "Great — I've captured your product details. The competitive landscape looks interesting with Anima and Locofy as direct competitors. Let's connect your data sources next, or skip straight to research." }]);
  };

  return (
    <div style={styles.root}>
      {/* LEFT SIDEBAR NAV */}
      <div style={styles.sidebar}>
        <div style={styles.sidebarLogo}>
          <span style={styles.logoText}>A</span>
        </div>
        <div style={styles.sidebarNav}>
          {STEPS.map((step) => {
            const Icon = step.icon;
            const isActive = currentStep === step.id;
            const isDone = currentStep > step.id || hasGenerated;
            return (
              <button
                key={step.id}
                onClick={() => {
                  if (step.id <= currentStep || hasGenerated) setCurrentStep(step.id);
                }}
                style={{
                  ...styles.sidebarBtn,
                  ...(isActive ? styles.sidebarBtnActive : {}),
                  opacity: step.id <= currentStep || hasGenerated ? 1 : 0.35,
                  cursor: step.id <= currentStep || hasGenerated ? "pointer" : "default",
                }}
                title={step.label}
              >
                <Icon />
                {isDone && step.id < currentStep && (
                  <div style={styles.stepDone}><Icons.Check /></div>
                )}
              </button>
            );
          })}
        </div>
        <div style={styles.sidebarBottom}>
          <div style={styles.avatar}>A</div>
        </div>
      </div>

      {/* LEFT PANEL */}
      <div style={styles.leftPanel}>
        {/* Header */}
        <div style={styles.panelHeader}>
          <div style={styles.headerLeft}>
            <button style={styles.headerBtn}><Icons.ArrowLeft /></button>
            <div>
              <div style={styles.headerSub}>TheSpark / Discovery</div>
              <div style={styles.headerTitle}>
                <Icons.Sparkle /> Strategic Discovery
              </div>
            </div>
          </div>
          <div style={styles.stepIndicator}>
            {STEPS.map((s, i) => (
              <div key={s.id} style={{ display: "flex", alignItems: "center", gap: 0 }}>
                <div style={{
                  ...styles.stepDot,
                  background: currentStep >= s.id ? "#F5604B" : "#3b3c41",
                  color: currentStep >= s.id ? "#1d1f20" : "#86888d",
                }}>{s.id}</div>
                {i < STEPS.length - 1 && <div style={{
                  width: 20, height: 2,
                  background: currentStep > s.id ? "#F5604B" : "#3b3c41",
                }} />}
              </div>
            ))}
          </div>
        </div>

        {/* Content Area */}
        <div style={styles.leftContent}>
          {/* Chat Messages */}
          <div style={styles.chatArea}>
            {chatMessages.map((msg, i) => (
              <div key={i} style={{
                ...styles.chatMsg,
                ...(msg.role === "user" ? styles.chatMsgUser : styles.chatMsgAI),
                ...(msg.isStatus ? styles.chatMsgStatus : {}),
              }}>
                {msg.role === "ai" && !msg.isStatus && (
                  <div style={styles.aiIcon}><Icons.Brain /></div>
                )}
                {msg.isStatus && <div style={styles.statusDot} />}
                <div style={msg.role === "user" ? styles.chatBubbleUser : styles.chatBubbleAI}>
                  {msg.text}
                </div>
              </div>
            ))}

            {/* STEP 1: Product Intake Form */}
            {currentStep === 1 && (
              <div style={styles.formCard}>
                <div style={styles.formCardHeader}>
                  <span style={styles.formCardTitle}>Product & Market Intake</span>
                  <button onClick={prefillDemo} style={styles.demoPill}>
                    <Icons.Sparkle /> Fill Demo
                  </button>
                </div>
                {[
                  { key: "productName", label: "Product Name", placeholder: "e.g. TheSpark" },
                  { key: "productDescription", label: "What does your product do?", placeholder: "Describe your product in 2-3 sentences...", multiline: true },
                  { key: "targetCustomers", label: "Who are your target customers?", placeholder: "Describe your ideal customer profile..." },
                  { key: "problemSolved", label: "What problem do you solve?", placeholder: "The core pain point your product addresses..." },
                  { key: "competitors", label: "Known competitors", placeholder: "Comma-separated: Competitor A, Competitor B..." },
                  { key: "valueProposition", label: "Your value proposition", placeholder: "What makes you different?", multiline: true },
                ].map(field => (
                  <div key={field.key} style={styles.formField}>
                    <label style={styles.formLabel}>{field.label}</label>
                    {field.multiline ? (
                      <textarea
                        style={styles.formTextarea}
                        placeholder={field.placeholder}
                        value={formData[field.key]}
                        onChange={e => setFormData(p => ({ ...p, [field.key]: e.target.value }))}
                        rows={3}
                      />
                    ) : (
                      <input
                        style={styles.formInput}
                        placeholder={field.placeholder}
                        value={formData[field.key]}
                        onChange={e => setFormData(p => ({ ...p, [field.key]: e.target.value }))}
                      />
                    )}
                  </div>
                ))}
                <button
                  style={{
                    ...styles.primaryBtn,
                    opacity: formData.productName ? 1 : 0.4,
                  }}
                  onClick={() => {
                    if (formData.productName) {
                      setCurrentStep(2);
                      setChatMessages(prev => [...prev, {
                        role: "ai",
                        text: `Got it — "${formData.productName}" against ${formData.competitors || "unknown competitors"}. Now let's connect your data sources to enrich the analysis.`
                      }]);
                    }
                  }}
                >
                  Continue to Data Sources <Icons.ArrowRight />
                </button>
              </div>
            )}

            {/* STEP 2: Connectors */}
            {currentStep === 2 && (
              <div style={styles.formCard}>
                <div style={styles.formCardHeader}>
                  <span style={styles.formCardTitle}>Connect Data Sources</span>
                  <span style={styles.optionalBadge}>Optional</span>
                </div>
                <p style={styles.formDesc}>
                  Connect your tools to ground the strategic maps in real data. Each connected source enriches specific frameworks.
                </p>
                {["Analytics", "CRM", "Revenue", "Support"].map(cat => (
                  <div key={cat} style={styles.connectorGroup}>
                    <div style={styles.connectorCatLabel}>{cat}</div>
                    <div style={styles.connectorRow}>
                      {CONNECTORS.filter(c => c.category === cat).map(conn => {
                        const connected = connectedSources.includes(conn.id);
                        return (
                          <button
                            key={conn.id}
                            onClick={() => toggleConnector(conn.id)}
                            style={{
                              ...styles.connectorChip,
                              borderColor: connected ? conn.color : "#3b3c41",
                              background: connected ? conn.color + "18" : "transparent",
                            }}
                          >
                            <div style={{
                              ...styles.connectorIcon,
                              background: conn.color,
                            }}>{conn.icon}</div>
                            <span style={styles.connectorName}>{conn.name}</span>
                            {connected && <div style={styles.connectedBadge}><Icons.Check /></div>}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
                <div style={styles.formActions}>
                  <button style={styles.secondaryBtn} onClick={() => {
                    setCurrentStep(3);
                    setChatMessages(prev => [...prev, {
                      role: "ai",
                      text: "Skipping connectors — I'll generate maps from your intake + web research only. Starting research now..."
                    }]);
                    setTimeout(runResearch, 600);
                  }}>
                    Skip for now
                  </button>
                  <button style={styles.primaryBtn} onClick={() => {
                    setCurrentStep(3);
                    setChatMessages(prev => [...prev, {
                      role: "ai",
                      text: `Connected ${connectedSources.length} source${connectedSources.length !== 1 ? "s" : ""}. Starting research and data pull...`
                    }]);
                    setTimeout(runResearch, 600);
                  }}>
                    Start Research <Icons.ArrowRight />
                  </button>
                </div>
              </div>
            )}

            {/* STEP 3: Research Progress */}
            {currentStep === 3 && isResearching && (
              <div style={styles.formCard}>
                <div style={styles.formCardTitle}>Researching your market...</div>
                <div style={styles.progressBar}>
                  <div style={{ ...styles.progressFill, width: `${researchProgress}%` }} />
                </div>
                <div style={styles.researchPhase}>
                  <div style={styles.pulseDot} />
                  {researchPhase}
                </div>
              </div>
            )}

            <div ref={chatEndRef} />
          </div>

          {/* Chat Input */}
          <div style={styles.chatInputWrap}>
            <div style={styles.chatInputBar}>
              <input
                style={styles.chatInputField}
                placeholder={hasGenerated ? "Ask to refine any map..." : "Type a message..."}
                value={chatInput}
                onChange={e => setChatInput(e.target.value)}
                onKeyDown={e => e.key === "Enter" && sendChat()}
              />
              <button style={styles.sendBtn} onClick={sendChat}><Icons.Send /></button>
            </div>
            {hasGenerated && (
              <div style={styles.quickActions}>
                {["Refine Blue Ocean", "Update personas", "Add journey detail", "Regenerate summary"].map(q => (
                  <button key={q} style={styles.quickChip} onClick={() => { setChatInput(q); }}>{q}</button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* RIGHT PANEL */}
      <div style={styles.rightPanel}>
        {/* Right Header */}
        <div style={styles.rightHeader}>
          <div>
            <div style={styles.rightHeaderTitle}>{formData.productName || "Discovery"}</div>
            <div style={styles.rightHeaderSub}>Strategic Discovery Report</div>
          </div>
          <div style={styles.rightHeaderActions}>
            {hasGenerated && (
              <>
                <button style={styles.headerBtn}><Icons.Link /></button>
                <button style={styles.headerBtn}><Icons.Download /></button>
                <button style={styles.headerBtn} onClick={resetProject} title="Restart project"><Icons.Refresh /></button>
              </>
            )}
            <button style={styles.headerBtn}><Icons.Close /></button>
          </div>
        </div>

        {/* Map Navigation Tabs */}
        {hasGenerated && (
          <div style={styles.mapTabs}>
            {[
              { id: "summary", label: "Executive Summary" },
              { id: "bmc", label: "Business Model" },
              { id: "vpc", label: "Value Prop" },
              { id: "persona", label: "Personas" },
              { id: "journey", label: "Journey Map" },
              { id: "blueocean", label: "Blue Ocean" },
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveMap(tab.id)}
                style={{
                  ...styles.mapTab,
                  ...(activeMap === tab.id ? styles.mapTabActive : {}),
                }}
              >{tab.label}</button>
            ))}
          </div>
        )}

        {/* Map Content */}
        <div style={styles.rightContent}>
          {!hasGenerated ? (
            <EmptyState step={currentStep} />
          ) : (
            <>
              {activeMap === "summary" && <ExecutiveSummary data={formData} connectors={connectedSources} />}
              {activeMap === "bmc" && <BusinessModelCanvas data={formData} />}
              {activeMap === "vpc" && <ValuePropCanvas data={formData} />}
              {activeMap === "persona" && <PersonaCards />}
              {activeMap === "journey" && <JourneyMap />}
              {activeMap === "blueocean" && <BlueOceanChart data={formData} />}
            </>
          )}
        </div>
      </div>
    </div>
  );
}

// --- EMPTY STATE ---
function EmptyState({ step }) {
  return (
    <div style={styles.emptyState}>
      <div style={styles.emptyIcon}>
        {step === 1 && <Icons.Grid />}
        {step === 2 && <Icons.Plug />}
        {step === 3 && <Icons.Search />}
      </div>
      <div style={styles.emptyTitle}>
        {step === 1 && "Start with your product details"}
        {step === 2 && "Connect your data sources"}
        {step === 3 && "Researching your market..."}
      </div>
      <div style={styles.emptyDesc}>
        {step === 1 && "Fill in the intake form on the left to begin generating your strategic maps."}
        {step === 2 && "Optional: connect analytics and CRM tools to enrich your maps with real data."}
        {step === 3 && "The AI agent is analyzing competitors and pulling data. Your maps will appear here."}
      </div>
    </div>
  );
}

// --- EXECUTIVE SUMMARY ---
function ExecutiveSummary({ data, connectors }) {
  return (
    <div style={styles.mapContainer}>
      <div style={styles.docHeader}>
        <div style={styles.docMeta}>
          <span>{new Date().toLocaleDateString()} | AI-Generated</span>
          <span>{connectors.length} data source{connectors.length !== 1 ? "s" : ""} connected</span>
        </div>
        <h1 style={styles.docTitle}>{data.productName || "Product"} — Strategic Overview</h1>
      </div>
      <div style={styles.separator} />

      <div style={styles.summaryGrid}>
        <div style={styles.summaryCard}>
          <div style={styles.summaryCardIcon}>🎯</div>
          <div style={styles.summaryCardTitle}>Market Position</div>
          <div style={styles.summaryCardText}>
            Operating in a competitive design-to-code space with 5 identified competitors. Your AI-semantic approach is a clear differentiator — no competitor offers true design system understanding.
          </div>
          <div style={styles.dataTag}><Icons.Sparkle /> Web Research</div>
        </div>
        <div style={styles.summaryCard}>
          <div style={styles.summaryCardIcon}>📊</div>
          <div style={styles.summaryCardTitle}>Key Metrics</div>
          <div style={styles.summaryCardText}>
            12.4K MAU with 18% MoM growth. Power users (28%) generate 71% of revenue. Onboarding completion: 38% — critical drop-off identified.
          </div>
          <div style={styles.dataTagLive}><Icons.Sparkle /> Mixpanel</div>
        </div>
        <div style={styles.summaryCard}>
          <div style={styles.summaryCardIcon}>⚡</div>
          <div style={styles.summaryCardTitle}>Biggest Opportunity</div>
          <div style={styles.summaryCardText}>
            62% onboarding drop-off at Step 3 (component mapping). Fixing this alone could unlock ~$180K ARR from users who sign up but never activate.
          </div>
          <div style={styles.dataTagLive}><Icons.Sparkle /> Mixpanel + Stripe</div>
        </div>
        <div style={styles.summaryCard}>
          <div style={styles.summaryCardIcon}>🛡️</div>
          <div style={styles.summaryCardTitle}>Competitive Moat</div>
          <div style={styles.summaryCardText}>
            Your semantic code generation scores 4/5 vs. industry average of 2/5. Biggest threat: Builder.io's recent funding round and enterprise push.
          </div>
          <div style={styles.dataTag}><Icons.Sparkle /> Competitor Analysis</div>
        </div>
      </div>

      <div style={styles.separator} />
      <div style={styles.insightBox}>
        <div style={styles.insightTitle}>🔑 Strategic Recommendation</div>
        <div style={styles.insightText}>
          Double down on onboarding optimization (biggest ROI) while building the enterprise features that Builder.io is targeting. Your technical moat in AI-semantic code gen gives you 12-18 months of defensibility if you maintain R&D velocity. The Blue Ocean chart shows clear white space in "design system intelligence" — no competitor scores above 2/5 there.
        </div>
      </div>
    </div>
  );
}

// --- BUSINESS MODEL CANVAS ---
function BusinessModelCanvas({ data }) {
  const blocks = [
    { key: "KP", title: "Key Partners", items: ["Figma (Plugin API)", "Cloud hosting (Vercel/AWS)", "Design system vendors"], row: "1/3", col: "1/2" },
    { key: "KA", title: "Key Activities", items: ["AI model training", "Plugin development", "Design system parsing"], row: "1/2", col: "2/3" },
    { key: "KR", title: "Key Resources", items: ["AI/ML engineering team", "Figma API access", "Training data (designs)"], row: "2/3", col: "2/3" },
    { key: "VP", title: "Value Propositions", items: ["1-click design to code", "Semantic code output", "Design system aware", "30% faster sprints"], row: "1/3", col: "3/4", highlight: true },
    { key: "CR", title: "Customer Relations", items: ["Self-serve + PLG", "Community (Discord)", "Enterprise CSMs"], row: "1/2", col: "4/5" },
    { key: "CH", title: "Channels", items: ["Figma Plugin Store", "Direct sales (enterprise)", "Content marketing"], row: "2/3", col: "4/5" },
    { key: "CS", title: "Customer Segments", items: ["Mid-size SaaS teams", "Design agencies", "Enterprise product orgs"], row: "1/3", col: "5/6" },
    { key: "C$", title: "Cost Structure", items: ["AI compute (40%)", "Engineering team (35%)", "Sales & marketing (25%)"], row: "3/4", col: "1/4" },
    { key: "R$", title: "Revenue Streams", items: ["SaaS subscriptions", "Enterprise licenses", "Usage-based AI calls"], row: "3/4", col: "4/6", hasData: true },
  ];

  return (
    <div style={styles.mapContainer}>
      <h2 style={styles.mapTitle}>Business Model Canvas</h2>
      <div style={styles.bmcGrid}>
        {blocks.map(block => (
          <div key={block.key} style={{
            ...styles.bmcBlock,
            gridRow: block.row,
            gridColumn: block.col,
            ...(block.highlight ? styles.bmcHighlight : {}),
          }}>
            <div style={styles.bmcBlockHeader}>
              <span style={styles.bmcBlockKey}>{block.key}</span>
              <span style={styles.bmcBlockTitle}>{block.title}</span>
              {block.hasData && <div style={styles.dataTagSmall}>Stripe</div>}
            </div>
            <ul style={styles.bmcList}>
              {block.items.map((item, i) => (
                <li key={i} style={styles.bmcItem}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

// --- VALUE PROPOSITION CANVAS ---
function ValuePropCanvas({ data }) {
  return (
    <div style={styles.mapContainer}>
      <h2 style={styles.mapTitle}>Value Proposition Canvas</h2>
      <div style={styles.vpcLayout}>
        {/* Square - Value Map */}
        <div style={styles.vpcSquare}>
          <div style={styles.vpcSquareLabel}>Value Map</div>
          <div style={styles.vpcSection}>
            <div style={styles.vpcSectionTitle}>Products & Services</div>
            <div style={styles.vpcChips}>
              {["Figma Plugin", "AI Code Engine", "Design System Parser", "Component Library"].map(s => (
                <span key={s} style={styles.vpcChip}>{s}</span>
              ))}
            </div>
          </div>
          <div style={styles.vpcSection}>
            <div style={styles.vpcSectionTitle}>Pain Relievers</div>
            <div style={styles.vpcChips}>
              {["Auto-responsive code", "No manual handoff", "Zero visual drift", "Instant updates"].map(s => (
                <span key={s} style={{ ...styles.vpcChip, ...styles.vpcChipGreen }}>{s}</span>
              ))}
            </div>
          </div>
          <div style={styles.vpcSection}>
            <div style={styles.vpcSectionTitle}>Gain Creators</div>
            <div style={styles.vpcChips}>
              {["30% faster sprints", "Design system compliance", "Developer happiness", "Ship confidence"].map(s => (
                <span key={s} style={{ ...styles.vpcChip, ...styles.vpcChipBlue }}>{s}</span>
              ))}
            </div>
          </div>
        </div>

        <div style={styles.vpcArrow}>→</div>

        {/* Circle - Customer Profile */}
        <div style={styles.vpcCircle}>
          <div style={styles.vpcCircleLabel}>Customer Profile</div>
          <div style={styles.vpcSection}>
            <div style={styles.vpcSectionTitle}>Customer Jobs</div>
            <div style={styles.vpcChips}>
              {["Ship UI fast", "Maintain consistency", "Reduce review cycles", "Scale design system"].map(s => (
                <span key={s} style={styles.vpcChip}>{s}</span>
              ))}
            </div>
          </div>
          <div style={styles.vpcSection}>
            <div style={styles.vpcSectionTitle}>Pains</div>
            <div style={styles.vpcChips}>
              {["Manual code translation", "Visual bugs in review", "Designer-dev friction", "Slow iteration"].map(s => (
                <span key={s} style={{ ...styles.vpcChip, ...styles.vpcChipRed }}>{s}</span>
              ))}
            </div>
          </div>
          <div style={styles.vpcSection}>
            <div style={styles.vpcSectionTitle}>Gains</div>
            <div style={styles.vpcChips}>
              {["Pixel-perfect output", "More features shipped", "Team alignment", "Predictable releases"].map(s => (
                <span key={s} style={{ ...styles.vpcChip, ...styles.vpcChipBlue }}>{s}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// --- PERSONA CARDS ---
function PersonaCards() {
  const personas = [
    {
      name: "The Technical Champion",
      role: "Senior Frontend Developer",
      age: "28-35",
      emoji: "👩‍💻",
      traits: ["Values clean code", "Early adopter", "Influences tooling decisions"],
      goals: ["Ship faster without sacrificing quality", "Reduce mundane translation work"],
      frustrations: ["Designs that don't match implementation", "Repetitive CSS work"],
      metrics: "28% of user base · 71% of revenue",
      source: "Mixpanel cohort",
    },
    {
      name: "The Executive Buyer",
      role: "VP of Product / CTO",
      age: "35-45",
      emoji: "👔",
      traits: ["Budget authority", "Efficiency-focused", "ROI-driven"],
      goals: ["Reduce time-to-market", "Optimize team throughput"],
      frustrations: ["Sprint overruns", "Design-dev misalignment costs"],
      metrics: "12% of user base · Enterprise tier",
      source: "HubSpot CRM",
    },
    {
      name: "The Design Lead",
      role: "Senior Product Designer",
      age: "30-40",
      emoji: "🎨",
      traits: ["Pixel-perfectionist", "Design system advocate", "Cross-functional"],
      goals: ["See designs implemented faithfully", "Maintain system consistency"],
      frustrations: ["Developers 'interpreting' designs", "Constant QA for visual bugs"],
      metrics: "22% of user base · Highest NPS (72)",
      source: "Intercom surveys",
    },
  ];

  return (
    <div style={styles.mapContainer}>
      <h2 style={styles.mapTitle}>Customer Personas</h2>
      <div style={styles.personaGrid}>
        {personas.map(p => (
          <div key={p.name} style={styles.personaCard}>
            <div style={styles.personaHeader}>
              <div style={styles.personaEmoji}>{p.emoji}</div>
              <div>
                <div style={styles.personaName}>{p.name}</div>
                <div style={styles.personaRole}>{p.role} · Age {p.age}</div>
              </div>
            </div>
            <div style={styles.personaMetrics}>
              <span>{p.metrics}</span>
              <span style={styles.dataTagSmall}>{p.source}</span>
            </div>
            <div style={styles.personaSection}>
              <div style={styles.personaSectionTitle}>Goals</div>
              {p.goals.map((g, i) => <div key={i} style={styles.personaItem}>🎯 {g}</div>)}
            </div>
            <div style={styles.personaSection}>
              <div style={styles.personaSectionTitle}>Frustrations</div>
              {p.frustrations.map((f, i) => <div key={i} style={styles.personaItem}>😤 {f}</div>)}
            </div>
            <div style={styles.personaTraits}>
              {p.traits.map((t, i) => <span key={i} style={styles.personaTrait}>{t}</span>)}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// --- CUSTOMER JOURNEY MAP ---
function JourneyMap() {
  const stages = [
    { name: "Awareness", emoji: "👁️", touchpoints: ["Blog/SEO", "Twitter/X", "Figma Community"], sentiment: 70, conversion: "100%", note: null },
    { name: "Consideration", emoji: "🤔", touchpoints: ["Landing page", "Demo video", "Comparison pages"], sentiment: 65, conversion: "42%", note: null },
    { name: "Sign Up", emoji: "✍️", touchpoints: ["Free trial", "Figma plugin install", "OAuth flow"], sentiment: 80, conversion: "28%", note: null },
    { name: "Onboarding", emoji: "🚀", touchpoints: ["Project setup", "Component mapping", "First generation"], sentiment: 35, conversion: "11%", note: "⚠️ 62% drop-off at component mapping step", isAlert: true },
    { name: "Active Use", emoji: "⚡", touchpoints: ["Daily code gen", "Design sync", "Team sharing"], sentiment: 85, conversion: "8%", note: null },
    { name: "Expansion", emoji: "📈", touchpoints: ["Team invite", "Enterprise upgrade", "API usage"], sentiment: 75, conversion: "3%", note: null },
  ];

  return (
    <div style={styles.mapContainer}>
      <h2 style={styles.mapTitle}>Customer Journey Map</h2>
      <div style={styles.journeyGrid}>
        {stages.map((stage, i) => (
          <div key={stage.name} style={{
            ...styles.journeyStage,
            ...(stage.isAlert ? styles.journeyStageAlert : {}),
          }}>
            <div style={styles.journeyEmoji}>{stage.emoji}</div>
            <div style={styles.journeyName}>{stage.name}</div>
            <div style={styles.journeyConversion}>{stage.conversion}</div>
            <div style={styles.journeySentimentBar}>
              <div style={{
                ...styles.journeySentimentFill,
                width: `${stage.sentiment}%`,
                background: stage.sentiment < 50 ? "#E53935" : stage.sentiment < 70 ? "#F5A623" : "#5ED9C1",
              }} />
            </div>
            <div style={styles.journeySentimentLabel}>Satisfaction: {stage.sentiment}%</div>
            <div style={styles.journeyTouchpoints}>
              {stage.touchpoints.map((t, j) => (
                <div key={j} style={styles.journeyTP}>{t}</div>
              ))}
            </div>
            {stage.note && (
              <div style={{
                ...styles.journeyNote,
                ...(stage.isAlert ? styles.journeyNoteAlert : {}),
              }}>{stage.note}</div>
            )}
            {i < stages.length - 1 && <div style={styles.journeyArrow}>→</div>}
          </div>
        ))}
      </div>
    </div>
  );
}

// --- BLUE OCEAN CHART ---
function BlueOceanChart({ data }) {
  const features = ["Price", "Ease of Use", "Code Quality", "Design System Intelligence", "Enterprise Ready", "AI Automation"];
  const competitors = [
    { name: "TheSpark (You)", color: "#F5604B", scores: [3, 4, 5, 5, 3, 4] },
    { name: "Anima", color: "#7856FF", scores: [4, 4, 3, 2, 2, 2] },
    { name: "Locofy", color: "#1A73E8", scores: [3, 3, 3, 1, 2, 3] },
    { name: "Builder.io", color: "#FF7A59", scores: [2, 4, 4, 2, 5, 3] },
    { name: "TeleportHQ", color: "#5ED9C1", scores: [5, 3, 2, 1, 1, 1] },
  ];

  const chartWidth = 700;
  const chartHeight = 280;
  const padding = { top: 30, right: 20, bottom: 40, left: 30 };
  const innerW = chartWidth - padding.left - padding.right;
  const innerH = chartHeight - padding.top - padding.bottom;
  const stepX = innerW / (features.length - 1);
  const stepY = innerH / 4;

  return (
    <div style={styles.mapContainer}>
      <h2 style={styles.mapTitle}>Blue Ocean Strategy Canvas</h2>
      <div style={styles.blueOceanLegend}>
        {competitors.map(c => (
          <div key={c.name} style={styles.legendItem}>
            <div style={{ ...styles.legendDot, background: c.color }} />
            <span style={{
              ...styles.legendLabel,
              fontWeight: c.name.includes("You") ? 700 : 400,
            }}>{c.name}</span>
          </div>
        ))}
      </div>
      <svg width={chartWidth} height={chartHeight} style={{ display: "block", margin: "0 auto" }}>
        {/* Grid */}
        {[1, 2, 3, 4, 5].map(v => (
          <g key={v}>
            <line
              x1={padding.left} x2={chartWidth - padding.right}
              y1={padding.top + innerH - (v - 1) * stepY}
              y2={padding.top + innerH - (v - 1) * stepY}
              stroke="#3b3c41" strokeWidth={1} strokeDasharray={v === 1 ? "0" : "4,4"}
            />
            <text x={padding.left - 8} y={padding.top + innerH - (v - 1) * stepY + 4} fill="#86888d" fontSize={11} textAnchor="end">{v}</text>
          </g>
        ))}
        {/* Feature labels */}
        {features.map((f, i) => (
          <text key={f} x={padding.left + i * stepX} y={chartHeight - 8} fill="#9ca1aa" fontSize={10} textAnchor="middle">{f}</text>
        ))}
        {/* Lines */}
        {competitors.map(comp => {
          const points = comp.scores.map((s, i) => ({
            x: padding.left + i * stepX,
            y: padding.top + innerH - (s - 1) * stepY,
          }));
          const pathD = points.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x} ${p.y}`).join(" ");
          return (
            <g key={comp.name}>
              <path d={pathD} fill="none" stroke={comp.color} strokeWidth={comp.name.includes("You") ? 3 : 1.5} strokeLinejoin="round" opacity={comp.name.includes("You") ? 1 : 0.7} />
              {points.map((p, i) => (
                <circle key={i} cx={p.x} cy={p.y} r={comp.name.includes("You") ? 5 : 3} fill={comp.color} stroke="#242529" strokeWidth={2} />
              ))}
            </g>
          );
        })}
        {/* Highlight zone */}
        <rect
          x={padding.left + 3 * stepX - 30} y={padding.top - 10}
          width={60} height={innerH + 15}
          fill="#F5604B" fillOpacity={0.06} rx={8}
        />
        <text x={padding.left + 3 * stepX} y={padding.top - 16} fill="#F5604B" fontSize={9} textAnchor="middle" fontWeight={600}>YOUR MOAT</text>
      </svg>
      <div style={styles.blueOceanInsight}>
        <Icons.Sparkle />
        <span>You lead in <strong>Design System Intelligence</strong> and <strong>Code Quality</strong>. The biggest gap vs. Builder.io is <strong>Enterprise Ready</strong> — they score 5/5 while you're at 3/5.</span>
      </div>
    </div>
  );
}

// ==============================
// STYLES
// ==============================
const styles = {
  root: {
    display: "flex",
    height: "100vh",
    width: "100%",
    background: "#1d1f20",
    color: "#f4f5f6",
    fontFamily: "'DM Sans', 'Segoe UI', sans-serif",
    fontSize: 14,
    overflow: "hidden",
  },

  // --- Sidebar ---
  sidebar: {
    width: 56,
    minWidth: 56,
    background: "#242529",
    borderRight: "1px solid #323337",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    padding: "16px 0",
    gap: 24,
  },
  sidebarLogo: {
    width: 36,
    height: 36,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  logoText: {
    fontFamily: "'Alumni Sans', sans-serif",
    fontWeight: 800,
    fontSize: 28,
    color: "white",
  },
  sidebarNav: {
    flex: 1,
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: 4,
  },
  sidebarBtn: {
    width: 40,
    height: 40,
    borderRadius: 12,
    border: "none",
    background: "transparent",
    color: "#86888d",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
    transition: "all 0.15s",
  },
  sidebarBtnActive: {
    background: "#323337",
    color: "#F5604B",
  },
  stepDone: {
    position: "absolute",
    top: -2,
    right: -2,
    width: 14,
    height: 14,
    borderRadius: "50%",
    background: "#5ED9C1",
    color: "#1d1f20",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: 8,
  },
  sidebarBottom: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: 12,
  },
  avatar: {
    width: 36,
    height: 36,
    borderRadius: "50%",
    background: "#323337",
    border: "1px solid #86888d",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: 13,
    fontWeight: 600,
    color: "#f4f5f6",
  },

  // --- Left Panel ---
  leftPanel: {
    width: 420,
    minWidth: 420,
    borderRight: "1px solid #323337",
    display: "flex",
    flexDirection: "column",
    background: "#242529",
  },
  panelHeader: {
    padding: "12px 16px",
    borderBottom: "1px solid #323337",
    display: "flex",
    flexDirection: "column",
    gap: 10,
    boxShadow: "0 4px 8px rgba(0,0,0,0.3)",
  },
  headerLeft: {
    display: "flex",
    alignItems: "center",
    gap: 10,
  },
  headerBtn: {
    width: 36,
    height: 36,
    borderRadius: 8,
    border: "none",
    background: "#323337",
    color: "#9ca1aa",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    cursor: "pointer",
    transition: "all 0.15s",
  },
  headerSub: {
    fontSize: 10,
    color: "#9ca1aa",
    letterSpacing: 0.5,
  },
  headerTitle: {
    fontSize: 14,
    fontWeight: 600,
    color: "#f4f5f6",
    display: "flex",
    alignItems: "center",
    gap: 6,
  },
  stepIndicator: {
    display: "flex",
    alignItems: "center",
    gap: 0,
    padding: "4px 0",
  },
  stepDot: {
    width: 22,
    height: 22,
    borderRadius: "50%",
    fontSize: 11,
    fontWeight: 700,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    transition: "all 0.2s",
  },

  // --- Chat ---
  leftContent: {
    flex: 1,
    display: "flex",
    flexDirection: "column",
    overflow: "hidden",
  },
  chatArea: {
    flex: 1,
    overflowY: "auto",
    padding: "16px 12px",
    display: "flex",
    flexDirection: "column",
    gap: 12,
  },
  chatMsg: {
    display: "flex",
    gap: 8,
    alignItems: "flex-start",
  },
  chatMsgUser: {
    justifyContent: "flex-end",
  },
  chatMsgAI: {
    justifyContent: "flex-start",
  },
  chatMsgStatus: {
    justifyContent: "flex-start",
    opacity: 0.6,
  },
  aiIcon: {
    width: 28,
    height: 28,
    borderRadius: 8,
    background: "#323337",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
    color: "#F5604B",
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: "50%",
    background: "#5ED9C1",
    marginTop: 8,
    flexShrink: 0,
    animation: "pulse 1.5s ease-in-out infinite",
  },
  chatBubbleUser: {
    background: "#323337",
    border: "1px solid #3b3c41",
    borderRadius: "16px 16px 4px 16px",
    padding: "10px 14px",
    fontSize: 14,
    color: "#f4f5f6",
    maxWidth: "85%",
    lineHeight: 1.5,
  },
  chatBubbleAI: {
    fontSize: 14,
    color: "#9ca1aa",
    maxWidth: "85%",
    lineHeight: 1.5,
  },

  // --- Forms ---
  formCard: {
    background: "#1d1f20",
    border: "1px solid #3b3c41",
    borderRadius: 14,
    padding: 20,
    display: "flex",
    flexDirection: "column",
    gap: 14,
  },
  formCardHeader: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
  },
  formCardTitle: {
    fontSize: 16,
    fontWeight: 600,
    color: "#f4f5f6",
  },
  demoPill: {
    background: "#F5604B",
    color: "#1d1f20",
    border: "none",
    borderRadius: 50,
    padding: "4px 12px",
    fontSize: 12,
    fontWeight: 600,
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    gap: 4,
  },
  optionalBadge: {
    fontSize: 11,
    color: "#86888d",
    background: "#323337",
    borderRadius: 50,
    padding: "2px 10px",
  },
  formDesc: {
    fontSize: 13,
    color: "#86888d",
    lineHeight: 1.5,
    margin: 0,
  },
  formField: {
    display: "flex",
    flexDirection: "column",
    gap: 4,
  },
  formLabel: {
    fontSize: 12,
    fontWeight: 500,
    color: "#9ca1aa",
  },
  formInput: {
    background: "#242529",
    border: "1px solid #3b3c41",
    borderRadius: 10,
    padding: "10px 12px",
    color: "#f4f5f6",
    fontSize: 14,
    outline: "none",
    transition: "border-color 0.15s",
  },
  formTextarea: {
    background: "#242529",
    border: "1px solid #3b3c41",
    borderRadius: 10,
    padding: "10px 12px",
    color: "#f4f5f6",
    fontSize: 14,
    outline: "none",
    resize: "vertical",
    fontFamily: "inherit",
    transition: "border-color 0.15s",
  },
  formActions: {
    display: "flex",
    gap: 8,
    justifyContent: "flex-end",
  },
  primaryBtn: {
    background: "#F5604B",
    color: "#1d1f20",
    border: "none",
    borderRadius: 10,
    padding: "10px 20px",
    fontSize: 14,
    fontWeight: 600,
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    gap: 6,
    transition: "all 0.15s",
  },
  secondaryBtn: {
    background: "transparent",
    color: "#9ca1aa",
    border: "1px solid #3b3c41",
    borderRadius: 10,
    padding: "10px 20px",
    fontSize: 14,
    cursor: "pointer",
    transition: "all 0.15s",
  },

  // --- Connectors ---
  connectorGroup: {
    display: "flex",
    flexDirection: "column",
    gap: 6,
  },
  connectorCatLabel: {
    fontSize: 11,
    fontWeight: 600,
    color: "#86888d",
    textTransform: "uppercase",
    letterSpacing: 1,
  },
  connectorRow: {
    display: "flex",
    gap: 6,
    flexWrap: "wrap",
  },
  connectorChip: {
    display: "flex",
    alignItems: "center",
    gap: 6,
    padding: "6px 10px",
    borderRadius: 10,
    border: "1px solid #3b3c41",
    background: "transparent",
    cursor: "pointer",
    color: "#f4f5f6",
    fontSize: 13,
    transition: "all 0.15s",
  },
  connectorIcon: {
    width: 22,
    height: 22,
    borderRadius: 6,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: "white",
    fontSize: 12,
    fontWeight: 700,
  },
  connectorName: {
    fontSize: 13,
  },
  connectedBadge: {
    color: "#5ED9C1",
    marginLeft: 2,
  },

  // --- Progress ---
  progressBar: {
    width: "100%",
    height: 6,
    borderRadius: 3,
    background: "#323337",
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
    background: "linear-gradient(90deg, #F5604B, #5ED9C1)",
    borderRadius: 3,
    transition: "width 0.6s ease",
  },
  researchPhase: {
    display: "flex",
    alignItems: "center",
    gap: 8,
    fontSize: 13,
    color: "#9ca1aa",
  },
  pulseDot: {
    width: 8,
    height: 8,
    borderRadius: "50%",
    background: "#5ED9C1",
    flexShrink: 0,
  },

  // --- Chat Input ---
  chatInputWrap: {
    borderTop: "1px solid #323337",
    padding: 12,
    display: "flex",
    flexDirection: "column",
    gap: 8,
    background: "#242529",
  },
  chatInputBar: {
    display: "flex",
    gap: 8,
    alignItems: "center",
    background: "#1d1f20",
    border: "1px solid #F5604B",
    borderRadius: 14,
    padding: "8px 12px",
  },
  chatInputField: {
    flex: 1,
    background: "transparent",
    border: "none",
    color: "#f4f5f6",
    fontSize: 14,
    outline: "none",
    fontFamily: "inherit",
  },
  sendBtn: {
    width: 36,
    height: 36,
    borderRadius: "50%",
    border: "none",
    background: "#F5604B",
    color: "#1d1f20",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    cursor: "pointer",
    transition: "all 0.15s",
  },
  quickActions: {
    display: "flex",
    gap: 6,
    flexWrap: "wrap",
  },
  quickChip: {
    background: "#323337",
    color: "#9ca1aa",
    border: "1px solid #3b3c41",
    borderRadius: 20,
    padding: "4px 12px",
    fontSize: 12,
    cursor: "pointer",
    transition: "all 0.15s",
  },

  // --- Right Panel ---
  rightPanel: {
    flex: 1,
    display: "flex",
    flexDirection: "column",
    overflow: "hidden",
    background: "#1d1f20",
  },
  rightHeader: {
    padding: "12px 20px",
    borderBottom: "1px solid #323337",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    background: "#242529",
    boxShadow: "0 4px 8px rgba(0,0,0,0.3)",
  },
  rightHeaderTitle: {
    fontSize: 15,
    fontWeight: 600,
    color: "#f4f5f6",
  },
  rightHeaderSub: {
    fontSize: 11,
    color: "#86888d",
  },
  rightHeaderActions: {
    display: "flex",
    gap: 8,
  },

  // --- Map Tabs ---
  mapTabs: {
    display: "flex",
    gap: 0,
    padding: "0 20px",
    borderBottom: "1px solid #323337",
    background: "#242529",
    overflowX: "auto",
  },
  mapTab: {
    padding: "12px 16px",
    border: "none",
    borderBottom: "2px solid transparent",
    background: "transparent",
    color: "#86888d",
    fontSize: 13,
    fontWeight: 500,
    cursor: "pointer",
    whiteSpace: "nowrap",
    transition: "all 0.15s",
  },
  mapTabActive: {
    color: "#F5604B",
    borderBottomColor: "#F5604B",
  },

  // --- Map Content ---
  rightContent: {
    flex: 1,
    overflowY: "auto",
    padding: 0,
  },
  mapContainer: {
    padding: "32px 40px",
    display: "flex",
    flexDirection: "column",
    gap: 24,
  },
  mapTitle: {
    fontSize: 28,
    fontWeight: 700,
    color: "#f4f5f6",
    margin: 0,
    letterSpacing: -0.5,
  },

  // --- Empty State ---
  emptyState: {
    flex: 1,
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    padding: 60,
    textAlign: "center",
    height: "100%",
    minHeight: 500,
  },
  emptyIcon: {
    width: 60,
    height: 60,
    borderRadius: 16,
    background: "#323337",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: "#86888d",
    marginBottom: 20,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: 600,
    color: "#f4f5f6",
    marginBottom: 8,
  },
  emptyDesc: {
    fontSize: 14,
    color: "#86888d",
    maxWidth: 360,
    lineHeight: 1.5,
  },

  // --- Executive Summary ---
  docHeader: {
    display: "flex",
    flexDirection: "column",
    gap: 8,
  },
  docMeta: {
    display: "flex",
    justifyContent: "space-between",
    fontSize: 11,
    color: "#86888d",
    letterSpacing: 0.5,
  },
  docTitle: {
    fontSize: 32,
    fontWeight: 700,
    color: "#f4f5f6",
    margin: 0,
    letterSpacing: -0.5,
    lineHeight: 1.2,
  },
  separator: {
    height: 2,
    background: "rgba(156,161,170,0.15)",
    borderRadius: 1,
  },
  summaryGrid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: 16,
  },
  summaryCard: {
    background: "#242529",
    border: "1px solid #323337",
    borderRadius: 14,
    padding: 20,
    display: "flex",
    flexDirection: "column",
    gap: 8,
  },
  summaryCardIcon: {
    fontSize: 24,
  },
  summaryCardTitle: {
    fontSize: 15,
    fontWeight: 600,
    color: "#f4f5f6",
  },
  summaryCardText: {
    fontSize: 13,
    color: "#9ca1aa",
    lineHeight: 1.6,
  },
  dataTag: {
    display: "inline-flex",
    alignItems: "center",
    gap: 4,
    fontSize: 10,
    color: "#F5604B",
    background: "rgba(245,96,75,0.1)",
    borderRadius: 20,
    padding: "2px 10px",
    width: "fit-content",
    marginTop: 4,
  },
  dataTagLive: {
    display: "inline-flex",
    alignItems: "center",
    gap: 4,
    fontSize: 10,
    color: "#5ED9C1",
    background: "rgba(94,217,193,0.1)",
    borderRadius: 20,
    padding: "2px 10px",
    width: "fit-content",
    marginTop: 4,
  },
  dataTagSmall: {
    fontSize: 9,
    color: "#5ED9C1",
    background: "rgba(94,217,193,0.1)",
    borderRadius: 20,
    padding: "1px 8px",
  },
  insightBox: {
    background: "linear-gradient(135deg, rgba(245,96,75,0.08), rgba(94,217,193,0.08))",
    border: "1px solid rgba(245,96,75,0.2)",
    borderRadius: 14,
    padding: 24,
    display: "flex",
    flexDirection: "column",
    gap: 8,
  },
  insightTitle: {
    fontSize: 16,
    fontWeight: 600,
    color: "#F5604B",
  },
  insightText: {
    fontSize: 14,
    color: "#cccdd0",
    lineHeight: 1.7,
  },

  // --- BMC ---
  bmcGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(5, 1fr)",
    gridTemplateRows: "repeat(3, auto)",
    gap: 8,
  },
  bmcBlock: {
    background: "#242529",
    border: "1px solid #323337",
    borderRadius: 10,
    padding: 14,
    display: "flex",
    flexDirection: "column",
    gap: 8,
    minHeight: 100,
  },
  bmcHighlight: {
    border: "1px solid rgba(245,96,75,0.3)",
    background: "rgba(245,96,75,0.04)",
  },
  bmcBlockHeader: {
    display: "flex",
    alignItems: "center",
    gap: 6,
    flexWrap: "wrap",
  },
  bmcBlockKey: {
    fontSize: 10,
    fontWeight: 700,
    color: "#F5604B",
    background: "rgba(245,96,75,0.15)",
    borderRadius: 4,
    padding: "1px 5px",
  },
  bmcBlockTitle: {
    fontSize: 12,
    fontWeight: 600,
    color: "#f4f5f6",
  },
  bmcList: {
    margin: 0,
    padding: "0 0 0 14px",
    listStyle: "disc",
  },
  bmcItem: {
    fontSize: 11,
    color: "#9ca1aa",
    lineHeight: 1.7,
  },

  // --- VPC ---
  vpcLayout: {
    display: "flex",
    gap: 32,
    alignItems: "center",
    justifyContent: "center",
    flexWrap: "wrap",
  },
  vpcSquare: {
    background: "#242529",
    border: "2px solid #F5604B",
    borderRadius: 16,
    padding: 24,
    width: 320,
    display: "flex",
    flexDirection: "column",
    gap: 16,
  },
  vpcSquareLabel: {
    fontSize: 16,
    fontWeight: 700,
    color: "#F5604B",
    textAlign: "center",
  },
  vpcCircle: {
    background: "#242529",
    border: "2px solid #5ED9C1",
    borderRadius: 160,
    padding: "40px 28px",
    width: 320,
    display: "flex",
    flexDirection: "column",
    gap: 16,
    alignItems: "center",
  },
  vpcCircleLabel: {
    fontSize: 16,
    fontWeight: 700,
    color: "#5ED9C1",
    textAlign: "center",
  },
  vpcArrow: {
    fontSize: 32,
    color: "#86888d",
    fontWeight: 300,
  },
  vpcSection: {
    display: "flex",
    flexDirection: "column",
    gap: 6,
  },
  vpcSectionTitle: {
    fontSize: 12,
    fontWeight: 600,
    color: "#86888d",
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  vpcChips: {
    display: "flex",
    gap: 4,
    flexWrap: "wrap",
  },
  vpcChip: {
    background: "#323337",
    border: "1px solid #3b3c41",
    borderRadius: 8,
    padding: "4px 10px",
    fontSize: 11,
    color: "#cccdd0",
  },
  vpcChipGreen: {
    borderColor: "rgba(94,217,193,0.3)",
    background: "rgba(94,217,193,0.08)",
    color: "#5ED9C1",
  },
  vpcChipRed: {
    borderColor: "rgba(229,57,53,0.3)",
    background: "rgba(229,57,53,0.08)",
    color: "#E53935",
  },
  vpcChipBlue: {
    borderColor: "rgba(26,115,232,0.3)",
    background: "rgba(26,115,232,0.08)",
    color: "#7aabf5",
  },

  // --- Persona ---
  personaGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: 16,
  },
  personaCard: {
    background: "#242529",
    border: "1px solid #323337",
    borderRadius: 14,
    padding: 20,
    display: "flex",
    flexDirection: "column",
    gap: 12,
  },
  personaHeader: {
    display: "flex",
    gap: 12,
    alignItems: "center",
  },
  personaEmoji: {
    fontSize: 32,
    width: 48,
    height: 48,
    borderRadius: 12,
    background: "#323337",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  personaName: {
    fontSize: 15,
    fontWeight: 600,
    color: "#f4f5f6",
  },
  personaRole: {
    fontSize: 12,
    color: "#86888d",
  },
  personaMetrics: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    fontSize: 11,
    color: "#9ca1aa",
    background: "#1d1f20",
    borderRadius: 8,
    padding: "6px 10px",
  },
  personaSection: {
    display: "flex",
    flexDirection: "column",
    gap: 4,
  },
  personaSectionTitle: {
    fontSize: 11,
    fontWeight: 600,
    color: "#86888d",
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  personaItem: {
    fontSize: 12,
    color: "#cccdd0",
    lineHeight: 1.5,
  },
  personaTraits: {
    display: "flex",
    gap: 4,
    flexWrap: "wrap",
    marginTop: 4,
  },
  personaTrait: {
    background: "rgba(245,96,75,0.08)",
    border: "1px solid rgba(245,96,75,0.2)",
    borderRadius: 20,
    padding: "2px 10px",
    fontSize: 10,
    color: "#F5604B",
  },

  // --- Journey ---
  journeyGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(6, 1fr)",
    gap: 8,
  },
  journeyStage: {
    background: "#242529",
    border: "1px solid #323337",
    borderRadius: 12,
    padding: 14,
    display: "flex",
    flexDirection: "column",
    gap: 8,
    alignItems: "center",
    textAlign: "center",
    position: "relative",
  },
  journeyStageAlert: {
    border: "1px solid rgba(229,57,53,0.4)",
    background: "rgba(229,57,53,0.04)",
  },
  journeyEmoji: { fontSize: 24 },
  journeyName: { fontSize: 13, fontWeight: 600, color: "#f4f5f6" },
  journeyConversion: { fontSize: 20, fontWeight: 700, color: "#F5604B" },
  journeySentimentBar: {
    width: "100%",
    height: 4,
    borderRadius: 2,
    background: "#323337",
    overflow: "hidden",
  },
  journeySentimentFill: {
    height: "100%",
    borderRadius: 2,
    transition: "width 0.6s",
  },
  journeySentimentLabel: {
    fontSize: 10,
    color: "#86888d",
  },
  journeyTouchpoints: {
    display: "flex",
    flexDirection: "column",
    gap: 2,
    width: "100%",
  },
  journeyTP: {
    fontSize: 10,
    color: "#9ca1aa",
    background: "#1d1f20",
    borderRadius: 6,
    padding: "3px 6px",
    textAlign: "center",
  },
  journeyNote: {
    fontSize: 10,
    color: "#F5604B",
    fontWeight: 500,
    lineHeight: 1.4,
    marginTop: 4,
  },
  journeyNoteAlert: {
    color: "#E53935",
  },
  journeyArrow: {
    position: "absolute",
    right: -12,
    top: "50%",
    transform: "translateY(-50%)",
    color: "#3b3c41",
    fontSize: 16,
    zIndex: 1,
  },

  // --- Blue Ocean ---
  blueOceanLegend: {
    display: "flex",
    gap: 20,
    flexWrap: "wrap",
    justifyContent: "center",
  },
  legendItem: {
    display: "flex",
    alignItems: "center",
    gap: 6,
  },
  legendDot: {
    width: 10,
    height: 10,
    borderRadius: "50%",
  },
  legendLabel: {
    fontSize: 12,
    color: "#9ca1aa",
  },
  blueOceanInsight: {
    display: "flex",
    alignItems: "flex-start",
    gap: 8,
    background: "rgba(245,96,75,0.06)",
    border: "1px solid rgba(245,96,75,0.15)",
    borderRadius: 10,
    padding: "12px 16px",
    fontSize: 13,
    color: "#cccdd0",
    lineHeight: 1.6,
  },
};
