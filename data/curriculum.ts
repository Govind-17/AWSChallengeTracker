export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface DayContent {
  id: number;
  week: number;
  title: string;
  description: string;
  objectives: string[];
  concepts: { title: string; content: string }[];
  resources: { title: string; url: string }[];
  quiz: QuizQuestion[];
}

export const curriculum: DayContent[] = [
  {
    id: 1,
    week: 1,
    title: "Introduction to Cloud Computing",
    description: "Understand the fundamentals of cloud computing and why AWS is a leading provider.",
    objectives: [
      "Define cloud computing and its benefits",
      "Understand different cloud deployment models",
      "Learn about AWS global infrastructure",
    ],
    concepts: [
      {
        title: "What is Cloud Computing?",
        content: "Cloud computing is the on-demand delivery of IT resources over the Internet with pay-as-you-go pricing. Instead of buying, owning, and maintaining physical data centers and servers, you can access technology services on an as-needed basis from a cloud provider like AWS.",
      },
      {
        title: "Cloud Deployment Models",
        content: "There are three main cloud deployment models: Public Cloud (services delivered over the public internet), Private Cloud (dedicated infrastructure for a single organization), and Hybrid Cloud (combination of public and private clouds).",
      },
    ],
    resources: [
      { title: "AWS Overview", url: "https://aws.amazon.com/what-is-aws/" },
      { title: "Cloud Computing Basics", url: "https://aws.amazon.com/what-is-cloud-computing/" },
    ],
    quiz: [
      {
        id: "q1-1",
        question: "What is the main benefit of cloud computing?",
        options: ["Fixed pricing", "Pay-as-you-go pricing", "Free services", "Limited scalability"],
        correctIndex: 1,
        explanation: "Cloud computing offers pay-as-you-go pricing, meaning you only pay for what you use.",
      },
      {
        id: "q1-2",
        question: "Which deployment model combines public and private clouds?",
        options: ["Public Cloud", "Private Cloud", "Hybrid Cloud", "Community Cloud"],
        correctIndex: 2,
        explanation: "Hybrid Cloud combines elements of both public and private clouds for greater flexibility.",
      },
      {
        id: "q1-3",
        question: "How many geographic regions does AWS operate in approximately?",
        options: ["5-10", "10-15", "20-30", "50+"],
        correctIndex: 2,
        explanation: "AWS operates in over 25 geographic regions worldwide, each with multiple Availability Zones.",
      },
    ],
  },
  {
    id: 2,
    week: 1,
    title: "AWS Global Infrastructure",
    description: "Explore AWS Regions, Availability Zones, and Edge Locations.",
    objectives: [
      "Understand AWS Regions and their purpose",
      "Learn about Availability Zones for high availability",
      "Discover Edge Locations for content delivery",
    ],
    concepts: [
      {
        title: "AWS Regions",
        content: "An AWS Region is a physical location around the world where AWS clusters data centers. Each Region is completely independent and isolated from others, providing fault tolerance and stability.",
      },
      {
        title: "Availability Zones",
        content: "Availability Zones (AZs) are isolated locations within each Region. Each AZ has independent power, cooling, and networking to provide redundancy and high availability.",
      },
    ],
    resources: [
      { title: "Global Infrastructure", url: "https://aws.amazon.com/about-aws/global-infrastructure/" },
    ],
    quiz: [
      {
        id: "q2-1",
        question: "What is an AWS Region?",
        options: ["A single data center", "A geographic location with multiple data centers", "A virtual network", "A storage service"],
        correctIndex: 1,
        explanation: "An AWS Region is a geographic location where AWS clusters data centers called Availability Zones.",
      },
      {
        id: "q2-2",
        question: "What is the minimum number of AZs in each Region?",
        options: ["1", "2", "3", "5"],
        correctIndex: 1,
        explanation: "Each AWS Region has a minimum of 2 Availability Zones, though most have 3 or more.",
      },
    ],
  },
  {
    id: 3,
    week: 1,
    title: "AWS Account Setup & IAM Basics",
    description: "Create your AWS account and learn Identity and Access Management fundamentals.",
    objectives: [
      "Set up an AWS free tier account",
      "Understand IAM users, groups, and roles",
      "Learn best practices for account security",
    ],
    concepts: [
      {
        title: "IAM Overview",
        content: "AWS Identity and Access Management (IAM) enables you to manage access to AWS services and resources securely. You can create and manage AWS users and groups, and use permissions to allow and deny access.",
      },
      {
        title: "IAM Best Practices",
        content: "Key best practices include: enabling MFA for the root account, creating individual IAM users, using groups to assign permissions, and following the principle of least privilege.",
      },
    ],
    resources: [
      { title: "IAM User Guide", url: "https://docs.aws.amazon.com/IAM/latest/UserGuide/" },
      { title: "Free Tier Info", url: "https://aws.amazon.com/free/" },
    ],
    quiz: [
      {
        id: "q3-1",
        question: "What does IAM stand for?",
        options: ["Internet Access Management", "Identity and Access Management", "Internal Account Manager", "Integrated Application Module"],
        correctIndex: 1,
        explanation: "IAM stands for Identity and Access Management, AWS's service for controlling access to resources.",
      },
      {
        id: "q3-2",
        question: "What is the principle of least privilege?",
        options: ["Giving everyone admin access", "Giving users only the permissions they need", "Denying all access by default", "Using the same password for all accounts"],
        correctIndex: 1,
        explanation: "The principle of least privilege means granting only the minimum permissions necessary to perform a task.",
      },
    ],
  },
  {
    id: 4,
    week: 1,
    title: "AWS Management Console & CLI",
    description: "Navigate the AWS Console and set up the Command Line Interface.",
    objectives: [
      "Navigate the AWS Management Console",
      "Install and configure the AWS CLI",
      "Execute basic CLI commands",
    ],
    concepts: [
      {
        title: "AWS Management Console",
        content: "The AWS Management Console is a web-based interface for accessing and managing AWS services. It provides a visual way to create, configure, and monitor your AWS resources.",
      },
      {
        title: "AWS CLI",
        content: "The AWS Command Line Interface is a unified tool to manage AWS services from the command line. It allows you to automate tasks and create scripts for managing your infrastructure.",
      },
    ],
    resources: [
      { title: "AWS CLI Installation", url: "https://docs.aws.amazon.com/cli/latest/userguide/getting-started-install.html" },
    ],
    quiz: [
      {
        id: "q4-1",
        question: "What command is used to configure AWS CLI credentials?",
        options: ["aws setup", "aws configure", "aws login", "aws init"],
        correctIndex: 1,
        explanation: "The 'aws configure' command is used to set up your AWS CLI credentials and default region.",
      },
    ],
  },
  {
    id: 5,
    week: 1,
    title: "Introduction to EC2",
    description: "Learn about Elastic Compute Cloud, the foundation of AWS compute services.",
    objectives: [
      "Understand what EC2 is and its use cases",
      "Learn about instance types and families",
      "Understand pricing models",
    ],
    concepts: [
      {
        title: "What is EC2?",
        content: "Amazon Elastic Compute Cloud (EC2) provides scalable computing capacity in the AWS cloud. It allows you to launch virtual servers, configure security and networking, and manage storage.",
      },
      {
        title: "Instance Types",
        content: "EC2 offers various instance types optimized for different use cases: General Purpose (T, M series), Compute Optimized (C series), Memory Optimized (R, X series), and more.",
      },
    ],
    resources: [
      { title: "EC2 Documentation", url: "https://docs.aws.amazon.com/ec2/" },
      { title: "Instance Types", url: "https://aws.amazon.com/ec2/instance-types/" },
    ],
    quiz: [
      {
        id: "q5-1",
        question: "What does EC2 stand for?",
        options: ["Elastic Cloud Computing", "Elastic Compute Cloud", "Enterprise Cloud Container", "External Compute Cluster"],
        correctIndex: 1,
        explanation: "EC2 stands for Elastic Compute Cloud, providing resizable compute capacity.",
      },
      {
        id: "q5-2",
        question: "Which instance type is best for compute-intensive workloads?",
        options: ["T series", "M series", "C series", "R series"],
        correctIndex: 2,
        explanation: "C series (Compute Optimized) instances are designed for compute-intensive workloads.",
      },
    ],
  },
  {
    id: 6,
    week: 1,
    title: "Launching Your First EC2 Instance",
    description: "Hands-on practice launching and connecting to an EC2 instance.",
    objectives: [
      "Launch an EC2 instance from the console",
      "Connect to the instance via SSH",
      "Manage instance lifecycle (start, stop, terminate)",
    ],
    concepts: [
      {
        title: "AMI (Amazon Machine Image)",
        content: "An AMI is a template that contains the software configuration (OS, application server, applications) required to launch an instance. AWS provides pre-built AMIs and you can create custom ones.",
      },
      {
        title: "Key Pairs",
        content: "Key pairs are used for secure SSH access to your EC2 instances. AWS stores the public key, and you download and keep the private key secure.",
      },
    ],
    resources: [
      { title: "Launch Instance Tutorial", url: "https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/EC2_GetStarted.html" },
    ],
    quiz: [
      {
        id: "q6-1",
        question: "What is an AMI?",
        options: ["A type of instance", "A machine image template", "A networking component", "A storage volume"],
        correctIndex: 1,
        explanation: "An AMI (Amazon Machine Image) is a template containing the software configuration to launch instances.",
      },
    ],
  },
  {
    id: 7,
    week: 1,
    title: "Week 1 Review & Practice",
    description: "Review cloud fundamentals and practice what you've learned.",
    objectives: [
      "Review key concepts from Week 1",
      "Complete hands-on exercises",
      "Prepare for Week 2 content",
    ],
    concepts: [
      {
        title: "Week 1 Summary",
        content: "This week covered cloud computing basics, AWS global infrastructure, IAM for security, the AWS Console and CLI, and introduction to EC2. These fundamentals are essential for all AWS services.",
      },
    ],
    resources: [
      { title: "AWS Well-Architected Framework", url: "https://aws.amazon.com/architecture/well-architected/" },
    ],
    quiz: [
      {
        id: "q7-1",
        question: "Which service manages user access and permissions?",
        options: ["EC2", "S3", "IAM", "VPC"],
        correctIndex: 2,
        explanation: "IAM (Identity and Access Management) is responsible for managing user access and permissions.",
      },
      {
        id: "q7-2",
        question: "What should you enable on your root AWS account for security?",
        options: ["Billing alerts", "MFA", "CloudWatch", "Auto Scaling"],
        correctIndex: 1,
        explanation: "Multi-Factor Authentication (MFA) should be enabled on your root account for enhanced security.",
      },
    ],
  },
  {
    id: 8,
    week: 2,
    title: "Amazon S3 Fundamentals",
    description: "Learn about Simple Storage Service, AWS's object storage solution.",
    objectives: [
      "Understand S3 buckets and objects",
      "Learn S3 storage classes",
      "Configure bucket policies and permissions",
    ],
    concepts: [
      {
        title: "S3 Overview",
        content: "Amazon S3 (Simple Storage Service) is object storage built to store and retrieve any amount of data from anywhere. It offers industry-leading durability, availability, and scalability.",
      },
      {
        title: "Storage Classes",
        content: "S3 offers multiple storage classes: Standard for frequent access, Intelligent-Tiering for changing patterns, Glacier for archival, and more. Choose based on access frequency and cost requirements.",
      },
    ],
    resources: [
      { title: "S3 User Guide", url: "https://docs.aws.amazon.com/s3/" },
      { title: "Storage Classes", url: "https://aws.amazon.com/s3/storage-classes/" },
    ],
    quiz: [
      {
        id: "q8-1",
        question: "What type of storage does S3 provide?",
        options: ["Block storage", "File storage", "Object storage", "Database storage"],
        correctIndex: 2,
        explanation: "S3 is an object storage service, storing data as objects within buckets.",
      },
      {
        id: "q8-2",
        question: "Which S3 storage class is best for archival data?",
        options: ["S3 Standard", "S3 Intelligent-Tiering", "S3 Glacier", "S3 One Zone-IA"],
        correctIndex: 2,
        explanation: "S3 Glacier is designed for long-term archival storage with infrequent access.",
      },
    ],
  },
  {
    id: 9,
    week: 2,
    title: "S3 Advanced Features",
    description: "Explore versioning, lifecycle policies, and static website hosting.",
    objectives: [
      "Enable and use S3 versioning",
      "Create lifecycle policies",
      "Host a static website on S3",
    ],
    concepts: [
      {
        title: "Versioning",
        content: "S3 versioning keeps multiple variants of an object in the same bucket. It helps recover from unintended user actions and application failures.",
      },
      {
        title: "Static Website Hosting",
        content: "S3 can host static websites directly from a bucket. Configure a bucket for website hosting, set index and error documents, and optionally use CloudFront for better performance.",
      },
    ],
    resources: [
      { title: "Static Website Hosting", url: "https://docs.aws.amazon.com/AmazonS3/latest/userguide/WebsiteHosting.html" },
    ],
    quiz: [
      {
        id: "q9-1",
        question: "What does S3 versioning help protect against?",
        options: ["Unauthorized access", "Accidental deletion", "High costs", "Network latency"],
        correctIndex: 1,
        explanation: "Versioning helps protect against accidental deletion by keeping previous versions of objects.",
      },
    ],
  },
  {
    id: 10,
    week: 2,
    title: "Amazon VPC Basics",
    description: "Learn about Virtual Private Cloud and network isolation.",
    objectives: [
      "Understand VPC components",
      "Learn about subnets and route tables",
      "Configure security groups and NACLs",
    ],
    concepts: [
      {
        title: "VPC Overview",
        content: "Amazon VPC lets you provision a logically isolated section of the AWS Cloud where you can launch resources in a virtual network that you define.",
      },
      {
        title: "Subnets",
        content: "Subnets are segments of a VPC's IP address range. Public subnets have routes to the internet via an Internet Gateway, while private subnets do not.",
      },
    ],
    resources: [
      { title: "VPC User Guide", url: "https://docs.aws.amazon.com/vpc/" },
    ],
    quiz: [
      {
        id: "q10-1",
        question: "What is the difference between public and private subnets?",
        options: ["Size", "Internet connectivity", "Security", "Cost"],
        correctIndex: 1,
        explanation: "Public subnets have routes to the internet; private subnets do not have direct internet access.",
      },
    ],
  },
  {
    id: 11,
    week: 2,
    title: "VPC Security & Networking",
    description: "Deep dive into security groups, NACLs, and VPC peering.",
    objectives: [
      "Compare Security Groups and NACLs",
      "Configure VPC peering",
      "Understand NAT Gateways",
    ],
    concepts: [
      {
        title: "Security Groups",
        content: "Security Groups act as virtual firewalls for instances. They are stateful, meaning return traffic is automatically allowed regardless of outbound rules.",
      },
      {
        title: "Network ACLs",
        content: "Network ACLs (NACLs) are an optional layer of security at the subnet level. They are stateless, requiring explicit rules for both inbound and outbound traffic.",
      },
    ],
    resources: [
      { title: "VPC Security", url: "https://docs.aws.amazon.com/vpc/latest/userguide/VPC_Security.html" },
    ],
    quiz: [
      {
        id: "q11-1",
        question: "Are Security Groups stateful or stateless?",
        options: ["Stateful", "Stateless", "Both", "Neither"],
        correctIndex: 0,
        explanation: "Security Groups are stateful - return traffic is automatically allowed.",
      },
      {
        id: "q11-2",
        question: "At what level do NACLs operate?",
        options: ["Instance level", "VPC level", "Subnet level", "Region level"],
        correctIndex: 2,
        explanation: "Network ACLs operate at the subnet level, applying to all instances in the subnet.",
      },
    ],
  },
  {
    id: 12,
    week: 2,
    title: "Amazon RDS Introduction",
    description: "Learn about Relational Database Service and managed databases.",
    objectives: [
      "Understand RDS and supported engines",
      "Learn about Multi-AZ deployments",
      "Configure read replicas",
    ],
    concepts: [
      {
        title: "RDS Overview",
        content: "Amazon RDS makes it easy to set up, operate, and scale relational databases. It supports MySQL, PostgreSQL, MariaDB, Oracle, SQL Server, and Amazon Aurora.",
      },
      {
        title: "Multi-AZ Deployments",
        content: "Multi-AZ provides high availability by automatically creating a standby replica in a different AZ. AWS handles replication and failover.",
      },
    ],
    resources: [
      { title: "RDS User Guide", url: "https://docs.aws.amazon.com/rds/" },
    ],
    quiz: [
      {
        id: "q12-1",
        question: "What does RDS stand for?",
        options: ["Remote Data Storage", "Relational Database Service", "Rapid Deployment System", "Resource Distribution Service"],
        correctIndex: 1,
        explanation: "RDS stands for Relational Database Service.",
      },
      {
        id: "q12-2",
        question: "What does Multi-AZ deployment provide?",
        options: ["Faster queries", "High availability", "Lower costs", "More storage"],
        correctIndex: 1,
        explanation: "Multi-AZ deployments provide high availability through automatic failover to a standby instance.",
      },
    ],
  },
  {
    id: 13,
    week: 2,
    title: "DynamoDB Basics",
    description: "Explore AWS's NoSQL database service.",
    objectives: [
      "Understand DynamoDB tables and items",
      "Learn about partition keys and sort keys",
      "Configure read/write capacity",
    ],
    concepts: [
      {
        title: "DynamoDB Overview",
        content: "DynamoDB is a fully managed NoSQL database that provides fast and predictable performance at any scale. It stores data in tables, items, and attributes.",
      },
      {
        title: "Primary Keys",
        content: "DynamoDB supports two types of primary keys: simple (partition key only) and composite (partition key + sort key). Choose based on your access patterns.",
      },
    ],
    resources: [
      { title: "DynamoDB Developer Guide", url: "https://docs.aws.amazon.com/dynamodb/" },
    ],
    quiz: [
      {
        id: "q13-1",
        question: "What type of database is DynamoDB?",
        options: ["Relational", "NoSQL", "Graph", "Time-series"],
        correctIndex: 1,
        explanation: "DynamoDB is a NoSQL database service designed for high performance at scale.",
      },
    ],
  },
  {
    id: 14,
    week: 2,
    title: "Week 2 Review & Practice",
    description: "Review storage, networking, and database concepts.",
    objectives: [
      "Review S3, VPC, RDS, and DynamoDB",
      "Complete hands-on labs",
      "Prepare for Week 3",
    ],
    concepts: [
      {
        title: "Week 2 Summary",
        content: "This week covered S3 for object storage, VPC for networking, and databases (RDS and DynamoDB). Understanding these core services is essential for building applications on AWS.",
      },
    ],
    resources: [
      { title: "AWS Database Options", url: "https://aws.amazon.com/products/databases/" },
    ],
    quiz: [
      {
        id: "q14-1",
        question: "Which service would you use for storing application files?",
        options: ["EC2", "S3", "RDS", "IAM"],
        correctIndex: 1,
        explanation: "S3 is ideal for storing application files, images, backups, and other unstructured data.",
      },
      {
        id: "q14-2",
        question: "Which database service is best for complex queries and transactions?",
        options: ["DynamoDB", "S3", "RDS", "ElastiCache"],
        correctIndex: 2,
        explanation: "RDS is best for applications requiring complex SQL queries and ACID transactions.",
      },
    ],
  },
  {
    id: 15,
    week: 3,
    title: "Elastic Load Balancing",
    description: "Learn about load balancing for high availability and scalability.",
    objectives: [
      "Understand different load balancer types",
      "Configure Application Load Balancer",
      "Set up health checks",
    ],
    concepts: [
      {
        title: "Load Balancer Types",
        content: "AWS offers three load balancer types: Application (Layer 7, HTTP/HTTPS), Network (Layer 4, TCP/UDP), and Gateway (for third-party appliances).",
      },
      {
        title: "Target Groups",
        content: "Target groups route requests to registered targets like EC2 instances. They perform health checks to ensure only healthy targets receive traffic.",
      },
    ],
    resources: [
      { title: "ELB Documentation", url: "https://docs.aws.amazon.com/elasticloadbalancing/" },
    ],
    quiz: [
      {
        id: "q15-1",
        question: "Which load balancer is best for HTTP/HTTPS traffic?",
        options: ["Classic Load Balancer", "Network Load Balancer", "Application Load Balancer", "Gateway Load Balancer"],
        correctIndex: 2,
        explanation: "Application Load Balancer operates at Layer 7 and is optimized for HTTP/HTTPS traffic.",
      },
    ],
  },
  {
    id: 16,
    week: 3,
    title: "Auto Scaling",
    description: "Automatically scale your infrastructure based on demand.",
    objectives: [
      "Understand Auto Scaling concepts",
      "Create launch templates",
      "Configure scaling policies",
    ],
    concepts: [
      {
        title: "Auto Scaling Groups",
        content: "An Auto Scaling group contains a collection of EC2 instances that are treated as a logical grouping for automatic scaling and management.",
      },
      {
        title: "Scaling Policies",
        content: "Scaling policies define when and how to scale. Options include target tracking (maintain a metric), step scaling (increase by steps), and scheduled scaling.",
      },
    ],
    resources: [
      { title: "Auto Scaling User Guide", url: "https://docs.aws.amazon.com/autoscaling/" },
    ],
    quiz: [
      {
        id: "q16-1",
        question: "What triggers Auto Scaling to add more instances?",
        options: ["Manual intervention only", "Scaling policies based on metrics", "Time of day only", "AWS recommendation"],
        correctIndex: 1,
        explanation: "Scaling policies based on CloudWatch metrics trigger Auto Scaling to add or remove instances.",
      },
    ],
  },
  {
    id: 17,
    week: 3,
    title: "Amazon CloudWatch",
    description: "Monitor and observe your AWS resources and applications.",
    objectives: [
      "Understand CloudWatch metrics and logs",
      "Create alarms and dashboards",
      "Configure log insights",
    ],
    concepts: [
      {
        title: "CloudWatch Metrics",
        content: "CloudWatch collects and tracks metrics for AWS resources. Default metrics are collected automatically, and you can publish custom metrics for your applications.",
      },
      {
        title: "CloudWatch Alarms",
        content: "Alarms watch metrics and perform actions when thresholds are breached. Actions can include SNS notifications, Auto Scaling, or EC2 actions.",
      },
    ],
    resources: [
      { title: "CloudWatch Documentation", url: "https://docs.aws.amazon.com/cloudwatch/" },
    ],
    quiz: [
      {
        id: "q17-1",
        question: "What can CloudWatch alarms trigger?",
        options: ["Only email notifications", "Only EC2 actions", "Various actions including SNS and Auto Scaling", "Only Lambda functions"],
        correctIndex: 2,
        explanation: "CloudWatch alarms can trigger various actions including SNS notifications, Auto Scaling, and EC2 actions.",
      },
    ],
  },
  {
    id: 18,
    week: 3,
    title: "AWS Lambda Introduction",
    description: "Learn serverless computing with AWS Lambda.",
    objectives: [
      "Understand serverless architecture",
      "Create your first Lambda function",
      "Configure triggers and destinations",
    ],
    concepts: [
      {
        title: "Serverless Computing",
        content: "Serverless computing lets you run code without provisioning or managing servers. You pay only for compute time consumed - no charge when code isn't running.",
      },
      {
        title: "Lambda Functions",
        content: "Lambda runs your code in response to events. It automatically manages the compute resources, including server maintenance, capacity provisioning, and scaling.",
      },
    ],
    resources: [
      { title: "Lambda Developer Guide", url: "https://docs.aws.amazon.com/lambda/" },
    ],
    quiz: [
      {
        id: "q18-1",
        question: "How is Lambda pricing calculated?",
        options: ["Per hour", "Per month", "Per request and duration", "Flat rate"],
        correctIndex: 2,
        explanation: "Lambda pricing is based on the number of requests and the duration of execution.",
      },
      {
        id: "q18-2",
        question: "What triggers a Lambda function?",
        options: ["Only API calls", "Only scheduled events", "Various events like S3, API Gateway, etc.", "Manual execution only"],
        correctIndex: 2,
        explanation: "Lambda can be triggered by various AWS services and events including S3, API Gateway, DynamoDB, and more.",
      },
    ],
  },
  {
    id: 19,
    week: 3,
    title: "Amazon API Gateway",
    description: "Create, publish, and manage APIs at any scale.",
    objectives: [
      "Understand API Gateway concepts",
      "Create REST and HTTP APIs",
      "Integrate with Lambda",
    ],
    concepts: [
      {
        title: "API Gateway Overview",
        content: "API Gateway is a fully managed service for creating, publishing, maintaining, monitoring, and securing APIs. It handles traffic management, authorization, and API versioning.",
      },
      {
        title: "Integration Types",
        content: "API Gateway can integrate with Lambda, HTTP endpoints, AWS services, and mock endpoints. Lambda integration is most common for serverless backends.",
      },
    ],
    resources: [
      { title: "API Gateway Documentation", url: "https://docs.aws.amazon.com/apigateway/" },
    ],
    quiz: [
      {
        id: "q19-1",
        question: "What is the main purpose of API Gateway?",
        options: ["Store data", "Run code", "Manage and expose APIs", "Monitor applications"],
        correctIndex: 2,
        explanation: "API Gateway is designed to create, publish, and manage APIs at any scale.",
      },
    ],
  },
  {
    id: 20,
    week: 3,
    title: "Amazon SNS & SQS",
    description: "Learn messaging and notification services.",
    objectives: [
      "Understand pub/sub with SNS",
      "Learn message queuing with SQS",
      "Build decoupled architectures",
    ],
    concepts: [
      {
        title: "Amazon SNS",
        content: "Simple Notification Service (SNS) is a pub/sub messaging service. Publishers send messages to topics, and subscribers receive messages through endpoints like email, SMS, or Lambda.",
      },
      {
        title: "Amazon SQS",
        content: "Simple Queue Service (SQS) is a message queuing service. It decouples components by storing messages in a queue until they're processed.",
      },
    ],
    resources: [
      { title: "SNS Documentation", url: "https://docs.aws.amazon.com/sns/" },
      { title: "SQS Documentation", url: "https://docs.aws.amazon.com/sqs/" },
    ],
    quiz: [
      {
        id: "q20-1",
        question: "What messaging pattern does SNS use?",
        options: ["Point-to-point", "Publish/Subscribe", "Request/Response", "Streaming"],
        correctIndex: 1,
        explanation: "SNS uses the publish/subscribe (pub/sub) messaging pattern.",
      },
      {
        id: "q20-2",
        question: "What is the main purpose of SQS?",
        options: ["Send notifications", "Store files", "Queue messages for processing", "Monitor applications"],
        correctIndex: 2,
        explanation: "SQS is a message queuing service that stores messages for asynchronous processing.",
      },
    ],
  },
  {
    id: 21,
    week: 3,
    title: "Week 3 Review & Practice",
    description: "Review compute, serverless, and messaging concepts.",
    objectives: [
      "Review ELB, Auto Scaling, Lambda, and messaging",
      "Build a complete serverless application",
      "Prepare for Week 4",
    ],
    concepts: [
      {
        title: "Week 3 Summary",
        content: "This week covered scaling (ELB and Auto Scaling), monitoring (CloudWatch), serverless (Lambda and API Gateway), and messaging (SNS and SQS). These services enable building scalable, decoupled applications.",
      },
    ],
    resources: [
      { title: "Serverless Applications", url: "https://aws.amazon.com/serverless/" },
    ],
    quiz: [
      {
        id: "q21-1",
        question: "Which service runs code without managing servers?",
        options: ["EC2", "Lambda", "ECS", "Lightsail"],
        correctIndex: 1,
        explanation: "Lambda is AWS's serverless compute service that runs code without server management.",
      },
    ],
  },
  {
    id: 22,
    week: 4,
    title: "Amazon CloudFront",
    description: "Learn about content delivery and edge computing.",
    objectives: [
      "Understand CDN concepts",
      "Configure CloudFront distributions",
      "Set up caching and origins",
    ],
    concepts: [
      {
        title: "CDN Overview",
        content: "CloudFront is a content delivery network (CDN) that delivers data, videos, applications, and APIs globally with low latency. It caches content at edge locations.",
      },
      {
        title: "Distributions",
        content: "A CloudFront distribution tells CloudFront where to get content and how to track and manage content delivery. Origins can be S3 buckets, HTTP servers, or load balancers.",
      },
    ],
    resources: [
      { title: "CloudFront Documentation", url: "https://docs.aws.amazon.com/cloudfront/" },
    ],
    quiz: [
      {
        id: "q22-1",
        question: "What is the main benefit of using CloudFront?",
        options: ["Data storage", "Low latency content delivery", "Database management", "Compute processing"],
        correctIndex: 1,
        explanation: "CloudFront provides low latency content delivery by caching content at edge locations worldwide.",
      },
    ],
  },
  {
    id: 23,
    week: 4,
    title: "Route 53 DNS",
    description: "Learn DNS management and routing policies.",
    objectives: [
      "Understand DNS fundamentals",
      "Register and manage domains",
      "Configure routing policies",
    ],
    concepts: [
      {
        title: "Route 53 Overview",
        content: "Route 53 is a scalable DNS web service. It translates domain names to IP addresses, registers domains, and provides health checking for resources.",
      },
      {
        title: "Routing Policies",
        content: "Route 53 supports various routing policies: Simple, Weighted, Latency-based, Failover, Geolocation, and Multivalue answer. Choose based on your requirements.",
      },
    ],
    resources: [
      { title: "Route 53 Documentation", url: "https://docs.aws.amazon.com/route53/" },
    ],
    quiz: [
      {
        id: "q23-1",
        question: "What does DNS stand for?",
        options: ["Dynamic Network Service", "Domain Name System", "Data Network Standard", "Distributed Naming Service"],
        correctIndex: 1,
        explanation: "DNS stands for Domain Name System, which translates domain names to IP addresses.",
      },
    ],
  },
  {
    id: 24,
    week: 4,
    title: "AWS Security Best Practices",
    description: "Deep dive into AWS security services and practices.",
    objectives: [
      "Understand shared responsibility model",
      "Learn about AWS security services",
      "Implement security best practices",
    ],
    concepts: [
      {
        title: "Shared Responsibility Model",
        content: "AWS is responsible for security OF the cloud (infrastructure), while you are responsible for security IN the cloud (your data, applications, and access management).",
      },
      {
        title: "Security Services",
        content: "Key security services include: AWS Shield (DDoS protection), AWS WAF (web application firewall), AWS GuardDuty (threat detection), and AWS Inspector (vulnerability assessment).",
      },
    ],
    resources: [
      { title: "AWS Security", url: "https://aws.amazon.com/security/" },
      { title: "Security Best Practices", url: "https://aws.amazon.com/architecture/security-identity-compliance/" },
    ],
    quiz: [
      {
        id: "q24-1",
        question: "In the shared responsibility model, who manages physical security?",
        options: ["Customer", "AWS", "Both", "Third-party"],
        correctIndex: 1,
        explanation: "AWS is responsible for physical security of data centers and infrastructure.",
      },
      {
        id: "q24-2",
        question: "Which service protects against DDoS attacks?",
        options: ["AWS WAF", "AWS Shield", "AWS Inspector", "AWS GuardDuty"],
        correctIndex: 1,
        explanation: "AWS Shield provides DDoS protection for AWS resources.",
      },
    ],
  },
  {
    id: 25,
    week: 4,
    title: "AWS Cost Management",
    description: "Learn to optimize and manage AWS costs.",
    objectives: [
      "Understand AWS pricing models",
      "Use Cost Explorer and Budgets",
      "Implement cost optimization strategies",
    ],
    concepts: [
      {
        title: "Pricing Models",
        content: "AWS offers various pricing models: On-Demand (pay per use), Reserved Instances (1-3 year commitment for discounts), Spot Instances (bid for unused capacity), and Savings Plans.",
      },
      {
        title: "Cost Optimization",
        content: "Key strategies include: right-sizing instances, using Reserved Instances for steady workloads, Spot for fault-tolerant work, and regularly reviewing with Cost Explorer.",
      },
    ],
    resources: [
      { title: "AWS Pricing", url: "https://aws.amazon.com/pricing/" },
      { title: "Cost Management", url: "https://aws.amazon.com/aws-cost-management/" },
    ],
    quiz: [
      {
        id: "q25-1",
        question: "Which pricing model offers the highest discount?",
        options: ["On-Demand", "Reserved Instances", "Spot Instances", "Savings Plans"],
        correctIndex: 2,
        explanation: "Spot Instances can offer up to 90% discount compared to On-Demand prices.",
      },
    ],
  },
  {
    id: 26,
    week: 4,
    title: "Infrastructure as Code with CloudFormation",
    description: "Automate infrastructure provisioning with templates.",
    objectives: [
      "Understand IaC benefits",
      "Write CloudFormation templates",
      "Deploy and update stacks",
    ],
    concepts: [
      {
        title: "CloudFormation Overview",
        content: "CloudFormation lets you model, provision, and manage AWS resources using templates. You describe what you want in JSON or YAML, and CloudFormation handles the rest.",
      },
      {
        title: "Stacks and Change Sets",
        content: "A stack is a collection of AWS resources managed as a single unit. Change sets preview changes before applying them, reducing risk of unintended modifications.",
      },
    ],
    resources: [
      { title: "CloudFormation Documentation", url: "https://docs.aws.amazon.com/cloudformation/" },
    ],
    quiz: [
      {
        id: "q26-1",
        question: "What format are CloudFormation templates written in?",
        options: ["Python only", "JavaScript only", "JSON or YAML", "XML only"],
        correctIndex: 2,
        explanation: "CloudFormation templates can be written in either JSON or YAML format.",
      },
    ],
  },
  {
    id: 27,
    week: 4,
    title: "AWS Certification Preparation",
    description: "Prepare for the AWS Cloud Practitioner certification.",
    objectives: [
      "Understand certification paths",
      "Review exam domains",
      "Practice with sample questions",
    ],
    concepts: [
      {
        title: "Certification Overview",
        content: "AWS offers certifications at Foundational (Cloud Practitioner), Associate, Professional, and Specialty levels. Cloud Practitioner is recommended as the starting point.",
      },
      {
        title: "Exam Domains",
        content: "Cloud Practitioner covers: Cloud Concepts (26%), Security & Compliance (25%), Technology (33%), and Billing & Pricing (16%). Focus study time accordingly.",
      },
    ],
    resources: [
      { title: "AWS Certification", url: "https://aws.amazon.com/certification/" },
      { title: "Cloud Practitioner Exam Guide", url: "https://aws.amazon.com/certification/certified-cloud-practitioner/" },
    ],
    quiz: [
      {
        id: "q27-1",
        question: "What is the foundational AWS certification?",
        options: ["Solutions Architect", "Cloud Practitioner", "SysOps Administrator", "Developer"],
        correctIndex: 1,
        explanation: "Cloud Practitioner is the foundational certification recommended for beginners.",
      },
    ],
  },
  {
    id: 28,
    week: 4,
    title: "Building a Complete AWS Architecture",
    description: "Design and implement a production-ready architecture.",
    objectives: [
      "Apply Well-Architected Framework",
      "Design for high availability",
      "Implement security best practices",
    ],
    concepts: [
      {
        title: "Well-Architected Framework",
        content: "The framework helps you understand pros and cons of decisions. It covers six pillars: Operational Excellence, Security, Reliability, Performance Efficiency, Cost Optimization, and Sustainability.",
      },
      {
        title: "Reference Architecture",
        content: "A typical web application might include: Route 53 for DNS, CloudFront for CDN, ALB for load balancing, Auto Scaling EC2 for compute, RDS for database, and S3 for storage.",
      },
    ],
    resources: [
      { title: "Well-Architected Framework", url: "https://aws.amazon.com/architecture/well-architected/" },
      { title: "Reference Architectures", url: "https://aws.amazon.com/architecture/" },
    ],
    quiz: [
      {
        id: "q28-1",
        question: "How many pillars does the Well-Architected Framework have?",
        options: ["4", "5", "6", "7"],
        correctIndex: 2,
        explanation: "The Well-Architected Framework has six pillars: Operational Excellence, Security, Reliability, Performance Efficiency, Cost Optimization, and Sustainability.",
      },
    ],
  },
  {
    id: 29,
    week: 4,
    title: "Final Project",
    description: "Build and deploy a complete serverless application.",
    objectives: [
      "Combine all learned services",
      "Deploy a working application",
      "Document your architecture",
    ],
    concepts: [
      {
        title: "Project Overview",
        content: "Build a serverless web application using: S3 for static hosting, CloudFront for CDN, API Gateway for API endpoints, Lambda for backend logic, and DynamoDB for data storage.",
      },
      {
        title: "Next Steps",
        content: "After completing this challenge: Continue learning with hands-on projects, pursue AWS certifications, explore advanced services, and join the AWS community.",
      },
    ],
    resources: [
      { title: "Serverless Web App Tutorial", url: "https://aws.amazon.com/getting-started/hands-on/build-serverless-web-app-lambda-apigateway-s3-dynamodb-cognito/" },
    ],
    quiz: [
      {
        id: "q29-1",
        question: "Which service combination creates a serverless API?",
        options: ["EC2 + RDS", "Lambda + API Gateway", "ECS + ALB", "Lightsail + Route 53"],
        correctIndex: 1,
        explanation: "Lambda combined with API Gateway creates a serverless API without managing servers.",
      },
    ],
  },
  {
    id: 30,
    week: 4,
    title: "Challenge Complete & Next Steps",
    description: "Celebrate your achievement and plan your AWS journey.",
    objectives: [
      "Review your 30-day progress",
      "Plan next learning goals",
      "Join the AWS community",
    ],
    concepts: [
      {
        title: "Congratulations!",
        content: "You've completed the 30-Day AWS Learning Challenge! You now have a solid foundation in AWS cloud services, from basic concepts to advanced architectures.",
      },
      {
        title: "Continue Learning",
        content: "Recommended next steps: Get hands-on with personal projects, pursue AWS certifications starting with Cloud Practitioner, explore specialized services, and contribute to the community.",
      },
    ],
    resources: [
      { title: "AWS Training", url: "https://aws.amazon.com/training/" },
      { title: "AWS Community", url: "https://aws.amazon.com/developer/community/" },
      { title: "AWS re:Post", url: "https://repost.aws/" },
    ],
    quiz: [
      {
        id: "q30-1",
        question: "What is your recommended first AWS certification?",
        options: ["Solutions Architect Professional", "Cloud Practitioner", "DevOps Engineer", "Security Specialty"],
        correctIndex: 1,
        explanation: "Cloud Practitioner is the recommended starting certification for AWS beginners.",
      },
      {
        id: "q30-2",
        question: "What's the best way to continue learning AWS?",
        options: ["Only reading documentation", "Hands-on projects and certifications", "Watching videos only", "Memorizing service names"],
        correctIndex: 1,
        explanation: "The best way to learn AWS is through hands-on practice, real projects, and pursuing certifications.",
      },
    ],
  },
];

export const weeks = [
  { id: 1, title: "Week 1: Cloud Foundations", days: [1, 2, 3, 4, 5, 6, 7] },
  { id: 2, title: "Week 2: Storage & Networking", days: [8, 9, 10, 11, 12, 13, 14] },
  { id: 3, title: "Week 3: Compute & Serverless", days: [15, 16, 17, 18, 19, 20, 21] },
  { id: 4, title: "Week 4: Advanced Topics", days: [22, 23, 24, 25, 26, 27, 28, 29, 30] },
];

export const getDayContent = (dayId: number): DayContent | undefined => {
  return curriculum.find((day) => day.id === dayId);
};

export const getWeekDays = (weekId: number): DayContent[] => {
  return curriculum.filter((day) => day.week === weekId);
};
