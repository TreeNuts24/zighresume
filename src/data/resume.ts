export const PAGES = [
  { to: "/", label: "Home", slug: "home" },
  { to: "/about", label: "About", slug: "about" },
  { to: "/experience", label: "Experience", slug: "experience" },
  { to: "/certifications", label: "Certifications", slug: "certifications" },
  { to: "/labs", label: "Labs", slug: "labs" },
  { to: "/skills", label: "Skills", slug: "skills" },
  { to: "/education", label: "Education", slug: "education" },
  { to: "/contact", label: "Contact", slug: "contact" },
] as const;

export type PageSlug = (typeof PAGES)[number]["slug"];

export const AWARDS = [
  "Marine Corps Good Conduct Medal",
  "National Defense Service Medal",
  "Global War on Terrorism Expeditionary Medal",
  "Global War on Terrorism Service Medal",
  "Sea Service Deployment Ribbon (2)",
  "Expert Rifle Qualification Badge (2)",
  "Marksman Pistol Qualification Badge",
] as const;

export const LINKS = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/zighrountreecuster",
  },
  {
    label: "GitHub",
    href: "https://github.com/TreeNuts24",
  },
  {
    label: "TryHackMe",
    href: "https://tryhackme.com/p/zghaykub",
  },
] as const;

export const STATS = [
  { value: 6, label: "years in the Marine Corps (Mar 2018 to Jul 2024)" },
  { value: 3, label: "cybersecurity certificates and course completions in 2026" },
  { value: 1, label: "hands-on lab evidence report" },
  { value: 2, label: "overseas deployments" },
] as const;

export const SERVICE = [
  {
    title: "Lance Corporal (E3), Infantry Mortarman (MOS 0341)",
    body: "U.S. Marine Corps, Mar 2018 to Jul 2024. Honorable discharge. Two overseas deployments.",
  },
  {
    title: "Training timeline",
    id: "training",
    body: "From my Joint Services Transcript: Recruit Training (Mar to Jun 2018); Basic Infantry Marine (Jun to Aug 2018); Infantry Mortarman course (Aug to Sep 2018); Leading Marines distance education (Dec 2018 to May 2019); Lance Corporals Leadership and Ethics Seminar (May 2019); Risk Management course (Oct 2018); Defensive driving and collision avoidance courses (Jun 2020); Advanced Mortarman course (Jan to Mar 2023).",
  },
  {
    title: "Awards",
  },
  {
    title: "Leadership",
    body: "I led and mentored teams of up to 36 personnel, and I trained and developed over 100 personnel in tactical operations, safety procedures, and equipment handling. I managed safety, accountability, and maintenance of up to $2 million in weapons systems, vehicles, and operational equipment during overseas deployments.",
  },
  {
    title: "What it taught me",
    body: "I trained and led junior Marines in equipment, radio communications, and standard operating procedures. I coordinated time-sensitive missions using standardized radio procedures and precise calculations under pressure. I kept 100 percent accountability of weapons, optics, and radios under strict operational security.",
  },
] as const;

export const JOBS = [
  {
    role: "Patrol Operations Lieutenant / Armed Security Officer",
    org: "Archangel Protective Services, Nashville, TN",
    when: "May 2025 to Jun 2026",
    tags: ["Security", "Leadership"],
    body: "I led daily patrol operations across multiple commercial sites, supervising teams for consistent coverage and response times. I monitored for suspicious activity, responded to alarms and incidents, escalated to law enforcement and property management, and wrote detailed incident reports with timelines and actions taken. I trained staff on communication protocols and procedures, and I managed accountability for $113,000 in security equipment.",
  },
  {
    role: "Gymnastics Coach",
    org: "Gyminny Kids",
    when: "Jul 2024 to Feb 2025",
    tags: ["Coaching", "Leadership"],
    body: "I taught advanced gymnastics and tumbling classes. I oversaw safety, inspection, and maintenance of gym equipment, and I mentored coaching staff on teaching methods and drill design.",
  },
  {
    role: "Lance Corporal (E3), Infantry Mortarman (MOS 0341)",
    org: "U.S. Marine Corps",
    when: "Mar 2018 to Jul 2024",
    tags: ["Security", "Leadership"],
    body: "Honorable discharge. Two overseas deployments (Indo-Pacific and Middle East). I trained and led junior Marines in equipment, radio communications, and SOPs. I enforced safety and discipline. I coordinated time-sensitive missions with standardized radio procedures and precise calculations. I kept 100 percent accountability of weapons, optics, and radios. I led and mentored teams of up to 36 personnel, trained and developed over 100 personnel, and managed safety, accountability, and maintenance of up to $2 million in weapons systems, vehicles, and equipment while deployed overseas.",
    awards:
      "Awards: Marine Corps Good Conduct Medal; National Defense Service Medal; Global War on Terrorism Expeditionary Medal; Global War on Terrorism Service Medal; Sea Service Deployment Ribbon (2); Expert Rifle Qualification Badge (2); Marksman Pistol Qualification Badge.",
  },
  {
    role: "Gymnastics Instructor",
    org: "Boost Gymnastics",
    when: "Feb 2014 to Feb 2018",
    tags: ["Coaching"],
    body: "I coached advanced tumbling classes for competitive and recreational athletes. I built structured skill progressions with a strong focus on safety and spotting.",
  },
] as const;

