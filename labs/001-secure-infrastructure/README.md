# LAB-001 — Secure Infrastructure Lab

**Status:** 7 of 7 phases completed  
**Setting:** Local Windows host + Ubuntu virtual machine; VirtualBox, PowerShell, Linux, Wireshark, OpenSSH, UFW, and journald.

## Objective

Understand a small client-server environment from network fundamentals through remote administration, firewall policy, access control, and operational audit evidence.

## Architecture

```mermaid
flowchart LR
  subgraph H["Personal host"]
    W["Windows client"]
    P["Wireshark: own test traffic"]
    W --- P
  end
  subgraph V["Ubuntu virtual machine"]
    SSH["SSH: key-based access"]
    FW["UFW: deny inbound by default"]
    SVC["Temporary HTTP service"]
    DAC["Restricted identity and file permissions"]
    LOG["System journal"]
    FW --> SSH
    FW --> SVC
    SSH --> DAC
    SSH --> LOG
    FW --> LOG
  end
  W <-->|"Host-only management/test network"| FW
  V -.->|"Separate NAT adapter"| N["Guest outbound connectivity"]
```

Logical diagram only: no management addresses or local identifiers. The temporary HTTP process was stopped after validation.

## Activity log

| Phase | Work | Result |
|---|---|---|
| 0 — Inventory | Inspected host/guest state, interfaces, routes, listeners, and VM health; diagnosed a graphical incident. | Guest reachable via text console. Storage usage reduced from 96% to 76%; graphical access recovered with a temporary mitigation. |
| 1 — Private network | Configured a separate host-only link while retaining guest NAT; verified routes and connectivity. | Bidirectional private IPv4 connectivity; separate NAT retained. |
| 2 — Client-server | Observed a temporary HTTP listener, retrieved its page, stopped the process, and retested. | HTTP 200 while running; connection failure after stopping. |
| 3 — Traffic observation | Captured only own HTTP test traffic; examined TCP handshake, sequence numbers, payload, reassembly, and connection closure. | Request and response visible in plaintext. A 69-byte HTML page matched the server content; one observed request-to-response interval was 12.521 ms. |
| 4 — SSH | Prepared key-based authentication, checked host identity and listener scope, and ran an authorized connection plus negative authentication test. | Valid key accepted; authentication without the required key rejected. Captured SSH traffic was consistent with negotiated encryption. |
| 5 — Firewall & least privilege | Applied a restrictive inbound firewall policy, preserved authorized SSH, and compared a blocked remote HTTP attempt with a successful local request; verified a limited identity's file access. | New SSH succeeded; unauthorized HTTP timed out while local HTTP returned 200. Firewall block logged. Unauthorized private read, report write, and administrative elevation denied. |
| 6 — Audit | Correlated observed SSH sessions, administrative actions, filtering events, listener state, permissions, and synchronized clock. | Functional audit completed; temporary HTTP listeners absent at closure; firewall and restricted SSH active. |

## Evidence-driven results

The original private notebook recorded 117 visual evidence items. The following are sanitized transcriptions of selected acceptance checks, not raw logs or independently audited packet files.

| Check | Observed result |
|---|---|
| Host-only connectivity | Bidirectional reachability |
| HTTP positive/negative lifecycle | 200 response, then connection refused/unavailable after process exit |
| TCP/HTTP observation | Handshake, request, response, plaintext content, orderly HTTP connection closure |
| SSH identity and key authentication | Verified host identity and accepted authorized public key |
| Negative authentication | Rejected without required key; no password guessing |
| Firewall | Restricted inbound policy; permitted new SSH, blocked remote HTTP, local HTTP success |
| Least privilege | Authorized report read; denied private read, report write and elevation |
| Audit | Authentication, administrative and filter records correlated; final listener state inspected |

See [results.csv](results.csv) for a small machine-readable public summary.

## Key findings

- Listener state, network reachability, authentication, and authorization are separate layers; a successful TCP connection does not imply an authorized login.
- HTTP request and response bodies were observable in the test capture. SSH application data was not legible in the equivalent interactive session.
- A process can remain reachable locally while inbound filtering blocks remote access. Observed firewall events correlated with the test, not evidence of a third-party attack.
- A negative test can be a successful security control. File permissions and restricted roles were tested directly.
- Operational issues matter: desktop recovery was supported by evidence, but a permanent root cause and maintained fix were not established.

## Limitations

- One personally controlled VM and host; no external targets.
- Original PCAP/PCAPNG files were reported saved but were not independently inspected in the report. No hash is claimed for them.
- The HTTP interval is a single captured observation, not a throughput or service-level benchmark.
- The final configuration was inspected, not independently tested across a reboot; no production security guarantee.
- Screenshots, logs, identifiers, network addressing, and configuration files remain private.

## References for further study

- [Wireshark User's Guide](https://www.wireshark.org/docs/wsug_html_chunked/)
- [Ubuntu Server: firewall](https://documentation.ubuntu.com/server/how-to/security/firewalls/)
- [OpenSSH manuals](https://www.openssh.com/manual.html)

[Back to the portfolio](../../README.md)
