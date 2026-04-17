export interface ComparisonRow {
  attribute: string;
  values: string[];
  highlight?: string;
}

export interface ComparisonTable {
  slug: string;
  title: string;
  summary: string;
  tags: string[];
  columns: string[];
  rows: ComparisonRow[];
  verdict?: string;
}

export const comparisons: ComparisonTable[] = [
  {
    slug: "ebs-efs-fsx-instance-store",
    title: "EBS vs EFS vs FSx vs Instance Store",
    summary:
      "Chọn block, file hay ephemeral storage cho từng loại workload.",
    tags: ["storage", "ebs", "efs", "fsx", "instance-store"],
    columns: ["EBS", "EFS", "FSx (Lustre/Windows)", "Instance Store"],
    rows: [
      {
        attribute: "Kiểu storage",
        values: ["Block (single instance)", "NFS shared file", "SMB/Lustre file", "Ephemeral block (local)"],
      },
      {
        attribute: "Scope",
        values: ["1 AZ", "Multi-AZ", "Lustre: 1 AZ (scratch/persistent); Windows: Single-AZ hoặc Multi-AZ", "Host-local, mất khi stop"],
      },
      {
        attribute: "Multi-attach",
        values: ["Chỉ io1/io2 cùng AZ", "Hàng nghìn client", "Nhiều client", "Không"],
      },
      {
        attribute: "Performance",
        values: ["gp3: 16k IOPS, 1 GB/s; io2 Block Express: 256k IOPS", "10+ GB/s elastic", "Lustre: TB/s; Windows: GB/s", "NVMe siêu nhanh"],
      },
      {
        attribute: "Persistence",
        values: ["Persistent", "Persistent", "Persistent", "Ephemeral"],
      },
      {
        attribute: "Use case",
        values: ["DB root/data, OS volume", "Web content, content mgmt, home dir, big data", "HPC/ML (Lustre, Linux only), Windows share/AD/SQL Server (FSx W)", "Cache, buffer, temp, ML batch"],
      },
      {
        attribute: "Giá tương đối",
        values: ["$", "$$", "$$ – $$$", "Free (kèm instance)"],
      },
    ],
    verdict:
      "Linux shared nhiều EC2 → EFS. Windows shared → FSx Windows. HPC/ML → FSx Lustre. Database single-AZ → EBS. Cache không cần persist → Instance Store.",
  },
  {
    slug: "sqs-sns-eventbridge-kinesis-mq",
    title: "SQS vs SNS vs EventBridge vs Kinesis vs MQ",
    summary:
      "Chọn đúng messaging / streaming service theo pattern & retention.",
    tags: ["messaging", "sqs", "sns", "eventbridge", "kinesis", "mq"],
    columns: ["SQS", "SNS", "EventBridge", "Kinesis Data Streams", "Amazon MQ"],
    rows: [
      {
        attribute: "Pattern",
        values: ["Queue (point-to-point)", "Pub/Sub fan-out", "Event bus + routing", "Stream (replay, multi-consumer)", "Managed ActiveMQ/RabbitMQ"],
      },
      {
        attribute: "Retention",
        values: ["1 phút – 14 ngày", "Không giữ (push)", "24h (archive riêng)", "24h – 365 ngày", "Tùy broker"],
      },
      {
        attribute: "Consumer",
        values: ["1 consumer group (delete-after-read)", "Subscriber push-based", "Multiple targets theo rule", "Nhiều, mỗi consumer offset riêng", "Multiple, JMS/AMQP"],
      },
      {
        attribute: "Ordering",
        values: ["Standard: best-effort; FIFO: theo MessageGroupId", "Standard: không; FIFO: có", "Không (parallel delivery)", "Per-shard", "Theo broker"],
      },
      {
        attribute: "Throughput",
        values: ["Unlimited (Standard); 300 TPS (FIFO, 3000 với batch)", "Unlimited", "Tới hàng chục k event/s", "Shard-based (1 MB/s in, 2 MB/s out mỗi shard)", "Giới hạn theo instance broker"],
      },
      {
        attribute: "Integration targets",
        values: ["Lambda, EC2, Fargate poll", "Lambda, SQS, HTTP, email, SMS", "30+ service, SaaS partner, cross-account", "Lambda, Firehose, KCL app, Flink", "Legacy app JMS/AMQP"],
      },
      {
        attribute: "Khi nào dùng",
        values: ["Decouple, buffer, retry với DLQ", "Fan-out broadcast, notification", "Event-driven cross-service, SaaS event, schedule", "Real-time analytics, CDC, replay", "Lift-and-shift legacy message broker"],
      },
    ],
    verdict:
      "Decouple 1-1 + retry → SQS. Broadcast nhiều subscriber → SNS. Event routing phức tạp + SaaS → EventBridge. Replay + multi-consumer + streaming → Kinesis. Migrate legacy JMS → MQ.",
  },
  {
    slug: "alb-nlb-gwlb-clb",
    title: "ALB vs NLB vs GWLB vs CLB",
    summary: "Chọn load balancer theo protocol & feature.",
    tags: ["elb", "alb", "nlb", "gwlb"],
    columns: ["ALB", "NLB", "GWLB", "CLB (legacy)"],
    rows: [
      {
        attribute: "OSI Layer",
        values: ["Layer 7 (HTTP/HTTPS/gRPC)", "Layer 4 (TCP/UDP/TLS)", "Layer 3 (GENEVE)", "Layer 4/7"],
      },
      {
        attribute: "Target types",
        values: ["Instance, IP, Lambda, ALB", "Instance, IP, ALB", "Instance, IP", "Instance, EC2-Classic"],
      },
      {
        attribute: "Static IP",
        values: ["Không (DNS only)", "Có (EIP/1 IP per AZ)", "Không (dùng endpoint)", "Không"],
      },
      {
        attribute: "Preserve client IP",
        values: ["X-Forwarded-For header", "Có (native)", "Có", "X-Forwarded-For"],
      },
      {
        attribute: "Sticky session",
        values: ["Duration cookie + app cookie", "Source IP affinity", "N/A", "Duration cookie"],
      },
      {
        attribute: "TLS termination",
        values: ["Có, multi-cert SNI", "Có (TLS listener) hoặc passthrough", "Không (passthrough)", "Có"],
      },
      {
        attribute: "Auth tích hợp",
        values: ["Cognito, OIDC", "Không", "Không", "Không"],
      },
      {
        attribute: "Use case",
        values: ["Web/API HTTP, path/host routing, WebSocket, Lambda backend", "TCP/UDP performance cao, IP tĩnh, game, IoT", "Bump-in-wire firewall/IDS appliance", "Legacy; chỉ còn cho EC2-Classic"],
      },
    ],
    verdict: "HTTP/HTTPS routing → ALB. TCP/UDP hoặc static IP → NLB. Third-party firewall appliance → GWLB. CLB chỉ dùng khi bắt buộc legacy.",
  },
  {
    slug: "rds-ha-patterns",
    title: "RDS Multi-AZ vs Read Replica vs Aurora Global",
    summary: "Không nhầm lẫn HA, scale read và DR cross-region.",
    tags: ["rds", "aurora", "multi-az", "read-replica"],
    columns: ["Multi-AZ (RDS)", "Read Replica (RDS)", "Aurora Replica", "Aurora Global Database"],
    rows: [
      {
        attribute: "Mục đích",
        values: ["HA / failover", "Scale read", "Scale read + HA", "DR cross-region + global reach"],
      },
      {
        attribute: "Replication",
        values: ["Synchronous", "Async", "Async (shared storage, ~20ms)", "Storage-level async (<1s)"],
      },
      {
        attribute: "Có thể đọc standby?",
        values: ["Không (trừ Multi-AZ Cluster: có)", "Có", "Có", "Có (secondary region read-only)"],
      },
      {
        attribute: "Failover",
        values: ["Tự động, 60–120s", "Phải promote tay", "Tự động, giây", "Managed <1 phút, unplanned ~5 phút"],
      },
      {
        attribute: "Số replica",
        values: ["1 standby", "Tới 5 (Postgres/MySQL/MariaDB)", "Tới 15 cùng region", "5 region, 16 replica/region"],
      },
      {
        attribute: "Cross-region",
        values: ["Không", "Có (RDS cross-region RR)", "Không", "Có (native)"],
      },
      {
        attribute: "Chi phí",
        values: ["2x primary", "+1 instance per replica", "+1 instance per replica", "Đắt nhất, +storage global"],
      },
    ],
    verdict:
      "Cần HA trong region → Multi-AZ. Scale read → Read Replica / Aurora Replica. DR + read gần user toàn cầu → Aurora Global Database.",
  },
  {
    slug: "sg-vs-nacl",
    title: "Security Group vs Network ACL",
    summary: "2 tầng firewall trong VPC — stateful vs stateless.",
    tags: ["security", "vpc", "sg", "nacl"],
    columns: ["Security Group", "Network ACL"],
    rows: [
      {
        attribute: "Phạm vi",
        values: ["Gán ENI/instance/ELB", "Gán subnet"],
      },
      {
        attribute: "Stateful?",
        values: ["Stateful (reply tự động cho phép)", "Stateless (phải allow cả chiều)"],
      },
      {
        attribute: "Rules",
        values: ["Chỉ ALLOW", "ALLOW + DENY"],
      },
      {
        attribute: "Đánh giá rule",
        values: ["Tất cả rule cùng lúc (union)", "Theo rule number tăng dần, dừng ở match đầu"],
      },
      {
        attribute: "Default",
        values: ["Outbound allow-all; inbound deny-all", "Default NACL: allow-all cả 2 chiều; custom NACL: deny-all"],
      },
      {
        attribute: "Reference",
        values: ["Có thể reference SG khác (SG-to-SG)", "Chỉ CIDR block"],
      },
      {
        attribute: "Use case",
        values: ["Tầng chính kiểm soát inbound/outbound per app", "Chặn ở subnet level (vd block IP độc hại)"],
      },
    ],
    verdict:
      "Mặc định chỉ cần SG. NACL chỉ dùng khi cần deny rule (block range IP) hoặc thêm lớp defense-in-depth ở subnet.",
  },
  {
    slug: "iam-policy-scp-boundary",
    title: "IAM Policy vs SCP vs Permission Boundary vs Session Policy",
    summary: "4 loại policy khác nhau ảnh hưởng thế nào tới quyền cuối cùng.",
    tags: ["iam", "policy", "scp", "boundary"],
    columns: ["Identity Policy", "Resource Policy", "SCP", "Permission Boundary", "Session Policy"],
    rows: [
      {
        attribute: "Gán vào đâu",
        values: ["User/Group/Role", "Resource (S3 bucket, SQS, KMS)", "Org OU/Account", "User/Role (boundary)", "AssumeRole session"],
      },
      {
        attribute: "Tác dụng",
        values: ["Allow quyền", "Allow cross-account, public access", "GIỚI HẠN tối đa quyền account", "GIỚI HẠN tối đa quyền entity", "GIỚI HẠN tối đa quyền session"],
      },
      {
        attribute: "Deny override?",
        values: ["Explicit Deny thắng", "Explicit Deny thắng", "Nếu SCP không allow → deny", "Nếu boundary không allow → deny", "Nếu session policy không allow → deny"],
      },
      {
        attribute: "Khi nào dùng",
        values: ["Default cho user/role", "Cross-account, S3 public", "Guardrail multi-account, cấm service/region", "Cho phép dev tự tạo role nhưng giới hạn tối đa", "Thu hẹp quyền tạm trong 1 call"],
      },
    ],
    verdict:
      "Final = (identity ∨ resource) ∧ SCP ∧ boundary ∧ session, và bất kỳ explicit Deny nào → Deny.",
  },
  {
    slug: "cloudfront-vs-global-accelerator",
    title: "CloudFront vs Global Accelerator",
    summary: "Edge service nhưng phục vụ 2 use case khác nhau.",
    tags: ["cloudfront", "global-accelerator", "edge"],
    columns: ["CloudFront", "Global Accelerator"],
    rows: [
      {
        attribute: "Layer",
        values: ["Layer 7 (HTTP/S)", "Layer 4 (TCP/UDP)"],
      },
      {
        attribute: "Cache?",
        values: ["Có (CDN content)", "Không — chỉ routing"],
      },
      {
        attribute: "Static IP",
        values: ["Không (dynamic IP, DNS-based)", "Có, 2 anycast static IP"],
      },
      {
        attribute: "Edge Location",
        values: ["Cache content tại PoP", "Tìm optimal path tới nearest regional endpoint"],
      },
      {
        attribute: "Pricing",
        values: ["Data transfer out + HTTP requests", "Fixed hourly fee + DT-Premium fee"],
      },
      {
        attribute: "Failover",
        values: ["Origin group failover", "Giữa region trong giây, chủ động với health check"],
      },
      {
        attribute: "Use case",
        values: ["Website, video, API HTTPS cần cache & WAF", "Game server, VoIP, IoT non-HTTP, DR region failover, whitelist IP"],
      },
    ],
    verdict:
      "Content HTTP cần cache → CloudFront. TCP/UDP cần IP tĩnh hoặc fast region failover → Global Accelerator.",
  },
  {
    slug: "dynamodb-vs-rds-vs-aurora",
    title: "DynamoDB vs RDS vs Aurora",
    summary: "NoSQL key-value vs Relational managed vs Relational cloud-native.",
    tags: ["dynamodb", "rds", "aurora", "database"],
    columns: ["DynamoDB", "RDS", "Aurora"],
    rows: [
      {
        attribute: "Loại",
        values: ["NoSQL key-value/document", "Relational (MySQL/Postgres/Oracle/SQL Server)", "Relational (MySQL/Postgres compatible)"],
      },
      {
        attribute: "Scale",
        values: ["Serverless, near-infinite", "Vertical + Read Replica (tới 5)", "Vertical + Aurora Replica (tới 15) + Serverless v2"],
      },
      {
        attribute: "Multi-region active-active",
        values: ["Global Tables (native)", "Không (chỉ cross-region RR read-only)", "Global Database (primary + secondary read-only)"],
      },
      {
        attribute: "Latency",
        values: ["ms (µs với DAX)", "ms", "ms (faster hơn RDS cùng engine)"],
      },
      {
        attribute: "Transaction",
        values: ["ACID tới 100 item / 4MB", "Full SQL ACID", "Full SQL ACID"],
      },
      {
        attribute: "Use case",
        values: ["Session, cart, IoT, gaming, serverless API", "Legacy SQL app, Oracle/SQL Server", "High-scale SQL, global app, serverless SQL"],
      },
    ],
    verdict:
      "Schema flexible + scale lớn → DynamoDB. Engine SQL truyền thống → RDS. SQL hiệu năng cao + global/serverless → Aurora.",
  },
  {
    slug: "s3-storage-classes-cost",
    title: "S3 Storage Classes — chi phí & retrieval",
    summary: "Nhớ min duration, retrieval fee, availability để chọn class.",
    tags: ["s3", "storage-class", "glacier"],
    columns: [
      "Standard",
      "Intelligent-Tiering",
      "Standard-IA",
      "One Zone-IA",
      "Glacier Instant",
      "Glacier Flexible",
      "Glacier Deep Archive",
    ],
    rows: [
      {
        attribute: "AZ",
        values: ["≥3 AZ", "≥3 AZ", "≥3 AZ", "1 AZ", "≥3 AZ", "≥3 AZ", "≥3 AZ"],
      },
      {
        attribute: "Availability",
        values: ["99.99%", "99.9%", "99.9%", "99.5%", "99.9%", "99.99% (sau restore)", "99.99% (sau restore)"],
      },
      {
        attribute: "Min duration",
        values: ["-", "-", "30 ngày", "30 ngày", "90 ngày", "90 ngày", "180 ngày"],
      },
      {
        attribute: "Min object size",
        values: ["-", "-", "128 KB", "128 KB", "128 KB", "-", "-"],
      },
      {
        attribute: "Retrieval",
        values: [
          "Instant",
          "Instant",
          "Instant (retrieval fee)",
          "Instant (retrieval fee)",
          "ms",
          "Expedited 1–5 phút / Standard 3–5h / Bulk 5–12h (free)",
          "Standard 12h / Bulk 48h",
        ],
      },
      {
        attribute: "Chi phí",
        values: ["$$$", "$$ + monitoring", "$$", "$ (rẻ hơn IA ~20%)", "$", "¢", "¢ (rẻ nhất)"],
      },
      {
        attribute: "Use case",
        values: [
          "Hot data",
          "Không biết pattern, để AWS tự chuyển tier",
          "Monthly access",
          "Dữ liệu có thể re-create, backup cấp 2",
          "Archive cần instant retrieval",
          "Archive query vài lần/năm",
          "Compliance archive 7-10 năm",
        ],
      },
    ],
    verdict:
      "Lifecycle khuyến nghị: Standard 30 ngày → IA 60 ngày → Glacier Flexible 90 ngày → Deep Archive. Intelligent-Tiering nếu không biết pattern.",
  },
  {
    slug: "cognito-user-pool-vs-identity-pool",
    title: "Cognito User Pool vs Identity Pool",
    summary:
      "Hai thành phần Cognito phục vụ mục đích khác nhau — xác thực vs ủy quyền truy cập AWS.",
    tags: ["cognito", "security", "identity"],
    columns: ["Cognito User Pool", "Cognito Identity Pool (Federated Identities)"],
    rows: [
      {
        attribute: "Mục đích",
        values: ["Xác thực (Authentication) — quản lý user, sign-up/sign-in", "Ủy quyền (Authorization) — cấp AWS credentials tạm thời"],
      },
      {
        attribute: "Output",
        values: ["JWT token (ID token + Access token + Refresh token)", "Temporary AWS credentials (STS)"],
      },
      {
        attribute: "User directory",
        values: ["Có — quản lý user, password, MFA, email verify", "Không — dùng identity provider bên ngoài"],
      },
      {
        attribute: "Federation",
        values: ["Social (Google, Facebook, Apple), SAML, OIDC", "User Pool, Social, SAML, OIDC, Developer authenticated, Guest"],
      },
      {
        attribute: "Truy cập AWS service",
        values: ["Không trực tiếp (chỉ JWT)", "Có — map tới IAM Role, truy cập S3/DynamoDB/API GW"],
      },
      {
        attribute: "Guest access",
        values: ["Không", "Có — unauthenticated identity với IAM role riêng"],
      },
      {
        attribute: "Customization",
        values: ["Lambda triggers (pre/post auth, custom message, migrate user)", "Role mapping rules theo claim/group"],
      },
      {
        attribute: "Use case",
        values: ["Web/mobile app sign-up/sign-in, hosted UI, MFA", "Truy cập S3 bucket per-user, IoT, mobile SDK gọi AWS trực tiếp"],
      },
    ],
    verdict:
      "User Pool = quản lý user + xác thực → JWT. Identity Pool = đổi token thành AWS credentials. Thường dùng cả hai: User Pool xác thực → Identity Pool cấp quyền AWS.",
  },
  {
    slug: "cloudwatch-vs-cloudtrail-vs-config",
    title: "CloudWatch vs CloudTrail vs AWS Config",
    summary:
      "3 dịch vụ observability khác nhau — metrics/logs vs API audit vs resource compliance.",
    tags: ["observability", "cloudwatch", "cloudtrail", "config"],
    columns: ["CloudWatch", "CloudTrail", "AWS Config"],
    rows: [
      {
        attribute: "Mục đích",
        values: ["Monitoring: metrics, logs, alarms, dashboards", "Audit: ghi lại MỌI API call (who did what when)", "Compliance: theo dõi cấu hình resource theo thời gian"],
      },
      {
        attribute: "Dữ liệu",
        values: ["Metrics (CPU, network...), Logs (app/system), Events", "Event history: user, IP, time, action, resource", "Configuration snapshot, configuration history, compliance rules"],
      },
      {
        attribute: "Câu hỏi trả lời",
        values: ["CPU bao nhiêu? App có lỗi không? Khi nào cần scale?", "Ai xóa S3 bucket? Ai thay đổi SG? Root login từ đâu?", "SG có mở port 22 không? S3 có public không? Thay đổi gì so với trước?"],
      },
      {
        attribute: "Retention",
        values: ["Metrics: 15 tháng; Logs: tuỳ (1 ngày – forever)", "90 ngày free (Event History); S3 trail: tuỳ", "Tuỳ cấu hình, lưu S3"],
      },
      {
        attribute: "Automation",
        values: ["Alarm → SNS/Lambda/Auto Scaling", "EventBridge rule khi có API event", "Config Rules → auto-remediation (SSM Automation)"],
      },
      {
        attribute: "Scope",
        values: ["Per region (cross-region dashboard có)", "Multi-region trail, Organization trail", "Multi-region, multi-account aggregator"],
      },
      {
        attribute: "Use case",
        values: ["Performance monitoring, troubleshooting, alerting", "Security audit, compliance logging, forensics", "Compliance check, drift detection, resource inventory"],
      },
    ],
    verdict:
      "Performance → CloudWatch. Ai làm gì → CloudTrail. Resource có đúng cấu hình không → Config. Ba service bổ trợ nhau, thường bật cả ba.",
  },
  {
    slug: "dms-datasync-snow-transfer-family",
    title: "DMS vs DataSync vs Snow Family vs Transfer Family",
    summary:
      "Chọn đúng tool migration/transfer theo loại data, bandwidth và volume.",
    tags: ["migration", "dms", "datasync", "snowball", "transfer-family"],
    columns: ["DMS", "DataSync", "Snow Family", "Transfer Family"],
    rows: [
      {
        attribute: "Mục đích",
        values: ["Database migration (schema + data)", "File/object transfer nhanh", "Offline data transfer vật lý (TB–PB)", "Managed SFTP/FTPS/FTP vào S3/EFS"],
      },
      {
        attribute: "Loại data",
        values: ["Database (relational, NoSQL)", "NFS, SMB, HDFS, S3, FSx", "Bất kỳ (block/file/object)", "File qua SFTP/FTPS/FTP protocol"],
      },
      {
        attribute: "Hướng",
        values: ["On-prem ↔ AWS, AWS ↔ AWS", "On-prem → AWS, AWS → AWS, AWS → on-prem", "On-prem → AWS (chủ yếu)", "External partner → S3/EFS"],
      },
      {
        attribute: "Bandwidth",
        values: ["Qua network, tuỳ instance size", "Tới 10 Gbps per agent, auto-optimize", "Offline — ship thiết bị vật lý", "Qua Internet, tuỳ client"],
      },
      {
        attribute: "Volume phù hợp",
        values: ["GB – TB (database)", "GB – TB (file)", "TB – PB (Snowball Edge 80TB, Snowmobile 100PB)", "GB – TB (file transfer)"],
      },
      {
        attribute: "CDC / ongoing",
        values: ["Có — Change Data Capture liên tục", "Có — scheduled sync", "Không — one-time batch", "Có — ongoing file exchange"],
      },
      {
        attribute: "Use case",
        values: [
          "Migrate Oracle → Aurora, ongoing replication",
          "Migrate NFS share → EFS/S3, sync on-prem ↔ S3",
          "Data center shutdown, PB-scale, limited bandwidth",
          "Partner gửi file qua SFTP vào S3, B2B file exchange",
        ],
      },
    ],
    verdict:
      "Database migration → DMS. File/NFS sync → DataSync. Offline PB-scale → Snow Family. SFTP/FTP workflow → Transfer Family.",
  },
  {
    slug: "step-functions-standard-vs-express",
    title: "Step Functions Standard vs Express",
    summary:
      "Hai workflow type khác nhau về duration, pricing và execution model.",
    tags: ["step-functions", "serverless", "workflow"],
    columns: ["Standard Workflow", "Express Workflow"],
    rows: [
      {
        attribute: "Max duration",
        values: ["1 năm", "5 phút"],
      },
      {
        attribute: "Execution model",
        values: ["Exactly-once", "At-least-once (async) hoặc at-most-once (sync)"],
      },
      {
        attribute: "Pricing",
        values: ["Per state transition ($0.025 / 1,000)", "Per execution + duration + memory"],
      },
      {
        attribute: "Max payload",
        values: ["256 KB", "256 KB"],
      },
      {
        attribute: "Execution history",
        values: ["Có — console + API (90 ngày)", "Chỉ qua CloudWatch Logs"],
      },
      {
        attribute: "Throughput",
        values: ["2,000 executions/s (soft)", "100,000+ executions/s"],
      },
      {
        attribute: "Use case",
        values: [
          "Long-running orchestration, human approval, ETL pipeline, order processing",
          "High-volume event processing, IoT data, streaming transform, real-time",
        ],
      },
    ],
    verdict:
      "Workflow dài, cần exactly-once, audit trail → Standard. High-volume, ngắn < 5 phút, cost-sensitive → Express.",
  },
  {
    slug: "elasticache-redis-vs-memcached-vs-dax",
    title: "ElastiCache Redis vs Memcached vs DAX",
    summary:
      "3 lựa chọn caching — Redis đa năng, Memcached đơn giản, DAX chuyên DynamoDB.",
    tags: ["caching", "elasticache", "redis", "memcached", "dax"],
    columns: ["Redis (Cluster Mode)", "Redis (Non-Cluster)", "Memcached", "DynamoDB DAX"],
    rows: [
      {
        attribute: "Data structures",
        values: ["String, Hash, List, Set, Sorted Set, Geo, Stream", "Giống Cluster Mode", "Key-value đơn giản (string, objects)", "Key-value (DynamoDB item)"],
      },
      {
        attribute: "Data partitioning",
        values: ["Có — sharding tới 500 shard", "Không", "Có — multi-node", "Có — multi-node cluster"],
      },
      {
        attribute: "Persistence",
        values: ["Có — RDB snapshot + AOF", "Có — RDB snapshot + AOF", "Không", "Không (in-memory cache)"],
      },
      {
        attribute: "Replication / Multi-AZ",
        values: ["Có — bắt buộc Multi-AZ", "Có — optional Multi-AZ, tới 5 replica", "Không", "Multi-node cluster, Multi-AZ"],
      },
      {
        attribute: "Multi-threaded",
        values: ["Không", "Không", "Có", "N/A"],
      },
      {
        attribute: "Encryption",
        values: ["Có (v3.2.6+)", "Có (v3.2.6+)", "Không", "At-rest + in-transit"],
      },
      {
        attribute: "Pub/Sub",
        values: ["Có", "Có", "Không", "Không"],
      },
      {
        attribute: "Backup & Restore",
        values: ["Có", "Có", "Không", "Không"],
      },
      {
        attribute: "Latency",
        values: ["Sub-millisecond", "Sub-millisecond", "Sub-millisecond", "Microsecond (µs)"],
      },
      {
        attribute: "Use case",
        values: [
          "Partition data 2-500 shard, geospatial, large scale",
          "Complex data types, sort/rank, persistence, pub/sub, failover",
          "Simple cache, multi-thread scale-out, Auto Discovery",
          "DynamoDB read-heavy, hot key, microsecond read latency",
        ],
      },
    ],
    verdict:
      "Cần sharding + scale lớn → Redis Cluster Mode. Feature phong phú + persistence → Redis Non-Cluster. Simple cache + multi-thread → Memcached. Cache cho DynamoDB → DAX.",
  },
  {
    slug: "kinesis-streams-vs-firehose-vs-msk",
    title: "Kinesis Data Streams vs Firehose vs MSK",
    summary:
      "Streaming data: tự quản consumer vs auto-delivery vs Kafka managed.",
    tags: ["kinesis", "streaming", "msk", "kafka"],
    columns: ["Kinesis Data Streams", "Kinesis Data Firehose", "Amazon MSK"],
    rows: [
      {
        attribute: "Mô hình",
        values: ["Stream + custom consumer (pull)", "Delivery stream (auto-load, near real-time)", "Managed Apache Kafka"],
      },
      {
        attribute: "Quản lý capacity",
        values: ["Shard-based (provision hoặc on-demand)", "Auto-scale, serverless", "Broker-based (provision hoặc serverless)"],
      },
      {
        attribute: "Latency",
        values: ["~200ms (enhanced fan-out: ~70ms)", "60s buffer minimum (near real-time)", "Low-latency (ms)"],
      },
      {
        attribute: "Retention",
        values: ["24h default, tối đa 365 ngày", "Không giữ (delivery rồi xoá)", "Tuỳ cấu hình (ngày – tuần)"],
      },
      {
        attribute: "Consumer",
        values: ["Lambda, KCL app, Flink — tự code", "S3, Redshift, OpenSearch, Splunk, HTTP — built-in", "Kafka consumer (bất kỳ Kafka client)"],
      },
      {
        attribute: "Transform",
        values: ["Tự code trong consumer", "Lambda transform trước khi deliver", "Kafka Streams / Kafka Connect"],
      },
      {
        attribute: "Replay",
        values: ["Có — seek theo sequence number", "Không", "Có — offset-based"],
      },
      {
        attribute: "Use case",
        values: [
          "Real-time analytics, custom processing, CDC, replay cần",
          "Log/metric delivery vào S3/Redshift, ETL đơn giản",
          "Đã dùng Kafka, cần ecosystem Kafka Connect/Streams, multi-consumer phức tạp",
        ],
      },
    ],
    verdict:
      "Custom real-time processing + replay → Kinesis Data Streams. Auto-deliver vào S3/Redshift → Firehose. Kafka ecosystem → MSK.",
  },
  {
    slug: "containers-compute",
    title: "ECS vs EKS vs Fargate vs Lambda vs EC2",
    summary:
      "Phổ compute từ máy ảo tới serverless. Chọn theo mức managed muốn.",
    tags: ["ecs", "eks", "fargate", "lambda", "ec2"],
    columns: ["EC2", "ECS on EC2", "ECS on Fargate", "EKS on EC2", "EKS on Fargate", "Lambda"],
    rows: [
      {
        attribute: "Managed level",
        values: ["IaaS (tự quản OS)", "Quản EC2, AWS quản orchestration", "Serverless container", "Tự quản node + K8s control plane AWS lo", "Serverless K8s", "Fully serverless function"],
      },
      {
        attribute: "Billing",
        values: ["Per instance-hour", "EC2 + ECS free", "vCPU-sec + GB-sec", "EC2 + EKS control plane $0.10/h", "vCPU-sec + GB-sec + control plane", "ms + memory"],
      },
      {
        attribute: "Max runtime",
        values: ["∞", "∞", "∞", "∞", "∞", "15 phút"],
      },
      {
        attribute: "Cold start",
        values: ["Không (luôn on)", "Không", "Task start ~30s", "Không", "Pod start ~30s", "ms-s (có Provisioned Concurrency)"],
      },
      {
        attribute: "Portability",
        values: ["High (any OS)", "AWS-native", "AWS-native", "Kubernetes chuẩn", "Kubernetes chuẩn", "AWS-native"],
      },
      {
        attribute: "Khi nào chọn",
        values: [
          "App cần full control OS, license",
          "Container, utilisation cao, muốn tiết kiệm",
          "Container không muốn quản server",
          "Đã có toolchain K8s, multi-cloud",
          "K8s nhưng không muốn node",
          "Event-driven, < 15 phút, spiky",
        ],
      },
    ],
    verdict:
      "Ưu tiên serverless trước (Lambda → Fargate), chỉ xuống tier thấp hơn khi bị giới hạn runtime/cost/special hardware.",
  },
  {
    slug: "datasync-vs-storage-gateway",
    title: "DataSync vs Storage Gateway",
    summary:
      "DataSync chuyển data nhanh, Storage Gateway cung cấp hybrid storage liên tục.",
    tags: ["datasync", "storage-gateway", "migration", "hybrid"],
    columns: ["AWS DataSync", "AWS Storage Gateway"],
    rows: [
      {
        attribute: "Mục đích",
        values: [
          "Transfer data online nhanh giữa on-prem và AWS (S3, EFS, FSx)",
          "Hybrid cloud storage — on-prem access tới virtually unlimited cloud storage",
        ],
      },
      {
        attribute: "Cách hoạt động",
        values: [
          "Agent VM do bạn cài, đọc/ghi data qua NFS/SMB/S3 API, sync tới AWS",
          "Storage Gateway Appliance (VM hoặc hardware) cung cấp iSCSI/NFS/SMB interface, data lưu S3",
        ],
      },
      {
        attribute: "Protocols",
        values: ["NFS, SMB, S3 API", "iSCSI, SMB, NFS"],
      },
      {
        attribute: "Storage types",
        values: [
          "Sync tới S3, EFS, FSx for Windows",
          "File Gateway (NFS/SMB → S3), Volume Gateway (iSCSI → S3 + EBS snapshots), Tape Gateway (VTL → S3/Glacier)",
        ],
      },
      {
        attribute: "Use case",
        values: [
          "One-time migration hoặc scheduled sync, tốc độ cao",
          "Ongoing hybrid access, local cache + cloud backend, backup/archive",
        ],
      },
      {
        attribute: "Kết hợp",
        values: [
          "DataSync migrate → File Gateway cung cấp low-latency access sau migration",
          "File Gateway cho on-prem app, DataSync cho bulk transfer",
        ],
      },
    ],
    verdict:
      "Cần transfer nhanh 1 lần hoặc scheduled → DataSync. Cần hybrid storage liên tục cho on-prem app → Storage Gateway. Thường dùng cả hai: DataSync migrate, File Gateway duy trì access.",
  },
  {
    slug: "interface-vs-gateway-endpoint",
    title: "Interface Endpoint vs Gateway Endpoint vs GWLB Endpoint",
    summary:
      "3 loại VPC endpoint khác nhau — biết khi nào dùng loại nào.",
    tags: ["vpc", "endpoint", "privatelink", "gateway-endpoint"],
    columns: ["Interface Endpoint", "Gateway Endpoint", "GWLB Endpoint"],
    rows: [
      {
        attribute: "Cơ chế",
        values: [
          "ENI với private IP trong subnet, dùng PrivateLink",
          "Route table entry trỏ tới gateway, cho S3 & DynamoDB",
          "ENI intercept traffic rồi route tới Gateway Load Balancer",
        ],
      },
      {
        attribute: "Service hỗ trợ",
        values: [
          "Hầu hết AWS service + third-party + AWS Marketplace",
          "CHỈ S3 và DynamoDB",
          "Third-party appliance (firewall, IDS/IPS)",
        ],
      },
      {
        attribute: "Chi phí",
        values: ["Trả phí theo giờ + GB data", "Miễn phí", "Trả phí theo giờ + GB data"],
      },
      {
        attribute: "Security",
        values: [
          "Security Group + Endpoint Policy",
          "Endpoint Policy (không SG)",
          "Không hỗ trợ SG hoặc endpoint policy",
        ],
      },
      {
        attribute: "Cross-region / VPN / DX",
        values: [
          "Có — access qua VPN, DX, VPC peering (intra-region Nitro, inter-region any)",
          "Chỉ trong VPC, không qua peering/VPN/DX",
          "Chỉ trong VPC",
        ],
      },
      {
        attribute: "IP protocol",
        values: ["IPv4 TCP only", "IPv4 only", "IPv4 only"],
      },
    ],
    verdict:
      "S3/DynamoDB private access miễn phí → Gateway Endpoint. Các service khác qua PrivateLink → Interface Endpoint. Inline security appliance → GWLB Endpoint.",
  },
  {
    slug: "waf-shield-basic-advanced",
    title: "WAF vs Shield Basic vs Shield Advanced",
    summary:
      "3 tầng bảo vệ DDoS và web attack — biết scope và chi phí từng loại.",
    tags: ["waf", "shield", "ddos", "security"],
    columns: ["AWS WAF", "Shield Basic", "Shield Advanced"],
    rows: [
      {
        attribute: "Bảo vệ gì",
        values: [
          "Layer 7: SQL injection, XSS, rate-limit, IP block, geo-match",
          "Layer 3/4: SYN/UDP flood, reflection attack — tự động cho mọi AWS resource",
          "Layer 3/4/7 nâng cao: DDoS lớn hơn, near real-time notification, DRT support",
        ],
      },
      {
        attribute: "Tích hợp",
        values: [
          "CloudFront, ALB, API Gateway, AppSync",
          "Tự động bật cho mọi AWS resource",
          "EC2, ELB, CloudFront, Global Accelerator, Route 53",
        ],
      },
      {
        attribute: "Chi phí",
        values: [
          "Per Web ACL + per rule + per request",
          "Miễn phí (tự động bật)",
          "$3,000/tháng/org + DT-Premium fee; bao gồm WAF miễn phí",
        ],
      },
      {
        attribute: "DDoS Response Team",
        values: ["Không", "Không", "Có (cần Business/Enterprise Support)"],
      },
      {
        attribute: "Cost protection",
        values: ["Không", "Không", "Có — hoàn phí scale do DDoS"],
      },
    ],
    verdict:
      "Web app cần filter request → WAF. DDoS cơ bản → Shield Basic (free, tự động). Mission-critical cần DRT + cost protection → Shield Advanced.",
  },
  {
    slug: "kms-vs-cloudhsm",
    title: "KMS vs CloudHSM",
    summary:
      "Hai service quản lý key mã hóa — shared HSM vs dedicated HSM.",
    tags: ["kms", "cloudhsm", "encryption", "security"],
    columns: ["AWS KMS", "AWS CloudHSM"],
    rows: [
      {
        attribute: "HSM type",
        values: ["Shared, multi-tenant (FIPS 140-2 Level 2)", "Dedicated, single-tenant (FIPS 140-2 Level 3)"],
      },
      {
        attribute: "Key management",
        values: ["AWS quản lý HSM, bạn quản lý key policy", "Bạn quản lý cả HSM và key"],
      },
      {
        attribute: "Key types",
        values: ["Symmetric (AES-256), Asymmetric (RSA/ECC), HMAC", "Symmetric, Asymmetric, custom key types"],
      },
      {
        attribute: "Max data encrypt trực tiếp",
        values: ["4 KB (dùng envelope encryption cho lớn hơn)", "Không giới hạn (encrypt trực tiếp trên HSM)"],
      },
      {
        attribute: "SSL/TLS offload",
        values: ["Không hỗ trợ", "Có — offload SSL/TLS processing"],
      },
      {
        attribute: "Tích hợp AWS service",
        values: ["Native với hầu hết service (S3, EBS, RDS, Lambda...)", "Qua custom key store trong KMS, hoặc trực tiếp"],
      },
      {
        attribute: "Use case",
        values: [
          "Encrypt data cho AWS service, key rotation, audit qua CloudTrail",
          "FIPS 140-2 Level 3 compliance, SSL offload, Oracle TDE, CA private key",
        ],
      },
    ],
    verdict:
      "Hầu hết use case → KMS. Cần FIPS Level 3, SSL offload, hoặc full control HSM → CloudHSM.",
  },
  {
    slug: "rds-scaling-patterns",
    title: "RDS Read Replica vs Multi-AZ vs Vertical Scaling vs ElastiCache",
    summary:
      "4 cách tăng performance RDS — mỗi cách giải quyết vấn đề khác nhau.",
    tags: ["rds", "read-replica", "multi-az", "elasticache", "scaling"],
    columns: ["Read Replica", "Multi-AZ", "Vertical Scaling", "ElastiCache"],
    rows: [
      {
        attribute: "Mục đích",
        values: [
          "Scale read horizontally",
          "HA / automatic failover",
          "Tăng CPU/memory/IOPS",
          "Cache read, giảm tải DB",
        ],
      },
      {
        attribute: "Replication",
        values: [
          "Async (có lag)",
          "Sync (non-Aurora) / Async (Aurora)",
          "N/A",
          "N/A (app quản cache)",
        ],
      },
      {
        attribute: "Đọc/ghi",
        values: [
          "Read-only (có thể promote thành primary)",
          "Standby không đọc được (trừ Multi-AZ Cluster)",
          "Cả read + write tăng",
          "Read từ cache, write vẫn vào DB",
        ],
      },
      {
        attribute: "Downtime",
        values: [
          "Không (tạo replica online)",
          "Failover 60-120s",
          "Có downtime (ít hơn nếu Multi-AZ)",
          "Không",
        ],
      },
      {
        attribute: "Khi nào chọn",
        values: [
          "Read-heavy, reporting, analytics query",
          "Production DB cần HA, compliance",
          "Cần thêm write capacity, initial sizing sai",
          "Cùng data đọc lặp lại nhiều, hot key, session store",
        ],
      },
    ],
    verdict:
      "Read-heavy + data thay đổi nhiều → Read Replica. HA bắt buộc → Multi-AZ. Cần thêm write + read → Vertical Scale. Cùng query lặp lại → ElastiCache.",
  },
  {
    slug: "dynamodb-scaling-patterns",
    title: "DynamoDB RCU vs DAX vs Secondary Indexes vs ElastiCache",
    summary:
      "4 cách tối ưu read performance cho DynamoDB.",
    tags: ["dynamodb", "dax", "gsi", "elasticache", "scaling"],
    columns: ["Scale RCU", "DAX", "Secondary Indexes", "ElastiCache"],
    rows: [
      {
        attribute: "Cách hoạt động",
        values: [
          "Tăng Read Capacity Units (provisioned) hoặc dùng on-demand",
          "In-memory cache, API-compatible với DynamoDB",
          "GSI/LSI cho query pattern khác primary key",
          "External cache (Redis/Memcached)",
        ],
      },
      {
        attribute: "Latency",
        values: [
          "ms (single-digit)",
          "Microsecond (µs)",
          "ms (vẫn bound by RCU)",
          "Sub-millisecond",
        ],
      },
      {
        attribute: "Code change",
        values: [
          "Không",
          "Minimal (đổi endpoint)",
          "Không (query index thay table)",
          "Significant (cache logic)",
        ],
      },
      {
        attribute: "Khi nào chọn",
        values: [
          "Read cao + data thay đổi nhiều, không phù hợp cache",
          "Hot key, microsecond latency, read-heavy, không cần strongly consistent",
          "Query theo non-primary key attribute, tránh full scan",
          "Cần Redis/Memcached features, hoặc DAX không available ở region",
        ],
      },
      {
        attribute: "Hạn chế",
        values: [
          "On-demand có thể đắt nếu spike thường xuyên",
          "Không hỗ trợ strongly consistent read, stale data possible",
          "GSI: 20/table, LSI: 5/table (tạo khi tạo table)",
          "Phải tự quản cache invalidation",
        ],
      },
    ],
    verdict:
      "Hot key + microsecond read → DAX. Query pattern mới → GSI. Tổng read cao + data dynamic → Scale RCU. Cần Redis features → ElastiCache.",
  },
  {
    slug: "kinesis-vs-sqs",
    title: "Kinesis Data Streams vs SQS",
    summary:
      "Stream processing vs message queue — hai mô hình khác nhau.",
    tags: ["kinesis", "sqs", "streaming", "messaging"],
    columns: ["Kinesis Data Streams", "Amazon SQS"],
    rows: [
      {
        attribute: "Mô hình",
        values: [
          "Real-time data stream, multi-consumer, replay",
          "Message queue, single consumer group, delete-after-read",
        ],
      },
      {
        attribute: "Ordering",
        values: [
          "Per-shard ordering (luôn đảm bảo)",
          "Standard: best-effort; FIFO: strict ordering per MessageGroupId",
        ],
      },
      {
        attribute: "Retention",
        values: [
          "24h default, tối đa 365 ngày — consumer có thể replay",
          "1 phút – 14 ngày, message bị xóa sau khi xử lý",
        ],
      },
      {
        attribute: "Consumer",
        values: [
          "Nhiều consumer đọc cùng data (mỗi consumer offset riêng)",
          "1 consumer xử lý 1 message (message invisible sau khi poll)",
        ],
      },
      {
        attribute: "Throughput",
        values: [
          "Shard-based: 1 MB/s in, 2 MB/s out per shard",
          "Standard: unlimited; FIFO: 300 TPS (3,000 batch, 70,000 high-throughput)",
        ],
      },
      {
        attribute: "Scaling",
        values: [
          "Thêm shard (resharding)",
          "Tự động (Standard), không cần quản lý",
        ],
      },
      {
        attribute: "Use case",
        values: [
          "Real-time analytics, CDC, log aggregation, multi-consumer, replay cần",
          "Decouple microservices, buffer, retry với DLQ, exactly-once (FIFO)",
        ],
      },
    ],
    verdict:
      "Cần replay + multi-consumer + real-time → Kinesis. Decouple + buffer + retry → SQS. FIFO ordering → SQS FIFO hoặc Kinesis (per-shard).",
  },
  {
    slug: "s3-transfer-methods",
    title: "S3 Transfer Acceleration vs Direct Connect vs VPN vs Snow Family",
    summary:
      "Chọn phương thức transfer data phù hợp theo bandwidth, volume và yêu cầu.",
    tags: ["s3", "transfer-acceleration", "direct-connect", "vpn", "snowball"],
    columns: ["S3 Transfer Acceleration", "Direct Connect", "VPN", "Snow Family"],
    rows: [
      {
        attribute: "Đường truyền",
        values: [
          "Public Internet → CloudFront Edge → S3",
          "Dedicated private line",
          "Encrypted qua public Internet (IPsec)",
          "Offline — ship thiết bị vật lý",
        ],
      },
      {
        attribute: "Bandwidth",
        values: [
          "Tùy Internet, tăng tốc qua Edge",
          "1/10/100 Gbps, ổn định",
          "Tùy Internet, variable",
          "N/A — physical transfer",
        ],
      },
      {
        attribute: "Setup time",
        values: [
          "Phút (bật trên bucket)",
          "Tuần-tháng (physical connection)",
          "Phút-giờ",
          "Ngày (order + ship device)",
        ],
      },
      {
        attribute: "Volume phù hợp",
        values: [
          "GB-TB, distributed users, ongoing",
          "TB+, ongoing, high bandwidth",
          "GB-TB, encrypted, quick setup",
          "TB-PB, one-time hoặc limited bandwidth",
        ],
      },
      {
        attribute: "Khi nào chọn",
        values: [
          "Upload từ nhiều location, >25 Mbps available, tăng tốc S3",
          "Ongoing high-volume, cần private + consistent latency",
          "Quick encrypted connection, low-moderate bandwidth",
          ">1 tuần qua Internet, hoặc >10 PB (Snowmobile)",
        ],
      },
    ],
    verdict:
      "Distributed upload nhanh → S3 TA. Private + ongoing → Direct Connect. Quick encrypted → VPN. Offline PB-scale → Snow Family.",
  },
];
