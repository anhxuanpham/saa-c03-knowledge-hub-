export interface LimitRow {
  service: string;
  attribute: string;
  value: string;
  note?: string;
  category:
    | "Compute"
    | "Storage"
    | "Database"
    | "Networking"
    | "Security"
    | "Integration"
    | "Serverless";
}

export const limits: LimitRow[] = [
  // Compute
  { service: "EC2", attribute: "vCPU per region (default)", value: "Soft limit, tùy family (G: 32, R/C: 64...)", note: "Request tăng qua Service Quotas", category: "Compute" },
  { service: "EC2", attribute: "Security Groups per ENI", value: "5 (có thể request lên 16)", category: "Compute" },
  { service: "EC2", attribute: "Rules per Security Group", value: "60 inbound + 60 outbound mặc định", category: "Compute" },
  { service: "EC2", attribute: "EBS volumes attach", value: "Tới ~28 (Nitro) theo instance type", category: "Compute" },
  { service: "EBS gp3", attribute: "IOPS / Throughput tối đa", value: "16,000 IOPS; 1,000 MB/s", note: "Không phụ thuộc size từ gp3", category: "Storage" },
  { service: "EBS gp2", attribute: "IOPS tối đa", value: "16,000 IOPS; 250 MB/s", note: "Burst credit model, 3 IOPS/GiB", category: "Storage" },
  { service: "EBS gp3", attribute: "Baseline", value: "3,000 IOPS + 125 MB/s free", category: "Storage" },
  { service: "EBS io1", attribute: "IOPS / Throughput", value: "64,000 IOPS; 1,000 MB/s", note: "50 IOPS/GiB, Nitro required cho >32k IOPS", category: "Storage" },
  { service: "EBS io2 Block Express", attribute: "IOPS / Throughput", value: "256,000 IOPS; 4,000 MB/s", note: "1,000 IOPS/GiB, 99.999% durability", category: "Storage" },
  { service: "EBS", attribute: "Kích thước volume", value: "gp2/gp3: 1 GiB–16 TiB; io1: 4 GiB–16 TiB; io2 BE: 4 GiB–64 TiB; st1/sc1: 125 GiB–16 TiB", category: "Storage" },
  { service: "EBS st1", attribute: "IOPS / Throughput", value: "500 IOPS; 500 MB/s", note: "HDD, throughput-optimized, big data/log", category: "Storage" },
  { service: "EBS sc1", attribute: "IOPS / Throughput", value: "250 IOPS; 250 MB/s", note: "Cold HDD, infrequent access, rẻ nhất", category: "Storage" },
  { service: "EC2 Placement Group Cluster", attribute: "Instance/rack", value: "1 rack, low-latency HPC", category: "Compute" },
  { service: "EC2 Placement Group Spread", attribute: "Instance/AZ", value: "7 instance per AZ", category: "Compute" },
  { service: "ASG", attribute: "Lifecycle hook heartbeat", value: "Mặc định 1h, tối đa 48h", category: "Compute" },
  { service: "ASG", attribute: "Cooldown mặc định", value: "300 giây", category: "Compute" },

  // Storage
  { service: "S3", attribute: "Object size", value: "5 TB tối đa / object", note: "Dùng multipart upload > 5 GB", category: "Storage" },
  { service: "S3", attribute: "Multipart upload", value: "Part 5 MB – 5 GB, tối đa 10,000 part", category: "Storage" },
  { service: "S3", attribute: "Request rate / prefix", value: "3,500 PUT / 5,500 GET per giây per prefix", category: "Storage" },
  { service: "S3", attribute: "Bucket / account", value: "100 mặc định, tối đa 1,000 qua request", category: "Storage" },
  { service: "S3 IA/One Zone-IA", attribute: "Min duration / Min object size", value: "30 ngày / 128 KB", category: "Storage" },
  { service: "S3 Glacier Instant", attribute: "Min duration", value: "90 ngày", category: "Storage" },
  { service: "S3 Glacier Flexible", attribute: "Retrieval time", value: "Expedited 1–5 min, Standard 3–5h, Bulk 5–12h (free)", category: "Storage" },
  { service: "S3 Deep Archive", attribute: "Retrieval time", value: "Standard 12h, Bulk 48h", category: "Storage" },
  { service: "S3 Deep Archive", attribute: "Min duration", value: "180 ngày", category: "Storage" },
  { service: "EFS", attribute: "Throughput burst", value: "50 MB/s per TB storage", category: "Storage" },
  { service: "EFS", attribute: "Size file", value: "47.9 TiB / file", category: "Storage" },
  { service: "FSx Lustre", attribute: "Throughput", value: "Tới hàng TB/s (scratch file system)", category: "Storage" },
  { service: "FSx Windows", attribute: "Storage max", value: "64 TB per file system", note: "Chỉ tăng manual, không auto-scale", category: "Storage" },
  { service: "Snowball Edge Storage Optimized", attribute: "Usable capacity", value: "80 TB (tới 100 TB per device)", note: "Transfer phải hoàn thành trong 360 ngày", category: "Storage" },
  { service: "Snowmobile", attribute: "Capacity", value: "100 PB per Snowmobile", note: "Dùng khi >10 PB tại 1 location", category: "Storage" },
  { service: "EBS Multi-Attach", attribute: "Max instances", value: "16 Nitro instances cùng AZ", note: "Chỉ io1/io2 Block Express", category: "Storage" },

  // Database
  { service: "RDS", attribute: "Read Replica", value: "Tới 5 (MySQL/Postgres/MariaDB), 15 (Aurora)", category: "Database" },
  { service: "RDS", attribute: "Storage max", value: "128 TiB (Aurora), 64 TiB (MySQL/MariaDB/Oracle/Postgres), 16 TiB (SQL Server)", category: "Database" },
  { service: "RDS", attribute: "Automated backup retention", value: "0–35 ngày", category: "Database" },
  { service: "Aurora", attribute: "Storage auto-scale", value: "10 GB → 128 TB, bước 10 GB", category: "Database" },
  { service: "Aurora", attribute: "Replica max cùng region", value: "15 Aurora Replicas", category: "Database" },
  { service: "Aurora Global Database", attribute: "Secondary regions", value: "Tối đa 5", category: "Database" },
  { service: "Aurora Backtrack (MySQL)", attribute: "Window max", value: "72 giờ", category: "Database" },
  { service: "DynamoDB", attribute: "Item size", value: "400 KB tối đa", category: "Database" },
  { service: "DynamoDB", attribute: "Tables / account / region", value: "2,500 mặc định (soft)", note: "Có thể request tăng", category: "Database" },
  { service: "DynamoDB", attribute: "Transaction", value: "100 item hoặc 4 MB per transaction", category: "Database" },
  { service: "DynamoDB", attribute: "Streams retention", value: "24 giờ", category: "Database" },
  { service: "DynamoDB GSI", attribute: "Số lượng / table", value: "20 GSI mặc định, 5 LSI (LSI tạo khi tạo table)", category: "Database" },
  { service: "DynamoDB", attribute: "Capacity unit", value: "1 RCU = 1 strong-read 4KB/s (hoặc 2 eventual); 1 WCU = 1 KB/s", category: "Database" },
  { service: "ElastiCache Redis", attribute: "Node max / cluster", value: "500 shard × replica 5 (Cluster mode)", category: "Database" },

  // Networking
  { service: "VPC", attribute: "CIDR block size", value: "/16 (65k) – /28 (16 IP)", category: "Networking" },
  { service: "VPC", attribute: "VPC / region", value: "5 mặc định, tăng request được", category: "Networking" },
  { service: "VPC", attribute: "Subnet / VPC", value: "200", category: "Networking" },
  { service: "VPC", attribute: "Route Tables / VPC", value: "200", category: "Networking" },
  { service: "VPC", attribute: "Route / table", value: "50 (có thể request tới 1,000)", category: "Networking" },
  { service: "VPC Peering", attribute: "Peering / VPC", value: "50 active, 125 max", category: "Networking" },
  { service: "Transit Gateway", attribute: "Attachment / TGW", value: "5,000", category: "Networking" },
  { service: "NAT Gateway", attribute: "Bandwidth", value: "5 Gbps burst, scale tới 100 Gbps", category: "Networking" },
  { service: "Route 53", attribute: "Record / hosted zone", value: "10,000 (soft)", category: "Networking" },
  { service: "Route 53", attribute: "Health check", value: "50 mặc định", category: "Networking" },
  { service: "CloudFront", attribute: "Distribution / account", value: "200", category: "Networking" },
  { service: "CloudFront", attribute: "Edge locations", value: "~600+ PoP toàn cầu", category: "Networking" },
  { service: "ALB", attribute: "Target Group / ALB", value: "100", category: "Networking" },
  { service: "ALB", attribute: "Listener rules / listener", value: "100", category: "Networking" },
  { service: "Direct Connect", attribute: "Port speeds", value: "1, 10, 100 Gbps", category: "Networking" },
  { service: "Direct Connect", attribute: "Redundancy", value: "Không redundant mặc định — cần 2 connection cho HA", note: "Bật BFD cho fast failover", category: "Networking" },

  // Security
  { service: "IAM", attribute: "User / account", value: "5,000", category: "Security" },
  { service: "IAM", attribute: "Role / account", value: "1,000", category: "Security" },
  { service: "IAM", attribute: "Managed policy / user/role", value: "10 (request lên 20)", category: "Security" },
  { service: "IAM", attribute: "Group / account", value: "300", category: "Security" },
  { service: "IAM", attribute: "Access key / user", value: "2 (để rotate)", category: "Security" },
  { service: "KMS", attribute: "Key / region / account", value: "100,000", category: "Security" },
  { service: "KMS", attribute: "Max data encrypt directly", value: "4 KB (dùng envelope encryption cho data lớn hơn)", category: "Security" },
  { service: "KMS", attribute: "Request/s", value: "5,500–30,000 tùy operation và region", category: "Security" },
  { service: "Secrets Manager", attribute: "Giá", value: "$0.40/secret/month + $0.05 per 10,000 API call", category: "Security" },
  { service: "ACM", attribute: "Wildcard cert", value: "1 tên + 1 wildcard per cert (domain chính + *.domain)", category: "Security" },
  { service: "Cognito User Pool", attribute: "Users / pool", value: "40 triệu", category: "Security" },

  // Integration
  { service: "SQS Standard", attribute: "Message size", value: "256 KB (Extended Client với S3 tới 2 GB)", category: "Integration" },
  { service: "SQS", attribute: "Retention", value: "1 phút – 14 ngày (default 4 ngày)", category: "Integration" },
  { service: "SQS", attribute: "Visibility timeout", value: "0 giây – 12 giờ (default 30s)", category: "Integration" },
  { service: "SQS Standard", attribute: "Throughput", value: "Unlimited", category: "Integration" },
  { service: "SQS FIFO", attribute: "Throughput", value: "300 TPS (3,000 với batching, 70,000 với high-throughput mode)", category: "Integration" },
  { service: "SQS FIFO", attribute: "Deduplication window", value: "5 phút", category: "Integration" },
  { service: "SNS", attribute: "Topic / account", value: "100,000", category: "Integration" },
  { service: "SNS", attribute: "Message size", value: "256 KB (FIFO cũng 256 KB)", category: "Integration" },
  { service: "EventBridge", attribute: "Event size", value: "256 KB", category: "Integration" },
  { service: "EventBridge Archive", attribute: "Retention", value: "Tuỳ cấu hình (không giới hạn)", category: "Integration" },
  { service: "Kinesis Data Stream", attribute: "Shard throughput", value: "1 MB/s in, 2 MB/s out, 1,000 records/s in", category: "Integration" },
  { service: "Kinesis Data Stream", attribute: "Retention", value: "24h default, tối đa 365 ngày", category: "Integration" },
  { service: "Kinesis Firehose", attribute: "Buffer", value: "1 MB hoặc 1 phút (configurable)", category: "Integration" },
  { service: "API Gateway REST", attribute: "Default throttle", value: "10,000 req/s per region, 5,000 burst", category: "Integration" },
  { service: "API Gateway", attribute: "Integration timeout", value: "29 giây (có thể tăng lên 5 phút cho private API)", category: "Integration" },

  // Serverless
  { service: "Lambda", attribute: "Timeout", value: "15 phút tối đa", category: "Serverless" },
  { service: "Lambda", attribute: "Memory", value: "128 MB – 10,240 MB (bước 1 MB)", category: "Serverless" },
  { service: "Lambda", attribute: "Deployment package zip", value: "50 MB zipped, 250 MB unzipped", category: "Serverless" },
  { service: "Lambda", attribute: "Deployment container image", value: "10 GB", category: "Serverless" },
  { service: "Lambda", attribute: "`/tmp`", value: "512 MB default, có thể cấu hình 10 GB", category: "Serverless" },
  { service: "Lambda", attribute: "Concurrent executions / region", value: "1,000 mặc định (soft)", category: "Serverless" },
  { service: "Lambda", attribute: "Environment variables", value: "Tổng 4 KB", category: "Serverless" },
  { service: "Lambda", attribute: "Payload sync", value: "6 MB request/response; async 256 KB", category: "Serverless" },
  { service: "Step Functions Standard", attribute: "Max duration", value: "1 năm", category: "Serverless" },
  { service: "Step Functions Express", attribute: "Max duration", value: "5 phút", category: "Serverless" },
  { service: "ECS on Fargate", attribute: "Task CPU / memory", value: "0.25–16 vCPU, 0.5–120 GB", category: "Serverless" },

  // CloudFormation
  { service: "CloudFormation", attribute: "Resources / stack", value: "500", category: "Integration" },
  { service: "CloudFormation", attribute: "Stacks / region", value: "200 mặc định (soft)", note: "Request tăng qua Service Quotas", category: "Integration" },
  { service: "CloudFormation", attribute: "Nested stack depth", value: "5 cấp", category: "Integration" },
  { service: "CloudFormation", attribute: "Template body size", value: "51,200 bytes (S3), 460,800 bytes (S3 URL)", category: "Integration" },

  // Step Functions (payload)
  { service: "Step Functions Standard", attribute: "Max payload", value: "256 KB", note: "Input/output mỗi state", category: "Serverless" },
  { service: "Step Functions Express", attribute: "Max payload", value: "256 KB", note: "Giống Standard, nhưng max duration chỉ 5 phút", category: "Serverless" },
  { service: "Step Functions Standard", attribute: "Execution history", value: "25,000 events", note: "Vượt quá → execution fail", category: "Serverless" },
  { service: "Step Functions", attribute: "Open executions / account", value: "1,000,000 (Standard)", category: "Serverless" },

  // Cognito
  { service: "Cognito User Pool", attribute: "User pools / account", value: "1,000", category: "Security" },
  { service: "Cognito User Pool", attribute: "App clients / pool", value: "1,000", category: "Security" },
  { service: "Cognito User Pool", attribute: "Groups / pool", value: "10,000", category: "Security" },
  { service: "Cognito Identity Pool", attribute: "Identity pools / account", value: "60", category: "Security" },

  // EventBridge
  { service: "EventBridge", attribute: "Rules / event bus", value: "300 mặc định (soft)", note: "Request tăng được", category: "Integration" },
  { service: "EventBridge", attribute: "Targets / rule", value: "5", category: "Integration" },
  { service: "EventBridge", attribute: "Event buses / account", value: "100", category: "Integration" },
  { service: "EventBridge", attribute: "Invocations / giây", value: "Hàng nghìn (soft, tuỳ region)", category: "Integration" },

  // Glue
  { service: "Glue", attribute: "Databases / account", value: "10,000", note: "Soft limit", category: "Integration" },
  { service: "Glue", attribute: "Tables / database", value: "1,000,000", category: "Integration" },
  { service: "Glue", attribute: "Concurrent job runs / account", value: "200 mặc định", category: "Integration" },
  { service: "Glue", attribute: "Max DPU / job", value: "100 DPU mặc định", category: "Integration" },

  // Observability
  { service: "CloudWatch Logs", attribute: "Retention", value: "1 ngày – 10 năm hoặc forever", category: "Integration" },
  { service: "CloudWatch Metrics", attribute: "Resolution", value: "Standard 1 phút; High-resolution 1 giây", category: "Integration" },
  { service: "CloudWatch Alarms", attribute: "Alarm / region", value: "5,000", category: "Integration" },

  // Observability timing
  { service: "CloudTrail", attribute: "Event delivery", value: "~15 phút sau API call", note: "1 free copy management events per region", category: "Integration" },
  { service: "CloudWatch", attribute: "Basic monitoring interval", value: "5 phút (detailed: 1 phút, trả phí)", category: "Integration" },
  { service: "Shield Advanced", attribute: "Giá", value: "$3,000/tháng/organization + DT-Premium fee", note: "Bao gồm WAF miễn phí, DDoS cost protection", category: "Security" },
];

export const LIMIT_CATEGORIES: LimitRow["category"][] = [
  "Compute",
  "Storage",
  "Database",
  "Networking",
  "Security",
  "Integration",
  "Serverless",
];
