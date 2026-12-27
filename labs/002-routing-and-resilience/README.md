# LAB-002 — Routing & Resilience Lab

**Status:** 35 activities documented and completed, including a recovered connection test  
**Setting:** A local Ubuntu VM using Linux network namespaces, virtual Ethernet links, FRRouting (FRR), TCP/IP tools, Python, and SHA-256 verification.

## Objective

Build an isolated logical network; observe forwarding and routing-plane behavior; validate controlled failure recovery; investigate service-level defensive controls; and preserve evidence for later review.

## Topology

```mermaid
flowchart TB
  subgraph VM["Local VM: isolated logical network"]
    A["Host A: client"] ---|"Static route"| R1["R1: edge router / private AS 1"]
    R1 ---|"Static route"| B["Host B: internal HTTP"]
    R1 <-->|"OSPF cost 10 + eBGP"| R2["R2: private AS 2"]
    R2 <-->|"OSPF cost 10 + eBGP"| R3["R3: private AS 3"]
    R1 <-->|"OSPF cost 10 only"| R3
  end
```

Host identifiers and AS labels are conceptual, not operational values. The management network is omitted. The namespaces share a kernel and filesystem; they are not independent security sandboxes. There was no default route in the test network. R1 remained the single gateway for the two hosts, so a router triangle does not imply full end-to-end high availability.

### Distinct routing paths

```mermaid
flowchart LR
  subgraph O["OSPF: destination is router loopback"]
    O1["R1"] -->|"10 · direct"| O3["R3"]
    O1 -.->|"10"| O2["R2"] -.->|"10"| O3
  end
  subgraph E["eBGP: destination is advertised test prefix"]
    E1["R1"] -->|"eBGP"| E2["R2"] -->|"eBGP"| E3["R3"]
  end
```

Stable OSPF chose direct cost 10; upon a controlled link failure it selected the alternate cost 20 path, then restored direct cost 10. The dedicated test prefix used a different eBGP path through R2.

## Activity log

Read the [complete 35-activity public log](activity-log.md) for the experiment sequence, observed outcomes, and limitations.

## Selected results

| Test | Observed result | Interpretation |
|---|---|---|
| Local veth connectivity | 6/6 replies, both directions combined | Baseline link reachability |
| Forwarding off / on | 0/2 then 6/6 replies | Static routes alone do not enable forwarding |
| Single static-link interruption / recovery | 0/3 then 3/3 | Original topology has a single point of failure |
| OSPF direct / alternate / restored | 3/3 each after convergence; cost 10 / 20 / 10 | Alternative path selected and recovered |
| BGP prefix withdrawal / restoration | R1 table 3 → 2 → 3 entries; destination unreachable during withdrawal, 3/3 after restore | Controlled reachability update for own prefix |
| Rebuild after reboot | Exit 0, five namespaces recreated | Local network environment reconstructed |
| OSPF retest after reboot | One test failed 0/3; subsequent bidirectional test 10/10 | Recovery observed; root cause unknown |
| HTTP baseline | 5/5 HTTP 200; mean 2.513 ms (2.077–3.091 ms) | Limited sequential observation |
| Defensive rate limit | HTTP 200, 200, 429, then 200 | Rate control and recovery at application layer |
| File integrity check | Initial match → one mismatch → both match | Benign change detection and restoration |
| Layered encryption | Rejected wrong key and altered token; original recovered | Offline authenticated encryption demo |
| Evidence transfer | 12/12 SHA-256 manifest entries matched in Linux and Windows | Byte-level agreement with the recorded manifest |

See [results.csv](results.csv) for selected numerical and categorical observations.

## Data formats and evidence

Three kinds of data were compared: a textual routing-state snapshot, a 33-byte inventory in a custom binary format, and an authenticated ciphertext token represented as text. The binary inventory parser accepted complete records and rejected a deliberately truncated in-memory copy. Invalid magic and version checks were implemented but not independently exercised.

Twelve evidence files were verified against a SHA-256 manifest in both operating systems. The originals include packet evidence, routing state, backups, a reconstruction log, and other local artifacts. They remain private; hashes and configuration files are not reproduced here. The manifest comparison is evidence of consistency with that reference, not source authentication.

## Defensive controls and simulations

- HTTP was hosted only on the test network, under a low-privilege identity. A public document was readable; a separate private file was outside the document root and not readable by the server identity.
- Application-level rate limiting was verified with a few ordinary requests. It does not establish resistance to network or distributed denial-of-service attacks.
- The offline saturation model used synthetic request windows and produced three alerts. No attack traffic was generated; modeled output is not a real capacity measurement.
- File integrity monitoring used harmless files and a controlled change followed by restoration. No rootkit was deployed or detected.
- Layered authenticated encryption used ephemeral keys and a local test message. No Tor deployment, anonymous service, or anonymity claim is made.

## Limitations and next steps

No convergence time or production capacity was measured. The rebuild restored the local routing environment on the tested boot but did not automatically check service readiness. The transient OSPF failure remains unresolved. The HTTP implementation is educational, and the integrity reference is not an externally trusted forensic baseline. Future work: measured readiness and convergence, repeated guarded recovery tests, structured observability, and trustworthy evidence preservation.

## References for further study

- [Linux network namespaces](https://man7.org/linux/man-pages/man8/ip-netns.8.html)
- [FRRouting documentation](https://docs.frrouting.org/en/stable-8.4/)
- [RFC 2328: OSPFv2](https://www.rfc-editor.org/rfc/rfc2328)
- [RFC 4271: BGP-4](https://www.rfc-editor.org/rfc/rfc4271)
- [RFC 6996: private-use AS numbers](https://www.rfc-editor.org/rfc/rfc6996)
- [Python HTTP server documentation](https://docs.python.org/3.12/library/http.server.html)
- [Fernet authenticated encryption](https://cryptography.io/en/latest/fernet/)

[Back to the portfolio](../../README.md)
