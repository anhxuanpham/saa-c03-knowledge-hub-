export interface DiagramDef {
  slug: string;
  title: string;
  description: string;
  chart: string;
}

export const diagrams: DiagramDef[] = [
  {
    slug: "3-tier-web",
    title: "3-tier Web App (ALB + ASG + RDS Multi-AZ)",
    description:
      "Kiến trúc kinh điển cho web app: ALB phân phối tới Auto Scaling Group ở 2 AZ, RDS Multi-AZ làm primary/standby.",
    chart: `flowchart TD
  User((User)) -->|HTTPS| R53[Route 53 DNS]
  R53 -->|Alias Record| CF[CloudFront CDN]
  CF -->|HTTPS| ALB[Application Load Balancer]
  classDef pubSub fill:#d4edda,stroke:#28a745
  classDef privSub fill:#fff3cd,stroke:#ffc107
  classDef dbSub fill:#f8d7da,stroke:#dc3545
  subgraph VPC["VPC 10.0.0.0/16"]
    subgraph AZ1["Availability Zone A"]
      PubA[Public Subnet 10.0.1.0/24]:::pubSub
      NAT1[NAT Gateway]
      BastionA[Bastion Host]
      PubA --- NAT1
      PubA --- BastionA
      PrivA[Private App Subnet 10.0.10.0/24]:::privSub
      EC2A1[EC2 App Server 1]
      EC2A2[EC2 App Server 2]
      PrivA --- EC2A1
      PrivA --- EC2A2
      DBA[DB Subnet 10.0.20.0/24]:::dbSub
      RDSP[(RDS Primary MySQL)]
      DBA --- RDSP
    end
    subgraph AZ2["Availability Zone B"]
      PubB[Public Subnet 10.0.2.0/24]:::pubSub
      NAT2[NAT Gateway]
      PubB --- NAT2
      PrivB[Private App Subnet 10.0.11.0/24]:::privSub
      EC2B1[EC2 App Server 3]
      EC2B2[EC2 App Server 4]
      PrivB --- EC2B1
      PrivB --- EC2B2
      DBB[DB Subnet 10.0.21.0/24]:::dbSub
      RDSS[(RDS Standby)]
      DBB --- RDSS
    end
    ALB -->|HTTP:80| EC2A1
    ALB -->|HTTP:80| EC2A2
    ALB -->|HTTP:80| EC2B1
    ALB -->|HTTP:80| EC2B2
    EC2A1 -->|TCP:3306| RDSP
    EC2A2 -->|TCP:3306| RDSP
    EC2B1 -->|TCP:3306| RDSP
    EC2B2 -->|TCP:3306| RDSP
    RDSP <-.->|Sync Replication| RDSS
    ASG[Auto Scaling Group] -.manages.-> EC2A1
    ASG -.manages.-> EC2B1
    IGW[Internet Gateway]
  end
  CF --> IGW
  EC2A1 -->|Outbound| NAT1
  EC2B1 -->|Outbound| NAT2
  NAT1 --> IGW
  NAT2 --> IGW
  EC2A1 -->|Logs| CW[CloudWatch]
  RDSP -->|Snapshot| S3[(S3 Backup)]`,
  },
  {
    slug: "serverless-api",
    title: "Serverless API (API Gateway + Lambda + DynamoDB)",
    description:
      "API không server: API Gateway nhận request, invoke Lambda, lưu & đọc dữ liệu từ DynamoDB, auth với Cognito.",
    chart: `flowchart TD
  classDef apigw fill:#d4edda,stroke:#28a745
  classDef lambda fill:#fff3cd,stroke:#ffc107
  classDef storage fill:#cce5ff,stroke:#007bff
  Client((Mobile / Web Client)) -->|HTTPS| CF[CloudFront]
  CF -->|Origin| APIGW[API Gateway REST]:::apigw
  Cognito[Cognito User Pool] -.->|JWT Auth| APIGW
  WAF[AWS WAF] -.->|Rate Limit + SQLi| APIGW
  subgraph ComputeLayer["Lambda Functions"]
    LCreate[Lambda createItem]:::lambda
    LRead[Lambda getItem]:::lambda
    LUpdate[Lambda updateItem]:::lambda
    LDelete[Lambda deleteItem]:::lambda
    LAuth[Lambda Authorizer]:::lambda
  end
  APIGW -->|POST /items| LCreate
  APIGW -->|GET /items| LRead
  APIGW -->|PUT /items| LUpdate
  APIGW -->|DELETE /items| LDelete
  APIGW -.->|Custom Auth| LAuth
  subgraph DataLayer["Data Tier"]
    DDB[(DynamoDB Table)]:::storage
    DAX[DAX Cache Cluster]
    S3Bucket[(S3 Assets)]:::storage
  end
  LCreate -->|PutItem| DDB
  LRead -->|GetItem via DAX| DAX
  DAX -->|Cache Miss| DDB
  LUpdate -->|UpdateItem| DDB
  LDelete -->|DeleteItem| DDB
  LCreate -->|Upload| S3Bucket
  DDB -->|DynamoDB Streams| LStream[Lambda Stream Processor]:::lambda
  LStream -->|Publish| SNS[SNS Topic]
  SNS -->|Email| Email[Email Subscriber]
  SNS -->|SMS| SMS[SMS Subscriber]
  LStream -->|Index| OS[(OpenSearch)]:::storage
  LCreate -->|Logs| CWLogs[CloudWatch Logs]
  APIGW -->|Metrics| CWMetrics[CloudWatch Metrics]`,
  },
  {
    slug: "s3-static-site",
    title: "Static Site Hosting (S3 + CloudFront + OAC)",
    description:
      "Bucket private, CloudFront làm CDN toàn cầu; WAF bảo vệ; ACM cấp SSL cho custom domain.",
    chart: `flowchart TD
  classDef cdn fill:#d4edda,stroke:#28a745
  classDef storage fill:#cce5ff,stroke:#007bff
  classDef security fill:#f8d7da,stroke:#dc3545
  User((End User)) -->|DNS Query| R53[Route 53]
  R53 -->|Alias A Record| CF[CloudFront Distribution]:::cdn
  ACM[ACM Certificate us-east-1]:::security -.->|TLS 1.3| CF
  WAF[AWS WAF Rules]:::security -.->|Geo Block + Rate Limit| CF
  Shield[Shield Standard]:::security -.->|DDoS L3/L4| CF
  subgraph EdgeLocations["CloudFront Edge - 600+ PoPs"]
    Cache1[Edge Cache PoP 1]
    Cache2[Edge Cache PoP 2]
    Cache3[Regional Edge Cache]
    CF --> Cache1
    CF --> Cache2
    Cache1 -.->|Miss| Cache3
    Cache2 -.->|Miss| Cache3
  end
  subgraph Origins["Origin Configuration"]
    S3Site[(S3 Static Website Bucket)]:::storage
    S3Assets[(S3 Assets Bucket)]:::storage
    OAC[Origin Access Control]
    Cache3 -->|OAC Signed| OAC
    OAC -->|GetObject| S3Site
    OAC -->|GetObject| S3Assets
  end
  S3Site -->|Bucket Policy| BucketPolicy[Allow OAC Principal Only]
  CF -->|Access Logs| S3Logs[(S3 Access Logs)]:::storage
  CF -->|Real-time Logs| KDF[Kinesis Firehose]
  KDF --> S3Analytics[(S3 Analytics)]:::storage
  subgraph CICD["CI/CD Pipeline"]
    Repo[CodeCommit / GitHub] -->|Push| CB[CodeBuild]
    CB -->|Deploy| S3Site
    CB -->|Invalidation| CF
  end`,
  },
  {
    slug: "queue-worker",
    title: "Queue-based Worker (SQS + Auto Scaling)",
    description:
      "Producer gửi vào SQS; worker ASG tiêu thụ, scale theo số message visible; DLQ cho message hỏng.",
    chart: `flowchart TD
  classDef queue fill:#fff3cd,stroke:#ffc107
  classDef compute fill:#d4edda,stroke:#28a745
  classDef monitor fill:#cce5ff,stroke:#007bff
  subgraph Producers["Message Producers"]
    API[API Service]
    Batch[Batch Processor]
    Event[Event Handler]
  end
  API -->|SendMessage| SQS[(SQS Standard Queue)]:::queue
  Batch -->|SendMessageBatch| SQS
  Event -->|SendMessage| SQS
  SQS -->|Visibility Timeout 30s| Workers
  SQS -.->|After 3 retries| DLQ[(SQS Dead Letter Queue)]:::queue
  DLQ -->|Redrive| SQS
  subgraph Workers["Auto Scaling Group - Workers"]
    W1[Worker EC2 i-1]:::compute
    W2[Worker EC2 i-2]:::compute
    W3[Worker EC2 i-3]:::compute
  end
  subgraph Monitoring["CloudWatch Monitoring"]
    CWMetric[ApproximateNumberOfMessages]:::monitor
    CWAlarm[Scale Alarm Threshold 100]:::monitor
    CWMetric --> CWAlarm
  end
  SQS -->|Metric| CWMetric
  CWAlarm -->|Scale Out| ASGPolicy[ASG Scaling Policy]
  ASGPolicy -.->|Add Instance| Workers
  W1 -->|Write Results| DB[(RDS PostgreSQL)]
  W2 -->|Store Files| S3[(S3 Output)]
  W3 -->|Notify| SNS[SNS Completion Topic]
  SNS -->|Email| Admin[Admin Notification]
  W1 -->|Logs| CWLogs[CloudWatch Logs]:::monitor
  DLQ -->|Alarm on Messages| DLQAlarm[DLQ Alarm]:::monitor
  DLQAlarm -->|Alert| SNS`,
  },
  {
    slug: "fanout-pubsub",
    title: "Fan-out Pub/Sub (SNS + SQS + Lambda)",
    description:
      "1 message từ SNS được fan-out đồng thời tới nhiều SQS queue và Lambda subscriber.",
    chart: `flowchart TD
  classDef topic fill:#f8d7da,stroke:#dc3545
  classDef queue fill:#fff3cd,stroke:#ffc107
  classDef lambda fill:#d4edda,stroke:#28a745
  subgraph Publishers["Event Publishers"]
    OrderSvc[Order Service]
    PaySvc[Payment Service]
    UserSvc[User Service]
  end
  OrderSvc -->|Publish OrderCreated| SNS((SNS Order Topic)):::topic
  PaySvc -->|Publish PaymentDone| SNS
  UserSvc -->|Publish UserSignup| SNS
  subgraph FilterPolicies["SNS Filter Policies"]
    FP1[Filter: eventType = order]
    FP2[Filter: eventType = payment]
    FP3[Filter: all events]
  end
  SNS -->|Filter| FP1
  SNS -->|Filter| FP2
  SNS -->|No Filter| FP3
  FP1 --> Q1[(SQS Order Processing)]:::queue
  FP2 --> Q2[(SQS Payment Ledger)]:::queue
  FP3 --> Q3[(SQS Analytics Ingest)]:::queue
  SNS -->|Direct Invoke| L1[Lambda Email Notifier]:::lambda
  SNS -->|Direct Invoke| L2[Lambda Webhook Relay]:::lambda
  SNS -->|HTTP/S| ExtAPI[External Partner API]
  Q1 --> W1[Order Workers ASG]
  Q2 --> W2[Ledger Workers ASG]
  Q3 --> W3[Analytics Pipeline]
  Q1 -.->|Failed| DLQ1[(DLQ Orders)]:::queue
  Q2 -.->|Failed| DLQ2[(DLQ Payments)]:::queue
  L1 --> SES[Amazon SES]
  SES --> Email[Customer Email]
  W3 --> Firehose[Kinesis Firehose]
  Firehose --> S3[(S3 Data Lake)]`,
  },
  {
    slug: "hybrid-vpn-dx",
    title: "Hybrid Connectivity (Direct Connect + VPN backup)",
    description:
      "Data center on-prem kết nối vào AWS qua Direct Connect (primary) và Site-to-Site VPN (backup), qua Transit Gateway tới nhiều VPC.",
    chart: `flowchart LR
  classDef onprem fill:#f8d7da,stroke:#dc3545
  classDef network fill:#d4edda,stroke:#28a745
  classDef vpc fill:#cce5ff,stroke:#007bff
  subgraph OnPrem["On-Premises Data Center"]
    Router[Core Router]:::onprem
    CGW1[Customer Gateway 1]:::onprem
    CGW2[Customer Gateway 2]:::onprem
    AppServers[App Servers]:::onprem
    DBServers[Database Servers]:::onprem
    AppServers --> Router
    DBServers --> Router
  end
  Router --> CGW1
  Router --> CGW2
  subgraph DXPath["Primary Path - Direct Connect"]
    CGW1 ==>|1 Gbps Dedicated| DXLoc[DX Location]:::network
    DXLoc ==>|Private VIF| DXGW[Direct Connect Gateway]:::network
    DXLoc ==>|Public VIF| AWSPublic[AWS Public Services]
  end
  subgraph VPNPath["Backup Path - Site-to-Site VPN"]
    CGW2 -.->|IPsec Tunnel 1| VPN1[VPN Connection]:::network
    CGW2 -.->|IPsec Tunnel 2| VPN2[VPN Connection Redundant]:::network
  end
  DXGW ==>|Primary Route| TGW((Transit Gateway)):::network
  VPN1 -.->|Backup Route Higher MED| TGW
  VPN2 -.->|Backup Route| TGW
  subgraph AWSCloud["AWS Cloud"]
    TGW -->|Route Table Prod| VPC1[VPC Production]:::vpc
    TGW -->|Route Table Dev| VPC2[VPC Development]:::vpc
    TGW -->|Route Table Shared| VPC3[VPC Shared Services]:::vpc
    TGW -->|Route Table Security| VPC4[VPC Security Tooling]:::vpc
  end
  VPC3 --> DNS[Route 53 Resolver]
  DNS -.->|Inbound Endpoint| OnPrem
  TGW -->|Peering| TGW2[TGW us-west-2]:::network`,
  },
  {
    slug: "disaster-recovery",
    title: "Multi-Region DR (Pilot Light)",
    description:
      "Region chính hoạt động đầy đủ; Region phụ giữ data replica (S3 CRR, RDS Read Replica cross-region, Route 53 Failover).",
    chart: `flowchart TD
  classDef primary fill:#d4edda,stroke:#28a745
  classDef dr fill:#fff3cd,stroke:#ffc107
  classDef data fill:#cce5ff,stroke:#007bff
  Users((Global Users)) -->|DNS| R53[Route 53 Failover Policy]
  R53 -->|Primary Active| Region1
  R53 -.->|Secondary Standby| Region2
  R53 --> HC[Health Check Endpoint]
  HC -.->|Unhealthy triggers failover| R53
  subgraph Region1["us-east-1 - Primary Region"]
    CF1[CloudFront]:::primary
    ALB1[ALB Active]:::primary
    ASG1[ASG min=2 max=10]:::primary
    EC2P1[EC2 App 1]:::primary
    EC2P2[EC2 App 2]:::primary
    RDS1[(Aurora Primary Writer)]:::data
    RDS1R[(Aurora Reader)]:::data
    S3P[(S3 Primary Bucket)]:::data
    EFS1[(EFS Primary)]:::data
    CF1 --> ALB1
    ALB1 --> ASG1
    ASG1 --- EC2P1
    ASG1 --- EC2P2
    EC2P1 --> RDS1
    EC2P2 --> RDS1R
  end
  subgraph Region2["ap-southeast-1 - DR Region"]
    ALB2[ALB Standby]:::dr
    ASG2[ASG min=0 desired=0]:::dr
    EC2D1[EC2 Pilot Light]:::dr
    RDS2[(Aurora Read Replica Cross-Region)]:::data
    S3D[(S3 Replica Bucket)]:::data
    EFS2[(EFS Replica)]:::data
    ALB2 --> ASG2
    ASG2 -.- EC2D1
    EC2D1 -.-> RDS2
  end
  RDS1 -.->|Async Replication 1s lag| RDS2
  S3P -.->|S3 Cross-Region Replication| S3D
  EFS1 -.->|EFS Replication| EFS2
  subgraph Automation["DR Automation"]
    EB[EventBridge Rule]
    LambdaDR[Lambda DR Orchestrator]
    EB -->|Health Check Failed| LambdaDR
    LambdaDR -->|Scale ASG to min=2| ASG2
    LambdaDR -->|Promote Read Replica| RDS2
    LambdaDR -->|Update DNS| R53
  end`,
  },
  {
    slug: "vpc-architecture",
    title: "VPC Architecture (Subnets, IGW, NAT, SG, NACL, Endpoints)",
    description:
      "Kiến trúc VPC đầy đủ: public/private subnet, Internet Gateway, NAT Gateway, Security Groups, NACLs, VPC Endpoints.",
    chart: `flowchart TD
  classDef pubNet fill:#d4edda,stroke:#28a745
  classDef privNet fill:#fff3cd,stroke:#ffc107
  classDef dbNet fill:#f8d7da,stroke:#dc3545
  classDef security fill:#e2d5f1,stroke:#6f42c1
  Internet((Internet)) -->|Inbound| IGW[Internet Gateway]
  subgraph VPC["VPC 10.0.0.0/16"]
    subgraph RouteConfig["Route Tables"]
      PubRT[Public RT: default to IGW]
      PrivRT[Private RT: default to NAT]
      DBRT[DB RT: Local only]
    end
    subgraph AZ1["Availability Zone A"]
      Pub1[Public 10.0.1.0/24]:::pubNet
      NAT1[NAT Gateway + EIP]
      Bastion[Bastion Host]
      Pub1 --- NAT1
      Pub1 --- Bastion
      Priv1[Private App 10.0.10.0/24]:::privNet
      App1[EC2 App Server]
      Priv1 --- App1
      DB1[DB Subnet 10.0.20.0/24]:::dbNet
      RDS1[(RDS Primary)]
      DB1 --- RDS1
    end
    subgraph AZ2["Availability Zone B"]
      Pub2[Public 10.0.2.0/24]:::pubNet
      NAT2[NAT Gateway + EIP]
      Pub2 --- NAT2
      Priv2[Private App 10.0.11.0/24]:::privNet
      App2[EC2 App Server]
      Priv2 --- App2
      DB2[DB Subnet 10.0.21.0/24]:::dbNet
      RDS2[(RDS Standby)]
      DB2 --- RDS2
    end
    subgraph SecurityLayer["Security Controls"]
      NACL[NACLs Stateless]:::security
      SGWeb[SG Web: 80 443 from ALB]:::security
      SGApp[SG App: 8080 from SG Web]:::security
      SGDB[SG DB: 3306 from SG App]:::security
    end
    NACL -.->|Inbound/Outbound Rules| Pub1
    NACL -.->|Inbound/Outbound Rules| Priv1
    SGWeb -.-> Pub1
    SGApp -.-> App1
    SGDB -.-> RDS1
    subgraph Endpoints["VPC Endpoints"]
      GWE[Gateway Endpoint Free]
      GWE -->|S3 Prefix List| S3[(S3)]
      GWE -->|DDB Prefix List| DDB[(DynamoDB)]
      IFE[Interface Endpoint ENI]
      IFE -->|PrivateLink| SQS[SQS]
      IFE -->|PrivateLink| SM[Secrets Manager]
      IFE -->|PrivateLink| KMS[KMS]
    end
    Priv1 --> GWE
    Priv1 --> IFE
  end
  IGW --> Pub1
  IGW --> Pub2
  Priv1 -->|Outbound| NAT1
  Priv2 -->|Outbound| NAT2
  NAT1 --> IGW
  NAT2 --> IGW
  Bastion -->|SSH| App1`,
  },
  {
    slug: "vpc-peering-vs-tgw",
    title: "VPC Peering vs Transit Gateway",
    description:
      "So sánh VPC Peering (mesh phức tạp, 1-1) với Transit Gateway (hub-and-spoke, quản lý tập trung).",
    chart: `flowchart TD
  classDef peerVpc fill:#fff3cd,stroke:#ffc107
  classDef tgwVpc fill:#d4edda,stroke:#28a745
  classDef hub fill:#cce5ff,stroke:#007bff
  subgraph PeeringModel["VPC Peering - Full Mesh"]
    A1[VPC A 10.0.0.0/16]:::peerVpc <-->|Peering pcx-ab| B1[VPC B 10.1.0.0/16]:::peerVpc
    A1 <-->|Peering pcx-ac| C1[VPC C 10.2.0.0/16]:::peerVpc
    B1 <-->|Peering pcx-bc| C1
    A1 <-->|Peering pcx-ad| D1[VPC D 10.3.0.0/16]:::peerVpc
    B1 <-->|Peering pcx-bd| D1
    C1 <-->|Peering pcx-cd| D1
    Note1[6 connections for 4 VPCs]
    Note2[Not Transitive]
  end
  subgraph TGWModel["Transit Gateway - Hub and Spoke"]
    Hub((Transit Gateway)):::hub
    A2[VPC A 10.0.0.0/16]:::tgwVpc -->|Attachment| Hub
    B2[VPC B 10.1.0.0/16]:::tgwVpc -->|Attachment| Hub
    C2[VPC C 10.2.0.0/16]:::tgwVpc -->|Attachment| Hub
    D2[VPC D 10.3.0.0/16]:::tgwVpc -->|Attachment| Hub
    VPN1[VPN Site 1] -->|VPN Attachment| Hub
    DX1[Direct Connect] -->|DX Attachment| Hub
    subgraph RouteTables["TGW Route Tables"]
      ProdRT[Prod Route Table]
      DevRT[Dev Route Table]
      SharedRT[Shared Route Table]
    end
    Hub --> ProdRT
    Hub --> DevRT
    Hub --> SharedRT
    Hub -->|Inter-Region Peering| TGW2[TGW eu-west-1]:::hub
  end`,
  },
  {
    slug: "iam-policy-evaluation",
    title: "IAM Policy Evaluation Flow",
    description:
      "Luồng đánh giá IAM policy: kiểm tra Explicit Deny trước, rồi SCP, Permission Boundary, Identity Policy, Resource Policy.",
    chart: `flowchart TD
  classDef deny fill:#f8d7da,stroke:#dc3545
  classDef allow fill:#d4edda,stroke:#28a745
  classDef check fill:#fff3cd,stroke:#ffc107
  classDef info fill:#cce5ff,stroke:#007bff
  Req[API Request from Principal]:::info --> Context[Gather All Policies]:::info
  Context --> Step1{1. Explicit Deny in ANY policy?}:::check
  Step1 -->|Yes Deny Found| Denied[DENIED]:::deny
  Step1 -->|No Deny| Step2{2. SCP Allow? Org Level}:::check
  Step2 -->|No Allow in SCP| Denied
  Step2 -->|SCP Allows| Step3{3. Resource-based Policy?}:::check
  Step3 -->|Allow with Principal| AllowedRP[ALLOWED via Resource Policy]:::allow
  Step3 -->|No Match| Step4{4. Identity-based Policy Allow?}:::check
  Step4 -->|No Allow| Denied
  Step4 -->|Allow Found| Step5{5. Permission Boundary Set?}:::check
  Step5 -->|No Boundary| Allowed[ALLOWED]:::allow
  Step5 -->|Boundary Set| Step6{6. Boundary Allows Action?}:::check
  Step6 -->|No| Denied
  Step6 -->|Yes| Step7{7. Session Policy? STS}:::check
  Step7 -->|No Session Policy| Allowed
  Step7 -->|Session Allows| Allowed
  Step7 -->|Session Denies| Denied
  subgraph PolicyTypes["Policy Types Reference"]
    P1[Identity Policy: User/Group/Role]:::info
    P2[Resource Policy: S3/SQS/KMS]:::info
    P3[SCP: Organization Level]:::info
    P4[Permission Boundary: IAM Entity]:::info
    P5[Session Policy: AssumeRole/Federation]:::info
  end`,
  },
  {
    slug: "kms-envelope-encryption",
    title: "KMS Envelope Encryption",
    description:
      "Quy trình mã hóa envelope: CMK tạo Data Key qua GenerateDataKey, dùng plaintext key để encrypt data, lưu encrypted data key cùng ciphertext.",
    chart: `flowchart TD
  classDef kms fill:#f8d7da,stroke:#dc3545
  classDef data fill:#d4edda,stroke:#28a745
  classDef store fill:#cce5ff,stroke:#007bff
  subgraph EncryptFlow["Encryption Flow"]
    App1[Application] -->|1. GenerateDataKey| KMS1[KMS CMK]:::kms
    KMS1 -->|2a. Returns| PTKey[Plaintext Data Key]:::data
    KMS1 -->|2b. Returns| EncKey[Encrypted Data Key]:::kms
    PlainData[Plaintext Data 4KB+]:::data --> EncOp[3. AES-256 Encrypt Locally]
    PTKey --> EncOp
    EncOp --> Cipher[Ciphertext]:::store
    EncOp --> Discard[4. Discard Plaintext Key from Memory]
    EncKey --> Package[5. Store Together]:::store
    Cipher --> Package
  end
  subgraph DecryptFlow["Decryption Flow"]
    Package2[Stored Package]:::store --> Extract[1. Extract Encrypted Data Key]
    Extract -->|2. Decrypt API| KMS2[KMS CMK]:::kms
    KMS2 -->|3. Returns| PTKey2[Plaintext Data Key]:::data
    Cipher2[Ciphertext]:::store --> DecOp[4. AES-256 Decrypt Locally]
    PTKey2 --> DecOp
    DecOp --> Original[5. Original Plaintext Data]:::data
    DecOp --> Discard2[6. Discard Key from Memory]
  end
  subgraph KeyHierarchy["Key Hierarchy"]
    AWSRoot[AWS Root Key] --> CMK[Customer Master Key CMK]:::kms
    CMK --> DK1[Data Key for Object 1]
    CMK --> DK2[Data Key for Object 2]
    CMK --> DK3[Data Key for Object N]
    CMK -.->|Auto Rotate Yearly| CMKNew[New Key Material]:::kms
  end`,
  },
  {
    slug: "cloudfront-s3-alb",
    title: "CloudFront with S3 + ALB Origins",
    description:
      "CloudFront với 2 origin: S3 cho static content (OAC), ALB cho dynamic API. Cache behaviors route theo path pattern.",
    chart: `flowchart TD
  classDef edge fill:#d4edda,stroke:#28a745
  classDef origin fill:#cce5ff,stroke:#007bff
  classDef security fill:#f8d7da,stroke:#dc3545
  User((Global Users)) -->|DNS| R53[Route 53 Alias]
  R53 --> CF[CloudFront Distribution]:::edge
  ACM[ACM Certificate]:::security -.->|TLS 1.3| CF
  WAF[AWS WAF WebACL]:::security -.->|Bot Control + Rate Limit| CF
  Shield[Shield Advanced]:::security -.->|DDoS L3/L4/L7| CF
  subgraph EdgeProcessing["Edge Processing Layer"]
    CFFunc[CloudFront Functions - Viewer Request]:::edge
    LambdaEdge[Lambda at Edge - Origin Request]:::edge
    CF --> CFFunc
    CFFunc -->|URL Rewrite + Headers| LambdaEdge
  end
  subgraph CacheBehaviors["Cache Behavior Routing"]
    CB1[static assets TTL 365d]
    CB2[api endpoints TTL 0]
    CB3[media signed TTL 86400]
    CB4[default TTL 3600]
  end
  LambdaEdge --> CB1
  LambdaEdge --> CB2
  LambdaEdge --> CB3
  LambdaEdge --> CB4
  CB1 -->|OAC| S3Static[(S3 Static Assets)]:::origin
  CB4 -->|OAC| S3Static
  CB2 -->|HTTPS Origin| ALB[ALB Dynamic API]:::origin
  CB3 -->|OAC Signed| S3Private[(S3 Private Media)]:::origin
  ALB --> App1[ECS Task 1]
  ALB --> App2[ECS Task 2]
  subgraph OriginFailover["Origin Group Failover"]
    PrimaryOrig[Primary S3 us-east-1]:::origin
    SecondaryOrig[Secondary S3 us-west-2]:::origin
    PrimaryOrig -.->|5xx Failover| SecondaryOrig
  end
  CF -->|Access Logs| S3Logs[(S3 CF Logs)]
  CF -->|Real-time Metrics| CW[CloudWatch]`,
  },
  {
    slug: "elasticache-caching",
    title: "ElastiCache Caching Pattern (Lazy Loading + Write-Through)",
    description:
      "Pattern lazy loading: App kiểm tra cache trước. Cache hit thì trả về ngay, cache miss thì query RDS rồi ghi vào cache.",
    chart: `flowchart TD
  classDef cache fill:#d4edda,stroke:#28a745
  classDef db fill:#cce5ff,stroke:#007bff
  classDef app fill:#fff3cd,stroke:#ffc107
  subgraph LazyLoading["Lazy Loading - Cache Aside Pattern"]
    App1[Application]:::app --> Check1{Cache Lookup}
    Check1 -->|Cache HIT microseconds| Redis1[(ElastiCache Redis Primary)]:::cache
    Redis1 --> Response1[Return Cached Data]
    Check1 -->|Cache MISS| RDS1[(RDS PostgreSQL)]:::db
    RDS1 -->|Query Result| WriteBack[Write to Cache + Set TTL]
    WriteBack --> Redis1
    RDS1 --> Response1
  end
  subgraph WriteThrough["Write-Through Pattern"]
    App2[Application Write]:::app --> RDS2[(RDS PostgreSQL)]:::db
    App2 -->|Simultaneous| Redis2[(ElastiCache Redis)]:::cache
    RDS2 -->|Confirm Write| App2
  end
  subgraph RedisCluster["Redis Cluster Mode Enabled"]
    subgraph Shard1["Shard 1 - Keys A-H"]
      Primary1[Primary Node]:::cache
      Replica1A[Replica 1a]:::cache
      Replica1B[Replica 1b]:::cache
      Primary1 -->|Async Replication| Replica1A
      Primary1 -->|Async Replication| Replica1B
    end
    subgraph Shard2["Shard 2 - Keys I-P"]
      Primary2[Primary Node]:::cache
      Replica2A[Replica 2a]:::cache
    end
    subgraph Shard3["Shard 3 - Keys Q-Z"]
      Primary3[Primary Node]:::cache
      Replica3A[Replica 3a]:::cache
    end
  end
  Redis1 --> Shard1
  CW[CloudWatch] -->|CacheHitRate + Evictions| Alarm[Auto Scaling Alarm]
  Alarm -.->|Scale Replicas| RedisCluster`,
  },
  {
    slug: "dynamodb-dax-streams",
    title: "DynamoDB with DAX + Streams",
    description:
      "DAX là in-memory cache cho DynamoDB (microsecond latency). DynamoDB Streams capture thay đổi, trigger Lambda để xử lý event-driven.",
    chart: `flowchart TD
  classDef ddb fill:#cce5ff,stroke:#007bff
  classDef cache fill:#d4edda,stroke:#28a745
  classDef compute fill:#fff3cd,stroke:#ffc107
  subgraph AppLayer["Application Layer"]
    WebApp[Web Application]
    MobileApp[Mobile App]
    APILayer[API Gateway + Lambda]
  end
  WebApp --> APILayer
  MobileApp --> APILayer
  subgraph DAXLayer["DAX Cluster - Microsecond Reads"]
    DAXPrimary[DAX Primary Node]:::cache
    DAXReplica1[DAX Replica 1]:::cache
    DAXReplica2[DAX Replica 2]:::cache
    DAXPrimary --- DAXReplica1
    DAXPrimary --- DAXReplica2
  end
  APILayer -->|GetItem / Query| DAXPrimary
  DAXPrimary -->|Cache HIT| APILayer
  DAXPrimary -->|Cache MISS| DDB[(DynamoDB Table)]:::ddb
  DDB --> DAXPrimary
  APILayer -->|PutItem / UpdateItem| DDB
  subgraph TableDesign["Table Structure"]
    PK[Partition Key: userId]:::ddb
    SK[Sort Key: timestamp]:::ddb
    GSI1[GSI: email-index]:::ddb
    GSI2[GSI: status-date-index]:::ddb
    LSI1[LSI: userId-category]:::ddb
  end
  DDB --- TableDesign
  DDB -->|Change Data Capture| Streams[DynamoDB Streams 24h retention]
  Streams -->|INSERT events| L1[Lambda Indexer]:::compute
  Streams -->|MODIFY events| L2[Lambda Notifier]:::compute
  Streams -->|REMOVE events| L3[Lambda Archiver]:::compute
  L1 -->|Index| OS[(OpenSearch)]
  L2 -->|Publish| SNS[SNS Topic]
  L3 -->|Archive| S3[(S3 Archive)]
  SNS --> Email[Email Notification]
  DDB -.->|Global Tables Replication| DDB2[(DynamoDB eu-west-1)]:::ddb
  DDB -->|Backup| PITR[Point-in-Time Recovery 35 days]`,
  },
  {
    slug: "kinesis-streaming",
    title: "Kinesis Streaming Pipeline",
    description:
      "Pipeline streaming real-time: Producers gửi data vào Kinesis Data Streams, xử lý bằng Lambda hoặc chuyển qua Firehose.",
    chart: `flowchart TD
  classDef producer fill:#fff3cd,stroke:#ffc107
  classDef stream fill:#cce5ff,stroke:#007bff
  classDef consumer fill:#d4edda,stroke:#28a745
  classDef store fill:#f8d7da,stroke:#dc3545
  subgraph Producers["Data Producers"]
    IoT[IoT Sensors 10K devices]:::producer
    ClickStream[Web Clickstream]:::producer
    AppLogs[Application Logs]:::producer
    CDC[Database CDC Events]:::producer
  end
  IoT -->|PutRecord| KDS[Kinesis Data Streams]:::stream
  ClickStream -->|PutRecords Batch| KDS
  AppLogs -->|KPL Aggregation| KDS
  CDC -->|PutRecord| KDS
  subgraph StreamConfig["Stream Configuration"]
    Shard1[Shard 1 - 1MB/s in 2MB/s out]:::stream
    Shard2[Shard 2]:::stream
    Shard3[Shard 3]:::stream
    Shard4[Shard N - Auto Scaling]:::stream
  end
  KDS --- StreamConfig
  KDS -->|Enhanced Fan-Out| Lambda1[Lambda Consumer Real-time]:::consumer
  KDS -->|Enhanced Fan-Out| KCL[KCL App on EC2/ECS]:::consumer
  KDS -->|Standard| KDA[Kinesis Data Analytics SQL/Flink]:::consumer
  KDS -->|Delivery Stream| KDF[Kinesis Firehose]:::consumer
  Lambda1 -->|Anomaly Alert| SNS[SNS Alerts]
  KCL -->|Enriched Events| DDB[(DynamoDB)]:::store
  KDA -->|Aggregated Metrics| CW[CloudWatch Custom Metrics]
  subgraph FirehoseDelivery["Firehose Delivery - Buffer 1MB/60s"]
    KDF -->|Parquet Transform| S3DL[(S3 Data Lake)]:::store
    KDF -->|Direct Load| RS[(Redshift)]:::store
    KDF -->|Index| OS[(OpenSearch)]:::store
    KDF -.->|Failed Records| S3Err[(S3 Error Bucket)]:::store
  end
  S3DL --> Athena[Athena SQL Query]
  S3DL --> Glue[Glue ETL]
  KDS -->|Retention 7 days| KDS`,
  },
  {
    slug: "data-lake",
    title: "Data Lake Architecture (S3 + Glue + Athena)",
    description:
      "Kiến trúc Data Lake: dữ liệu raw vào S3, Glue Crawler tạo schema trong Glue Catalog, query bằng Athena hoặc Redshift Spectrum.",
    chart: `flowchart TD
  classDef ingest fill:#fff3cd,stroke:#ffc107
  classDef storage fill:#cce5ff,stroke:#007bff
  classDef process fill:#d4edda,stroke:#28a745
  classDef consume fill:#f8d7da,stroke:#dc3545
  subgraph Ingestion["Data Ingestion Layer"]
    RDS1[(RDS Databases)]:::ingest
    API1[REST APIs]:::ingest
    IoT1[IoT Streams]:::ingest
    Logs1[CloudWatch Logs]:::ingest
    SaaS1[SaaS Partners]:::ingest
  end
  RDS1 -->|DMS CDC| KDF1[Kinesis Firehose]
  API1 -->|API Gateway + Lambda| KDF1
  IoT1 -->|IoT Rule| KDF1
  Logs1 -->|Subscription Filter| KDF1
  SaaS1 -->|EventBridge| KDF1
  KDF1 --> S3Raw[(S3 Raw Zone - JSON/CSV)]:::storage
  subgraph Processing["ETL Processing Layer"]
    Crawler[Glue Crawler Auto-discover Schema]:::process
    S3Raw --> Crawler
    Crawler -->|Schema| Catalog[(Glue Data Catalog)]:::process
    S3Raw --> GlueETL[Glue ETL Spark Job]:::process
    GlueETL -->|Transform + Partition| S3Clean[(S3 Clean Zone - Parquet)]:::storage
    S3Clean --> Crawler2[Glue Crawler Clean]:::process
    Crawler2 --> Catalog
    S3Clean --> GlueETL2[Glue ETL Aggregate]:::process
    GlueETL2 --> S3Curated[(S3 Curated Zone - Aggregated)]:::storage
  end
  subgraph Governance["Data Governance"]
    LF[Lake Formation]:::process
    LF -->|Column-level Access| Catalog
    LF -->|Audit| CTrail[CloudTrail]
    Encryption[S3 SSE-KMS Encryption]:::process
    Lifecycle[S3 Lifecycle to Glacier]:::process
  end
  subgraph Consumption["Query and Analytics Layer"]
    Catalog --> Athena[Athena Serverless SQL]:::consume
    Catalog --> Spectrum[Redshift Spectrum]:::consume
    Catalog --> EMR[EMR Spark/Hive]:::consume
    Athena --> QS[QuickSight Dashboard]:::consume
    Spectrum --> QS
    Athena --> Notebook[SageMaker Notebook]:::consume
  end`,
  },
  {
    slug: "migration-patterns",
    title: "AWS Migration Patterns (DMS, DataSync, Snow, MGN)",
    description:
      "Các pattern migration: DMS cho database, DataSync cho file/NFS, Snow Family cho offline bulk transfer, MGN cho lift-and-shift server.",
    chart: `flowchart TD
  classDef onprem fill:#f8d7da,stroke:#dc3545
  classDef tool fill:#fff3cd,stroke:#ffc107
  classDef aws fill:#d4edda,stroke:#28a745
  classDef snow fill:#cce5ff,stroke:#007bff
  subgraph OnPrem["On-Premises Data Center"]
    OracleDB[(Oracle Database)]:::onprem
    MSSQL[(SQL Server)]:::onprem
    NFSServer[NFS File Server 50TB]:::onprem
    VMware[VMware vSphere VMs]:::onprem
    Physical[Physical Servers]:::onprem
    BigData[(Petabyte Archive)]:::onprem
  end
  subgraph DBMigration["Database Migration Path"]
    OracleDB -->|Schema Convert| SCT[AWS SCT]:::tool
    SCT -->|Converted Schema| Target1
    OracleDB -->|Full Load + CDC| DMS[AWS DMS Replication Instance]:::tool
    MSSQL -->|Homogeneous| DMS
    DMS -->|Continuous Replication| Target1[(Aurora PostgreSQL)]:::aws
    DMS -->|Continuous Replication| Target2[(RDS MySQL)]:::aws
    DMS -->|Validation| DMSValid[DMS Data Validation]:::tool
  end
  subgraph FileMigration["File Migration Path"]
    NFSServer -->|10 Gbps Agent| DataSync[AWS DataSync Agent]:::tool
    DataSync -->|Incremental Sync| EFS[(EFS)]:::aws
    DataSync -->|Incremental Sync| S3[(S3)]:::aws
    DataSync -->|Bandwidth Throttle| DataSync
  end
  subgraph ServerMigration["Server Migration Path"]
    VMware -->|Replication Agent| MGN[AWS MGN]:::tool
    Physical -->|Replication Agent| MGN
    MGN -->|Test Instance| TestEC2[EC2 Test]:::aws
    MGN -->|Cutover| ProdEC2[EC2 Production]:::aws
    MGN -->|Blueprint| LaunchTemplate[Launch Template]:::tool
  end
  subgraph OfflineMigration["Offline Bulk Transfer"]
    BigData --> Snowcone[Snowcone 8TB HDD 14TB SSD]:::snow
    BigData --> Snowball[Snowball Edge 80TB Storage]:::snow
    BigData --> Snowmobile[Snowmobile 100PB Container]:::snow
    Snowcone -->|Ship to AWS| S3Snow[(S3)]:::aws
    Snowball -->|Ship to AWS| S3Snow
    Snowmobile -->|Ship to AWS| S3Snow
  end
  MigHub[Migration Hub Tracker]:::tool -.->|Track Progress| DBMigration
  MigHub -.->|Track Progress| ServerMigration`,
  },
  {
    slug: "multi-region-active-active",
    title: "Multi-Region Active-Active",
    description:
      "Kiến trúc active-active 2 region: Route 53 latency-based routing, mỗi region có full stack. Aurora Global Database và DynamoDB Global Tables đồng bộ data.",
    chart: `flowchart TD
  classDef r1 fill:#d4edda,stroke:#28a745
  classDef r2 fill:#cce5ff,stroke:#007bff
  classDef global fill:#fff3cd,stroke:#ffc107
  Users((Global Users)) -->|DNS| R53[Route 53 Latency-Based Routing]:::global
  R53 -->|Lowest Latency| Region1
  R53 -->|Lowest Latency| Region2
  R53 --> HC1[Health Check us-east-1]
  R53 --> HC2[Health Check eu-west-1]
  subgraph Region1["us-east-1 - Active"]
    CF1[CloudFront]:::r1
    WAF1[WAF WebACL]:::r1
    ALB1[ALB]:::r1
    ECS1[ECS Fargate Service]:::r1
    Aurora1[(Aurora Global Primary Writer)]:::r1
    DDB1[(DynamoDB Global Table)]:::r1
    Redis1[(ElastiCache Redis)]:::r1
    S3R1[(S3 Bucket)]:::r1
    WAF1 --> CF1
    CF1 --> ALB1
    ALB1 --> ECS1
    ECS1 --> Aurora1
    ECS1 --> DDB1
    ECS1 --> Redis1
  end
  subgraph Region2["eu-west-1 - Active"]
    CF2[CloudFront]:::r2
    WAF2[WAF WebACL]:::r2
    ALB2[ALB]:::r2
    ECS2[ECS Fargate Service]:::r2
    Aurora2[(Aurora Global Secondary Reader)]:::r2
    DDB2[(DynamoDB Global Table)]:::r2
    Redis2[(ElastiCache Redis)]:::r2
    S3R2[(S3 Bucket)]:::r2
    WAF2 --> CF2
    CF2 --> ALB2
    ALB2 --> ECS2
    ECS2 --> Aurora2
    ECS2 --> DDB2
    ECS2 --> Redis2
  end
  Aurora1 <-.->|Async Replication sub-second| Aurora2
  DDB1 <-.->|Global Tables Replication| DDB2
  S3R1 <-.->|Bi-directional CRR| S3R2
  subgraph GlobalServices["Global Services"]
    IAM[IAM Global]:::global
    R53G[Route 53 Global]:::global
    CFG[CloudFront Global]:::global
    WAFGlobal[WAF Global]:::global
  end
  subgraph ConflictResolution["Write Conflict Strategy"]
    LastWriter[DynamoDB: Last Writer Wins]:::global
    AuroraWriter[Aurora: Single Writer Endpoint]:::global
  end`,
  },
  {
    slug: "security-stack",
    title: "AWS Security Stack (WAF, Shield, GuardDuty, Macie, Inspector)",
    description:
      "Stack bảo mật AWS: WAF bảo vệ CloudFront/ALB, Shield chống DDoS, GuardDuty phát hiện threat, Macie scan S3, Inspector scan EC2/ECR.",
    chart: `flowchart TD
  classDef perimeter fill:#f8d7da,stroke:#dc3545
  classDef detect fill:#fff3cd,stroke:#ffc107
  classDef respond fill:#d4edda,stroke:#28a745
  classDef govern fill:#cce5ff,stroke:#007bff
  Internet((Internet Traffic)) -->|Inbound| Shield[AWS Shield Advanced]:::perimeter
  Shield -->|DDoS Filtered| WAF[AWS WAF WebACL]:::perimeter
  WAF -->|SQLi + XSS + Bot + Rate Limit| CF[CloudFront / ALB]
  subgraph PerimeterDefense["Perimeter Defense Layer"]
    Shield
    WAF
    NFW[Network Firewall IDS/IPS]:::perimeter
    NFW -->|Deep Packet Inspection| VPCTraffic[VPC Traffic]
    SGFW[Security Groups + NACLs]:::perimeter
  end
  subgraph ThreatDetection["Threat Detection Layer"]
    GD[GuardDuty ML Detection]:::detect
    GD -->|Analyze| VPCFlow[VPC Flow Logs]
    GD -->|Analyze| CTLogs[CloudTrail Events]
    GD -->|Analyze| DNSLogs[Route 53 DNS Logs]
    GD -->|Analyze| EKSLogs[EKS Audit Logs]
    GD -->|Analyze| S3Data[S3 Data Events]
    GD -->|Finding| SecHub[Security Hub]:::detect
  end
  subgraph DataProtection["Data Protection Layer"]
    Macie[Amazon Macie]:::detect -->|PII Scan| S3Buckets[(S3 Buckets)]
    Inspector[Amazon Inspector]:::detect -->|CVE Scan| EC2Inst[EC2 Instances]
    Inspector -->|Image Scan| ECRImages[ECR Container Images]
    Inspector -->|Code Scan| LambdaFn[Lambda Functions]
    KMS[KMS Encryption]:::govern -->|Encrypt at Rest| AllData[All Data Stores]
  end
  subgraph IncidentResponse["Automated Response Layer"]
    SecHub -->|Aggregate Findings| Dashboard[Security Hub Dashboard]:::respond
    SecHub -->|Critical Finding| EB[EventBridge Rule]:::respond
    EB -->|Auto Remediate| LambdaR[Lambda Remediation]:::respond
    LambdaR -->|Block IP| WAF
    LambdaR -->|Isolate Instance| SGUpdate[Update Security Group]
    LambdaR -->|Revoke Keys| IAMAction[IAM Disable Access Key]
    EB -->|Alert| SNS[SNS to PagerDuty/Slack]:::respond
    Detective[Amazon Detective]:::respond -->|Root Cause Analysis| SecHub
  end
  subgraph Compliance["Compliance and Audit"]
    Config[AWS Config Rules]:::govern
    CT[CloudTrail Org Trail]:::govern
    AuditMgr[Audit Manager]:::govern
    Config -->|Compliance Check| SecHub
    CT -->|API Audit Log| S3Audit[(S3 Audit Logs)]
    AuditMgr -->|Evidence Collection| Frameworks[SOC2 / PCI / HIPAA]
  end`,
  },
];
