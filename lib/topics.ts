import type { TopicId } from "./types";

export interface Topic {
  id: TopicId;
  name: string;
  short: string;
  blurb: string;
  /** Anchor on the cheat sheet with the matching template(s). */
  sheet: string;
}

export const topics: Topic[] = [
  {
    id: "bfs",
    sheet: "t-bfs",
    name: "Graph reachability & BFS",
    short: "BFS",
    blurb:
      "Decide which edges are usable, then BFS. Height or power rules make two-way roads one-way inside the BFS.",
  },
  {
    id: "dsu",
    sheet: "t-dsu",
    name: "Union-Find & MST",
    short: "DSU / MST",
    blurb:
      "Union-Find for many 'connected?' queries; Kruskal when you must choose edges at minimum cost.",
  },
  {
    id: "dijkstra",
    sheet: "t-dijkstra",
    name: "Dijkstra",
    short: "Dijkstra",
    blurb: "Weighted shortest paths. 'Visit A then B' = two runs that meet at A.",
  },
  {
    id: "dp",
    sheet: "dp",
    name: "Dynamic programming",
    short: "DP",
    blurb: "Write the state in one sentence before coding. Test greedy against a small counter-example.",
  },
  {
    id: "greedy",
    sheet: "greedy",
    name: "Greedy & simulation",
    short: "Greedy",
    blurb: "Start the next piece at the leftmost thing not yet covered, and push it as far right as it goes.",
  },
  {
    id: "search",
    sheet: "t-two-pointers",
    name: "Sorting, two pointers, binary search, counting",
    short: "Sort / search",
    blurb: "Turn O(N²) into O(N log N): sort then sweep, or remember the last position of each value.",
  },
  {
    id: "ds",
    sheet: "stl",
    name: "Heaps, sets & brute force",
    short: "DS / brute",
    blurb: "Small limits mean the double loop is intended. Repeated 'largest' or 'smallest ≥ Y' means a heap or set.",
  },
];

export const topicById = Object.fromEntries(topics.map((t) => [t.id, t])) as Record<TopicId, Topic>;
