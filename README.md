# Infrastructure & Security Labs

> A growing, evidence-driven portfolio of hands-on networking, Linux systems, infrastructure resilience, and defensive security experiments.

Each lab starts with a set of concepts, turns them into a controlled topology, and records what worked, what failed, and what was learned. The focus is engineering reasoning, reproducibility, validation, and honest reporting rather than claims of production readiness.

## Lab catalog

| ID | Lab | Coverage | Status |
|---|---|---|---|
| 001 | [Secure Infrastructure Lab](labs/001-secure-infrastructure/README.md) | Linux, virtual networking, TCP/HTTP, SSH, firewall, access control, audit logs | Completed (7/7 phases) |
| 002 | [Routing & Resilience Lab](labs/002-routing-and-resilience/README.md) | Network namespaces, static routes, OSPF, eBGP, failover, recovery, defensive controls, binary data | Completed (35 documented activities) |

## Learning approach

```mermaid
flowchart LR
    A["Select concepts"] --> B["Design an isolated lab"]
    B --> C["Implement"]
    C --> D["Test normal and failure states"]
    D --> E["Analyze evidence"]
    E --> F["Document and sanitize"]
    F --> A
```

Every lab includes an architecture, learning objectives, an activity log, reported results, limitations, and next steps. See [the lab template](templates/LAB_TEMPLATE.md) and [roadmap](ROADMAP.md).

## Portfolio focus

| Area | Demonstrated concepts |
|---|---|
| Networking | IPv4, subnets, routing tables, TCP/IP, OSPF, BGP, failure handling |
| Systems | Linux services, sockets, permissions, namespaces, virtualization |
| Defensive security | Key-based SSH, filtering, least privilege, integrity, rate limiting |
| Reliability | Fault isolation, recovery, verification, evidence preservation |

## Evidence and scope

This repository contains **sanitized public case studies**, not the private lab notebooks or deployment-ready automation. Outcomes are transcribed from recorded student experiments; the public tables are summaries, not independently verified raw evidence. Original packet traces, screenshots, host identifiers, exact management addresses, credentials, cryptographic keys, system configuration backups, and local paths are not published.

Testing was confined to personally controlled local virtual environments. Synthetic security models are explicitly labeled. No third-party tests, live attacks, rootkits, or anonymous service deployments are represented. A passing local lab check is not a production security certification.

## Author

Independent learning portfolio by [Jareth92](https://github.com/Jareth92), Computer Engineering student. The repository is a continuing record of self-directed experiments.
