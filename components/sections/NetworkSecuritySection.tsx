import {
  Activity,
  ChevronDown,
  KeyRound,
  Layers,
  ShieldCheck,
} from "lucide-react";
import { networkSecuritySources } from "@/content/network-security";

function CloudNetworkDiagram() {
  return (
    <figure className="network-figure">
      <svg
        className="network-diagram"
        viewBox="0 0 1040 650"
        role="img"
        aria-labelledby="network-diagram-title network-diagram-description"
      >
        <title id="network-diagram-title">
          Conceptual AWS segmented web application network
        </title>
        <desc id="network-diagram-description">
          Internet traffic reaches a public load balancer through an internet
          gateway. The load balancer can reach application workloads in a
          private subnet, and only the application tier can reach the isolated
          database subnet. Security groups protect resources, network ACLs
          provide subnet-level filtering, and separate identity and logging
          controls support access, monitoring and response.
        </desc>
        <defs>
          <marker
            id="network-arrow"
            markerWidth="10"
            markerHeight="10"
            refX="8"
            refY="5"
            orient="auto"
          >
            <path d="M0 0 L10 5 L0 10 Z" fill="#6ed9ce" />
          </marker>
          <marker
            id="network-arrow-muted"
            markerWidth="10"
            markerHeight="10"
            refX="8"
            refY="5"
            orient="auto"
          >
            <path d="M0 0 L10 5 L0 10 Z" fill="#7f93a3" />
          </marker>
        </defs>
        <rect
          x="230"
          y="46"
          width="780"
          height="438"
          rx="18"
          fill="#101a22"
          stroke="#6ed9ce"
          strokeWidth="2"
          strokeDasharray="9 7"
        />
        <text x="252" y="78" className="diagram-label diagram-vpc-label">
          AWS VPC · isolated virtual network
        </text>

        <rect
          x="22"
          y="210"
          width="130"
          height="76"
          rx="12"
          className="diagram-node"
        />
        <text x="87" y="242" textAnchor="middle" className="diagram-label">
          Internet
        </text>
        <text x="87" y="264" textAnchor="middle" className="diagram-small">
          clients
        </text>

        <rect
          x="165"
          y="222"
          width="62"
          height="52"
          rx="10"
          className="diagram-node diagram-node-accent"
        />
        <text x="196" y="243" textAnchor="middle" className="diagram-small">
          Internet
        </text>
        <text x="196" y="261" textAnchor="middle" className="diagram-small">
          gateway
        </text>
        <line
          x1="152"
          y1="248"
          x2="163"
          y2="248"
          className="diagram-arrow"
          markerEnd="url(#network-arrow)"
        />

        <rect
          x="250"
          y="98"
          width="190"
          height="352"
          rx="14"
          className="diagram-subnet diagram-public"
        />
        <text x="345" y="128" textAnchor="middle" className="diagram-label">
          Public subnet
        </text>
        <text x="345" y="150" textAnchor="middle" className="diagram-small">
          route to gateway
        </text>
        <rect
          x="272"
          y="205"
          width="146"
          height="94"
          rx="10"
          className="diagram-node"
        />
        <text x="345" y="235" textAnchor="middle" className="diagram-label">
          Load balancer
        </text>
        <text x="345" y="257" textAnchor="middle" className="diagram-small">
          HTTPS / TLS 443
        </text>
        <text x="345" y="280" textAnchor="middle" className="diagram-small">
          scoped load balancer SG
        </text>
        <text x="345" y="378" textAnchor="middle" className="diagram-small">
          subnet network ACL
        </text>
        <line
          x1="228"
          y1="248"
          x2="269"
          y2="248"
          className="diagram-arrow"
          markerEnd="url(#network-arrow)"
        />

        <rect
          x="457"
          y="98"
          width="222"
          height="352"
          rx="14"
          className="diagram-subnet diagram-private"
        />
        <text x="568" y="128" textAnchor="middle" className="diagram-label">
          Private application subnet
        </text>
        <text x="568" y="150" textAnchor="middle" className="diagram-small">
          no direct inbound internet route
        </text>
        <rect
          x="481"
          y="205"
          width="174"
          height="94"
          rx="10"
          className="diagram-node"
        />
        <text x="568" y="235" textAnchor="middle" className="diagram-label">
          App workload
        </text>
        <text x="568" y="257" textAnchor="middle" className="diagram-small">
          only required app port
        </text>
        <text x="568" y="280" textAnchor="middle" className="diagram-small">
          app security group
        </text>
        <text x="568" y="378" textAnchor="middle" className="diagram-small">
          subnet network ACL
        </text>
        <line
          x1="419"
          y1="248"
          x2="478"
          y2="248"
          className="diagram-arrow"
          markerEnd="url(#network-arrow)"
        />

        <rect
          x="696"
          y="98"
          width="292"
          height="352"
          rx="14"
          className="diagram-subnet diagram-isolated"
        />
        <text x="842" y="128" textAnchor="middle" className="diagram-label">
          Isolated data subnet
        </text>
        <text x="842" y="150" textAnchor="middle" className="diagram-small">
          no internet route
        </text>
        <rect
          x="754"
          y="205"
          width="176"
          height="94"
          rx="10"
          className="diagram-node"
        />
        <text x="842" y="235" textAnchor="middle" className="diagram-label">
          Database
        </text>
        <text x="842" y="257" textAnchor="middle" className="diagram-small">
          only app-tier traffic
        </text>
        <text x="842" y="280" textAnchor="middle" className="diagram-small">
          database security group
        </text>
        <text x="842" y="378" textAnchor="middle" className="diagram-small">
          subnet network ACL
        </text>
        <line
          x1="657"
          y1="248"
          x2="751"
          y2="248"
          className="diagram-arrow"
          markerEnd="url(#network-arrow)"
        />

        <rect
          x="38"
          y="526"
          width="314"
          height="86"
          rx="12"
          className="diagram-node"
        />
        <text x="195" y="554" textAnchor="middle" className="diagram-label">
          Approved administrators
        </text>
        <text x="195" y="578" textAnchor="middle" className="diagram-small">
          authenticated and authorized
        </text>
        <text x="195" y="598" textAnchor="middle" className="diagram-small">
          avoids public SSH / RDP exposure
        </text>
        <rect
          x="370"
          y="526"
          width="126"
          height="86"
          rx="12"
          className="diagram-node"
        />
        <text x="433" y="554" textAnchor="middle" className="diagram-label">
          Session
        </text>
        <text x="433" y="576" textAnchor="middle" className="diagram-label">
          Manager
        </text>
        <text x="433" y="598" textAnchor="middle" className="diagram-small">
          managed access
        </text>
        <line
          x1="352"
          y1="568"
          x2="367"
          y2="568"
          className="diagram-arrow-muted"
          markerEnd="url(#network-arrow-muted)"
        />

        <rect
          x="504"
          y="526"
          width="484"
          height="86"
          rx="12"
          className="diagram-node"
        />
        <text x="746" y="554" textAnchor="middle" className="diagram-label">
          Monitoring and audit
        </text>
        <text x="746" y="578" textAnchor="middle" className="diagram-small">
          VPC Flow Logs · CloudTrail · CloudWatch
        </text>
        <text x="746" y="598" textAnchor="middle" className="diagram-small">
          review signals, alert and support incident response
        </text>
        <line
          x1="842"
          y1="452"
          x2="842"
          y2="523"
          className="diagram-arrow-muted"
          markerEnd="url(#network-arrow-muted)"
        />
      </svg>
      <figcaption>
        Conceptual diagram; select real routes and controls for each workload.
      </figcaption>
    </figure>
  );
}

