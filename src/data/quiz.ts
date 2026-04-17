import type { ExamDomain } from "@/data/notes";

export interface QuizQuestion {
  id: string;
  domain?: ExamDomain;
  topic?: string;
  question: string;
  options: string[];
  answer: number;
  explanation: string;
  relatedNoteSlug?: string;
  difficulty?: 'easy' | 'medium' | 'hard';
}

export interface QuizSet {
  slug: string;
  title: string;
  description: string;
  questions: QuizQuestion[];
}

export const quizSets: QuizSet[] = [
  {
    slug: "iam-basics",
    title: "IAM & Organizations",
    description: "Test your knowledge of IAM, policies, SCP, and Organizations.",
    questions: [
      {
        id: "d1-iam-001",
        domain: 1,
        topic: "IAM",
        difficulty: "easy",
        relatedNoteSlug: "iam-identity",
        question:
          "An application running on an Amazon EC2 instance needs to read objects from an Amazon S3 bucket. What is the RECOMMENDED approach to grant this access?",
        options: [
          "Store AWS Access Key and Secret Key in the instance user data script.",
          "Attach an IAM role to the EC2 instance using an instance profile.",
          "Use the root account credentials on the instance.",
          "Hard-code the access keys in the application source code and bake them into the AMI.",
        ],
        answer: 1,
        explanation:
          "An IAM role attached via an instance profile allows the EC2 instance to obtain temporary credentials through the Instance Metadata Service (IMDS). This eliminates the need to manage long-term access keys and follows AWS security best practices.",
      },
      {
        id: "d1-iam-002",
        domain: 1,
        topic: "IAM",
        difficulty: "medium",
        relatedNoteSlug: "iam-identity",
        question:
          "An IAM identity-based policy explicitly allows an action, but a Service Control Policy (SCP) explicitly denies the same action. Can the user perform the action?",
        options: [
          "Yes, because the identity policy has an explicit Allow.",
          "No. An explicit Deny always takes precedence over an Allow.",
          "It depends on the resource-based policy attached to the target resource.",
          "Yes, but only if the user has MFA enabled.",
        ],
        answer: 1,
        explanation:
          "AWS policy evaluation follows the rule: Explicit Deny > Explicit Allow > Implicit Deny (default). An SCP deny applies to the entire account or OU and overrides any Allow in identity-based or resource-based policies.",
      },
      {
        id: "d1-iam-003",
        domain: 1,
        topic: "IAM",
        difficulty: "medium",
        relatedNoteSlug: "iam-identity",
        question:
          "A company needs to allow a third-party auditing firm to assume an IAM role in their AWS account. What should be included in the role's trust policy to prevent the confused deputy problem?",
        options: [
          "Create a shared IAM user for the third-party firm.",
          "Require an ExternalId condition in the trust policy.",
          "Share the AWS access keys with the auditor via encrypted email.",
          "Disable MFA requirements for the cross-account role.",
        ],
        answer: 1,
        explanation:
          "The ExternalId condition in a role trust policy mitigates the confused deputy problem. It ensures that only the intended third party (who knows the ExternalId value) can assume the role, preventing other customers of the third party from gaining unauthorized access.",
      },
      {
        id: "d1-iam-004",
        domain: 1,
        topic: "IAM",
        difficulty: "medium",
        relatedNoteSlug: "organizations-control-tower",
        question:
          "A company wants to completely block all AWS services except a specific whitelist across all accounts in an Organization OU. Which tool should they use?",
        options: [
          "IAM policies attached to each IAM user.",
          "Service Control Policies (SCPs) on the OU.",
          "Security Groups on all resources.",
          "Network ACLs on all VPC subnets.",
        ],
        answer: 1,
        explanation:
          "Service Control Policies (SCPs) in AWS Organizations set the maximum permissions boundary for all accounts within an OU. SCPs can use an allow-list strategy to permit only specific services while implicitly denying everything else.",
      },
    ],
  },
  {
    slug: "s3-storage",
    title: "S3 & Storage",
    description: "S3 storage classes, encryption, security, and other storage services.",
    questions: [
      {
        id: "d4-s3-001",
        domain: 4,
        topic: "S3",
        difficulty: "easy",
        relatedNoteSlug: "s3-deep-dive",
        question:
          "A company needs to archive compliance data for 7 years. The data is rarely accessed, but when needed, it must be available within 12 hours. Which S3 storage class provides the LOWEST cost?",
        options: [
          "S3 Standard",
          "S3 Standard-Infrequent Access",
          "S3 Glacier Flexible Retrieval",
          "S3 Glacier Deep Archive",
        ],
        answer: 3,
        explanation:
          "S3 Glacier Deep Archive is the lowest-cost storage class (~$1/TB/month) and is designed for long-term archival. Standard retrieval takes up to 12 hours, which meets the requirement. Glacier Flexible Retrieval is more expensive and offers faster retrieval options that are not needed here.",
      },
      {
        id: "d1-s3-002",
        domain: 1,
        topic: "S3",
        difficulty: "medium",
        relatedNoteSlug: "s3-deep-dive",
        question:
          "A media company wants to distribute video content globally from an S3 bucket without making the bucket publicly accessible. What is the recommended solution?",
        options: [
          "Enable S3 static website hosting and set the bucket ACL to public-read.",
          "Use Amazon CloudFront with Origin Access Control (OAC) to serve content from the private bucket.",
          "Create an IAM user for each viewer and distribute access keys.",
          "Enable S3 Transfer Acceleration for faster downloads.",
        ],
        answer: 1,
        explanation:
          "CloudFront with Origin Access Control (OAC) keeps the S3 bucket private while allowing CloudFront to fetch and cache objects. OAC is the recommended replacement for the legacy Origin Access Identity (OAI) and supports SSE-KMS encrypted objects.",
      },
      {
        id: "d3-efs-003",
        domain: 3,
        topic: "EFS",
        difficulty: "medium",
        relatedNoteSlug: "ebs-efs-fsx",
        question:
          "A company runs a fleet of Linux-based EC2 instances across multiple Availability Zones. The instances need to share a POSIX-compliant file system concurrently. Which storage service should they use?",
        options: [
          "Amazon EBS with Multi-Attach enabled",
          "Amazon Elastic File System (EFS)",
          "EC2 Instance Store",
          "Amazon S3",
        ],
        answer: 1,
        explanation:
          "Amazon EFS is a managed NFS file system that supports multi-AZ access and concurrent connections from multiple EC2 instances. EBS Multi-Attach is limited to io1/io2 volumes within a single AZ and requires cluster-aware applications. S3 is object storage, not a POSIX file system.",
      },
      {
        id: "d1-s3-004",
        domain: 1,
        topic: "S3",
        difficulty: "medium",
        relatedNoteSlug: "s3-deep-dive",
        question:
          "A financial institution must store audit logs in Amazon S3 with a write-once-read-many (WORM) model to meet regulatory compliance. Which S3 feature should they use?",
        options: [
          "S3 Versioning alone.",
          "S3 Object Lock with a Compliance mode retention period.",
          "A bucket policy that denies s3:PutObject.",
          "S3 Lifecycle rules with expiration actions.",
        ],
        answer: 1,
        explanation:
          "S3 Object Lock in Compliance mode provides WORM protection. Once set, no user (including the root account) can delete or overwrite the object until the retention period expires. Governance mode allows users with special permissions to override, so Compliance mode is required for strict regulatory requirements.",
      },
    ],
  },
  {
    slug: "compute-ec2",
    title: "EC2 & Auto Scaling",
    description: "Instance types, pricing models, Auto Scaling, and Load Balancing.",
    questions: [
      {
        id: "d4-ec2-001",
        domain: 4,
        topic: "EC2",
        difficulty: "easy",
        relatedNoteSlug: "ec2-essentials",
        question:
          "A company runs a stateless batch processing workload that is fault-tolerant and can handle interruptions. Which EC2 purchasing option provides the LOWEST cost?",
        options: [
          "On-Demand Instances",
          "3-year Reserved Instances with no upfront payment",
          "Spot Instances with a Spot Fleet",
          "Dedicated Hosts",
        ],
        answer: 2,
        explanation:
          "Spot Instances can provide up to 90% cost savings compared to On-Demand pricing. Since the workload is stateless and fault-tolerant, it can handle the 2-minute interruption notice when AWS reclaims capacity. Spot Fleet allows you to diversify across instance types and AZs for better availability.",
      },
      {
        id: "d3-ec2-002",
        domain: 3,
        topic: "ELB",
        difficulty: "medium",
        relatedNoteSlug: "auto-scaling-elb",
        question:
          "An application needs Layer 7 routing: requests to /api/* should go to backend service A, and all other requests should go to backend service B. Which load balancer should be used?",
        options: [
          "Classic Load Balancer",
          "Network Load Balancer",
          "Application Load Balancer",
          "Gateway Load Balancer",
        ],
        answer: 2,
        explanation:
          "Application Load Balancer (ALB) operates at Layer 7 (HTTP/HTTPS) and supports path-based routing, host-based routing, and HTTP header-based routing. NLB operates at Layer 4 and cannot inspect HTTP paths. GWLB is for inline network appliances.",
      },
      {
        id: "d2-ec2-003",
        domain: 2,
        topic: "Auto Scaling",
        difficulty: "medium",
        relatedNoteSlug: "auto-scaling-elb",
        question:
          "An Auto Scaling group needs to maintain the average number of active connections per instance at approximately 1,000. Which scaling policy is the simplest to configure?",
        options: [
          "Simple scaling policy",
          "Step scaling policy",
          "Target tracking scaling policy",
          "Scheduled scaling action",
        ],
        answer: 2,
        explanation:
          "Target tracking scaling is the simplest approach for maintaining a specific average metric value. You specify the target value (e.g., 1,000 connections per instance), and ASG automatically creates and manages the CloudWatch alarms and scaling adjustments needed to keep the metric near the target.",
      },
      {
        id: "d3-ec2-004",
        domain: 3,
        topic: "EC2",
        difficulty: "medium",
        relatedNoteSlug: "ec2-essentials",
        question:
          "A company is running a tightly coupled High Performance Computing (HPC) workload that requires low-latency network communication between EC2 instances. Which placement group strategy should they use?",
        options: [
          "Spread placement group",
          "Partition placement group",
          "Cluster placement group",
          "No placement group is needed",
        ],
        answer: 2,
        explanation:
          "Cluster placement groups pack instances close together within a single Availability Zone on the same underlying hardware rack. This provides the lowest network latency and highest network throughput between instances, which is ideal for tightly coupled HPC workloads.",
      },
    ],
  },
  {
    slug: "vpc-networking",
    title: "VPC & Networking",
    description: "VPC, subnets, routing, NAT, endpoints, and Direct Connect.",
    questions: [
      {
        id: "d1-vpc-001",
        domain: 1,
        topic: "VPC",
        difficulty: "easy",
        relatedNoteSlug: "vpc-deep-dive",
        question:
          "EC2 instances in a private subnet need to download software patches from the internet. What is required to enable this outbound-only internet access?",
        options: [
          "Attach an Internet Gateway directly to the private subnet.",
          "Deploy a NAT Gateway in a public subnet and add a route from the private subnet to the NAT Gateway.",
          "Create a VPC Peering connection to a public VPC.",
          "Assign an Elastic IP address to each instance in the private subnet.",
        ],
        answer: 1,
        explanation:
          "A NAT Gateway must be placed in a public subnet (which has a route to an Internet Gateway). The private subnet's route table is then configured with a 0.0.0.0/0 route pointing to the NAT Gateway. This allows outbound internet access while preventing inbound connections from the internet.",
      },
      {
        id: "d1-vpc-002",
        domain: 1,
        topic: "VPC",
        difficulty: "medium",
        relatedNoteSlug: "vpc-deep-dive",
        question:
          "A company wants to access Amazon S3 from within their VPC without sending traffic over the public internet, and at no additional cost. Which solution should they implement?",
        options: [
          "An Interface VPC Endpoint (AWS PrivateLink)",
          "A Gateway VPC Endpoint",
          "A NAT Gateway",
          "AWS Transit Gateway",
        ],
        answer: 1,
        explanation:
          "Gateway VPC Endpoints are available for S3 and DynamoDB at no additional charge. Traffic stays on the AWS private network. Interface Endpoints (PrivateLink) also work for S3 but incur hourly and data processing charges. NAT Gateway would route traffic through the internet and also incurs costs.",
      },
      {
        id: "d2-vpc-003",
        domain: 2,
        topic: "VPC",
        difficulty: "medium",
        relatedNoteSlug: "vpc-deep-dive",
        question:
          "A company needs a dedicated, high-bandwidth, low-latency connection between their on-premises data center and AWS that does not traverse the public internet. Which service should they use?",
        options: [
          "AWS Site-to-Site VPN",
          "AWS Client VPN",
          "AWS Direct Connect",
          "Internet Gateway",
        ],
        answer: 2,
        explanation:
          "AWS Direct Connect provides a dedicated private network connection from on-premises to AWS. It offers consistent network performance, reduced bandwidth costs for high-volume transfers, and supports up to 100 Gbps. A Site-to-Site VPN can be used as a backup but runs over the public internet.",
      },
      {
        id: "d1-vpc-004",
        domain: 1,
        topic: "VPC",
        difficulty: "easy",
        relatedNoteSlug: "vpc-deep-dive",
        question:
          "A security team needs to block traffic from a specific malicious IP address at the subnet level, affecting all instances in the subnet. Which tool should they use?",
        options: [
          "A Security Group deny rule.",
          "A Network ACL (NACL) deny rule with a low rule number.",
          "An IAM policy denying the IP.",
          "A route table entry.",
        ],
        answer: 1,
        explanation:
          "Network ACLs are stateless firewalls that operate at the subnet level and support both Allow and Deny rules. Security Groups only support Allow rules (no explicit Deny). NACL rules are evaluated in order of rule number, so a deny rule with a low number ensures the malicious IP is blocked before any allow rules are evaluated.",
      },
    ],
  },
  {
    slug: "database-ha",
    title: "Database & High Availability",
    description: "RDS, Aurora, DynamoDB, ElastiCache, and database high availability patterns.",
    questions: [
      {
        id: "d2-rds-001",
        domain: 2,
        topic: "RDS",
        difficulty: "easy",
        relatedNoteSlug: "rds-aurora",
        question:
          "A company requires high availability with automatic failover for their Amazon RDS MySQL database within a single AWS Region. Which configuration should they use?",
        options: [
          "Create a Read Replica in another Availability Zone.",
          "Enable Multi-AZ deployment.",
          "Create a cross-Region Read Replica.",
          "Take daily manual snapshots.",
        ],
        answer: 1,
        explanation:
          "RDS Multi-AZ deployment creates a synchronous standby replica in a different Availability Zone. If the primary instance fails, RDS automatically fails over to the standby with minimal downtime. Read Replicas use asynchronous replication and are designed for read scaling, not automatic failover.",
      },
      {
        id: "d2-ddb-002",
        domain: 2,
        topic: "DynamoDB",
        difficulty: "hard",
        relatedNoteSlug: "dynamodb",
        question:
          "A global e-commerce platform requires single-digit millisecond read and write latency across all regions, with active-active write capability. Which database solution meets these requirements?",
        options: [
          "Amazon RDS Multi-AZ deployment",
          "Amazon Aurora cross-Region Read Replicas",
          "Amazon DynamoDB Global Tables",
          "Amazon S3 Cross-Region Replication",
        ],
        answer: 2,
        explanation:
          "DynamoDB Global Tables provide multi-Region, multi-active (active-active) replication with single-digit millisecond latency for both reads and writes in each region. Aurora cross-Region Read Replicas only support reads in secondary regions. RDS Multi-AZ is limited to a single region.",
      },
      {
        id: "d2-rds-003",
        domain: 2,
        topic: "RDS",
        difficulty: "medium",
        relatedNoteSlug: "rds-aurora",
        question:
          "A serverless application uses AWS Lambda functions to query an Amazon RDS PostgreSQL database. During peak traffic, the database runs out of available connections. What is the recommended managed solution?",
        options: [
          "Increase the max_connections parameter on the RDS instance.",
          "Use Amazon RDS Proxy to pool and share database connections.",
          "Remove the Lambda functions from the VPC.",
          "Replace RDS with Amazon S3 for data storage.",
        ],
        answer: 1,
        explanation:
          "Amazon RDS Proxy sits between the application and the database, pooling and sharing connections efficiently. It is especially beneficial for serverless workloads like Lambda, which can create many short-lived connections. RDS Proxy also integrates with AWS Secrets Manager for credential management and reduces failover time.",
      },
      {
        id: "d3-ddb-004",
        domain: 3,
        topic: "DynamoDB",
        difficulty: "medium",
        relatedNoteSlug: "dynamodb",
        question:
          "An application uses Amazon DynamoDB and needs to reduce read latency from milliseconds to microseconds for frequently accessed items, with minimal code changes. Which caching solution should they use?",
        options: [
          "Amazon ElastiCache for Redis",
          "DynamoDB Accelerator (DAX)",
          "Amazon CloudFront",
          "Amazon S3 caching",
        ],
        answer: 1,
        explanation:
          "DynamoDB Accelerator (DAX) is a fully managed, in-memory cache that is API-compatible with DynamoDB. Applications can use DAX with minimal code changes (just change the DynamoDB client endpoint) to achieve microsecond read latency. ElastiCache would require significant application code changes to implement the caching logic.",
      },
    ],
  },
  {
    slug: "integration-events",
    title: "Integration & Events",
    description: "SQS, SNS, EventBridge, and Kinesis messaging and event-driven patterns.",
    questions: [
      {
        id: "d2-sqs-001",
        domain: 2,
        topic: "SQS",
        difficulty: "easy",
        relatedNoteSlug: "messaging-sqs-sns-eventbridge",
        question:
          "An application requires messages to be processed in strict order with exactly-once delivery semantics. Which messaging service and configuration should be used?",
        options: [
          "Amazon SQS Standard queue",
          "Amazon SQS FIFO queue",
          "Amazon SNS Standard topic",
          "Amazon Kinesis Data Streams",
        ],
        answer: 1,
        explanation:
          "Amazon SQS FIFO (First-In-First-Out) queues guarantee that messages are processed in the exact order they are sent and provide exactly-once processing through message deduplication. Standard SQS queues offer best-effort ordering and at-least-once delivery, which does not meet the strict ordering requirement.",
      },
      {
        id: "d2-sns-002",
        domain: 2,
        topic: "SNS",
        difficulty: "medium",
        relatedNoteSlug: "messaging-sqs-sns-eventbridge",
        question:
          "A microservices architecture needs to fan out a single event to multiple downstream services, where each service has its own message buffer and independent retry logic. What is the recommended architecture?",
        options: [
          "Amazon SNS topic with multiple Amazon SQS queue subscriptions.",
          "A single Amazon SQS queue consumed by multiple Lambda functions.",
          "Amazon Kinesis Data Streams with Kinesis Data Firehose.",
          "Amazon CloudWatch Events with an SNS target.",
        ],
        answer: 0,
        explanation:
          "The SNS-to-SQS fan-out pattern publishes a message to an SNS topic, which delivers copies to multiple subscribed SQS queues. Each queue acts as an independent buffer for its consumer, with its own retry and dead-letter queue configuration. This decouples producers from consumers and provides reliable message delivery.",
      },
      {
        id: "d3-kinesis-003",
        domain: 3,
        topic: "Kinesis",
        difficulty: "medium",
        relatedNoteSlug: "streaming-kinesis",
        question:
          "A company needs to process a real-time data stream with the ability to replay data and support multiple independent consumers reading from the same stream. Which service should they use?",
        options: [
          "Amazon SQS Standard queue",
          "Amazon SNS",
          "Amazon Kinesis Data Streams",
          "AWS Lambda Destinations",
        ],
        answer: 2,
        explanation:
          "Amazon Kinesis Data Streams retains data for 1 to 365 days, allowing consumers to replay and reprocess data. Multiple consumers can read from the same stream independently using enhanced fan-out. SQS deletes messages after they are consumed, and SNS does not retain messages for replay.",
      },
      {
        id: "d2-eb-004",
        domain: 2,
        topic: "EventBridge",
        difficulty: "medium",
        relatedNoteSlug: "messaging-sqs-sns-eventbridge",
        question:
          "A company needs to route events from multiple AWS services and third-party SaaS applications to different targets based on event content patterns. Which service provides this capability?",
        options: [
          "Amazon SQS",
          "Amazon SNS",
          "Amazon EventBridge",
          "AWS Step Functions",
        ],
        answer: 2,
        explanation:
          "Amazon EventBridge (formerly CloudWatch Events) is a serverless event bus that supports content-based filtering with event patterns, schema registry for event discovery, and integration with third-party SaaS partner event sources. It can route events to over 20 AWS service targets based on rules that match event content.",
      },
    ],
  },
  {
    slug: "serverless-lambda",
    title: "Serverless & Lambda",
    description:
      "Lambda, API Gateway, Step Functions, and serverless architecture patterns.",
    questions: [
      {
        id: "d3-lambda-001",
        domain: 3,
        topic: "Lambda",
        difficulty: "easy",
        relatedNoteSlug: "lambda-serverless",
        question:
          "A developer needs to run a short-lived data transformation function that executes for less than 10 seconds and is triggered by S3 object uploads. Which compute service is the MOST cost-effective?",
        options: [
          "A. Amazon EC2 On-Demand instance running continuously",
          "B. AWS Lambda function triggered by S3 event notification",
          "C. Amazon ECS task running on Fargate",
          "D. AWS Batch job submitted to a managed compute environment",
        ],
        answer: 1,
        explanation:
          "AWS Lambda is ideal for short-lived, event-driven workloads. It natively integrates with S3 event notifications, charges only for the compute time consumed (per-millisecond billing), and requires no server management. Running an EC2 instance continuously would be far more expensive for sporadic, short executions.",
      },
      {
        id: "d3-lambda-002",
        domain: 3,
        topic: "Lambda",
        difficulty: "medium",
        relatedNoteSlug: "lambda-serverless",
        question:
          "A Lambda function processes API requests and experiences high latency on the first invocation after a period of inactivity. The function initializes a database connection pool during startup. How can the team reduce this cold start latency?",
        options: [
          "A. Increase the Lambda function timeout to 15 minutes",
          "B. Configure Provisioned Concurrency for the Lambda function",
          "C. Increase the Lambda function memory to the maximum 10,240 MB",
          "D. Deploy the Lambda function in a VPC with a NAT Gateway",
        ],
        answer: 1,
        explanation:
          "Provisioned Concurrency keeps a specified number of Lambda execution environments initialized and ready to respond immediately. This eliminates cold starts by pre-warming the environments, including any initialization code such as database connection pools. Increasing memory can speed up execution but does not eliminate cold starts.",
      },
      {
        id: "d2-lambda-003",
        domain: 2,
        topic: "Lambda",
        difficulty: "medium",
        relatedNoteSlug: "lambda-serverless",
        question:
          "A Lambda function processes messages from an SQS queue. Occasionally, a message causes the function to fail repeatedly. The team wants to prevent the poison message from blocking the queue while preserving it for later analysis. What should they configure?",
        options: [
          "A. Increase the SQS visibility timeout to 12 hours",
          "B. Configure a dead-letter queue (DLQ) on the SQS source queue with a maxReceiveCount",
          "C. Set the Lambda function's reserved concurrency to 0",
          "D. Enable S3 event notifications to archive failed messages",
        ],
        answer: 1,
        explanation:
          "A dead-letter queue (DLQ) configured on the SQS source queue automatically moves messages that exceed the maxReceiveCount to a separate queue. This prevents poison messages from blocking processing of other messages while preserving them for debugging. The maxReceiveCount defines how many times a message can be received before being sent to the DLQ.",
      },
      {
        id: "d4-lambda-004",
        domain: 4,
        topic: "Lambda",
        difficulty: "medium",
        relatedNoteSlug: "lambda-serverless",
        question:
          "A company runs a Lambda function that processes 10 million invocations per month, each running for 200ms with 512 MB memory. The traffic pattern is unpredictable with bursts. Which approach optimizes cost while maintaining performance?",
        options: [
          "A. Use Provisioned Concurrency for all expected peak traffic",
          "B. Right-size the memory allocation using AWS Lambda Power Tuning and rely on on-demand concurrency",
          "C. Migrate the workload to a fleet of EC2 Spot Instances behind an ALB",
          "D. Use AWS Fargate with auto-scaling instead of Lambda",
        ],
        answer: 1,
        explanation:
          "AWS Lambda Power Tuning is an open-source tool that helps find the optimal memory configuration by balancing cost and performance. For unpredictable traffic, on-demand Lambda concurrency is more cost-effective than Provisioned Concurrency (which charges even when idle). Right-sizing memory can significantly reduce costs since Lambda pricing is based on GB-seconds.",
      },
      {
        id: "d3-lambda-005",
        domain: 3,
        topic: "Lambda",
        difficulty: "hard",
        relatedNoteSlug: "lambda-serverless",
        question:
          "A Lambda function needs to process files up to 6 GB in size from S3. The function currently fails because the /tmp directory runs out of space. What is the recommended solution?",
        options: [
          "A. Increase the Lambda function memory to 10,240 MB",
          "B. Mount an Amazon EFS file system to the Lambda function",
          "C. Use S3 Select to filter the data before processing",
          "D. Stream the file directly from S3 without writing to disk",
        ],
        answer: 1,
        explanation:
          "Lambda's /tmp directory is limited to 10,240 MB. For files up to 6 GB that require disk-based processing, mounting an Amazon EFS file system provides virtually unlimited storage. EFS can be attached to Lambda functions running in a VPC, providing a shared, scalable file system. S3 Select only works for filtering CSV/JSON/Parquet data, not general file processing.",
      },
      {
        id: "d3-apigw-006",
        domain: 3,
        topic: "API Gateway",
        difficulty: "easy",
        relatedNoteSlug: "lambda-serverless",
        question:
          "A company is building a REST API that will be consumed by a mobile application. The API needs request validation, throttling, and API key management. Which AWS service should they use?",
        options: [
          "A. Application Load Balancer",
          "B. Amazon API Gateway REST API",
          "C. Amazon CloudFront with Lambda@Edge",
          "D. AWS AppSync",
        ],
        answer: 1,
        explanation:
          "Amazon API Gateway REST API provides built-in features for request validation, throttling (rate limiting), API key management, and usage plans. ALB can route HTTP requests but lacks native API management features like request validation and API keys. AppSync is designed for GraphQL APIs, not REST.",
      },
      {
        id: "d3-apigw-007",
        domain: 3,
        topic: "API Gateway",
        difficulty: "medium",
        relatedNoteSlug: "lambda-serverless",
        question:
          "A company has a REST API on API Gateway that receives thousands of identical GET requests per second for the same resource. The backend Lambda function returns the same response for a given request. How can they reduce Lambda invocations and improve response time?",
        options: [
          "A. Enable API Gateway caching for the GET method stage",
          "B. Increase the Lambda function's reserved concurrency",
          "C. Deploy the API to multiple AWS Regions with Route 53 latency routing",
          "D. Convert the REST API to a WebSocket API",
        ],
        answer: 0,
        explanation:
          "API Gateway caching stores backend responses for a configurable TTL (up to 3600 seconds). When caching is enabled, API Gateway returns the cached response for identical requests without invoking the backend Lambda function. This reduces latency and Lambda costs significantly for read-heavy, repetitive workloads.",
      },
      {
        id: "d4-apigw-008",
        domain: 4,
        topic: "API Gateway",
        difficulty: "medium",
        relatedNoteSlug: "lambda-serverless",
        question:
          "A startup is building a simple CRUD API backed by Lambda functions. They need the lowest possible latency and cost, and do not require API key management or request validation. Which API Gateway type should they choose?",
        options: [
          "A. API Gateway REST API",
          "B. API Gateway HTTP API",
          "C. API Gateway WebSocket API",
          "D. Application Load Balancer with Lambda targets",
        ],
        answer: 1,
        explanation:
          "API Gateway HTTP API is up to 71% cheaper than REST API and offers lower latency. It supports Lambda proxy integration, JWT authorization, and CORS configuration. However, it lacks some REST API features like request validation, API keys, and usage plans. For simple CRUD APIs without those requirements, HTTP API is the cost-optimal choice.",
      },
      {
        id: "d2-stepfn-009",
        domain: 2,
        topic: "Step Functions",
        difficulty: "medium",
        relatedNoteSlug: "step-functions-orchestration",
        question:
          "A company needs to orchestrate a multi-step order processing workflow that includes payment validation, inventory check, and shipping. If any step fails, the entire transaction must be rolled back. Which AWS service is best suited for this?",
        options: [
          "A. Amazon SQS with multiple Lambda consumers",
          "B. AWS Step Functions with a Saga pattern using compensating transactions",
          "C. Amazon EventBridge with multiple rule targets",
          "D. AWS Lambda Destinations with on-failure configuration",
        ],
        answer: 1,
        explanation:
          "AWS Step Functions supports the Saga pattern through its built-in error handling with Catch and Retry states. Each step can have a compensating transaction defined in the Catch block that rolls back the previous steps if a failure occurs. This provides reliable orchestration with built-in state management, visual monitoring, and automatic retry logic.",
      },
      {
        id: "d4-stepfn-010",
        domain: 4,
        topic: "Step Functions",
        difficulty: "hard",
        relatedNoteSlug: "step-functions-orchestration",
        question:
          "A data pipeline processes millions of small records daily using Step Functions. Each record requires a simple transformation Lambda invocation. The current Standard Workflow costs are high due to the per-state-transition pricing. How can the team reduce costs?",
        options: [
          "A. Increase the Lambda function memory to process records faster",
          "B. Switch to Step Functions Express Workflows",
          "C. Replace Step Functions with an SQS queue and Lambda consumer",
          "D. Use Step Functions Distributed Map with inline mode",
        ],
        answer: 1,
        explanation:
          "Step Functions Express Workflows are priced based on execution duration and memory, not per state transition. For high-volume, short-duration workflows (up to 5 minutes), Express Workflows can be up to 90% cheaper than Standard Workflows. Standard Workflows charge per state transition, which becomes expensive with millions of executions.",
      },
      {
        id: "d2-stepfn-011",
        domain: 2,
        topic: "Step Functions",
        difficulty: "medium",
        relatedNoteSlug: "step-functions-orchestration",
        question:
          "A Step Functions workflow needs to process 10,000 items from an S3 file in parallel, with each item processed by a Lambda function. The team wants to limit concurrency to 100 simultaneous Lambda invocations. Which Step Functions feature should they use?",
        options: [
          "A. A Parallel state with 10,000 branches",
          "B. A Map state in Distributed mode with MaxConcurrency set to 100",
          "C. A Choice state that routes items to different Lambda functions",
          "D. A Wait state between each Lambda invocation",
        ],
        answer: 1,
        explanation:
          "Step Functions Distributed Map state can process large datasets (up to 10,000 items per execution or millions via S3 input) in parallel. The MaxConcurrency parameter controls how many concurrent child executions run simultaneously, preventing Lambda throttling and downstream service overload. A Parallel state requires statically defined branches and cannot handle dynamic item counts.",
      },
      {
        id: "d3-lambda-012",
        domain: 3,
        topic: "Lambda",
        difficulty: "hard",
        relatedNoteSlug: "lambda-serverless",
        question:
          "A Lambda function behind API Gateway needs to return responses within 3 seconds. The function calls three independent downstream microservices, each taking 2 seconds. How should the developer optimize the function to meet the latency requirement?",
        options: [
          "A. Increase the Lambda function timeout to 10 seconds",
          "B. Make the three downstream calls concurrently using Promise.all() or async gather",
          "C. Cache the downstream responses in a DynamoDB table",
          "D. Move the Lambda function to a VPC closer to the downstream services",
        ],
        answer: 1,
        explanation:
          "By making the three independent calls concurrently (using Promise.all() in Node.js or asyncio.gather() in Python), the total latency becomes approximately 2 seconds (the slowest call) instead of 6 seconds (sequential). This is a fundamental optimization pattern for Lambda functions that call multiple independent services. Increasing the timeout does not reduce latency.",
      },
      {
        id: "d2-eb-013",
        domain: 2,
        topic: "EventBridge",
        difficulty: "medium",
        relatedNoteSlug: "step-functions-orchestration",
        question:
          "A company wants to trigger a Step Functions workflow every day at 8:00 AM UTC to generate a daily report. The trigger must be fully serverless with no infrastructure to manage. Which solution should they use?",
        options: [
          "A. An EC2 instance running a cron job",
          "B. An Amazon EventBridge scheduled rule targeting the Step Functions state machine",
          "C. An Amazon SQS queue with a delay of 24 hours",
          "D. A CloudWatch Alarm that triggers at a specific time",
        ],
        answer: 1,
        explanation:
          "Amazon EventBridge (formerly CloudWatch Events) supports cron and rate expressions for scheduled rules. A scheduled rule can directly invoke a Step Functions state machine as a target, providing a fully serverless scheduling solution with no infrastructure to manage. CloudWatch Alarms are for metric thresholds, not time-based scheduling.",
      },
      {
        id: "d3-apigw-014",
        domain: 3,
        topic: "API Gateway",
        difficulty: "hard",
        relatedNoteSlug: "lambda-serverless",
        question:
          "A company exposes a public API through API Gateway that is experiencing abuse from certain IP addresses causing high Lambda costs. They need to block specific IPs and rate-limit requests by source IP. What is the MOST effective solution?",
        options: [
          "A. Configure API Gateway usage plans with API keys",
          "B. Associate an AWS WAF web ACL with the API Gateway stage using IP set rules and rate-based rules",
          "C. Add IP validation logic inside the Lambda function code",
          "D. Deploy a Network Load Balancer in front of API Gateway",
        ],
        answer: 1,
        explanation:
          "AWS WAF can be associated directly with API Gateway to provide IP-based blocking (using IP set match rules) and rate-limiting (using rate-based rules) at the edge before requests reach the backend. This prevents abusive traffic from invoking Lambda functions, reducing costs. API keys and usage plans provide throttling but not IP-based blocking.",
      },
      {
        id: "d4-lambda-015",
        domain: 4,
        topic: "Lambda",
        difficulty: "easy",
        relatedNoteSlug: "lambda-serverless",
        question:
          "A company wants to build a serverless web application with a React frontend and Lambda backend. They need to host the static frontend assets with low latency globally. What is the recommended architecture?",
        options: [
          "A. Host the React app on an EC2 instance behind an ALB",
          "B. Store the React build in S3 and serve it through CloudFront, with API Gateway and Lambda for the backend",
          "C. Deploy the entire application in a single Lambda function",
          "D. Use AWS Elastic Beanstalk to host both frontend and backend",
        ],
        answer: 1,
        explanation:
          "The standard serverless web application architecture uses S3 for static asset hosting (HTML, CSS, JS), CloudFront for global CDN distribution with low latency, and API Gateway with Lambda for the backend API. This architecture is fully serverless, scales automatically, and is cost-effective since you only pay for actual usage.",
      },
      {
        id: "d2-lambda-016",
        domain: 2,
        topic: "Lambda",
        difficulty: "medium",
        relatedNoteSlug: "lambda-serverless",
        question:
          "A Lambda function writes processed results to a DynamoDB table. The team wants to ensure that if the Lambda invocation is retried due to a transient error, duplicate records are not created in DynamoDB. How should they implement this?",
        options: [
          "A. Set the Lambda function's reserved concurrency to 1",
          "B. Implement idempotency by using a conditional write with a unique request ID",
          "C. Disable Lambda automatic retries entirely",
          "D. Use DynamoDB Streams to detect and remove duplicates after the fact",
        ],
        answer: 1,
        explanation:
          "Implementing idempotency using conditional writes (e.g., PutItem with a ConditionExpression checking for a unique request ID) ensures that retried invocations do not create duplicate records. The request ID can be derived from the event source (e.g., SQS message ID). Disabling retries would reduce reliability, and setting concurrency to 1 does not prevent retries.",
      },
      {
        id: "d3-stepfn-017",
        domain: 3,
        topic: "Step Functions",
        difficulty: "easy",
        relatedNoteSlug: "step-functions-orchestration",
        question:
          "A development team needs to coordinate a workflow where a Lambda function processes an image, then another Lambda function generates a thumbnail, and finally a third Lambda function updates a database. Which service provides visual workflow orchestration with built-in error handling?",
        options: [
          "A. Amazon SQS chained queues",
          "B. AWS Step Functions",
          "C. Amazon SNS topic chain",
          "D. AWS Lambda Destinations",
        ],
        answer: 1,
        explanation:
          "AWS Step Functions provides visual workflow orchestration using state machines defined in Amazon States Language (ASL). It supports sequential, parallel, and conditional execution with built-in error handling (Retry and Catch), timeout management, and a visual console for monitoring execution. SQS and SNS can chain services but lack built-in orchestration and visual monitoring.",
      },
      {
        id: "d4-apigw-018",
        domain: 4,
        topic: "API Gateway",
        difficulty: "medium",
        relatedNoteSlug: "lambda-serverless",
        question:
          "A company has an API Gateway REST API that proxies requests to a backend running on EC2 instances. They want to reduce API Gateway costs while keeping the same functionality. What should they evaluate?",
        options: [
          "A. Switch to API Gateway HTTP API if advanced REST API features are not needed",
          "B. Replace API Gateway with a CloudFront distribution pointing directly to the EC2 instances",
          "C. Add API Gateway caching to all endpoints regardless of traffic patterns",
          "D. Migrate the backend from EC2 to Lambda to reduce API Gateway pricing",
        ],
        answer: 0,
        explanation:
          "API Gateway HTTP API costs up to 71% less than REST API for the same request volume. If the company does not use REST API-specific features (such as request validation, API keys, usage plans, or resource policies), migrating to HTTP API provides the same proxy functionality at significantly lower cost. Caching adds cost and only helps for cacheable GET requests.",
      },
      {
        id: "d2-eb-019",
        domain: 2,
        topic: "EventBridge",
        difficulty: "hard",
        relatedNoteSlug: "step-functions-orchestration",
        question:
          "A microservices architecture uses EventBridge for inter-service communication. The team needs to ensure that events are delivered to the target even if the target service is temporarily unavailable. Which EventBridge feature provides this reliability?",
        options: [
          "A. EventBridge Schema Registry",
          "B. EventBridge dead-letter queue (DLQ) configured on the rule target",
          "C. EventBridge Archive and Replay",
          "D. EventBridge Pipes with enrichment",
        ],
        answer: 1,
        explanation:
          "EventBridge supports configuring a dead-letter queue (SQS) on rule targets. If EventBridge cannot deliver an event to the target after all retry attempts (which include exponential backoff for up to 24 hours), the failed event is sent to the DLQ for later processing. Archive and Replay is for replaying historical events, not for handling delivery failures.",
      },
      {
        id: "d3-lambda-020",
        domain: 3,
        topic: "Lambda",
        difficulty: "hard",
        relatedNoteSlug: "lambda-serverless",
        question:
          "A company uses Lambda functions extensively and notices that some functions have high memory allocation but low actual memory usage, while others run out of memory. They want to automatically right-size all Lambda functions. Which AWS tool should they use?",
        options: [
          "A. AWS Trusted Advisor",
          "B. AWS Compute Optimizer with Lambda function recommendations",
          "C. Amazon CloudWatch Lambda Insights",
          "D. AWS X-Ray tracing analysis",
        ],
        answer: 1,
        explanation:
          "AWS Compute Optimizer analyzes Lambda function invocation patterns, duration, and memory utilization to recommend optimal memory configurations. It uses machine learning to identify over-provisioned and under-provisioned functions. CloudWatch Lambda Insights provides monitoring metrics but does not make sizing recommendations. X-Ray provides tracing, not resource optimization.",
      },
    ],
  },
  {
    slug: "observability-monitoring",
    title: "Observability & Monitoring",
    description:
      "CloudWatch, CloudTrail, Config, and monitoring best practices.",
    questions: [
      {
        id: "d3-cw-001",
        domain: 3,
        topic: "CloudWatch",
        difficulty: "easy",
        relatedNoteSlug: "observability",
        question:
          "A company wants to monitor CPU utilization of their EC2 instances and receive an alert when it exceeds 80% for 5 consecutive minutes. Which AWS service should they use?",
        options: [
          "A. AWS CloudTrail",
          "B. Amazon CloudWatch Alarms",
          "C. AWS Config Rules",
          "D. Amazon Inspector",
        ],
        answer: 1,
        explanation:
          "Amazon CloudWatch Alarms monitor metrics and trigger actions when a metric breaches a threshold for a specified number of evaluation periods. A CloudWatch Alarm can be configured to watch the CPUUtilization metric with a threshold of 80% and a period of 5 minutes, sending an SNS notification when triggered. CloudTrail logs API calls, not performance metrics.",
      },
      {
        id: "d3-cw-002",
        domain: 3,
        topic: "CloudWatch",
        difficulty: "medium",
        relatedNoteSlug: "observability",
        question:
          "An application team needs to publish a custom business metric (e.g., number of orders processed per minute) to CloudWatch for monitoring and alarming. Which API call should they use?",
        options: [
          "A. PutMetricAlarm",
          "B. PutMetricData",
          "C. GetMetricStatistics",
          "D. PutLogEvents",
        ],
        answer: 1,
        explanation:
          "The PutMetricData API publishes custom metric data points to CloudWatch. Applications can use this API to send business-specific metrics (like order counts, error rates, or latency percentiles) that are not automatically collected by AWS. PutMetricAlarm creates alarms on existing metrics, and GetMetricStatistics retrieves metric data.",
      },
      {
        id: "d3-cw-003",
        domain: 3,
        topic: "CloudWatch",
        difficulty: "hard",
        relatedNoteSlug: "observability",
        question:
          "A company needs to detect anomalous patterns in their application metrics without manually setting static thresholds. The metric values vary significantly by time of day and day of week. Which CloudWatch feature should they use?",
        options: [
          "A. CloudWatch Composite Alarms",
          "B. CloudWatch Anomaly Detection",
          "C. CloudWatch Metric Math",
          "D. CloudWatch Contributor Insights",
        ],
        answer: 1,
        explanation:
          "CloudWatch Anomaly Detection uses machine learning to analyze historical metric data and create a model of expected values that accounts for trends, hourly/daily/weekly patterns, and seasonality. Alarms can be created based on the anomaly detection band, triggering when the metric falls outside the expected range. Static thresholds cannot adapt to varying patterns.",
      },
      {
        id: "d1-ct-004",
        domain: 1,
        topic: "CloudTrail",
        difficulty: "easy",
        relatedNoteSlug: "observability",
        question:
          "A security team needs to audit all API calls made across all AWS accounts in their organization, including who made each call, when, and from which IP address. Which service provides this capability?",
        options: [
          "A. Amazon CloudWatch Logs",
          "B. AWS CloudTrail",
          "C. AWS Config",
          "D. Amazon GuardDuty",
        ],
        answer: 1,
        explanation:
          "AWS CloudTrail records API calls made in your AWS account, including the identity of the caller, the time, the source IP address, the request parameters, and the response. An organization trail can be created to log API activity across all accounts in an AWS Organization. CloudWatch Logs stores application logs, not API audit trails.",
      },
      {
        id: "d1-ct-005",
        domain: 1,
        topic: "CloudTrail",
        difficulty: "medium",
        relatedNoteSlug: "observability",
        question:
          "A company needs to detect when an IAM policy is changed and automatically trigger a remediation Lambda function within minutes. CloudTrail is already enabled. What is the fastest way to detect and respond to this event?",
        options: [
          "A. Configure CloudTrail to deliver logs to S3 and use S3 event notifications",
          "B. Create an EventBridge rule that matches CloudTrail IAM policy change events and targets a Lambda function",
          "C. Use CloudTrail Insights to detect unusual API activity",
          "D. Query CloudTrail logs using Athena on a scheduled basis",
        ],
        answer: 1,
        explanation:
          "Amazon EventBridge receives CloudTrail management events in near real-time. An EventBridge rule can match specific API calls (like PutUserPolicy, AttachRolePolicy) and invoke a Lambda function for immediate remediation. S3 delivery has a delay of up to 15 minutes, and Athena queries are batch-based, not real-time. CloudTrail Insights detects unusual volume, not specific events.",
      },
      {
        id: "d1-config-006",
        domain: 1,
        topic: "Config",
        difficulty: "medium",
        relatedNoteSlug: "observability",
        question:
          "A compliance team needs to continuously evaluate whether all S3 buckets have server-side encryption enabled and automatically remediate any non-compliant buckets. Which AWS service provides this continuous compliance monitoring and auto-remediation?",
        options: [
          "A. AWS CloudTrail with Lambda triggers",
          "B. AWS Config Rules with automatic remediation using SSM Automation",
          "C. Amazon Macie with automated findings",
          "D. AWS Trusted Advisor checks",
        ],
        answer: 1,
        explanation:
          "AWS Config Rules continuously evaluate resource configurations against desired settings. When a resource is found non-compliant (e.g., an S3 bucket without encryption), Config can trigger automatic remediation using AWS Systems Manager Automation documents. This provides continuous compliance monitoring with automated enforcement. Trusted Advisor provides recommendations but not automated remediation.",
      },
      {
        id: "d1-config-007",
        domain: 1,
        topic: "Config",
        difficulty: "hard",
        relatedNoteSlug: "observability",
        question:
          "A company needs to view the complete configuration history of an EC2 security group over the past 90 days, including all changes and the relationships to other resources. Which service provides this configuration timeline?",
        options: [
          "A. AWS CloudTrail event history",
          "B. AWS Config configuration timeline and resource relationships",
          "C. Amazon CloudWatch Logs Insights query",
          "D. AWS Systems Manager Inventory",
        ],
        answer: 1,
        explanation:
          "AWS Config records configuration changes over time and provides a configuration timeline showing the complete history of a resource's configuration. It also tracks resource relationships (e.g., which EC2 instances are associated with a security group). CloudTrail shows API calls but not the resulting configuration state of resources.",
      },
      {
        id: "d3-xray-008",
        domain: 3,
        topic: "X-Ray",
        difficulty: "medium",
        relatedNoteSlug: "observability",
        question:
          "A distributed application running on Lambda, API Gateway, and DynamoDB is experiencing intermittent latency spikes. The team needs to identify which service in the request path is causing the bottleneck. Which tool should they use?",
        options: [
          "A. Amazon CloudWatch Metrics dashboards",
          "B. AWS X-Ray service map and trace analysis",
          "C. AWS CloudTrail log analysis",
          "D. VPC Flow Logs analysis",
        ],
        answer: 1,
        explanation:
          "AWS X-Ray provides distributed tracing that creates a service map showing the request flow across services. It measures latency at each hop, identifies bottlenecks, and highlights error rates per service. X-Ray integrates natively with Lambda, API Gateway, and DynamoDB. CloudWatch Metrics show individual service metrics but not end-to-end request traces.",
      },
      {
        id: "d3-cw-009",
        domain: 3,
        topic: "CloudWatch",
        difficulty: "medium",
        relatedNoteSlug: "observability",
        question:
          "A company needs to collect and analyze logs from hundreds of EC2 instances running a Java application. They want to search and filter log data in near real-time and create metric filters for error patterns. Which solution should they implement?",
        options: [
          "A. Ship logs to S3 and query with Amazon Athena",
          "B. Install the CloudWatch agent and send logs to CloudWatch Logs, then create metric filters",
          "C. Use AWS CloudTrail to capture application logs",
          "D. Stream logs to Amazon Kinesis Data Firehose and store in Elasticsearch",
        ],
        answer: 1,
        explanation:
          "The CloudWatch agent can be installed on EC2 instances to collect and send application logs to CloudWatch Logs. Metric filters can then extract numeric values from log events (e.g., count of ERROR patterns) and create CloudWatch metrics for alarming. CloudWatch Logs Insights provides near real-time querying. S3 + Athena is better for batch analysis, not real-time monitoring.",
      },
      {
        id: "d1-ct-010",
        domain: 1,
        topic: "CloudTrail",
        difficulty: "hard",
        relatedNoteSlug: "observability",
        question:
          "A company stores CloudTrail logs in an S3 bucket for long-term retention. They need to ensure that the log files have not been tampered with after delivery. Which CloudTrail feature provides this integrity validation?",
        options: [
          "A. CloudTrail Insights",
          "B. CloudTrail log file integrity validation (digest files)",
          "C. S3 Object Lock in Compliance mode",
          "D. S3 Versioning with MFA Delete",
        ],
        answer: 1,
        explanation:
          "CloudTrail log file integrity validation creates SHA-256 hash digest files that can be used to verify whether log files have been modified, deleted, or unchanged after delivery. The aws cloudtrail validate-logs CLI command checks the digest chain. S3 Object Lock prevents deletion but does not provide cryptographic proof of integrity.",
      },
      {
        id: "d3-cw-011",
        domain: 3,
        topic: "CloudWatch",
        difficulty: "easy",
        relatedNoteSlug: "observability",
        question:
          "A DevOps engineer needs to create a single dashboard that shows metrics from EC2, RDS, and Lambda across two AWS Regions. Which CloudWatch feature supports this?",
        options: [
          "A. CloudWatch Metric Streams",
          "B. CloudWatch cross-account and cross-Region dashboards",
          "C. CloudWatch Synthetics Canaries",
          "D. CloudWatch ServiceLens",
        ],
        answer: 1,
        explanation:
          "CloudWatch dashboards support cross-account and cross-Region widgets, allowing you to visualize metrics from multiple services and Regions in a single dashboard. Each widget can pull metrics from a different Region or account. Metric Streams export metrics to third-party tools, and Synthetics Canaries monitor endpoint availability.",
      },
      {
        id: "d1-config-012",
        domain: 1,
        topic: "Config",
        difficulty: "medium",
        relatedNoteSlug: "observability",
        question:
          "A company wants to aggregate AWS Config compliance data from all accounts in their AWS Organization into a single account for centralized reporting. Which feature should they use?",
        options: [
          "A. AWS Config Conformance Packs",
          "B. AWS Config Aggregator",
          "C. AWS CloudTrail Organization Trail",
          "D. AWS Security Hub",
        ],
        answer: 1,
        explanation:
          "AWS Config Aggregator collects configuration and compliance data from multiple accounts and Regions into a single aggregator account. This provides a centralized view of resource compliance across the organization. Conformance Packs are collections of Config rules, not aggregation mechanisms. Security Hub aggregates security findings, not Config compliance data specifically.",
      },
      {
        id: "d3-xray-013",
        domain: 3,
        topic: "X-Ray",
        difficulty: "easy",
        relatedNoteSlug: "observability",
        question:
          "A developer wants to trace requests through their application to identify performance bottlenecks. They need to see the percentage of requests that result in errors for each downstream service. Which X-Ray feature provides this overview?",
        options: [
          "A. X-Ray Trace Timeline",
          "B. X-Ray Service Map",
          "C. X-Ray Sampling Rules",
          "D. X-Ray Groups",
        ],
        answer: 1,
        explanation:
          "The X-Ray Service Map provides a visual representation of your application's architecture, showing each service as a node with health indicators including average latency, request rate, and error percentage. It helps quickly identify which services are experiencing issues. The Trace Timeline shows individual request details, while Sampling Rules control which requests are traced.",
      },
      {
        id: "d3-cw-014",
        domain: 3,
        topic: "CloudWatch",
        difficulty: "hard",
        relatedNoteSlug: "observability",
        question:
          "A company wants to reduce CloudWatch costs for their development environment while maintaining full monitoring in production. They have hundreds of custom metrics published every minute. What is the MOST effective cost reduction strategy?",
        options: [
          "A. Delete all CloudWatch dashboards in the development account",
          "B. Reduce the custom metric resolution from high-resolution (1 second) to standard (60 seconds) and decrease the publishing frequency",
          "C. Disable all CloudWatch Alarms in the development account",
          "D. Move all metrics to CloudWatch Logs instead of custom metrics",
        ],
        answer: 1,
        explanation:
          "High-resolution custom metrics (1-second granularity) cost significantly more than standard resolution (60-second). Reducing the resolution and publishing frequency in non-production environments directly reduces the number of PutMetricData API calls and stored data points. CloudWatch pricing is primarily driven by the number of custom metrics and their resolution.",
      },
      {
        id: "d1-ct-015",
        domain: 1,
        topic: "CloudTrail",
        difficulty: "medium",
        relatedNoteSlug: "observability",
        question:
          "A company needs to log data events for specific S3 buckets containing sensitive data, but they want to avoid the cost of logging data events for all S3 buckets in the account. How should they configure CloudTrail?",
        options: [
          "A. Create a trail with management events only and use S3 server access logging for the sensitive buckets",
          "B. Configure the trail with advanced event selectors to log data events only for the specific S3 bucket ARNs",
          "C. Create a separate trail for each sensitive S3 bucket",
          "D. Use AWS Config to monitor S3 bucket access instead of CloudTrail",
        ],
        answer: 1,
        explanation:
          "CloudTrail advanced event selectors allow granular filtering of data events by resource ARN. You can configure a trail to log S3 data events (GetObject, PutObject, DeleteObject) only for specific bucket ARNs, avoiding the cost of logging data events for all buckets. This provides targeted auditing of sensitive data access at a fraction of the cost.",
      },
    ],
  },
  {
    slug: "migration-dr",
    title: "Migration & Disaster Recovery",
    description:
      "DMS, Snow family, DataSync, and DR strategies.",
    questions: [
      {
        id: "d4-dms-001",
        domain: 4,
        topic: "DMS",
        difficulty: "easy",
        relatedNoteSlug: "migration-services",
        question:
          "A company needs to migrate their on-premises Oracle database to Amazon Aurora PostgreSQL with minimal downtime. Which AWS service facilitates this heterogeneous database migration?",
        options: [
          "A. AWS DataSync",
          "B. AWS Database Migration Service (DMS) with the Schema Conversion Tool (SCT)",
          "C. AWS Snow Family",
          "D. AWS Transfer Family",
        ],
        answer: 1,
        explanation:
          "AWS DMS supports heterogeneous database migrations (e.g., Oracle to Aurora PostgreSQL) with continuous data replication for minimal downtime. The Schema Conversion Tool (SCT) converts the source database schema and stored procedures to the target format. DataSync is for file/object storage migration, not database migration.",
      },
      {
        id: "d4-dms-002",
        domain: 4,
        topic: "DMS",
        difficulty: "medium",
        relatedNoteSlug: "migration-services",
        question:
          "A company is using AWS DMS to migrate a large MySQL database to Amazon RDS MySQL. They need to keep the source and target databases in sync until the application cutover is complete. Which DMS migration type should they use?",
        options: [
          "A. Full load migration only",
          "B. Full load followed by Change Data Capture (CDC)",
          "C. CDC only without full load",
          "D. Schema-only migration",
        ],
        answer: 1,
        explanation:
          "Full load followed by CDC first copies all existing data from the source to the target (full load), then continuously replicates ongoing changes (inserts, updates, deletes) using Change Data Capture. This keeps the target in sync with the source until the application cutover, minimizing downtime. Full load only creates a point-in-time copy without ongoing replication.",
      },
      {
        id: "d4-snow-003",
        domain: 4,
        topic: "Snow",
        difficulty: "easy",
        relatedNoteSlug: "migration-services",
        question:
          "A company needs to migrate 80 TB of data from their on-premises data center to Amazon S3. Their internet connection is 1 Gbps, and they need the migration completed within one week. Which service should they use?",
        options: [
          "A. AWS DataSync over the internet",
          "B. AWS Snowball Edge Storage Optimized",
          "C. S3 Transfer Acceleration",
          "D. AWS Direct Connect with a new 10 Gbps connection",
        ],
        answer: 1,
        explanation:
          "At 1 Gbps, transferring 80 TB over the internet would take approximately 7-10 days at full utilization, which is risky for the one-week deadline. Snowball Edge Storage Optimized provides 80 TB of usable storage and can be shipped, loaded, and returned within a week. Direct Connect provisioning takes weeks to months, making it unsuitable for this timeline.",
      },
      {
        id: "d4-snow-004",
        domain: 4,
        topic: "Snow",
        difficulty: "medium",
        relatedNoteSlug: "migration-services",
        question:
          "A research facility in a remote location with no internet connectivity needs to collect and preprocess IoT sensor data before transferring it to AWS. Which Snow Family device supports local compute capabilities for data preprocessing?",
        options: [
          "A. AWS Snowcone",
          "B. AWS Snowball Edge Compute Optimized",
          "C. AWS Snowmobile",
          "D. AWS Outposts",
        ],
        answer: 1,
        explanation:
          "Snowball Edge Compute Optimized provides powerful compute resources (52 vCPUs, optional GPU) along with storage, enabling local data processing in disconnected environments. It can run EC2 instances and Lambda functions locally. Snowcone has limited compute, Snowmobile is for exabyte-scale data transfer, and Outposts requires network connectivity to an AWS Region.",
      },
      {
        id: "d2-datasync-005",
        domain: 2,
        topic: "DataSync",
        difficulty: "medium",
        relatedNoteSlug: "migration-services",
        question:
          "A company needs to replicate data from their on-premises NFS file server to Amazon EFS on a daily schedule, transferring only changed files. Which service is purpose-built for this use case?",
        options: [
          "A. AWS Storage Gateway File Gateway",
          "B. AWS DataSync",
          "C. AWS Transfer Family",
          "D. S3 Cross-Region Replication",
        ],
        answer: 1,
        explanation:
          "AWS DataSync is designed for automated, scheduled data transfer between on-premises storage and AWS storage services (S3, EFS, FSx). It performs incremental transfers (only changed files), supports scheduling, provides data integrity verification, and can saturate network bandwidth. Storage Gateway provides ongoing hybrid access, not one-directional migration/replication.",
      },
      {
        id: "d2-dr-006",
        domain: 2,
        topic: "DR",
        difficulty: "easy",
        relatedNoteSlug: "dr-strategies",
        question:
          "A company has an RTO of 24 hours and an RPO of 24 hours for their non-critical application. They want the LOWEST cost DR strategy. Which approach should they use?",
        options: [
          "A. Multi-Site Active-Active",
          "B. Warm Standby",
          "C. Pilot Light",
          "D. Backup and Restore",
        ],
        answer: 3,
        explanation:
          "Backup and Restore is the lowest-cost DR strategy, suitable for non-critical workloads with relaxed RTO/RPO requirements (hours to days). It involves regularly backing up data to S3 or using AWS Backup, and restoring infrastructure from backups when a disaster occurs. Multi-Site and Warm Standby maintain running infrastructure, which is significantly more expensive.",
      },
      {
        id: "d2-dr-007",
        domain: 2,
        topic: "DR",
        difficulty: "medium",
        relatedNoteSlug: "dr-strategies",
        question:
          "A financial services company requires an RTO of 15 minutes and an RPO of near-zero for their trading platform. Which DR strategy meets these requirements?",
        options: [
          "A. Backup and Restore",
          "B. Pilot Light",
          "C. Warm Standby",
          "D. Multi-Site Active-Active",
        ],
        answer: 3,
        explanation:
          "Multi-Site Active-Active runs the full application stack in multiple Regions simultaneously with data replication providing near-zero RPO. Traffic is distributed across Regions using Route 53, so failover is nearly instantaneous (minutes). Warm Standby has a scaled-down environment that needs scaling up, and Pilot Light requires starting stopped resources, both taking longer than 15 minutes.",
      },
      {
        id: "d2-dr-008",
        domain: 2,
        topic: "DR",
        difficulty: "hard",
        relatedNoteSlug: "dr-strategies",
        question:
          "A company uses a Pilot Light DR strategy with their core database replicated to a secondary Region. During a DR test, they discover that the recovery takes 2 hours because they need to provision and configure application servers. How can they reduce the RTO to under 30 minutes?",
        options: [
          "A. Switch to a Backup and Restore strategy with faster restore scripts",
          "B. Upgrade to a Warm Standby strategy with a scaled-down but running application stack in the DR Region",
          "C. Use larger EC2 instance types in the DR Region for faster boot times",
          "D. Pre-create AMIs and store them in the DR Region",
        ],
        answer: 1,
        explanation:
          "Warm Standby maintains a scaled-down but fully functional copy of the application in the DR Region. During failover, the environment only needs to be scaled up (e.g., increase ASG desired capacity), which takes minutes rather than hours. Pilot Light only keeps core data infrastructure running and requires provisioning application servers from scratch during recovery.",
      },
      {
        id: "d2-backup-009",
        domain: 2,
        topic: "Backup",
        difficulty: "medium",
        relatedNoteSlug: "dr-strategies",
        question:
          "A company needs to implement a centralized backup policy across multiple AWS services (EC2, RDS, DynamoDB, EFS) with consistent scheduling, retention, and cross-Region copy rules. Which service should they use?",
        options: [
          "A. Custom Lambda functions with CloudWatch Events schedules",
          "B. AWS Backup with backup plans and vault lock",
          "C. Individual service-level backup features configured separately",
          "D. Third-party backup software on EC2",
        ],
        answer: 1,
        explanation:
          "AWS Backup provides a centralized, policy-based backup service that supports multiple AWS services from a single console. Backup plans define scheduling, retention, and cross-Region copy rules. Vault Lock provides WORM protection for backups to meet compliance requirements. Managing backups individually per service is operationally complex and error-prone.",
      },
      {
        id: "d4-datasync-010",
        domain: 4,
        topic: "DataSync",
        difficulty: "hard",
        relatedNoteSlug: "migration-services",
        question:
          "A company needs to migrate 500 TB of data from on-premises to S3 within 30 days. They have a 10 Gbps Direct Connect link that is 60% utilized by production traffic. What is the MOST cost-effective migration approach?",
        options: [
          "A. Use AWS DataSync over the existing Direct Connect link during off-peak hours",
          "B. Order multiple AWS Snowball Edge devices for parallel data loading",
          "C. Upgrade the Direct Connect link to 100 Gbps",
          "D. Use S3 multipart upload with multiple threads over the internet",
        ],
        answer: 1,
        explanation:
          "With only 4 Gbps available (40% of 10 Gbps), transferring 500 TB would take approximately 115 days, exceeding the 30-day deadline. Multiple Snowball Edge devices (each holding 80 TB) can be loaded in parallel on-premises and shipped to AWS. Six to seven devices would cover 500 TB and can be processed within the timeframe. Upgrading Direct Connect takes weeks to provision.",
      },
      {
        id: "d2-dr-011",
        domain: 2,
        topic: "DR",
        difficulty: "medium",
        relatedNoteSlug: "dr-strategies",
        question:
          "A company uses Route 53 health checks to detect failures in their primary Region. When a failure is detected, they want DNS to automatically route traffic to the DR Region. Which Route 53 routing policy should they configure?",
        options: [
          "A. Simple routing",
          "B. Weighted routing with equal weights",
          "C. Failover routing with health checks",
          "D. Latency-based routing",
        ],
        answer: 2,
        explanation:
          "Route 53 Failover routing policy directs traffic to a primary resource when it is healthy and automatically routes to a secondary (standby) resource when the primary fails its health check. This provides automated DNS-level failover for DR scenarios. Weighted routing distributes traffic proportionally but does not automatically shift all traffic on failure.",
      },
      {
        id: "d4-snow-012",
        domain: 4,
        topic: "Snow",
        difficulty: "hard",
        relatedNoteSlug: "migration-services",
        question:
          "A media company needs to transfer 5 PB of video archives to Amazon S3 Glacier Deep Archive. The transfer must be completed within 6 months. Which AWS service is designed for this scale of data migration?",
        options: [
          "A. Multiple AWS Snowball Edge devices shipped sequentially",
          "B. AWS Snowmobile",
          "C. AWS DataSync over a 100 Gbps Direct Connect link",
          "D. S3 Transfer Acceleration with multipart uploads",
        ],
        answer: 1,
        explanation:
          "AWS Snowmobile is a 45-foot shipping container that can transfer up to 100 PB of data. For multi-petabyte migrations, Snowmobile is more practical than managing dozens of Snowball devices. AWS drives the Snowmobile to your data center, you load the data, and it is shipped back to AWS. For 5 PB, approximately 63 Snowball Edge devices would be needed, making Snowmobile more efficient.",
      },
      {
        id: "d2-dms-013",
        domain: 2,
        topic: "DMS",
        difficulty: "hard",
        relatedNoteSlug: "migration-services",
        question:
          "During a DMS migration from Oracle to Aurora PostgreSQL, the team discovers that several Oracle-specific stored procedures and functions cannot be automatically converted by SCT. What is the recommended approach?",
        options: [
          "A. Abandon the migration and stay on Oracle",
          "B. Manually rewrite the unconverted stored procedures in PostgreSQL-compatible syntax and use SCT's assessment report to prioritize the effort",
          "C. Use AWS Lambda functions to replace all stored procedures",
          "D. Switch the target to Amazon RDS for Oracle instead",
        ],
        answer: 1,
        explanation:
          "SCT generates a detailed assessment report that identifies which database objects can be automatically converted and which require manual intervention. The team should use this report to prioritize manual rewrites of unconverted stored procedures in PostgreSQL syntax. This is a normal part of heterogeneous migrations. Switching to RDS Oracle would defeat the purpose of modernization.",
      },
      {
        id: "d2-backup-014",
        domain: 2,
        topic: "Backup",
        difficulty: "easy",
        relatedNoteSlug: "dr-strategies",
        question:
          "A company needs to copy their AWS Backup recovery points to a different Region for disaster recovery compliance. Which AWS Backup feature enables this?",
        options: [
          "A. Backup Vault Lock",
          "B. Cross-Region backup copy rules in the backup plan",
          "C. Backup Audit Manager",
          "D. Backup Gateway",
        ],
        answer: 1,
        explanation:
          "AWS Backup supports cross-Region copy rules within backup plans. When configured, each backup is automatically copied to a vault in the specified destination Region. This ensures that recovery points exist in a separate Region for DR scenarios. Vault Lock provides WORM protection, and Audit Manager monitors backup compliance.",
      },
      {
        id: "d4-datasync-015",
        domain: 4,
        topic: "DataSync",
        difficulty: "medium",
        relatedNoteSlug: "migration-services",
        question:
          "A company wants to continuously synchronize files between an on-premises SMB file share and Amazon FSx for Windows File Server. They need automated scheduling and bandwidth throttling to avoid impacting production network traffic. Which service should they use?",
        options: [
          "A. AWS Storage Gateway File Gateway",
          "B. AWS DataSync with bandwidth throttling and scheduled tasks",
          "C. Robocopy scripts running on an EC2 instance",
          "D. AWS Transfer Family SFTP server",
        ],
        answer: 1,
        explanation:
          "AWS DataSync supports SMB file shares as a source and FSx for Windows as a destination. It provides built-in bandwidth throttling to limit network usage during business hours, scheduled task execution, and automatic integrity verification. Storage Gateway provides hybrid access but is not optimized for bulk data synchronization with scheduling.",
      },
    ],
  },
  {
    slug: "cost-optimization",
    title: "Cost Optimization",
    description:
      "Pricing models, Reserved Instances, Savings Plans, and cost management.",
    questions: [
      {
        id: "d4-pricing-001",
        domain: 4,
        topic: "Pricing",
        difficulty: "easy",
        relatedNoteSlug: "cost-optimization",
        question:
          "A company runs a production web server that must be available 24/7 for the next 3 years. The workload is steady and predictable. Which EC2 purchasing option provides the GREATEST cost savings?",
        options: [
          "A. On-Demand Instances",
          "B. 3-year All Upfront Reserved Instances",
          "C. Spot Instances",
          "D. 1-year No Upfront Reserved Instances",
        ],
        answer: 1,
        explanation:
          "3-year All Upfront Reserved Instances provide the highest discount (up to 72% compared to On-Demand) for steady, predictable workloads with a long-term commitment. The longer the term and the more you pay upfront, the greater the discount. Spot Instances are unsuitable for production workloads requiring 24/7 availability due to potential interruptions.",
      },
      {
        id: "d4-pricing-002",
        domain: 4,
        topic: "Pricing",
        difficulty: "medium",
        relatedNoteSlug: "cost-optimization",
        question:
          "A company uses a mix of EC2, Fargate, and Lambda across multiple AWS accounts. They want a single commitment-based discount that applies across all compute services. Which pricing model should they choose?",
        options: [
          "A. EC2 Reserved Instances",
          "B. Compute Savings Plans",
          "C. EC2 Instance Savings Plans",
          "D. Spot Instances with Spot Fleet",
        ],
        answer: 1,
        explanation:
          "Compute Savings Plans provide the most flexibility by automatically applying discounts across EC2, Fargate, and Lambda usage regardless of instance family, size, OS, tenancy, or Region. EC2 Reserved Instances and EC2 Instance Savings Plans are limited to EC2 only. Compute Savings Plans offer up to 66% savings and apply across all accounts in an AWS Organization.",
      },
      {
        id: "d4-spot-003",
        domain: 4,
        topic: "Spot",
        difficulty: "medium",
        relatedNoteSlug: "cost-optimization",
        question:
          "A data analytics team runs large Spark jobs on EMR that can tolerate node failures and restarts. They want to minimize costs while maintaining job completion reliability. Which instance purchasing strategy should they use for the EMR cluster?",
        options: [
          "A. All On-Demand Instances",
          "B. On-Demand for the master node and Spot Instances for core and task nodes with instance fleet diversification",
          "C. All Spot Instances including the master node",
          "D. Reserved Instances for all nodes",
        ],
        answer: 1,
        explanation:
          "Using On-Demand for the master node ensures cluster stability (the master manages job coordination), while Spot Instances for core and task nodes provide up to 90% cost savings. Instance fleet diversification across multiple instance types reduces the chance of simultaneous Spot interruptions. Running the master on Spot risks losing the entire cluster if interrupted.",
      },
      {
        id: "d4-s3cost-004",
        domain: 4,
        topic: "Pricing",
        difficulty: "medium",
        relatedNoteSlug: "cost-optimization",
        question:
          "A company stores 100 TB of data in S3 Standard. Analysis shows that 80% of the data has not been accessed in the past 60 days, but access patterns are unpredictable. Which S3 feature can automatically optimize storage costs without impacting access availability?",
        options: [
          "A. S3 Lifecycle rules to transition to S3 Glacier after 60 days",
          "B. S3 Intelligent-Tiering",
          "C. S3 Lifecycle rules to transition to S3 Standard-IA after 30 days",
          "D. Manual migration to S3 One Zone-IA",
        ],
        answer: 1,
        explanation:
          "S3 Intelligent-Tiering automatically moves objects between access tiers (Frequent, Infrequent, Archive Instant, Archive, Deep Archive) based on actual access patterns. There are no retrieval fees when objects move between tiers, and access is immediate for Frequent and Infrequent tiers. This is ideal when access patterns are unpredictable. Lifecycle rules require predefined transition schedules.",
      },
      {
        id: "d4-costexplorer-005",
        domain: 4,
        topic: "Cost Explorer",
        difficulty: "easy",
        relatedNoteSlug: "cost-optimization",
        question:
          "A finance team needs to visualize AWS spending trends over the past 12 months, broken down by service, and forecast costs for the next 3 months. Which tool should they use?",
        options: [
          "A. AWS Budgets",
          "B. AWS Cost Explorer",
          "C. AWS Billing Dashboard",
          "D. AWS Trusted Advisor",
        ],
        answer: 1,
        explanation:
          "AWS Cost Explorer provides interactive cost and usage visualization with filtering by service, account, tag, and more. It includes a built-in forecasting feature that predicts future costs based on historical trends. AWS Budgets is for setting cost thresholds and alerts, not for interactive exploration. The Billing Dashboard shows current month summary only.",
      },
      {
        id: "d4-optimizer-006",
        domain: 4,
        topic: "Compute Optimizer",
        difficulty: "medium",
        relatedNoteSlug: "cost-optimization",
        question:
          "A company suspects that many of their EC2 instances are over-provisioned, wasting money on unused capacity. Which AWS service uses machine learning to analyze utilization and recommend right-sizing?",
        options: [
          "A. AWS Trusted Advisor",
          "B. AWS Compute Optimizer",
          "C. Amazon CloudWatch",
          "D. AWS Cost Explorer right-sizing recommendations",
        ],
        answer: 1,
        explanation:
          "AWS Compute Optimizer uses machine learning to analyze CloudWatch metrics (CPU, memory, network, disk) and recommend optimal EC2 instance types, EBS volumes, Lambda memory, and ECS/Fargate task sizes. It provides specific instance type recommendations with projected cost savings and performance impact. Trusted Advisor provides basic checks but less detailed ML-driven recommendations.",
      },
      {
        id: "d4-reserved-007",
        domain: 4,
        topic: "Reserved",
        difficulty: "hard",
        relatedNoteSlug: "cost-optimization",
        question:
          "A company purchased Standard Reserved Instances for m5.xlarge in us-east-1. Their workload has changed, and they now need m5.2xlarge instances in eu-west-1. What options do they have to avoid wasting the existing reservation?",
        options: [
          "A. Modify the Reserved Instance to change the instance type and Region",
          "B. Sell the unused Reserved Instances on the EC2 Reserved Instance Marketplace",
          "C. Convert the Standard RI to a Convertible RI",
          "D. Contact AWS Support to cancel the reservation for a full refund",
        ],
        answer: 1,
        explanation:
          "Standard Reserved Instances cannot change instance family or Region through modification (only AZ and network platform changes are allowed). However, unused Standard RIs can be listed for sale on the Reserved Instance Marketplace. Convertible RIs allow exchanges for different instance types but Standard RIs cannot be converted to Convertible. AWS does not offer refunds on RI purchases.",
      },
      {
        id: "d4-datatransfer-008",
        domain: 4,
        topic: "Pricing",
        difficulty: "hard",
        relatedNoteSlug: "cost-optimization",
        question:
          "A company's AWS bill shows high data transfer costs. Their architecture has EC2 instances in us-east-1 communicating with an RDS database in us-west-2, and serving content to global users via direct EC2 responses. Which TWO changes would reduce data transfer costs the MOST? (Select the best single answer)",
        options: [
          "A. Move the RDS database to the same Region as the EC2 instances and use CloudFront to cache and serve content globally",
          "B. Enable S3 Transfer Acceleration for all data transfers",
          "C. Use VPC Peering between the two Regions instead of public internet",
          "D. Upgrade to larger EC2 instances to process data faster",
        ],
        answer: 0,
        explanation:
          "Cross-Region data transfer between EC2 and RDS incurs charges in both directions. Moving RDS to the same Region eliminates this cost (intra-AZ transfer is free for RDS, and intra-Region is much cheaper). CloudFront reduces data transfer costs because CloudFront-to-internet pricing is lower than EC2-to-internet, and caching reduces origin fetches. VPC Peering still incurs cross-Region transfer charges.",
      },
      {
        id: "d4-savings-009",
        domain: 4,
        topic: "Savings Plans",
        difficulty: "medium",
        relatedNoteSlug: "cost-optimization",
        question:
          "A company commits to $10/hour of compute usage through a Compute Savings Plan. In a given hour, they use $15 worth of compute. How is the billing calculated?",
        options: [
          "A. The entire $15 is charged at the Savings Plan rate",
          "B. $10 is charged at the Savings Plan rate and $5 is charged at On-Demand rates",
          "C. The excess $5 is rejected and the compute is throttled",
          "D. The $10 commitment is forfeited and the full $15 is charged at On-Demand rates",
        ],
        answer: 1,
        explanation:
          "Savings Plans apply the discounted rate up to the committed amount ($10/hour). Any usage beyond the commitment is charged at regular On-Demand rates. The commitment is a minimum spend, not a cap. You always pay at least the committed amount even if actual usage is lower, but you are never throttled or denied resources for exceeding it.",
      },
      {
        id: "d4-budgets-010",
        domain: 4,
        topic: "Cost Explorer",
        difficulty: "easy",
        relatedNoteSlug: "cost-optimization",
        question:
          "A company wants to receive an email alert when their monthly AWS spending is forecasted to exceed $50,000. Which service should they configure?",
        options: [
          "A. AWS Cost Explorer forecast",
          "B. AWS Budgets with a forecasted cost budget and SNS notification",
          "C. Amazon CloudWatch billing alarm",
          "D. AWS Trusted Advisor cost optimization check",
        ],
        answer: 1,
        explanation:
          "AWS Budgets supports forecasted cost budgets that alert when projected spending is expected to exceed the defined threshold. Notifications can be sent via email or SNS when actual or forecasted costs cross the budget amount. CloudWatch billing alarms only trigger on actual spend, not forecasted. Cost Explorer shows forecasts visually but does not send automated alerts.",
      },
      {
        id: "d4-spot-011",
        domain: 4,
        topic: "Spot",
        difficulty: "hard",
        relatedNoteSlug: "cost-optimization",
        question:
          "A company runs a containerized microservices application on ECS with Fargate. Some services are critical (payment processing) while others are fault-tolerant (report generation). How should they optimize costs using Fargate pricing options?",
        options: [
          "A. Run all services on Fargate Spot for maximum savings",
          "B. Run critical services on regular Fargate and fault-tolerant services on Fargate Spot",
          "C. Migrate all services to EC2 Spot Instances for better pricing",
          "D. Use Fargate with Compute Savings Plans for all services",
        ],
        answer: 1,
        explanation:
          "Fargate Spot provides up to 70% discount compared to regular Fargate pricing but can be interrupted with a 30-second warning. Critical services like payment processing should run on regular Fargate for reliability, while fault-tolerant services like report generation can safely use Fargate Spot. This mixed approach optimizes cost while maintaining reliability for critical workloads.",
      },
      {
        id: "d4-pricing-012",
        domain: 4,
        topic: "Pricing",
        difficulty: "medium",
        relatedNoteSlug: "cost-optimization",
        question:
          "A company has multiple AWS accounts under an AWS Organization. They want to maximize volume discounts on S3 storage and data transfer across all accounts. Which billing feature enables this?",
        options: [
          "A. AWS Cost Allocation Tags",
          "B. Consolidated Billing in AWS Organizations",
          "C. AWS Budgets with linked accounts",
          "D. Individual account billing with cost sharing",
        ],
        answer: 1,
        explanation:
          "Consolidated Billing aggregates usage across all accounts in an AWS Organization into a single bill. This combined usage qualifies for volume pricing tiers (e.g., S3 storage tiers, data transfer tiers) that individual accounts might not reach on their own. It also simplifies billing management and enables sharing of Reserved Instance and Savings Plan benefits across accounts.",
      },
      {
        id: "d4-optimizer-013",
        domain: 4,
        topic: "Compute Optimizer",
        difficulty: "hard",
        relatedNoteSlug: "cost-optimization",
        question:
          "AWS Compute Optimizer recommends changing an m5.2xlarge instance to an m5.xlarge, projecting 40% cost savings with minimal performance impact. However, the application occasionally spikes to 90% CPU during batch processing. What should the team do before implementing the recommendation?",
        options: [
          "A. Implement the recommendation immediately since Compute Optimizer accounts for spikes",
          "B. Review the CloudWatch CPU utilization metrics at the p99 percentile and test the workload on the recommended instance type before committing",
          "C. Ignore the recommendation since the application has CPU spikes",
          "D. Switch to a burstable t3.xlarge instance instead",
        ],
        answer: 1,
        explanation:
          "Compute Optimizer recommendations are based on historical utilization patterns but should be validated before implementation. Reviewing p99 CPU metrics ensures that peak usage is considered, and testing on the recommended instance type confirms that batch processing performance is acceptable. Blindly implementing or ignoring recommendations are both suboptimal approaches.",
      },
      {
        id: "d4-s3cost-014",
        domain: 4,
        topic: "Pricing",
        difficulty: "easy",
        relatedNoteSlug: "cost-optimization",
        question:
          "A company stores application logs in S3 Standard. Logs older than 30 days are rarely accessed, and logs older than 90 days are only needed for compliance and can tolerate retrieval times of up to 12 hours. Which lifecycle policy minimizes storage costs?",
        options: [
          "A. Transition to S3 Glacier Flexible Retrieval after 30 days, delete after 90 days",
          "B. Transition to S3 Standard-IA after 30 days, transition to S3 Glacier Deep Archive after 90 days",
          "C. Keep all logs in S3 Standard and delete after 90 days",
          "D. Transition to S3 One Zone-IA after 30 days, delete after 90 days",
        ],
        answer: 1,
        explanation:
          "This two-tier lifecycle policy optimizes costs: S3 Standard-IA (lower cost than Standard, immediate access) for logs 30-90 days old that are rarely accessed, and S3 Glacier Deep Archive (lowest cost, 12-hour retrieval) for compliance retention beyond 90 days. One Zone-IA lacks the durability of Standard-IA, and deleting at 90 days would violate compliance requirements.",
      },
      {
        id: "d4-reserved-015",
        domain: 4,
        topic: "Reserved",
        difficulty: "medium",
        relatedNoteSlug: "cost-optimization",
        question:
          "A company is deciding between Convertible Reserved Instances and Standard Reserved Instances for a 3-year term. Their application may need to change instance families as new generations are released. Which option provides the flexibility they need?",
        options: [
          "A. Standard Reserved Instances with the ability to modify instance size within the same family",
          "B. Convertible Reserved Instances that can be exchanged for different instance families, OS, or tenancy",
          "C. On-Demand Instances with Savings Plans applied",
          "D. Spot Instances with a diversified fleet",
        ],
        answer: 1,
        explanation:
          "Convertible Reserved Instances can be exchanged for different instance families, operating systems, and tenancies during the term, providing flexibility for changing requirements. The trade-off is a lower discount (up to 54%) compared to Standard RIs (up to 72%). Standard RIs can only be modified within the same instance family (e.g., m5.large to m5.xlarge).",
      },
    ],
  },
  {
    slug: "security-advanced",
    title: "Security Advanced",
    description: "WAF, Shield, GuardDuty, Macie, Inspector, Secrets Manager, and advanced security patterns.",
    questions: [
      {
        id: "d1-waf-001",
        domain: 1,
        topic: "WAF",
        difficulty: "easy",
        relatedNoteSlug: "security-services",
        question:
          "A company hosts a public-facing web application behind an Application Load Balancer. They want to block common web exploits such as SQL injection and cross-site scripting (XSS). Which AWS service should they use?",
        options: [
          "A. AWS Shield Standard",
          "B. AWS WAF with managed rule groups",
          "C. Amazon GuardDuty",
          "D. Security Groups on the ALB",
        ],
        answer: 1,
        explanation:
          "AWS WAF (Web Application Firewall) can be associated with ALB, CloudFront, or API Gateway to inspect HTTP/HTTPS requests and block common web exploits. AWS Managed Rules provide pre-configured rule groups for SQL injection, XSS, and other OWASP Top 10 vulnerabilities. Shield protects against DDoS, not application-layer exploits.",
      },
      {
        id: "d1-waf-002",
        domain: 1,
        topic: "WAF",
        difficulty: "medium",
        relatedNoteSlug: "security-services",
        question:
          "A company needs to rate-limit API requests from individual IP addresses to prevent abuse of their API Gateway endpoint. They also want to automatically block IPs that exceed 2,000 requests in a 5-minute window. Which solution is MOST effective?",
        options: [
          "A. API Gateway usage plans with API keys",
          "B. AWS WAF rate-based rules associated with the API Gateway stage",
          "C. A Lambda authorizer that tracks request counts in DynamoDB",
          "D. CloudFront with origin request limits",
        ],
        answer: 1,
        explanation:
          "AWS WAF rate-based rules automatically count requests from each IP address and block those exceeding the defined threshold within a 5-minute evaluation window. When associated with API Gateway, WAF inspects requests before they reach the backend. API Gateway usage plans throttle by API key, not by source IP address.",
      },
      {
        id: "d1-shield-003",
        domain: 1,
        topic: "Shield",
        difficulty: "medium",
        relatedNoteSlug: "security-services",
        question:
          "A financial services company needs protection against sophisticated DDoS attacks with 24/7 access to the AWS DDoS Response Team (DRT) and cost protection for scaling during an attack. Which service tier should they subscribe to?",
        options: [
          "A. AWS Shield Standard",
          "B. AWS Shield Advanced",
          "C. AWS WAF with rate-based rules",
          "D. Amazon CloudFront with Origin Shield",
        ],
        answer: 1,
        explanation:
          "AWS Shield Advanced provides enhanced DDoS protection with 24/7 access to the DDoS Response Team (DRT), advanced attack diagnostics, cost protection for scaling charges incurred during DDoS attacks, and near real-time visibility into attacks. Shield Standard is automatically enabled for all AWS accounts but only provides basic Layer 3/4 protection without DRT access or cost protection.",
      },
      {
        id: "d1-shield-004",
        domain: 1,
        topic: "Shield",
        difficulty: "hard",
        relatedNoteSlug: "security-services",
        question:
          "A company subscribes to AWS Shield Advanced and experiences a volumetric DDoS attack that causes their Auto Scaling group to scale out significantly, increasing EC2 costs by $15,000. How can they recover these costs?",
        options: [
          "A. AWS automatically credits the account for all DDoS-related charges",
          "B. Request a credit through the Shield Advanced cost protection feature by filing a case with AWS Support",
          "C. Shield Advanced prevents all scaling, so no additional costs are incurred",
          "D. Use AWS Budgets to set a spending cap that prevents scaling beyond the budget",
        ],
        answer: 1,
        explanation:
          "Shield Advanced cost protection provides credits for scaling charges on protected resources (EC2, ELB, CloudFront, Route 53, Global Accelerator) that result from a DDoS attack. The customer must file a support case with the AWS Shield team to request the credit. Credits are not automatic and require verification that the scaling was caused by a DDoS event.",
      },
      {
        id: "d1-guardduty-005",
        domain: 1,
        topic: "GuardDuty",
        difficulty: "easy",
        relatedNoteSlug: "security-services",
        question:
          "A security team wants to continuously monitor their AWS accounts for malicious activity such as unauthorized API calls, cryptocurrency mining on EC2 instances, and compromised credentials. Which service provides this intelligent threat detection?",
        options: [
          "A. AWS Config",
          "B. Amazon GuardDuty",
          "C. AWS CloudTrail",
          "D. Amazon Inspector",
        ],
        answer: 1,
        explanation:
          "Amazon GuardDuty is a managed threat detection service that continuously analyzes CloudTrail logs, VPC Flow Logs, and DNS logs using machine learning and threat intelligence to identify malicious activity. It detects compromised instances, unauthorized access, and cryptocurrency mining. CloudTrail records API calls but does not analyze them for threats.",
      },
      {
        id: "d1-guardduty-006",
        domain: 1,
        topic: "GuardDuty",
        difficulty: "medium",
        relatedNoteSlug: "security-services",
        question:
          "A company enables GuardDuty across all accounts in their AWS Organization. They want to automatically remediate findings such as disabling compromised IAM access keys. Which integration should they implement?",
        options: [
          "A. GuardDuty directly invokes Lambda functions for remediation",
          "B. EventBridge rules that match GuardDuty finding events and trigger Lambda remediation functions",
          "C. AWS Config rules that evaluate GuardDuty findings",
          "D. CloudWatch Alarms on GuardDuty metrics",
        ],
        answer: 1,
        explanation:
          "GuardDuty publishes findings to Amazon EventBridge, where rules can match specific finding types and trigger automated remediation through Lambda functions, Step Functions, or SSM Automation. For example, a rule matching 'UnauthorizedAccess:IAMUser/InstanceCredentialExfiltration' can trigger a Lambda function that disables the compromised access key. GuardDuty does not directly invoke Lambda.",
      },
      {
        id: "d1-macie-007",
        domain: 1,
        topic: "Macie",
        difficulty: "medium",
        relatedNoteSlug: "security-services",
        question:
          "A healthcare company stores patient records in Amazon S3 and needs to automatically discover and classify sensitive data such as personally identifiable information (PII) and protected health information (PHI). Which service should they use?",
        options: [
          "A. Amazon GuardDuty",
          "B. Amazon Macie",
          "C. AWS Config with custom rules",
          "D. Amazon Comprehend",
        ],
        answer: 1,
        explanation:
          "Amazon Macie uses machine learning and pattern matching to automatically discover, classify, and protect sensitive data stored in S3. It can identify PII (names, addresses, credit card numbers), PHI, and custom data types. Macie provides an inventory of S3 buckets with their security posture and alerts on publicly accessible or unencrypted buckets containing sensitive data.",
      },
      {
        id: "d1-macie-008",
        domain: 1,
        topic: "Macie",
        difficulty: "hard",
        relatedNoteSlug: "security-services",
        question:
          "A company uses Amazon Macie to scan S3 buckets for sensitive data. They need to detect a custom data pattern (internal employee IDs in the format EMP-XXXXXX) that Macie does not recognize by default. How should they configure Macie?",
        options: [
          "A. Create a custom data identifier with a regex pattern matching EMP-\\d{6}",
          "B. Modify the Macie managed data identifiers to include the new pattern",
          "C. Use S3 Object Lambda to scan objects before Macie processes them",
          "D. Create a CloudWatch metric filter for the pattern in S3 access logs",
        ],
        answer: 0,
        explanation:
          "Macie custom data identifiers allow you to define regex patterns and optional keyword proximity rules to detect organization-specific sensitive data. A regex like EMP-\\d{6} would match the employee ID format. Managed data identifiers are AWS-maintained and cannot be modified. Custom identifiers complement the built-in detection capabilities.",
      },
      {
        id: "d1-inspector-009",
        domain: 1,
        topic: "Inspector",
        difficulty: "easy",
        relatedNoteSlug: "security-services",
        question:
          "A company needs to automatically scan their EC2 instances and container images in ECR for software vulnerabilities and unintended network exposure. Which service provides this automated vulnerability management?",
        options: [
          "A. Amazon GuardDuty",
          "B. Amazon Inspector",
          "C. AWS Trusted Advisor",
          "D. AWS Systems Manager Patch Manager",
        ],
        answer: 1,
        explanation:
          "Amazon Inspector automatically discovers and scans EC2 instances, Lambda functions, and container images in ECR for software vulnerabilities (CVEs) and unintended network exposure. It provides prioritized findings with severity scores and remediation guidance. GuardDuty detects threats from activity patterns, while Inspector focuses on vulnerability assessment of workloads.",
      },
      {
        id: "d1-inspector-010",
        domain: 1,
        topic: "Inspector",
        difficulty: "medium",
        relatedNoteSlug: "security-services",
        question:
          "A DevOps team wants to integrate vulnerability scanning into their CI/CD pipeline so that container images with critical vulnerabilities are blocked from being deployed to ECS. Which approach uses Amazon Inspector?",
        options: [
          "A. Enable Inspector scanning on the ECR repository and configure ECR image scanning policies to block images with critical findings",
          "B. Run Inspector assessments manually after each deployment",
          "C. Use Inspector to scan running ECS tasks and roll back if vulnerabilities are found",
          "D. Configure Inspector to scan Dockerfiles in the source code repository",
        ],
        answer: 0,
        explanation:
          "Amazon Inspector integrates with ECR to automatically scan container images when they are pushed. Combined with ECR image scanning policies, images with critical or high-severity findings can be blocked from being pulled for deployment. This shift-left approach catches vulnerabilities before they reach production. Inspector does not scan Dockerfiles or source code directly.",
      },
      {
        id: "d1-secrets-011",
        domain: 1,
        topic: "Secrets Manager",
        difficulty: "easy",
        relatedNoteSlug: "encryption-kms",
        question:
          "A development team hard-codes database credentials in their application configuration files. The security team requires that credentials be stored securely and rotated automatically every 30 days. Which service should they use?",
        options: [
          "A. AWS Systems Manager Parameter Store with SecureString parameters",
          "B. AWS Secrets Manager with automatic rotation enabled",
          "C. AWS KMS to encrypt the configuration files",
          "D. IAM roles with temporary credentials",
        ],
        answer: 1,
        explanation:
          "AWS Secrets Manager is designed for storing and automatically rotating secrets such as database credentials, API keys, and tokens. It provides built-in rotation Lambda functions for RDS, Redshift, and DocumentDB. Parameter Store SecureString can store secrets but does not provide built-in automatic rotation. KMS encrypts data but does not manage credential lifecycle.",
      },
      {
        id: "d1-secrets-012",
        domain: 1,
        topic: "Secrets Manager",
        difficulty: "medium",
        relatedNoteSlug: "encryption-kms",
        question:
          "A company uses AWS Secrets Manager to store RDS database credentials. They enable automatic rotation with a 30-day schedule. During the first rotation, the application experiences a brief connection failure. What is the MOST likely cause and recommended fix?",
        options: [
          "A. The rotation Lambda function failed; increase its timeout",
          "B. The application caches the old credentials; implement the Secrets Manager SDK to retrieve the current secret on connection failure",
          "C. The RDS instance was rebooted during rotation; enable Multi-AZ",
          "D. The KMS key used to encrypt the secret was deleted",
        ],
        answer: 1,
        explanation:
          "When Secrets Manager rotates a secret, the old credentials become invalid. Applications that cache credentials will fail until they retrieve the new secret. The recommended pattern is to catch authentication failures and call GetSecretValue to retrieve the current credentials. The Secrets Manager SDK provides this retry logic. The rotation Lambda function updates both the secret and the database password.",
      },
      {
        id: "d1-acm-013",
        domain: 1,
        topic: "ACM",
        difficulty: "easy",
        relatedNoteSlug: "encryption-kms",
        question:
          "A company needs to provision and manage SSL/TLS certificates for their Application Load Balancer and CloudFront distribution at no additional cost. Which service should they use?",
        options: [
          "A. AWS KMS to generate SSL certificates",
          "B. AWS Certificate Manager (ACM)",
          "C. Self-signed certificates stored in S3",
          "D. Third-party CA certificates uploaded to IAM",
        ],
        answer: 1,
        explanation:
          "AWS Certificate Manager (ACM) provides free public SSL/TLS certificates that can be deployed on ALB, CloudFront, API Gateway, and other integrated services. ACM handles certificate renewal automatically. KMS manages encryption keys, not SSL certificates. While third-party certificates can be imported into ACM, using ACM-issued certificates is simpler and free.",
      },
      {
        id: "d1-acm-014",
        domain: 1,
        topic: "ACM",
        difficulty: "medium",
        relatedNoteSlug: "encryption-kms",
        question:
          "A company needs to use an ACM certificate with a CloudFront distribution. The certificate must cover both example.com and *.example.com. In which Region must the ACM certificate be created?",
        options: [
          "A. The same Region as the origin server",
          "B. us-east-1 (N. Virginia)",
          "C. Any Region, as CloudFront is a global service",
          "D. The Region closest to the majority of end users",
        ],
        answer: 1,
        explanation:
          "CloudFront requires ACM certificates to be created in the us-east-1 (N. Virginia) Region, regardless of where the origin is located. This is because CloudFront is a global service that manages its certificate configuration from us-east-1. ACM certificates for ALB or API Gateway must be in the same Region as the resource.",
      },
      {
        id: "d1-sechub-015",
        domain: 1,
        topic: "Security Hub",
        difficulty: "medium",
        relatedNoteSlug: "security-services",
        question:
          "A company uses GuardDuty, Inspector, Macie, and Firewall Manager across multiple accounts. They need a single pane of glass to view and prioritize all security findings with automated compliance checks against CIS AWS Foundations Benchmark. Which service provides this?",
        options: [
          "A. Amazon Detective",
          "B. AWS Security Hub",
          "C. AWS Config Aggregator",
          "D. CloudWatch Dashboards",
        ],
        answer: 1,
        explanation:
          "AWS Security Hub aggregates security findings from GuardDuty, Inspector, Macie, Firewall Manager, and third-party tools into a centralized dashboard. It provides automated compliance checks against standards like CIS AWS Foundations Benchmark, PCI DSS, and AWS Foundational Security Best Practices. Detective is for investigating findings, not aggregating them.",
      },
      {
        id: "d1-sechub-016",
        domain: 1,
        topic: "Security Hub",
        difficulty: "hard",
        relatedNoteSlug: "security-services",
        question:
          "A company enables AWS Security Hub with the AWS Foundational Security Best Practices standard. They want to automatically remediate failed checks, such as enabling S3 bucket encryption when it is found disabled. Which architecture should they implement?",
        options: [
          "A. Security Hub directly remediates findings using built-in auto-remediation",
          "B. Security Hub sends findings to EventBridge, which triggers a Step Functions workflow that executes SSM Automation documents for remediation",
          "C. Use AWS Config auto-remediation instead of Security Hub",
          "D. Create a Lambda function that polls Security Hub findings every hour",
        ],
        answer: 1,
        explanation:
          "Security Hub publishes findings to EventBridge, enabling event-driven remediation workflows. A Step Functions workflow can orchestrate complex remediation logic, calling SSM Automation documents (e.g., AWS-EnableS3BucketEncryption) for each finding type. Security Hub does not have built-in auto-remediation. While Config auto-remediation works for Config rules, Security Hub covers findings from multiple sources.",
      },
      {
        id: "d1-waf-017",
        domain: 1,
        topic: "WAF",
        difficulty: "hard",
        relatedNoteSlug: "security-services",
        question:
          "A company uses AWS WAF on their CloudFront distribution. They want to allow requests only from specific countries and block all others, while also protecting against known malicious IP addresses. Which combination of WAF rules should they configure?",
        options: [
          "A. A single rate-based rule with geographic restrictions",
          "B. A geo-match rule to allow specific countries combined with an IP reputation managed rule group",
          "C. CloudFront geographic restrictions without WAF",
          "D. A custom Lambda@Edge function to check request origins",
        ],
        answer: 1,
        explanation:
          "AWS WAF geo-match conditions allow or block requests based on the country of origin. Combined with the Amazon IP Reputation List managed rule group (which blocks known malicious IPs, botnets, and command-and-control servers), this provides layered protection. CloudFront geographic restrictions can block countries but cannot be combined with IP reputation checks in the same evaluation.",
      },
      {
        id: "d1-secrets-018",
        domain: 1,
        topic: "Secrets Manager",
        difficulty: "hard",
        relatedNoteSlug: "encryption-kms",
        question:
          "A multi-account organization needs to share a database secret stored in Secrets Manager in Account A with a Lambda function in Account B. What is the recommended approach?",
        options: [
          "A. Copy the secret to Account B using a cross-account replication feature",
          "B. Add a resource-based policy on the secret in Account A allowing Account B access, and grant the Lambda execution role in Account B permission to call GetSecretValue with the secret ARN",
          "C. Store the secret in both accounts and synchronize them manually",
          "D. Use AWS Systems Manager Parameter Store instead, as it supports cross-account access natively",
        ],
        answer: 1,
        explanation:
          "Secrets Manager supports resource-based policies that grant cross-account access. The secret in Account A needs a resource policy allowing the Account B principal to access it, and the Lambda execution role in Account B needs IAM permissions to call secretsmanager:GetSecretValue on the secret ARN. If the secret is encrypted with a CMK, the KMS key policy must also allow cross-account decrypt.",
      },
      {
        id: "d1-guardduty-019",
        domain: 1,
        topic: "GuardDuty",
        difficulty: "hard",
        relatedNoteSlug: "security-services",
        question:
          "Amazon GuardDuty generates a finding of type 'CryptoCurrency:EC2/BitcoinTool.B!DNS' for an EC2 instance. What does this finding indicate, and what is the recommended immediate action?",
        options: [
          "A. The instance is hosting a Bitcoin wallet; no action needed if intentional",
          "B. The instance is querying DNS names associated with cryptocurrency mining; isolate the instance immediately and investigate for compromise",
          "C. The instance received Bitcoin as payment; review billing settings",
          "D. A user on the instance visited a cryptocurrency website; update the browser",
        ],
        answer: 1,
        explanation:
          "This GuardDuty finding indicates that the EC2 instance is querying domain names associated with Bitcoin or other cryptocurrency mining pools, suggesting the instance may be compromised and used for unauthorized mining. The recommended response is to isolate the instance (modify security group to restrict traffic), capture a forensic snapshot of the EBS volume, and investigate the root cause.",
      },
      {
        id: "d1-inspector-020",
        domain: 1,
        topic: "Inspector",
        difficulty: "hard",
        relatedNoteSlug: "security-services",
        question:
          "A company uses Amazon Inspector to scan their EC2 fleet. They receive a critical finding for CVE-2023-XXXXX on 50 instances running Amazon Linux 2. They need to patch all affected instances with minimal downtime. Which approach is MOST operationally efficient?",
        options: [
          "A. Manually SSH into each instance and run yum update",
          "B. Use AWS Systems Manager Patch Manager to create a patch baseline and deploy patches across all affected instances using a maintenance window",
          "C. Terminate all 50 instances and launch new ones with an updated AMI",
          "D. Use AWS Config to automatically apply patches when non-compliance is detected",
        ],
        answer: 1,
        explanation:
          "AWS Systems Manager Patch Manager automates the patching process across fleets of instances. A patch baseline defines which patches to approve, and a maintenance window schedules the patching during low-traffic periods. Patch Manager integrates with Inspector findings to prioritize critical vulnerabilities. Manual SSH is not scalable, and terminating instances causes unnecessary downtime.",
      },
    ],
  },
  {
    slug: "high-availability",
    title: "High Availability & Resilience",
    description: "Multi-AZ, Multi-Region, fault tolerance, and resilience patterns.",
    questions: [
      {
        id: "d2-multiaz-001",
        domain: 2,
        topic: "Multi-AZ",
        difficulty: "easy",
        relatedNoteSlug: "auto-scaling-elb",
        question:
          "A company runs a web application on EC2 instances in a single Availability Zone behind an Application Load Balancer. They want to improve availability in case the AZ experiences an outage. What is the SIMPLEST change to improve resilience?",
        options: [
          "A. Add a second ALB in another AZ",
          "B. Deploy EC2 instances across multiple Availability Zones and register them with the existing ALB",
          "C. Create a Route 53 failover record to a static S3 website",
          "D. Enable EC2 Auto Recovery on all instances",
        ],
        answer: 1,
        explanation:
          "Distributing EC2 instances across multiple AZs and registering them with the ALB provides high availability. The ALB automatically routes traffic only to healthy instances and spans multiple AZs. If one AZ fails, the ALB directs traffic to healthy instances in the remaining AZs. This is the foundational Multi-AZ architecture pattern.",
      },
      {
        id: "d2-multiaz-002",
        domain: 2,
        topic: "Multi-AZ",
        difficulty: "medium",
        relatedNoteSlug: "rds-aurora",
        question:
          "A company uses Amazon Aurora MySQL as their primary database. They need the database to survive an AZ failure with automatic failover in under 30 seconds. Which Aurora feature provides this?",
        options: [
          "A. Aurora Read Replicas in the same AZ",
          "B. Aurora Multi-AZ with Aurora Replicas in different AZs",
          "C. Aurora Serverless v2",
          "D. Aurora cross-Region Read Replicas",
        ],
        answer: 1,
        explanation:
          "Aurora automatically maintains copies of data across three AZs and supports up to 15 Aurora Replicas. If the primary instance fails, Aurora automatically promotes a Replica in a different AZ as the new primary, typically completing failover in under 30 seconds. Cross-Region Replicas provide disaster recovery but with higher replication lag.",
      },
      {
        id: "d2-multireg-003",
        domain: 2,
        topic: "Multi-Region",
        difficulty: "hard",
        relatedNoteSlug: "rds-aurora",
        question:
          "A global SaaS company needs their application to remain available even if an entire AWS Region goes down. They require read-write capability in multiple Regions with sub-second replication lag for their Aurora PostgreSQL database. Which solution meets these requirements?",
        options: [
          "A. Aurora cross-Region Read Replicas with manual promotion",
          "B. Aurora Global Database with write forwarding enabled",
          "C. DynamoDB Global Tables",
          "D. RDS Multi-AZ with cross-Region Read Replicas",
        ],
        answer: 1,
        explanation:
          "Aurora Global Database replicates data across Regions with typical lag under 1 second. Write forwarding allows secondary Region clusters to forward write requests to the primary Region, enabling read-write capability from any Region. In a disaster, a secondary Region can be promoted to primary in under 1 minute. DynamoDB Global Tables provide multi-active writes but require a different data model.",
      },
      {
        id: "d2-r53-004",
        domain: 2,
        topic: "Route 53",
        difficulty: "easy",
        relatedNoteSlug: "dr-strategies",
        question:
          "A company has web servers in two AWS Regions. They want Route 53 to direct users to the Region that provides the lowest latency. Which routing policy should they use?",
        options: [
          "A. Simple routing",
          "B. Weighted routing",
          "C. Latency-based routing",
          "D. Geolocation routing",
        ],
        answer: 2,
        explanation:
          "Route 53 latency-based routing measures the latency between the user and each AWS Region, then routes the DNS query to the Region with the lowest latency. This provides the best user experience by directing traffic to the nearest healthy Region. Geolocation routing directs based on the user's geographic location, which does not always correlate with lowest latency.",
      },
      {
        id: "d2-r53-005",
        domain: 2,
        topic: "Route 53",
        difficulty: "medium",
        relatedNoteSlug: "dr-strategies",
        question:
          "A company uses Route 53 with health checks for their multi-Region application. They want to implement a cascading failover: primary in us-east-1, secondary in eu-west-1, and tertiary in ap-southeast-1. Which Route 53 configuration achieves this?",
        options: [
          "A. Weighted routing with decreasing weights",
          "B. Failover routing with nested failover records (primary → secondary failover pair as secondary)",
          "C. Multivalue answer routing with health checks",
          "D. Geoproximity routing with bias values",
        ],
        answer: 1,
        explanation:
          "Cascading failover is achieved by nesting failover records. The top-level failover record points to us-east-1 as primary and a secondary failover record as the secondary. The secondary failover record points to eu-west-1 as primary and ap-southeast-1 as secondary. If us-east-1 fails, traffic goes to eu-west-1; if both fail, traffic goes to ap-southeast-1.",
      },
      {
        id: "d2-ga-006",
        domain: 2,
        topic: "Global Accelerator",
        difficulty: "medium",
        relatedNoteSlug: "dr-strategies",
        question:
          "A company has endpoints in multiple AWS Regions and wants to improve availability and performance for global users. They need static anycast IP addresses and automatic failover between Regions in under 30 seconds. Which service should they use?",
        options: [
          "A. Amazon CloudFront",
          "B. AWS Global Accelerator",
          "C. Route 53 with health checks",
          "D. AWS Transit Gateway inter-Region peering",
        ],
        answer: 1,
        explanation:
          "AWS Global Accelerator provides two static anycast IP addresses that route traffic through the AWS global network to optimal endpoints. It performs health checks and automatically fails over to healthy endpoints in other Regions within seconds, without DNS caching delays. CloudFront caches content but does not provide static IPs or instant failover for dynamic applications.",
      },
      {
        id: "d2-ga-007",
        domain: 2,
        topic: "Global Accelerator",
        difficulty: "hard",
        relatedNoteSlug: "dr-strategies",
        question:
          "A gaming company needs to route UDP traffic from global players to the nearest healthy game server with minimal latency. DNS-based routing is too slow due to client-side DNS caching causing 5-minute failover delays. Which solution eliminates this problem?",
        options: [
          "A. Route 53 with a 60-second TTL",
          "B. AWS Global Accelerator with endpoint groups in multiple Regions",
          "C. CloudFront with WebSocket support",
          "D. Network Load Balancer with cross-zone load balancing",
        ],
        answer: 1,
        explanation:
          "Global Accelerator uses anycast IP addresses at AWS edge locations, routing traffic at the network layer rather than through DNS. This eliminates DNS caching delays because the static IP addresses never change — only the backend routing changes. Global Accelerator supports TCP and UDP traffic, making it ideal for gaming workloads. Route 53 TTL reduction helps but cannot eliminate client-side DNS caching entirely.",
      },
      {
        id: "d2-aurora-008",
        domain: 2,
        topic: "Aurora",
        difficulty: "medium",
        relatedNoteSlug: "rds-aurora",
        question:
          "A company uses Aurora MySQL and wants to ensure that their application automatically reconnects to the new primary instance after a failover without changing connection strings. Which Aurora feature enables this?",
        options: [
          "A. Aurora custom endpoints",
          "B. Aurora cluster endpoint (writer endpoint)",
          "C. Aurora instance endpoints",
          "D. Route 53 CNAME records pointing to the primary instance",
        ],
        answer: 1,
        explanation:
          "The Aurora cluster endpoint (writer endpoint) is a DNS name that always points to the current primary instance. After a failover, Aurora automatically updates the cluster endpoint to point to the new primary. Applications using the cluster endpoint reconnect to the new primary without any configuration changes. Instance endpoints point to specific instances and do not follow failover.",
      },
      {
        id: "d2-sqs-dlq-009",
        domain: 2,
        topic: "SQS",
        difficulty: "medium",
        relatedNoteSlug: "auto-scaling-elb",
        question:
          "A company processes orders through an SQS queue. Occasionally, malformed orders cause the processing Lambda function to fail repeatedly. These poison messages block the queue and delay processing of valid orders. How should they handle this?",
        options: [
          "A. Increase the Lambda function timeout to allow more processing time",
          "B. Configure a dead-letter queue (DLQ) with a maxReceiveCount of 3, and set up a CloudWatch alarm on the DLQ message count",
          "C. Delete messages that fail processing on the first attempt",
          "D. Use SQS FIFO queue to ensure ordered processing",
        ],
        answer: 1,
        explanation:
          "A dead-letter queue captures messages that fail processing after a specified number of attempts (maxReceiveCount). Setting maxReceiveCount to 3 gives transient failures a chance to succeed while moving persistent failures to the DLQ. A CloudWatch alarm on the DLQ ApproximateNumberOfMessagesVisible metric alerts the team to investigate failed messages without blocking the main queue.",
      },
      {
        id: "d2-multiaz-010",
        domain: 2,
        topic: "Multi-AZ",
        difficulty: "easy",
        relatedNoteSlug: "auto-scaling-elb",
        question:
          "An Auto Scaling group is configured with a minimum of 4 instances across 2 Availability Zones. If one AZ experiences a complete failure, how many instances will the Auto Scaling group maintain?",
        options: [
          "A. 2 instances in the remaining AZ",
          "B. 4 instances in the remaining AZ",
          "C. 0 instances until the failed AZ recovers",
          "D. 4 instances split across 3 AZs after launching a new AZ",
        ],
        answer: 1,
        explanation:
          "Auto Scaling maintains the desired/minimum capacity regardless of AZ failures. If one AZ fails and 2 instances are lost, ASG launches 2 replacement instances in the remaining healthy AZ to maintain the minimum of 4. This is why it is important to set the minimum capacity to handle the loss of one AZ. ASG does not automatically add new AZs to its configuration.",
      },
      {
        id: "d2-r53-011",
        domain: 2,
        topic: "Route 53",
        difficulty: "hard",
        relatedNoteSlug: "dr-strategies",
        question:
          "A company runs an active-passive multi-Region setup. During a DR drill, they discover that Route 53 failover takes several minutes because some clients cache the DNS response. How can they minimize failover time?",
        options: [
          "A. Set the Route 53 record TTL to 0 seconds",
          "B. Set a low TTL (e.g., 60 seconds) on the Route 53 failover records and use health checks with a fast interval (10 seconds) and low failure threshold",
          "C. Use Route 53 multivalue answer routing instead of failover",
          "D. Replace Route 53 with a third-party DNS provider",
        ],
        answer: 1,
        explanation:
          "A low TTL (60 seconds) ensures clients refresh DNS records frequently, reducing the window of stale cache entries. Fast health check intervals (10 seconds instead of 30) with a low failure threshold (e.g., 2 failures) detect outages faster. Combined, these settings minimize failover time to approximately 1-2 minutes. A TTL of 0 is not recommended as it increases DNS query costs and may not be honored by all resolvers.",
      },
      {
        id: "d2-multiaz-012",
        domain: 2,
        topic: "Multi-AZ",
        difficulty: "medium",
        relatedNoteSlug: "rds-aurora",
        question:
          "A company uses Amazon ElastiCache for Redis as a session store for their web application. They need the cache to survive an AZ failure without data loss. Which ElastiCache configuration provides this?",
        options: [
          "A. ElastiCache single-node cluster with daily snapshots",
          "B. ElastiCache Redis cluster mode enabled with Multi-AZ and automatic failover",
          "C. ElastiCache Memcached with multiple nodes across AZs",
          "D. ElastiCache Redis with read replicas in the same AZ",
        ],
        answer: 1,
        explanation:
          "ElastiCache Redis with Multi-AZ and automatic failover maintains a primary node and replica nodes in different AZs. If the primary AZ fails, ElastiCache automatically promotes a replica in another AZ to primary with minimal data loss. Memcached does not support replication or persistence. Single-node clusters have no failover capability.",
      },
      {
        id: "d2-multireg-013",
        domain: 2,
        topic: "Multi-Region",
        difficulty: "hard",
        relatedNoteSlug: "dr-strategies",
        question:
          "A company needs to replicate S3 objects across three AWS Regions for compliance. They require that all replicas are kept in sync within 15 minutes of the source write. Which S3 feature should they use?",
        options: [
          "A. S3 Cross-Region Replication (CRR) with two replication rules",
          "B. S3 Replication Time Control (S3 RTC) with replication rules to both destination Regions",
          "C. AWS DataSync scheduled tasks to copy objects every 15 minutes",
          "D. S3 batch operations to copy objects on a schedule",
        ],
        answer: 1,
        explanation:
          "S3 Replication Time Control (RTC) guarantees that 99.99% of objects are replicated within 15 minutes, backed by an SLA. Standard CRR replicates most objects within seconds but does not provide a time guarantee. RTC also provides replication metrics and notifications for monitoring. DataSync and batch operations are not real-time replication solutions.",
      },
      {
        id: "d2-multiaz-014",
        domain: 2,
        topic: "Multi-AZ",
        difficulty: "easy",
        relatedNoteSlug: "auto-scaling-elb",
        question:
          "A company wants to ensure their Application Load Balancer distributes traffic evenly across instances in all Availability Zones, even when the number of instances per AZ is unequal. Which ALB feature should they enable?",
        options: [
          "A. Sticky sessions",
          "B. Cross-zone load balancing",
          "C. Connection draining",
          "D. Path-based routing",
        ],
        answer: 1,
        explanation:
          "Cross-zone load balancing distributes traffic evenly across all registered targets in all enabled AZs, regardless of how many targets are in each AZ. Without cross-zone load balancing, traffic is distributed evenly across AZs first, which can lead to uneven load on individual instances if AZs have different numbers of targets. ALB has cross-zone load balancing enabled by default.",
      },
      {
        id: "d2-multireg-015",
        domain: 2,
        topic: "Multi-Region",
        difficulty: "medium",
        relatedNoteSlug: "dr-strategies",
        question:
          "A company operates a Warm Standby DR setup with the primary Region in us-east-1 and a scaled-down environment in eu-west-1. During failover, they need to scale up the DR environment quickly. Which AWS service automates this scaling?",
        options: [
          "A. AWS CloudFormation StackSets to deploy additional resources",
          "B. Auto Scaling group policies that increase desired capacity, combined with pre-configured AMIs and RDS read replica promotion",
          "C. AWS Elastic Beanstalk environment cloning",
          "D. Manual EC2 instance launches from saved launch templates",
        ],
        answer: 1,
        explanation:
          "In a Warm Standby setup, the DR Region runs a scaled-down version of the production environment. During failover, Auto Scaling groups increase their desired capacity to production levels using pre-configured AMIs. RDS read replicas are promoted to standalone instances. This approach is faster than provisioning from scratch (Pilot Light) because the infrastructure is already running.",
      },
    ],
  },
  {
    slug: "caching-performance",
    title: "Caching & Performance",
    description: "ElastiCache, DAX, CloudFront, and performance optimization strategies.",
    questions: [
      {
        id: "d3-elasticache-001",
        domain: 3,
        topic: "ElastiCache",
        difficulty: "easy",
        relatedNoteSlug: "caching-strategies",
        question:
          "A web application frequently queries the same database records, causing high read load on the RDS instance. The team wants to add an in-memory caching layer to reduce database reads and improve response times. Which AWS service should they use?",
        options: [
          "A. Amazon DynamoDB Accelerator (DAX)",
          "B. Amazon ElastiCache",
          "C. Amazon CloudFront",
          "D. Amazon S3 Transfer Acceleration",
        ],
        answer: 1,
        explanation:
          "Amazon ElastiCache provides managed in-memory caching with Redis or Memcached engines. It sits between the application and the database, caching frequently accessed data to reduce database load and improve response times from milliseconds to microseconds. DAX is specifically for DynamoDB, and CloudFront caches HTTP responses at edge locations, not database queries.",
      },
      {
        id: "d3-elasticache-002",
        domain: 3,
        topic: "ElastiCache",
        difficulty: "medium",
        relatedNoteSlug: "caching-strategies",
        question:
          "A company needs an in-memory cache that supports data persistence, replication, pub/sub messaging, and complex data structures like sorted sets and geospatial indexes. Which ElastiCache engine should they choose?",
        options: [
          "A. ElastiCache for Memcached",
          "B. ElastiCache for Redis",
          "C. Amazon MemoryDB for Redis",
          "D. DynamoDB with DAX",
        ],
        answer: 1,
        explanation:
          "ElastiCache for Redis supports data persistence (RDB snapshots and AOF), replication with automatic failover, pub/sub messaging, and advanced data structures including sorted sets, geospatial indexes, HyperLogLog, and streams. Memcached is simpler and supports only basic key-value caching without persistence or replication. MemoryDB provides Redis-compatible durable database, not just caching.",
      },
      {
        id: "d3-elasticache-003",
        domain: 3,
        topic: "ElastiCache",
        difficulty: "medium",
        relatedNoteSlug: "caching-strategies",
        question:
          "A company needs a simple, multi-threaded caching solution that can scale horizontally by adding nodes. They do not need data persistence, replication, or complex data types. Which ElastiCache engine is the best fit?",
        options: [
          "A. ElastiCache for Redis in cluster mode",
          "B. ElastiCache for Memcached",
          "C. ElastiCache for Redis in standalone mode",
          "D. Amazon MemoryDB for Redis",
        ],
        answer: 1,
        explanation:
          "ElastiCache for Memcached is designed for simple caching use cases. It is multi-threaded (utilizing multiple CPU cores), supports horizontal scaling by adding nodes to the cluster, and provides automatic node discovery. It is ideal when you need a straightforward cache without persistence, replication, or advanced data structures. Redis is single-threaded per shard but offers more features.",
      },
      {
        id: "d3-dax-004",
        domain: 3,
        topic: "DAX",
        difficulty: "easy",
        relatedNoteSlug: "caching-strategies",
        question:
          "A company uses DynamoDB for their product catalog. Read latency is currently 5-10 milliseconds, but they need sub-millisecond read performance for their high-traffic product pages. Which caching solution requires the LEAST code changes?",
        options: [
          "A. ElastiCache for Redis with application-level caching logic",
          "B. DynamoDB Accelerator (DAX)",
          "C. CloudFront caching of API responses",
          "D. Application-level in-process caching with a HashMap",
        ],
        answer: 1,
        explanation:
          "DAX is a fully managed, DynamoDB-compatible caching service. Applications only need to change the DynamoDB client endpoint to the DAX cluster endpoint — all existing DynamoDB API calls (GetItem, Query, Scan) work without modification. DAX provides microsecond read latency for cached items. ElastiCache requires implementing cache-aside logic in the application code.",
      },
      {
        id: "d3-dax-005",
        domain: 3,
        topic: "DAX",
        difficulty: "hard",
        relatedNoteSlug: "caching-strategies",
        question:
          "A company uses DAX for read caching of their DynamoDB table. They notice that after updating an item in DynamoDB, the application still reads stale data for several minutes. What is the cause and the recommended solution?",
        options: [
          "A. DAX has a default item cache TTL of 5 minutes; reduce the TTL or use write-through by writing through DAX instead of directly to DynamoDB",
          "B. DynamoDB eventual consistency is causing the delay; switch to strongly consistent reads",
          "C. The DAX cluster needs more nodes to handle the read volume",
          "D. DAX does not support caching for UpdateItem operations",
        ],
        answer: 0,
        explanation:
          "DAX maintains an item cache with a default TTL of 5 minutes. When writes go directly to DynamoDB (bypassing DAX), the DAX cache is not invalidated and serves stale data until the TTL expires. The solution is either to reduce the item cache TTL or to perform writes through DAX (write-through), which automatically updates the cache. Strongly consistent reads bypass the DAX cache entirely but increase DynamoDB read costs.",
      },
      {
        id: "d3-cf-006",
        domain: 3,
        topic: "CloudFront",
        difficulty: "easy",
        relatedNoteSlug: "dns-cdn-edge",
        question:
          "A company hosts their website on EC2 instances in us-east-1. Users in Asia and Europe experience slow page load times due to high latency. Which service can cache and deliver content from edge locations closest to the users?",
        options: [
          "A. AWS Global Accelerator",
          "B. Amazon CloudFront",
          "C. Route 53 latency-based routing",
          "D. S3 Cross-Region Replication",
        ],
        answer: 1,
        explanation:
          "Amazon CloudFront is a CDN that caches content at 400+ edge locations worldwide. When a user requests content, CloudFront serves it from the nearest edge location, reducing latency significantly. For dynamic content, CloudFront uses optimized network paths to the origin. Global Accelerator improves network routing but does not cache content at edge locations.",
      },
      {
        id: "d3-cf-007",
        domain: 3,
        topic: "CloudFront",
        difficulty: "medium",
        relatedNoteSlug: "dns-cdn-edge",
        question:
          "A company serves both static assets (images, CSS, JS) and dynamic API responses through CloudFront. They want to cache static assets for 24 hours but ensure API responses are always fetched from the origin. How should they configure CloudFront?",
        options: [
          "A. Create a single cache behavior with a 24-hour TTL for all requests",
          "B. Create separate cache behaviors: one for /api/* with caching disabled (TTL 0) and one for static assets with a 24-hour TTL",
          "C. Disable CloudFront caching entirely and use it only for SSL termination",
          "D. Use Lambda@Edge to selectively cache requests",
        ],
        answer: 1,
        explanation:
          "CloudFront cache behaviors allow different caching configurations based on URL path patterns. A behavior for /api/* with TTL set to 0 (or forwarding all headers) ensures API requests always reach the origin. A default behavior for static assets with a 24-hour TTL caches them at edge locations. This provides optimal performance for both content types.",
      },
      {
        id: "d3-cf-008",
        domain: 3,
        topic: "CloudFront",
        difficulty: "hard",
        relatedNoteSlug: "dns-cdn-edge",
        question:
          "A media company uses CloudFront to distribute premium video content. They need to restrict access so that only paying subscribers can view the content, with URLs that expire after 1 hour. Which CloudFront feature should they use?",
        options: [
          "A. CloudFront Origin Access Control (OAC)",
          "B. CloudFront signed URLs or signed cookies with a custom policy specifying an expiration time",
          "C. S3 pre-signed URLs",
          "D. AWS WAF rules on the CloudFront distribution",
        ],
        answer: 1,
        explanation:
          "CloudFront signed URLs and signed cookies restrict access to content by requiring a valid signature generated with a trusted key. A custom policy can specify an expiration time (e.g., 1 hour), IP address restrictions, and the accessible URL path. OAC restricts origin access but does not control viewer access. S3 pre-signed URLs bypass CloudFront caching.",
      },
      {
        id: "d3-ga-009",
        domain: 3,
        topic: "Global Accelerator",
        difficulty: "medium",
        relatedNoteSlug: "dns-cdn-edge",
        question:
          "A company has an API running on EC2 instances behind an NLB. Global users experience variable latency due to internet routing. They want to improve performance by routing traffic through the AWS global network. The solution must support TCP and preserve the client source IP. Which service should they use?",
        options: [
          "A. Amazon CloudFront with custom origin",
          "B. AWS Global Accelerator with NLB endpoint",
          "C. Route 53 geoproximity routing",
          "D. AWS Transit Gateway with inter-Region peering",
        ],
        answer: 1,
        explanation:
          "AWS Global Accelerator routes traffic through the AWS global backbone network from the nearest edge location, reducing internet hops and improving latency consistency. It supports TCP and UDP, preserves client source IP when used with NLB or EC2 endpoints, and provides static anycast IPs. CloudFront is optimized for HTTP/HTTPS and does not preserve client IP for TCP connections.",
      },
      {
        id: "d3-elasticache-010",
        domain: 3,
        topic: "ElastiCache",
        difficulty: "hard",
        relatedNoteSlug: "caching-strategies",
        question:
          "A company implements a lazy-loading (cache-aside) caching strategy with ElastiCache Redis. They notice a high cache miss rate during peak hours, causing a thundering herd problem where hundreds of concurrent requests hit the database simultaneously for the same cache key. How should they mitigate this?",
        options: [
          "A. Increase the ElastiCache node size to handle more requests",
          "B. Implement a cache warming strategy that pre-populates frequently accessed keys before peak hours, combined with a mutex/lock pattern for cache misses",
          "C. Switch from lazy-loading to write-through caching for all data",
          "D. Increase the cache TTL to reduce the frequency of cache misses",
        ],
        answer: 1,
        explanation:
          "The thundering herd problem occurs when a popular cache key expires and many concurrent requests simultaneously query the database. Cache warming pre-populates hot keys before peak hours, reducing initial misses. A mutex pattern ensures only one request fetches from the database on a cache miss while others wait for the cache to be populated. Write-through for all data wastes cache space on infrequently accessed items.",
      },
      {
        id: "d3-cf-011",
        domain: 3,
        topic: "CloudFront",
        difficulty: "medium",
        relatedNoteSlug: "dns-cdn-edge",
        question:
          "A company deploys a new version of their website and needs to immediately invalidate all cached content in CloudFront to ensure users see the latest version. What is the MOST cost-effective approach for future deployments?",
        options: [
          "A. Create a CloudFront invalidation for /* after each deployment",
          "B. Use versioned file names (e.g., style.v2.css) or content hashes in file names so new deployments use new URLs",
          "C. Reduce the CloudFront cache TTL to 60 seconds for all content",
          "D. Disable CloudFront caching entirely during deployments",
        ],
        answer: 1,
        explanation:
          "Using versioned file names or content hashes (e.g., style.abc123.css) ensures that new deployments reference new URLs, which CloudFront treats as new objects. This avoids the need for invalidation requests (which have costs after the first 1,000 paths/month) and provides instant cache busting. Reducing TTL increases origin load, and wildcard invalidations can be expensive at scale.",
      },
      {
        id: "d3-elasticache-012",
        domain: 3,
        topic: "ElastiCache",
        difficulty: "medium",
        relatedNoteSlug: "caching-strategies",
        question:
          "A company needs to store user session data that must be accessible from any EC2 instance in their Auto Scaling group. Sessions should expire after 30 minutes of inactivity. Which solution provides the BEST performance and scalability?",
        options: [
          "A. Store sessions in an RDS MySQL database with a TTL column",
          "B. Store sessions in ElastiCache for Redis with the EXPIRE command for automatic TTL-based expiration",
          "C. Store sessions on EBS volumes shared via NFS",
          "D. Use EC2 sticky sessions on the ALB",
        ],
        answer: 1,
        explanation:
          "ElastiCache for Redis provides sub-millisecond access to session data and supports the EXPIRE command for automatic key expiration after a specified TTL. All EC2 instances can access the same Redis cluster, making sessions available regardless of which instance handles the request. Sticky sessions tie users to specific instances, reducing the effectiveness of load balancing and causing issues during scale-in.",
      },
      {
        id: "d3-cf-013",
        domain: 3,
        topic: "CloudFront",
        difficulty: "hard",
        relatedNoteSlug: "dns-cdn-edge",
        question:
          "A company uses CloudFront with an S3 origin. During flash sales, the origin receives a spike of requests for the same objects that are not yet cached. They want to reduce the load on S3 during these cache-fill events. Which CloudFront feature helps?",
        options: [
          "A. CloudFront Origin Shield",
          "B. CloudFront field-level encryption",
          "C. CloudFront real-time logs",
          "D. CloudFront origin failover",
        ],
        answer: 0,
        explanation:
          "CloudFront Origin Shield adds an additional caching layer between the edge locations and the origin. It acts as a centralized cache that collapses multiple requests for the same object into a single request to the origin. This significantly reduces origin load during cache-fill events and flash traffic spikes. Without Origin Shield, each edge location independently requests uncached objects from the origin.",
      },
      {
        id: "d3-dax-014",
        domain: 3,
        topic: "DAX",
        difficulty: "medium",
        relatedNoteSlug: "caching-strategies",
        question:
          "A company uses DAX for their DynamoDB-backed application. They want to use strongly consistent reads for critical operations while still benefiting from DAX caching for non-critical reads. How does DAX handle strongly consistent read requests?",
        options: [
          "A. DAX caches strongly consistent reads in a separate cache with a shorter TTL",
          "B. DAX passes strongly consistent read requests directly to DynamoDB, bypassing the cache entirely",
          "C. DAX does not support strongly consistent reads and returns an error",
          "D. DAX converts strongly consistent reads to eventually consistent reads automatically",
        ],
        answer: 1,
        explanation:
          "DAX passes strongly consistent read requests directly through to DynamoDB without caching the results. This ensures that strongly consistent reads always return the latest data from DynamoDB. Eventually consistent reads are served from the DAX cache when available. This allows applications to use both read consistency levels through the same DAX endpoint.",
      },
      {
        id: "d3-cf-015",
        domain: 3,
        topic: "CloudFront",
        difficulty: "easy",
        relatedNoteSlug: "dns-cdn-edge",
        question:
          "A company wants to serve their website over HTTPS using a custom domain name (www.example.com) through CloudFront. They need a free SSL certificate. Which service provides this?",
        options: [
          "A. AWS KMS",
          "B. AWS Certificate Manager (ACM) with a certificate in us-east-1",
          "C. Self-signed certificates uploaded to CloudFront",
          "D. Let's Encrypt certificates stored in S3",
        ],
        answer: 1,
        explanation:
          "AWS Certificate Manager (ACM) provides free public SSL/TLS certificates. For CloudFront, the certificate must be created in the us-east-1 Region. ACM handles automatic renewal, eliminating certificate management overhead. Self-signed certificates are not trusted by browsers, and while Let's Encrypt certificates work, they require manual renewal management.",
      },
    ],
  },
  {
    slug: "analytics-data",
    title: "Analytics & Data",
    description: "Athena, Glue, EMR, Redshift, Kinesis, and data analytics patterns.",
    questions: [
      {
        id: "d3-athena-001",
        domain: 3,
        topic: "Athena",
        difficulty: "easy",
        relatedNoteSlug: "data-analytics",
        question:
          "A company stores application logs in S3 in JSON format. They need to run ad-hoc SQL queries on this data without setting up any servers or loading data into a database. Which service should they use?",
        options: [
          "A. Amazon Redshift",
          "B. Amazon Athena",
          "C. Amazon EMR with Hive",
          "D. Amazon RDS with data import",
        ],
        answer: 1,
        explanation:
          "Amazon Athena is a serverless interactive query service that allows you to analyze data directly in S3 using standard SQL. There is no infrastructure to manage, and you pay only per query based on the amount of data scanned. Athena supports JSON, CSV, Parquet, ORC, and Avro formats. Redshift and EMR require cluster provisioning and management.",
      },
      {
        id: "d4-athena-002",
        domain: 4,
        topic: "Athena",
        difficulty: "medium",
        relatedNoteSlug: "data-analytics",
        question:
          "A company runs frequent Athena queries on a large S3 dataset (10 TB). Their Athena costs are high because each query scans the entire dataset. Which TWO optimizations would reduce costs the MOST? (Select the best single answer)",
        options: [
          "A. Convert data to columnar format (Parquet or ORC) and partition the data by date in S3",
          "B. Increase the Athena query timeout to allow longer-running queries",
          "C. Use Athena federated queries to read from DynamoDB instead",
          "D. Create an Athena workgroup with a per-query data scan limit",
        ],
        answer: 0,
        explanation:
          "Columnar formats like Parquet and ORC allow Athena to read only the columns needed for the query, reducing data scanned by up to 90%. Partitioning data by commonly filtered fields (e.g., date) allows Athena to skip irrelevant partitions entirely. Together, these optimizations can reduce costs by 90-99%. Workgroup limits prevent runaway queries but do not reduce the data scanned per query.",
      },
      {
        id: "d3-glue-003",
        domain: 3,
        topic: "Glue",
        difficulty: "easy",
        relatedNoteSlug: "data-analytics",
        question:
          "A company has data in multiple formats across S3, RDS, and Redshift. They need to create a unified metadata catalog so that Athena, EMR, and Redshift Spectrum can all discover and query the data. Which service provides this centralized metadata catalog?",
        options: [
          "A. Amazon S3 Inventory",
          "B. AWS Glue Data Catalog",
          "C. AWS Lake Formation",
          "D. Amazon DynamoDB",
        ],
        answer: 1,
        explanation:
          "AWS Glue Data Catalog is a centralized metadata repository that stores table definitions, schemas, and partition information. It is compatible with the Apache Hive Metastore and serves as the metadata catalog for Athena, EMR, Redshift Spectrum, and other analytics services. Glue Crawlers can automatically discover schemas and populate the catalog.",
      },
      {
        id: "d3-glue-004",
        domain: 3,
        topic: "Glue",
        difficulty: "medium",
        relatedNoteSlug: "data-analytics",
        question:
          "A company receives raw CSV files in S3 daily. They need to automatically transform these files into Parquet format, apply data quality checks, and load the results into a data lake. The process should be serverless and triggered by file arrival. Which service should they use?",
        options: [
          "A. Amazon EMR with a Spark job",
          "B. AWS Glue ETL jobs triggered by S3 event notifications via EventBridge",
          "C. Amazon Kinesis Data Firehose with format conversion",
          "D. AWS Lambda functions for data transformation",
        ],
        answer: 1,
        explanation:
          "AWS Glue provides serverless ETL (Extract, Transform, Load) jobs that can transform data between formats, apply data quality rules, and write results to S3 or other targets. Glue jobs can be triggered by EventBridge rules that match S3 object creation events. Glue handles the compute infrastructure automatically. Lambda has a 15-minute timeout and 10 GB memory limit, making it unsuitable for large file transformations.",
      },
      {
        id: "d3-emr-005",
        domain: 3,
        topic: "EMR",
        difficulty: "medium",
        relatedNoteSlug: "data-analytics",
        question:
          "A data science team needs to run Apache Spark jobs on a 500 GB dataset for machine learning model training. The jobs run for 2-4 hours and are submitted several times per week. They need full control over the Spark configuration. Which service should they use?",
        options: [
          "A. AWS Glue with Spark ETL",
          "B. Amazon EMR with Spark",
          "C. Amazon Athena with Spark",
          "D. AWS Lambda with PySpark layers",
        ],
        answer: 1,
        explanation:
          "Amazon EMR provides managed Hadoop/Spark clusters with full control over configuration, including Spark executor memory, parallelism, and custom libraries. EMR supports transient clusters that can be terminated after job completion to save costs. Glue Spark jobs are simpler but offer less configuration control. Athena Spark is for interactive queries, not long-running ML training jobs.",
      },
      {
        id: "d4-emr-006",
        domain: 4,
        topic: "EMR",
        difficulty: "hard",
        relatedNoteSlug: "data-analytics",
        question:
          "A company runs daily EMR Spark jobs that process 2 TB of data. The jobs take 3 hours on a cluster of 20 m5.xlarge instances. They want to reduce costs while maintaining job completion time. Which approach provides the BEST cost optimization?",
        options: [
          "A. Use Reserved Instances for all 20 nodes",
          "B. Use On-Demand for the master node, a small core group on On-Demand, and Spot Instances for task nodes with instance fleet diversification",
          "C. Switch to Graviton-based instances (m6g.xlarge) for all nodes",
          "D. Reduce the cluster to 10 instances and accept longer job duration",
        ],
        answer: 1,
        explanation:
          "EMR best practice for cost optimization uses On-Demand for the master node (critical for cluster coordination), a small On-Demand core group (stores HDFS data), and Spot Instances for task nodes (compute-only, can be interrupted). Instance fleet diversification across multiple instance types reduces Spot interruption risk. This can reduce costs by 50-70% compared to all On-Demand.",
      },
      {
        id: "d3-redshift-007",
        domain: 3,
        topic: "Redshift",
        difficulty: "easy",
        relatedNoteSlug: "data-analytics",
        question:
          "A company needs a fully managed data warehouse to run complex analytical queries on structured data from multiple sources, with results returned in seconds. Which service should they use?",
        options: [
          "A. Amazon RDS for PostgreSQL",
          "B. Amazon Redshift",
          "C. Amazon DynamoDB",
          "D. Amazon Athena",
        ],
        answer: 1,
        explanation:
          "Amazon Redshift is a fully managed, petabyte-scale data warehouse optimized for complex analytical queries using columnar storage and massively parallel processing (MPP). It is designed for OLAP workloads with fast query performance on large datasets. RDS is for OLTP workloads, DynamoDB is for key-value access patterns, and Athena is serverless but slower for complex joins on large datasets.",
      },
      {
        id: "d3-redshift-008",
        domain: 3,
        topic: "Redshift",
        difficulty: "medium",
        relatedNoteSlug: "data-analytics",
        question:
          "A company uses Amazon Redshift for their data warehouse. They also have a large amount of historical data in S3 that is queried infrequently. They want to query both Redshift tables and S3 data using a single SQL query without loading the S3 data into Redshift. Which feature enables this?",
        options: [
          "A. Redshift COPY command",
          "B. Redshift Spectrum",
          "C. Redshift Concurrency Scaling",
          "D. Redshift Data Sharing",
        ],
        answer: 1,
        explanation:
          "Redshift Spectrum allows you to run SQL queries against data in S3 without loading it into Redshift tables. It uses external tables defined in the Glue Data Catalog and can join S3 data with Redshift tables in a single query. This extends the data warehouse to the data lake without additional storage costs. The COPY command loads data into Redshift, which is not needed here.",
      },
      {
        id: "d3-kinesis-009",
        domain: 3,
        topic: "Kinesis",
        difficulty: "easy",
        relatedNoteSlug: "kinesis-streaming",
        question:
          "A company needs to collect and process real-time clickstream data from their website, with the ability to process records within seconds of arrival. Which service is designed for real-time data streaming?",
        options: [
          "A. Amazon SQS",
          "B. Amazon Kinesis Data Streams",
          "C. Amazon S3 with event notifications",
          "D. AWS Batch",
        ],
        answer: 1,
        explanation:
          "Amazon Kinesis Data Streams is designed for real-time data streaming, capable of ingesting hundreds of thousands of records per second with sub-second processing latency. It retains data for replay and supports multiple consumers. SQS is a message queue for decoupling, not real-time streaming. S3 event notifications have higher latency and are not designed for continuous streaming.",
      },
      {
        id: "d3-kinesis-010",
        domain: 3,
        topic: "Kinesis",
        difficulty: "medium",
        relatedNoteSlug: "kinesis-streaming",
        question:
          "A company needs to load streaming data from Kinesis Data Streams into S3 in near real-time, automatically batching records and converting them from JSON to Parquet format. Which service provides this with the LEAST operational overhead?",
        options: [
          "A. A custom Lambda consumer that writes to S3",
          "B. Amazon Data Firehose (Kinesis Data Firehose)",
          "C. Amazon EMR Spark Streaming",
          "D. AWS Glue Streaming ETL",
        ],
        answer: 1,
        explanation:
          "Amazon Data Firehose (formerly Kinesis Data Firehose) is a fully managed service that automatically batches, compresses, transforms, and delivers streaming data to S3, Redshift, or other destinations. It supports format conversion from JSON to Parquet/ORC using the Glue Data Catalog schema. It requires no code or infrastructure management. Lambda consumers require custom batching and error handling logic.",
      },
      {
        id: "d3-kinesis-011",
        domain: 3,
        topic: "Kinesis",
        difficulty: "hard",
        relatedNoteSlug: "kinesis-streaming",
        question:
          "A company uses Kinesis Data Streams with 10 shards. Their consumer application processes records but falls behind during peak traffic. They need to increase throughput without modifying the consumer application. What should they do?",
        options: [
          "A. Increase the number of shards using the UpdateShardCount API (resharding)",
          "B. Enable enhanced fan-out for the consumer",
          "C. Increase the data retention period to 7 days",
          "D. Switch to Kinesis Data Firehose for automatic scaling",
        ],
        answer: 0,
        explanation:
          "Each Kinesis shard provides 1 MB/s input and 2 MB/s output capacity. Increasing the shard count (resharding) directly increases the stream's throughput capacity. Enhanced fan-out provides dedicated 2 MB/s per consumer per shard but does not increase overall stream capacity. The consumer application automatically picks up the new shards without code changes if using the Kinesis Client Library (KCL).",
      },
      {
        id: "d4-quicksight-012",
        domain: 4,
        topic: "QuickSight",
        difficulty: "easy",
        relatedNoteSlug: "data-analytics",
        question:
          "A business team needs to create interactive dashboards and visualizations from data stored in Redshift, Athena, and S3 without managing any BI server infrastructure. Which AWS service should they use?",
        options: [
          "A. Amazon Managed Grafana",
          "B. Amazon QuickSight",
          "C. Amazon CloudWatch Dashboards",
          "D. AWS Glue DataBrew",
        ],
        answer: 1,
        explanation:
          "Amazon QuickSight is a serverless business intelligence (BI) service that provides interactive dashboards, visualizations, and ML-powered insights. It connects natively to Redshift, Athena, S3, RDS, and other data sources. QuickSight uses SPICE (Super-fast, Parallel, In-memory Calculation Engine) for fast dashboard rendering. Grafana is for operational monitoring, not business analytics.",
      },
      {
        id: "d4-lakeformation-013",
        domain: 4,
        topic: "Lake Formation",
        difficulty: "medium",
        relatedNoteSlug: "data-analytics",
        question:
          "A company is building a data lake on S3 with data from multiple sources. They need fine-grained access control (column-level and row-level security) for different teams querying the data through Athena and Redshift Spectrum. Which service provides centralized data lake governance?",
        options: [
          "A. S3 bucket policies with IAM conditions",
          "B. AWS Lake Formation",
          "C. AWS Glue Data Catalog with resource policies",
          "D. Amazon Macie",
        ],
        answer: 1,
        explanation:
          "AWS Lake Formation provides centralized governance for data lakes, including fine-grained access control at the database, table, column, and row level. It integrates with Athena, Redshift Spectrum, and EMR to enforce permissions consistently. Lake Formation simplifies data lake setup by providing data ingestion, cataloging, and security in a single service. S3 bucket policies cannot provide column-level security.",
      },
      {
        id: "d3-redshift-014",
        domain: 3,
        topic: "Redshift",
        difficulty: "hard",
        relatedNoteSlug: "data-analytics",
        question:
          "A company's Redshift cluster experiences slow query performance during peak hours when many users run concurrent queries. Adding more nodes is not cost-effective for occasional peaks. Which Redshift feature automatically adds transient capacity to handle query bursts?",
        options: [
          "A. Redshift Elastic Resize",
          "B. Redshift Concurrency Scaling",
          "C. Redshift Workload Management (WLM) queues",
          "D. Redshift materialized views",
        ],
        answer: 1,
        explanation:
          "Redshift Concurrency Scaling automatically adds transient cluster capacity when queries are queued due to high concurrency. Additional clusters are spun up in seconds and removed when no longer needed. You get one hour of free Concurrency Scaling credits per day per cluster. Elastic Resize changes the permanent cluster size, which is not ideal for temporary peaks. WLM manages query priority but does not add capacity.",
      },
      {
        id: "d3-kinesis-015",
        domain: 3,
        topic: "Kinesis",
        difficulty: "medium",
        relatedNoteSlug: "kinesis-streaming",
        question:
          "A company has three different consumer applications that need to read from the same Kinesis Data Stream independently and in real-time. Using the standard shared throughput model, consumers compete for the 2 MB/s per-shard read limit. How can they ensure each consumer gets dedicated throughput?",
        options: [
          "A. Create three separate Kinesis Data Streams with identical data",
          "B. Enable enhanced fan-out to provide each consumer with a dedicated 2 MB/s per-shard throughput",
          "C. Increase the number of shards to triple the read capacity",
          "D. Use Kinesis Data Firehose instead of Data Streams",
        ],
        answer: 1,
        explanation:
          "Kinesis enhanced fan-out provides each registered consumer with a dedicated 2 MB/s read throughput per shard, using HTTP/2 push delivery. Without enhanced fan-out, all consumers share the 2 MB/s per-shard limit using polling. This eliminates contention between consumers and reduces latency to under 70ms. Creating separate streams would require duplicate data ingestion.",
      },
    ],
  },
];
