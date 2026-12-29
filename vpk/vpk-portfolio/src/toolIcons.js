import { FaAws } from "react-icons/fa6";
import {
  SiAmazondynamodb,
  SiApacheairflow,
  SiApachekafka,
  SiCucumber,
  SiDocker,
  SiDynatrace,
  SiFlask,
  SiGrafana,
  SiGraphql,
  SiJavascript,
  SiJenkins,
  SiJunit5,
  SiKubernetes,
  SiNumpy,
  SiPostgresql,
  SiPython,
  SiReact,
  SiScikitlearn,
  SiSplunk,
  SiSpring,
  SiTerraform,
  SiTypescript,
} from "react-icons/si";
import langgraph from "./langgraph.png";
import sparql from "./sparql.png";

// The logo beside each tool. The names match the "tools" lists in content.js.
// A logo can be an icon or an image file. Image files are used as a stencil, so
// they take on the site's green. A tool that isn't listed here shows without a logo.
const toolIcons = {
  Airflow: SiApacheairflow,
  AWS: FaAws,
  Cucumber: SiCucumber,
  Docker: SiDocker,
  Dynatrace: SiDynatrace,
  DynamoDB: SiAmazondynamodb,
  Flask: SiFlask,
  Grafana: SiGrafana,
  GraphQL: SiGraphql,
  "Java Spring": SiSpring,
  JavaScript: SiJavascript,
  Jenkins: SiJenkins,
  JUnit: SiJunit5,
  Kafka: SiApachekafka,
  Kubernetes: SiKubernetes,
  LangGraph: langgraph,
  NumPy: SiNumpy,
  PostgreSQL: SiPostgresql,
  Python: SiPython,
  React: SiReact,
  "scikit-learn": SiScikitlearn,
  SPARQL: sparql,
  Splunk: SiSplunk,
  Terraform: SiTerraform,
  TypeScript: SiTypescript,
};

export default toolIcons;