export function NetworkSecuritySection() {
  return (
    <section
      className="section-shell network-section"
      id="network-security"
      aria-labelledby="network-security-title"
    >
      <div className="section-heading">
        <p className="eyebrow">03 / Network security</p>
        <h2 id="network-security-title">Network Security</h2>
        <p className="selected-career-label">
          Selected career: Cloud Engineer.
        </p>
      </div>

      <CloudNetworkDiagram />

      <div className="network-control-grid">
        <article className="network-control-card">
          <div className="network-control-heading">
            <span className="network-control-icon" aria-hidden="true">
              <Layers size={21} />
            </span>
            <h3>Network segmentation</h3>
          </div>
          <p>
            A VPC and its subnets separate workload tiers; route tables direct
            traffic but do not filter it.
          </p>
        </article>

        <article className="network-control-card">
          <div className="network-control-heading">
            <span className="network-control-icon" aria-hidden="true">
              <ShieldCheck size={21} />
            </span>
            <h3>Traffic protection</h3>
          </div>
          <p>
            Security groups are stateful, resource-level allow controls; network
            ACLs use ordered, stateless subnet-level allow/deny rules. TLS
            encrypts data in transit.
          </p>
        </article>

        <article className="network-control-card network-control-iam">
          <div className="network-control-heading">
            <span className="network-control-icon" aria-hidden="true">
              <KeyRound size={21} />
            </span>
            <h3>Identity and access</h3>
          </div>
          <p>
            IAM governs identities and AWS actions, not network reachability.
            Pair least-privilege IAM with routes, security groups and network
            ACLs; Session Manager can avoid public admin ports.
          </p>
        </article>

        <article className="network-control-card">
          <div className="network-control-heading">
            <span className="network-control-icon" aria-hidden="true">
              <Activity size={21} />
            </span>
            <h3>Monitoring</h3>
          </div>
          <p>
            VPC Flow Logs record network-interface traffic. Combine logs and
            alerts to investigate, contain exposure and restore service.
          </p>
        </article>
      </div>

      <p className="network-responsibility-note">
        Cloud Engineer security responsibilities include segmenting workloads,
        limiting exposure, securing traffic and access, and monitoring for
        incidents.
      </p>

      <details className="network-sources">
        <summary>
          Research sources
          <ChevronDown size={17} aria-hidden="true" />
        </summary>
        <ul>
          {networkSecuritySources.map((source) => (
            <li key={source.href}>
              <a href={source.href} target="_blank" rel="noreferrer">
                {source.label}
              </a>
            </li>
          ))}
        </ul>
      </details>
    </section>
  );
}
