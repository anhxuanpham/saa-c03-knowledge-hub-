export interface NoteSection {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
  callout?: { type: "tip" | "warning" | "info"; text: string };
  code?: { lang: string; title?: string; code: string };
}

export type ExamDomain = 1 | 2 | 3 | 4;

export const EXAM_DOMAINS: Record<
  ExamDomain,
  { code: string; name: string; weight: number; short: string }
> = {
  1: { code: "D1", name: "Design Secure Architectures", weight: 30, short: "Secure" },
  2: {
    code: "D2",
    name: "Design Resilient Architectures",
    weight: 26,
    short: "Resilient",
  },
  3: {
    code: "D3",
    name: "Design High-Performing Architectures",
    weight: 24,
    short: "Performance",
  },
  4: {
    code: "D4",
    name: "Design Cost-Optimized Architectures",
    weight: 20,
    short: "Cost",
  },
};

export interface Note {
  slug: string;
  title: string;
  topic:
    | "Foundations"
    | "Compute"
    | "Storage"
    | "Networking"
    | "Database"
    | "Security"
    | "Integration"
    | "Observability"
    | "Migration & DR"
    | "Cost & Governance";
  summary: string;
  tags: string[];
  domains?: ExamDomain[];
  diagram?: string;
  sections: NoteSection[];
  relatedQuizSlugs?: string[];
  relatedFlashcardDecks?: string[];
}

export const topics: Note["topic"][] = [
  "Foundations",
  "Compute",
  "Storage",
  "Networking",
  "Database",
  "Security",
  "Integration",
  "Observability",
  "Migration & DR",
  "Cost & Governance",
];

