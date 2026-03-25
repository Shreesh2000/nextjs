'use client';

export default function BehavioralPage() {
  return (
    <div>
      <div className="page-header">
        <span className="page-tag">Soft Skills & Leadership</span>
        <h1 className="page-title">Behavioral Interview Prep</h1>
        <p className="page-subtitle">
          Master the STAR method and prepare for common behavioral questions asked at Metron Security.
        </p>
      </div>

      <div className="stagger-children">
        {/* STAR Method */}
        <div className="concept-card" data-accent="blue">
          <h2>⭐ The STAR Method</h2>
          <p>The gold standard for answering behavioral questions. Be specific, concise, and result-oriented.</p>
          <div className="grid-2" style={{ gap: '1rem', marginTop: '1rem' }}>
            <div className="note-box info">
              <strong>S: Situation</strong><br/>
              Set the scene. Provide context (1-2 sentences).
            </div>
            <div className="note-box info">
              <strong>T: Task</strong><br/>
              What was your specific responsibility in that situation?
            </div>
            <div className="note-box info">
              <strong>A: Action</strong><br/>
              What <strong>YOU</strong> did. Use "I" not "we". Focus on steps taken.
            </div>
            <div className="note-box success">
              <strong>R: Result</strong><br/>
              The outcome. Quantify if possible (e.g., "saved 20% time").
            </div>
          </div>
        </div>

        {/* Q1: Tell me about yourself */}
        <div className="concept-card" data-accent="purple">
          <h2>👤 Q1: Tell me about yourself.</h2>
          <div className="note-box info">
            <strong>The Formula:</strong> Past (Experience) → Present (Current role/skills) → Future (Why this role).
          </div>
          <div className="followup">
            <div className="followup-a">
              Focus on your technical journey, specifically JavaScript/TypeScript/Python and your passion for integrations and security. 
              "I am a Full Stack Developer with X years of experience, specialized in building scalable integrations..."
            </div>
          </div>
        </div>

        {/* Q2: Hardest technical challenge */}
        <div className="concept-card" data-accent="orange">
          <h2>🛠️ Q2: Tell me about your hardest technical challenge.</h2>
          <div className="note-box warning">
            <strong>Interviewer Tip:</strong> They want to see your problem-solving process and how you handle ambiguity.
          </div>
          <p>
            Choose a story involving a complex bug, a performance bottleneck, or a difficult integration. 
            Highlight how you debugged it (logs, tools) and the final optimized solution.
          </p>
        </div>

        {/* Q3: Conflict with a teammate */}
        <div className="concept-card" data-accent="red">
          <h2>🤝 Q3: Describe a conflict with a teammate.</h2>
          <p>
            Focus on <strong>professional</strong> conflict (design decisions, code reviews), never personal. 
            Show empathy, open communication, and how you arrived at a win-win resolution.
          </p>
        </div>

        {/* Rapid Fire Behavioral */}
        <div className="concept-card" data-accent="green">
          <h2>⚡ Rapid Fire Behavioral</h2>
          <ul className="list-disc" style={{ marginLeft: '1.5rem' }}>
            <li><strong>Q4: Why Metron?</strong> Show you researched the company—mention their focus on cybersecurity and integrations.</li>
            <li><strong>Q5: How do you handle tight deadlines?</strong> Prioritization, communication, and focused execution.</li>
            <li><strong>Q6: Where do you see yourself in 3-5 years?</strong> Growth in technical depth (Architect) or team leadership.</li>
            <li><strong>Q7: Do you have any questions for us?</strong> "How do you handle rate limits across 250 platforms?" or "What does a typical sprint look like here?"</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
