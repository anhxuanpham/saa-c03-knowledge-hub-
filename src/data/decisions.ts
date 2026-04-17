export interface DecisionNode {
  id: string;
  question?: string;
  answer?: string;
  detail?: string;
  options?: { label: string; next: string }[];
}

export interface DecisionTree {
  slug: string;
  title: string;
  summary: string;
  tags: string[];
  root: string;
  nodes: Record<string, DecisionNode>;
}

export const decisions: DecisionTree[] = [
  {
    slug: "choose-storage",
    title: "Chọn Storage phù hợp",
    summary:
      "Đi từ loại dữ liệu + yêu cầu truy cập để chọn S3 / EBS / EFS / FSx / Instance Store.",
    tags: ["storage"],
    root: "q1",
    nodes: {
      q1: {
        id: "q1",
        question: "Loại dữ liệu?",
        options: [
          { label: "Object (file độc lập, blob)", next: "q-object" },
          { label: "Block (attach vào 1 EC2)", next: "q-block" },
          { label: "File system chia sẻ nhiều EC2", next: "q-file" },
          { label: "Temporary / cache trên host", next: "a-instance-store" },
        ],
      },
      "q-object": {
        id: "q-object",
        question: "Access pattern?",
        options: [
          { label: "Hot (thường xuyên)", next: "a-s3-standard" },
          { label: "Không rõ pattern", next: "a-s3-intelligent" },
          { label: "Monthly access", next: "a-s3-ia" },
          { label: "Archive, chấp nhận retrieval chậm", next: "q-archive" },
        ],
      },
      "q-archive": {
        id: "q-archive",
        question: "Retrieval time yêu cầu?",
        options: [
          { label: "Milliseconds", next: "a-s3-glacier-instant" },
          { label: "Phút – giờ", next: "a-s3-glacier-flex" },
          { label: "Ngày, giữ 7+ năm", next: "a-s3-deep" },
        ],
      },
      "q-block": {
        id: "q-block",
        question: "Yêu cầu?",
        options: [
          { label: "Persistent, general purpose", next: "a-ebs-gp3" },
          { label: "IOPS cực cao, DB enterprise", next: "a-ebs-io2" },
          { label: "Throughput lớn (big data)", next: "a-ebs-st1" },
          { label: "Ephemeral, NVMe siêu nhanh", next: "a-instance-store" },
        ],
      },
      "q-file": {
        id: "q-file",
        question: "OS & workload?",
        options: [
          { label: "Linux / POSIX NFS", next: "a-efs" },
          { label: "Windows / SMB", next: "a-fsx-windows" },
          { label: "HPC / ML high throughput", next: "a-fsx-lustre" },
          { label: "NetApp ONTAP/SnapMirror", next: "a-fsx-ontap" },
        ],
      },
      "a-s3-standard": {
        id: "a-s3-standard",
        answer: "S3 Standard",
        detail: "Data hot, 99.99% availability, 11 9's durability.",
      },
      "a-s3-intelligent": {
        id: "a-s3-intelligent",
        answer: "S3 Intelligent-Tiering",
        detail: "AWS tự chuyển tier, phí monitoring nhỏ, tối ưu khi không biết pattern.",
      },
      "a-s3-ia": {
        id: "a-s3-ia",
        answer: "S3 Standard-IA (hoặc One Zone-IA nếu chấp nhận 1 AZ)",
        detail: "Min duration 30 ngày, retrieval fee. One Zone-IA rẻ hơn ~20% nhưng mất nếu AZ hỏng.",
      },
      "a-s3-glacier-instant": {
        id: "a-s3-glacier-instant",
        answer: "S3 Glacier Instant Retrieval",
        detail: "Archive vẫn truy cập millisecond. Min 90 ngày.",
      },
      "a-s3-glacier-flex": {
        id: "a-s3-glacier-flex",
        answer: "S3 Glacier Flexible Retrieval",
        detail: "Expedited 1–5 phút, Standard 3–5h, Bulk 5–12h free. Min 90 ngày.",
      },
      "a-s3-deep": {
        id: "a-s3-deep",
        answer: "S3 Glacier Deep Archive",
        detail: "Rẻ nhất. Standard 12h, Bulk 48h. Min 180 ngày. Compliance 7–10 năm.",
      },
      "a-ebs-gp3": {
        id: "a-ebs-gp3",
        answer: "EBS gp3",
        detail: "3,000 IOPS + 125 MB/s baseline, provision tới 16k IOPS / 1 GB/s độc lập với size.",
      },
      "a-ebs-io2": {
        id: "a-ebs-io2",
        answer: "EBS io2 Block Express",
        detail: "Tới 256k IOPS, 4 GB/s, sub-ms. Dành cho SAP HANA, Oracle, SQL Server enterprise.",
      },
      "a-ebs-st1": {
        id: "a-ebs-st1",
        answer: "EBS st1 (throughput optimized HDD)",
        detail: "Big data, log processing. Không dùng cho boot volume.",
      },
      "a-instance-store": {
        id: "a-instance-store",
        answer: "Instance Store (NVMe local)",
        detail: "Free, siêu nhanh, nhưng MẤT khi stop/terminate. Dùng cho cache, buffer, temp data.",
      },
      "a-efs": {
        id: "a-efs",
        answer: "Amazon EFS",
        detail: "NFS multi-AZ, elastic throughput. IA/One Zone storage class cho file ít truy cập.",
      },
      "a-fsx-windows": {
        id: "a-fsx-windows",
        answer: "FSx for Windows File Server",
        detail: "SMB + AD integration, DFS namespace. Single/Multi-AZ.",
      },
      "a-fsx-lustre": {
        id: "a-fsx-lustre",
        answer: "FSx for Lustre",
        detail: "HPC, ML training. Link với S3 (lazy-load / export). Persistent or Scratch.",
      },
      "a-fsx-ontap": {
        id: "a-fsx-ontap",
        answer: "FSx for NetApp ONTAP",
        detail: "Workload đang chạy ONTAP on-prem, cần SnapMirror/SnapVault, multi-protocol.",
      },
    },
  },
  {
    slug: "choose-database",
    title: "Chọn Database phù hợp",
    summary: "Relational, NoSQL, graph, in-memory — mỗi nhóm có use case rõ.",
    tags: ["database"],
    root: "q1",
    nodes: {
      q1: {
        id: "q1",
        question: "Model dữ liệu?",
        options: [
          { label: "Relational (SQL, join phức tạp)", next: "q-sql" },
          { label: "Key-value / document", next: "q-kv" },
          { label: "In-memory cache", next: "q-cache" },
          { label: "Graph (quan hệ nhiều hop)", next: "a-neptune" },
          { label: "Time-series (IoT, metrics)", next: "a-timestream" },
          { label: "Ledger / audit immutable", next: "a-qldb" },
          { label: "Data warehouse OLAP", next: "a-redshift" },
        ],
      },
      "q-sql": {
        id: "q-sql",
        question: "Yêu cầu?",
        options: [
          { label: "Engine Oracle / SQL Server / MariaDB", next: "a-rds-classic" },
          { label: "MySQL/Postgres với performance/global cao", next: "a-aurora" },
          { label: "Serverless, pattern spiky", next: "a-aurora-serverless" },
        ],
      },
      "q-kv": {
        id: "q-kv",
        question: "Đặc tính?",
        options: [
          { label: "High scale, low-latency, document", next: "a-ddb" },
          { label: "Microsecond access cần cho item hot", next: "a-ddb-dax" },
          { label: "MongoDB-compatible với aggregation phức tạp", next: "a-docdb" },
          { label: "Cassandra workload", next: "a-keyspaces" },
        ],
      },
      "q-cache": {
        id: "q-cache",
        question: "Feature cần?",
        options: [
          { label: "Data structure phức tạp, persist, pub/sub", next: "a-redis" },
          { label: "Đơn giản, object cache, multi-thread", next: "a-memcached" },
          { label: "Redis API + persistence 11 9's (primary DB)", next: "a-memorydb" },
        ],
      },
      "a-rds-classic": {
        id: "a-rds-classic",
        answer: "Amazon RDS",
        detail: "Multi-AZ cho HA, Read Replica cho scale read. Pick MariaDB cho open source rẻ, SQL Server/Oracle khi có license.",
      },
      "a-aurora": {
        id: "a-aurora",
        answer: "Amazon Aurora",
        detail: "Compatible MySQL/Postgres, 5x/3x performance, 15 replica, Global Database multi-region.",
      },
      "a-aurora-serverless": {
        id: "a-aurora-serverless",
        answer: "Aurora Serverless v2",
        detail: "Scale ACU liên tục 0.5–128, pay-per-use. Phù hợp dev/test hoặc workload biến động.",
      },
      "a-ddb": {
        id: "a-ddb",
        answer: "DynamoDB",
        detail: "NoSQL serverless, single-digit ms. Global Tables active-active multi-region.",
      },
      "a-ddb-dax": {
        id: "a-ddb-dax",
        answer: "DynamoDB + DAX",
        detail: "DAX (in-memory cache cho DDB) đưa read xuống microsecond. Chỉ dùng khi read-heavy key hot.",
      },
      "a-docdb": {
        id: "a-docdb",
        answer: "Amazon DocumentDB",
        detail: "MongoDB 4.0/5.0 compatible, storage layer giống Aurora.",
      },
      "a-keyspaces": {
        id: "a-keyspaces",
        answer: "Amazon Keyspaces",
        detail: "Cassandra-compatible managed, serverless.",
      },
      "a-redis": {
        id: "a-redis",
        answer: "ElastiCache for Redis",
        detail: "Sorted set, pub/sub, geospatial, cluster mode. TTL, persistence (snapshot/AOF).",
      },
      "a-memcached": {
        id: "a-memcached",
        answer: "ElastiCache for Memcached",
        detail: "Multi-thread, horizontal scale, không persistent, không TLS native.",
      },
      "a-memorydb": {
        id: "a-memorydb",
        answer: "MemoryDB for Redis",
        detail: "Redis API + durability 11 9's — dùng được như primary DB, không chỉ cache.",
      },
      "a-neptune": {
        id: "a-neptune",
        answer: "Amazon Neptune",
        detail: "Graph DB (Gremlin, SPARQL, openCypher). Fraud detection, social graph, knowledge graph.",
      },
      "a-timestream": {
        id: "a-timestream",
        answer: "Amazon Timestream",
        detail: "Serverless time-series, auto-tier memory → magnetic. IoT, DevOps metrics.",
      },
      "a-qldb": {
        id: "a-qldb",
        answer: "Amazon QLDB",
        detail: "Immutable, cryptographically verifiable journal. Audit, supply chain.",
      },
      "a-redshift": {
        id: "a-redshift",
        answer: "Amazon Redshift",
        detail: "Data warehouse PB-scale, columnar. Redshift Spectrum query trực tiếp S3.",
      },
    },
  },
  {
    slug: "connect-on-prem",
    title: "Connect On-Premise ↔ AWS",
    summary: "VPN, Direct Connect, Transit Gateway, Site-to-Site, Client VPN.",
    tags: ["networking", "hybrid"],
    root: "q1",
    nodes: {
      q1: {
        id: "q1",
        question: "Số user / site?",
        options: [
          { label: "Remote worker cá nhân", next: "a-client-vpn" },
          { label: "1 site ↔ 1 VPC, OK qua Internet", next: "a-s2s-vpn" },
          { label: "Nhiều VPC / nhiều site", next: "q-scale" },
          { label: "Băng thông lớn & latency ổn định", next: "q-dx" },
        ],
      },
      "q-scale": {
        id: "q-scale",
        question: "Có cần transit routing (VPC↔VPC, on-prem↔VPC)?",
        options: [
          { label: "Có, scale nhiều VPC/VPN", next: "a-tgw" },
          { label: "Ít, chỉ vài VPC pair", next: "a-peering" },
        ],
      },
      "q-dx": {
        id: "q-dx",
        question: "Cần mã hóa trên DX?",
        options: [
          { label: "Có (compliance)", next: "a-dx-vpn" },
          { label: "Không, chỉ cần bandwidth/latency", next: "a-dx" },
        ],
      },
      "a-client-vpn": {
        id: "a-client-vpn",
        answer: "AWS Client VPN",
        detail: "OpenVPN-based, remote user kết nối VPC (và on-prem qua TGW). Auth AD/SAML/mutual TLS.",
      },
      "a-s2s-vpn": {
        id: "a-s2s-vpn",
        answer: "Site-to-Site VPN",
        detail: "IPsec 2 tunnel HA qua Internet. Setup nhanh, chi phí thấp. Dùng tạm trong lúc DX provision.",
      },
      "a-peering": {
        id: "a-peering",
        answer: "VPC Peering",
        detail: "1-1, non-transitive. Up tới 125 peering / VPC, CIDR không được overlap.",
      },
      "a-tgw": {
        id: "a-tgw",
        answer: "Transit Gateway",
        detail: "Hub trung tâm, kết nối VPC + VPN + DX + TGW peering khác region. Route table phân isolation.",
      },
      "a-dx": {
        id: "a-dx",
        answer: "Direct Connect",
        detail: "Private fiber 1/10/100 Gbps, latency ổn định, rẻ hơn khi data-out nhiều. Provision 1-3 tháng.",
      },
      "a-dx-vpn": {
        id: "a-dx-vpn",
        answer: "Direct Connect + VPN (hoặc MACsec)",
        detail: "DX cho bandwidth, VPN over DX để mã hóa. Hoặc MACsec nếu router hỗ trợ (10/100 Gbps).",
      },
    },
  },
  {
    slug: "choose-messaging",
    title: "Chọn Messaging / Streaming",
    summary: "SQS vs SNS vs EventBridge vs Kinesis vs MQ theo pattern.",
    tags: ["integration"],
    root: "q1",
    nodes: {
      q1: {
        id: "q1",
        question: "Pattern chính?",
        options: [
          { label: "Decouple 2 service (1 producer → 1 worker pool)", next: "q-queue" },
          { label: "Fan-out broadcast (1 event → N subscriber)", next: "a-sns" },
          { label: "Event-driven routing qua nhiều rule / SaaS", next: "a-eventbridge" },
          { label: "Stream, replay, multi-consumer với offset", next: "a-kinesis" },
          { label: "Lift-and-shift legacy JMS/AMQP", next: "a-mq" },
        ],
      },
      "q-queue": {
        id: "q-queue",
        question: "Ordering quan trọng?",
        options: [
          { label: "Không, best-effort OK", next: "a-sqs-std" },
          { label: "Strict FIFO + dedup", next: "a-sqs-fifo" },
        ],
      },
      "a-sqs-std": {
        id: "a-sqs-std",
        answer: "SQS Standard",
        detail: "Unlimited TPS, best-effort order, at-least-once. DLQ cho message lỗi.",
      },
      "a-sqs-fifo": {
        id: "a-sqs-fifo",
        answer: "SQS FIFO",
        detail: "300 TPS (3k batching, 70k high-throughput). MessageGroupId giữ order per group, dedup 5 phút.",
      },
      "a-sns": {
        id: "a-sns",
        answer: "SNS",
        detail: "Fan-out tới SQS/Lambda/HTTP/email/SMS. FIFO topic + SQS FIFO để giữ order.",
      },
      "a-eventbridge": {
        id: "a-eventbridge",
        answer: "EventBridge",
        detail: "Rule matching, SaaS partner, schedule, archive/replay. 30+ target native.",
      },
      "a-kinesis": {
        id: "a-kinesis",
        answer: "Kinesis Data Streams",
        detail: "Shard-based, retention 1–365 ngày, replay được. Firehose cho load vào S3/Redshift/OpenSearch.",
      },
      "a-mq": {
        id: "a-mq",
        answer: "Amazon MQ",
        detail: "ActiveMQ hoặc RabbitMQ managed. Khi app dùng JMS/AMQP/STOMP/MQTT native.",
      },
    },
  },
  {
    slug: "design-ha-dr",
    title: "Chọn chiến lược DR theo RTO/RPO",
    summary: "Backup & Restore, Pilot Light, Warm Standby, Multi-Site.",
    tags: ["dr", "ha"],
    root: "q1",
    nodes: {
      q1: {
        id: "q1",
        question: "RTO/RPO yêu cầu?",
        options: [
          { label: "Giờ – ngày (tiết kiệm chi phí)", next: "a-backup" },
          { label: "Phút (chấp nhận downtime ngắn)", next: "q-pl-vs-ws" },
          { label: "Giây / gần 0 (mission-critical)", next: "a-multisite" },
        ],
      },
      "q-pl-vs-ws": {
        id: "q-pl-vs-ws",
        question: "Ngân sách?",
        options: [
          { label: "Nhỏ — chạy minimal ở DR region", next: "a-pilot" },
          { label: "Vừa — giữ stack scale nhỏ chờ", next: "a-warm" },
        ],
      },
      "a-backup": {
        id: "a-backup",
        answer: "Backup & Restore",
        detail: "AWS Backup / S3 CRR / AMI copy cross-region. Khôi phục từ snapshot khi DR. Rẻ nhất, RTO giờ.",
      },
      "a-pilot": {
        id: "a-pilot",
        answer: "Pilot Light",
        detail: "Giữ data replication live (RDS cross-region RR, DDB Global Table) + core infra stopped. Khi DR, bật scale.",
      },
      "a-warm": {
        id: "a-warm",
        answer: "Warm Standby",
        detail: "Stack đầy đủ chạy quy mô nhỏ ở DR region. Failover: scale lên + đổi DNS Route 53.",
      },
      "a-multisite": {
        id: "a-multisite",
        answer: "Multi-Site Active/Active",
        detail: "Cả 2 region serve traffic. Route 53 latency/weighted, data sync 2 chiều (Aurora Global write-forwarding, DDB Global). RTO/RPO ~ 0.",
      },
    },
  },
  {
    slug: "choose-compute",
    title: "Chọn Compute phù hợp",
    summary: "EC2 → ECS → Fargate → Lambda — scale của managed.",
    tags: ["compute"],
    root: "q1",
    nodes: {
      q1: {
        id: "q1",
        question: "Workload?",
        options: [
          { label: "Event-driven, < 15 phút", next: "a-lambda" },
          { label: "Container, không muốn quản server", next: "q-k8s" },
          { label: "App chạy liên tục, cần tùy biến OS", next: "q-ec2" },
          { label: "Batch processing job", next: "a-batch" },
        ],
      },
      "q-k8s": {
        id: "q-k8s",
        question: "Đã dùng Kubernetes?",
        options: [
          { label: "Có, giữ K8s chuẩn", next: "a-eks-fargate" },
          { label: "Không, AWS-native OK", next: "a-ecs-fargate" },
        ],
      },
      "q-ec2": {
        id: "q-ec2",
        question: "Mô hình sử dụng?",
        options: [
          { label: "24/7 steady, cam kết 1-3 năm", next: "a-ec2-ri-sp" },
          { label: "Fault-tolerant, tiết kiệm tới 90%", next: "a-ec2-spot" },
          { label: "Spiky, không đoán được", next: "a-ec2-ondemand" },
          { label: "Compliance dedicated hardware", next: "a-ec2-dedicated" },
        ],
      },
      "a-lambda": {
        id: "a-lambda",
        answer: "AWS Lambda",
        detail: "Serverless, ms billing, auto scale tới 1000 concurrent mặc định. Event source: API GW, S3, SQS, EventBridge...",
      },
      "a-ecs-fargate": {
        id: "a-ecs-fargate",
        answer: "ECS on Fargate",
        detail: "Container AWS-native, không quản server. Billing theo vCPU-sec + GB-sec.",
      },
      "a-eks-fargate": {
        id: "a-eks-fargate",
        answer: "EKS on Fargate",
        detail: "K8s chuẩn, pod chạy trên Fargate. Control plane $0.10/h. Multi-cloud portable.",
      },
      "a-ec2-ri-sp": {
        id: "a-ec2-ri-sp",
        answer: "EC2 + Savings Plans hoặc Reserved Instances",
        detail: "Compute Savings Plan linh hoạt hơn RI. Tiết kiệm 40–72%.",
      },
      "a-ec2-spot": {
        id: "a-ec2-spot",
        answer: "EC2 Spot (+ Spot Fleet)",
        detail: "Giảm tới 90% vs On-Demand. Dùng cho stateless worker, ML training, batch — app phải chịu được interrupt 2 phút notice.",
      },
      "a-ec2-ondemand": {
        id: "a-ec2-ondemand",
        answer: "EC2 On-Demand",
        detail: "Pay-per-use, không cam kết. Phù hợp workload ngắn hạn, spiky không đoán được.",
      },
      "a-ec2-dedicated": {
        id: "a-ec2-dedicated",
        answer: "Dedicated Host / Dedicated Instance",
        detail: "Dedicated Host: tiếp cận hardware (BYOL Oracle/SQL Server). Dedicated Instance: chỉ chung account bạn.",
      },
      "a-batch": {
        id: "a-batch",
        answer: "AWS Batch",
        detail: "Orchestrate batch jobs trên EC2/Fargate/Spot. Queue + job definition + compute env.",
      },
    },
  },
  {
    slug: "choose-caching",
    title: "Chọn Caching Strategy",
    summary: "ElastiCache Redis vs Memcached vs DAX vs CloudFront cache — tuỳ workload.",
    tags: ["caching", "performance"],
    root: "q1",
    nodes: {
      q1: {
        id: "q1",
        question: "Cần cache gì?",
        options: [
          { label: "DynamoDB read-heavy, hot key", next: "a-dax" },
          { label: "Application data (session, leaderboard, pub/sub)", next: "q-redis-vs-memcached" },
          { label: "Static content / API response ở edge", next: "a-cloudfront" },
          { label: "Database query result (RDS/Aurora)", next: "q-redis-vs-memcached" },
        ],
      },
      "q-redis-vs-memcached": {
        id: "q-redis-vs-memcached",
        question: "Cần feature gì?",
        options: [
          { label: "Data structure phức tạp, persistence, replication, pub/sub", next: "a-redis" },
          { label: "Simple key-value, multi-thread, không cần persist", next: "a-memcached" },
          { label: "Redis API + durability 11 9's (dùng như primary DB)", next: "a-memorydb" },
        ],
      },
      "a-dax": {
        id: "a-dax",
        answer: "DynamoDB DAX",
        detail: "In-memory cache chuyên cho DynamoDB. Microsecond read latency. Transparent — không đổi code app (chỉ đổi endpoint).",
      },
      "a-redis": {
        id: "a-redis",
        answer: "ElastiCache for Redis",
        detail: "Sub-ms latency. Sorted Set, Geo, Stream, Pub/Sub. Cluster mode tới 500 shard. Snapshot + AOF persistence. Multi-AZ failover.",
      },
      "a-memcached": {
        id: "a-memcached",
        answer: "ElastiCache for Memcached",
        detail: "Multi-thread, horizontal scale. Không persistence, không replication. Phù hợp object cache đơn giản, HTML fragment.",
      },
      "a-memorydb": {
        id: "a-memorydb",
        answer: "MemoryDB for Redis",
        detail: "Redis API + durability 11 9's + Multi-AZ transaction log. Dùng được như primary database, không chỉ cache.",
      },
      "a-cloudfront": {
        id: "a-cloudfront",
        answer: "CloudFront Cache",
        detail: "CDN edge cache cho static/dynamic content. Cache policy + origin request policy. Invalidation khi cần refresh.",
      },
    },
  },
  {
    slug: "choose-migration-tool",
    title: "Chọn Migration Tool",
    summary: "DMS, DataSync, Snow Family, Transfer Family, MGN — tuỳ loại data và volume.",
    tags: ["migration"],
    root: "q1",
    nodes: {
      q1: {
        id: "q1",
        question: "Migrate cái gì?",
        options: [
          { label: "Database (schema + data)", next: "q-db-migration" },
          { label: "File / object (NFS, SMB, HDFS, S3)", next: "q-file-migration" },
          { label: "Server / VM (lift-and-shift)", next: "a-mgn" },
          { label: "File qua SFTP/FTP từ partner", next: "a-transfer-family" },
        ],
      },
      "q-db-migration": {
        id: "q-db-migration",
        question: "Cùng engine hay khác engine?",
        options: [
          { label: "Cùng engine (MySQL → MySQL, Oracle → Oracle)", next: "a-dms-homo" },
          { label: "Khác engine (Oracle → Aurora, SQL Server → Postgres)", next: "a-dms-hetero" },
        ],
      },
      "q-file-migration": {
        id: "q-file-migration",
        question: "Volume dữ liệu?",
        options: [
          { label: "GB – TB, có bandwidth Internet/DX", next: "a-datasync" },
          { label: "TB – PB, bandwidth hạn chế hoặc offline", next: "a-snow" },
        ],
      },
      "a-dms-homo": {
        id: "a-dms-homo",
        answer: "AWS DMS (Homogeneous)",
        detail: "Migrate trực tiếp, không cần SCT. Full load + CDC cho ongoing replication. Minimal downtime.",
      },
      "a-dms-hetero": {
        id: "a-dms-hetero",
        answer: "AWS DMS + Schema Conversion Tool (SCT)",
        detail: "SCT convert schema/stored procedure trước, DMS migrate data. CDC cho ongoing sync.",
      },
      "a-datasync": {
        id: "a-datasync",
        answer: "AWS DataSync",
        detail: "Agent-based, tới 10 Gbps per agent. NFS/SMB/HDFS → S3/EFS/FSx. Scheduled sync, bandwidth throttle.",
      },
      "a-snow": {
        id: "a-snow",
        answer: "Snow Family (Snowball Edge / Snowmobile)",
        detail: "Snowball Edge: 80 TB per device. Snowmobile: 100 PB container. Ship vật lý khi bandwidth không đủ.",
      },
      "a-mgn": {
        id: "a-mgn",
        answer: "AWS Application Migration Service (MGN)",
        detail: "Lift-and-shift server → EC2. Agent replication liên tục, cutover nhanh. Thay thế CloudEndure Migration.",
      },
      "a-transfer-family": {
        id: "a-transfer-family",
        answer: "AWS Transfer Family",
        detail: "Managed SFTP/FTPS/FTP/AS2 server. File vào S3 hoặc EFS. B2B file exchange, partner integration.",
      },
    },
  },
  {
    slug: "choose-observability",
    title: "Chọn Observability Tool",
    summary: "CloudWatch vs CloudTrail vs Config vs X-Ray — mỗi tool trả lời câu hỏi khác nhau.",
    tags: ["observability", "monitoring"],
    root: "q1",
    nodes: {
      q1: {
        id: "q1",
        question: "Bạn cần trả lời câu hỏi gì?",
        options: [
          { label: "CPU bao nhiêu? App có lỗi? Khi nào scale?", next: "a-cloudwatch" },
          { label: "Ai làm gì? Ai xóa resource? API call audit?", next: "a-cloudtrail" },
          { label: "Resource có đúng cấu hình? SG mở port 22?", next: "a-config" },
          { label: "Request chậm ở đâu? Bottleneck microservice?", next: "a-xray" },
          { label: "Tổng hợp log từ nhiều account/region?", next: "q-log-aggregation" },
        ],
      },
      "q-log-aggregation": {
        id: "q-log-aggregation",
        question: "Đã dùng OpenSearch / ELK?",
        options: [
          { label: "Có, cần managed OpenSearch", next: "a-opensearch" },
          { label: "Không, CloudWatch đủ", next: "a-cloudwatch-cross" },
        ],
      },
      "a-cloudwatch": {
        id: "a-cloudwatch",
        answer: "Amazon CloudWatch",
        detail: "Metrics, Logs, Alarms, Dashboards. Custom metrics, Logs Insights query. Alarm → SNS/Lambda/Auto Scaling.",
      },
      "a-cloudtrail": {
        id: "a-cloudtrail",
        answer: "AWS CloudTrail",
        detail: "Ghi lại mọi API call: who, when, from where. Organization trail cho multi-account. Event History 90 ngày free.",
      },
      "a-config": {
        id: "a-config",
        answer: "AWS Config",
        detail: "Theo dõi cấu hình resource theo thời gian. Config Rules kiểm compliance. Auto-remediation qua SSM.",
      },
      "a-xray": {
        id: "a-xray",
        answer: "AWS X-Ray",
        detail: "Distributed tracing cho microservice. Service map, trace analysis, latency breakdown. Tích hợp Lambda, API GW, ECS.",
      },
      "a-opensearch": {
        id: "a-opensearch",
        answer: "Amazon OpenSearch Service",
        detail: "Managed Elasticsearch/OpenSearch. Log analytics, full-text search, dashboards (Kibana). Tích hợp Kinesis Firehose.",
      },
      "a-cloudwatch-cross": {
        id: "a-cloudwatch-cross",
        answer: "CloudWatch Cross-Account Observability",
        detail: "Monitoring account trung tâm xem metrics/logs/traces từ nhiều source account. Không cần tool bên ngoài.",
      },
    },
  },
  {
    slug: "choose-analytics",
    title: "Chọn Analytics Service",
    summary: "Athena vs Redshift vs EMR vs Glue vs QuickSight — tuỳ quy mô và use case.",
    tags: ["analytics", "data"],
    root: "q1",
    nodes: {
      q1: {
        id: "q1",
        question: "Bạn cần làm gì với data?",
        options: [
          { label: "Query ad-hoc trên S3 (SQL)", next: "a-athena" },
          { label: "Data warehouse PB-scale, BI phức tạp", next: "a-redshift" },
          { label: "ETL / data preparation", next: "q-etl" },
          { label: "Big data processing (Spark, Hadoop)", next: "a-emr" },
          { label: "Real-time streaming analytics", next: "q-streaming" },
          { label: "Dashboard / visualization", next: "a-quicksight" },
        ],
      },
      "q-etl": {
        id: "q-etl",
        question: "Quy mô ETL?",
        options: [
          { label: "Serverless, Spark-based, data catalog", next: "a-glue" },
          { label: "Simple transform trước khi load vào S3/Redshift", next: "a-firehose-transform" },
        ],
      },
      "q-streaming": {
        id: "q-streaming",
        question: "Cần gì?",
        options: [
          { label: "SQL trên streaming data", next: "a-kinesis-analytics" },
          { label: "Apache Flink managed", next: "a-managed-flink" },
        ],
      },
      "a-athena": {
        id: "a-athena",
        answer: "Amazon Athena",
        detail: "Serverless SQL query trực tiếp S3. Pay per query ($5/TB scanned). Dùng Glue Data Catalog. Parquet/ORC giảm cost.",
      },
      "a-redshift": {
        id: "a-redshift",
        answer: "Amazon Redshift",
        detail: "Data warehouse columnar PB-scale. Redshift Spectrum query S3. Redshift Serverless cho ad-hoc. Concurrency Scaling auto.",
      },
      "a-glue": {
        id: "a-glue",
        answer: "AWS Glue",
        detail: "Serverless ETL (Spark). Glue Data Catalog = Hive metastore. Crawler tự detect schema. Job bookmark cho incremental.",
      },
      "a-emr": {
        id: "a-emr",
        answer: "Amazon EMR",
        detail: "Managed Hadoop/Spark/Hive/Presto cluster. EC2 hoặc EKS hoặc Serverless. Big data processing PB-scale.",
      },
      "a-quicksight": {
        id: "a-quicksight",
        answer: "Amazon QuickSight",
        detail: "Serverless BI dashboard. SPICE in-memory engine. ML insights (anomaly, forecast). Embed vào app.",
      },
      "a-firehose-transform": {
        id: "a-firehose-transform",
        answer: "Kinesis Firehose + Lambda Transform",
        detail: "Firehose auto-deliver vào S3/Redshift/OpenSearch. Lambda transform inline trước khi load. Near real-time.",
      },
      "a-kinesis-analytics": {
        id: "a-kinesis-analytics",
        answer: "Kinesis Data Analytics (SQL)",
        detail: "SQL trên streaming data real-time. Input từ Kinesis Streams hoặc Firehose. Output tới S3/Redshift/Lambda.",
      },
      "a-managed-flink": {
        id: "a-managed-flink",
        answer: "Amazon Managed Service for Apache Flink",
        detail: "Managed Flink cho streaming phức tạp. Java/Scala/Python. Exactly-once processing. Tích hợp Kinesis/MSK.",
      },
    },
  },
];
