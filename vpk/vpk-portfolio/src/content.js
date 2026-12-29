// All the words on the site live here.

// The landing graph. Each area sits on the inner ring and its skills sit on the outer ring.
// angle: degrees around the circle, with -90 at the top.
// opens: where the linkText button goes, as [section, position in that section's list].
export const areas = [
  {
    name: "AI systems",
    linkText: "See my AI work",
    angle: -90,
    text: "I build AI agents and tools that automate manual work and help people find answers faster.",
    skills: ["Vector search", "LangGraph", "GraphRAG", "MCP servers"],
    opens: ["work", 0],
  },
  {
    name: "Backend",
    linkText: "See my backend work",
    angle: -30,
    text: "I design services that give many systems one consistent way to share data.",
    skills: ["Microservices", "Java Spring", "GraphQL", "Kafka"],
    opens: ["work", 0],
  },
  {
    name: "Frontend",
    linkText: "See my frontend work",
    angle: 30,
    text: "I build interfaces in React that make complex tools simpler to use.",
    skills: ["TypeScript", "JavaScript", "React", "Jest"],
    opens: ["work", 1],
  },
  {
    name: "Cloud",
    linkText: "See my cloud work",
    angle: 90,
    text: "Everything I build as a software engineer runs in the cloud, leveraging IaC (Terraform) to manage infrastructure.",
    skills: ["Kubernetes", "Terraform", "Docker", "AWS"],
    opens: ["work", 1],
  },
  {
    name: "DevOps",
    linkText: "See my DevOps work",
    angle: 150,
    text: "I automate releases and routine work, test for failure and monitor live systems.",
    skills: ["Observability", "Chaos testing", "Scripting", "CI/CD"],
    opens: ["work", 1],
  },
  {
    name: "Data",
    linkText: "See my data work",
    angle: 210,
    text: "I design pipelines that collect, clean and prepare data, so the tools built on it can be trusted.",
    skills: ["SQL", "Python", "SPARQL", "Data pipelines"],
    opens: ["work", 0],
  },
];