export const CERT_GROUPS = [
  {
    heading: "Cybersecurity",
    note: "Completed",
    items: [
      "NexGenT Cyber Security Associate (NCSA), October 2026",
      "NexGenT Full Stack Network Associate (FSNA), September 2026",
      "TryHackMe Pre Security, completed September 2026",
    ],
  },
  {
    heading: "Licenses and safety",
    note: "Held",
    items: ["Tennessee Armed Security Guard License", "Active Shooter Response Certification", "CPR/AED"],
  },
  {
    heading: "Coaching and fitness",
    note: "Held",
    items: [
      "ISSA Certified Personal Trainer (CPT)",
      "ISSA Certified Nutritionist",
      "ISSA Certified Powerlifting Instructor",
      "USA Gymnastics University Instructor Certification (April 2016)",
      "USA Gymnastics University courses U112 and U113 (November 2021)",
      "USA Gymnastics School of Judging rated judge credentials",
    ],
  },
] as const;

export const LABS = [
  {
    title: "Network reconnaissance",
    body: "Nmap scan of a Metasploitable2 target, a wireless scan with airodump-ng, and a Google dork search exercise. Done in an isolated lab on intentionally vulnerable machines.",
  },
  {
    title: "Vulnerability assessment",
    body: "OpenVAS scan reporting 24 High, 40 Medium, and 6 Low findings. Done in an isolated lab on intentionally vulnerable machines.",
  },
  {
    title: "Exploitation",
    body: "Isolated lab only. Metasploit vsftpd 2.3.4 backdoor exploit leading to a root shell on the lab target.",
  },
  {
    title: "Password cracking",
    body: "hashcat MD5 hash crack. Done in an isolated lab on intentionally vulnerable machines.",
  },
  {
    title: "Network forensics",
    body: "Packet capture analysis showing an FTP exfiltration of a file named employee_database.csv on port 50082.",
  },
  {
    title: "Memory forensics",
    body: "Volatility 3 analysis of a memory dump.",
  },
  {
    title: "File carving",
    body: "Recovering files with foremost.",
  },
] as const;

export const LAB_CHIPS = ["Python port scanner", "Cryptography labs", "Incident response labs"] as const;

export const SKILL_GROUPS = [
  {
    id: "testing",
    label: "Testing and offensive",
    note: "Lab use",
    items: ["Nmap", "OpenVAS", "Burp Suite", "OWASP ZAP", "Metasploit", "hashcat", "airodump-ng", "OWASP Juice Shop"],
  },
  {
    id: "defense",
    label: "Defensive and SOC concepts",
    items: [
      "Alert triage",
      "SIEM concepts (log correlation, alerting)",
      "Log analysis",
      "Incident response",
      "IOCs",
      "Threat detection",
      "MITRE ATT&CK (familiarity)",
      "CIA triad",
      "Security controls",
    ],
  },
  {
    id: "forensics",
    label: "Forensics",
    items: ["Wireshark and packet analysis", "Volatility 3", "foremost"],
  },
  {
    id: "network",
    label: "Networking",
    items: ["TCP/IP", "OSI model", "Subnetting", "VLANs", "Routing", "DNS/DHCP/HTTP(S)", "Secure protocols", "Cisco Packet Tracer"],
  },
  {
    id: "systems",
    label: "Systems and tools",
    items: ["Kali Linux", "Ubuntu Server", "Windows 11", "Linux command line", "VirtualBox", "Basic Python", "VeraCrypt", "Cryptography concepts"],
  },
  {
    id: "professional",
    label: "Professional",
    items: ["Incident report writing", "Documentation", "SOP adherence", "Team leadership and training", "Composure under pressure"],
  },
  {
    id: "build",
    label: "App and site development",
    items: ["I build apps and sites with Grok"],
  },
] as const;
