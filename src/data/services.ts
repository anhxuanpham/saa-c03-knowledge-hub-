export interface AwsService {
  name: string;
  short: string;
  category:
    | "Compute"
    | "Storage"
    | "Database"
    | "Networking"
    | "Security"
    | "Integration"
    | "Analytics"
    | "Management"
    | "Migration"
    | "ML"
    | "Developer";
  oneLiner: string;
  whenToUse?: string;
  exam?: string;
  diagram?: string;
}

export const awsServices: AwsService[] = [
  // Compute
  { name: "EC2", short: "Elastic Compute Cloud", category: "Compute", oneLiner: "Máy ảo IaaS, tuỳ biến OS/CPU/RAM.", whenToUse: "Cần control OS, license BYOL, hoặc workload đặc biệt.", exam: "Phân biệt On-Demand/Reserved/Savings Plans/Spot/Dedicated Host.", diagram: `flowchart LR
  A[Pending] --> B[Running]
  B --> C[Stopping]
  C --> D[Stopped]
  D --> B
  B --> E[Shutting Down]
  E --> F[Terminated]
  D --> E
  subgraph Pricing
    G[On-Demand]
    H[Reserved 1-3yr]
    I[Spot up to 90%]
    J[Savings Plans]
    K[Dedicated Host]
  end` },
  { name: "ECS", short: "Elastic Container Service", category: "Compute", oneLiner: "Orchestrator container AWS-native.", whenToUse: "Container app không muốn K8s complexity.", exam: "ECS on EC2 vs Fargate; task role vs execution role.", diagram: `flowchart TD
  A[ECS Cluster] --> B[Service]
  B --> C[Task Definition]
  C --> D{Launch Type}
  D --> E[EC2 Instances]
  D --> F[Fargate Serverless]
  C --> G[Task Role]
  C --> H[Execution Role]
  B --> I[ALB Target Group]` },
  { name: "EKS", short: "Elastic Kubernetes Service", category: "Compute", oneLiner: "Managed Kubernetes control plane.", whenToUse: "Team đã có toolchain K8s, multi-cloud portable.", exam: "EKS on EC2 vs EKS on Fargate; control plane cost $0.10/h.", diagram: `flowchart TD
  A[EKS Control Plane] --> B[Node Group EC2]
  A --> C[Fargate Profile]
  B --> D[Pod]
  C --> E[Pod]
  D --> F[Service]
  E --> F
  F --> G[ALB Ingress]` },
  { name: "Fargate", short: "Serverless container", category: "Compute", oneLiner: "Chạy container không cần quản server.", whenToUse: "Utilisation biến động, muốn billing per use.", exam: "Billing vCPU-sec + GB-sec.", diagram: `flowchart LR
  A[ECS or EKS] --> B[Fargate]
  B --> C[Task vCPU + Memory]
  C --> D[ENI in VPC Subnet]
  D --> E[Internet via NAT GW]
  D --> F[Private Resources]` },
  { name: "Lambda", short: "Serverless function", category: "Compute", oneLiner: "Chạy code theo sự kiện, ms billing.", whenToUse: "Event-driven, <15 phút, spiky.", exam: "15 phút, 10 GB RAM, 10 GB image; 1000 concurrent default; 6 MB sync payload.", diagram: `flowchart LR
  A[API Gateway] --> D[Lambda Function]
  B[S3 Event] --> D
  C[SQS Queue] --> D
  E[EventBridge] --> D
  D --> F[DynamoDB]
  D --> G[S3 Bucket]
  D --> H[SNS Topic]` },
  { name: "Elastic Beanstalk", short: "PaaS", category: "Compute", oneLiner: "Deploy app web với config tự động (EC2/ALB/ASG).", whenToUse: "Dev team không muốn quản infrastructure.", exam: "Ít khi hỏi sâu nhưng biết là PaaS.", diagram: `flowchart LR
  Dev((Developer)) -->|Upload Code| EB[Elastic Beanstalk]
  EB -->|Provisions| ALB[ALB]
  EB -->|Provisions| ASG[Auto Scaling Group]
  EB -->|Provisions| EC2[EC2 Instances]
  EB -->|Provisions| RDS[(RDS Optional)]
  ALB --> EC2
  ASG --- EC2
  EB -->|Monitoring| CW[CloudWatch]
  EB -->|Logs| S3[(S3 Logs)]` },
  { name: "Batch", short: "AWS Batch", category: "Compute", oneLiner: "Orchestrate batch job trên EC2/Fargate/Spot.", whenToUse: "Scientific compute, image rendering, ML offline.", diagram: `flowchart LR
  User((User)) -->|Submit Job| BQ[Batch Job Queue]
  BQ --> CE{Compute Environment}
  CE -->|Managed| EC2[EC2 Spot/On-Demand]
  CE -->|Serverless| Fargate[Fargate]
  EC2 --> Job[Job Definition Container]
  Fargate --> Job
  Job -->|Output| S3[(S3 Results)]
  Job -->|Logs| CW[CloudWatch Logs]` },
  { name: "Outposts", short: "AWS on-prem", category: "Compute", oneLiner: "Rack AWS hardware đặt tại on-prem.", whenToUse: "Latency cực thấp tới hệ thống on-prem hoặc compliance data residency.", diagram: `flowchart LR
  subgraph OnPrem["On-Premises Data Center"]
    Outpost[AWS Outposts Rack]
    EC2[EC2 Local]
    EBS[(EBS Local)]
    S3Out[(S3 on Outposts)]
    Outpost --- EC2
    Outpost --- EBS
    Outpost --- S3Out
  end
  Outpost -->|Service Link| AWSRegion[AWS Region]
  AWSRegion --> IAM[IAM]
  AWSRegion --> CW[CloudWatch]` },
  { name: "Wavelength", short: "5G edge", category: "Compute", oneLiner: "Compute AWS trong mạng 5G carrier.", whenToUse: "Ultra-low latency cho mobile app.", diagram: `flowchart LR
  Mobile((5G Mobile Device)) -->|Ultra-low Latency| Carrier[5G Carrier Network]
  Carrier --> WZ[Wavelength Zone]
  WZ --> EC2[EC2 Instance]
  WZ --> ECS[ECS Container]
  EC2 -->|If Needed| AWSRegion[AWS Region]
  EC2 --> Response[Low Latency Response]` },
  { name: "Local Zones", short: "Edge compute", category: "Compute", oneLiner: "AWS compute gần metro lớn (city-level).", whenToUse: "Latency < 10ms tới thành phố, real-time gaming/media.", diagram: `flowchart LR
  User((End User)) -->|Low Latency| LZ[Local Zone City]
  LZ --> EC2[EC2 Instance]
  LZ --> EBS[(EBS Volume)]
  LZ --> ALB[ALB]
  EC2 -->|Parent Region Link| Region[AWS Parent Region]
  Region --> S3[(S3)]
  Region --> RDS[(RDS)]` },
  { name: "Lightsail", short: "Simple VPS", category: "Compute", oneLiner: "VPS giá cố định cho SMB.", whenToUse: "Dự án nhỏ, WordPress, bundled pricing.", diagram: `flowchart LR
  User((User)) -->|HTTPS| LS[Lightsail Instance]
  LS --> App[WordPress / Node / Custom]
  LS --> Disk[(Lightsail Disk)]
  LS --> StaticIP[Static IP]
  LS --> Snapshot[(Snapshot Backup)]
  LS --> LB[Lightsail Load Balancer]
  LS --> DB[(Lightsail Database)]` },

  // Storage
  { name: "S3", short: "Simple Storage Service", category: "Storage", oneLiner: "Object storage bền bỉ, scale không giới hạn.", whenToUse: "Backup, data lake, static website, archive.", exam: "Storage classes & lifecycle; multipart 5GB; 3500/5500 req/prefix; encryption SSE-S3/KMS/C.", diagram: `flowchart LR
  A[S3 Standard] --> B[S3 Standard-IA]
  B --> C[S3 One Zone-IA]
  A --> D[S3 Intelligent-Tiering]
  B --> E[S3 Glacier Instant]
  E --> F[S3 Glacier Flexible]
  F --> G[S3 Glacier Deep Archive]
  subgraph Lifecycle Rules
    A
    B
    C
    D
    E
    F
    G
  end` },
  { name: "EBS", short: "Elastic Block Store", category: "Storage", oneLiner: "Block storage gắn vào EC2 (1 AZ).", whenToUse: "OS volume, DB data volume.", exam: "gp3 baseline 3k IOPS / 125 MB/s; io2 Block Express 256k IOPS; snapshot incremental.", diagram: `flowchart TD
  subgraph Volume Types
    A[gp3 General Purpose]
    B[gp2 General Purpose]
    C[io2 Provisioned IOPS]
    D[st1 Throughput HDD]
    E[sc1 Cold HDD]
  end
  A --> F[3000 IOPS baseline]
  C --> G[64000 - 256000 IOPS]
  D --> H[500 MB/s throughput]
  I[EC2 Instance] --> A
  I --> C
  A --> J[Snapshot to S3]` },
  { name: "EFS", short: "Elastic File System", category: "Storage", oneLiner: "NFS shared multi-AZ elastic.", whenToUse: "Content, home dir, CMS, ECS bind mount.", exam: "Throughput 50 MB/s per TB; storage class Standard vs IA.", diagram: `flowchart TD
  subgraph VPC
    subgraph AZ-1
      A[EC2 / ECS] --> D[Mount Target]
    end
    subgraph AZ-2
      B[EC2 / ECS] --> E[Mount Target]
    end
    subgraph AZ-3
      C[EC2 / ECS] --> F[Mount Target]
    end
  end
  D --> G[(EFS File System)]
  E --> G
  F --> G` },
  { name: "FSx", short: "Managed file systems", category: "Storage", oneLiner: "Windows SMB / Lustre HPC / NetApp ONTAP / OpenZFS.", whenToUse: "Workload cụ thể cần file system đặc thù.", exam: "Windows: AD integration. Lustre: HPC + S3 link.", diagram: `flowchart TD
  subgraph FSxTypes["FSx File System Types"]
    Win[FSx for Windows SMB]
    Lustre[FSx for Lustre HPC]
    ONTAP[FSx for NetApp ONTAP]
    ZFS[FSx for OpenZFS]
  end
  Win -->|AD Integration| AD[Active Directory]
  Lustre -->|Linked| S3[(S3 Data Repository)]
  ONTAP -->|Multi-protocol NFS/SMB| Apps[Applications]
  ZFS -->|Snapshots| Backup[AWS Backup]
  EC2[EC2 Instances] --> Win
  HPC[HPC Cluster] --> Lustre` },
  { name: "Storage Gateway", short: "Hybrid storage", category: "Storage", oneLiner: "Kéo dài storage on-prem lên AWS (file/volume/tape).", whenToUse: "Backup tape → S3, SMB share cached, iSCSI volume.", diagram: `flowchart LR
  subgraph On-Premises
    A[Applications]
  end
  A --> B{Gateway Type}
  B --> C[File Gateway NFS/SMB]
  B --> D[Volume Gateway iSCSI]
  B --> E[Tape Gateway VTL]
  C --> F[S3 Bucket]
  D --> G[S3 + EBS Snapshots]
  E --> H[S3 Glacier]` },
  { name: "S3 Glacier", short: "Archive storage", category: "Storage", oneLiner: "Archive giá rẻ, retrieval phút → giờ → ngày.", whenToUse: "Compliance log 7 năm, ít truy cập.", diagram: `flowchart LR
  Data[Data to Archive] -->|Lifecycle Rule| Glacier{Glacier Tier}
  Glacier -->|Minutes| Instant[Glacier Instant Retrieval]
  Glacier -->|1-5 min Expedited| Flexible[Glacier Flexible Retrieval]
  Glacier -->|5-12 hrs Standard| Flexible
  Glacier -->|12-48 hrs| Deep[Glacier Deep Archive]
  Flexible -->|Restored| S3[(S3 Temporary Copy)]
  Deep -->|Restored| S3` },
  { name: "Backup", short: "AWS Backup", category: "Storage", oneLiner: "Centralize backup cho nhiều service.", whenToUse: "Policy 1 chỗ cho EBS/RDS/EFS/DynamoDB/Storage Gateway/FSx/EC2.", diagram: `flowchart TD
  BP[AWS Backup Plan] -->|Schedule + Retention| Vault[(Backup Vault)]
  subgraph ProtectedResources["Protected Resources"]
    EC2[EC2]
    EBS[(EBS)]
    RDS[(RDS)]
    DDB[(DynamoDB)]
    EFS[(EFS)]
    FSx[(FSx)]
  end
  EC2 --> BP
  EBS --> BP
  RDS --> BP
  DDB --> BP
  EFS --> BP
  FSx --> BP
  Vault -->|Cross-Region Copy| Vault2[(Vault DR Region)]
  Vault -->|Cross-Account Copy| Vault3[(Vault Backup Account)]` },

  // Database
  { name: "RDS", short: "Relational DB Service", category: "Database", oneLiner: "Managed MySQL/Postgres/MariaDB/Oracle/SQL Server.", whenToUse: "Engine SQL truyền thống cần managed.", exam: "Multi-AZ (HA) vs Read Replica (scale read); backup 35 ngày.", diagram: `flowchart LR
  A[Application] --> B[Primary DB]
  B -->|Sync Replication| C[Standby Multi-AZ]
  B -->|Async Replication| D[Read Replica 1]
  B -->|Async Replication| E[Read Replica 2]
  A -->|Reads| D
  A -->|Reads| E
  B --> F[Automated Backup to S3]` },
  { name: "Aurora", short: "Cloud-native SQL", category: "Database", oneLiner: "MySQL/Postgres compatible, 5x/3x performance.", whenToUse: "High-scale SQL, serverless v2, Global Database.", exam: "Storage 10-128TB; 15 replica; Global DB 5 secondary region; Backtrack 72h.", diagram: `flowchart TD
  A[Writer Instance] --> B[(Shared Storage)]
  C[Reader 1] --> B
  D[Reader 2] --> B
  E[Reader up to 15] --> B
  subgraph Storage Layer
    B --> F[Copy 1 AZ-a]
    B --> G[Copy 2 AZ-a]
    B --> H[Copy 3 AZ-b]
    B --> I[Copy 4 AZ-b]
    B --> J[Copy 5 AZ-c]
    B --> K[Copy 6 AZ-c]
  end` },
  { name: "DynamoDB", short: "Serverless NoSQL", category: "Database", oneLiner: "Key-value/document, single-digit ms.", whenToUse: "Session, cart, IoT, gaming.", exam: "Item 400KB; TX 100 item/4MB; GSI 20 / LSI 5; DAX cache µs; Global Tables.", diagram: `flowchart TD
  A[Application] --> B[DynamoDB Table]
  B --> C[Partition Key + Sort Key]
  B --> D[GSI - Global Secondary Index]
  B --> E[LSI - Local Secondary Index]
  B --> F[DynamoDB Streams]
  F --> G[Lambda Trigger]
  A --> H[DAX Cache]
  H --> B` },
  { name: "ElastiCache", short: "In-memory cache", category: "Database", oneLiner: "Redis hoặc Memcached managed.", whenToUse: "Session store, leaderboard, cache read-heavy DB.", exam: "Redis: persist, pub/sub, cluster mode; Memcached: multi-thread, no persist.", diagram: `flowchart LR
  A[Application] --> B{Cache Hit?}
  B -->|Yes| C[ElastiCache Redis]
  B -->|No| D[RDS / DynamoDB]
  D --> E[Write to Cache]
  E --> C
  subgraph Redis Cluster Mode
    C --> F[Shard 1 Primary + Replica]
    C --> G[Shard 2 Primary + Replica]
    C --> H[Shard 3 Primary + Replica]
  end` },
  { name: "MemoryDB", short: "Redis durable", category: "Database", oneLiner: "Redis API + durability 11 9's.", whenToUse: "Primary DB không chỉ cache.", diagram: `flowchart LR
  App[Application] -->|Redis API| MemDB[(MemoryDB Cluster)]
  MemDB -->|Durable Write| TLog[Transaction Log Multi-AZ]
  MemDB -->|Read Replica| Replica[Read Replicas]
  App -->|Reads| Replica
  MemDB -->|Snapshot| S3[(S3 Backup)]` },
  { name: "DocumentDB", short: "MongoDB compat", category: "Database", oneLiner: "MongoDB 4.0/5.0 compatible, Aurora storage.", whenToUse: "App Mongo cần managed.", diagram: `flowchart LR
  App[Application] -->|MongoDB API| DocDB[(DocumentDB Cluster)]
  DocDB --> Writer[Primary Writer]
  DocDB --> Reader1[Read Replica 1]
  DocDB --> Reader2[Read Replica 2]
  Writer -->|Shared Storage| Storage[(Distributed Storage 6 copies 3 AZs)]
  Reader1 --> Storage
  Reader2 --> Storage` },
  { name: "Keyspaces", short: "Cassandra compat", category: "Database", oneLiner: "Cassandra-compatible serverless.", whenToUse: "Workload Cassandra không muốn cluster tự quản.", diagram: `flowchart LR
  App[Application] -->|CQL Cassandra Query| KS[(Amazon Keyspaces)]
  KS -->|Serverless| Capacity{Capacity Mode}
  Capacity -->|Predictable| Provisioned[Provisioned Throughput]
  Capacity -->|Variable| OnDemand[On-Demand]
  KS -->|Encrypted| KMS[KMS Encryption]
  KS -->|Backup| PITR[Point-in-Time Recovery]` },
  { name: "Neptune", short: "Graph DB", category: "Database", oneLiner: "Graph với Gremlin/SPARQL/openCypher.", whenToUse: "Fraud detection, knowledge graph, social.", diagram: `flowchart TD
  App[Application] -->|Gremlin / SPARQL / openCypher| Neptune[(Neptune Cluster)]
  Neptune --> Writer[Primary Writer]
  Neptune --> Reader[Read Replicas up to 15]
  subgraph UseCases["Use Cases"]
    Fraud[Fraud Detection Graph]
    Social[Social Network]
    Knowledge[Knowledge Graph]
  end
  Writer --> Storage[(Distributed Storage 6 copies)]
  Reader --> Storage` },
  { name: "Timestream", short: "Time-series DB", category: "Database", oneLiner: "Serverless time-series, auto-tier.", whenToUse: "IoT, DevOps metrics.", diagram: `flowchart LR
  IoT[IoT Sensors] -->|Write| TS[(Amazon Timestream)]
  Metrics[DevOps Metrics] -->|Write| TS
  TS -->|Recent Data| Memory[In-Memory Store]
  TS -->|Historical| Magnetic[Magnetic Store]
  Memory -->|Auto Tier| Magnetic
  TS -->|Query SQL| Grafana[Grafana Dashboard]
  TS -->|Query| QS[QuickSight]` },
  { name: "QLDB", short: "Ledger DB", category: "Database", oneLiner: "Immutable, cryptographically verifiable.", whenToUse: "Audit log, supply chain.", diagram: `flowchart LR
  App[Application] -->|PartiQL| QLDB[(Amazon QLDB Ledger)]
  QLDB -->|Append Only| Journal[Immutable Journal]
  Journal -->|Hash Chain| Digest[Cryptographic Digest]
  QLDB -->|Stream| KDS[Kinesis Data Streams]
  KDS --> Lambda[Lambda Processor]
  Digest -->|Verify| Proof[Verification API]` },
  { name: "Redshift", short: "Data warehouse", category: "Database", oneLiner: "Columnar PB-scale.", whenToUse: "OLAP, BI reporting.", exam: "Spectrum query trực tiếp S3.", diagram: `flowchart TD
  Sources[Data Sources] -->|COPY / Firehose| RS[(Redshift Cluster)]
  RS --> Leader[Leader Node SQL Parse]
  Leader --> C1[Compute Node 1]
  Leader --> C2[Compute Node 2]
  Leader --> C3[Compute Node N]
  RS -->|Spectrum| S3[(S3 External Tables)]
  RS -->|Federated Query| RDS[(RDS / Aurora)]
  RS -->|BI| QS[QuickSight Dashboard]
  RS -->|Snapshot| S3Backup[(S3 Backup)]` },

  // Networking
  { name: "VPC", short: "Virtual Private Cloud", category: "Networking", oneLiner: "Mạng ảo riêng trong AWS.", whenToUse: "Mặc định cho mọi workload.", exam: "CIDR, subnet, route table, SG, NACL, endpoint.", diagram: `flowchart TD
  A[Internet] --> B[Internet Gateway]
  B --> C[Public Subnet]
  C --> D[NAT Gateway]
  D --> E[Private Subnet]
  E --> F[DB Subnet]
  C --> G[Security Group]
  subgraph VPC CIDR
    C
    E
    F
    H[VPC Endpoint to S3]
  end
  E --> H` },
  { name: "Route 53", short: "Managed DNS", category: "Networking", oneLiner: "DNS + health check + traffic routing.", whenToUse: "Domain management, failover, latency routing.", exam: "Alias record, 8 routing policy, Resolver Inbound/Outbound.", diagram: `flowchart TD
  A[Client DNS Query] --> B[Route 53]
  B --> C{Routing Policy}
  C --> D[Simple]
  C --> E[Weighted]
  C --> F[Latency-based]
  C --> G[Failover]
  C --> H[Geolocation]
  C --> I[Multi-value]
  G --> J[Health Check]
  J --> K[Primary Region]
  J --> L[Secondary Region]` },
  { name: "CloudFront", short: "CDN", category: "Networking", oneLiner: "CDN 600+ PoP với WAF/cache.", whenToUse: "Static + dynamic content toàn cầu.", exam: "OAC thay OAI; Signed URL/Cookie; Functions vs Lambda@Edge.", diagram: `flowchart LR
  A[User] --> B[Edge Location]
  B --> C{Cache Hit?}
  C -->|Yes| D[Return Cached]
  C -->|No| E[Origin]
  E --> F[S3 Bucket]
  E --> G[ALB / EC2]
  E --> H[Custom Origin]
  B --> I[CloudFront Functions]
  B --> J[Lambda at Edge]` },
  { name: "Global Accelerator", short: "Anycast IP", category: "Networking", oneLiner: "2 anycast IP + AWS backbone + region failover.", whenToUse: "TCP/UDP cần static IP hoặc failover nhanh.", diagram: `flowchart LR
  User((User)) -->|Anycast IP| GA[Global Accelerator]
  GA -->|AWS Backbone| EP1[Endpoint Group us-east-1]
  GA -->|AWS Backbone| EP2[Endpoint Group eu-west-1]
  EP1 --> ALB1[ALB]
  EP1 --> EC2A[EC2]
  EP2 --> ALB2[ALB]
  GA -->|Health Check| HC[Automatic Failover]` },
  { name: "ELB", short: "Elastic Load Balancer", category: "Networking", oneLiner: "ALB/NLB/GWLB/CLB.", whenToUse: "Distribute traffic tới EC2/ECS/Lambda.", exam: "ALB L7 HTTP; NLB L4 TCP/UDP + static IP; GWLB L3 appliance.", diagram: `flowchart TD
  A[Client] --> B{Load Balancer Type}
  B --> C[ALB Layer 7]
  B --> D[NLB Layer 4]
  C --> E[Listener Rules]
  E --> F[Target Group 1 - API path]
  E --> G[Target Group 2 - Web path]
  D --> H[Target Group TCP]
  F --> I[EC2 / ECS / Lambda]
  G --> I
  H --> I` },
  { name: "Direct Connect", short: "Private fiber", category: "Networking", oneLiner: "1/10/100 Gbps dedicated tới AWS.", whenToUse: "Bandwidth lớn, latency ổn định, compliance.", exam: "Không mã hóa native → VPN over DX nếu cần encrypt.", diagram: `flowchart LR
  A[On-Premises] --> B[DX Location]
  B --> C[Direct Connect]
  C --> D{VIF Type}
  D --> E[Private VIF to VPC]
  D --> F[Public VIF to AWS Public]
  D --> G[Transit VIF to TGW]
  E --> H[VPC]
  G --> I[Transit Gateway]` },
  { name: "Site-to-Site VPN", short: "IPsec VPN", category: "Networking", oneLiner: "2 tunnel IPsec qua Internet.", whenToUse: "Quick setup hoặc lúc chờ DX.", diagram: `flowchart LR
  OnPrem[On-Premises Router] -->|IPsec Tunnel 1| VGW[Virtual Private Gateway]
  OnPrem -->|IPsec Tunnel 2 Redundant| VGW
  VGW --> VPC[VPC]
  OnPrem --> CGW[Customer Gateway Device]
  CGW -->|Public Internet| VGW` },
  { name: "Client VPN", short: "Remote worker VPN", category: "Networking", oneLiner: "OpenVPN-based cho user cá nhân.", whenToUse: "Remote worker truy cập VPC/on-prem.", diagram: `flowchart LR
  User((Remote Worker)) -->|OpenVPN Client| CVPN[Client VPN Endpoint]
  CVPN -->|ENI| VPC[VPC Subnet]
  VPC --> App[Private Resources]
  CVPN -->|Auth| AD[Active Directory / SAML]
  CVPN -->|Split Tunnel| Internet((Internet))` },
  { name: "Transit Gateway", short: "TGW", category: "Networking", oneLiner: "Hub kết nối VPC + VPN + DX.", whenToUse: "Scale nhiều VPC, nhiều site.", exam: "5,000 attachment; route table isolation.", diagram: `flowchart TD
  A[Transit Gateway Hub] --> B[VPC A]
  A --> C[VPC B]
  A --> D[VPC C]
  A --> E[VPN Connection]
  A --> F[Direct Connect GW]
  E --> G[On-Premises DC 1]
  F --> H[On-Premises DC 2]` },
  { name: "PrivateLink", short: "VPC Endpoint Services", category: "Networking", oneLiner: "Expose service qua NLB cho consumer VPC.", whenToUse: "SaaS provider, cross-account service không qua Internet.", diagram: `flowchart LR
  subgraph ConsumerVPC["Consumer VPC"]
    App[Application] --> VPCE[VPC Endpoint ENI]
  end
  VPCE -->|PrivateLink| NLB[NLB in Provider VPC]
  subgraph ProviderVPC["Provider VPC"]
    NLB --> Svc[Service Instances]
  end` },
  { name: "VPC Endpoint", short: "Interface/Gateway", category: "Networking", oneLiner: "Truy cập AWS service không qua Internet.", whenToUse: "Gateway: S3, DDB free. Interface: PrivateLink $.", diagram: `flowchart TD
  subgraph VPC["VPC"]
    App[Application in Private Subnet]
    GWE[Gateway Endpoint Free]
    IFE[Interface Endpoint ENI]
    App --> GWE
    App --> IFE
  end
  GWE -->|Prefix List Route| S3[(S3)]
  GWE -->|Prefix List Route| DDB[(DynamoDB)]
  IFE -->|PrivateLink DNS| SQS[SQS]
  IFE -->|PrivateLink DNS| KMS[KMS]
  IFE -->|PrivateLink DNS| SM[Secrets Manager]` },
  { name: "App Mesh", short: "Service mesh", category: "Networking", oneLiner: "Envoy-based service mesh managed.", whenToUse: "Microservice cần observability + traffic shaping nội bộ.", diagram: `flowchart TD
  subgraph Mesh["App Mesh"]
    VS1[Virtual Service A] --> VR[Virtual Router]
    VR -->|90% traffic| VN1[Virtual Node v1]
    VR -->|10% canary| VN2[Virtual Node v2]
    VN1 --> Envoy1[Envoy Proxy Sidecar]
    VN2 --> Envoy2[Envoy Proxy Sidecar]
  end
  Envoy1 --> CW[CloudWatch Metrics]
  Envoy2 --> XRay[X-Ray Tracing]` },
  { name: "Cloud Map", short: "Service discovery", category: "Networking", oneLiner: "Map tên service → IP/ARN động.", whenToUse: "Service discovery cho ECS/EKS/EC2 dynamic.", diagram: `flowchart LR
  ECS[ECS Service] -->|Register| CM[Cloud Map Namespace]
  EKS[EKS Pod] -->|Register| CM
  EC2[EC2 Instance] -->|Register| CM
  CM -->|DNS or API| Consumer[Consumer Service]
  CM -->|Health Check| HC[Route 53 Health Check]` },

  // Security
  { name: "IAM", short: "Identity & Access Management", category: "Security", oneLiner: "User/Group/Role/Policy.", whenToUse: "Mọi tác vụ access control.", exam: "Thứ tự evaluate policy; SCP vs Boundary vs Session.", diagram: `flowchart TD
  A[API Request] --> B{Identity Policy?}
  B -->|Allow| C{SCP?}
  B -->|No Allow| H[Deny]
  C -->|Allow| D{Resource Policy?}
  C -->|Deny| H
  D -->|Allow| E{Permission Boundary?}
  D -->|No Allow| H
  E -->|Allow| F{Session Policy?}
  E -->|Deny| H
  F -->|Allow| G[ALLOW]
  F -->|Deny| H` },
  { name: "IAM Identity Center", short: "AWS SSO", category: "Security", oneLiner: "SSO + permission sets cho Org.", whenToUse: "Quản user access nhiều account.", diagram: `flowchart LR
  User((User)) -->|SSO Portal| IC[IAM Identity Center]
  IC -->|SAML| IdP[External IdP Okta/Azure AD]
  IC --> PS[Permission Sets]
  PS -->|Account A| AccA[AWS Account A]
  PS -->|Account B| AccB[AWS Account B]
  PS -->|Account C| AccC[AWS Account C]
  IC --> Org[AWS Organizations]` },
  { name: "KMS", short: "Key Management Service", category: "Security", oneLiner: "Tạo, quản, dùng cryptographic key.", whenToUse: "Encrypt-at-rest cho mọi service.", exam: "Key policy root; ViaService; Multi-Region Key; rotation 1 năm.", diagram: `flowchart LR
  A[Application] --> B[Generate Data Key]
  B --> C[KMS CMK]
  C --> D[Plaintext Data Key]
  C --> E[Encrypted Data Key]
  D --> F[Encrypt Data Locally]
  F --> G[Ciphertext + Encrypted Key]
  E --> G
  subgraph Envelope Encryption
    D
    F
    G
  end` },
  { name: "CloudHSM", short: "Hardware Security Module", category: "Security", oneLiner: "HSM tenant single, FIPS 140-2 level 3.", whenToUse: "Compliance yêu cầu HSM độc quyền.", diagram: `flowchart LR
  App[Application] -->|PKCS11 / JCE| HSMClient[CloudHSM Client]
  HSMClient --> HSM1[HSM Node AZ-a]
  HSMClient --> HSM2[HSM Node AZ-b]
  HSM1 <-->|Sync Keys| HSM2
  HSM1 -->|FIPS 140-2 Level 3| Keys[Cryptographic Keys]` },
  { name: "Certificate Manager", short: "ACM", category: "Security", oneLiner: "Phát cert TLS free cho AWS service.", whenToUse: "HTTPS cho CloudFront/ALB/API GW/App Runner.", exam: "Public cert chỉ us-east-1 cho CloudFront; Private CA có phí.", diagram: `flowchart LR
  ACM[ACM Request Certificate] -->|DNS Validation| R53[Route 53 CNAME]
  ACM -->|Auto Renew| Cert[TLS Certificate]
  Cert -->|Attach| CF[CloudFront]
  Cert -->|Attach| ALB[ALB]
  Cert -->|Attach| APIGW[API Gateway]
  ACM -->|Private CA| PCA[ACM Private CA]
  PCA -->|Internal Cert| Internal[Internal Services]` },
  { name: "Secrets Manager", short: "Secrets", category: "Security", oneLiner: "Lưu secret + rotation tự động.", whenToUse: "DB password, API key cần rotate.", diagram: `flowchart LR
  App[Application] -->|GetSecretValue| SM[Secrets Manager]
  SM -->|Encrypted| KMS[KMS CMK]
  SM -->|Auto Rotate 30/60/90 days| Lambda[Lambda Rotation Function]
  Lambda -->|Update Password| RDS[(RDS Database)]
  SM -->|Cross-Region Replica| SM2[Secrets Manager DR Region]` },
  { name: "WAF", short: "Web Application Firewall", category: "Security", oneLiner: "Rule chặn SQLi/XSS/bot/rate-limit L7.", whenToUse: "CloudFront/ALB/API GW/AppSync/Cognito UP.", diagram: `flowchart TD
  Traffic((Internet Traffic)) --> WAF[AWS WAF WebACL]
  WAF --> R1{Rule: Rate Limit 2000/5min}
  WAF --> R2{Rule: SQLi Detection}
  WAF --> R3{Rule: XSS Filter}
  WAF --> R4{Rule: Geo Block}
  WAF --> R5{Rule: Bot Control}
  R1 -->|Block| Blocked[403 Forbidden]
  R2 -->|Block| Blocked
  R1 -->|Allow| CF[CloudFront / ALB]
  WAF -->|Logs| S3[(S3 WAF Logs)]
  WAF -->|Metrics| CW[CloudWatch]` },
  { name: "Shield", short: "DDoS protection", category: "Security", oneLiner: "Standard free L3/4; Advanced L3/4/7 + DRT.", whenToUse: "Advanced cho mission-critical, cost protection.", diagram: `flowchart TD
  Attack((DDoS Attack)) --> Shield{Shield Tier}
  Shield -->|Free L3/L4| Standard[Shield Standard]
  Shield -->|Paid L3/L4/L7| Advanced[Shield Advanced]
  Standard -->|Auto Mitigate| CF[CloudFront / ALB / R53]
  Advanced -->|24x7 DRT Team| DRT[DDoS Response Team]
  Advanced -->|Cost Protection| Refund[Cost Refund for Scaling]
  Advanced -->|Real-time Metrics| CW[CloudWatch]
  Advanced -->|WAF Integration| WAF[WAF Rules Auto-update]` },
  { name: "GuardDuty", short: "Threat detection", category: "Security", oneLiner: "ML phát hiện anomaly từ CloudTrail/VPC/DNS/EKS/S3/Malware.", whenToUse: "Security monitoring baseline.", diagram: `flowchart LR
  A[CloudTrail Logs] --> D[GuardDuty]
  B[VPC Flow Logs] --> D
  C[DNS Logs] --> D
  D --> E[ML Threat Detection]
  E --> F[Finding]
  F --> G[EventBridge]
  G --> H[SNS Notification]
  G --> I[Lambda Auto-Remediate]
  G --> J[Security Hub]` },
  { name: "Macie", short: "PII discovery", category: "Security", oneLiner: "Phát hiện PII/sensitive data trong S3.", whenToUse: "Compliance privacy.", diagram: `flowchart LR
  Macie[Amazon Macie] -->|Scan| S3[(S3 Buckets)]
  S3 -->|Findings| PII[PII Detected: SSN, Credit Card, Email]
  PII -->|Finding| SecHub[Security Hub]
  PII -->|Alert| EB[EventBridge]
  EB --> Lambda[Lambda Auto-Remediate]
  EB --> SNS[SNS Notification]` },
  { name: "Inspector", short: "Vulnerability scan", category: "Security", oneLiner: "CVE cho EC2, ECR image, Lambda.", whenToUse: "Continuous vulnerability scan.", diagram: `flowchart TD
  Inspector[Amazon Inspector] -->|CVE Scan| EC2[EC2 Instances]
  Inspector -->|Image Scan| ECR[ECR Container Images]
  Inspector -->|Code Scan| Lambda[Lambda Functions]
  Inspector -->|Findings| SecHub[Security Hub]
  Inspector -->|Critical CVE| EB[EventBridge]
  EB --> SNS[SNS Alert]
  EB --> Patch[SSM Patch Manager]` },
  { name: "Security Hub", short: "Findings aggregator", category: "Security", oneLiner: "Tổng hợp finding từ GuardDuty/Macie/Inspector/partner.", whenToUse: "Single pane of glass security.", diagram: `flowchart TD
  GD[GuardDuty] -->|Findings| SH[Security Hub]
  Macie[Macie] -->|Findings| SH
  Insp[Inspector] -->|Findings| SH
  FW[Firewall Manager] -->|Findings| SH
  Config[AWS Config] -->|Compliance| SH
  SH -->|Dashboard| Console[Security Dashboard]
  SH -->|Auto Remediate| EB[EventBridge + Lambda]
  SH -->|Standards| CIS[CIS Benchmark / PCI DSS]` },
  { name: "Detective", short: "Root cause", category: "Security", oneLiner: "Phân tích, visualize security finding.", whenToUse: "Forensic investigation.", diagram: `flowchart LR
  Finding[Security Finding] -->|Investigate| Detective[Amazon Detective]
  Detective -->|Analyze| VPCFlow[VPC Flow Logs]
  Detective -->|Analyze| CT[CloudTrail]
  Detective -->|Analyze| GD[GuardDuty Findings]
  Detective -->|Visualize| Graph[Entity Relationship Graph]
  Graph -->|Root Cause| Report[Investigation Report]` },
  { name: "Audit Manager", short: "Compliance audit", category: "Security", oneLiner: "Chuẩn hóa evidence cho compliance framework.", diagram: `flowchart LR
  AM[Audit Manager] -->|Framework| SOC2[SOC 2]
  AM -->|Framework| PCI[PCI DSS]
  AM -->|Framework| HIPAA[HIPAA]
  AM -->|Collect Evidence| Config[AWS Config]
  AM -->|Collect Evidence| CT[CloudTrail]
  AM -->|Generate| Report[Assessment Report]` },
  { name: "Cognito", short: "User identity", category: "Security", oneLiner: "User Pool (auth) + Identity Pool (authz IAM temp).", whenToUse: "Mobile/web app sign-in, social federation.", diagram: `flowchart LR
  A[User] --> B[Cognito User Pool]
  B --> C[JWT Token]
  A --> D[Social IdP Google/Facebook]
  D --> B
  C --> E[API Gateway / ALB]
  C --> F[Cognito Identity Pool]
  F --> G[Temporary IAM Credentials]
  G --> H[S3 / DynamoDB Direct]` },
  { name: "Directory Service", short: "Managed AD", category: "Security", oneLiner: "Microsoft AD, Simple AD, AD Connector.", whenToUse: "EC2 Windows cần AD, FSx Windows.", diagram: `flowchart LR
  subgraph Options["Directory Service Options"]
    MAD[AWS Managed Microsoft AD]
    SAD[Simple AD]
    ADC[AD Connector]
  end
  MAD -->|Trust| OnPremAD[On-Prem Active Directory]
  ADC -->|Proxy| OnPremAD
  MAD --> EC2[EC2 Windows Instances]
  MAD --> FSx[FSx for Windows]
  MAD --> WS[WorkSpaces]` },
  { name: "Firewall Manager", short: "Centralize WAF/SG", category: "Security", oneLiner: "Policy WAF/SG/DNS Firewall/Shield Advanced org-wide.", diagram: `flowchart TD
  FM[Firewall Manager] -->|WAF Policy| Acc1[Account A WAF]
  FM -->|WAF Policy| Acc2[Account B WAF]
  FM -->|SG Policy| Acc3[Account C Security Groups]
  FM -->|Shield Policy| Acc4[Account D Shield Advanced]
  FM -->|Network FW Policy| Acc5[Account E Network Firewall]
  FM --> Org[AWS Organizations]
  FM -->|Compliance| SecHub[Security Hub]` },
  { name: "Network Firewall", short: "VPC firewall", category: "Security", oneLiner: "Stateful firewall tại VPC boundary.", whenToUse: "Deep packet inspection, egress filter.", diagram: `flowchart TD
  Internet((Internet)) --> IGW[Internet Gateway]
  IGW --> NFW[Network Firewall Endpoint]
  NFW -->|Stateful Rules IDS/IPS| Inspect{Inspect Traffic}
  Inspect -->|Allow| App[Application Subnet]
  Inspect -->|Drop| Blocked[Blocked Traffic]
  Inspect -->|Alert| CW[CloudWatch Logs]
  NFW -->|Domain Filtering| Egress[Egress Filter]` },

  // Integration
  { name: "SQS", short: "Simple Queue Service", category: "Integration", oneLiner: "Message queue managed.", whenToUse: "Decouple, buffer, retry.", exam: "Standard unlimited TPS best-effort; FIFO 300/3k/70k TPS order + dedup.", diagram: `flowchart LR
  A[Producer] --> B{Queue Type}
  B --> C[Standard Queue]
  B --> D[FIFO Queue]
  C --> E[At-least-once delivery]
  D --> F[Exactly-once + ordering]
  C --> G[Consumer]
  D --> G
  C --> H[DLQ after max retries]
  D --> H` },
  { name: "SNS", short: "Simple Notification Service", category: "Integration", oneLiner: "Pub/sub fan-out.", whenToUse: "Broadcast tới nhiều subscriber.", diagram: `flowchart LR
  A[Publisher] --> B[SNS Topic]
  B --> C[SQS Queue 1]
  B --> D[SQS Queue 2]
  B --> E[Lambda Function]
  B --> F[Email / SMS]
  B --> G[HTTP Endpoint]
  subgraph Fan-Out Pattern
    C
    D
    E
  end` },
  { name: "EventBridge", short: "Event bus", category: "Integration", oneLiner: "Event routing + SaaS partner + schedule.", whenToUse: "Event-driven architecture, replace cron.", diagram: `flowchart LR
  A[AWS Services] --> D[Event Bus]
  B[SaaS Partners] --> D
  C[Custom Apps] --> D
  D --> E[Rules + Patterns]
  E --> F[Lambda]
  E --> G[Step Functions]
  E --> H[SQS Queue]
  E --> I[SNS Topic]` },
  { name: "Step Functions", short: "Workflow orchestration", category: "Integration", oneLiner: "State machine JSON, Standard 1 năm / Express 5 phút.", whenToUse: "Workflow phức tạp, retry, branch, parallel.", diagram: `flowchart TD
  A[Start] --> B[Task: Validate Input]
  B --> C{Choice: Valid?}
  C -->|Yes| D[Task: Process Order]
  C -->|No| E[Fail: Invalid Input]
  D --> F[Parallel]
  F --> G[Send Email]
  F --> H[Update DB]
  G --> I[End]
  H --> I` },
  { name: "SWF", short: "Simple Workflow", category: "Integration", oneLiner: "Legacy workflow, code-based.", whenToUse: "Hiếm thấy; ưu tiên Step Functions.", diagram: `flowchart LR
  Starter[Workflow Starter] -->|Start Execution| SWF[Amazon SWF]
  SWF --> Decider[Decider Logic]
  Decider -->|Schedule| Worker1[Activity Worker 1]
  Decider -->|Schedule| Worker2[Activity Worker 2]
  Worker1 -->|Complete| SWF
  Worker2 -->|Complete| SWF
  SWF -->|Result| Starter` },
  { name: "AppSync", short: "Managed GraphQL", category: "Integration", oneLiner: "GraphQL + subscription realtime.", whenToUse: "Mobile/web cần data fetching flex.", diagram: `flowchart TD
  Client((Client App)) -->|GraphQL Query/Mutation| AppSync[AWS AppSync]
  AppSync -->|Resolver| DDB[(DynamoDB)]
  AppSync -->|Resolver| Lambda[Lambda Function]
  AppSync -->|Resolver| RDS[(Aurora Serverless)]
  AppSync -->|Resolver| HTTP[HTTP Data Source]
  AppSync -->|Subscription WebSocket| Client
  Cognito[Cognito] -.->|Auth| AppSync
  AppSync -->|Cache| Cache[AppSync Cache]` },
  { name: "API Gateway", short: "API GW", category: "Integration", oneLiner: "REST/HTTP/WebSocket API managed.", whenToUse: "Expose Lambda/HTTP backend.", exam: "REST full feature $ vs HTTP cheap; WebSocket cho 2-chiều; throttle 10k/s.", diagram: `flowchart TD
  Client((Client)) -->|HTTPS| APIGW{API Gateway Type}
  APIGW -->|REST API| REST[REST API Full Features]
  APIGW -->|HTTP API| HTTP[HTTP API Low Cost]
  APIGW -->|WebSocket| WS[WebSocket API]
  REST -->|Integration| Lambda[Lambda]
  REST -->|Integration| ALB[ALB / HTTP Backend]
  REST -->|Integration| AWS[AWS Service Direct]
  REST -->|Stage| Prod[Production Stage]
  REST -->|Stage| Dev[Development Stage]
  REST -->|Auth| Cognito[Cognito Authorizer]
  REST -->|Auth| LambdaAuth[Lambda Authorizer]
  REST -->|Throttle| Throttle[10K req/s Default]
  REST -->|Cache| Cache[API Cache 0.5-237 GB]` },
  { name: "MQ", short: "Amazon MQ", category: "Integration", oneLiner: "Managed ActiveMQ/RabbitMQ.", whenToUse: "Lift-and-shift JMS/AMQP/STOMP/MQTT.", diagram: `flowchart LR
  Producer[Message Producer] -->|JMS / AMQP / STOMP| MQ{Amazon MQ Engine}
  MQ -->|ActiveMQ| AMQ[ActiveMQ Broker]
  MQ -->|RabbitMQ| RMQ[RabbitMQ Broker]
  AMQ -->|Queue| Consumer1[Consumer App 1]
  AMQ -->|Topic| Consumer2[Consumer App 2]
  RMQ -->|Exchange + Queue| Consumer3[Consumer App 3]
  AMQ -->|HA| Standby[Standby Broker Multi-AZ]` },
  { name: "Kinesis Data Streams", short: "KDS", category: "Integration", oneLiner: "Shard-based stream + replay.", whenToUse: "Real-time analytics, CDC.", diagram: `flowchart LR
  A[IoT Devices] --> D[Kinesis Data Streams]
  B[Click Stream] --> D
  C[App Logs] --> D
  D --> E[Kinesis Firehose]
  D --> F[Lambda Consumer]
  D --> G[KCL Application]
  E --> H[S3 Data Lake]
  E --> I[Redshift]
  E --> J[OpenSearch]` },
  { name: "Kinesis Firehose", short: "Delivery stream", category: "Integration", oneLiner: "Managed load → S3/Redshift/OpenSearch.", whenToUse: "ETL đơn giản, no-code, buffer 1MB/1min.", diagram: `flowchart LR
  Source[Data Source] -->|PutRecord| KDF[Kinesis Firehose]
  KDF -->|Buffer 1MB or 60s| Transform{Lambda Transform Optional}
  Transform -->|Parquet Convert| S3[(S3 Data Lake)]
  Transform -->|Direct| RS[(Redshift)]
  Transform -->|Direct| OS[(OpenSearch)]
  Transform -->|Direct| Splunk[Splunk]
  KDF -.->|Failed Records| S3Err[(S3 Error Bucket)]` },
  { name: "MSK", short: "Managed Kafka", category: "Integration", oneLiner: "Apache Kafka managed.", whenToUse: "Workload Kafka đã có.", diagram: `flowchart LR
  Producer[Kafka Producer] -->|Topic| MSK[Amazon MSK Cluster]
  subgraph Brokers["MSK Brokers Multi-AZ"]
    B1[Broker 1 AZ-a]
    B2[Broker 2 AZ-b]
    B3[Broker 3 AZ-c]
  end
  MSK --- Brokers
  MSK --> Consumer1[Kafka Consumer Group]
  MSK --> Lambda[Lambda Consumer]
  MSK -->|MSK Connect| S3[(S3 Sink)]
  MSK -->|Serverless| Serverless[MSK Serverless]` },
  { name: "IoT Core", short: "IoT MQTT broker", category: "Integration", oneLiner: "MQTT broker + device shadow + rule engine.", whenToUse: "IoT fleet management.", diagram: `flowchart TD
  Device((IoT Device)) -->|MQTT / HTTPS| IoT[IoT Core]
  IoT --> Shadow[Device Shadow]
  IoT --> Rules[IoT Rules Engine]
  Rules -->|Action| Lambda[Lambda]
  Rules -->|Action| DDB[(DynamoDB)]
  Rules -->|Action| S3[(S3)]
  Rules -->|Action| KDS[Kinesis Data Streams]
  IoT -->|Registry| Registry[Device Registry]
  IoT -->|Auth| Cert[X.509 Certificate]` },

  // Analytics
  { name: "Athena", short: "Serverless SQL on S3", category: "Analytics", oneLiner: "Query data S3 bằng SQL không cần load.", whenToUse: "Ad-hoc analysis log/parquet/csv S3.", diagram: `flowchart LR
  User((Analyst)) -->|SQL Query| Athena[Amazon Athena]
  Athena -->|Schema| Catalog[(Glue Data Catalog)]
  Athena -->|Scan| S3[(S3 Data Lake Parquet/CSV/JSON)]
  Athena -->|Results| S3Out[(S3 Query Results)]
  Athena -->|Visualize| QS[QuickSight]
  Athena -->|Federated Query| RDS[(RDS / DynamoDB)]` },
  { name: "Glue", short: "ETL serverless", category: "Analytics", oneLiner: "Data Catalog + Spark ETL + crawler.", whenToUse: "Serverless ETL cho data lake.", diagram: `flowchart TD
  Source[(S3 Raw Data)] -->|Discover Schema| Crawler[Glue Crawler]
  Crawler -->|Metadata| Catalog[(Glue Data Catalog)]
  Source -->|Extract| ETL[Glue ETL Spark Job]
  ETL -->|Transform + Load| Target[(S3 Clean Parquet)]
  Catalog -->|Schema| Athena[Athena]
  Catalog -->|Schema| Redshift[Redshift Spectrum]
  ETL -->|Trigger| Workflow[Glue Workflow]
  ETL -->|Bookmark| Bookmark[Job Bookmark Incremental]` },
  { name: "EMR", short: "Elastic MapReduce", category: "Analytics", oneLiner: "Hadoop/Spark/Hive cluster managed.", whenToUse: "Big data processing scale lớn.", diagram: `flowchart TD
  Data[(S3 Data Lake)] -->|Input| EMR[EMR Cluster]
  subgraph Cluster["EMR Cluster"]
    Master[Master Node]
    Core1[Core Node 1]
    Core2[Core Node 2]
    Task1[Task Node Spot]
  end
  EMR --- Cluster
  Master -->|Spark / Hive / Presto| Core1
  Master --> Core2
  Master --> Task1
  EMR -->|Output| S3Out[(S3 Results)]
  EMR -->|Notebooks| Studio[EMR Studio]` },
  { name: "OpenSearch", short: "Search + analytics", category: "Analytics", oneLiner: "Elasticsearch fork managed + Kibana.", whenToUse: "Log analytics, search.", exam: "UltraWarm + Cold storage giảm cost.", diagram: `flowchart LR
  App[Application Logs] -->|Index| OS[(OpenSearch Domain)]
  Firehose[Kinesis Firehose] -->|Delivery| OS
  Lambda[Lambda] -->|Index| OS
  OS --> Hot[Hot Nodes SSD]
  Hot -->|Auto Tier| Warm[UltraWarm S3-backed]
  Warm -->|Auto Tier| Cold[Cold Storage S3]
  OS -->|Dashboards| Kibana[OpenSearch Dashboards]
  OS -->|Alerts| SNS[SNS Notification]` },
  { name: "QuickSight", short: "BI tool", category: "Analytics", oneLiner: "Serverless BI, SPICE in-memory.", whenToUse: "Dashboard cho business user.", diagram: `flowchart LR
  subgraph DataSources["Data Sources"]
    Athena[Athena]
    RDS[(RDS)]
    Redshift[(Redshift)]
    S3[(S3)]
  end
  Athena --> QS[Amazon QuickSight]
  RDS --> QS
  Redshift --> QS
  S3 --> QS
  QS -->|In-Memory| SPICE[SPICE Engine]
  QS -->|Dashboard| Users((Business Users))
  QS -->|Email Report| Scheduled[Scheduled Reports]` },
  { name: "Lake Formation", short: "Data lake governance", category: "Analytics", oneLiner: "Permission + audit cho data lake S3.", diagram: `flowchart TD
  Admin((Data Admin)) -->|Define Permissions| LF[Lake Formation]
  LF -->|Column-level Access| Catalog[(Glue Data Catalog)]
  LF -->|Grant| Athena[Athena Users]
  LF -->|Grant| Redshift[Redshift Spectrum Users]
  LF -->|Grant| EMR[EMR Users]
  LF -->|Audit| CT[CloudTrail]
  LF -->|Govern| S3[(S3 Data Lake)]` },
  { name: "Data Exchange", short: "3rd-party data", category: "Analytics", oneLiner: "Marketplace dataset bên thứ ba.", diagram: `flowchart LR
  Provider((Data Provider)) -->|Publish| DX[AWS Data Exchange]
  DX -->|Subscribe| Consumer((Data Consumer))
  Consumer -->|Auto Deliver| S3[(S3 Bucket)]
  Consumer -->|Query| Athena[Athena]
  DX -->|Marketplace| MP[AWS Marketplace]` },

  // Management
  { name: "CloudWatch", short: "Metrics/Logs/Alarms", category: "Management", oneLiner: "Observability: metric, log, alarm, event, dashboard.", whenToUse: "Mọi thứ monitoring.", diagram: `flowchart TD
  A[AWS Resources] --> B[CloudWatch Metrics]
  A --> C[CloudWatch Logs]
  B --> D[Alarms]
  D --> E[SNS Notification]
  D --> F[Auto Scaling Action]
  C --> G[Metric Filters]
  G --> B
  C --> H[Logs Insights Query]
  B --> I[Dashboard]` },
  { name: "CloudTrail", short: "API audit", category: "Management", oneLiner: "Audit trail mọi API call.", whenToUse: "Compliance audit, security investigation.", exam: "Management event default 90 ngày, data event opt-in $.", diagram: `flowchart LR
  A[User / Service] --> B[AWS API Call]
  B --> C[CloudTrail]
  C --> D[Management Events]
  C --> E[Data Events]
  D --> F[S3 Bucket Log]
  E --> F
  F --> G[Athena Query]
  C --> H[CloudWatch Logs]
  C --> I[EventBridge Rule]` },
  { name: "Config", short: "Resource config + compliance", category: "Management", oneLiner: "Inventory + change + compliance rule.", whenToUse: "Drift detection, compliance.", diagram: `flowchart LR
  A[AWS Resources] --> B[AWS Config Recorder]
  B --> C[Configuration Items]
  C --> D[Config Rules]
  D --> E{Compliant?}
  E -->|No| F[Non-Compliant]
  F --> G[SNS Alert]
  F --> H[SSM Auto-Remediation]
  E -->|Yes| I[Compliant]
  C --> J[S3 Config History]` },
  { name: "Organizations", short: "Multi-account", category: "Management", oneLiner: "OU, SCP, consolidated billing.", whenToUse: "Quản nhiều account.", diagram: `flowchart TD
  Root[Organization Root] --> SCP[Service Control Policies]
  Root --> OU1[OU: Production]
  Root --> OU2[OU: Development]
  Root --> OU3[OU: Security]
  OU1 --> Acc1[Account: Prod A]
  OU1 --> Acc2[Account: Prod B]
  OU2 --> Acc3[Account: Dev]
  OU3 --> Acc4[Account: Security Tooling]
  Root -->|Consolidated Billing| Billing[Management Account]` },
  { name: "Control Tower", short: "Landing zone", category: "Management", oneLiner: "Multi-account best-practice setup.", diagram: `flowchart TD
  CT[Control Tower] -->|Setup| LZ[Landing Zone]
  LZ --> LogAcc[Log Archive Account]
  LZ --> AuditAcc[Audit Account]
  LZ --> Guardrails[Guardrails Preventive + Detective]
  CT -->|Account Factory| NewAcc[New Account Provisioning]
  Guardrails -->|SCP| Preventive[Preventive Controls]
  Guardrails -->|Config Rules| Detective[Detective Controls]
  CT --> Org[AWS Organizations]` },
  { name: "Service Catalog", short: "Approved products", category: "Management", oneLiner: "Self-service CloudFormation template cho team.", diagram: `flowchart LR
  Admin((IT Admin)) -->|Create Portfolio| SC[Service Catalog]
  SC --> Product1[Product: VPC Template]
  SC --> Product2[Product: EC2 Template]
  SC --> Product3[Product: RDS Template]
  Dev((Developer)) -->|Self-Service Launch| SC
  SC -->|Provision| CFN[CloudFormation Stack]
  SC -->|Constraints| TagRule[Tag + Launch Constraints]` },
  { name: "Systems Manager", short: "SSM", category: "Management", oneLiner: "Run Command, Session Manager, Patch, Parameter Store.", whenToUse: "Fleet management & automation.", diagram: `flowchart TD
  SSM[Systems Manager] --> RC[Run Command]
  SSM --> SM[Session Manager No SSH]
  SSM --> PM[Patch Manager]
  SSM --> PS[Parameter Store]
  SSM --> Auto[Automation Runbooks]
  RC -->|Execute| EC2[EC2 Fleet]
  SM -->|Secure Shell| EC2
  PM -->|Patch Baseline| EC2
  PS -->|Config Values| Lambda[Lambda / ECS]
  Auto -->|Remediate| Resources[AWS Resources]` },
  { name: "CloudFormation", short: "IaC native", category: "Management", oneLiner: "JSON/YAML template khai báo resource.", whenToUse: "IaC chuẩn AWS.", diagram: `flowchart TD
  Template[YAML/JSON Template] -->|Create/Update| CFN[CloudFormation]
  CFN --> Stack[Stack]
  Stack --> EC2[EC2]
  Stack --> RDS[(RDS)]
  Stack --> VPC[VPC]
  Stack --> Lambda[Lambda]
  CFN -->|Drift Detection| Drift{Drift?}
  CFN -->|Change Set| Preview[Preview Changes]
  CFN -->|Rollback| Rollback[Auto Rollback on Failure]
  CFN -->|Nested| Nested[Nested Stacks]` },
  { name: "CDK", short: "Cloud Dev Kit", category: "Developer", oneLiner: "IaC bằng code (TS/Python/Java/Go).", diagram: `flowchart LR
  Code[TypeScript / Python Code] -->|cdk synth| CDK[AWS CDK]
  CDK -->|Generate| CFNTemplate[CloudFormation Template]
  CFNTemplate -->|cdk deploy| CFN[CloudFormation]
  CFN -->|Provision| Resources[AWS Resources]
  CDK -->|Constructs L1/L2/L3| Library[Construct Library]` },
  { name: "Trusted Advisor", short: "Best practice check", category: "Management", oneLiner: "Cost, Perf, Security, Fault Tolerance, Quotas, OpsEx.", diagram: `flowchart TD
  TA[Trusted Advisor] --> Cost[Cost Optimization]
  TA --> Perf[Performance]
  TA --> Security[Security]
  TA --> FT[Fault Tolerance]
  TA --> Quotas[Service Quotas]
  Cost -->|Idle EC2| Rec1[Recommendation: Stop/Terminate]
  Security -->|Open SG| Rec2[Recommendation: Restrict Port]
  FT -->|No Multi-AZ| Rec3[Recommendation: Enable Multi-AZ]` },
  { name: "Compute Optimizer", short: "Rightsize", category: "Management", oneLiner: "ML recommendation rightsize EC2/ASG/EBS/Lambda/ECS.", diagram: `flowchart LR
  CW[CloudWatch Metrics 14 days] -->|Analyze| CO[Compute Optimizer ML]
  CO -->|Rightsize| EC2[EC2 Instance Type]
  CO -->|Rightsize| ASG[ASG Configuration]
  CO -->|Rightsize| EBS[EBS Volume Type]
  CO -->|Rightsize| Lambda[Lambda Memory]
  CO -->|Rightsize| ECS[ECS Fargate CPU/Memory]
  CO -->|Savings| Report[Cost Savings Report]` },
  { name: "Cost Explorer", short: "Cost analysis", category: "Management", oneLiner: "Visualize cost theo tag, service, thời gian.", diagram: `flowchart LR
  Billing[AWS Billing Data] -->|Analyze| CE[Cost Explorer]
  CE -->|Filter by Service| SvcView[Service Breakdown]
  CE -->|Filter by Tag| TagView[Tag-based View]
  CE -->|Forecast| Forecast[12-month Forecast]
  CE -->|RI Recommendations| RI[Reserved Instance Advisor]
  CE -->|SP Recommendations| SP[Savings Plans Advisor]` },
  { name: "Budgets", short: "Budget alerts", category: "Management", oneLiner: "Cost/usage/RI coverage alert.", diagram: `flowchart LR
  Budget[AWS Budget] -->|Threshold 80%| Alert1[SNS Alert Warning]
  Budget -->|Threshold 100%| Alert2[SNS Alert Critical]
  Budget -->|Auto Action| Action1[Apply SCP Deny]
  Budget -->|Auto Action| Action2[Stop EC2 Instances]
  Budget -->|Types| Types{Cost / Usage / RI / SP}` },
  { name: "License Manager", short: "License tracking", category: "Management", oneLiner: "BYOL license enforcement.", diagram: `flowchart LR
  Admin((Admin)) -->|Define Rules| LM[License Manager]
  LM -->|Track| EC2[EC2 BYOL Instances]
  LM -->|Enforce| Limit[License Count Limit]
  LM -->|Report| Dashboard[License Usage Dashboard]
  LM -->|Cross-Account| Org[AWS Organizations]` },
  { name: "Resource Access Manager", short: "RAM", category: "Management", oneLiner: "Share resource cross-account (VPC subnet, TGW, Resolver rule).", diagram: `flowchart TD
  Owner[Owner Account] -->|Share| RAM[Resource Access Manager]
  RAM -->|VPC Subnet| Acc1[Account A]
  RAM -->|Transit Gateway| Acc2[Account B]
  RAM -->|Resolver Rule| Acc3[Account C]
  RAM -->|License Config| Acc4[Account D]
  RAM -->|Via| Org[AWS Organizations]` },

  // Migration
  { name: "DMS", short: "Database Migration Service", category: "Migration", oneLiner: "Migrate DB engine (heterogeneous OK).", whenToUse: "Oracle → Aurora Postgres, on-prem → RDS.", diagram: `flowchart LR
  A[Source DB] --> B[DMS Replication Instance]
  B --> C[Target DB]
  subgraph Heterogeneous
    D[SCT Schema Convert] --> B
  end
  A --> E{Migration Type}
  E --> F[Full Load]
  E --> G[CDC Ongoing]
  E --> H[Full Load + CDC]` },
  { name: "DataSync", short: "Data move", category: "Migration", oneLiner: "Move file on-prem → S3/EFS/FSx.", whenToUse: "Large file migration tăng tốc 10x.", diagram: `flowchart LR
  OnPrem[On-Prem NFS/SMB] -->|DataSync Agent| DS[AWS DataSync]
  DS -->|10 Gbps Transfer| S3[(S3)]
  DS -->|Transfer| EFS[(EFS)]
  DS -->|Transfer| FSx[(FSx)]
  DS -->|Incremental Sync| Schedule[Scheduled Task]
  DS -->|Verify| Integrity[Data Integrity Check]` },
  { name: "Transfer Family", short: "SFTP/FTPS/FTP/AS2", category: "Migration", oneLiner: "Managed SFTP etc lên S3/EFS.", diagram: `flowchart LR
  Partner((External Partner)) -->|SFTP / FTPS / FTP| TF[Transfer Family]
  TF -->|Store| S3[(S3 Bucket)]
  TF -->|Store| EFS[(EFS)]
  TF -->|Auth| AD[Active Directory]
  TF -->|Auth| Lambda[Lambda Custom Auth]
  TF -->|Endpoint| VPC[VPC Endpoint Private]` },
  { name: "Snow Family", short: "Snowcone/Ball/Mobile", category: "Migration", oneLiner: "Thiết bị vật lý chuyển dữ liệu lớn.", whenToUse: "TB – PB với băng thông hẹp.", diagram: `flowchart TD
  Data[On-Prem Data] --> Device{Snow Device}
  Device -->|8TB HDD / 14TB SSD| Cone[Snowcone]
  Device -->|80TB + Compute| Ball[Snowball Edge]
  Device -->|100PB| Mobile[Snowmobile Truck]
  Cone -->|Ship to AWS| S3[(S3)]
  Ball -->|Ship to AWS| S3
  Mobile -->|Ship to AWS| S3
  Ball -->|Edge Compute| EC2[EC2 Compatible]
  Ball -->|Edge Storage| Lambda[Lambda Compatible]` },
  { name: "Application Migration Service", short: "MGN", category: "Migration", oneLiner: "Lift-and-shift EC2 từ on-prem/VMware/cloud khác.", diagram: `flowchart LR
  Source[Source Server On-Prem/VMware] -->|Replication Agent| MGN[AWS MGN]
  MGN -->|Continuous Replication| Staging[Staging Subnet]
  MGN -->|Test Launch| Test[Test EC2 Instance]
  MGN -->|Cutover| Prod[Production EC2 Instance]
  MGN -->|Blueprint| Template[Launch Template AMI + Type]` },
  { name: "Migration Hub", short: "Tracker", category: "Migration", oneLiner: "Theo dõi tiến độ migration đa tool.", diagram: `flowchart TD
  MH[Migration Hub] -->|Track| DMS[DMS Progress]
  MH -->|Track| MGN[MGN Progress]
  MH -->|Track| DataSync[DataSync Progress]
  MH -->|Strategy| Strategy[Migration Strategy Recommender]
  MH -->|Dashboard| Dashboard[Unified Dashboard]
  Strategy -->|Assess| Discovery[Application Discovery Service]` },

  // ML (nhẹ)
  { name: "SageMaker", short: "ML platform", category: "ML", oneLiner: "Train/deploy ML model managed.", whenToUse: "ML workflow end-to-end.", diagram: `flowchart TD
  Data[(S3 Training Data)] -->|Input| SM[SageMaker]
  SM --> Notebook[SageMaker Notebook]
  SM --> Training[Training Job GPU/CPU]
  Training -->|Model Artifact| S3Model[(S3 Model)]
  S3Model --> Endpoint[SageMaker Endpoint Real-time]
  S3Model --> Batch[Batch Transform]
  SM --> Pipeline[SageMaker Pipeline]
  SM --> Registry[Model Registry]` },
  { name: "Rekognition", short: "Image/Video AI", category: "ML", oneLiner: "Detect object, face, text.", diagram: `flowchart LR
  Input[Image / Video] -->|API Call| Rek[Amazon Rekognition]
  Rek -->|Detect| Objects[Object Labels]
  Rek -->|Detect| Faces[Face Detection + Comparison]
  Rek -->|Detect| Text[Text in Image]
  Rek -->|Detect| Moderation[Content Moderation]
  Rek -->|Output| JSON[JSON Response]` },
  { name: "Comprehend", short: "NLP", category: "ML", oneLiner: "Sentiment, entity, topic modelling.", diagram: `flowchart LR
  Text[Input Text] -->|API Call| Comp[Amazon Comprehend]
  Comp -->|Analyze| Sentiment[Sentiment: Positive/Negative/Neutral]
  Comp -->|Analyze| Entities[Named Entities: Person, Place, Org]
  Comp -->|Analyze| KeyPhrases[Key Phrases]
  Comp -->|Analyze| Language[Language Detection]
  Comp -->|PII| PII[PII Detection + Redaction]` },
  { name: "Translate", short: "Machine translation", category: "ML", oneLiner: "Neural MT 70+ ngôn ngữ.", diagram: `flowchart LR
  Source[Source Text] -->|API Call| Translate[Amazon Translate]
  Translate -->|Real-time| Output[Translated Text 70+ Languages]
  Translate -->|Batch| S3[(S3 Batch Output)]
  Translate -->|Custom| Terminology[Custom Terminology]` },
  { name: "Polly", short: "Text-to-speech", category: "ML", oneLiner: "Giọng nói neural.", diagram: `flowchart LR
  Text[Input Text / SSML] -->|API Call| Polly[Amazon Polly]
  Polly -->|Neural Engine| Audio[Audio Stream MP3/OGG/PCM]
  Polly -->|Standard Engine| Audio
  Audio -->|Store| S3[(S3 Audio Files)]
  Audio -->|Stream| App[Application Playback]` },
  { name: "Transcribe", short: "Speech-to-text", category: "ML", oneLiner: "ASR streaming/batch.", diagram: `flowchart LR
  Audio[Audio Input] -->|API Call| Transcribe[Amazon Transcribe]
  Transcribe -->|Streaming| RealTime[Real-time Transcript]
  Transcribe -->|Batch Job| S3Out[(S3 Transcript JSON)]
  Transcribe -->|Medical| Medical[Transcribe Medical]
  Transcribe -->|Custom| Vocab[Custom Vocabulary]` },

  // Developer
  { name: "CodeCommit", short: "Managed git", category: "Developer", oneLiner: "Git repo quản bởi AWS.", diagram: `flowchart LR
  Dev((Developer)) -->|git push| CC[CodeCommit Repository]
  CC -->|Trigger| CP[CodePipeline]
  CC -->|Trigger| Lambda[Lambda Notification]
  CC -->|PR Review| Review[Pull Request Review]
  CC -->|Encrypted| KMS[KMS at Rest]` },
  { name: "CodeBuild", short: "CI build", category: "Developer", oneLiner: "Build container managed pay-per-minute.", diagram: `flowchart LR
  Source[Source Code] -->|buildspec.yml| CB[CodeBuild Project]
  CB -->|Build Container| Build[Build + Test]
  Build -->|Artifact| S3[(S3 Artifacts)]
  Build -->|Docker Image| ECR[(ECR Registry)]
  Build -->|Logs| CW[CloudWatch Logs]
  Build -->|Reports| TestReport[Test Reports]` },
  { name: "CodeDeploy", short: "App deploy", category: "Developer", oneLiner: "Blue/green, rolling cho EC2/ECS/Lambda.", diagram: `flowchart TD
  Artifact[(S3 Artifact)] -->|appspec.yml| CD[CodeDeploy]
  CD -->|Strategy| Strategy{Deployment Type}
  Strategy -->|In-Place Rolling| EC2[EC2 Fleet]
  Strategy -->|Blue/Green| ECS[ECS Service]
  Strategy -->|Canary/Linear| Lambda[Lambda Alias]
  CD -->|Rollback| Rollback[Auto Rollback on Alarm]
  CD -->|Hooks| Hooks[Lifecycle Event Hooks]` },
  { name: "CodePipeline", short: "CI/CD", category: "Developer", oneLiner: "Pipeline source → build → test → deploy.", diagram: `flowchart LR
  Source[Source Stage] -->|CodeCommit / GitHub| Build[Build Stage]
  Build -->|CodeBuild| Test[Test Stage]
  Test -->|CodeBuild Tests| Approve{Manual Approval}
  Approve -->|Approved| Deploy[Deploy Stage]
  Deploy -->|CodeDeploy / CFN / ECS| Prod[Production]
  Approve -->|Rejected| Stop[Pipeline Stopped]` },
  { name: "X-Ray", short: "Distributed tracing", category: "Developer", oneLiner: "Trace request qua service.", diagram: `flowchart LR
  Client((Client)) -->|Request| APIGW[API Gateway]
  APIGW -->|Trace| Lambda[Lambda]
  Lambda -->|Trace| DDB[(DynamoDB)]
  Lambda -->|Trace| SQS[SQS]
  SQS -->|Trace| Worker[Worker Service]
  APIGW -->|Segments| XRay[X-Ray Service Map]
  XRay -->|Visualize| Console[X-Ray Console Trace Map]` },
  { name: "App Runner", short: "Simple container PaaS", category: "Developer", oneLiner: "Deploy container/image với 1 bước.", diagram: `flowchart LR
  Source{Source} -->|Container Image| AR[App Runner Service]
  Source -->|Source Code| AR
  ECR[(ECR Image)] --> AR
  GitHub[GitHub Repo] --> AR
  AR -->|Auto Scale| Instances[Container Instances]
  AR -->|HTTPS| URL[Public HTTPS URL]
  AR -->|VPC Connector| VPC[Private VPC Resources]` },
  { name: "Amplify", short: "Fullstack mobile/web", category: "Developer", oneLiner: "Host + backend (Auth, Data, Storage) cho frontend dev.", diagram: `flowchart TD
  Dev((Frontend Developer)) -->|git push| Amplify[AWS Amplify]
  Amplify -->|Hosting| CDN[CloudFront CDN]
  Amplify -->|Auth| Cognito[Cognito]
  Amplify -->|API| AppSync[AppSync GraphQL]
  Amplify -->|Storage| S3[(S3)]
  Amplify -->|CI/CD| Build[Auto Build + Deploy]
  Amplify -->|Preview| PR[PR Preview Environments]` },
];

export const SERVICE_CATEGORIES: AwsService["category"][] = [
  "Compute",
  "Storage",
  "Database",
  "Networking",
  "Security",
  "Integration",
  "Analytics",
  "Management",
  "Migration",
  "ML",
  "Developer",
];
