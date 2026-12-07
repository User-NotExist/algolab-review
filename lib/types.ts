export type TopicId = "bfs" | "dsu" | "dijkstra" | "dp" | "greedy" | "search" | "ds";

export interface Sample {
  input: string;
  output: string;
}

export interface Problem {
  id: string;
  title: string;
  topic: TopicId;
  limits: string;
  statement: string;
  keyIdeas: string[];
  pitfalls: string[];
  complexity: string;
  samples: Sample[];
  code: string;
}