export const notes: Note[] = [
  {
    slug: "well-architected-framework",
    title: "AWS Well-Architected Framework — 6 trụ cột",
    topic: "Foundations",
    summary:
      "Khung tham chiếu đánh giá và thiết kế workload trên AWS với 6 pillar: Operational Excellence, Security, Reliability, Performance Efficiency, Cost Optimization, Sustainability.",
    tags: ["well-architected", "design-principles", "reliability", "security", "cost"],
    diagram: "graph TD\n  WAF[Well-Architected Framework] --> OE[Operational Excellence]\n  WAF --> SEC[Security]\n  WAF --> REL[Reliability]\n  WAF --> PE[Performance Efficiency]\n  WAF --> CO[Cost Optimization]\n  WAF --> SUS[Sustainability]",
    sections: [
      {
        heading: "6 trụ cột nhớ nhanh",
        bullets: [
          "Operational Excellence: chạy & monitor workload hiệu quả, liên tục cải tiến (IaC, runbook, small reversible changes).",
          "Security: bảo vệ dữ liệu, hệ thống & tài nguyên (defense in depth, least privilege, encrypt in transit & at rest).",
          "Reliability: khả năng phục hồi & đáp ứng đúng công năng (auto-heal, DR, test recovery).",
          "Performance Efficiency: chọn đúng resource, scale khi cần (serverless trước, right-size, global reach).",
          "Cost Optimization: tránh lãng phí, đo lường ROI (pricing model đúng, decommission unused).",
          "Sustainability: giảm environmental impact của workload (region hiệu quả, managed services, right-size).",
        ],
      },
      {
        heading: "Design principles chính",
        bullets: [
          "Stop guessing capacity: scale theo nhu cầu thực (ASG, serverless).",
          "Test systems at production scale: dùng IaC để dựng env tạm.",
          "Automate to make architectural experimentation easier.",
          "Allow for evolutionary architectures: microservice-friendly.",
          "Drive architectures using data: metrics > feeling.",
          "Improve through game days: simulate failure (chaos engineering).",
        ],
      },
      {
        heading: "Shared Responsibility Model",
        paragraphs: [
          "AWS chịu trách nhiệm security **of** the cloud (hardware, network, facility, hypervisor). Customer chịu trách nhiệm security **in** the cloud (IAM, OS patch, app code, dữ liệu, encryption key, network config).",
          "Mức độ managed càng cao, càng nhiều thứ AWS lo: EC2 → lo OS; RDS → chỉ lo schema/data; Lambda/DynamoDB → chỉ lo code + IAM.",
        ],
        callout: {
          type: "tip",
          text: "Đề thi hay hỏi 'AI chịu trách nhiệm cho X?'. Ghi nhớ: với managed service càng cao thì càng ít thứ customer phải lo.",
        },
      },
    ],
  },
  {
    slug: "global-infrastructure",
    title: "Hạ tầng AWS: Region, AZ, Edge Location",
    topic: "Foundations",
    summary:
      "Tổ chức vật lý của AWS: Regions (vùng), Availability Zones (AZ) độc lập trong region, Edge Locations (PoP) cho CloudFront/Global Accelerator.",
    tags: ["region", "availability-zone", "edge", "global"],
    diagram: "graph TD\n  AWS[AWS Global] --> R1[Region 1]\n  AWS --> R2[Region 2]\n  R1 --> AZ1a[AZ 1a]\n  R1 --> AZ1b[AZ 1b]\n  R1 --> AZ1c[AZ 1c]\n  AWS --> EL[Edge Locations 400+]\n  EL --> CF[CloudFront]\n  EL --> GA[Global Accelerator]",
    sections: [
      {
        heading: "Khái niệm",
        bullets: [
          "Region = tập hợp ≥ 3 AZ tách biệt về vật lý (cách nhau vài chục km) nối bằng low-latency private link.",
          "AZ = 1 hoặc nhiều data center, power/cooling/network độc lập.",
          "Edge Location ≫ Region: hàng trăm PoP phục vụ CloudFront, Route 53, Global Accelerator, Lambda@Edge.",
          "Local Zone & Wavelength Zone để đưa compute gần user/5G.",
        ],
      },
      {
        heading: "Khi chọn region cần cân nhắc",
        bullets: [
          "Compliance & data sovereignty (GDPR, data không được rời EU, v.v.).",
          "Latency tới end-user.",
          "Service availability (không phải region nào cũng có đủ service mới).",
          "Pricing khác nhau giữa region.",
        ],
      },
      {
        heading: "Multi-AZ vs Multi-Region",
        paragraphs: [
          "Multi-AZ = HA trong 1 region, failover giây/phút, replication thường synchronous.",
          "Multi-Region = DR thật sự, chịu được thảm họa cả region. Replication thường async → có RPO > 0.",
        ],
        callout: {
          type: "info",
          text: "Câu hỏi 'chịu được sập cả region' → Multi-Region. 'Chịu được sập 1 AZ' → Multi-AZ là đủ.",
        },
      },
    ],
  },
  {
    slug: "ec2-essentials",
    title: "EC2 — Instance types, pricing, networking",
    topic: "Compute",
    summary:
      "EC2 là nền tảng compute IaaS. Nắm families, pricing models, placement groups, metadata và cách kết hợp EBS/Instance Store.",
    tags: ["ec2", "compute", "spot", "reserved", "placement-group"],
    diagram: "graph TD\n  EC2[EC2 Instance] --> EBS[EBS Volume]\n  EC2 --> IS[Instance Store]\n  EC2 --> SG[Security Group]\n  EC2 --> IAM[IAM Role]\n  EC2 --> ENI[ENI]\n  subgraph Pricing\n    OD[On-Demand] --- RI[Reserved]\n    RI --- SP[Savings Plans]\n    SP --- Spot\n  end",
    sections: [
      {
        heading: "Instance families (nhớ theo use case)",
        bullets: [
          "General purpose: T (burstable), M, A1 — cân bằng CPU/mem/network.",
          "Compute optimized: C — CPU cao (batch, HPC, game server).",
          "Memory optimized: R, X, z1d — in-memory DB, SAP HANA.",
          "Storage optimized: I (NVMe), D (HDD lớn), H — NoSQL local, data warehouse.",
          "Accelerated: P/G (GPU), Inf/Trn (ML), F (FPGA).",
        ],
      },
      {
        heading: "Pricing model",
        bullets: [
          "On-Demand: linh hoạt nhất, đắt nhất. Dev/test hoặc workload không đoán trước.",
          "Reserved (1/3 năm, Standard/Convertible): cam kết → giảm tới 72%.",
          "Savings Plans (Compute / EC2 Instance): linh hoạt hơn RI, commit $/hour.",
          "Spot: giảm tới 90%, có thể bị thu hồi với 2 phút cảnh báo → workload stateless, fault-tolerant (big data, CI runners).",
          "Dedicated Host / Dedicated Instance: compliance, BYOL per socket/core.",
        ],
        callout: {
          type: "tip",
          text: "Đề thi khuyến nghị Spot cho batch/CI, Reserved/Savings Plans cho baseline steady, On-Demand cho spike không lường.",
        },
      },
      {
        heading: "Placement Groups",
        bullets: [
          "Cluster: instance gần nhau cùng rack → low latency HPC. Nhưng tệ cho fault tolerance.",
          "Spread: tối đa 7 instance/AZ, rải trên hardware khác nhau → critical workload.",
          "Partition: chia thành nhiều partition, rack khác nhau → big data (HDFS, Cassandra).",
        ],
      },
      {
        heading: "Metadata & security",
        bullets: [
          "IMDSv2 (session token) được khuyến nghị, phòng SSRF.",
          "IAM Role qua Instance Profile — KHÔNG bao giờ hard-code access key trên EC2.",
          "User data chạy 1 lần khi boot; muốn chạy lại cần `cloud-init-per always` hoặc config.",
        ],
      },
    ],
  },
  {
    slug: "auto-scaling-elb",
    title: "Auto Scaling Group & Elastic Load Balancing",
    topic: "Compute",
    summary:
      "ASG giúp co giãn compute tự động; ELB phân phối traffic. Biết chọn loại ELB và policy scaling theo use case là must.",
    tags: ["asg", "elb", "alb", "nlb", "scaling"],
    diagram: "graph LR\n  Users --> ALB[ALB / NLB]\n  ALB --> TG[Target Group]\n  TG --> ASG[Auto Scaling Group]\n  ASG --> EC2a[Instance AZ-a]\n  ASG --> EC2b[Instance AZ-b]\n  CW[CloudWatch Alarm] --> ASG",
    sections: [
      {
        heading: "ASG core",
        bullets: [
          "Thành phần: Launch Template, Min/Desired/Max, Health Check (EC2/ELB), Scaling Policies.",
          "Policies: Target Tracking (đơn giản, AWS giữ metric ≈ target), Step, Simple, Scheduled, Predictive.",
          "Lifecycle hooks để chèn logic trước `InService` hoặc trước `Terminating`.",
          "Warm Pool để giảm thời gian scale-out (instance pre-initialized).",
          "Mixed Instances Policy: combine On-Demand + Spot, nhiều loại instance để rẻ & linh hoạt.",
        ],
      },
      {
        heading: "ELB: chọn đúng loại",
        bullets: [
          "ALB (Layer 7, HTTP/HTTPS/gRPC): path/host/header routing, WebSocket, HTTP/2, Lambda target, OIDC auth.",
          "NLB (Layer 4, TCP/UDP/TLS): cực nhanh, hỗ trợ static IP & EIP, giữ IP nguồn, hàng triệu request/s.",
          "GWLB: triển khai virtual appliance (firewall, IDS/IPS) dạng bump-in-the-wire.",
          "CLB: legacy, không nên dùng cho workload mới.",
        ],
        callout: {
          type: "info",
          text: "Cần static IP hoặc whitelist IP firewall → NLB (hỗ trợ EIP). Routing theo URL path → ALB.",
        },
      },
      {
        heading: "Sticky sessions",
        bullets: [
          "ALB: duration-based cookie (AWSALB) hoặc application-based cookie.",
          "NLB: source IP affinity (ở connection level).",
          "Tránh sticky nếu có thể — stateless + external session store (ElastiCache/DynamoDB) tốt hơn.",
        ],
      },
    ],
  },
  {
    slug: "lambda-serverless",
    title: "Lambda & kiến trúc serverless",
    topic: "Compute",
    summary:
      "Function as a Service — billing theo ms, tự scale. Hiểu concurrency, cold start, integration pattern và giới hạn.",
    tags: ["lambda", "serverless", "api-gateway", "event-driven"],
    diagram: "graph LR\n  S3[S3 Event] --> Lambda\n  APIGW[API Gateway] --> Lambda\n  SQS --> Lambda\n  EB[EventBridge] --> Lambda\n  Lambda --> DDB[DynamoDB]\n  Lambda --> SNS\n  Lambda --> SQS2[SQS]",
    sections: [
      {
        heading: "Giới hạn cần nhớ",
        bullets: [
          "Timeout tối đa 15 phút.",
          "Memory 128 MB – 10 GB (CPU tỉ lệ thuận).",
          "Deployment package: 50 MB zipped (direct), 250 MB unzipped; 10 GB qua container image.",
          "`/tmp` 512 MB mặc định, có thể cấu hình tới 10 GB.",
          "Concurrent executions mặc định 1000/region (soft limit).",
        ],
      },
      {
        heading: "Concurrency control",
        bullets: [
          "Reserved concurrency: giành slot riêng, tránh function khác ăn hết quota.",
          "Provisioned concurrency: keep warm N instance → triệt tiêu cold start (trả tiền).",
          "SnapStart (Java): snapshot runtime → khởi động nhanh mà không cần provisioned concurrency.",
        ],
      },
      {
        heading: "Pattern thường gặp",
        bullets: [
          "API Gateway + Lambda + DynamoDB = REST API serverless.",
          "S3 event → Lambda → process file (thumbnail, virus scan).",
          "Kinesis / DynamoDB Streams → Lambda cho CDC.",
          "EventBridge Scheduler → Lambda thay cho cron.",
          "SQS → Lambda (batch window, batch size).",
        ],
        callout: {
          type: "warning",
          text: "Lambda truy cập RDS dễ gây cạn connection. Dùng RDS Proxy để pool & warm connection.",
        },
      },
      {
        heading: "Error handling",
        bullets: [
          "Async invoke (S3, SNS): retry 2 lần, sau đó gửi DLQ (SQS/SNS) hoặc On-Failure destination.",
          "Stream (Kinesis/DDB Streams): retry tới khi hết retention hoặc tới on-failure destination; có Bisect Batch On Function Error.",
          "Sync (API GW, ALB): caller xử lý retry.",
        ],
      },
    ],
  },
  {
    slug: "containers-ecs-eks-fargate",
    title: "Containers: ECS, EKS, Fargate",
    topic: "Compute",
    summary:
      "So sánh ECS (AWS native), EKS (Kubernetes) và Fargate (serverless compute cho containers).",
    tags: ["containers", "ecs", "eks", "fargate", "kubernetes"],
    diagram: "graph TD\n  ECR[ECR Registry] --> ECS\n  ECR --> EKS\n  ECS --> EC2L[EC2 Launch Type]\n  ECS --> FG1[Fargate]\n  EKS --> EC2N[EC2 Nodes]\n  EKS --> FG2[Fargate]\n  FG1 --> Task[Task / Pod]\n  FG2 --> Task",
    sections: [
      {
        heading: "Ma trận lựa chọn",
        bullets: [
          "ECS + EC2 launch type: tự quản EC2, rẻ hơn nếu utilisation cao.",
          "ECS + Fargate: không quản server, scale task theo nhu cầu, billing theo vCPU-second & GB-second.",
          "EKS + EC2 nodes: chuẩn Kubernetes, cần ops skill mạnh.",
          "EKS + Fargate: pod chạy trên Fargate, không quản node pool.",
        ],
      },
      {
        heading: "Khi nào chọn ECS vs EKS",
        bullets: [
          "Chọn EKS nếu đã có toolchain Kubernetes hoặc cần portability multi-cloud.",
          "Chọn ECS nếu muốn tích hợp sâu, đơn giản, AWS-native.",
          "Fargate gần như luôn là câu trả lời khi muốn serverless container.",
        ],
      },
      {
        heading: "Networking & IAM",
        bullets: [
          "awsvpc mode: mỗi task có ENI riêng, Security Group riêng → giống VM.",
          "Task role ≠ execution role. Task role cho code trong container; Execution role cho agent pull image & ghi log.",
          "ECR là registry private, tích hợp IAM.",
        ],
      },
    ],
  },
  {
    slug: "s3-deep-dive",
    title: "S3 — Storage classes, security & lifecycle",
    topic: "Storage",
    summary:
      "S3 là xương sống lưu trữ object trên AWS. Nắm vững storage class, encryption, versioning, replication, lifecycle.",
    tags: ["s3", "storage", "glacier", "lifecycle", "encryption"],
    diagram: "graph TD\n  Client --> S3[S3 Bucket]\n  S3 --> STD[Standard]\n  S3 --> IT[Intelligent-Tiering]\n  S3 --> IA[Standard-IA]\n  S3 --> GIR[Glacier Instant]\n  S3 --> GFR[Glacier Flexible]\n  S3 --> GDA[Deep Archive]\n  S3 --> LC[Lifecycle Rules]\n  LC --> IA\n  LC --> GFR\n  LC --> GDA",
    sections: [
      {
        heading: "Storage classes",
        bullets: [
          "Standard: truy cập thường xuyên, 3+ AZ, 99.99% availability.",
          "Intelligent-Tiering: tự động chuyển tier theo access pattern, có monitoring fee nhỏ.",
          "Standard-IA: 1 cent/GB, min 30 ngày, retrieval fee.",
          "One Zone-IA: rẻ hơn IA ~20%, chỉ 1 AZ → không cho critical data.",
          "Glacier Instant Retrieval: archive nhưng ms retrieval.",
          "Glacier Flexible Retrieval: phút-giờ retrieval; Bulk miễn phí (5-12h).",
          "Glacier Deep Archive: rẻ nhất, 12h retrieval, min 180 ngày.",
        ],
      },
      {
        heading: "Bảo mật",
        bullets: [
          "Block Public Access bật theo mặc định account-level.",
          "Bucket Policy (resource-based) + IAM + Access Points (tên endpoint riêng cho từng app).",
          "Encryption at rest: SSE-S3 (default), SSE-KMS (có audit & rotation), SSE-C (customer key), hoặc client-side.",
          "Encryption in transit: bật `aws:SecureTransport` trong bucket policy để ép HTTPS.",
          "Pre-signed URL / Pre-signed POST cho temporary access.",
          "Object Lock + Retention (Governance / Compliance) + Legal Hold cho WORM.",
        ],
      },
      {
        heading: "Versioning & Replication",
        bullets: [
          "Versioning không thể tắt, chỉ suspend. MFA Delete tăng bảo vệ.",
          "Same-Region Replication (SRR): gom log, dev/test.",
          "Cross-Region Replication (CRR): DR & compliance cross-region.",
          "Replication Time Control (RTC): SLA 15 phút, kèm metric CloudWatch.",
        ],
      },
      {
        heading: "Performance",
        bullets: [
          "3,500 PUT/COPY/POST/DELETE & 5,500 GET/HEAD mỗi prefix mỗi giây.",
          "Dùng nhiều prefix để parallelize (không cần key random như ngày xưa).",
          "Multipart upload khuyến nghị ≥ 100 MB, bắt buộc > 5 GB.",
          "S3 Transfer Acceleration dùng Edge Network; S3 Select / Athena cho query in-place.",
        ],
        callout: {
          type: "tip",
          text: "Cost tối ưu dữ liệu hiếm dùng → lifecycle rule chuyển sang IA sau 30 ngày, Glacier sau 90 ngày, Deep Archive sau 180 ngày.",
        },
      },
    ],
  },
  {
    slug: "ebs-efs-fsx",
    title: "Block & File storage: EBS, EFS, FSx",
    topic: "Storage",
    summary:
      "Phân biệt block (EBS, Instance Store), file (EFS, FSx) và khi nào dùng loại nào.",
    tags: ["ebs", "efs", "fsx", "instance-store"],
    diagram: "graph TD\n  EC2[EC2 Instance] --> EBS[EBS gp3/io2]\n  EC2 --> IS[Instance Store]\n  EC2 --> EFS[EFS NFS]\n  EC2 --> FSxW[FSx Windows]\n  EC2 --> FSxL[FSx Lustre]\n  EFS --> AZ1[AZ-a]\n  EFS --> AZ2[AZ-b]\n  FSxL --> S3[S3 Data Repo]",
    sections: [
      {
        heading: "EBS — Block storage",
        bullets: [
          "Volume gắn trong 1 AZ, tồn tại độc lập instance.",
          "gp3 (default, SSD, IOPS/throughput cấu hình riêng), gp2 (legacy), io2/io2 Block Express (high IOPS, mission-critical DB), st1 (HDD throughput), sc1 (cold HDD).",
          "Snapshot lưu ở S3, incremental, có thể copy cross-region/account, tạo AMI.",
          "EBS Multi-Attach: io1/io2 gắn vào nhiều Nitro instance trong cùng AZ (cluster software).",
          "Encryption ở rest (KMS) — bật ở region level cho mặc định.",
        ],
      },
      {
        heading: "Instance Store",
        bullets: [
          "Ephemeral NVMe trên host. Tốc độ cực cao nhưng mất khi stop/terminate/fail host.",
          "Dùng cho cache, buffer, data có thể tái tạo.",
        ],
      },
      {
        heading: "EFS — Managed NFS",
        bullets: [
          "Multi-AZ, POSIX, mount NFSv4 từ Linux EC2, Lambda (VPC), ECS, EKS.",
          "Performance modes: General Purpose (default), Max I/O (nhiều client).",
          "Throughput: Bursting, Provisioned, hoặc Elastic (khuyến nghị).",
          "Storage class: Standard & IA; Lifecycle rule chuyển file sang IA nếu không access.",
        ],
      },
      {
        heading: "FSx — High-performance file systems",
        bullets: [
          "FSx for Windows File Server: SMB, AD integration — thay file server Windows.",
          "FSx for Lustre: HPC, ML training — integrate S3 native (data repository).",
          "FSx for NetApp ONTAP: multi-protocol NFS/SMB/iSCSI, snapshots, dedup, cloud tiering.",
          "FSx for OpenZFS: ZFS features (clone, snapshot), NFS.",
        ],
        callout: {
          type: "info",
          text: "Câu hỏi 'share file giữa nhiều Linux EC2 ở nhiều AZ' → EFS. 'Windows shared drive' → FSx for Windows. 'HPC ML' → FSx for Lustre.",
        },
      },
    ],
  },
  {
    slug: "vpc-deep-dive",
    title: "VPC, subnet, routing & connectivity",
    topic: "Networking",
    summary:
      "Hiểu thấu VPC: subnet, route table, IGW, NAT, endpoints, peering, Transit Gateway, VPN, Direct Connect.",
    tags: ["vpc", "subnet", "nat", "endpoint", "tgw", "direct-connect"],
    diagram: "graph TD\n  IGW[Internet Gateway] --> PubSub[Public Subnet]\n  PubSub --> NAT[NAT Gateway]\n  NAT --> PriSub[Private Subnet]\n  PriSub --> VPCE[VPC Endpoint]\n  VPCE --> S3[S3]\n  PriSub --> TGW[Transit Gateway]\n  TGW --> VPC2[Other VPC]\n  TGW --> VPN[Site-to-Site VPN]\n  TGW --> DX[Direct Connect]",
    sections: [
      {
        heading: "Cấu trúc cơ bản",
        bullets: [
          "VPC = mạng ảo của bạn trong 1 region, chọn CIDR block /16 → /28.",
          "Subnet thuộc 1 AZ. Public subnet = có route 0.0.0.0/0 → IGW; Private subnet = không.",
          "Route Table gán cho subnet. Main Route Table là fallback.",
          "Internet Gateway: egress/ingress public IPv4/IPv6. Egress-only IGW: IPv6 egress-only.",
          "NAT Gateway: managed, HA trong AZ, đắt nhưng không lo scaling. NAT Instance: self-managed, rẻ nhưng phải tự HA.",
        ],
      },
      {
        heading: "Security layers",
        bullets: [
          "Security Group: stateful, attached to ENI/instance, chỉ có Allow rule.",
          "Network ACL: stateless, áp ở subnet, có Allow & Deny, rule evaluate theo số thứ tự.",
          "Flow Logs: ACCEPT/REJECT → CloudWatch Logs/S3/Kinesis, useful cho forensic.",
        ],
      },
      {
        heading: "Kết nối VPC ↔ VPC",
        bullets: [
          "VPC Peering: 1-1, không transitive, không overlap CIDR.",
          "Transit Gateway: hub-and-spoke, connect nhiều VPC, VPN, DX; hỗ trợ multi-account.",
          "PrivateLink (Interface Endpoint): expose service qua ENI mà không route qua internet/peering.",
        ],
      },
      {
        heading: "Hybrid connectivity",
        bullets: [
          "Site-to-Site VPN: qua Internet, mã hóa IPsec, thiết lập nhanh.",
          "Direct Connect: đường dây riêng, latency ổn định, băng thông tới 100 Gbps.",
          "DX Gateway + Transit Gateway: kết nối 1 DX tới nhiều VPC / nhiều region.",
          "Best practice: DX primary + VPN backup.",
        ],
      },
      {
        heading: "VPC Endpoints",
        bullets: [
          "Gateway endpoint: CHỈ cho S3 & DynamoDB. Miễn phí.",
          "Interface endpoint: dùng PrivateLink (ENI trong subnet), hỗ trợ hầu hết service AWS + third-party. Trả tiền theo giờ + GB.",
        ],
        callout: {
          type: "warning",
          text: "Service A trong VPC cần gọi S3 KHÔNG qua Internet → Gateway Endpoint, đừng dùng NAT (tốn tiền).",
        },
      },
    ],
  },
  {
    slug: "dns-cdn-edge",
    title: "DNS, CDN & Edge: Route 53, CloudFront, Global Accelerator",
    topic: "Networking",
    summary:
      "Các service edge để giảm latency và phân phối traffic toàn cầu. So sánh CloudFront vs Global Accelerator.",
    tags: ["route53", "cloudfront", "global-accelerator", "waf"],
    diagram: "graph LR\n  User --> R53[Route 53]\n  R53 --> CF[CloudFront CDN]\n  R53 --> GA[Global Accelerator]\n  CF --> S3[S3 Origin]\n  CF --> ALB[ALB Origin]\n  GA --> NLB1[NLB Region 1]\n  GA --> NLB2[NLB Region 2]",
    sections: [
      {
        heading: "Route 53 — routing policies",
        bullets: [
          "Simple: 1 record, 1 hoặc nhiều IP (random).",
          "Weighted: chia traffic theo tỷ lệ (A/B testing, canary).",
          "Latency-based: route tới region có latency thấp nhất với user.",
          "Failover: active-passive với health check.",
          "Geolocation: theo quốc gia/châu lục của user.",
          "Geoproximity (Traffic Flow): theo khoảng cách địa lý, có bias.",
          "Multi-value: tới 8 healthy record ngẫu nhiên (DNS-based HA, không thay được LB).",
          "Alias record: trỏ tới AWS resource (ELB/CF/S3 website/API GW), miễn phí, hoạt động ở apex domain.",
        ],
      },
      {
        heading: "CloudFront",
        bullets: [
          "Layer 7 CDN, tối ưu HTTP/S content (static + dynamic).",
          "Origin: S3, ALB, custom HTTP origin. Origin Access Control (OAC) thay OAI cho S3.",
          "Cache policies & origin request policies thay `forwarded values` cũ.",
          "Edge functions: CloudFront Functions (JS, cực nhẹ, chạy ở Viewer) vs Lambda@Edge (mạnh hơn, Node/Python, chạy Origin/Viewer).",
          "Signed URL / Signed Cookie để bảo vệ nội dung.",
          "Tích hợp AWS WAF + AWS Shield Standard (free) / Advanced (trả phí).",
        ],
      },
      {
        heading: "Global Accelerator",
        bullets: [
          "Layer 4 TCP/UDP, dùng 2 anycast static IP ở edge → route user qua AWS backbone.",
          "Latency & jitter ổn định hơn Internet.",
          "Fast failover giữa regions (giây).",
          "Use case: gaming, VoIP, financial trading, IoT, non-HTTP.",
        ],
        callout: {
          type: "info",
          text: "HTTP/HTTPS content + caching → CloudFront. TCP/UDP non-HTTP hoặc cần static anycast IP → Global Accelerator.",
        },
      },
    ],
  },
  {
    slug: "iam-identity",
    title: "IAM — Identity, policy, role & best practices",
    topic: "Security",
    summary:
      "IAM là linh hồn bảo mật AWS. Hiểu user/group/role, policy types, evaluation logic và cách federated access.",
    tags: ["iam", "policy", "role", "sts", "organizations"],
    diagram: "graph TD\n  Root[Root Account] --> User[IAM User]\n  Root --> Group[IAM Group]\n  Root --> Role[IAM Role]\n  Group --> Policy[IAM Policy]\n  Role --> Policy\n  User --> Policy\n  SCP[SCP] --> Policy\n  PB[Permission Boundary] --> Policy\n  Policy --> Allow/Deny",
    sections: [
      {
        heading: "Các thực thể chính",
        bullets: [
          "User: danh tính lâu dài cho người/app. Tránh dùng cho workload → dùng role.",
          "Group: tập user, gán policy chung.",
          "Role: danh tính 'mượn' tạm thời qua STS (EC2, Lambda, cross-account, federated).",
          "Policy: tài liệu JSON định nghĩa quyền; gán vào user/group/role/resource.",
        ],
      },
      {
        heading: "Các loại policy",
        bullets: [
          "Identity-based (managed / inline): gắn vào user/group/role.",
          "Resource-based: gắn vào resource (S3 bucket policy, SQS policy, KMS key policy, Lambda resource policy).",
          "Permission boundary: giới hạn tối đa quyền một identity có thể có.",
          "SCP (Service Control Policy): giới hạn ở Organizations, áp xuống account.",
          "Session policy: chèn khi AssumeRole, thu hẹp quyền session.",
        ],
      },
      {
        heading: "Policy evaluation",
        paragraphs: [
          "Luôn theo thứ tự: Explicit Deny > Explicit Allow > Default Deny (implicit). Nếu SCP/boundary/identity/resource cái nào có Deny thì final là Deny, dù chỗ khác Allow.",
        ],
      },
      {
        heading: "Best practices",
        bullets: [
          "Root chỉ dùng cho tác vụ đặc biệt (đổi tên account, đóng account, billing).",
          "Bật MFA cho root + admin.",
          "KHÔNG tạo access key cho root.",
          "Identity Center (SSO) / federated access thay vì tạo IAM user cho mỗi nhân viên.",
          "Dùng role cho EC2/Lambda/ECS task (Task Role) — không hard-code key.",
          "Access Analyzer tìm resource share ngoài account.",
          "IAM Credential Report & Last Used → kiểm toán định kỳ.",
        ],
        callout: {
          type: "warning",
          text: "Cross-account role với third-party phải có `sts:ExternalId` để chống confused deputy attack.",
        },
      },
    ],
  },
  {
    slug: "encryption-kms",
    title: "Encryption & KMS",
    topic: "Security",
    summary:
      "KMS quản lý key mã hóa, tích hợp hầu hết dịch vụ AWS. Envelope encryption, key rotation, cross-account.",
    tags: ["kms", "encryption", "secrets-manager", "cloudhsm"],
    diagram: "graph TD\n  CMK[Customer Master Key] --> DK[Data Key]\n  DK --> Encrypt[Encrypt Data]\n  Encrypt --> CipherDK[Encrypted Data Key]\n  CipherDK --> Store[Store with Data]\n  subgraph Services\n    S3 --> CMK\n    EBS --> CMK\n    RDS --> CMK\n  end",
    sections: [
      {
        heading: "KMS key types",
        bullets: [
          "AWS owned key: AWS quản, invisible, miễn phí.",
          "AWS managed key (`aws/service`): per-service, quản bởi AWS, free nhưng không sửa policy được.",
          "Customer managed key (CMK): bạn quản, trả phí key/month, rotate bật được.",
          "Symmetric (AES-256) vs Asymmetric (RSA / ECC) vs HMAC.",
          "Multi-Region Keys: replicate CMK ra nhiều region để dùng xuyên region (cùng key material).",
        ],
      },
      {
        heading: "Envelope encryption",
        paragraphs: [
          "Data được mã hóa bằng Data Key. Data Key lại được KMS mã hóa bằng CMK. Service chỉ lưu ciphertext của Data Key kèm data. Khi cần decrypt, gọi KMS Decrypt để lấy plaintext Data Key rồi decrypt data.",
          "Lợi ích: giảm payload tới KMS, hỗ trợ encrypt khối lượng lớn (S3, EBS), cho phép cache Data Key.",
        ],
      },
      {
        heading: "Quản lý quyền",
        bullets: [
          "Key Policy là chủ đạo (mặc định allow root account, từ đó dùng IAM policy giao quyền cụ thể).",
          "Grants cho temporary delegation, dùng khi service cần quyền động.",
          "`kms:ViaService` condition để giới hạn key chỉ dùng qua service cụ thể (ví dụ chỉ S3).",
        ],
      },
      {
        heading: "Secrets & certificate",
        bullets: [
          "Secrets Manager: lưu secret + rotate tự động (Lambda), tích hợp RDS/Redshift/DocumentDB.",
          "SSM Parameter Store: giá rẻ/miễn phí cho param, có SecureString (dùng KMS), không có rotate built-in.",
          "ACM: cấp SSL/TLS cert miễn phí cho CloudFront/ELB/API GW (public cert); Private CA cho internal.",
          "CloudHSM khi cần dedicated hardware FIPS 140-2 Level 3, SSL/TLS offload, Oracle TDE, hoặc CA private key. Phải provision trong VPC.",
        ],
      },
    ],
  },
  {
    slug: "rds-aurora",
    title: "RDS & Aurora — relational database managed",
    topic: "Database",
    summary:
      "RDS cho MySQL/PostgreSQL/MariaDB/Oracle/SQL Server. Aurora là engine tương thích MySQL/Postgres với storage phân tán.",
    tags: ["rds", "aurora", "multi-az", "read-replica", "rds-proxy"],
    diagram: "graph TD\n  App --> RDSProxy[RDS Proxy]\n  RDSProxy --> Primary[Primary DB]\n  Primary --> Standby[Multi-AZ Standby]\n  Primary --> RR1[Read Replica 1]\n  Primary --> RR2[Read Replica 2]\n  Primary --> CRR[Cross-Region Replica]\n  subgraph Aurora\n    AW[Writer] --> AS1[Storage 6 copies / 3 AZ]\n    AR1[Reader 1] --> AS1\n    AR2[Reader 2] --> AS1\n  end",
    sections: [
      {
        heading: "RDS Multi-AZ vs Read Replica",
        bullets: [
          "Multi-AZ = HA, 1 standby synchronous cùng engine; failover tự động khi primary fail; KHÔNG dùng để scale read.",
          "Read Replica = scale read, async, tối đa 5 (MySQL/Postgres/MariaDB) hoặc 15 (Aurora). Có thể promote thành primary.",
          "Cross-region Read Replica dùng cho DR hoặc đưa read gần user.",
          "Multi-AZ Cluster (mới): 2 standby có thể đọc, giảm write latency.",
        ],
      },
      {
        heading: "Backup & encryption",
        bullets: [
          "Automated backup 0-35 ngày, point-in-time restore.",
          "Manual snapshot giữ cho tới khi xóa, copy cross-region.",
          "Encryption KMS bật LÚC TẠO. Muốn mã hóa DB hiện hữu: snapshot → copy mã hóa → restore.",
          "TDE (Oracle/SQL Server) thêm lớp ở engine.",
        ],
      },
      {
        heading: "RDS Proxy",
        bullets: [
          "Connection pooling, giảm failover time, dùng Secrets Manager.",
          "Phù hợp serverless (Lambda) hoặc app mở/đóng connection nhanh.",
          "Hỗ trợ MySQL, PostgreSQL, MariaDB, SQL Server.",
        ],
      },
      {
        heading: "Aurora điểm nổi bật",
        bullets: [
          "Storage layer phân tán 6 copy trên 3 AZ, tự auto-heal.",
          "Auto scale storage 10 GB → 128 TB không downtime.",
          "Aurora Replicas: tối đa 15, failover giây.",
          "Aurora Global Database: primary region + up to 5 secondary region (RPO < 1s, RTO < 1 phút).",
          "Aurora Serverless v2: scale liên tục theo ACU, không downtime; v1 đã bị đẩy về Aurora Serverless v1 (deprecated).",
          "Backtrack (MySQL): 'tua lại' DB tới thời điểm trước đó mà không restore.",
        ],
      },
    ],
  },
  {
    slug: "dynamodb",
    title: "DynamoDB — NoSQL serverless ở scale",
    topic: "Database",
    summary:
      "Key-value & document, latency ms, multi-region active-active. Nắm capacity modes, index, streams, caching (DAX).",
    tags: ["dynamodb", "nosql", "dax", "global-tables"],
    diagram: "graph LR\n  App --> DAX[DAX Cache]\n  DAX --> DDB[DynamoDB Table]\n  DDB --> GSI[GSI]\n  DDB --> LSI[LSI]\n  DDB --> Streams[DynamoDB Streams]\n  Streams --> Lambda\n  DDB --> GT[Global Tables]\n  GT --> Region2[Region 2 Replica]",
    sections: [
      {
        heading: "Capacity modes",
        bullets: [
          "On-Demand: pay per request; tự scale, không cần plan, đắt hơn provisioned khi load ổn định.",
          "Provisioned: set RCU/WCU, bật Auto Scaling; rẻ khi traffic ổn định.",
          "1 RCU = 1 strongly-consistent read 4 KB/s (hoặc 2 eventually-consistent). 1 WCU = 1 KB/s.",
        ],
      },
      {
        heading: "Key & index",
        bullets: [
          "Partition key (HASH) quyết định partition. Composite key = HASH + SORT (RANGE).",
          "LSI (Local Secondary Index): cùng PK, khác SK; tạo lúc tạo table, tối đa 5.",
          "GSI (Global Secondary Index): PK & SK khác hẳn; tạo/xóa bất cứ lúc nào; có capacity riêng.",
          "Hot partition: tránh key bị skew; bật adaptive capacity.",
        ],
      },
      {
        heading: "Nâng cao",
        bullets: [
          "DynamoDB Streams: change log 24h → Lambda trigger cho CDC.",
          "TTL: tự xóa item sau epoch time.",
          "Transactions: ACID cho tới 100 item hoặc 4 MB.",
          "Global Tables: multi-region multi-active, replication tầm ms.",
          "DAX: in-memory cache µs latency, API-compatible — thay drop-in cho read-heavy.",
        ],
        callout: {
          type: "tip",
          text: "So sánh cache: ElastiCache cho bất kỳ DB, code thay đổi. DAX tích hợp trong suốt cho DynamoDB.",
        },
      },
    ],
  },
  {
    slug: "elasticache-memorydb",
    title: "ElastiCache & MemoryDB",
    topic: "Database",
    summary:
      "In-memory store. Redis vs Memcached, khi nào chọn, và MemoryDB khác gì ElastiCache Redis.",
    tags: ["elasticache", "redis", "memcached", "memorydb", "cache"],
    diagram: "graph LR\n  App --> EC[ElastiCache]\n  EC --> Redis[Redis Cluster]\n  EC --> MC[Memcached]\n  Redis --> Primary[Primary Node]\n  Primary --> Replica[Replica Node]\n  App --> MDB[MemoryDB]\n  MDB --> Durable[Durable Multi-AZ]",
    sections: [
      {
        heading: "Redis vs Memcached",
        bullets: [
          "Redis: data structures (list/set/sorted set/stream), persistence (AOF/RDB), replication, pub/sub, cluster mode, auth + TLS, Multi-AZ.",
          "Memcached: chỉ key-value, multi-threaded, sharding client-side, không persist, không replicate.",
          "99% use case: chọn Redis trừ khi cần simple ephemeral cache.",
        ],
      },
      {
        heading: "Cache patterns",
        bullets: [
          "Lazy loading (cache-aside): đọc miss → load từ DB → ghi cache. Dữ liệu có thể stale.",
          "Write-through: ghi DB + ghi cache đồng thời. Cache luôn fresh nhưng ghi chậm hơn.",
          "TTL để tránh stale lâu dài.",
        ],
      },
      {
        heading: "MemoryDB for Redis",
        paragraphs: [
          "Redis-compatible nhưng durable (multi-AZ transactional log). Dùng làm primary database cho ứng dụng cần microsecond latency. ElastiCache Redis chỉ để cache (có Multi-AZ nhưng không đảm bảo durability).",
        ],
      },
    ],
  },
  {
    slug: "messaging-sqs-sns-eventbridge",
    title: "Messaging: SQS, SNS, EventBridge",
    topic: "Integration",
    summary:
      "Hiểu sự khác nhau giữa queue, pub/sub, event bus. Khi nào chọn loại nào.",
    tags: ["sqs", "sns", "eventbridge", "messaging", "fanout"],
    diagram: "graph TD\n  Producer --> SNS[SNS Topic]\n  SNS --> SQS1[SQS Queue 1]\n  SNS --> SQS2[SQS Queue 2]\n  SNS --> Lambda\n  Producer2[Event Source] --> EB[EventBridge]\n  EB --> Target1[Lambda]\n  EB --> Target2[Step Functions]\n  EB --> Target3[SQS]",
    sections: [
      {
        heading: "SQS",
        bullets: [
          "Standard: at-least-once, best-effort ordering, unlimited throughput.",
          "FIFO: exactly-once processing (dedup 5 phút), strict ordering theo MessageGroupId, 300 TPS (3000 với batching).",
          "Visibility timeout 0s–12h, nên > 2x thời gian xử lý max.",
          "Long polling (WaitTimeSeconds ≤ 20) giảm số request rỗng.",
          "DLQ sau N lần receive fail; cần cùng loại (Standard ↔ Standard, FIFO ↔ FIFO).",
          "Retention 1 phút – 14 ngày; message size tối đa 256 KB (dùng S3 Extended Client cho lớn hơn).",
        ],
      },
      {
        heading: "SNS",
        bullets: [
          "Pub/Sub push tới subscriber: HTTPS, email, SMS, Lambda, SQS, Kinesis Firehose, Application endpoint (mobile push).",
          "Fan-out pattern: SNS → nhiều SQS queue (mỗi consumer buffer riêng).",
          "Message Filtering theo attribute để subscriber chỉ nhận subset.",
          "SNS FIFO tích hợp SQS FIFO cho ordered fan-out.",
        ],
      },
      {
        heading: "EventBridge",
        bullets: [
          "Event bus với pattern matching sâu (content-based).",
          "Nhiều bus: default, custom, partner (SaaS integration).",
          "Schema Registry + code binding; Archive & Replay.",
          "EventBridge Pipes để point-to-point (source → filter → enrich → target) mà không cần code.",
          "EventBridge Scheduler (mới): cron / rate / one-time, tin cậy hơn CloudWatch Events Scheduled.",
        ],
        callout: {
          type: "info",
          text: "SNS nhanh, đơn giản. EventBridge mạnh về routing phức tạp, tích hợp SaaS, audit event. Đề thi ưu tiên EventBridge cho event-driven cross-service.",
        },
      },
    ],
  },
  {
    slug: "streaming-kinesis",
    title: "Kinesis & streaming data",
    topic: "Integration",
    summary:
      "Xử lý stream real-time. Data Streams, Firehose, Data Analytics, Video Streams.",
    tags: ["kinesis", "firehose", "streaming", "real-time"],
    diagram: "graph LR\n  IoT[IoT / App] --> KDS[Kinesis Data Streams]\n  KDS --> Lambda\n  KDS --> KDA[Kinesis Analytics / Flink]\n  KDS --> KDF[Kinesis Firehose]\n  KDF --> S3\n  KDF --> Redshift\n  KDF --> OpenSearch\n  KDA --> KDS2[Output Stream]",
    sections: [
      {
        heading: "Kinesis Data Streams",
        bullets: [
          "Stream gồm nhiều shard; mỗi shard 1 MB/s in, 2 MB/s out, 1000 records/s in.",
          "Retention 24h mặc định, tối đa 365 ngày.",
          "Producer: SDK, KPL, Kinesis Agent, CloudWatch Logs subscription.",
          "Consumer: SDK, KCL, Lambda, Kinesis Data Analytics, Firehose.",
          "On-demand mode: tự scale shard.",
          "Enhanced Fan-out: mỗi consumer có throughput riêng 2 MB/s (push, HTTP/2).",
        ],
      },
      {
        heading: "Kinesis Data Firehose",
        bullets: [
          "Fully managed, near real-time (buffer 1 MB / 1 phút).",
          "Target: S3, Redshift, OpenSearch, Splunk, HTTP endpoint.",
          "Có thể transform data với Lambda, convert JSON → Parquet/ORC.",
          "Không giữ data → không replay được; dùng cho ingest → storage.",
        ],
      },
      {
        heading: "Kinesis Data Analytics",
        bullets: [
          "Bây giờ gọi là Amazon Managed Service for Apache Flink.",
          "Chạy SQL / Flink job trên stream (Kinesis, Kafka).",
          "Output ra Kinesis, Firehose, Lambda.",
        ],
      },
      {
        heading: "So sánh Kinesis vs SQS",
        bullets: [
          "Kinesis: stream, multiple consumers, replay, ordered theo shard, giữ data lâu.",
          "SQS: queue, 1 consumer group, delete-after-consume, không replay.",
        ],
      },
    ],
  },
  {
    slug: "step-functions-orchestration",
    title: "Step Functions & orchestration",
    topic: "Integration",
    summary:
      "Workflow state machine serverless, Standard vs Express, pattern phối hợp nhiều service.",
    tags: ["step-functions", "workflow", "saga", "orchestration"],
    diagram: "graph TD\n  Start --> Task1[Lambda Task]\n  Task1 --> Choice{Choice}\n  Choice -->|Success| Parallel\n  Choice -->|Fail| Catch[Error Handler]\n  Parallel --> TaskA[Service A]\n  Parallel --> TaskB[Service B]\n  TaskA --> End\n  TaskB --> End",
    sections: [
      {
        heading: "Workflow types",
        bullets: [
          "Standard: tối đa 1 năm, exactly-once, trả phí theo state transition. Cho long-running business workflow.",
          "Express: tối đa 5 phút, at-least-once (Async) hoặc Sync; trả theo số invoke & duration. Cho high-volume ETL, IoT.",
        ],
      },
      {
        heading: "Patterns",
        bullets: [
          "Task with optimized integration (Lambda, ECS, SQS, SNS, DynamoDB…).",
          "Wait for callback (.waitForTaskToken): chờ external system ACK.",
          "Parallel & Map (inline / distributed) để chạy song song.",
          "Saga pattern: mỗi bước có compensation nếu fail.",
          "Catch/Retry với exponential backoff thay cho code retry thủ công.",
        ],
      },
    ],
  },
  {
    slug: "observability",
    title: "Observability: CloudWatch, X-Ray, CloudTrail",
    topic: "Observability",
    summary:
      "Monitoring, logs, tracing, audit. Phân biệt CloudTrail (ai làm gì) và CloudWatch (hệ thống đang ra sao).",
    tags: ["cloudwatch", "cloudtrail", "xray", "logs", "metrics"],
    diagram: "graph TD\n  App[Application] --> CW[CloudWatch Metrics]\n  App --> CWL[CloudWatch Logs]\n  App --> XRay[X-Ray Traces]\n  API[API Calls] --> CT[CloudTrail]\n  CW --> Alarm[CloudWatch Alarm]\n  Alarm --> SNS\n  Alarm --> ASG[Auto Scaling]\n  CWL --> Insights[Logs Insights]\n  CT --> S3[S3 + Athena]",
    sections: [
      {
        heading: "CloudWatch",
        bullets: [
          "Metrics: standard 5 phút, detailed 1 phút, high-resolution tới 1 giây (trả phí).",
          "Logs: CloudWatch Agent / embedded metric format; Logs Insights query.",
          "Alarms: trigger SNS, Auto Scaling, EC2 action. Composite alarm kết hợp nhiều alarm.",
          "Dashboards, ServiceLens, Synthetics canaries, RUM, Container/Lambda Insights.",
          "Subscription filter → Kinesis/Firehose/Lambda cho log shipping.",
        ],
      },
      {
        heading: "CloudTrail",
        bullets: [
          "Log API call (management event, data event, insights event) trong account.",
          "Multi-region + Organization trail → gom log nhiều account/region về 1 S3.",
          "File Integrity Validation giúp đảm bảo log không bị sửa.",
          "Retention S3 + Athena để query event history.",
        ],
        callout: {
          type: "warning",
          text: "CloudTrail không ghi chi tiết data event (S3 GetObject, Lambda Invoke) mặc định. Cần bật riêng, có phí.",
        },
      },
      {
        heading: "X-Ray",
        bullets: [
          "Distributed tracing cho microservice, kết hợp ADOT / OpenTelemetry.",
          "Service Map, latency analysis, trace per request.",
          "Tích hợp sẵn API Gateway, Lambda, ALB, ECS, EKS (sidecar).",
        ],
      },
    ],
  },
  {
    slug: "dr-strategies",
    title: "Disaster Recovery — 4 chiến lược",
    topic: "Migration & DR",
    summary:
      "Backup & Restore, Pilot Light, Warm Standby, Multi-Site Active/Active. Hiểu RTO/RPO tương ứng.",
    tags: ["dr", "rto", "rpo", "multi-region"],
    diagram: "graph LR\n  subgraph Cost Low → High\n    BR[Backup & Restore] --> PL[Pilot Light]\n    PL --> WS[Warm Standby]\n    WS --> MS[Multi-Site Active]\n  end\n  subgraph RTO High → Low\n    BR2[Hours] --> PL2[10min-Hours]\n    PL2 --> WS2[Minutes]\n    WS2 --> MS2[Near Zero]\n  end",
    sections: [
      {
        heading: "4 chiến lược",
        bullets: [
          "Backup & Restore: backup sang region khác, restore khi cần. RTO/RPO lớn (giờ), chi phí thấp nhất.",
          "Pilot Light: bản thu nhỏ chạy liên tục (DB replica, core config). Khi failover scale up. RTO ~10 phút–giờ.",
          "Warm Standby: bản đầy đủ nhưng nhỏ hơn, sẵn sàng nhận traffic. RTO phút. Chi phí cao hơn.",
          "Multi-Site Active/Active: cả 2 region phục vụ traffic. RTO ~0, RPO gần 0. Đắt nhất, phức tạp nhất.",
        ],
      },
      {
        heading: "Công cụ hỗ trợ",
        bullets: [
          "AWS Backup: central backup management, cross-region/cross-account.",
          "AWS Elastic Disaster Recovery (DRS): replicate on-prem/VM → AWS, failover.",
          "Route 53 Application Recovery Controller: health-check readiness + routing control thủ công.",
          "S3 CRR, Aurora Global DB, DynamoDB Global Tables: nền tảng cho active-active.",
        ],
      },
    ],
  },
  {
    slug: "migration-services",
    title: "Migration services — Snow, DMS, DataSync, Migration Hub",
    topic: "Migration & DR",
    summary:
      "Đưa data & workload từ on-prem lên AWS. Biết chọn công cụ theo kích thước data & loại workload.",
    tags: ["snowball", "dms", "datasync", "migration-hub", "sms"],
    diagram: "graph TD\n  OnPrem[On-Premises] --> DS[DataSync]\n  OnPrem --> Snow[Snowball Edge]\n  OnPrem --> DMS[DMS + SCT]\n  OnPrem --> MGN[App Migration Service]\n  DS --> S3\n  DS --> EFS\n  Snow --> S3\n  DMS --> RDS\n  DMS --> Aurora\n  MGN --> EC2",
    sections: [
      {
        heading: "Data migration",
        bullets: [
          "Snowcone (small, edge), Snowball Edge (TB-PB), Snowmobile (EB, exabyte) — offline shipment.",
          "DataSync: agent on-prem, transfer online (NFS/SMB/HDFS/S3/EFS/FSx), schedule, integrity check.",
          "Storage Gateway: File / Volume / Tape Gateway — extend on-prem với AWS storage, cache local.",
          "Transfer Family: SFTP/FTPS/FTP → S3/EFS managed.",
        ],
      },
      {
        heading: "Database migration",
        bullets: [
          "AWS DMS: migrate giữa DB engine (heterogeneous) hoặc same engine. CDC support.",
          "Schema Conversion Tool (SCT): convert schema cho heterogeneous migration (Oracle → PostgreSQL).",
          "Application Migration Service (MGN): lift-and-shift server replication.",
          "Migration Hub: track status nhiều project migration.",
        ],
      },
      {
        heading: "Chọn theo băng thông",
        paragraphs: [
          "< 100 GB: Internet + aws s3 cp OK. 100 GB – TB: DataSync / Transfer Family. Hàng chục TB với băng thông hẹp: Snowball Edge. PB+: Snowmobile hoặc Direct Connect + DataSync.",
        ],
        callout: {
          type: "tip",
          text: "Câu hỏi 'băng thông chậm, 80 TB data, thời gian gấp' → Snowball, đừng dùng Internet.",
        },
      },
    ],
  },
  {
    slug: "cost-optimization",
    title: "Cost Optimization",
    topic: "Cost & Governance",
    summary:
      "Công cụ & pattern tối ưu chi phí: pricing model, tagging, budget, rightsizing.",
    tags: ["cost", "savings-plans", "trusted-advisor", "budgets", "cost-explorer"],
    diagram: "graph TD\n  CE[Cost Explorer] --> Analyze\n  Budget[AWS Budgets] --> Alert[SNS Alert]\n  CUR[Cost & Usage Report] --> S3 --> Athena\n  TA[Trusted Advisor] --> Recommend\n  CO[Compute Optimizer] --> Rightsize\n  subgraph Savings\n    RI[Reserved] --- SP[Savings Plans]\n    SP --- Spot\n  end",
    sections: [
      {
        heading: "Công cụ",
        bullets: [
          "Cost Explorer: phân tích chi phí 13 tháng, forecast, RI recommendation.",
          "AWS Budgets: cảnh báo vượt ngân sách (cost, usage, RI utilization, Savings Plans coverage).",
          "Cost & Usage Report (CUR): export chi tiết sang S3 → Athena/QuickSight.",
          "Trusted Advisor: checks cost (idle resource, low-utilization EC2, unassociated EIP...).",
          "Compute Optimizer: khuyến nghị rightsizing EC2/ASG/Lambda/EBS.",
          "AWS Organizations + Consolidated Billing: gộp volume discount.",
        ],
      },
      {
        heading: "Pattern tiết kiệm",
        bullets: [
          "Chọn pricing model đúng: Reserved / Savings Plans cho baseline, Spot cho flexible, On-Demand cho spike.",
          "Tagging chặt chẽ + Cost Allocation Tags → split cost theo team/project.",
          "Lifecycle S3 → IA/Glacier. Delete snapshot/EIP/ELB không dùng.",
          "Turn off dev/test ngoài giờ (Instance Scheduler, Lambda).",
          "Dùng managed service (Lambda, Fargate, DynamoDB) để tránh trả tiền idle capacity.",
        ],
      },
    ],
  },
  {
    slug: "organizations-control-tower",
    title: "AWS Organizations, SCP, Control Tower, RAM",
    topic: "Cost & Governance",
    summary:
      "Multi-account strategy: cô lập workload, áp dụng guardrail, share resource giữa account.",
    tags: ["organizations", "scp", "control-tower", "ram", "multi-account"],
    diagram: "graph TD\n  Mgmt[Management Account] --> OU1[OU: Production]\n  Mgmt --> OU2[OU: Development]\n  OU1 --> Acc1[Account Prod-1]\n  OU1 --> Acc2[Account Prod-2]\n  OU2 --> Acc3[Account Dev-1]\n  SCP[SCP Policy] --> OU1\n  SCP --> OU2\n  CT[Control Tower] --> Mgmt\n  RAM[RAM Share] --> OU1",
    sections: [
      {
        heading: "Organizations",
        bullets: [
          "Management account + member accounts, OU (Organization Unit) để nhóm account.",
          "SCP áp xuống OU/account, là maximum permission boundary.",
          "Consolidated Billing + volume discount.",
          "Tag policies, backup policies, AI services opt-out.",
        ],
      },
      {
        heading: "Control Tower",
        bullets: [
          "Landing Zone best-practice (multi-account, log archive, audit, SSO, guardrail).",
          "Guardrails: preventive (SCP) & detective (Config Rules).",
          "Account Factory: tạo account chuẩn hóa.",
        ],
      },
      {
        heading: "RAM (Resource Access Manager)",
        bullets: [
          "Share VPC subnet, Transit Gateway, Route 53 Resolver rule, License Manager... cross-account trong Org.",
          "Giảm duplicate resource, dùng cho Shared Services account.",
        ],
      },
    ],
  },
  {
    slug: "cloudfront-deep-dive",
    title: "CloudFront deep-dive — origins, cache, signed URL, OAC",
    topic: "Networking",
    summary:
      "Cấu hình CloudFront sâu hơn: Origin Access Control thay OAI, cache key & policy, signed URL/cookie, edge functions.",
    tags: ["cloudfront", "cdn", "oac", "signed-url", "edge"],
    diagram: "graph LR\n  User --> Edge[Edge Location]\n  Edge --> Cache{Cache Hit?}\n  Cache -->|Yes| User\n  Cache -->|No| OG[Origin Group]\n  OG --> S3[S3 + OAC]\n  OG --> ALB[ALB Custom Origin]\n  Edge --> CFF[CF Functions]\n  Edge --> LE[Lambda@Edge]",
    sections: [
      {
        heading: "Origins",
        bullets: [
          "S3 bucket: khuyến nghị bật OAC (Origin Access Control) thay OAI cũ. OAC ký SigV4, hỗ trợ KMS-encrypted bucket, cross-region, cần bucket policy cho phép principal `cloudfront.amazonaws.com`.",
          "Custom origin (ALB, EC2, bên thứ ba): HTTPS + SNI, custom header để chặn bypass CDN (CloudFront thêm header secret → ALB chỉ accept khi có header).",
          "Origin Groups: primary + secondary với failover theo HTTP status code (500/502/503/504 hoặc 4xx nếu bật).",
        ],
      },
      {
        heading: "Cache behaviors & policies",
        bullets: [
          "Path pattern ưu tiên theo thứ tự khai báo (specific trước, default cuối).",
          "Cache Policy (managed hoặc custom): TTL (min/default/max), headers/cookies/query strings thuộc cache key.",
          "Origin Request Policy: fields gửi xuống origin NHƯNG không nằm trong cache key. Tách biệt với cache policy.",
          "Response Headers Policy: thêm CORS, HSTS, custom header mà không đụng origin.",
        ],
        callout: {
          type: "tip",
          text: "Muốn cache theo device type? Dùng header CloudFront-Is-Mobile-Viewer trong cache key, đừng forward User-Agent (cardinality quá lớn → cache miss).",
        },
      },
      {
        heading: "Bảo vệ nội dung",
        bullets: [
          "Signed URL: 1 URL cho 1 file → phù hợp single download (video, PDF).",
          "Signed Cookie: 1 cookie bao nhiều file theo policy (wildcard path) → phù hợp web app nhiều asset.",
          "Trusted Key Groups (mới) thay Trusted Signers (legacy root account key). Key group gán cho behavior.",
          "Field-Level Encryption: encrypt một vài field (credit card) ở edge, chỉ origin có private key decrypt.",
          "Geo Restriction: whitelist/blacklist quốc gia.",
        ],
      },
      {
        heading: "Edge functions: chọn cái nào?",
        bullets: [
          "CloudFront Functions: JS thuần, chỉ ở Viewer Request/Response, chạy dưới 1ms, không gọi network, dùng cho URL rewrite / header manipulation / A/B split / JWT verify đơn giản.",
          "Lambda@Edge: Node.js/Python, có thể gọi AWS SDK, ở 4 event (Viewer Req/Res, Origin Req/Res), deploy từ us-east-1, dùng cho xử lý phức tạp (image resize, auth với RDS/DDB).",
        ],
      },
      {
        heading: "Block bypass CDN",
        paragraphs: [
          "ALB origin có thể bị hit thẳng qua DNS của ALB nếu không bảo vệ. Cách chuẩn: CloudFront thêm custom header secret (`X-Origin-Secret: ...`) vào request tới origin; ALB listener rule chỉ forward nếu header khớp, else trả 403.",
        ],
        code: {
          lang: "yaml",
          title: "Bucket policy cho S3 origin dùng OAC",
          code: `{
  "Version": "2012-10-17",
  "Statement": [{
    "Effect": "Allow",
    "Principal": { "Service": "cloudfront.amazonaws.com" },
    "Action": "s3:GetObject",
    "Resource": "arn:aws:s3:::my-bucket/*",
    "Condition": {
      "StringEquals": {
        "AWS:SourceArn": "arn:aws:cloudfront::111122223333:distribution/E1ABCDEF"
      }
    }
  }]
}`,
        },
      },
    ],
  },
  {
    slug: "aurora-internals",
    title: "Aurora internals — quorum, backtrack, parallel query",
    topic: "Database",
    summary:
      "Tầng storage phân tán 6 copy/3 AZ, quorum 4/6 write - 3/6 read, Global Database, Serverless v2, Backtrack, Parallel Query.",
    tags: ["aurora", "database", "quorum", "global-database", "backtrack"],
    diagram: "graph TD\n  Writer[Writer Instance] --> S1[Copy 1 AZ-a]\n  Writer --> S2[Copy 2 AZ-a]\n  Writer --> S3[Copy 3 AZ-b]\n  Writer --> S4[Copy 4 AZ-b]\n  Writer --> S5[Copy 5 AZ-c]\n  Writer --> S6[Copy 6 AZ-c]\n  Reader1[Reader 1] --> S1\n  Reader2[Reader 2] --> S3\n  subgraph Quorum\n    W[Write 4/6] --- R[Read 3/6]\n  end",
    sections: [
      {
        heading: "Storage layer",
        bullets: [
          "6 copies chia đều 3 AZ (2 copy/AZ), segment-based, auto-heal.",
          "Write quorum 4/6, read quorum 3/6 → vẫn write được khi mất 1 AZ + 1 copy, vẫn read được khi mất 2 AZ.",
          "Storage tự scale 10 GB → 128 TB, mỗi lần tăng 10 GB, không downtime.",
          "Continuous backup S3 trong background, không tạo perf hit.",
        ],
      },
      {
        heading: "Replica & failover",
        bullets: [
          "Tới 15 Aurora Replicas cùng region (all async replication qua shared storage → chỉ ~20ms lag).",
          "Failover giây (thường < 30s) vì chỉ đổi DNS endpoint.",
          "Endpoints: Cluster (writer), Reader (load-balance read), Custom (subset replica), Instance (cụ thể 1 node).",
        ],
        callout: {
          type: "info",
          text: "Ứng dụng ghi nhiều? Trỏ Cluster endpoint. Read-heavy? Trỏ Reader endpoint. Báo cáo nặng? Custom endpoint với replica riêng class lớn để không ảnh hưởng OLTP.",
        },
      },
      {
        heading: "Global Database",
        bullets: [
          "1 primary region + tối đa 5 secondary region, replicate qua storage layer (không dùng binlog) → lag < 1s.",
          "Failover managed (planned) trong < 1 phút; unplanned có thể tới 5 phút.",
          "Secondary read-only, có thể có 16 replica mỗi secondary.",
          "Use case: global app latency thấp, DR cross-region RPO gần 0.",
        ],
      },
      {
        heading: "Backtrack (MySQL)",
        paragraphs: [
          "Tua ngược cluster về một thời điểm trong quá khứ (tối đa 72h) mà KHÔNG tạo DB mới như restore. In-place, chỉ mất vài phút. Dùng khi lỡ DROP TABLE hoặc update sai.",
        ],
      },
      {
        heading: "Serverless v2 & Parallel Query",
        bullets: [
          "Serverless v2 scale theo ACU (Aurora Capacity Unit), liên tục từ 0.5 đến 128 ACU, không downtime khi scale.",
          "Parallel Query (MySQL): push work xuống storage layer, query analytics nhanh hơn 10-100x.",
          "Aurora ML: gọi SageMaker/Comprehend từ SQL function.",
        ],
      },
    ],
  },
  {
    slug: "route53-resolver-hybrid-dns",
    title: "Hybrid DNS với Route 53 Resolver",
    topic: "Networking",
    summary:
      "Route 53 Resolver cho phép on-prem resolve domain private của AWS, và VPC resolve domain on-prem. Inbound vs Outbound endpoint.",
    tags: ["route53", "resolver", "hybrid-dns", "vpc"],
    diagram: "graph LR\n  OnPrem[On-Prem DNS] -->|Query| Inbound[Inbound Endpoint]\n  Inbound --> R53R[Route 53 Resolver]\n  R53R --> PHZ[Private Hosted Zone]\n  VPC[VPC App] --> Outbound[Outbound Endpoint]\n  Outbound -->|Forward Rule| OnPrem\n  RAM[RAM Share Rules] --> VPC2[Other VPCs]",
    sections: [
      {
        heading: "Mặc định trong VPC",
        bullets: [
          "VPC có Route 53 Resolver ở địa chỉ `VPC_CIDR.2` (AmazonProvidedDNS).",
          "Resolver này tự biết cách phân giải private hosted zone của VPC và tên public.",
          "On-prem không gọi thẳng được địa chỉ `.2` vì không route được (private IP trong VPC).",
        ],
      },
      {
        heading: "Inbound Endpoint",
        paragraphs: [
          "ENIs trong VPC với IP private, nhận query DNS từ on-prem qua VPN/DX. Dùng khi on-prem cần resolve tên trong private hosted zone (vd `db.internal.company.com` → private IP RDS).",
        ],
      },
      {
        heading: "Outbound Endpoint + Resolver Rules",
        paragraphs: [
          "ENIs trong VPC gửi query ra on-prem DNS. Kết hợp với Forward Rule: tên domain X → forward tới IP DNS on-prem. Dùng khi app trong VPC cần resolve tên on-prem (vd `legacy.corp.local`).",
          "Resolver Rules có thể share cross-account qua RAM → centralize ở shared services account.",
        ],
        callout: {
          type: "tip",
          text: "Kiến trúc chuẩn: 1 VPC Shared Services có cả Inbound + Outbound endpoint. On-prem hỏi VPC qua Inbound; tất cả VPC khác trong Org share Resolver Rules qua RAM để resolve on-prem qua Outbound.",
        },
      },
      {
        heading: "Giới hạn cần nhớ",
        bullets: [
          "Mỗi endpoint 2+ IP (HA), tối đa 6 IP.",
          "10,000 queries/giây mỗi IP.",
          "Resolver rules: gán vào 1 hoặc nhiều VPC; share qua RAM.",
        ],
      },
    ],
  },
  {
    slug: "kms-advanced",
    title: "KMS advanced — key policy, grants, via-service, multi-region",
    topic: "Security",
    summary:
      "Sâu hơn về KMS: policy evaluation, grants cho temporary delegation, condition key giới hạn service, multi-region replica.",
    tags: ["kms", "encryption", "grant", "multi-region", "policy"],
    diagram: "graph TD\n  KeyPolicy[Key Policy] --> CMK[Customer Managed Key]\n  IAM[IAM Policy] --> CMK\n  Grant[KMS Grant] --> CMK\n  CMK --> MRK1[Multi-Region Key Region A]\n  CMK --> MRK2[Replica Key Region B]\n  subgraph Conditions\n    VS[kms:ViaService]\n    EC[EncryptionContext]\n    CA[CallerAccount]\n  end\n  Conditions --> CMK",
    sections: [
      {
        heading: "Hierarchy quyền",
        bullets: [
          "Key policy là ROOT. Nếu key policy không allow principal, IAM policy không giúp được.",
          "Thông lệ: key policy allow root account → từ đó IAM policy giao cụ thể cho user/role.",
          "Grant: temporary, granular (chỉ encrypt hoặc chỉ decrypt), gán cho principal cụ thể. Service AWS dùng grant để có quyền KMS động (vd EBS tạo volume mã hóa).",
        ],
      },
      {
        heading: "Condition keys quan trọng",
        bullets: [
          "`kms:ViaService`: giới hạn key chỉ dùng qua service cụ thể (vd chỉ `s3.us-east-1.amazonaws.com`). Tránh caller dùng KMS qua path khác.",
          "`kms:CallerAccount`: giới hạn caller phải thuộc account nào.",
          "`kms:EncryptionContext:<key>`: bắt buộc caller cung cấp context khi encrypt/decrypt → chống key bị dùng nhầm.",
          "`kms:GrantIsForAWSResource`: giới hạn grant chỉ được tạo cho service AWS.",
        ],
      },
      {
        heading: "Multi-Region Keys",
        paragraphs: [
          "Primary key tạo ở region A, replica key ở region B/C... CHUNG key material (cùng ciphertext → decrypt được ở mọi region). Khác với 2 key riêng copy snapshot (phải cross-region re-encrypt).",
          "Use case: DynamoDB Global Table, S3 CRR với encryption, Aurora Global Database.",
        ],
        callout: {
          type: "warning",
          text: "Multi-Region Key KHÔNG đồng bộ key policy. Bạn phải config policy riêng cho mỗi replica.",
        },
      },
      {
        heading: "Rotation & import",
        bullets: [
          "AWS managed key: rotate tự động mỗi 1 năm.",
          "Customer managed key: bật rotation tùy chọn, mỗi 1 năm (hoặc custom period 90–2555 ngày).",
          "Imported key material: phải tự rotate bằng cách import bản mới (có thể set expiration).",
          "Asymmetric key: KHÔNG rotate được.",
        ],
      },
    ],
  },
  {
    slug: "vpc-routing-edge-cases",
    title: "VPC routing — edge cases hay bị bẫy",
    topic: "Networking",
    summary:
      "Longest prefix match, route ưu tiên giữa local/IGW/VGW/TGW, blackhole, transit gateway route table, asymmetric routing trong ELB.",
    tags: ["vpc", "routing", "tgw", "longest-prefix"],
    diagram: "graph TD\n  RT[Route Table] --> Local[Local VPC CIDR]\n  RT --> IGW[0.0.0.0/0 → IGW]\n  RT --> TGW[10.0.0.0/8 → TGW]\n  RT --> VGW[172.16.0.0/16 → VGW]\n  TGW --> TGWRT[TGW Route Table]\n  TGWRT --> Assoc[Association]\n  TGWRT --> Prop[Propagation]\n  subgraph Priority\n    LPM[Longest Prefix Match]\n    Static[Static > Propagated]\n    DXvsVPN[DX > VPN]\n  end",
    sections: [
      {
        heading: "Quy tắc cơ bản",
        bullets: [
          "Mỗi subnet gắn đúng 1 route table.",
          "Local route (VPC CIDR) luôn có mặt, không xóa được.",
          "Longest prefix match: route cụ thể hơn thắng. `10.0.0.0/24` thắng `10.0.0.0/16`.",
          "Khi 2 route cùng prefix: static thắng propagated; trong propagated thì DX thắng VPN.",
        ],
      },
      {
        heading: "Các target có thể gán",
        bullets: [
          "`igw-...` Internet Gateway (public subnet).",
          "`nat-...` NAT Gateway (egress private → internet).",
          "`vgw-...` Virtual Private Gateway (VPN/DX site-to-site).",
          "`tgw-...` Transit Gateway (hub).",
          "`pcx-...` VPC Peering.",
          "`vpce-...` VPC Endpoint (interface qua ENI; gateway endpoint cho S3/DDB).",
          "`eni-...` Elastic Network Interface (NAT instance, appliance).",
          "`blackhole` — route tồn tại nhưng target down → packet drop.",
        ],
      },
      {
        heading: "Transit Gateway routing",
        bullets: [
          "TGW có Route Table riêng (không phải VPC route table).",
          "Association: VPC/VPN attachment → route table nào sẽ ra quyết định.",
          "Propagation: attachment nào advertise route vào table này.",
          "Tách association & propagation để isolate traffic (vd Prod ≠ Dev, Shared Services reachable từ cả 2).",
        ],
      },
      {
        heading: "Asymmetric routing trap",
        paragraphs: [
          "Khi packet đi qua stateful appliance (firewall, NAT instance), request & response phải cùng đường. ALB/NLB trong multi-AZ, subnet-level route khác nhau có thể gây asymmetric → firewall reject vì không có state entry. Fix: dùng GWLB (symmetric hashing) hoặc đảm bảo route table cả 2 chiều identical.",
        ],
        callout: {
          type: "warning",
          text: "Câu hỏi kinh điển: 'sao traffic từ on-prem sang EC2 vào được, EC2 reply không về?' → thiếu route ngược ở VPC route table / on-prem / BGP.",
        },
      },
    ],
  },
  {
    slug: "asg-advanced",
    title: "ASG advanced — lifecycle hooks, termination, warm pool",
    topic: "Compute",
    summary:
      "Tinh chỉnh ASG: lifecycle hooks chèn logic, termination policy, instance refresh, warm pool, predictive scaling.",
    tags: ["asg", "auto-scaling", "lifecycle-hook", "warm-pool"],
    diagram: "graph TD\n  Launch[Launch] --> PW[Pending:Wait]\n  PW -->|Hook Complete| IS[InService]\n  IS --> TW[Terminating:Wait]\n  TW -->|Hook Complete| Term[Terminated]\n  WP[Warm Pool] -->|Scale Out| IS\n  subgraph Policies\n    TT[Target Tracking]\n    Step\n    Predictive\n    Scheduled\n  end",
    sections: [
      {
        heading: "Lifecycle hooks",
        bullets: [
          "Hook `EC2_INSTANCE_LAUNCHING`: instance ở state `Pending:Wait` cho tới khi complete hoặc timeout → chèn bootstrap, warm-up, register service discovery.",
          "Hook `EC2_INSTANCE_TERMINATING`: instance ở `Terminating:Wait` → drain connection, backup log, deregister DNS.",
          "Heartbeat timeout mặc định 1h, tối đa 48h.",
          "Trigger: EventBridge → Lambda / SSM Automation để hành động.",
        ],
      },
      {
        heading: "Termination policies",
        bullets: [
          "Default: rải đều AZ, chọn oldest launch config/template, closest to billing hour.",
          "`OldestInstance`: thay dần instance cũ.",
          "`NewestInstance`: test xong rollback instance mới.",
          "`OldestLaunchTemplate` / `AllocationStrategy` cho mixed instances.",
          "Scale-in protection cho instance quan trọng (stateful).",
        ],
      },
      {
        heading: "Instance Refresh",
        paragraphs: [
          "Replace dần instance theo config mới (Launch Template version mới). Có min healthy %, có thể skip matching để tránh replace không cần thiết. Rollback được nếu fail.",
        ],
      },
      {
        heading: "Warm Pool",
        bullets: [
          "Pre-initialized instance ở trạng thái Stopped/Running/Hibernated.",
          "Khi scale-out, kéo từ warm pool → nhanh hơn tạo mới (bootstrap lâu).",
          "Phù hợp app có AMI nặng, bootstrap > 5 phút.",
        ],
      },
      {
        heading: "Scaling policies nâng cao",
        bullets: [
          "Target Tracking (khuyến nghị): đơn giản, AWS quản CloudWatch alarm.",
          "Step Scaling: điều chỉnh theo mức severity của alarm.",
          "Predictive Scaling: ML forecast load, scale TRƯỚC khi spike. Phù hợp pattern lặp (daily/weekly).",
          "Scheduled Action: cron fix (thứ 2 đầu tuần tăng capacity).",
        ],
        callout: {
          type: "tip",
          text: "Combo thường dùng: Target Tracking (CPU 60%) + Predictive Scaling → vừa phản ứng, vừa chủ động. Scheduled cho event lớn đoán trước.",
        },
      },
    ],
  },
  {
    slug: "encryption-in-transit-patterns",
    title: "Encryption in transit — pattern từng service",
    topic: "Security",
    summary:
      "Bảo mật kết nối: HTTPS/TLS ở ALB/CloudFront/API GW, IPsec ở VPN, TLS native ở DB, SigV4 API call.",
    tags: ["tls", "https", "sigv4", "in-transit"],
    diagram: "graph LR\n  Client -->|HTTPS| CF[CloudFront]\n  CF -->|HTTPS| ALB\n  ALB -->|TLS| EC2\n  EC2 -->|TLS| RDS\n  VPN[Site-to-Site VPN] -->|IPsec| VGW\n  DX[Direct Connect] -->|MACsec| AWS\n  SDK -->|SigV4| API[AWS API]",
    sections: [
      {
        heading: "Web/API layer",
        bullets: [
          "CloudFront: viewer protocol `Redirect HTTP to HTTPS` hoặc `HTTPS Only`. Custom domain + ACM cert (public) phải ở region us-east-1.",
          "ALB: listener HTTPS, attach ACM cert. Redirect action HTTP→HTTPS. SNI hỗ trợ nhiều cert cùng listener.",
          "NLB: hỗ trợ TLS listener (terminate ở NLB) hoặc TCP passthrough (giữ encrypted tới backend).",
          "API Gateway: cấu hình custom domain + ACM. Private API dùng cert internal (ACM Private CA).",
        ],
      },
      {
        heading: "Backend & S3",
        bullets: [
          "S3: bật `aws:SecureTransport` trong bucket policy để ép HTTPS, từ chối HTTP.",
          "S3 + CloudFront: Origin Protocol Policy `HTTPS Only` cho custom origin; S3 thì native HTTPS qua OAC.",
          "RDS/Aurora: yêu cầu `rds.force_ssl=1`, client kết nối với `sslmode=require` + `rds-ca-rsa2048-g1` CA bundle.",
          "Redis: bật `in-transit encryption` (TLS) + `at-rest encryption` (KMS). Memcached không hỗ trợ TLS native.",
        ],
      },
      {
        heading: "Hybrid",
        bullets: [
          "VPN: IPsec ESP encrypt trên Internet.",
          "Direct Connect: KHÔNG mã hóa mặc định → thêm VPN over DX (MACsec nếu hardware hỗ trợ) cho compliance.",
          "Transit Gateway + VPN: IPsec tới TGW, sau đó intra-AWS traffic không cần encrypt thêm (mặc định traffic intra-AZ giữa Nitro instance đã encrypted).",
        ],
        callout: {
          type: "info",
          text: "Câu hỏi đề 'compliance yêu cầu mã hóa mọi hop cross-region' → thêm VPN over Direct Connect, hoặc dùng Transit Gateway Connect với GRE + BGP.",
        },
      },
      {
        heading: "API signing",
        paragraphs: [
          "Tất cả AWS API call dùng SigV4 ký request với HMAC-SHA256 của secret key. Protect replay & integrity. SDK lo hộ; chỉ khi viết custom client mới cần implement (hoặc dùng thư viện).",
        ],
      },
    ],
  },
  /* ═══════════════════════════════════════════════
   *  NEW NOTES — Phase 5.2
   * ═══════════════════════════════════════════════ */
  {
    slug: "cloudwatch-observability",
    title: "CloudWatch — Monitoring, Logs, Metrics & Alarms",
    topic: "Observability",
    summary:
      "CloudWatch là trung tâm giám sát AWS: thu thập metrics, logs, tạo alarm, dashboard. Hiểu rõ metric resolution, log group, alarm action và Logs Insights.",
    tags: ["cloudwatch", "metrics", "logs", "alarms", "dashboard", "observability"],
    diagram: "graph TD\n  EC2[EC2] -->|Metrics| CW[CloudWatch]\n  Lambda -->|Metrics + Logs| CW\n  RDS -->|Metrics| CW\n  CW --> Metrics[Metrics Store]\n  CW --> Logs[Log Groups]\n  Metrics --> Alarm[Alarm]\n  Alarm --> SNS[SNS Notification]\n  Alarm --> ASG[Auto Scaling Action]\n  Logs --> LI[Logs Insights]\n  Logs --> SF[Subscription Filter]\n  SF --> KDF[Kinesis Firehose]\n  SF --> Lambda2[Lambda]\n  CW --> Dash[Dashboard]",
    relatedQuizSlugs: ["observability-monitoring"],
    relatedFlashcardDecks: ["observability"],
    sections: [
      {
        heading: "Tổng quan",
        paragraphs: [
          "CloudWatch là dịch vụ giám sát tập trung của AWS, thu thập metrics từ hầu hết service (EC2, RDS, Lambda, ELB...), lưu trữ logs, và cho phép tạo alarm để phản ứng tự động khi metric vượt ngưỡng.",
        ],
      },
      {
        heading: "Metrics & Resolution",
        bullets: [
          "Standard resolution: 5 phút (miễn phí cho hầu hết service).",
          "Detailed monitoring: 1 phút (EC2 trả thêm phí).",
          "High-resolution custom metrics: tới 1 giây.",
          "Custom metrics qua PutMetricData API hoặc CloudWatch Agent.",
          "Metric Math: tính toán trên nhiều metric (vd: error rate = errors / total).",
        ],
      },
      {
        heading: "Logs",
        bullets: [
          "Log Group → Log Stream → Log Events.",
          "CloudWatch Agent cài trên EC2 để push OS/app logs.",
          "Logs Insights: query language mạnh, tìm pattern, thống kê.",
          "Subscription Filter: stream log tới Kinesis, Lambda, hoặc OpenSearch.",
          "Retention: 1 ngày → vĩnh viễn, mặc định never expire.",
          "Embedded Metric Format (EMF): gửi metric trong log → tự extract.",
        ],
      },
      {
        heading: "Alarms & Actions",
        bullets: [
          "3 trạng thái: OK, ALARM, INSUFFICIENT_DATA.",
          "Action: SNS notification, Auto Scaling, EC2 action (stop/terminate/reboot/recover).",
          "Composite Alarm: kết hợp nhiều alarm bằng AND/OR → giảm noise.",
          "Anomaly Detection: ML-based, tự học baseline.",
        ],
        callout: {
          type: "tip",
          text: "Đề thi hay hỏi 'auto recover EC2 khi fail status check' → CloudWatch Alarm + EC2 Recovery action.",
        },
      },
      {
        heading: "Dashboard & Synthetics",
        bullets: [
          "Dashboard: cross-account, cross-region, tự động refresh.",
          "Synthetics Canaries: script chạy định kỳ kiểm tra endpoint/URL.",
          "RUM (Real User Monitoring): thu thập performance từ browser thật.",
          "Container Insights: metrics cho ECS/EKS cluster.",
          "Lambda Insights: detailed function-level metrics.",
        ],
      },
    ],
  },
  {
    slug: "cloudtrail-config",
    title: "CloudTrail & AWS Config — Audit & Compliance",
    topic: "Observability",
    summary:
      "CloudTrail ghi lại mọi API call (ai làm gì, khi nào). AWS Config theo dõi cấu hình resource theo thời gian và đánh giá compliance.",
    tags: ["cloudtrail", "config", "audit", "compliance", "governance"],
    diagram: "graph TD\n  User[User/Service] -->|API Call| CT[CloudTrail]\n  CT --> S3[S3 Bucket]\n  CT --> CWL[CloudWatch Logs]\n  CT --> EB[EventBridge]\n  S3 --> Athena[Athena Query]\n  Resource[AWS Resources] --> Config[AWS Config]\n  Config --> Rules[Config Rules]\n  Rules -->|Non-compliant| SNS[SNS Alert]\n  Config --> Timeline[Configuration Timeline]\n  Config --> Agg[Aggregator Multi-Account]",
    relatedQuizSlugs: ["observability-monitoring"],
    relatedFlashcardDecks: ["observability"],
    sections: [
      {
        heading: "Tổng quan",
        paragraphs: [
          "CloudTrail trả lời 'AI đã làm GÌ, KHI NÀO?' — ghi lại API call. AWS Config trả lời 'Resource đang cấu hình THẾ NÀO, có ĐÚNG chuẩn không?' — theo dõi configuration changes và compliance.",
        ],
      },
      {
        heading: "CloudTrail",
        bullets: [
          "Management Events: mặc định bật, ghi API control plane (CreateBucket, RunInstances...).",
          "Data Events: phải bật riêng, ghi data plane (S3 GetObject, Lambda Invoke). Có phí.",
          "Insights Events: phát hiện bất thường (spike API call).",
          "Organization Trail: gom log tất cả account trong Org về 1 S3.",
          "File Integrity Validation: SHA-256 digest file, chống tamper.",
          "Retention: 90 ngày trong console, lưu S3 vĩnh viễn. Query bằng Athena.",
        ],
      },
      {
        heading: "AWS Config",
        bullets: [
          "Configuration Recorder: ghi snapshot cấu hình mỗi resource khi thay đổi.",
          "Config Rules: managed (AWS cung cấp 300+) hoặc custom (Lambda).",
          "Ví dụ rules: s3-bucket-public-read-prohibited, encrypted-volumes, required-tags.",
          "Remediation: tự động fix bằng SSM Automation document.",
          "Aggregator: gom compliance data từ nhiều account/region.",
          "Conformance Pack: bộ rules đóng gói cho compliance framework (PCI-DSS, HIPAA).",
        ],
      },
      {
        heading: "So sánh CloudTrail vs Config",
        bullets: [
          "CloudTrail: WHO did WHAT (API audit trail).",
          "Config: WHAT is the current state, HOW did it change (configuration compliance).",
          "Dùng cả hai: CloudTrail cho forensic, Config cho continuous compliance.",
        ],
        callout: {
          type: "info",
          text: "Câu hỏi 'ai đã xóa S3 bucket?' → CloudTrail. 'S3 bucket nào đang public?' → Config Rule.",
        },
      },
    ],
  },
  {
    slug: "organizations-governance",
    title: "Organizations, Control Tower & Service Catalog",
    topic: "Cost & Governance",
    summary:
      "Quản lý multi-account: Organizations cho cấu trúc, SCP cho guardrail, Control Tower cho landing zone, Service Catalog cho self-service chuẩn hóa.",
    tags: ["organizations", "control-tower", "scp", "service-catalog", "governance"],
    diagram: "graph TD\n  CT[Control Tower] --> LZ[Landing Zone]\n  LZ --> Mgmt[Management Account]\n  LZ --> Log[Log Archive Account]\n  LZ --> Audit[Audit Account]\n  Mgmt --> OU1[OU: Production]\n  Mgmt --> OU2[OU: Development]\n  Mgmt --> OU3[OU: Sandbox]\n  SCP[SCP Guardrails] --> OU1\n  SCP --> OU2\n  SC[Service Catalog] --> Portfolio[Portfolio]\n  Portfolio --> Product1[Approved EC2]\n  Portfolio --> Product2[Approved RDS]",
    relatedQuizSlugs: ["iam-basics"],
    relatedFlashcardDecks: ["security-concepts"],
    sections: [
      {
        heading: "Tổng quan",
        paragraphs: [
          "Multi-account strategy là best practice AWS: tách workload theo môi trường (prod/dev/sandbox), team, hoặc compliance boundary. Organizations quản lý cấu trúc, SCP đặt guardrail, Control Tower tự động hóa setup, Service Catalog chuẩn hóa resource provisioning.",
        ],
      },
      {
        heading: "AWS Organizations & SCP",
        bullets: [
          "Management Account: root, không bị SCP ảnh hưởng.",
          "OU (Organization Unit): nhóm account theo logic (Prod, Dev, Security).",
          "SCP: maximum permission boundary, áp xuống OU/account. Deny list hoặc allow list strategy.",
          "Consolidated Billing: gộp usage → volume discount, Reserved Instance sharing.",
          "Tag Policies: enforce tag chuẩn cross-account.",
          "Backup Policies: centralize backup rules.",
        ],
      },
      {
        heading: "Control Tower",
        bullets: [
          "Landing Zone: multi-account setup tự động với best practices.",
          "Account Factory: tạo account mới chuẩn hóa (VPC, IAM, logging).",
          "Guardrails: Preventive (SCP) + Detective (Config Rules) + Proactive (CloudFormation hooks).",
          "Dashboard: compliance status tất cả account.",
        ],
      },
      {
        heading: "Service Catalog",
        bullets: [
          "Portfolio: tập hợp products (CloudFormation templates) được phê duyệt.",
          "Product: template chuẩn (EC2 approved config, RDS approved config).",
          "User chỉ launch từ catalog → đảm bảo compliance, không cần quyền trực tiếp lên resource.",
          "Constraint: launch constraint (role), template constraint (giới hạn parameter).",
        ],
        callout: {
          type: "tip",
          text: "Đề thi: 'cho developer tự tạo resource nhưng phải đúng chuẩn' → Service Catalog.",
        },
      },
    ],
  },
  {
    slug: "cognito-identity",
    title: "Amazon Cognito — User Pools & Identity Pools",
    topic: "Security",
    summary:
      "Cognito cung cấp authentication (User Pool) và authorization (Identity Pool). Phân biệt rõ hai thành phần và khi nào dùng.",
    tags: ["cognito", "user-pool", "identity-pool", "federation", "authentication"],
    diagram: "graph TD\n  User[User] --> UP[Cognito User Pool]\n  UP -->|JWT Token| App[Application]\n  User --> Social[Social IdP / SAML]\n  Social --> UP\n  App --> IP[Cognito Identity Pool]\n  IP -->|Temp AWS Credentials| AWS[AWS Services]\n  UP -->|Token| APIGW[API Gateway Authorizer]\n  UP -->|Token| ALB[ALB Auth]\n  IP --> S3[S3]\n  IP --> DDB[DynamoDB]",
    relatedQuizSlugs: ["security-advanced"],
    relatedFlashcardDecks: ["security-concepts"],
    sections: [
      {
        heading: "Tổng quan",
        paragraphs: [
          "Cognito có 2 thành phần chính: User Pool (quản lý user, authentication, trả JWT) và Identity Pool (đổi token thành temporary AWS credentials). Có thể dùng riêng hoặc kết hợp.",
        ],
      },
      {
        heading: "User Pool (Authentication)",
        bullets: [
          "Managed user directory: sign-up, sign-in, MFA, password policy.",
          "Federation: Google, Facebook, Apple, SAML 2.0, OIDC.",
          "Hosted UI: trang login sẵn, custom domain.",
          "Triggers: Lambda triggers cho pre/post sign-up, pre/post authentication, custom message.",
          "Output: JWT tokens (ID token, Access token, Refresh token).",
          "Tích hợp: API Gateway authorizer, ALB authentication action.",
        ],
      },
      {
        heading: "Identity Pool (Authorization)",
        bullets: [
          "Đổi token (User Pool JWT, Google, Facebook, SAML) → temporary AWS credentials (STS).",
          "Authenticated role vs Unauthenticated (guest) role.",
          "Fine-grained access: dùng policy variable ${cognito-identity.amazonaws.com:sub} để giới hạn user chỉ truy cập data của mình.",
          "Use case: mobile app cần truy cập S3, DynamoDB trực tiếp.",
        ],
      },
      {
        heading: "User Pool vs Identity Pool",
        bullets: [
          "User Pool = WHO are you? (authentication, JWT).",
          "Identity Pool = WHAT can you do on AWS? (authorization, AWS credentials).",
          "Combo phổ biến: User Pool authenticate → Identity Pool cấp AWS credentials.",
          "Chỉ cần User Pool nếu app chỉ gọi API Gateway (JWT authorizer đủ).",
        ],
        callout: {
          type: "info",
          text: "Đề thi: 'mobile app cần upload ảnh lên S3 với quyền riêng mỗi user' → Cognito User Pool + Identity Pool + S3 policy với ${cognito-identity...sub}.",
        },
      },
    ],
  },
  {
    slug: "step-functions-eventbridge",
    title: "Step Functions & EventBridge — Orchestration & Event-Driven",
    topic: "Integration",
    summary:
      "Step Functions cho workflow orchestration (state machine), EventBridge cho event-driven architecture. Hai pattern bổ sung nhau.",
    tags: ["step-functions", "eventbridge", "orchestration", "event-driven", "workflow"],
    diagram: "graph TD\n  subgraph Step Functions\n    Start[Start] --> Task1[Lambda]\n    Task1 --> Choice{Choice}\n    Choice -->|OK| Map[Map State]\n    Choice -->|Error| Catch[Catch + Retry]\n    Map --> End[End]\n  end\n  subgraph EventBridge\n    Source[Event Source] --> Bus[Event Bus]\n    Bus --> Rule1[Rule: Pattern Match]\n    Bus --> Rule2[Rule: Schedule]\n    Rule1 --> Target1[Lambda]\n    Rule1 --> Target2[SQS]\n    Rule2 --> Target3[Step Functions]\n  end",
    relatedQuizSlugs: ["serverless-lambda", "integration-events"],
    relatedFlashcardDecks: ["serverless-patterns"],
    sections: [
      {
        heading: "Tổng quan",
        paragraphs: [
          "Step Functions = orchestration (điều phối workflow phức tạp, có state). EventBridge = choreography (event-driven, loose coupling). Thường kết hợp: EventBridge trigger Step Functions workflow.",
        ],
      },
      {
        heading: "Step Functions Patterns",
        bullets: [
          "Standard workflow: tối đa 1 năm, exactly-once, trả phí theo state transition.",
          "Express workflow: tối đa 5 phút, at-least-once, trả phí theo duration.",
          "Optimized integrations: gọi trực tiếp 200+ AWS service (DynamoDB, SQS, ECS...) không cần Lambda.",
          "Map state (Distributed): xử lý hàng triệu item song song (S3 inventory, CSV).",
          "Wait for Callback (.waitForTaskToken): chờ external system hoàn thành.",
          "Saga pattern: mỗi step có compensation transaction khi fail.",
        ],
      },
      {
        heading: "EventBridge Patterns",
        bullets: [
          "Event Bus: default (AWS events), custom (app events), partner (SaaS).",
          "Rules: pattern matching trên event content (source, detail-type, detail fields).",
          "Targets: Lambda, SQS, SNS, Step Functions, API Gateway, Kinesis, ECS task...",
          "EventBridge Pipes: source → filter → enrich → target (point-to-point, no code).",
          "EventBridge Scheduler: cron/rate/one-time, thay CloudWatch Events.",
          "Archive & Replay: lưu events, replay lại cho debug/testing.",
          "Schema Registry: auto-discover event schema, generate code bindings.",
        ],
      },
      {
        heading: "Khi nào chọn gì",
        bullets: [
          "Workflow có nhiều bước tuần tự, branching, retry → Step Functions.",
          "Event routing từ nhiều source tới nhiều target → EventBridge.",
          "Cron job / scheduled task → EventBridge Scheduler.",
          "Point-to-point transform → EventBridge Pipes.",
          "Long-running approval workflow → Step Functions + .waitForTaskToken.",
        ],
        callout: {
          type: "tip",
          text: "Combo mạnh: EventBridge rule trigger Step Functions workflow → event-driven orchestration.",
        },
      },
    ],
  },
  {
    slug: "kinesis-streaming",
    title: "Kinesis — Data Streams, Firehose, Analytics & Video Streams",
    topic: "Integration",
    summary:
      "Kinesis family xử lý streaming data real-time. Data Streams cho custom processing, Firehose cho delivery, Analytics cho SQL/Flink trên stream.",
    tags: ["kinesis", "data-streams", "firehose", "analytics", "streaming", "video-streams"],
    diagram: "graph LR\n  IoT[IoT Devices] --> KDS[Data Streams]\n  App[Application] --> KDS\n  CWL[CloudWatch Logs] --> KDS\n  KDS --> Consumer1[Lambda]\n  KDS --> Consumer2[KCL App]\n  KDS --> KDA[Analytics / Flink]\n  KDS --> KDF[Firehose]\n  KDF --> S3[S3]\n  KDF --> Redshift\n  KDF --> OpenSearch\n  KDF --> Splunk\n  KDA --> Output[Output Stream]\n  Video[Camera] --> KVS[Video Streams]\n  KVS --> Rekognition",
    relatedQuizSlugs: ["integration-events", "analytics-data"],
    relatedFlashcardDecks: ["analytics-services"],
    sections: [
      {
        heading: "Tổng quan",
        paragraphs: [
          "Kinesis là platform streaming data của AWS. 4 service: Data Streams (ingest + process), Firehose (delivery), Data Analytics / Managed Flink (SQL/Flink trên stream), Video Streams (video real-time).",
        ],
      },
      {
        heading: "Kinesis Data Streams",
        bullets: [
          "Shard-based: mỗi shard 1 MB/s in, 2 MB/s out, 1000 records/s in.",
          "On-demand mode: tự scale shard, không cần capacity planning.",
          "Retention: 24h mặc định, tối đa 365 ngày.",
          "Enhanced Fan-Out: mỗi consumer có 2 MB/s riêng (push via HTTP/2).",
          "KPL (Kinesis Producer Library): batching, aggregation, retry.",
          "KCL (Kinesis Client Library): checkpoint, shard balancing, exactly-once processing.",
        ],
      },
      {
        heading: "Kinesis Data Firehose",
        bullets: [
          "Fully managed delivery: buffer (1 MB hoặc 60s) → target.",
          "Targets: S3, Redshift (qua S3 COPY), OpenSearch, Splunk, HTTP endpoint, 3rd party.",
          "Transform: Lambda function inline, convert JSON → Parquet/ORC.",
          "Không lưu data → không replay. Near real-time (không phải real-time).",
          "Compression: GZIP, Snappy, Zip cho S3 delivery.",
        ],
      },
      {
        heading: "Analytics & Video Streams",
        bullets: [
          "Managed Service for Apache Flink (trước là Kinesis Data Analytics): chạy Flink job trên stream.",
          "Input: Kinesis Data Streams, MSK (Kafka). Output: stream, Firehose, Lambda.",
          "Video Streams: ingest video từ camera, xử lý với Rekognition, SageMaker.",
          "Use case video: smart home, industrial monitoring, traffic analysis.",
        ],
      },
      {
        heading: "Kinesis vs SQS vs MSK",
        bullets: [
          "Kinesis: ordered per shard, multiple consumers, replay, real-time.",
          "SQS: queue, 1 consumer group, delete after consume, no replay.",
          "MSK (Managed Kafka): open-source compatible, topic-based, consumer groups, replay.",
        ],
        callout: {
          type: "info",
          text: "Đề thi: 'real-time analytics trên clickstream' → Kinesis Data Streams + Flink. 'Deliver logs to S3' → Firehose.",
        },
      },
    ],
  },
  {
    slug: "data-analytics",
    title: "Data Analytics — Athena, Glue, EMR, Redshift, QuickSight, Lake Formation",
    topic: "Integration",
    summary:
      "Hệ sinh thái analytics AWS: query ad-hoc (Athena), ETL (Glue), big data (EMR), data warehouse (Redshift), BI (QuickSight), governance (Lake Formation).",
    tags: ["athena", "glue", "emr", "redshift", "quicksight", "lake-formation", "analytics"],
    diagram: "graph TD\n  S3[S3 Data Lake] --> Athena[Athena SQL]\n  S3 --> Glue[Glue ETL]\n  Glue --> Catalog[Glue Data Catalog]\n  Catalog --> Athena\n  Catalog --> Redshift[Redshift Spectrum]\n  S3 --> EMR[EMR Spark/Hive]\n  Glue --> Redshift2[Redshift Load]\n  Redshift2 --> QS[QuickSight BI]\n  Athena --> QS\n  LF[Lake Formation] --> S3\n  LF --> Catalog",
    relatedQuizSlugs: ["analytics-data"],
    relatedFlashcardDecks: ["analytics-services"],
    sections: [
      {
        heading: "Tổng quan",
        paragraphs: [
          "AWS cung cấp bộ analytics đầy đủ: từ ingest (Kinesis, Glue) → store (S3 data lake) → catalog (Glue Data Catalog) → query (Athena, Redshift) → visualize (QuickSight). Lake Formation quản lý quyền truy cập data lake.",
        ],
      },
      {
        heading: "Amazon Athena",
        bullets: [
          "Serverless SQL query trực tiếp trên S3 (Presto/Trino engine).",
          "Pay per query: $5/TB scanned. Tiết kiệm bằng columnar format (Parquet/ORC) + partition.",
          "Federated query: query RDS, DynamoDB, Redshift, on-prem qua connector Lambda.",
          "Tích hợp Glue Data Catalog làm metastore.",
          "Use case: ad-hoc query, log analysis, CloudTrail analysis.",
        ],
      },
      {
        heading: "AWS Glue",
        bullets: [
          "Serverless ETL: extract, transform, load data.",
          "Glue Data Catalog: central metadata repository (database, table, schema).",
          "Glue Crawler: tự discover schema từ S3, RDS, DynamoDB.",
          "Glue Job: Spark-based ETL, hỗ trợ Python/Scala.",
          "Glue Studio: visual ETL editor.",
          "Glue DataBrew: visual data preparation (clean, normalize).",
        ],
      },
      {
        heading: "Redshift & EMR",
        bullets: [
          "Redshift: columnar data warehouse, MPP (Massively Parallel Processing).",
          "Redshift Serverless: auto-scale, pay per use.",
          "Redshift Spectrum: query S3 data trực tiếp từ Redshift (extend warehouse tới data lake).",
          "EMR: managed Hadoop/Spark/Hive/Presto cluster.",
          "EMR on EKS: chạy Spark trên Kubernetes.",
          "EMR Serverless: không quản cluster.",
        ],
      },
      {
        heading: "QuickSight & Lake Formation",
        bullets: [
          "QuickSight: serverless BI, SPICE in-memory engine, ML insights.",
          "Embed dashboard vào app, row-level security.",
          "Lake Formation: quản lý data lake permissions (column/row/cell level).",
          "Lake Formation thay thế complex S3/IAM policies bằng grant-based model.",
          "Blueprint: tự động ingest data từ RDS/on-prem vào data lake.",
        ],
        callout: {
          type: "tip",
          text: "Đề thi: 'query S3 logs không cần server' → Athena. 'Data warehouse PB-scale' → Redshift. 'ETL serverless' → Glue.",
        },
      },
    ],
  },
  {
    slug: "migration-services-deep",
    title: "Migration Services — DMS, SCT, Snow Family, DataSync, MGN, Transfer Family",
    topic: "Migration & DR",
    summary:
      "Chi tiết các công cụ migration: DMS cho database, Snow Family cho offline transfer, DataSync cho online, MGN cho lift-and-shift server, Transfer Family cho SFTP.",
    tags: ["dms", "sct", "snowball", "datasync", "mgn", "transfer-family", "migration"],
    diagram: "graph TD\n  OnPrem[On-Premises] --> DMS[DMS]\n  OnPrem --> SCT[SCT Schema Convert]\n  OnPrem --> Snow[Snow Family]\n  OnPrem --> DS[DataSync Agent]\n  OnPrem --> MGN[MGN Agent]\n  OnPrem --> TF[Transfer Family SFTP]\n  DMS --> RDS[RDS/Aurora]\n  DMS --> DDB[DynamoDB]\n  SCT --> DMS\n  Snow --> S3[S3]\n  DS --> S3\n  DS --> EFS[EFS]\n  DS --> FSx[FSx]\n  MGN --> EC2[EC2]\n  TF --> S3",
    relatedQuizSlugs: ["migration-dr"],
    relatedFlashcardDecks: ["migration-tools"],
    sections: [
      {
        heading: "Tổng quan",
        paragraphs: [
          "AWS cung cấp nhiều công cụ migration tùy theo loại workload: database (DMS/SCT), data transfer (Snow/DataSync/Transfer Family), server (MGN). Chọn đúng tool dựa trên kích thước data, bandwidth, và loại workload.",
        ],
      },
      {
        heading: "AWS DMS & SCT",
        bullets: [
          "DMS (Database Migration Service): migrate database với minimal downtime.",
          "Homogeneous: same engine (MySQL → MySQL). Không cần SCT.",
          "Heterogeneous: khác engine (Oracle → PostgreSQL). Cần SCT convert schema trước.",
          "CDC (Change Data Capture): continuous replication sau initial load.",
          "DMS Serverless: auto-scale capacity.",
          "Targets: RDS, Aurora, Redshift, DynamoDB, S3, OpenSearch.",
        ],
      },
      {
        heading: "Snow Family",
        bullets: [
          "Snowcone: 8-14 TB, nhỏ gọn, edge computing + DataSync agent.",
          "Snowball Edge Storage Optimized: 80 TB, có compute (EC2, Lambda).",
          "Snowball Edge Compute Optimized: 42 TB + GPU, cho ML/video ở edge.",
          "Snowmobile: container truck, tới 100 PB. Cho exabyte-scale.",
          "Quy trình: order → ship → load data → ship back → upload S3.",
          "OpsHub: GUI quản lý Snow devices.",
        ],
      },
      {
        heading: "DataSync, MGN & Transfer Family",
        bullets: [
          "DataSync: online transfer, agent on-prem, NFS/SMB/HDFS/S3/EFS/FSx.",
          "DataSync: bandwidth throttling, scheduling, integrity verification.",
          "MGN (Application Migration Service): lift-and-shift, continuous replication → cutover.",
          "MGN thay thế SMS (Server Migration Service) cũ.",
          "Transfer Family: managed SFTP/FTPS/FTP/AS2 → S3 hoặc EFS.",
          "Storage Gateway: hybrid storage (File/Volume/Tape) với local cache.",
        ],
        callout: {
          type: "tip",
          text: "Chọn theo bandwidth: Internet nhanh → DataSync. Bandwidth hẹp + data lớn → Snowball. Database → DMS. Server → MGN.",
        },
      },
    ],
  },
  {
    slug: "security-services",
    title: "Security Services — WAF, Shield, GuardDuty, Macie, Inspector, Security Hub",
    topic: "Security",
    summary:
      "Bộ security services AWS: WAF chặn web attack, Shield chống DDoS, GuardDuty phát hiện threat, Macie bảo vệ data, Inspector scan vulnerability, Security Hub tổng hợp.",
    tags: ["waf", "shield", "guardduty", "macie", "inspector", "security-hub"],
    diagram: "graph TD\n  Internet[Internet Traffic] --> WAF[AWS WAF]\n  WAF --> CF[CloudFront]\n  WAF --> ALB[ALB]\n  WAF --> APIGW[API Gateway]\n  Shield[Shield Advanced] --> CF\n  Shield --> ALB\n  VPC[VPC Flow Logs] --> GD[GuardDuty]\n  CT[CloudTrail] --> GD\n  DNS[DNS Logs] --> GD\n  S3[S3 Buckets] --> Macie[Macie]\n  EC2[EC2/ECR] --> Inspector[Inspector]\n  GD --> SH[Security Hub]\n  Macie --> SH\n  Inspector --> SH\n  SH --> EventBridge[EventBridge → Auto Remediate]",
    relatedQuizSlugs: ["security-advanced"],
    relatedFlashcardDecks: ["security-concepts"],
    sections: [
      {
        heading: "Tổng quan",
        paragraphs: [
          "AWS cung cấp nhiều lớp bảo mật: WAF (web application firewall), Shield (DDoS protection), GuardDuty (threat detection), Macie (data protection), Inspector (vulnerability scanning), Security Hub (central dashboard).",
        ],
      },
      {
        heading: "AWS WAF & Shield",
        bullets: [
          "WAF: Layer 7 firewall, attach vào CloudFront, ALB, API Gateway, AppSync.",
          "WAF Rules: IP match, geo match, rate-based, SQL injection, XSS, regex pattern.",
          "Managed Rule Groups: AWS managed (Core Rule Set, Bot Control) + Marketplace.",
          "Shield Standard: miễn phí, chống DDoS Layer 3/4 cơ bản.",
          "Shield Advanced: $3000/tháng, DDoS Response Team (DRT), cost protection, advanced metrics.",
          "Shield Advanced + WAF: auto-create WAF rules khi phát hiện DDoS Layer 7.",
        ],
      },
      {
        heading: "GuardDuty & Macie",
        bullets: [
          "GuardDuty: ML-based threat detection, phân tích VPC Flow Logs, CloudTrail, DNS logs, EKS audit.",
          "Findings: Recon, UnauthorizedAccess, CryptoCurrency mining, Trojan...",
          "GuardDuty → EventBridge → Lambda auto-remediate (block IP, isolate instance).",
          "Macie: ML phát hiện sensitive data (PII, credit card, API keys) trong S3.",
          "Macie: sensitive data discovery job, automated scanning.",
        ],
      },
      {
        heading: "Inspector & Security Hub",
        bullets: [
          "Inspector: automated vulnerability scanning cho EC2 (OS CVE), ECR images, Lambda functions.",
          "Inspector v2: agentless (SSM agent), continuous scanning, risk score.",
          "Security Hub: aggregator findings từ GuardDuty, Inspector, Macie, Firewall Manager, 3rd party.",
          "Security Hub: compliance checks (CIS Benchmark, PCI-DSS, AWS Foundational).",
          "Security Hub → EventBridge → auto-remediate.",
        ],
        callout: {
          type: "warning",
          text: "Đề thi: 'phát hiện crypto mining trên EC2' → GuardDuty. 'Tìm PII trong S3' → Macie. 'Scan CVE trên EC2' → Inspector.",
        },
      },
    ],
  },
  {
    slug: "s3-advanced",
    title: "S3 Advanced — Event Notifications, Access Points, Object Lambda, S3 Select",
    topic: "Storage",
    summary:
      "Tính năng nâng cao S3: event notifications trigger workflow, Access Points đơn giản hóa access, Object Lambda transform data on-the-fly, S3 Select query in-place, Batch Operations.",
    tags: ["s3", "event-notification", "access-point", "object-lambda", "s3-select", "batch-operations"],
    diagram: "graph TD\n  S3[S3 Bucket] --> EN[Event Notifications]\n  EN --> Lambda[Lambda]\n  EN --> SQS[SQS]\n  EN --> SNS[SNS]\n  EN --> EB[EventBridge]\n  S3 --> AP1[Access Point App-A]\n  S3 --> AP2[Access Point App-B]\n  S3 --> OL[Object Lambda AP]\n  OL --> Lambda2[Lambda Transform]\n  Lambda2 --> Client[Client]\n  S3 --> Select[S3 Select]\n  S3 --> Batch[Batch Operations]",
    relatedQuizSlugs: ["s3-storage"],
    relatedFlashcardDecks: ["core-numbers"],
    sections: [
      {
        heading: "Tổng quan",
        paragraphs: [
          "S3 không chỉ là object storage. Các tính năng nâng cao biến S3 thành nền tảng cho event-driven architecture, data processing, và access management phức tạp.",
        ],
      },
      {
        heading: "Event Notifications",
        bullets: [
          "Trigger khi: s3:ObjectCreated, s3:ObjectRemoved, s3:ObjectRestore, s3:Replication...",
          "Targets: Lambda, SQS, SNS, EventBridge.",
          "EventBridge integration: advanced filtering, multiple targets, archive & replay.",
          "Filter: prefix + suffix (vd: images/*.jpg).",
          "Use case: thumbnail generation, virus scan, ETL trigger.",
        ],
      },
      {
        heading: "Access Points & Object Lambda",
        bullets: [
          "Access Point: named endpoint với policy riêng, đơn giản hóa shared bucket.",
          "Mỗi Access Point có DNS name, policy, VPC restriction riêng.",
          "Multi-Region Access Points: single endpoint, auto-route tới nearest region.",
          "Object Lambda Access Point: chèn Lambda transform khi GET object.",
          "Use case Object Lambda: redact PII, resize image, convert format on-the-fly.",
        ],
      },
      {
        heading: "S3 Select & Batch Operations",
        bullets: [
          "S3 Select: SQL query trên single object (CSV, JSON, Parquet). Giảm data transfer.",
          "Glacier Select: query trực tiếp trên archived data.",
          "Batch Operations: thực hiện action trên hàng tỷ objects (copy, tag, restore, invoke Lambda).",
          "Batch Operations + S3 Inventory: list objects → create job → execute.",
          "Use case Batch: migrate storage class, add encryption, copy cross-account.",
        ],
        callout: {
          type: "tip",
          text: "Đề thi: 'query CSV trên S3 không cần server' → S3 Select (single file) hoặc Athena (nhiều files). 'Transform data khi download' → Object Lambda.",
        },
      },
    ],
  },
  {
    slug: "caching-strategies",
    title: "Caching Strategies — ElastiCache, DAX, CloudFront Caching",
    topic: "Database",
    summary:
      "Chiến lược caching: ElastiCache Redis vs Memcached cho application cache, DAX cho DynamoDB, CloudFront cho edge caching. Hiểu cache patterns và invalidation.",
    tags: ["elasticache", "redis", "memcached", "dax", "cloudfront", "caching"],
    diagram: "graph TD\n  Client --> CF[CloudFront Edge Cache]\n  CF --> ALB[ALB]\n  ALB --> App[Application]\n  App --> EC[ElastiCache Redis]\n  EC -->|Cache Miss| RDS[RDS/Aurora]\n  App2[DynamoDB App] --> DAX[DAX]\n  DAX -->|Cache Miss| DDB[DynamoDB]\n  subgraph Patterns\n    LA[Lazy Loading]\n    WT[Write-Through]\n    TTL[TTL Expiry]\n  end",
    relatedQuizSlugs: ["caching-performance", "database-ha"],
    relatedFlashcardDecks: ["caching-strategies"],
    sections: [
      {
        heading: "Tổng quan",
        paragraphs: [
          "Caching giảm latency và load cho database/origin. AWS cung cấp nhiều lớp cache: edge (CloudFront), application (ElastiCache), database-specific (DAX). Chọn đúng layer và pattern là key.",
        ],
      },
      {
        heading: "ElastiCache Redis vs Memcached",
        bullets: [
          "Redis: data structures, persistence, replication, Multi-AZ, pub/sub, Lua scripting, cluster mode.",
          "Memcached: simple key-value, multi-threaded, no persistence, no replication.",
          "Redis Cluster Mode: sharding data across nodes, scale write + read.",
          "Redis Global Datastore: cross-region replication cho DR.",
          "99% trường hợp: chọn Redis. Memcached chỉ khi cần simple ephemeral cache.",
        ],
      },
      {
        heading: "Cache Patterns",
        bullets: [
          "Lazy Loading (Cache-Aside): read miss → query DB → write cache. Stale data possible.",
          "Write-Through: write DB + write cache đồng thời. Always fresh, write penalty.",
          "Write-Behind: write cache → async write DB. Fast write, risk data loss.",
          "TTL: set expiration, balance freshness vs hit rate.",
          "Cache Invalidation: application-level delete/update cache khi data thay đổi.",
        ],
      },
      {
        heading: "DAX & CloudFront Caching",
        bullets: [
          "DAX: in-memory cache cho DynamoDB, microsecond latency, API-compatible (drop-in).",
          "DAX cluster: primary + read replicas, Multi-AZ.",
          "DAX vs ElastiCache: DAX chỉ cho DynamoDB, ElastiCache cho mọi DB.",
          "CloudFront: edge cache cho HTTP content, TTL-based, cache key (headers, cookies, query strings).",
          "CloudFront invalidation: tạo invalidation request hoặc dùng versioned URLs.",
        ],
        callout: {
          type: "info",
          text: "Đề thi: 'giảm DynamoDB read latency xuống microsecond' → DAX. 'Cache cho RDS' → ElastiCache Redis. 'Cache static content globally' → CloudFront.",
        },
      },
    ],
  },
  {
    slug: "hybrid-connectivity",
    title: "Hybrid Connectivity — Direct Connect, VPN, Transit Gateway Patterns",
    topic: "Networking",
    summary:
      "Kết nối on-premises với AWS: Direct Connect (dedicated line), Site-to-Site VPN (encrypted over internet), Client VPN, Transit Gateway patterns cho multi-VPC/multi-account.",
    tags: ["direct-connect", "vpn", "transit-gateway", "hybrid", "client-vpn"],
    diagram: "graph TD\n  OnPrem[On-Premises DC] --> DX[Direct Connect]\n  OnPrem --> VPN[Site-to-Site VPN]\n  DX --> DXG[DX Gateway]\n  VPN --> VGW[Virtual Private GW]\n  VPN --> TGW[Transit Gateway]\n  DXG --> TGW\n  TGW --> VPC1[VPC Prod]\n  TGW --> VPC2[VPC Dev]\n  TGW --> VPC3[VPC Shared]\n  User[Remote User] --> CVPN[Client VPN]\n  CVPN --> VPC1",
    relatedQuizSlugs: ["vpc-networking"],
    relatedFlashcardDecks: ["hybrid-connectivity"],
    sections: [
      {
        heading: "Tổng quan",
        paragraphs: [
          "Hybrid connectivity kết nối on-premises với AWS. Direct Connect cho dedicated bandwidth, VPN cho encrypted over internet, Transit Gateway làm hub kết nối nhiều VPC và on-prem. Best practice: DX primary + VPN backup.",
        ],
      },
      {
        heading: "Direct Connect (DX)",
        bullets: [
          "Dedicated connection: 1, 10, 100 Gbps tại DX location.",
          "Hosted connection: 50 Mbps – 10 Gbps qua partner.",
          "Private VIF: truy cập VPC qua private IP.",
          "Public VIF: truy cập AWS public services (S3, DynamoDB) qua DX.",
          "Transit VIF: kết nối DX Gateway → Transit Gateway.",
          "DX Gateway: kết nối 1 DX tới nhiều VPC ở nhiều region.",
          "KHÔNG mã hóa mặc định → thêm VPN over DX hoặc MACsec cho compliance.",
          "Lead time: vài tuần đến vài tháng để setup.",
        ],
      },
      {
        heading: "Site-to-Site VPN & Client VPN",
        bullets: [
          "Site-to-Site VPN: IPsec tunnel qua Internet, setup nhanh (phút).",
          "VPN CloudHub: nhiều site kết nối qua VGW (hub-and-spoke over VPN).",
          "Accelerated VPN: dùng Global Accelerator edge → giảm latency.",
          "Client VPN: OpenVPN-based, cho remote users truy cập VPC.",
          "Client VPN: AD/SAML authentication, split-tunnel support.",
        ],
      },
      {
        heading: "Transit Gateway Patterns",
        bullets: [
          "Hub-and-spoke: TGW là central hub, tất cả VPC/VPN/DX attach vào.",
          "Shared Services: VPC shared (DNS, AD, tools) reachable từ mọi VPC.",
          "Isolated: tách route table cho Prod vs Dev, chỉ share qua Shared Services.",
          "Transit Gateway peering: cross-region TGW kết nối.",
          "Transit Gateway Connect: GRE tunnel + BGP cho SD-WAN integration.",
          "Multicast: TGW hỗ trợ multicast domain.",
        ],
        callout: {
          type: "warning",
          text: "Đề thi: 'kết nối 50 VPC + on-prem' → Transit Gateway (không dùng VPC Peering vì N*(N-1)/2 connections). 'Dedicated low-latency' → Direct Connect. 'Nhanh, encrypted' → VPN.",
        },
      },
    ],
  },
  {
    slug: "dr-strategies-deep",
    title: "DR Strategies — RPO/RTO, Backup & Restore, Pilot Light, Warm Standby, Multi-Site",
    topic: "Migration & DR",
    summary:
      "Chi tiết 4 chiến lược DR: từ rẻ nhất (Backup & Restore) đến nhanh nhất (Multi-Site Active-Active). Hiểu RPO/RTO trade-off và công cụ AWS hỗ trợ.",
    tags: ["dr", "rpo", "rto", "backup", "pilot-light", "warm-standby", "multi-site", "disaster-recovery"],
    diagram: "graph TD\n  subgraph Strategies\n    BR[Backup & Restore] -->|RPO: Hours, RTO: Hours| Cost1[$ Lowest]\n    PL[Pilot Light] -->|RPO: Minutes, RTO: 10min-Hours| Cost2[$$ Low]\n    WS[Warm Standby] -->|RPO: Seconds, RTO: Minutes| Cost3[$$$ Medium]\n    MS[Multi-Site Active] -->|RPO: ~0, RTO: ~0| Cost4[$$$$ Highest]\n  end\n  subgraph AWS Tools\n    Backup[AWS Backup]\n    DRS[Elastic DR]\n    R53[Route 53 ARC]\n    Aurora[Aurora Global DB]\n    DDB[DynamoDB Global Tables]\n    CRR[S3 Cross-Region Replication]\n  end",
    relatedQuizSlugs: ["migration-dr", "high-availability"],
    relatedFlashcardDecks: ["migration-tools"],
    sections: [
      {
        heading: "Tổng quan",
        paragraphs: [
          "RPO (Recovery Point Objective): bao nhiêu data có thể mất (thời gian từ backup cuối). RTO (Recovery Time Objective): bao lâu để hệ thống hoạt động lại. Trade-off: RPO/RTO thấp = chi phí cao.",
        ],
      },
      {
        heading: "Backup & Restore",
        bullets: [
          "Backup data sang region khác (S3 CRR, EBS snapshot copy, RDS snapshot copy).",
          "Khi disaster: restore từ backup, provision infrastructure.",
          "RPO: giờ (tùy backup frequency). RTO: giờ (provision + restore).",
          "Chi phí thấp nhất: chỉ trả storage cho backup.",
          "AWS Backup: central management, cross-region/cross-account, retention policies.",
        ],
      },
      {
        heading: "Pilot Light",
        bullets: [
          "Core infrastructure chạy sẵn ở DR region (DB replica, minimal config).",
          "Khi disaster: scale up compute, update DNS.",
          "RPO: phút (continuous replication). RTO: 10 phút – giờ (scale up time).",
          "Ví dụ: Aurora cross-region replica + AMI sẵn + Route 53 failover.",
        ],
      },
      {
        heading: "Warm Standby",
        bullets: [
          "Bản đầy đủ nhưng scaled-down chạy ở DR region.",
          "Khi disaster: scale up tới production size, switch traffic.",
          "RPO: giây (continuous replication). RTO: phút.",
          "Ví dụ: ASG min=1 ở DR, Aurora Global DB, Route 53 weighted/failover.",
        ],
      },
      {
        heading: "Multi-Site Active-Active",
        bullets: [
          "Cả 2+ region phục vụ traffic đồng thời.",
          "RPO: gần 0. RTO: gần 0 (chỉ cần DNS failover).",
          "Đắt nhất, phức tạp nhất (data consistency, conflict resolution).",
          "Công cụ: DynamoDB Global Tables, Aurora Global DB, S3 CRR, Route 53 latency-based.",
          "Route 53 Application Recovery Controller: readiness check + routing control.",
        ],
        callout: {
          type: "tip",
          text: "Đề thi: 'RTO < 1 phút, RPO gần 0' → Multi-Site hoặc Warm Standby. 'Chi phí thấp nhất cho DR' → Backup & Restore. 'Core DB sẵn sàng, scale khi cần' → Pilot Light.",
        },
      },
    ],
  },
  /* ═══════════════════════════════════════════════
   * Storage Gateway — hybrid cloud storage
   * ═══════════════════════════════════════════════ */
  {
    slug: "storage-gateway",
    title: "AWS Storage Gateway — Hybrid Cloud Storage",
    topic: "Storage",
    summary:
      "Storage Gateway cung cấp on-premises access tới virtually unlimited cloud storage qua 3 interface: File, Volume, Tape.",
    tags: ["storage-gateway", "hybrid", "file-gateway", "volume-gateway", "tape-gateway"],
    sections: [
      {
        heading: "3 loại gateway",
        bullets: [
          "File Gateway: NFS/SMB interface → objects lưu S3. Local cache cho low-latency access. Tích hợp AD cho SMB.",
          "Volume Gateway — Cached Volumes: primary data ở S3, cache local cho frequently accessed data. iSCSI interface.",
          "Volume Gateway — Stored Volumes: primary data local, async backup lên S3 dưới dạng EBS snapshots.",
          "Tape Gateway (VTL): virtual tape library → S3, archive sang Glacier Flexible/Deep Archive. Thay thế physical tape backup.",
        ],
      },
      {
        heading: "Triển khai",
        bullets: [
          "Chạy dưới dạng VM (VMware, Hyper-V, KVM) hoặc hardware appliance từ AWS.",
          "Kết nối qua Internet hoặc Direct Connect.",
          "Có thể kết hợp với DataSync: DataSync migrate bulk data, File Gateway duy trì ongoing access.",
        ],
      },
      {
        heading: "Exam tips",
        bullets: [
          "On-prem app cần NFS/SMB access tới S3 → File Gateway.",
          "On-prem backup cần iSCSI + EBS snapshot → Volume Gateway.",
          "Thay thế tape backup → Tape Gateway.",
          "Chuyển data từ Storage Gateway sang Glacier: Tape Gateway archive trực tiếp, File Gateway dùng S3 Lifecycle rule.",
        ],
        callout: {
          type: "info",
          text: "Storage Gateway ≠ DataSync. Gateway = ongoing hybrid access. DataSync = transfer/sync nhanh. Thường dùng cả hai.",
        },
      },
    ],
  },
];

