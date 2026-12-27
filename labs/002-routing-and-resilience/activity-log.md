# Routing & Resilience — activity log

Public English summary of the 35 activities. Evidence descriptions refer to recorded private notebook observations, not publicly supplied raw files.

| Activity | Experiment | Observed result |
|---|---|---|
| 01 | Platform inventory | Existing virtual machine and administrative access identified. |
| 02 | Capacity assessment | CPU, memory and storage assessed for a small local lab. |
| 03 | Access and network diagnosis | Key-based management access used independently of lab traffic. |
| 04 | Network namespaces | Independent loopback reachability in two namespaces. |
| 05 | Virtual Ethernet pair | 3/3 replies in each direction; direct link later retired. |
| 06 | ICMP evidence | Three echo requests and three replies; no kernel capture drops reported. |
| 07 | Secure transfer | Copied capture and checked matching SHA-256 references. |
| 08 | First routing namespace | Added a separate logical router between two hosts. |
| 09 | Host subnets | Both hosts reached their local gateway; no remote route initially. |
| 10 | IPv4 forwarding | 0/2 replies without forwarding, then 6/6 total with forwarding. |
| 11 | Static-link failure | Local link failure caused loss of reachability; restoration recovered 3/3 replies. |
| 12 | FRR preparation | Planned isolated routing instances independent of the global service. |
| 13 | FRR installation | Routing tools available; global daemon service remained inactive. |
| 14 | Triangular topology | Added two routers and three private transit links. |
| 15 | Link validation | Six successful neighbor replies before dynamic routing. |
| 16 | Separate routing configuration | Per-router configuration, process state, and sockets organized separately. |
| 17 | Initial OSPF state | Router identity and expected absence of neighbors before peers started. |
| 18 | OSPF adjacency | Full neighbors and learned loopback route; direct cost 10, 3/3 ping. |
| 19 | OSPF failover | Alternate cost 20 and recovered direct cost 10; 3/3 after each convergence. |
| 20 | Private-AS BGP design | Distinct test prefixes and private AS identifiers assigned; initial addressing corrected. |
| 21 | eBGP policy | Two local sessions with explicit allowed prefixes; no external peers. |
| 22 | BGP propagation | Remote test prefix installed through intermediate AS; 3/3 replies. |
| 23 | Own-prefix withdrawal | Table size 3 to 2, destination unavailable, then restored to 3 with reachability. |
| 24 | Binary data | Custom 33-byte inventory serialized; three records observed. |
| 25 | Parser validation | Valid inventory parsed; truncated copy rejected. Other negative header tests not exercised. |
| 26 | Configuration backup | Per-router settings archived and initial artifact integrity checked. |
| 27 | Reconstruction automation | Script syntax and copied bytes verified; readiness validation not automated. |
| 28 | Reboot and rebuild | Five namespaces restored, script exit 0. OSPF failed one 0/3 retest and later recovered 10/10 bidirectionally; cause unknown. |
| 29 | Internal HTTP | Local test page returned 200; private filename returned 404. |
| 30 | Least privilege | Server identity could read public page but not private file. |
| 31 | Baseline | Five sequential HTTP 200 responses; mean 2.513 ms. |
| 32 | Offline saturation model | Synthetic windows produced three alerts; no live attack traffic or measured capacity. |
| 33 | Rate control | Two allowed requests, one 429 rejection, then allowed after waiting. |
| 34 | File integrity | Two matches, one deliberate mismatch, and successful restoration. |
| 35 | Layered authenticated encryption | Wrong key and tampered token rejected; original local message recovered. No Tor network experiment. |

Failure intervals and convergence durations were not measured. A documented recovery indicates success of the final observed retest, not a guarantee that all subsequent reboots will behave identically.
