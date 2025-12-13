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
    title: "Cloud Basics, AWS Global Infra",
    description: "Understand cloud fundamentals, AWS Regions, Availability Zones, and Edge Locations.",
    objectives: [
      "Define cloud computing and its benefits",
      "Understand AWS Global Infrastructure (Regions, AZs)",
      "Learn about Edge Locations and Local Zones",
    ],
    concepts: [
      {
        title: "Cloud Computing & Deployment Models",
        content: "Cloud computing is the on-demand delivery of IT resources. Deployment models include Public, Private, and Hybrid clouds. Benefits include trade CapEx for OpEx, massive economies of scale, and global reach.",
      },
      {
        title: "Global Infrastructure",
        content: "AWS Infrastructure consists of Regions (physical locations), Availability Zones (isolated data centers within Regions), and Edge Locations (for low-latency content delivery via CloudFront).",
      },
    ],
    resources: [
      { title: "AWS Global Infrastructure", url: "https://aws.amazon.com/about-aws/global-infrastructure/" },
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
        question: "What is an AWS Region?",
        options: ["A single data center", "A geographic location with multiple AZs", "A virtual network", "A storage service"],
        correctIndex: 1,
        explanation: "An AWS Region is a geographic location where AWS clusters data centers called Availability Zones.",
      },
      {
        id: "q1-4",
        question: "What is an Availability Zone (AZ)?",
        options: ["A single server", "One or more discrete data centers", "A global network", "A billing unit"],
        correctIndex: 1,
        explanation: "An AZ consists of one or more discrete data centers with redundant power, networking, and connectivity.",
      },
      {
        id: "q1-5",
        question: "What is the main difference between CapEx and OpEx?",
        options: ["CapEx is variable", "OpEx is fixed", "AWS allows trading CapEx for variable OpEx", "No difference"],
        correctIndex: 2,
        explanation: "Cloud computing allows you to trade Capital Expense (fixed upfront) for Variable Expense (pay-as-you-go).",
      },
      {
        id: "q1-6",
        question: "What are Edge Locations used for?",
        options: ["Running EC2 instances", "Storing long-term backups", "Caching content for low latency", "Managing IAM users"],
        correctIndex: 2,
        explanation: "Edge Locations are used by CloudFront to cache content closer to users for lower latency.",
      },
      {
        id: "q1-7",
        question: "Which factor determines the selection of an AWS Region?",
        options: ["Data sovereignty and latency", "The number of employees", " The OS of your laptop", "The color of the console"],
        correctIndex: 0,
        explanation: "Key factors for choosing a Region include data sovereignty (compliance), latency to end users, and service availability.",
      },
      {
        id: "q1-8",
        question: "What is the minimum number of AZs in a Region?",
        options: ["1", "2", "3", "4"],
        correctIndex: 1,
        explanation: "Every AWS Region has at least two Availability Zones to ensure high availability.",
      },
      {
        id: "q1-9",
        question: "Which service is associated with Edge Locations?",
        options: ["Amazon RDS", "Amazon CloudFront", "Amazon VPC", "AWS Lambda"],
        correctIndex: 1,
        explanation: "Amazon CloudFront uses Edge Locations to deliver content with low latency.",
      },
      {
        id: "q1-10",
        question: "True or False: Data is automatically replicated across Regions.",
        options: ["True", "False"],
        correctIndex: 1,
        explanation: "False. You must explicitly configure replication across Regions if needed; AWS replicates data within AZs for many services, but not across Regions by default.",
      },
    ],
  },
  {
    id: 2,
    week: 1,
    title: "IAM (Users, Roles, Policies)",
    description: "Master Identity and Access Management (IAM) to secure your AWS environment.",
    objectives: [
      "Understand IAM Users, Groups, and Roles",
      "Create and attach IAM Policies",
      "Implement security best practices (MFA, Least Privilege)",
    ],
    concepts: [
      {
        title: "IAM Identities",
        content: "IAM Users represent individuals/applications. IAM Groups are collections of users. IAM Roles are temporary identities assumed by users or services (like EC2).",
      },
      {
        title: "Policies & Permissions",
        content: "Policies are JSON documents defining permissions (Allow/Deny). Follow the Principle of Least Privilege: grant only necessary permissions.",
      },
    ],
    resources: [
      { title: "IAM User Guide", url: "https://docs.aws.amazon.com/IAM/latest/UserGuide/" },
      { title: "IAM Best Practices", url: "https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html" },
    ],
    quiz: [
      {
        id: "q2-1",
        question: "What does IAM stand for?",
        options: ["Identity and Access Management", "Internet Access Mode", "Internal Application Manager", "Infrastructure Access Method"],
        correctIndex: 0,
        explanation: "IAM stands for Identity and Access Management.",
      },
      {
        id: "q2-2",
        question: "Which IAM entity is best for a temporary permission set for an EC2 instance?",
        options: ["IAM User", "IAM Group", "IAM Role", "Root User"],
        correctIndex: 2,
        explanation: "IAM Roles are designed for temporary credentials and are used by services like EC2 to access other resources.",
      },
      {
        id: "q2-3",
        question: "What is the Principle of Least Privilege?",
        options: ["Granting full admin access", "Granting only minimum necessary permissions", "Denying all access", "Sharing passwords"],
        correctIndex: 1,
        explanation: "It means granting only the permissions required to perform a specific task and no more.",
      },
      {
        id: "q2-4",
        question: "How should you secure the AWS Root Account?",
        options: ["Use it for daily tasks", "Share credentials", "Enable MFA and lock it away", "Create an access key for it"],
        correctIndex: 2,
        explanation: "You should enable Multi-Factor Authentication (MFA) on the root account and avoid using it for daily tasks.",
      },
      {
        id: "q2-5",
        question: "What format are IAM policies written in?",
        options: ["XML", "JSON", "YAML", "HTML"],
        correctIndex: 1,
        explanation: "IAM policies are JSON documents.",
      },
      {
        id: "q2-6",
        question: "Can an IAM Group be nested inside another IAM Group?",
        options: ["Yes", "No"],
        correctIndex: 1,
        explanation: "No, IAM Groups cannot be nested.",
      },
      {
        id: "q2-7",
        question: "What are IAM Access Keys used for?",
        options: ["Console login", "Programmatic access (CLI/SDK)", "MFA authentication", "SSH login"],
        correctIndex: 1,
        explanation: "Access Keys (Access Key ID and Secret Access Key) are used for programmatic access via CLI or SDKs.",
      },
      {
        id: "q2-8",
        question: "Which policy type is attached directly to a user, group, or role?",
        options: ["Managed Policy", "Inline Policy", "Trust Policy", "Service Control Policy"],
        correctIndex: 1,
        explanation: "Inline policies are embedded directly into a single user, group, or role.",
      },
      {
        id: "q2-9",
        question: "What is the default permission for a new IAM user?",
        options: ["AdministratorAccess", "ReadOnlyAccess", "No permissions (Implicit Deny)", "PowerUserAccess"],
        correctIndex: 2,
        explanation: "By default, new IAM users have no permissions (Implicit Deny).",
      },
      {
        id: "q2-10",
        question: "Which IAM feature adds an extra layer of protection during login?",
        options: ["Access Keys", "MFA", "Password Policy", "CloudTrail"],
        correctIndex: 1,
        explanation: "Multi-Factor Authentication (MFA) requires a code from a device in addition to a password.",
      },
    ],
  },
  {
    id: 3,
    week: 1,
    title: "EC2 Basics + EBS",
    description: "Learn about Elastic Compute Cloud (EC2) and Elastic Block Store (EBS).",
    objectives: [
      "Launch and connect to EC2 instances",
      "Understand Instance Types and AMIs",
      "Manage EBS Volumes and Snapshots",
    ],
    concepts: [
      {
        title: "Amazon EC2",
        content: "EC2 provides virtual servers (instances). You choose an AMI (OS), Instance Type (CPU/RAM), and Network settings. It's the core compute service.",
      },
      {
        title: "Amazon EBS",
        content: "EBS is block-level storage for EC2. It acts like a hard drive. It persists independently of the instance life (unlike Instance Store). You can take Snapshots for backups.",
      },
    ],
    resources: [
      { title: "EC2 User Guide", url: "https://docs.aws.amazon.com/ec2/" },
      { title: "EBS Documentation", url: "https://docs.aws.amazon.com/ebs/" },
    ],
    quiz: [
      {
        id: "q3-1",
        question: "What does EC2 stand for?",
        options: ["Elastic Compute Cloud", "Elastic Cloud Compute", "Enterprise Cloud Computer", "Easy Compute Cloud"],
        correctIndex: 0,
        explanation: "EC2 stands for Amazon Elastic Compute Cloud.",
      },
      {
        id: "q3-2",
        question: "What is an AMI?",
        options: ["Amazon Machine Image", "Amazon Managed Instance", "Automated Machine Interface", "Advanced Monitoring Insight"],
        correctIndex: 0,
        explanation: "AMI (Amazon Machine Image) is a template containing the software configuration (OS, etc.) to launch an instance.",
      },
      {
        id: "q3-3",
        question: "Which storage type is ephemeral (data lost when instance stops)?",
        options: ["EBS", "Instance Store", "EFS", "S3"],
        correctIndex: 1,
        explanation: "Instance Store provides temporary block-level storage that is lost if the instance stops or terminates.",
      },
      {
        id: "q3-4",
        question: "What is Amazon EBS?",
        options: ["Object storage", "Block-level storage", "File storage", "Database storage"],
        correctIndex: 1,
        explanation: "EBS (Elastic Block Store) provides persistent block-level storage volumes for use with EC2 instances.",
      },
      {
        id: "q3-5",
        question: "How do you back up an EBS volume?",
        options: ["Copy the file", "Create a Snapshot", "Use S3 bucket", "Zip the drive"],
        correctIndex: 1,
        explanation: "You can back up the data on your EBS volumes to Amazon S3 by creating point-in-time Snapshots.",
      },
      {
        id: "q3-6",
        question: "Which instance type family is best for general-purpose workloads?",
        options: ["C series", "R series", "M series", "I series"],
        correctIndex: 2,
        explanation: "M series (and T series) are General Purpose instances providing a balance of compute, memory, and networking.",
      },
      {
        id: "q3-7",
        question: "What is used to securely connect to a Linux EC2 instance?",
        options: ["Password only", "Key Pair (SSH)", "Access Keys", "MFA"],
        correctIndex: 1,
        explanation: "A Key Pair (public/private key) is used to securely connect to Linux instances via SSH.",
      },
      {
        id: "q3-8",
        question: "Can an EBS volume be attached to multiple instances at once (Multi-Attach)?",
        options: ["No, never", "Yes, only io1/io2 volumes in the same AZ", "Yes, across Regions", "Yes, any volume type"],
        correctIndex: 1,
        explanation: "EBS Multi-Attach is supported only on io1 and io2 Provisioned IOPS SSD volumes within the same Availability Zone.",
      },
      {
        id: "q3-9",
        question: "What is User Data in EC2?",
        options: ["User profile info", "Script run on first boot", "Billing data", "IAM policies"],
        correctIndex: 1,
        explanation: "User Data is a script that you can provide to run on the instance during its first boot (bootstrapping).",
      },
      {
        id: "q3-10",
        question: "Which EBS volume type is best for high-performance databases?",
        options: ["gp3 (General Purpose)", "io2 (Provisioned IOPS)", "st1 (Throughput Optimized)", "sc1 (Cold HDD)"],
        correctIndex: 1,
        explanation: "Provisioned IOPS SSD (io1/io2) volumes are designed for I/O-intensive workloads like databases.",
      },
    ],
  },
  {
    id: 4,
    week: 1,
    title: "EC2 Advanced (ASG, Load Balancers)",
    description: "Scale your applications using Auto Scaling Groups and Elastic Load Balancing.",
    objectives: [
      "Understand Elastic Load Balancing (ELB)",
      "Configure Auto Scaling Groups (ASG)",
      "Learn about Health Checks and Target Groups",
    ],
    concepts: [
      {
        title: "Elastic Load Balancing (ELB)",
        content: "ELB distributes incoming traffic across multiple targets (EC2 instances). Types: Application Load Balancer (ALB - Layer 7, HTTP/S), Network Load Balancer (NLB - Layer 4, TCP/UDP), and Gateway Load Balancer.",
      },
      {
        title: "Auto Scaling Groups (ASG)",
        content: "ASG automatically adjusts the number of EC2 instances to match demand. It ensures you have enough capacity to handle load and saves money by removing unused instances.",
      },
    ],
    resources: [
      { title: "ELB Documentation", url: "https://docs.aws.amazon.com/elasticloadbalancing/" },
      { title: "Auto Scaling User Guide", url: "https://docs.aws.amazon.com/autoscaling/" },
    ],
    quiz: [
      {
        id: "q4-1",
        question: "Which Load Balancer operates at Layer 7 (Application Layer)?",
        options: ["Network Load Balancer", "Application Load Balancer", "Classic Load Balancer", "Gateway Load Balancer"],
        correctIndex: 1,
        explanation: "Application Load Balancer (ALB) operates at Layer 7 and is best for HTTP/HTTPS traffic.",
      },
      {
        id: "q4-2",
        question: "What is the main purpose of an Auto Scaling Group?",
        options: ["To backup data", "To ensure correct number of instances run", "To distribute traffic", "To store static files"],
        correctIndex: 1,
        explanation: "ASG ensures that the desired number of instances are running and scales in/out based on demand.",
      },
      {
        id: "q4-3",
        question: "What does a Load Balancer use to check if an instance is available?",
        options: ["Ping", "Health Check", "DNS Query", "SSH Connection"],
        correctIndex: 1,
        explanation: "ELB performs periodic Health Checks to ensure it only routes traffic to healthy instances.",
      },
      {
        id: "q4-4",
        question: "Which Load Balancer is capable of handling millions of requests per second with ultra-low latency?",
        options: ["ALB", "NLB", "CLB", "GLB"],
        correctIndex: 1,
        explanation: "Network Load Balancer (NLB) is designed for high performance and low latency, operating at Layer 4.",
      },
      {
        id: "q4-5",
        question: "What is a Target Group?",
        options: ["A group of IAM users", "A logical grouping of targets for routing traffic", "A collection of S3 buckets", "A set of Auto Scaling policies"],
        correctIndex: 1,
        explanation: "A Target Group tells the Load Balancer where to route traffic (e.g., to specific EC2 instances).",
      },
      {
        id: "q4-6",
        question: "Can an Auto Scaling Group replace an unhealthy instance automatically?",
        options: ["Yes", "No"],
        correctIndex: 0,
        explanation: "Yes, if an instance fails a health check, ASG terminates it and launches a new one.",
      },
      {
        id: "q4-7",
        question: "What is the difference between Launch Configuration and Launch Template?",
        options: ["No difference", "Launch Templates are newer and support versioning", "Launch Configurations are for S3", "Launch Templates are for RDS"],
        correctIndex: 1,
        explanation: "Launch Templates are the modern replacement for Launch Configurations and support features like versioning.",
      },
      {
        id: "q4-8",
        question: "Which scaling policy adjusts capacity based on a specific metric (e.g., maintain 50% CPU)?",
        options: ["Simple Scaling", "Step Scaling", "Target Tracking Scaling", "Scheduled Scaling"],
        correctIndex: 2,
        explanation: "Target Tracking Scaling increases or decreases capacity to keep a metric (like CPU utilization) at a specific target value.",
      },
      {
        id: "q4-9",
        question: "Does ELB work across multiple Regions?",
        options: ["Yes", "No, only across Availability Zones within a Region", "Yes, with Global Accelerator", "No, only single AZ"],
        correctIndex: 1,
        explanation: "ELB distributes traffic across targets within a single Region (can span multiple AZs).",
      },
      {
        id: "q4-10",
        question: "What happens to the IP address of an ALB?",
        options: ["It is static", "It changes constantly", "It is a private IP", "It is managed by DNS name"],
        correctIndex: 3,
        explanation: "Clients access an ALB via its DNS name; the underlying IP addresses can change.",
      },
    ],
  },
  {
    id: 5,
    week: 1,
    title: "S3 Basics + Lifecycle + Encryption",
    description: "Deep dive into Amazon S3, storage classes, and data protection.",
    objectives: [
      "Create S3 buckets and upload objects",
      "Understand Storage Classes (Standard, Glacier, etc.)",
      "Configure Lifecycle Rules and Encryption",
    ],
    concepts: [
      {
        title: "Amazon S3",
        content: "Simple Storage Service (S3) is object storage. Data is stored as Objects in Buckets. It offers 99.999999999% (11 9s) durability.",
      },
      {
        title: "Storage Classes & Lifecycle",
        content: "Classes: Standard (frequent), Intelligent-Tiering (auto), Standard-IA (infrequent), Glacier (archive). Lifecycle rules automate moving objects between classes to save costs.",
      },
    ],
    resources: [
      { title: "S3 User Guide", url: "https://docs.aws.amazon.com/s3/" },
      { title: "S3 Storage Classes", url: "https://aws.amazon.com/s3/storage-classes/" },
    ],
    quiz: [
      {
        id: "q5-1",
        question: "What type of storage is Amazon S3?",
        options: ["Block Storage", "File Storage", "Object Storage", "Tape Storage"],
        correctIndex: 2,
        explanation: "S3 is an Object Storage service.",
      },
      {
        id: "q5-2",
        question: "What is the durability of S3 Standard?",
        options: ["99.9%", "99.99%", "99.999999999% (11 9s)", "100%"],
        correctIndex: 2,
        explanation: "S3 is designed for 99.999999999% (11 9s) of data durability.",
      },
      {
        id: "q5-3",
        question: "Which storage class is best for long-term archival with retrieval times of hours?",
        options: ["S3 Standard", "S3 Standard-IA", "S3 Glacier Flexible Retrieval", "S3 Intelligent-Tiering"],
        correctIndex: 2,
        explanation: "S3 Glacier Flexible Retrieval is low-cost storage for archival where retrieval times of minutes to hours are acceptable.",
      },
      {
        id: "q5-4",
        question: "What is an S3 Lifecycle Policy used for?",
        options: ["To delete buckets", "To automatically transition objects between storage classes", "To encrypt data", "To manage user access"],
        correctIndex: 1,
        explanation: "Lifecycle policies define actions to transition objects to cheaper storage classes or expire them.",
      },
      {
        id: "q5-5",
        question: "Are S3 bucket names global or regional?",
        options: ["Regional (unique per region)", "Global (unique across all AWS accounts)", "Local (unique per account)", "Zone-based"],
        correctIndex: 1,
        explanation: "S3 bucket names must be globally unique across all AWS accounts.",
      },
      {
        id: "q5-6",
        question: "Which encryption method uses keys managed by AWS KMS?",
        options: ["SSE-S3", "SSE-KMS", "SSE-C", "Client-Side Encryption"],
        correctIndex: 1,
        explanation: "SSE-KMS uses AWS Key Management Service (KMS) to manage encryption keys.",
      },
      {
        id: "q5-7",
        question: "What is the maximum size of a single object in S3?",
        options: ["1 GB", "5 GB", "5 TB", "Unlimited"],
        correctIndex: 2,
        explanation: "The maximum size of a single object in S3 is 5 TB.",
      },
      {
        id: "q5-8",
        question: "Can you install an Operating System on S3?",
        options: ["Yes", "No"],
        correctIndex: 1,
        explanation: "No, S3 is object storage, not block storage. You cannot boot an OS from it (use EBS for that).",
      },
      {
        id: "q5-9",
        question: "Which S3 feature allows you to use a single bucket for both frequent and infrequent access patterns automatically?",
        options: ["S3 Standard", "S3 Intelligent-Tiering", "S3 One Zone-IA", "S3 Glacier"],
        correctIndex: 1,
        explanation: "S3 Intelligent-Tiering automatically moves objects between access tiers based on changing access patterns.",
      },
      {
        id: "q5-10",
        question: "How is data protected in S3 Standard?",
        options: ["Stored in 1 AZ", "Stored in 2 AZs", "Stored across minimum 3 AZs", "Stored on tape"],
        correctIndex: 2,
        explanation: "S3 Standard replicates data across a minimum of 3 Availability Zones within a Region.",
      },
    ],
  },
  {
    id: 6,
    week: 1,
    title: "S3 Advanced (Static hosting, Versioning)",
    description: "Host websites and protect data with S3 advanced features.",
    objectives: [
      "Host a static website on S3",
      "Enable Versioning for data protection",
      "Understand Cross-Region Replication",
    ],
    concepts: [
      {
        title: "Static Website Hosting",
        content: "You can host static websites (HTML, CSS, JS) directly from an S3 bucket. It's serverless, cheap, and scales automatically.",
      },
      {
        title: "Versioning & Replication",
        content: "Versioning keeps multiple variants of an object (protects against accidental deletes). Replication (CRR/SRR) copies objects to other buckets for compliance or latency.",
      },
    ],
    resources: [
      { title: "Hosting a Static Website", url: "https://docs.aws.amazon.com/AmazonS3/latest/userguide/WebsiteHosting.html" },
      { title: "S3 Versioning", url: "https://docs.aws.amazon.com/AmazonS3/latest/userguide/Versioning.html" },
    ],
    quiz: [
      {
        id: "q6-1",
        question: "What must you disable to host a public static website on S3?",
        options: ["Versioning", "Block Public Access", "Encryption", "Logging"],
        correctIndex: 1,
        explanation: "You must disable 'Block Public Access' settings to allow public read access to your website files.",
      },
      {
        id: "q6-2",
        question: "What does S3 Versioning protect against?",
        options: ["Unauthorized access", "Accidental deletion and overwrites", "DDoS attacks", "Cost overruns"],
        correctIndex: 1,
        explanation: "Versioning allows you to recover objects from accidental deletion or overwrite.",
      },
      {
        id: "q6-3",
        question: "Can you suspend versioning once enabled?",
        options: ["No, it's permanent", "Yes, you can suspend it", "Yes, but you lose all versions", "Only AWS support can"],
        correctIndex: 1,
        explanation: "You can suspend versioning, but existing versions remain until manually deleted.",
      },
      {
        id: "q6-4",
        question: "What is Cross-Region Replication (CRR)?",
        options: ["Replicating data within an AZ", "Replicating data to a different AWS Region", "Replicating data to your laptop", "Replicating data to EBS"],
        correctIndex: 1,
        explanation: "CRR automatically replicates data to a bucket in a different AWS Region.",
      },
      {
        id: "q6-5",
        question: "What is required to enable Replication?",
        options: ["MFA Delete", "Versioning enabled on both source and destination buckets", "Public access", "Encryption"],
        correctIndex: 1,
        explanation: "Versioning must be enabled on both the source and destination buckets for replication to work.",
      },
      {
        id: "q6-6",
        question: "What is S3 Object Lock?",
        options: ["Encrypts the object", "Prevents object deletion for a retention period (WORM)", "Locks the bucket from access", "Hides the object"],
        correctIndex: 1,
        explanation: "Object Lock enforces a Write Once, Read Many (WORM) model, preventing deletion/overwrite for a fixed period.",
      },
      {
        id: "q6-7",
        question: "Which S3 feature speeds up content transfers over long distances?",
        options: ["S3 Select", "S3 Transfer Acceleration", "S3 Batch Operations", "S3 Inventory"],
        correctIndex: 1,
        explanation: "S3 Transfer Acceleration uses CloudFront Edge Locations to accelerate uploads/downloads.",
      },
      {
        id: "q6-8",
        question: "Can S3 host dynamic websites (PHP, Node.js)?",
        options: ["Yes", "No, only static content", "Yes, with a plugin", "Yes, on Glacier"],
        correctIndex: 1,
        explanation: "No, S3 only hosts static content (HTML, CSS, JS, images). For dynamic apps, use EC2, Lambda, etc.",
      },
      {
        id: "q6-9",
        question: "What is the URL format for an S3 static website?",
        options: ["http://bucket-name.s3-website-region.amazonaws.com", "http://s3.amazonaws.com/bucket-name", "http://website.s3.com", "http://aws.s3.website"],
        correctIndex: 0,
        explanation: "The typical format is http://bucket-name.s3-website-region.amazonaws.com.",
      },
      {
        id: "q6-10",
        question: "What is MFA Delete?",
        options: ["Requires MFA to view objects", "Requires MFA to delete object versions", "Requires MFA to create buckets", "Requires MFA to log in"],
        correctIndex: 1,
        explanation: "MFA Delete requires multi-factor authentication to delete object versions or change the versioning state.",
      },
    ],
  },
  {
    id: 7,
    week: 1,
    title: "Revision + 20 MCQs",
    description: "Review Week 1 concepts: Cloud Basics, IAM, EC2, and S3.",
    objectives: [
      "Review key concepts from Week 1",
      "Test your knowledge with 20 MCQs",
      "Identify weak areas for review",
    ],
    concepts: [
      {
        title: "Week 1 Summary",
        content: "We covered Cloud Fundamentals, Global Infrastructure, IAM Security, EC2 Compute, and S3 Storage. These are the building blocks of AWS.",
      },
    ],
    resources: [
      { title: "AWS Well-Architected Framework", url: "https://aws.amazon.com/architecture/well-architected/" },
    ],
    quiz: [
      {
        id: "q7-1",
        question: "Which service is used for Identity and Access Management?",
        options: ["EC2", "S3", "IAM", "VPC"],
        correctIndex: 2,
        explanation: "IAM is the service for managing access to AWS resources.",
      },
      {
        id: "q7-2",
        question: "What is the difference between an IAM User and an IAM Role?",
        options: ["Users are for people, Roles are for services/temporary access", "Users are temporary, Roles are permanent", "Roles have passwords, Users do not", "No difference"],
        correctIndex: 0,
        explanation: "Users have long-term credentials; Roles provide temporary security credentials.",
      },
      {
        id: "q7-3",
        question: "Which S3 storage class is the most expensive?",
        options: ["S3 Standard", "S3 Standard-IA", "S3 Glacier", "S3 One Zone-IA"],
        correctIndex: 0,
        explanation: "S3 Standard is the most expensive as it offers instant access and highest redundancy.",
      },
      {
        id: "q7-4",
        question: "What is an AMI used for?",
        options: ["To store files", "To launch EC2 instances", "To manage users", "To configure DNS"],
        correctIndex: 1,
        explanation: "An AMI is a template used to launch EC2 instances.",
      },
      {
        id: "q7-5",
        question: "Which EC2 pricing model is best for steady-state workloads?",
        options: ["On-Demand", "Spot", "Reserved Instances", "Dedicated Hosts"],
        correctIndex: 2,
        explanation: "Reserved Instances offer significant discounts for steady-state usage with a commitment.",
      },
      {
        id: "q7-6",
        question: "What does a Security Group do?",
        options: ["Distributes traffic", "Acts as a virtual firewall for EC2", "Stores passwords", "Monitors costs"],
        correctIndex: 1,
        explanation: "Security Groups control inbound and outbound traffic for instances.",
      },
      {
        id: "q7-7",
        question: "Which service distributes incoming traffic across multiple targets?",
        options: ["Auto Scaling", "Elastic Load Balancing", "Route 53", "CloudFront"],
        correctIndex: 1,
        explanation: "Elastic Load Balancing (ELB) distributes traffic.",
      },
      {
        id: "q7-8",
        question: "What is the durability of S3 Standard?",
        options: ["99.99%", "11 9s", "99.9%", "100%"],
        correctIndex: 1,
        explanation: "11 9s (99.999999999%) durability.",
      },
      {
        id: "q7-9",
        question: "Can S3 be used to host a dynamic database?",
        options: ["Yes", "No"],
        correctIndex: 1,
        explanation: "No, S3 is for object storage, not for running databases.",
      },
      {
        id: "q7-10",
        question: "What is the purpose of an Edge Location?",
        options: ["To run EC2", "To cache content for CloudFront", "To store Glacier archives", "To manage billing"],
        correctIndex: 1,
        explanation: "Edge Locations cache content to reduce latency for users.",
      },
      {
        id: "q7-11",
        question: "Which IAM policy allows you to view billing information?",
        options: ["AdministratorAccess", "Billing", "ViewBilling", "It depends on the policy attached"],
        correctIndex: 3,
        explanation: "You must attach a policy with billing permissions (e.g., Billing job function) to a user/role.",
      },
      {
        id: "q7-12",
        question: "What is the maximum execution time for a Lambda function (Default)?",
        options: ["5 min", "15 min", "1 hour", "No limit"],
        correctIndex: 1,
        explanation: "The maximum execution time for a Lambda function is 15 minutes.",
      },
      {
        id: "q7-13",
        question: "Which EBS volume type is SSD-based?",
        options: ["gp2/gp3", "st1", "sc1", "Magnetic"],
        correctIndex: 0,
        explanation: "General Purpose (gp2/gp3) and Provisioned IOPS are SSD-based.",
      },
      {
        id: "q7-14",
        question: "What is the difference between a Region and an Availability Zone?",
        options: ["Regions are inside AZs", "AZs are inside Regions", "They are the same", "Regions are virtual"],
        correctIndex: 1,
        explanation: "Regions contain multiple Availability Zones.",
      },
      {
        id: "q7-15",
        question: "Which service is used to audit API calls in your account?",
        options: ["CloudWatch", "CloudTrail", "Config", "Inspector"],
        correctIndex: 1,
        explanation: "CloudTrail records API calls for your account.",
      },
      {
        id: "q7-16",
        question: "What is the shared responsibility model?",
        options: ["AWS manages everything", "Customer manages everything", "Security is shared between AWS and Customer", "Third party manages security"],
        correctIndex: 2,
        explanation: "AWS manages security OF the cloud; Customer manages security IN the cloud.",
      },
      {
        id: "q7-17",
        question: "Which S3 feature protects against accidental deletion?",
        options: ["Encryption", "Versioning", "Tags", "Metadata"],
        correctIndex: 1,
        explanation: "Versioning allows recovery of deleted objects.",
      },
      {
        id: "q7-18",
        question: "What is the default behavior of a Security Group?",
        options: ["Allow all inbound", "Deny all inbound", "Allow SSH only", "Allow HTTP only"],
        correctIndex: 1,
        explanation: "Security Groups deny all inbound traffic by default until you add rules.",
      },
      {
        id: "q7-19",
        question: "Can you resize an EC2 instance type?",
        options: ["No", "Yes, by stopping and changing type", "Yes, while running", "Only for T series"],
        correctIndex: 1,
        explanation: "You can change the instance type by stopping the instance, changing the setting, and starting it again.",
      },
      {
        id: "q7-20",
        question: "What is the format of an IAM Policy?",
        options: ["JSON", "XML", "YAML", "CSV"],
        correctIndex: 0,
        explanation: "IAM Policies are written in JSON.",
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
  { id: 1, title: "Week 1: AWS Basics + Core Compute", days: [1, 2, 3, 4, 5, 6, 7] },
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