// The three tabs under the landing. For each entry:
//   name, sub: the line in the list      meta: dates under the title
//   lead: one-sentence summary           points: the overview, as [heading, text]
//   tech: the "Technical detail" view    tools: listed at the end of it
//   links: [icon, label, address]
export const sections = {
  work: {
    label: "Experience",
    items: [
      {
        name: "Software Engineer II",
        sub: "JPMorgan Chase, 2026 to present",
        meta: "JPMorgan Chase, January 2026 to present",
        lead: "I architect AI systems that read documents, make decisions and search millions of records.",
        points: [
          ["Multi-step AI agents.", "Co-architected a LangGraph workflow that reads documents and automates decisions, and built extraction and integration components. It cut customer turnaround from days to seconds."],
          ["GraphRAG data catalog.", "Unified 2.5 million records from 7 sources, searchable through an AI agent. I designed the whole data pipeline on my own."],
          ["Policy knowledge base.", "Architected the pipeline that makes long business policies searchable, cutting lookups from hours to seconds."],
          ["GraphQL read service.", "Brought data from over a dozen fulfillment services together behind a single API."],
          ["Recognition.", "Top 5% of early-career software engineers globally, and fast-tracked for promotion."],
        ],
        tech: [
          ["Agent workflow.", "A multi-step agent graph in LangGraph for document extraction and automated decision-making."],
          ["GraphRAG search.", "A tool-calling agent combines keyword (BM25) and vector (k-NN) search, then re-ranks results with signals from the graph, which is queried with SPARQL."],
          ["RAG pipeline.", "A multi-Lambda ETL pipeline parses and chunks PDFs of 100+ pages, laying the foundation for an agentic platform."],
          ["Infrastructure.", "Everything runs on AWS, with the infrastructure written as code in Terraform."],
          ["API performance.", "Automated Persisted Queries and DataLoader batching eliminate N+1 queries."],
        ],
        tools: ["LangGraph", "GraphQL", "SPARQL", "Python", "Flask", "Java Spring", "AWS", "Terraform", "Docker", "Jenkins", "Splunk", "Dynatrace"],
      },
      {
        name: "Software Engineer I",
        sub: "JPMorgan Chase, 2024 to 2026",
        meta: "JPMorgan Chase, August 2024 to January 2026",
        lead: "I shipped across the full stack, from React interfaces to Terraform infrastructure, for business and engineering teams.",
        points: [
          ["Automation platform.", "Shipped a full-stack platform of configuration and data tools, growing adoption over 1,600% and saving hundreds of engineering hours a year."],
          ["User interfaces.", "Built the front end of internal tools in React, with JavaScript and TypeScript."],
          ["Secure access.", "Developed passwordless login for business users, and controlled emergency access to privileged systems."],
          ["Compliance logic.", "Turned complex regulatory and financial rules into backend services, saving millions in compliance costs."],
          ["Monolith to microservices.", "Moved a legacy system to the cloud, making it more reliable and faster to deploy."],
        ],
        tech: [
          ["Infrastructure.", "Everything ran on AWS, with the infrastructure written as code in Terraform."],
          ["Safe releases.", "CI/CD with Spinnaker and Jenkins, including contract, performance and chaos testing."],
          ["Scripting.", "Scripts that automate configuration and routine manual work across environments."],
          ["Access tooling.", "Break-glass privileged access and passwordless login for a vendor platform."],
          ["Monitoring.", "Real-time performance monitoring in CloudWatch, reducing mean time to resolution."],
        ],
        tools: ["Java Spring", "Python", "JavaScript", "TypeScript", "React", "AWS", "Terraform", "Jenkins", "DynamoDB", "Grafana"],
      },
      {
        name: "Software Engineering Consultant",
        sub: "Out2Win, 2023",
        meta: "Out2Win, September to November 2023",
        lead: "I built the data engine behind an AI startup’s athlete marketing platform.",
        points: [
          ["Automated collection.", "Built pipelines that gather athlete data from the web."],
          ["Social media data.", "Added Instagram and TikTok engagement and follower data to athlete profiles."],
        ],
        tech: [
          ["Pipelines.", "Python on AWS Lambda, using Playwright for web scraping."],
          ["Database design.", "SQL schemas supporting analytics and machine learning."],
        ],
        tools: ["Python", "AWS", "PostgreSQL", "Docker"],
      },
      {
        name: "Software Engineer Intern",
        sub: "JPMorgan Chase, 2023",
        meta: "JPMorgan Chase, June to August 2023",
        lead: "As an intern, I built a real-time service that handles more than 10,000 events a minute.",
        points: [
          ["Real-time processing.", "Decrypts, reads and stores events from multiple data streams as they arrive."],
          ["Pipeline management.", "Built and deployed a service that more than 20 developer teams could use to manage data pipelines."],
        ],
        tech: [
          ["Event service.", "A Java Spring Boot microservice with Kafka consumers."],
          ["Deployment.", "Hosted on Kubernetes and deployed through Jenkins."],
          ["Testing.", "98.2% test coverage with JUnit and Cucumber."],
        ],
        tools: ["Java Spring", "Kafka", "Kubernetes", "Jenkins", "JUnit", "Cucumber"],
      },
      {
        name: "Data Science Intern",
        sub: "Maxar Technologies, 2022",
        meta: "Maxar Technologies, May to August 2022",
        lead: "I built the pipelines and dashboard that put geospatial sales data in front of decision-makers.",
        points: [
          ["Decision support.", "Built an ESRI dashboard on geospatial sales data for sales and intelligence teams."],
          ["Working across teams.", "Translated requests from clients, product managers and sales into technical tasks."],
        ],
        tech: [
          ["Pipelines.", "Automated Python and SQL pipelines in Apache Airflow, from S3 into PostgreSQL."],
          ["Analysis.", "Statistical analysis and visualization to prepare data for modeling."],
        ],
        tools: ["Python", "Airflow", "PostgreSQL", "scikit-learn", "NumPy"],
      },
    ],
  },
  projects: {
    label: "Projects",
    items: [
      {
        name: "CMCI Index",
        sub: "Tracking consumer confidence",
        meta: "January 2023 to June 2024",
        lead: "A quantitative macroeconomic proxy approach to consumer confidence analysis.",
        points: [
          ["Research question.", "What drives consumer confidence, and how can consumer sentiment predict behavior, even during times of extreme economic uncertainty?"],
          ["Techniques.", "Factor model and Kalman filter, GARCH process, Markov chain Monte Carlo analysis, and Stein thinning, in R and MATLAB."],
          ["Findings.", "The Consumer Sentiment Index (CSI) is a pivotal indicator of how people see current and future economic conditions. The CMCI and CSI have a correlation coefficient of 0.65, with an extremely small p-value (3.29 × 10⁻¹²). That is compelling evidence of a meaningful, statistically significant relationship between the two."],
        ],
        links: [
          ["github", "CMCI Index on GitHub", "https://github.com/victoriapuck15/ConsumerSentimentRecessionProject"],
          ["paper", "Read the CMCI paper", "https://drive.google.com/file/d/1ObbHE_9tV2TSpth2O1NMAj43ylXojrQ8/view?usp=sharing"],
          ["slides", "View the CMCI slide deck", "https://www.canva.com/design/DAF5trCSm7Y/fdGgvphPrnB1CkaG5pVPxw/view"],
        ],
      },
      {
        name: "Demand Execution Dashboard",
        sub: "Supply and demand at Maxar",
        meta: "Maxar Technologies, 2022",
        lead: "A supply and demand analysis project for Maxar Intelligence.",
        points: [
          ["Research question.", "How can data visualization optimize supply and demand tracking in real time?"],
          ["Techniques.", "PyMC, scikit-learn, NumPy, Seaborn and matplotlib."],
          ["Outcomes.", "A comprehensive dashboard that supports the sales team in seeking contracts, building prospects and improving customer expectations by leveraging global supply and demand data."],
        ],
        links: [
          ["folder", "Demand dashboard files", "https://drive.google.com/drive/folders/1YgmUqo43jz-3qp-Q8TT3UiiCqzI-7dkl?usp=sharing"],
        ],
      },
      {
        name: "X-READ",
        sub: "Reading chest X-rays",
        meta: "August 2019 to July 2020",
        lead: "A neural network that identifies abnormalities in X-ray scans.",
        points: [
          ["Objective.", "To aid Americans seeking health care amidst the rural health crisis by automating the diagnosis of common cardiothoracic illnesses, with an accuracy comparable to that of a physician."],
          ["Techniques.", "Python, TensorFlow, Keras and Java."],
          ["Outcomes.", "The convolutional neural network classified the illness in an X-ray in seconds, with an accuracy of 65 to 75% on average. It was most accurate on X-rays with a visible mass, at 91%."],
        ],
        links: [
          ["github", "X-READ on GitHub", "https://github.com/victoriapuck15/X-READ"],
          ["poster", "View the X-READ poster", "https://drive.google.com/file/d/1ZavHCWvJKOxp-zUN3faMHfiI_-sx0IpG/view?usp=sharing"],
        ],
      },
      {
        name: "Digital Healthcare Accessibility",
        sub: "Studying hospital websites",
        meta: "November 2020 to May 2022",
        lead: "Web scraping used to analyze how accessible digital healthcare is.",
        points: [
          ["Overview.", "As healthcare moves online, users with disabilities such as blindness or being hard of hearing can be limited in, or shut out of, their access to it. To foster change and make healthcare accessible to all, this project set out to understand the current level of accessibility and what is missing."],
          ["Techniques.", "Python, BeautifulSoup, Pandas and Tableau, on data from 10,000 US hospital websites."],
          ["Outcomes.", "The research highlighted key, recurring pain points for users with disabilities."],
        ],
        links: [
          ["github", "Healthcare accessibility on GitHub", "https://github.com/victoriapuck15/Webscraping"],
        ],
      },
      {
        name: "Spot-Suggest",
        sub: "Recommending songs",
        meta: "April to August 2021",
        lead: "Machine learning that recommends songs based on a user’s listening history.",
        points: [
          ["Objective.", "To suggest music from a user’s playlist using musical metrics such as key, valence and tempo. It returns the 40 songs that are mathematically closest to the given playlist."],
          ["Techniques.", "Python, NumPy, Pandas, scikit-learn, matplotlib and spotipy."],
          ["Methodology.", "The data comes from the Spotify API. Songs are turned into vectors and compared with cosine similarity, the normalized dot product of the two."],
        ],
        links: [
          ["github", "Spot-Suggest on GitHub", "https://github.com/victoriapuck15/Spot-Suggest"],
        ],
      },
    ],
  },
  more: {
    label: "Credentials",
    items: [
      {
        name: "Penn State University",
        sub: "B.S., 2020 to 2024",
        meta: "August 2020 to May 2024",
        lead: "Bachelor of Science in Computational Data Science.",
        points: [
          ["Minors.", "Mathematics, and Engineering Leadership Development."],
        ],
        links: [
          ["award", "Engineering Leadership Development badge", "https://www.credly.com/badges/66f715b7-27e0-42fc-ae41-38fe2b6b8ce9/public_url"],
        ],
      },
      {
        name: "AWS Cloud Practitioner",
        sub: "Certification",
        meta: "Amazon Web Services",
        lead: "AWS Certified Cloud Practitioner.",
        points: [],
        links: [
          ["award", "AWS certification badge", "https://www.credly.com/badges/51f1f8c6-687c-4fcc-8ed9-3bbcb8b2f3a5/public_url"],
        ],
      },
      {
        name: "ASA DataFest",
        sub: "Best Use of External Data",
        meta: "Penn State",
        lead: "Won Best Use of External Data.",
        points: [],
        links: [
          ["web", "DataFest event page", "https://datafest.psu.edu/previous/_2023/"],
        ],
      },
      {
        name: "NCWIT",
        sub: "National Honorable Mention",
        meta: "Award for Aspirations in Computing",
        lead: "National Honorable Mention.",
        points: [],
        links: [
          ["web", "NCWIT award recipients", "https://www.aspirations.org/news/2019-award-for-aic-national-award-recipients"],
        ],
      },
    ],
  },
};
