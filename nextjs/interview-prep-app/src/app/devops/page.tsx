'use client';

export default function DevOpsPage() {
  return (
    <div>
      <div className="page-header">
        <span className="page-tag">CI/CD & Kubernetes</span>
        <h1 className="page-title">Cloud & DevOps</h1>
        <p className="page-subtitle">
          Mastering modern infrastructure, automation, and deployment strategies for scale.
        </p>
      </div>

      <div className="stagger-children">
        {/* CI/CD Pipeline */}
        <div className="concept-card" data-accent="blue">
          <h2>🚀 CI/CD Pipeline (Q64)</h2>
          <p>The sequence of steps that take your code from a commit to production.</p>
          <div className="note-box info">
            <strong>Standard Pipeline Steps:</strong>
            <ol style={{ marginLeft: '1.5rem', marginTop: '0.5rem' }}>
              <li><strong>Lint/Static Analysis:</strong> Check for code style and bugs.</li>
              <li><strong>Unit Tests:</strong> Verify individual functions (fast).</li>
              <li><strong>Build:</strong> Compile/Bundle assets into Docker image.</li>
              <li><strong>Integration Tests:</strong> Verify component interactions in staging.</li>
              <li><strong>Blue-Green/Canary:</strong> Roll out to production gradually.</li>
            </ol>
          </div>
        </div>

        {/* Docker vs VM */}
        <div className="concept-card" data-accent="green">
          <h2>🐳 Docker vs VMs (Q65)</h2>
          <table className="comparison-table">
            <thead>
              <tr><th>Feature</th><th>Virtual Machines (VMs)</th><th>Docker Containers</th></tr>
            </thead>
            <tbody>
              <tr><td>OS</td><td>Full OS (Heavy)</td><td>Shared OS kernel (Light)</td></tr>
              <tr><td>Speed</td><td>Minutes to boot</td><td>Seconds to start</td></tr>
              <tr><td>Isolation</td><td>Hardware-level (Strong)</td><td>Process-level (Lighter)</td></tr>
              <tr><td>Portability</td><td>Depends on hypervisor</td><td>Run anywhere (identical image)</td></tr>
            </tbody>
          </table>
        </div>

        {/* Kubernetes Basics */}
        <div className="concept-card" data-accent="purple">
          <h2>☸️ Kubernetes (K8s) (Q66, Q67)</h2>
          <p>Container orchestration for managing hundreds of services.</p>
          <div className="note-box success">
            <strong>Core Concepts:</strong>
            <ul style={{ marginLeft: '1.5rem', marginTop: '0.5rem' }}>
              <li><strong>Pod:</strong> Smallest unit (runs one or more containers).</li>
              <li><strong>Service:</strong> Exposes pods to the network (load balancing).</li>
              <li><strong>Deployment:</strong> Manages state (replica counts, rollouts).</li>
              <li><strong>Ingress:</strong> Manages external access (typically HTTP).</li>
            </ul>
          </div>
        </div>

        {/* Serverless vs Managed */}
        <div className="concept-card" data-accent="orange">
          <h2>☁️ Serverless vs Managed (Q68)</h2>
          <div className="grid-2" style={{ gap: '1rem' }}>
            <div className="note-box info">
              <strong>Serverless (Lambda/Cloud Functions)</strong><br/>
              Pay-per-execution, auto-scales to zero. Best for unpredictable traffic.
            </div>
            <div className="note-box success">
              <strong>Managed (ECS/EKS/Fargate)</strong><br/>
              Consistent performance, more control over environment and long-running tasks.
            </div>
          </div>
        </div>

        {/* Secrets & Rotation */}
        <div className="concept-card" data-accent="red">
          <h2>🔑 Secrets Management (Q69, Q70)</h2>
          <p>Never commit environment variables (especially API keys) to Git.</p>
          <div className="note-box warning">
            <strong>Best Practices:</strong>
            <ul style={{ marginLeft: '1.5rem', marginTop: '0.5rem' }}>
              <li>Use <strong>Vault</strong> (HashiCorp) or <strong>AWS Secrets Manager</strong>.</li>
              <li>Implement <strong>Automatic Rotation</strong> for long-lived keys.</li>
              <li>Inject secrets at runtime via environment variables or volume mounts.</li>
            </ul>
          </div>
        </div>

        {/* Rapid Fire DevOps */}
        <div className="concept-card" data-accent="blue">
          <h2>⚡ DevOps Q&A (Metron Favourites)</h2>
          <ul className="list-disc" style={{ marginLeft: '1.5rem' }}>
            <li><strong>Q93: What is Infrastructure as Code (IaC)?</strong> Using tools like <strong>Terraform</strong> or <strong>Ansible</strong> to manage cloud resources via code files.</li>
            <li><strong>Q94: What is a Load Balancer?</strong> Distributes incoming traffic across multiple backend servers to ensure high availability.</li>
            <li><strong>Q112: What is DNS?</strong> Domain Name System—resolves human-readable domain names (metron.ai) to IP addresses.</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