const NOTE_DOMAINS: Record<string, ExamDomain[]> = {
  "well-architected-framework": [1, 2, 3, 4],
  "global-infrastructure": [2, 3],
  "ec2-essentials": [3, 4],
  "auto-scaling-elb": [2, 3],
  "lambda-serverless": [2, 3, 4],
  "containers-ecs-eks-fargate": [3, 4],
  "s3-deep-dive": [1, 2, 4],
  "ebs-efs-fsx": [2, 3, 4],
  "vpc-deep-dive": [1, 2],
  "dns-cdn-edge": [2, 3],
  "iam-identity": [1],
  "encryption-kms": [1],
  "rds-aurora": [2, 3, 4],
  dynamodb: [2, 3],
  "elasticache-memorydb": [3],
  "messaging-sqs-sns-eventbridge": [2, 3],
  "streaming-kinesis": [2, 3],
  "step-functions-orchestration": [2, 3],
  observability: [1, 2],
  "dr-strategies": [2, 4],
  "migration-services": [2, 4],
  "cost-optimization": [4],
  "organizations-control-tower": [1, 4],
  "cloudfront-deep-dive": [1, 3],
  "aurora-internals": [2, 3],
  "route53-resolver-hybrid-dns": [1, 2],
  "kms-advanced": [1],
  "vpc-routing-edge-cases": [1, 2],
  "asg-advanced": [2, 3],
  "encryption-in-transit-patterns": [1],
  "cloudwatch-observability": [2, 3],
  "cloudtrail-config": [1, 2],
  "organizations-governance": [1, 4],
  "cognito-identity": [1],
  "step-functions-eventbridge": [2, 3],
  "kinesis-streaming": [2, 3],
  "data-analytics": [3, 4],
  "migration-services-deep": [2, 4],
  "security-services": [1],
  "s3-advanced": [1, 2, 3],
  "caching-strategies": [3, 4],
  "hybrid-connectivity": [1, 2],
  "dr-strategies-deep": [2, 4],
  "storage-gateway": [2, 3, 4],
};

for (const n of notes) {
  n.domains = NOTE_DOMAINS[n.slug] ?? [];
}

export function getNoteText(note: Note): string {
  const parts: string[] = [note.summary];
  for (const s of note.sections) {
    parts.push(s.heading);
    if (s.paragraphs) parts.push(...s.paragraphs);
    if (s.bullets) parts.push(...s.bullets);
    if (s.callout) parts.push(s.callout.text);
    if (s.code) parts.push(s.code.code);
  }
  return parts.join(" ");
}

export function estimateReadingMinutes(note: Note): number {
  const words = getNoteText(note).split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}

export function notesByDomain(d: ExamDomain): Note[] {
  return notes.filter((n) => n.domains?.includes(d));
}
