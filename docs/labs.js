/*
 * Public lab catalog. Add one object per completed lab.
 * See ADDING_LABS.md. Keep raw evidence and local identifiers private.
 */
window.LAB_CATALOG = [
  {
    id: "001",
    title: "Secure Infrastructure Lab",
    status: "Completed",
    description: "A private client-server environment, from network fundamentals and packet observation to remote administration, firewall policy, least privilege, and functional audit.",
    categories: ["Networking", "Systems", "Security"],
    tools: ["Linux", "VirtualBox", "Wireshark", "OpenSSH", "UFW"],
    metrics: [
      { value: "7/7", label: "Phases completed" },
      { value: "117", label: "Private evidence items documented" },
      { value: "200 → off", label: "HTTP service lifecycle" }
    ],
    architecture: "Windows client and Ubuntu guest connected via a host-only network. A separate NAT adapter provided guest connectivity; SSH and a temporary HTTP service were tested alongside restrictive firewall policy and file permissions.",
    findings: [
      "Verified bidirectional private network reachability and a temporary HTTP service lifecycle.",
      "Observed HTTP traffic in plaintext and SSH traffic consistent with negotiated encryption; an authorized key was accepted, while connecting without the required key was rejected.",
      "Validated restrictive inbound filtering, a blocked remote HTTP attempt with a successful local HTTP request, and a restricted identity's file access.",
      "Correlated authentication, administrative actions, firewall logs, and final listener state."
    ],
    limitations: [
      "Private screenshot evidence was recorded; original packet files were not independently audited.",
      "The final configuration was not independently tested across a reboot, and the desktop mitigation was not a confirmed permanent fix.",
      "One local host and VM; no production or third-party security claims."
    ],
    repoPath: "labs/001-secure-infrastructure",
    resultsPath: "labs/001-secure-infrastructure/results.csv"
  },
  {
    id: "002",
    title: "Routing & Resilience Lab",
    status: "Completed",
    description: "An isolated five-namespace routing environment with static routes, OSPF, eBGP, controlled link failures, reboot recovery, defensive service controls, and evidence integrity.",
    categories: ["Networking", "Security", "Reliability", "Systems"],
    tools: ["Linux NetNS", "FRRouting", "OSPF", "BGP", "Python", "SHA-256"],
    metrics: [
      { value: "35", label: "Documented activities" },
      { value: "5", label: "Network namespaces" },
      { value: "12/12", label: "Artifact integrity matches" }
    ],
    architecture: "Two hosts reached a three-router triangle through static routes. OSPF provided a direct cost-10 route and a cost-20 alternate route. eBGP propagated dedicated test prefixes over a different path. The management network was separate.",
    findings: [
      "Validated static forwarding and controlled failure recovery. OSPF selected cost 10, then cost 20 after a controlled link failure, then returned to cost 10.",
      "Observed local eBGP prefix propagation, withdrawal, and restoration.",
      "Reconstructed all five namespaces after a reboot. One OSPF check failed (0/3); a later bidirectional retest recovered (10/10). Cause not confirmed.",
      "Recorded five HTTP 200 responses (mean total latency 2.513 ms), application rate control with a 429 response, benign file-integrity change detection, and offline authenticated encryption.",
      "Verified twelve artifact hashes against the recorded manifest in Linux and Windows."
    ],
    limitations: [
      "No convergence time or production service capacity was measured.",
      "The namespaces shared one kernel and filesystem. A gateway remained a single point of failure for the two hosts.",
      "The saturation model was synthetic; no attack traffic, rootkit, or Tor deployment occurred."
    ],
    repoPath: "labs/002-routing-and-resilience",
    resultsPath: "labs/002-routing-and-resilience/results.csv",
    activityPath: "labs/002-routing-and-resilience/activity-log.md"
  }
];
