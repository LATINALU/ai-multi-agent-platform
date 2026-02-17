import InputNode from './InputNode'
import OutputNode from './OutputNode'
import AgentNode from './AgentNode'
import LogicNode from './LogicNode'
import DataNode from './DataNode'
import IntegrationNode from './IntegrationNode'

export const nodeTypes = {
  input: InputNode,
  output: OutputNode,
  llm_agent: AgentNode,
  rag_agent: AgentNode,
  coding_agent: AgentNode,
  research_agent: AgentNode,
  data_analysis_agent: AgentNode,
  validation_agent: AgentNode,
  router: LogicNode,
  loop: LogicNode,
  merge: LogicNode,
  split: LogicNode,
  transform: DataNode,
  filter: DataNode,
  aggregate: DataNode,
  cache: DataNode,
  api: IntegrationNode,
  database: IntegrationNode,
  file: IntegrationNode,
  web_scraper: IntegrationNode,
}
