import type { Problem } from "./types";

// Generated from the scraped task PDFs and the tested C++ solutions.
export const problems: Problem[] = [
  {
    "id": "fin65_tunnel",
    "title": "Tunnels",
    "topic": "bfs",
    "limits": "1 s, 256 MB",
    "statement": "N ≤ 3000 intersections and M ≤ 30000 two-way tunnels (A, B, H). A car of height C may use a tunnel only if C ≤ H, and every tunnel costs 1 baht. Given S, T and C, print the lowest fee from S to T, or -1 if it is impossible.",
    "keyIdeas": [
      "BFS from S using only tunnels with H ≥ C; the BFS distance to T is the fee."
    ],
    "pitfalls": [],
    "complexity": "O(N + M)",
    "samples": [
      {
        "input": "5 7\n1 2 15\n3 2 3\n4 2 18\n3 4 30\n3 5 13\n4 1 8\n4 5 7\n1 5 7\n",
        "output": "2\n"
      },
      {
        "input": "5 7\n1 2 15\n3 2 3\n4 2 18\n3 4 30\n3 5 13\n4 1 8\n4 5 7\n1 5 10\n",
        "output": "4\n"
      },
      {
        "input": "5 7\n1 2 15\n3 2 3\n4 2 18\n3 4 30\n3 5 13\n4 1 8\n4 5 7\n1 5 15\n",
        "output": "-1\n"
      }
    ],
    "code": "// =====================================================================\n//  fin65_tunnel — Tunnels\n// ---------------------------------------------------------------------\n//  Problem:\n//    N <= 3000 intersections, M <= 30000 two-way tunnels (A, B, H).\n//    A car of height C may use a tunnel only if C <= H; each tunnel costs\n//    1 baht. Print the cheapest fee from S to T, or -1.\n//\n//  Idea:\n//    Unweighted shortest path = BFS, using only tunnels with H >= C.\n//\n//  Complexity: O(N + M)\n// =====================================================================\n#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    int n, m;\n    cin >> n >> m;\n\n    // adj[u] = list of (neighbour, tunnel height)\n    vector<vector<pair<int, int>>> adj(n + 1);\n    for (int i = 0; i < m; i++) {\n        int a, b, h;\n        cin >> a >> b >> h;\n        adj[a].push_back({b, h});\n        adj[b].push_back({a, h});\n    }\n\n    int start, target, carHeight;\n    cin >> start >> target >> carHeight;\n\n    vector<int> dist(n + 1, -1);\n    queue<int> q;\n    dist[start] = 0;\n    q.push(start);\n\n    while (!q.empty()) {\n        int u = q.front();\n        q.pop();\n        for (auto [v, h] : adj[u]) {\n            if (h >= carHeight && dist[v] == -1) {\n                dist[v] = dist[u] + 1;\n                q.push(v);\n            }\n        }\n    }\n\n    cout << dist[target] << \"\\n\";\n}\n"
  },
  {
    "id": "fin59_sky",
    "title": "Over the cloud",
    "topic": "bfs",
    "limits": "1 s, 256 MB",
    "statement": "N ≤ 1e5 rooms with heights Hi and M ≤ 2e5 tunnels. You may walk A → B only if H[B] ≤ H[A] + L (going down is always fine). Input: N M L S T, the heights, then the tunnels. Print the minimum number of tunnels from S to T, or -1.",
    "keyIdeas": [
      "The rule depends on the direction of travel, so test it inside the BFS loop for each step u → v, not when reading edges."
    ],
    "pitfalls": [
      "Heights reach 1e9, so H[A] + L needs long long."
    ],
    "complexity": "O(N + M)",
    "samples": [
      {
        "input": "4 4 10 1 4\n10\n15\n20\n25\n1 4\n2 1\n3 2\n3 4\n",
        "output": "3\n"
      },
      {
        "input": "4 4 15 1 4\n10\n15\n20\n25\n1 4\n2 1\n3 2\n3 4\n",
        "output": "1\n"
      },
      {
        "input": "4 4 5 1 4\n10\n15\n20\n26\n1 4\n2 1\n3 2\n3 4\n",
        "output": "-1\n"
      }
    ],
    "code": "// =====================================================================\n//  fin59_sky — Over the cloud\n// ---------------------------------------------------------------------\n//  Problem:\n//    N <= 1e5 rooms with heights H[i], M <= 2e5 two-way tunnels.\n//    You may walk A -> B only if H[B] <= H[A] + L (going down is free).\n//    Print the minimum number of tunnels from S to T, or -1.\n//\n//  Idea:\n//    Plain BFS, but the rule depends on the DIRECTION of travel, so check\n//    it inside the BFS loop for each step u -> v (not when reading edges).\n//\n//  Pitfall: heights reach 1e9, so H[u] + L needs long long.\n//\n//  Complexity: O(N + M)\n// =====================================================================\n#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    int n, m, start, target;\n    long long maxClimb;\n    cin >> n >> m >> maxClimb >> start >> target;\n\n    vector<long long> height(n + 1);\n    for (int i = 1; i <= n; i++)\n        cin >> height[i];\n\n    vector<vector<int>> adj(n + 1);\n    for (int i = 0; i < m; i++) {\n        int a, b;\n        cin >> a >> b;\n        adj[a].push_back(b);\n        adj[b].push_back(a);\n    }\n\n    // BFS: dist = -1 means \"not visited yet\"\n    vector<int> dist(n + 1, -1);\n    queue<int> q;\n    dist[start] = 0;\n    q.push(start);\n\n    while (!q.empty()) {\n        int u = q.front();\n        q.pop();\n        for (int v : adj[u]) {\n            bool canWalk = height[v] <= height[u] + maxClimb;\n            if (dist[v] == -1 && canWalk) {\n                dist[v] = dist[u] + 1;\n                q.push(v);\n            }\n        }\n    }\n\n    cout << dist[target] << \"\\n\";\n}\n"
  },
  {
    "id": "fin64_buses",
    "title": "Buses",
    "topic": "bfs",
    "limits": "1 s, 256 MB",
    "statement": "N ≤ 3000 stations with heights, M ≤ 30000 two-way routes, Q ≤ 10 questions (S, T, P). A bus with power P can go i → j only if Hj − Hi ≤ P. Answer yes or no for each question.",
    "keyIdeas": [
      "Q is tiny, so run one directed BFS per question."
    ],
    "pitfalls": [],
    "complexity": "O(Q (N + M))",
    "samples": [
      {
        "input": "5 7 4\n20 1 3 7 13\n1 2\n2 4\n4 1\n3 2\n3 4\n3 5\n4 5\n1 5 6\n1 5 5\n2 1 14\n2 1 10\n",
        "output": "yes\nno\nyes\nno\n"
      }
    ],
    "code": "// =====================================================================\n//  fin64_buses — Buses\n// ---------------------------------------------------------------------\n//  Problem:\n//    N <= 3000 stations with heights, M <= 30000 two-way routes,\n//    Q <= 10 questions (S, T, P). A bus of power P can go i -> j only if\n//    H[j] - H[i] <= P. Answer yes / no for each question.\n//\n//  Idea:\n//    Q is tiny: run one BFS per question, checking the rule for each\n//    directed step u -> v.\n//\n//  Complexity: O(Q * (N + M))\n// =====================================================================\n#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    int n, m, questions;\n    cin >> n >> m >> questions;\n\n    vector<int> height(n + 1);\n    for (int i = 1; i <= n; i++) cin >> height[i];\n\n    vector<vector<int>> adj(n + 1);\n    for (int i = 0; i < m; i++) {\n        int a, b;\n        cin >> a >> b;\n        adj[a].push_back(b);\n        adj[b].push_back(a);\n    }\n\n    while (questions--) {\n        int start, target, power;\n        cin >> start >> target >> power;\n\n        vector<bool> visited(n + 1, false);\n        queue<int> q;\n        visited[start] = true;\n        q.push(start);\n\n        while (!q.empty()) {\n            int u = q.front();\n            q.pop();\n            for (int v : adj[u]) {\n                bool canClimb = height[v] - height[u] <= power;\n                if (!visited[v] && canClimb) {\n                    visited[v] = true;\n                    q.push(v);\n                }\n            }\n        }\n\n        cout << (visited[target] ? \"yes\" : \"no\") << \"\\n\";\n    }\n}\n"
  },
  {
    "id": "fin64_trains",
    "title": "Trains",
    "topic": "bfs",
    "limits": "1 s, 256 MB",
    "statement": "N ≤ 3000 stations, M ≤ 30000 routes (A, B, C) that need a ticket level of at least C. Q ≤ 10 passengers, each given as L S T (level first). Answer yes or no for each passenger.",
    "keyIdeas": [
      "BFS per passenger over routes with C ≤ L."
    ],
    "pitfalls": [
      "The query order is L S T, not S T L."
    ],
    "complexity": "O(Q (N + M))",
    "samples": [
      {
        "input": "5 7 4\n1 2 20\n1 4 1\n2 4 7\n2 3 3\n3 4 9\n5 3 2\n5 4 10\n10 2 1\n5 4 5\n3 2 5\n6 3 1\n",
        "output": "yes\nno\nyes\nno\n"
      }
    ],
    "code": "// =====================================================================\n//  fin64_trains — Trains\n// ---------------------------------------------------------------------\n//  Problem:\n//    N <= 3000 stations, M <= 30000 routes (A, B, C); a route needs a\n//    ticket level of at least C. Q <= 10 passengers, each given as\n//    \"L S T\" (level FIRST!). Answer yes / no for each passenger.\n//\n//  Idea:\n//    One BFS per passenger, using only routes with C <= L.\n//\n//  Complexity: O(Q * (N + M))\n// =====================================================================\n#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    int n, m, passengers;\n    cin >> n >> m >> passengers;\n\n    // adj[u] = list of (neighbour, required level)\n    vector<vector<pair<int, int>>> adj(n + 1);\n    for (int i = 0; i < m; i++) {\n        int a, b, need;\n        cin >> a >> b >> need;\n        adj[a].push_back({b, need});\n        adj[b].push_back({a, need});\n    }\n\n    while (passengers--) {\n        int level, start, target;\n        cin >> level >> start >> target;   // careful: level comes first\n\n        vector<bool> visited(n + 1, false);\n        queue<int> q;\n        visited[start] = true;\n        q.push(start);\n\n        while (!q.empty()) {\n            int u = q.front();\n            q.pop();\n            for (auto [v, need] : adj[u]) {\n                if (!visited[v] && need <= level) {\n                    visited[v] = true;\n                    q.push(v);\n                }\n            }\n        }\n\n        cout << (visited[target] ? \"yes\" : \"no\") << \"\\n\";\n    }\n}\n"
  },
  {
    "id": "fin_tour",
    "title": "Tour buses",
    "topic": "bfs",
    "limits": "1 s, 128 MB",
    "statement": "N ≤ 100 cities, M ≤ 1000 roads (C, D, H): a bus of height at most H may use the road. K ≤ 100 questions X Y Z: can a bus of height Z travel from X to Y?",
    "keyIdeas": [
      "The same pattern as Trains with the inequality flipped: use roads with H ≥ Z."
    ],
    "pitfalls": [],
    "complexity": "O(K (N + M))",
    "samples": [
      {
        "input": "4 4 8\n1 2 10\n2 3 15\n1 3 20\n3 4 17\n1 4 10\n3 1 10\n1 2 12\n4 2 16\n4 1 16\n3 1 20\n1 4 20\n4 2 20\n",
        "output": "yes\nyes\nyes\nno\nyes\nyes\nno\nno\n"
      }
    ],
    "code": "// =====================================================================\n//  fin_tour — Tour buses\n// ---------------------------------------------------------------------\n//  Problem:\n//    N <= 100 cities, M <= 1000 roads (C, D, H): a bus of height at most\n//    H may use the road. K <= 100 questions (X, Y, Z): can a bus of height\n//    Z travel from X to Y?\n//\n//  Idea:\n//    Everything is small: one BFS per question using roads with H >= Z.\n//\n//  Complexity: O(K * (N + M))\n// =====================================================================\n#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    int n, m, k;\n    cin >> n >> m >> k;\n\n    // adj[u] = list of (neighbour, max bus height)\n    vector<vector<pair<int, int>>> adj(n + 1);\n    for (int i = 0; i < m; i++) {\n        int c, d, h;\n        cin >> c >> d >> h;\n        adj[c].push_back({d, h});\n        adj[d].push_back({c, h});\n    }\n\n    while (k--) {\n        int start, target, busHeight;\n        cin >> start >> target >> busHeight;\n\n        vector<bool> visited(n + 1, false);\n        queue<int> q;\n        visited[start] = true;\n        q.push(start);\n\n        while (!q.empty()) {\n            int u = q.front();\n            q.pop();\n            for (auto [v, h] : adj[u]) {\n                if (h >= busHeight && !visited[v]) {\n                    visited[v] = true;\n                    q.push(v);\n                }\n            }\n        }\n\n        cout << (visited[target] ? \"yes\" : \"no\") << \"\\n\";\n    }\n}\n"
  },
  {
    "id": "fin62_delivery",
    "title": "Delivery Hub",
    "topic": "bfs",
    "limits": "1 s, 256 MB",
    "statement": "N ≤ 1e5 hubs, M ≤ 2e5 roads (A, B, C), each taking 1 unit of time; C = 1 is concrete, 0 is dirt. K ≤ 10 hubs are warehouses. The last line is T H: deliver to T; if H = 1 the product is heavy and may only travel on concrete roads. Print the minimum time, or -1.",
    "keyIdeas": [
      "Multi-source BFS: push every warehouse into the queue at distance 0.",
      "For heavy products, skip dirt roads."
    ],
    "pitfalls": [],
    "complexity": "O(N + M)",
    "samples": [
      {
        "input": "7 7 2\n1 6 0\n6 5 0\n2 1 1\n2 4 1\n4 5 1\n1 3 0\n7 3 0\n1 3\n5 0\n",
        "output": "2\n"
      },
      {
        "input": "7 7 2\n1 6 0\n6 5 0\n2 1 1\n2 4 1\n4 5 1\n1 3 0\n7 3 0\n1 3\n5 1\n",
        "output": "3\n"
      },
      {
        "input": "7 7 2\n1 6 0\n6 5 0\n2 1 1\n2 4 1\n4 5 1\n1 3 0\n7 3 0\n1 3\n7 1\n",
        "output": "-1\n"
      }
    ],
    "code": "// =====================================================================\n//  fin62_delivery — Delivery Hub\n// ---------------------------------------------------------------------\n//  Problem:\n//    N <= 1e5 hubs, M <= 2e5 roads (A, B, C), each takes 1 time unit.\n//    C = 1 means concrete, C = 0 means dirt. K <= 10 hubs are warehouses.\n//    Last line \"T H\": deliver to T; if H = 1 the product is heavy and may\n//    only use concrete roads. Print the minimum time, or -1.\n//\n//  Idea:\n//    Multi-source BFS: start the BFS from ALL warehouses at once\n//    (all at distance 0). If heavy, skip dirt roads.\n//\n//  Complexity: O(N + M)\n// =====================================================================\n#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    int n, m, k;\n    cin >> n >> m >> k;\n\n    // adj[u] = list of (neighbour, isConcrete)\n    vector<vector<pair<int, int>>> adj(n + 1);\n    for (int i = 0; i < m; i++) {\n        int a, b, concrete;\n        cin >> a >> b >> concrete;\n        adj[a].push_back({b, concrete});\n        adj[b].push_back({a, concrete});\n    }\n\n    // Every warehouse is a BFS source with distance 0\n    vector<int> dist(n + 1, -1);\n    queue<int> q;\n    for (int i = 0; i < k; i++) {\n        int w;\n        cin >> w;\n        if (dist[w] == -1) {\n            dist[w] = 0;\n            q.push(w);\n        }\n    }\n\n    int target, heavy;\n    cin >> target >> heavy;\n\n    while (!q.empty()) {\n        int u = q.front();\n        q.pop();\n        for (auto [v, concrete] : adj[u]) {\n            bool allowed = (heavy == 0 || concrete == 1);\n            if (dist[v] == -1 && allowed) {\n                dist[v] = dist[u] + 1;\n                q.push(v);\n            }\n        }\n    }\n\n    cout << dist[target] << \"\\n\";\n}\n"
  },
  {
    "id": "fin63_connect",
    "title": "Connecting words",
    "topic": "bfs",
    "limits": "1 s, 256 MB",
    "statement": "N ≤ 1000 uppercase words of length L ≤ 10 and T ≤ 10 questions. Word w2 follows w1 if the first L−1 letters of w2 equal the last L−1 letters of w1. For each question (w1, w2), can a chain of words go from w1 to w2?",
    "keyIdeas": [
      "Build a directed graph in O(N² L), then BFS per question."
    ],
    "pitfalls": [],
    "complexity": "O(N² L)",
    "samples": [
      {
        "input": "5 10 4\nLOFFI\nHELLO\nLLOFF\nOFFIC\nELLOF\nGOODE\nFOODE\nOODEN\nGARDE\nARDEN\nHELLO OFFIC\nGOODE FOODE\nFOODE GARDE\nGARDE ARDEN\n",
        "output": "yes\nno\nno\nyes\n"
      }
    ],
    "code": "// =====================================================================\n//  fin63_connect — Connecting words\n// ---------------------------------------------------------------------\n//  Problem:\n//    N <= 1000 uppercase words, all of length L <= 10, and T <= 10\n//    questions. Word w2 may follow w1 if the first L-1 letters of w2\n//    equal the last L-1 letters of w1. For each question (w1, w2):\n//    can a chain of words go from w1 to w2?\n//\n//  Idea:\n//    Build a DIRECTED graph: edge u -> v if suffix(u) == prefix(v).\n//    Then run a BFS from w1 for each question.\n//\n//  Complexity: O(N^2 * L) to build, O(N^2) per BFS\n// =====================================================================\n#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    int len, n, questions;\n    cin >> len >> n >> questions;\n\n    vector<string> word(n);\n    map<string, int> indexOf;\n    for (int i = 0; i < n; i++) {\n        cin >> word[i];\n        indexOf[word[i]] = i;\n    }\n\n    // Edge u -> v when the last (len-1) letters of u == first (len-1) letters of v\n    vector<vector<int>> adj(n);\n    for (int u = 0; u < n; u++) {\n        string suffix = word[u].substr(1);\n        for (int v = 0; v < n; v++)\n            if (u != v && suffix == word[v].substr(0, len - 1))\n                adj[u].push_back(v);\n    }\n\n    while (questions--) {\n        string from, to;\n        cin >> from >> to;\n        int start = indexOf[from], target = indexOf[to];\n\n        // BFS reachability\n        vector<bool> visited(n, false);\n        queue<int> q;\n        visited[start] = true;\n        q.push(start);\n        while (!q.empty()) {\n            int u = q.front();\n            q.pop();\n            for (int v : adj[u]) {\n                if (!visited[v]) {\n                    visited[v] = true;\n                    q.push(v);\n                }\n            }\n        }\n\n        cout << (visited[target] ? \"yes\" : \"no\") << \"\\n\";\n    }\n}\n"
  },
  {
    "id": "fin61_roads",
    "title": "Roads",
    "topic": "dsu",
    "limits": "2 s, 256 MB",
    "statement": "N ≤ 1e5 cities, M ≤ 2e5 roads (X, Y, L) where L is a minimum speed limit. You never drive faster than S. Answer Q ≤ 1e5 questions A B with yes or no.",
    "keyIdeas": [
      "A road is usable iff L ≤ S. Union all usable roads once; each question is then one find()."
    ],
    "pitfalls": [
      "BFS per question is O(Q (N + M)), too slow for Q = 1e5."
    ],
    "complexity": "O((M + Q) α(N))",
    "samples": [
      {
        "input": "5 5 80 3\n1 3 0\n1 2 10\n3 2 150\n3 4 100\n4 5 10\n1 3\n2 4\n5 4\n",
        "output": "yes\nno\nyes\n"
      },
      {
        "input": "5 6 80 3\n1 3 0\n1 2 10\n3 2 150\n3 4 100\n4 5 10\n5 3 40\n1 3\n2 4\n5 4\n",
        "output": "yes\nyes\nyes\n"
      }
    ],
    "code": "// =====================================================================\n//  fin61_roads — Roads\n// ---------------------------------------------------------------------\n//  Problem:\n//    N <= 1e5 cities, M <= 2e5 roads (X, Y, L) where L is the road's\n//    MINIMUM speed. You never drive faster than S. Answer Q <= 1e5\n//    questions \"can I get from A to B?\" with yes / no.\n//\n//  Idea:\n//    A road is usable iff L <= S. The usable roads never change, so union\n//    them all once with DSU (union-find), then each query is two find()s.\n//\n//  Complexity: O((M + Q) * alpha(N))\n// =====================================================================\n#include <bits/stdc++.h>\nusing namespace std;\n\n// ---------- Disjoint Set Union ----------\nvector<int> parent;\n\nint find(int x) {\n    if (parent[x] == x) return x;\n    return parent[x] = find(parent[x]);   // path compression\n}\n// ----------------------------------------\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    int n, m, mySpeed, queries;\n    cin >> n >> m >> mySpeed >> queries;\n\n    parent.resize(n + 1);\n    iota(parent.begin(), parent.end(), 0);   // each city is its own set\n\n    for (int i = 0; i < m; i++) {\n        int x, y, minSpeed;\n        cin >> x >> y >> minSpeed;\n        if (minSpeed <= mySpeed)\n            parent[find(x)] = find(y);       // usable road: merge the two sets\n    }\n\n    while (queries--) {\n        int a, b;\n        cin >> a >> b;\n        cout << (find(a) == find(b) ? \"yes\" : \"no\") << \"\\n\";\n    }\n}\n"
  },
  {
    "id": "fin68_nano",
    "title": "Nano product",
    "topic": "dsu",
    "limits": "1 s, 128 MB",
    "statement": "N ≤ 1e5 elements and M ≤ 2e5 processes; process i joins Ai and Bi at cost Ci. K is 1 or 2. Find the minimum cost so that exactly K components remain. It is always possible.",
    "keyIdeas": [
      "Kruskal: sort by cost and merge, but stop as soon as the number of components equals K.",
      "K = 2 is the MST minus its most expensive edge."
    ],
    "pitfalls": [],
    "complexity": "O(M log M)",
    "samples": [
      {
        "input": "5 7 1\n1 2 1\n2 5 5\n3 4 9\n3 1 3\n2 3 2\n3 5 8\n4 5 4\n",
        "output": "12\n"
      },
      {
        "input": "5 7 2\n1 2 1\n2 5 5\n3 4 9\n3 1 3\n2 3 2\n3 5 8\n4 5 4\n",
        "output": "7\n"
      }
    ],
    "code": "// =====================================================================\n//  fin68_nano — Nano product\n// ---------------------------------------------------------------------\n//  Problem:\n//    N <= 1e5 elements, M <= 2e5 processes; process i joins A[i] and B[i]\n//    at cost C[i]. K is 1 or 2. Find the minimum cost so that exactly K\n//    components remain (always possible).\n//\n//  Idea:\n//    Kruskal: keep adding the cheapest edge that merges two components,\n//    and stop as soon as exactly K components remain.\n//\n//  Complexity: O(M log M)\n// =====================================================================\n#include <bits/stdc++.h>\nusing namespace std;\n\n// ---------- Disjoint Set Union ----------\nvector<int> parent;\n\nint find(int x) {\n    if (parent[x] == x) return x;\n    return parent[x] = find(parent[x]);\n}\n// ----------------------------------------\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    int n, m, k;\n    cin >> n >> m >> k;\n\n    // Each edge stored as {cost, a, b} so sort() orders by cost\n    vector<array<int, 3>> edges(m);\n    for (auto &e : edges)\n        cin >> e[1] >> e[2] >> e[0];\n    sort(edges.begin(), edges.end());\n\n    parent.resize(n + 1);\n    iota(parent.begin(), parent.end(), 0);\n\n    long long cost = 0;\n    int components = n;\n\n    for (auto &e : edges) {\n        if (components == k) break;\n\n        int a = find(e[1]), b = find(e[2]);\n        if (a != b) {\n            parent[a] = b;\n            cost += e[0];\n            components--;\n        }\n    }\n\n    cout << cost << \"\\n\";\n}\n"
  },
  {
    "id": "fin66_natpark",
    "title": "Camp sites",
    "topic": "dsu",
    "limits": "1 s, 256 MB",
    "statement": "N ≤ 1e5 camp sites and M ≤ 2e5 candidate roads (A, B, C). C = −1 means the road cuts through the forest; otherwise C is its cost. Build N−1 roads connecting every site, first minimising forest roads, then the total cost. Print both numbers.",
    "keyIdeas": [
      "Give forest roads weight 'infinity' so Kruskal takes them last; this minimises (forest count, cost) in that order."
    ],
    "pitfalls": [],
    "complexity": "O(M log M)",
    "samples": [
      {
        "input": "4 6\n1 2 1\n2 3 6\n3 4 5\n1 4 9\n1 3 2\n2 4 7\n",
        "output": "0 8\n"
      },
      {
        "input": "7 9\n1 2 10\n1 3 9\n2 4 13\n3 4 2\n3 2 -1\n5 4 -1\n5 7 7\n6 5 -1\n6 7 15\n",
        "output": "1 43\n"
      }
    ],
    "code": "// =====================================================================\n//  fin66_natpark — Camp sites\n// ---------------------------------------------------------------------\n//  Problem:\n//    N <= 1e5 camp sites, M <= 2e5 candidate roads (A, B, C). C = -1 means\n//    the road cuts through the forest; otherwise C is its cost. Build N-1\n//    roads connecting all sites, minimising FIRST the number of forest\n//    roads, THEN the total cost. Print both numbers.\n//\n//  Idea:\n//    Kruskal's MST where forest roads weigh \"infinity\": all normal roads\n//    are tried (cheapest first) before any forest road. This minimises\n//    (#forest, cost) in that order.\n//\n//  Complexity: O(M log M)\n// =====================================================================\n#include <bits/stdc++.h>\nusing namespace std;\n\nconst long long FOREST = (long long)1e18;   // \"infinite\" weight for forest roads\n\n// ---------- Disjoint Set Union ----------\nvector<int> parent;\n\nint find(int x) {\n    if (parent[x] == x) return x;\n    return parent[x] = find(parent[x]);\n}\n// ----------------------------------------\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    int n, m;\n    cin >> n >> m;\n\n    // Each edge stored as {weight, a, b} so sort() orders by weight\n    vector<array<long long, 3>> edges(m);\n    for (auto &e : edges) {\n        long long a, b, c;\n        cin >> a >> b >> c;\n        e = {c < 0 ? FOREST : c, a, b};\n    }\n    sort(edges.begin(), edges.end());\n\n    parent.resize(n + 1);\n    iota(parent.begin(), parent.end(), 0);\n\n    long long forestRoads = 0, totalCost = 0;\n    for (auto &e : edges) {\n        int a = find(e[1]), b = find(e[2]);\n        if (a == b) continue;   // already connected\n        parent[a] = b;\n\n        if (e[0] == FOREST) forestRoads++;\n        else                totalCost += e[0];\n    }\n\n    cout << forestRoads << \" \" << totalCost << \"\\n\";\n}\n"
  },
  {
    "id": "fin67_coffeecookies",
    "title": "Coffee and cookies",
    "topic": "dijkstra",
    "limits": "2 s, 256 MB",
    "statement": "N ≤ 1e5 intersections and M ≤ 2e5 weighted two-way streets. Each intersection has nothing (0), a coffee shop (1) or a cookie shop (2). Home is intersection 1. K = 1: fastest way to any coffee shop. K = 2: fastest way to get coffee and then a cookie.",
    "keyIdeas": [
      "K = 2: d1 = Dijkstra from home; dc = one Dijkstra started from all cookie shops at once. Answer = min over coffee shops c of d1[c] + dc[c]."
    ],
    "pitfalls": [
      "Walking through a cookie shop before getting coffee is allowed but does not count."
    ],
    "complexity": "O(M log N)",
    "samples": [
      {
        "input": "6 9 1\n0 0 1 1 2 2\n1 2 3\n1 3 5\n2 3 10\n2 5 1\n5 3 40\n3 6 15\n5 6 7\n5 4 3\n4 6 12\n",
        "output": "5\n"
      },
      {
        "input": "6 9 2\n0 0 1 1 2 2\n1 2 3\n1 3 5\n2 3 10\n2 5 1\n5 3 40\n3 6 15\n5 6 7\n5 4 3\n4 6 12\n",
        "output": "10\n"
      }
    ],
    "code": "// =====================================================================\n//  fin67_coffeecookies — Coffee and cookies\n// ---------------------------------------------------------------------\n//  Problem:\n//    N <= 1e5 intersections, M <= 2e5 weighted two-way streets. Each\n//    intersection has nothing (0), a coffee shop (1) or a cookie shop (2).\n//    Home is intersection 1.\n//      K = 1: fastest way to reach any coffee shop.\n//      K = 2: fastest way to get coffee and THEN a cookie.\n//\n//  Idea:\n//    K = 1: Dijkstra from home, take min over coffee shops.\n//    K = 2: fromHome   = Dijkstra from home\n//           toCookie   = multi-source Dijkstra from ALL cookie shops\n//                        (graph is undirected, so dist to nearest cookie)\n//           answer     = min over coffee shops c of fromHome[c] + toCookie[c]\n//\n//  Complexity: O(M log N)\n// =====================================================================\n#include <bits/stdc++.h>\nusing namespace std;\n\ntypedef long long ll;\nconst ll INF = LLONG_MAX / 4;\n\nint n, m, k;\nvector<vector<pair<int, int>>> adj;   // adj[u] = list of (v, weight)\n\n// Dijkstra starting from every node in `sources` (all at distance 0)\nvector<ll> dijkstra(const vector<int> &sources) {\n    vector<ll> dist(n + 1, INF);\n    priority_queue<pair<ll, int>, vector<pair<ll, int>>, greater<>> pq;   // min-heap\n\n    for (int s : sources) {\n        dist[s] = 0;\n        pq.push({0, s});\n    }\n\n    while (!pq.empty()) {\n        auto [d, u] = pq.top();\n        pq.pop();\n        if (d > dist[u]) continue;   // outdated entry\n\n        for (auto [v, w] : adj[u]) {\n            if (d + w < dist[v]) {\n                dist[v] = d + w;\n                pq.push({dist[v], v});\n            }\n        }\n    }\n    return dist;\n}\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    cin >> n >> m >> k;\n\n    vector<int> shop(n + 1);   // 0 = nothing, 1 = coffee, 2 = cookie\n    for (int i = 1; i <= n; i++) cin >> shop[i];\n\n    adj.assign(n + 1, {});\n    for (int i = 0; i < m; i++) {\n        int a, b, w;\n        cin >> a >> b >> w;\n        adj[a].push_back({b, w});\n        adj[b].push_back({a, w});\n    }\n\n    vector<ll> fromHome = dijkstra({1});\n    vector<ll> toCookie(n + 1, 0);   // K = 1: no cookie needed, extra cost 0\n\n    if (k == 2) {\n        vector<int> cookieShops;\n        for (int i = 1; i <= n; i++)\n            if (shop[i] == 2) cookieShops.push_back(i);\n        toCookie = dijkstra(cookieShops);\n    }\n\n    ll answer = LLONG_MAX;\n    for (int i = 1; i <= n; i++)\n        if (shop[i] == 1)\n            answer = min(answer, fromHome[i] + toCookie[i]);\n\n    cout << answer << \"\\n\";\n}\n"
  },
  {
    "id": "fin68_secret",
    "title": "Secret",
    "topic": "dp",
    "limits": "1 s, 128 MB",
    "statement": "A string S of length ≤ 500. Find the length of the longest string that appears twice as a subsequence of S, where matching characters of the two copies use different positions.",
    "keyIdeas": [
      "Longest repeated subsequence = LCS(S, S) where S[i] may not match itself (i ≠ j)."
    ],
    "pitfalls": [],
    "complexity": "O(n²)",
    "samples": [
      {
        "input": "khahebelllozowfmokorpr\n",
        "output": "8\n"
      },
      {
        "input": "aeddaedbcb\n",
        "output": "4\n"
      }
    ],
    "code": "// =====================================================================\n//  fin68_secret — Secret\n// ---------------------------------------------------------------------\n//  Problem:\n//    A string S of length <= 500. Find the length of the longest string\n//    that appears TWICE as a subsequence of S, where the two copies never\n//    use the same position for the same character.\n//\n//  Idea (Longest Repeated Subsequence):\n//    It is LCS(S, S), except a character may not be matched with itself,\n//    so require i != j when matching.\n//      dp[i][j] = dp[i-1][j-1] + 1               if S[i] == S[j] and i != j\n//               = max(dp[i-1][j], dp[i][j-1])    otherwise\n//\n//  Complexity: O(n^2)\n// =====================================================================\n#include <bits/stdc++.h>\nusing namespace std;\n\nint dp[505][505];\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    string s;\n    cin >> s;\n    int n = s.size();\n\n    for (int i = 1; i <= n; i++) {\n        for (int j = 1; j <= n; j++) {\n            if (s[i - 1] == s[j - 1] && i != j)\n                dp[i][j] = dp[i - 1][j - 1] + 1;\n            else\n                dp[i][j] = max(dp[i - 1][j], dp[i][j - 1]);\n        }\n    }\n\n    cout << dp[n][n] << \"\\n\";\n}\n"
  },
  {
    "id": "fin_numbers",
    "title": "Amusing Staircase",
    "topic": "dp",
    "limits": "1 s, 32 MB",
    "statement": "N ≤ 1e5 steps with values in [−10000, 10000]. Start on the ground (step 0), climb 1 to 4 steps at a time without going back, and finish past step N. Some steps are mandatory. Maximise the money collected (it may be negative).",
    "keyIdeas": [
      "dp[i] = best total standing on step i; dp[0] = 0.",
      "dp[i] = a[i] + max dp[j] for i−4 ≤ j < i, stopping the scan once you pass a mandatory step.",
      "Finish from any j ≥ N−3 with no mandatory step after j."
    ],
    "pitfalls": [],
    "complexity": "O(N)",
    "samples": [
      {
        "input": "5\n-1 -1 -2 -1 -3\n0 0 0 0 0\n",
        "output": "-1\n"
      },
      {
        "input": "5\n1 2 3 4 5\n0 0 0 0 0\n",
        "output": "15\n"
      },
      {
        "input": "7\n-1 -10 -5 -5 -5 -5 -5\n0 1 0 0 0 0 0\n",
        "output": "-15\n"
      },
      {
        "input": "7\n-1 -10 -5 -5 -5 -5 -5\n1 1 1 1 1 1 1\n",
        "output": "-36\n"
      }
    ],
    "code": "// =====================================================================\n//  fin_numbers — Amusing Staircase\n// ---------------------------------------------------------------------\n//  Problem:\n//    N <= 1e5 steps with values in [-10000, 10000]. Start on the ground\n//    (step 0), climb 1 to 4 steps at a time (never back), and finish past\n//    step N. Some steps are mandatory (must be stepped on).\n//    Maximise the money collected (it may be negative).\n//\n//  Idea:\n//    dp[i] = best money while standing on step i   (dp[0] = 0, the ground)\n//    dp[i] = a[i] + max dp[j]  for i-4 <= j < i,\n//            but we cannot jump OVER a mandatory step, so when walking j\n//            downward from i-1 we stop after the first mandatory step.\n//    Finish: jump from some j in [N-3, N] past step N, again without\n//    skipping a mandatory step.\n//\n//  Complexity: O(N)\n// =====================================================================\n#include <bits/stdc++.h>\nusing namespace std;\n\nconst long long NEG = LLONG_MIN / 4;   // \"unreachable\"\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    int n;\n    cin >> n;\n\n    vector<long long> money(n + 1);\n    vector<int> mandatory(n + 2, 0);\n    for (int i = 1; i <= n; i++) cin >> money[i];\n    for (int i = 1; i <= n; i++) cin >> mandatory[i];\n\n    vector<long long> dp(n + 1, NEG);\n    dp[0] = 0;\n\n    for (int i = 1; i <= n; i++) {\n        for (int j = i - 1; j >= max(0, i - 4); j--) {\n            if (dp[j] > NEG) dp[i] = max(dp[i], dp[j] + money[i]);\n            if (mandatory[j]) break;   // can't jump from before a mandatory step\n        }\n    }\n\n    // Final jump past step N (a jump of up to 4 from step N-3 .. N)\n    long long answer = NEG;\n    for (int j = n; j >= max(0, n - 3); j--) {\n        if (dp[j] > NEG) answer = max(answer, dp[j]);\n        if (mandatory[j]) break;\n    }\n\n    cout << answer << \"\\n\";\n}\n"
  },
  {
    "id": "fin66_rock",
    "title": "Rock Paper Scissors",
    "topic": "dp",
    "limits": "1 s, 256 MB",
    "statement": "K actions (3 ≤ K ≤ 1000): action (i+1) mod K beats action i mod K. A win scores +1, a loss −1, anything else 0. You may not use the same action twice in a row. Given your opponent's N ≤ 1e5 plays, maximise your score.",
    "keyIdeas": [
      "dp over the last action; for 'max over b ≠ a' keep the best value, its action, and the second best."
    ],
    "pitfalls": [],
    "complexity": "O(N K)",
    "samples": [
      {
        "input": "7 3\n1 1 1 1 3 3 3\n",
        "output": "4\n"
      },
      {
        "input": "8 5\n1 2 3 4 4 3 2 1\n",
        "output": "7\n"
      }
    ],
    "code": "// =====================================================================\n//  fin66_rock — Rock Paper Scissors\n// ---------------------------------------------------------------------\n//  Problem:\n//    K actions (3 <= K <= 1000): action (i+1) mod K beats action i mod K.\n//    Win = +1, loss = -1, otherwise 0. You may NOT use the same action\n//    twice in a row. Given the opponent's N <= 1e5 plays, maximise your\n//    score.\n//\n//  Idea:\n//    dp[i][a] = best score after round i if we played a in round i\n//             = score(a, opp[i]) + max over b != a of dp[i-1][b].\n//    \"Max over b != a\" in O(1): keep the best AND second-best value of the\n//    previous round (second-best uses a different action). If a is the\n//    action that gave the best, use the second-best; otherwise the best.\n//\n//  Complexity: O(N * K)   (<= 1e8 simple operations)\n// =====================================================================\n#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    int n, k;\n    cin >> n >> k;\n\n    vector<int> opp(n);\n    for (auto &x : opp) cin >> x;\n\n    // +1 if my action beats theirs, -1 if theirs beats mine, else 0\n    auto score = [&](int mine, int theirs) {\n        if (mine == theirs % k + 1) return 1;\n        if (theirs == mine % k + 1) return -1;\n        return 0;\n    };\n\n    // Previous round: best value, second-best value, and the action giving best.\n    // Before round 1 every action is allowed (bestAction = 0 matches none).\n    long long best = 0, second = 0;\n    int bestAction = 0;\n\n    for (int i = 0; i < n; i++) {\n        long long newBest = LLONG_MIN, newSecond = LLONG_MIN;\n        int newBestAction = -1;\n\n        for (int a = 1; a <= k; a++) {\n            long long prev = (a == bestAction) ? second : best;   // can't repeat action\n            long long value = score(a, opp[i]) + prev;\n\n            if (value > newBest) {\n                newSecond = newBest;\n                newBest = value;\n                newBestAction = a;\n            } else if (value > newSecond) {\n                newSecond = value;\n            }\n        }\n\n        best = newBest;\n        second = newSecond;\n        bestAction = newBestAction;\n    }\n\n    cout << best << \"\\n\";\n}\n"
  },
  {
    "id": "fin67_party",
    "title": "Party",
    "topic": "dp",
    "limits": "1 s, 256 MB",
    "statement": "N ≤ 2000 LEDs; LED i is at (i, Yi) with colour Ci. Choose LEDs left to right with heights all non-decreasing or all non-increasing, and consecutive chosen LEDs of different colours. Maximise the count.",
    "keyIdeas": [
      "O(N²) LIS DP, run once for ≤ and once for ≥, allowing j → i only if Cj ≠ Ci."
    ],
    "pitfalls": [],
    "complexity": "O(N²)",
    "samples": [
      {
        "input": "5\n10 1\n15 2\n6 3\n7 4\n6 5\n",
        "output": "3\n"
      },
      {
        "input": "6\n1 1\n3 2\n2 3\n5 2\n6 2\n8 5\n",
        "output": "4\n"
      }
    ],
    "code": "// =====================================================================\n//  fin67_party — Party\n// ---------------------------------------------------------------------\n//  Problem:\n//    N <= 2000 LEDs; LED i is at (i, Y[i]) with colour C[i]. Choose LEDs\n//    left to right whose heights are all non-decreasing OR all\n//    non-increasing, with consecutive chosen LEDs of different colours.\n//    Maximise the count.\n//\n//  Idea:\n//    O(N^2) LIS-style DP, done twice:\n//      up[i]   = longest non-decreasing chain ending at i\n//      down[i] = longest non-increasing chain ending at i\n//    A transition j -> i is only allowed if C[j] != C[i].\n//\n//  Complexity: O(N^2)\n// =====================================================================\n#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    int n;\n    cin >> n;\n\n    vector<int> y(n), colour(n);\n    for (int i = 0; i < n; i++) cin >> y[i] >> colour[i];\n\n    vector<int> up(n, 1), down(n, 1);\n    int best = 0;\n\n    for (int i = 0; i < n; i++) {\n        for (int j = 0; j < i; j++) {\n            if (colour[j] == colour[i]) continue;   // neighbours must differ in colour\n\n            if (y[j] <= y[i]) up[i]   = max(up[i],   up[j] + 1);\n            if (y[j] >= y[i]) down[i] = max(down[i], down[j] + 1);\n        }\n        best = max({best, up[i], down[i]});\n    }\n\n    cout << best << \"\\n\";\n}\n"
  },
  {
    "id": "fin68_packages",
    "title": "Packages",
    "topic": "dp",
    "limits": "1 s, 128 MB",
    "statement": "N ≤ 10000 bottles and K ≤ 100 package types; type i holds exactly Bi bottles and costs Ci (B1 = 1). Packages are unlimited. Minimise the cost of sending exactly N bottles.",
    "keyIdeas": [
      "Unbounded knapsack: dp[v] = min over i of dp[v − Bi] + Ci."
    ],
    "pitfalls": [
      "Greedy (largest package first) gives 9 instead of 8 on sample 2."
    ],
    "complexity": "O(N K)",
    "samples": [
      {
        "input": "65 3\n1 1\n3 1\n6 1\n",
        "output": "13\n"
      },
      {
        "input": "24 3\n1 1\n6 2\n7 2\n",
        "output": "8\n"
      }
    ],
    "code": "// =====================================================================\n//  fin68_packages — Packages\n// ---------------------------------------------------------------------\n//  Problem:\n//    N <= 10000 bottles and K <= 100 package types; type i holds exactly\n//    B[i] bottles and costs C[i] (B[1] = 1). Unlimited packages.\n//    Minimise the cost of sending EXACTLY N bottles.\n//\n//  Idea (unbounded knapsack, minimise cost):\n//    dp[v] = cheapest way to send exactly v bottles\n//    dp[0] = 0\n//    dp[v] = min over i with B[i] <= v of  dp[v - B[i]] + C[i]\n//\n//  Complexity: O(N * K)\n// =====================================================================\n#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    int n, k;\n    cin >> n >> k;\n\n    vector<int> size(k), cost(k);\n    for (int i = 0; i < k; i++) cin >> size[i] >> cost[i];\n\n    vector<long long> dp(n + 1, LLONG_MAX / 4);\n    dp[0] = 0;\n\n    for (int v = 1; v <= n; v++)\n        for (int i = 0; i < k; i++)\n            if (size[i] <= v)\n                dp[v] = min(dp[v], dp[v - size[i]] + cost[i]);\n\n    cout << dp[n] << \"\\n\";\n}\n"
  },
  {
    "id": "fin_bestprice",
    "title": "Best price",
    "topic": "dp",
    "limits": "1 s, 32 MB",
    "statement": "A W × L land (both ≤ 20) with a price on each unit cell. Find the cheapest rectangle with area at least A, or -1.",
    "keyIdeas": [
      "2D prefix sums give any rectangle sum in O(1); try all 20⁴ = 160,000 rectangles."
    ],
    "pitfalls": [],
    "complexity": "O(W² L²)",
    "samples": [
      {
        "input": "4 6 8\n10 50 3 10 40 30\n40 1 1 5 30 200\n50 1 5 1 100 50\n100 5 1 1 95 40\n",
        "output": "21\n"
      }
    ],
    "code": "// =====================================================================\n//  fin_bestprice — Best price\n// ---------------------------------------------------------------------\n//  Problem:\n//    A W x L piece of land (both <= 20) with a price on each unit cell.\n//    Find the cheapest rectangle with area at least A, or -1.\n//\n//  Idea:\n//    2D prefix sums give any rectangle's sum in O(1). The grid is tiny,\n//    so try every rectangle (20^4 = 160,000 of them).\n//\n//    prefix[i][j] = sum of cells (1..i, 1..j)\n//    sum(r1..r2, c1..c2) = P[r2][c2] - P[r1-1][c2] - P[r2][c1-1] + P[r1-1][c1-1]\n//\n//  Complexity: O(W^2 * L^2)\n// =====================================================================\n#include <bits/stdc++.h>\nusing namespace std;\n\nlong long prefix[22][22];\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    int rows, cols, minArea;\n    cin >> rows >> cols >> minArea;\n\n    for (int i = 1; i <= rows; i++) {\n        for (int j = 1; j <= cols; j++) {\n            long long x;\n            cin >> x;\n            prefix[i][j] = x + prefix[i - 1][j] + prefix[i][j - 1] - prefix[i - 1][j - 1];\n        }\n    }\n\n    long long best = -1;\n    for (int r1 = 1; r1 <= rows; r1++)\n    for (int r2 = r1; r2 <= rows; r2++)\n    for (int c1 = 1; c1 <= cols; c1++)\n    for (int c2 = c1; c2 <= cols; c2++) {\n        int area = (r2 - r1 + 1) * (c2 - c1 + 1);\n        if (area < minArea) continue;\n\n        long long sum = prefix[r2][c2] - prefix[r1 - 1][c2]\n                      - prefix[r2][c1 - 1] + prefix[r1 - 1][c1 - 1];\n        if (best < 0 || sum < best) best = sum;\n    }\n\n    cout << best << \"\\n\";\n}\n"
  },
  {
    "id": "fin63_necklace",
    "title": "Precious necklace",
    "topic": "greedy",
    "limits": "1 s, 256 MB",
    "statement": "A necklace of N ≤ 1e8 gems and M ≤ 1e5 demands [ai, bi] (inclusive). Satisfy as many demands as possible without giving any gem twice.",
    "keyIdeas": [
      "Interval scheduling: sort by right end; take an interval if it starts after the last taken end."
    ],
    "pitfalls": [],
    "complexity": "O(M log M)",
    "samples": [
      {
        "input": "12 5\n2 5\n7 12\n3 4\n5 8\n5 6\n",
        "output": "3\n"
      },
      {
        "input": "100 3\n1 10\n2 11\n3 12\n",
        "output": "1\n"
      }
    ],
    "code": "// =====================================================================\n//  fin63_necklace — Precious necklace\n// ---------------------------------------------------------------------\n//  Problem:\n//    A necklace of N <= 1e8 gems and M <= 1e5 demands [a, b] (inclusive).\n//    Satisfy as many demands as possible without giving any gem twice.\n//\n//  Idea (classic activity selection):\n//    Sort demands by their RIGHT end. Take a demand if it starts after\n//    the end of the last demand we took.\n//\n//  Complexity: O(M log M)\n// =====================================================================\n#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    int n, m;\n    cin >> n >> m;\n\n    // Stored as (end, start) so that sort() orders by end\n    vector<pair<int, int>> demand(m);\n    for (auto &[end, start] : demand)\n        cin >> start >> end;\n\n    sort(demand.begin(), demand.end());\n\n    int lastEnd = 0, taken = 0;\n    for (auto [end, start] : demand) {\n        if (start > lastEnd) {   // no overlap with what we already gave away\n            taken++;\n            lastEnd = end;\n        }\n    }\n\n    cout << taken << \"\\n\";\n}\n"
  },
  {
    "id": "fin61_fire",
    "title": "Fire stations",
    "topic": "greedy",
    "limits": "1 s, 128 MB",
    "statement": "N ≤ 1e5 garages at increasing positions Xi. A station at Y covers [Y − R, Y + R]. Find the minimum number of stations.",
    "keyIdeas": [
      "For the first uncovered garage at x, place a station at x + R; it covers up to x + 2R."
    ],
    "pitfalls": [
      "x + 2R reaches 3e9: use long long."
    ],
    "complexity": "O(N)",
    "samples": [
      {
        "input": "5 10\n10\n20\n25\n70\n90\n",
        "output": "2\n"
      }
    ],
    "code": "// =====================================================================\n//  fin61_fire — Fire stations\n// ---------------------------------------------------------------------\n//  Problem:\n//    N <= 1e5 garages at increasing positions X[i]. A station placed at Y\n//    covers [Y - R, Y + R]. Find the minimum number of stations.\n//\n//  Idea (greedy):\n//    Take the first garage x that is not covered yet. Put a station as far\n//    right as possible while still covering it: at x + R. That station\n//    covers everything up to x + 2R.\n//\n//  Complexity: O(N)\n// =====================================================================\n#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    int n;\n    long long radius;\n    cin >> n >> radius;\n\n    int stations = 0;\n    long long coveredUpTo = LLONG_MIN;   // nothing covered yet\n\n    for (int i = 0; i < n; i++) {\n        long long x;\n        cin >> x;\n        if (x > coveredUpTo) {               // garage not covered: add a station at x + R\n            stations++;\n            coveredUpTo = x + 2 * radius;\n        }\n    }\n\n    cout << stations << \"\\n\";\n}\n"
  },
  {
    "id": "fin64_fences",
    "title": "Beautiful fences",
    "topic": "greedy",
    "limits": "1 s, 256 MB",
    "statement": "N ≤ 1e5 sorted, non-overlapping houses [Si, Ti]. A fence at X covers [X, X + L], and every house must be completely covered by a single fence. Minimise the number of fences.",
    "keyIdeas": [
      "Start a fence exactly at S of the first house not yet fully covered; it covers every following house with T ≤ S + L."
    ],
    "pitfalls": [
      "A house only partly under a fence still needs its own fence."
    ],
    "complexity": "O(N)",
    "samples": [
      {
        "input": "3 10\n3 6\n8 10\n15 19\n",
        "output": "2\n"
      },
      {
        "input": "3 15\n3 6\n8 10\n15 19\n",
        "output": "2\n"
      },
      {
        "input": "4 10\n3 6\n8 10\n10 14\n18 22\n",
        "output": "3\n"
      }
    ],
    "code": "// =====================================================================\n//  fin64_fences — Beautiful fences\n// ---------------------------------------------------------------------\n//  Problem:\n//    N <= 1e5 sorted, non-overlapping houses [S, T]. A fence placed at X\n//    covers [X, X + L]; every house must be fully covered by ONE fence.\n//    Minimise the number of fences.\n//\n//  Idea (greedy):\n//    Take the first house that is not fully covered yet and start a new\n//    fence exactly at its S. That fence fully covers every following house\n//    whose T <= S + L.\n//\n//  Complexity: O(N)\n// =====================================================================\n#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    int n;\n    long long fenceLen;\n    cin >> n >> fenceLen;\n\n    int fences = 0;\n    long long fenceEnd = LLONG_MIN;   // no fence yet\n\n    for (int i = 0; i < n; i++) {\n        long long s, t;\n        cin >> s >> t;\n        if (t > fenceEnd) {           // house sticks out: start a new fence here\n            fences++;\n            fenceEnd = s + fenceLen;\n        }\n    }\n\n    cout << fences << \"\\n\";\n}\n"
  },
  {
    "id": "fin65_walk",
    "title": "Walk",
    "topic": "greedy",
    "limits": "1 s, 256 MB",
    "statement": "Drive from 0 to Z ≤ 1e5 past N ≤ 3000 gas stations; a full tank lasts D. If the car runs out at p and the next station is within E of p, you walk there, fetch gas, walk back and refill the car to full at p. Never go backwards. Minimise refill stops, or print -1.",
    "keyIdeas": [
      "Track the farthest full-tank position p. Next: the farthest station in (p, p+D], or p+D itself if a station lies in (p+D, p+D+E]. Done when Z ≤ p+D+E."
    ],
    "pitfalls": [],
    "complexity": "O(N log N)",
    "samples": [
      {
        "input": "3 100 48 15\n10 45 60\n",
        "output": "1\n"
      },
      {
        "input": "3 100 50 2\n10 45 60\n",
        "output": "2\n"
      },
      {
        "input": "3 100 20 80\n10 45 60\n",
        "output": "0\n"
      },
      {
        "input": "3 100 20 5\n10 45 60\n",
        "output": "-1\n"
      },
      {
        "input": "3 100 50 0\n10 45 60\n",
        "output": "2\n"
      }
    ],
    "code": "// =====================================================================\n//  fin65_walk — Walk\n// ---------------------------------------------------------------------\n//  Problem:\n//    Drive from 0 to Z <= 1e5 past N <= 3000 gas stations; a full tank\n//    lasts distance D. If the car runs out at p and the next station is\n//    within E of p, you walk there, fetch gas, walk back and refill the car\n//    to full at p. Never go backwards. Minimise refill stops, or print -1.\n//\n//  Idea (greedy on \"farthest position with a full tank\"):\n//    A full tank farther along is never worse. With a full tank at p the\n//    car reaches p + D. Options for the next refill:\n//      (a) drive into the farthest station s with p < s <= p + D\n//          -> full tank at s\n//      (b) run out at p + D and walk to a station in (p + D, p + D + E]\n//          -> full tank at p + D\n//    Take whichever gives the farther full tank.\n//    We are done once Z <= p + D + E.\n//\n//  Complexity: O(N log N)\n// =====================================================================\n#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    int n;\n    long long goal, tank, walk;\n    cin >> n >> goal >> tank >> walk;\n\n    vector<long long> station(n);\n    for (auto &s : station) cin >> s;\n\n    long long pos = 0;   // where we currently have a full tank\n    int stops = 0;\n\n    while (true) {\n        // Can reach the goal from here (driving, then walking if needed)\n        if (goal <= pos + tank + walk) {\n            cout << stops << \"\\n\";\n            return 0;\n        }\n\n        long long next = pos;\n        // i = first station beyond pos + tank\n        int i = upper_bound(station.begin(), station.end(), pos + tank) - station.begin();\n\n        // (a) farthest station we can drive into\n        if (i > 0 && station[i - 1] > pos)\n            next = max(next, station[i - 1]);\n\n        // (b) run out at pos + tank, a station is within walking distance\n        if (i < n && station[i] <= pos + tank + walk)\n            next = max(next, pos + tank);\n\n        if (next == pos) {   // stuck\n            cout << \"-1\\n\";\n            return 0;\n        }\n\n        pos = next;\n        stops++;\n    }\n}\n"
  },
  {
    "id": "fin62_coupons",
    "title": "Coupons",
    "topic": "greedy",
    "limits": "1 s, 256 MB",
    "statement": "N ≤ 1000 coupon values C1 = 1 < C2 < … < CN and a total W ≤ 1e9. Repeatedly give as many of the largest coupon not exceeding the remaining value as possible. Print how many of each type you give.",
    "keyIdeas": [
      "Simulate the stated rule from the largest coupon down."
    ],
    "pitfalls": [],
    "complexity": "O(N)",
    "samples": [
      {
        "input": "3 6\n1 3 4\n",
        "output": "2 0 1\n"
      },
      {
        "input": "4 87\n1 3 4 10\n",
        "output": "0 1 1 8\n"
      }
    ],
    "code": "// =====================================================================\n//  fin62_coupons — Coupons\n// ---------------------------------------------------------------------\n//  Problem:\n//    N <= 1000 coupon values C[1] = 1 < C[2] < ... < C[N] and a total\n//    W <= 1e9. Repeatedly give as many of the largest coupon that fits as\n//    possible. Print how many of each coupon type you give.\n//\n//  Idea:\n//    Just simulate the greedy, from the largest coupon down:\n//      count[i] = W / C[i],  then  W = W % C[i].\n//\n//  Complexity: O(N)\n// =====================================================================\n#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    int n;\n    long long remaining;\n    cin >> n >> remaining;\n\n    vector<long long> value(n), count(n);\n    for (auto &v : value) cin >> v;\n\n    for (int i = n - 1; i >= 0; i--) {   // largest coupon first\n        count[i] = remaining / value[i];\n        remaining %= value[i];\n    }\n\n    for (int i = 0; i < n; i++) {\n        if (i) cout << \" \";\n        cout << count[i];\n    }\n    cout << \"\\n\";\n}\n"
  },
  {
    "id": "fin_easylife",
    "title": "Easy life",
    "topic": "greedy",
    "limits": "1 s, 32 MB",
    "statement": "31 days and N ≤ 1000 job requests in order (A, B, H): work days A to B for H hours a day. Accept a job only if no day would then exceed 6 hours. Count the accepted jobs.",
    "keyIdeas": [
      "Simulate with an array of hours per day."
    ],
    "pitfalls": [],
    "complexity": "O(31 N)",
    "samples": [
      {
        "input": "5\n1 10 5\n10 15 3\n11 20 4\n5 15 2\n4 15 1\n",
        "output": "3\n"
      }
    ],
    "code": "// =====================================================================\n//  fin_easylife — Easy life\n// ---------------------------------------------------------------------\n//  Problem:\n//    31 days and N <= 1000 job requests in order (A, B, H): work days A..B\n//    for H hours a day. Accept a job only if no day would then exceed\n//    6 hours. Count the accepted jobs.\n//\n//  Idea:\n//    Direct simulation: keep hours[day], check the range, then add.\n//\n//  Complexity: O(31 * N)\n// =====================================================================\n#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    int n;\n    cin >> n;\n\n    int hours[32] = {0};   // hours[d] = hours already booked on day d\n    int accepted = 0;\n\n    while (n--) {\n        int from, to, h;\n        cin >> from >> to >> h;\n\n        bool fits = true;\n        for (int d = from; d <= to; d++)\n            if (hours[d] + h > 6) fits = false;\n\n        if (fits) {\n            accepted++;\n            for (int d = from; d <= to; d++) hours[d] += h;\n        }\n    }\n\n    cout << accepted << \"\\n\";\n}\n"
  },
  {
    "id": "fin64_banner2",
    "title": "Largest Banner 2",
    "topic": "search",
    "limits": "1 s, 256 MB",
    "statement": "N ≤ 1e5 poles with heights ≤ 1e5 and K ≤ 20. Choose poles a < b with |Ha − Hb| ≤ K and no pole strictly between them of height Ha or Hb. Maximise b − a, or print -1.",
    "keyIdeas": [
      "Fix the right pole b and try every height h in [Hb − K, Hb + K]. The only candidate is last[h], the last pole of that height before b.",
      "It is valid only if no pole of height Hb lies between: last[Hb] < a (or h = Hb)."
    ],
    "pitfalls": [
      "Pad the array so h − K and h + K never go out of range.",
      "Checking only equal heights is the banner 1 solution and scores partial points."
    ],
    "complexity": "O(N K)",
    "samples": [
      {
        "input": "10 3\n10\n1\n10\n3\n2\n2\n12\n7\n3\n9\n",
        "output": "7\n"
      },
      {
        "input": "4 1\n10\n20\n30\n40\n",
        "output": "-1\n"
      }
    ],
    "code": "// =====================================================================\n//  fin64_banner2 — Largest Banner 2\n// ---------------------------------------------------------------------\n//  Problem:\n//    N <= 1e5 poles with heights <= 1e5, and K <= 20. Choose poles a < b\n//    with |H[a] - H[b]| <= K and no pole strictly between them whose\n//    height is H[a] or H[b]. Maximise b - a, or print -1.\n//\n//  Idea:\n//    Fix the right pole b. Try every height h in [H[b] - K, H[b] + K];\n//    the best left pole a for that h is the LAST pole of height h before b\n//    (so automatically no pole of height h lies between them).\n//    We still need no pole of height H[b] between a and b:\n//        lastSeen[H[b]] < a      (or h == H[b], the same-height case).\n//\n//  Complexity: O(N * K)\n// =====================================================================\n#include <bits/stdc++.h>\nusing namespace std;\n\n// Heights are shifted by OFFSET so that h - K and h + K never go out of range\nconst int OFFSET = 25;\nconst int MAXH = 100000 + 2 * OFFSET;\n\nint lastSeen[MAXH];   // lastSeen[h] = last pole index with height h (0 = not seen)\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    int n, k;\n    cin >> n >> k;\n\n    int best = -1;\n    for (int b = 1; b <= n; b++) {\n        int hb;\n        cin >> hb;\n        hb += OFFSET;\n\n        for (int h = hb - k; h <= hb + k; h++) {\n            int a = lastSeen[h];\n            if (a == 0) continue;   // no pole of height h yet\n\n            bool noBlockingPole = (h == hb) || (lastSeen[hb] < a);\n            if (noBlockingPole)\n                best = max(best, b - a);\n        }\n\n        lastSeen[hb] = b;\n    }\n\n    cout << best << \"\\n\";\n}\n"
  },
  {
    "id": "fin64_banner",
    "title": "Largest banner",
    "topic": "search",
    "limits": "1 s, 256 MB",
    "statement": "N ≤ 1e5 poles with heights ≤ 1e9. Choose a < b with Ha = Hb and no pole of that height between them. Maximise b − a, or print -1.",
    "keyIdeas": [
      "Only consecutive equal heights qualify: remember the last index of each height (hash map)."
    ],
    "pitfalls": [],
    "complexity": "O(N)",
    "samples": [
      {
        "input": "10\n10\n1\n10\n3\n2\n2\n10\n7\n3\n9\n",
        "output": "5\n"
      },
      {
        "input": "4\n1\n2\n3\n4\n",
        "output": "-1\n"
      }
    ],
    "code": "// =====================================================================\n//  fin64_banner — Largest banner\n// ---------------------------------------------------------------------\n//  Problem:\n//    N <= 1e5 poles with heights <= 1e9. Choose poles a < b with\n//    H[a] == H[b] and no pole of that same height between them.\n//    Maximise b - a, or print -1.\n//\n//  Idea:\n//    \"No same height in between\" means a and b are CONSECUTIVE poles of\n//    that height. Remember the last index seen for each height.\n//\n//  Complexity: O(N)\n// =====================================================================\n#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    int n;\n    cin >> n;\n\n    unordered_map<int, int> lastSeen;   // height -> last index with that height\n    int best = -1;\n\n    for (int i = 1; i <= n; i++) {\n        int h;\n        cin >> h;\n\n        auto it = lastSeen.find(h);\n        if (it != lastSeen.end())\n            best = max(best, i - it->second);\n\n        lastSeen[h] = i;\n    }\n\n    cout << best << \"\\n\";\n}\n"
  },
  {
    "id": "fin65_pair",
    "title": "Pair",
    "topic": "search",
    "limits": "1 s, 256 MB",
    "statement": "N ≤ 2e5 sorted integers and two numbers G, T. Count pairs i < j with G − T ≤ Xi + Xj ≤ G + T.",
    "keyIdeas": [
      "f(X) = pairs with sum ≤ X using two pointers. Answer = f(G + T) − f(G − T − 1)."
    ],
    "pitfalls": [
      "Up to 2e10 pairs: use long long."
    ],
    "complexity": "O(N)",
    "samples": [
      {
        "input": "10 45 0\n10\n12\n15\n20\n21\n24\n24\n26\n29\n30\n",
        "output": "3\n"
      },
      {
        "input": "10 45 3\n10\n12\n15\n20\n21\n24\n24\n26\n29\n30\n",
        "output": "10\n"
      },
      {
        "input": "5 100 0\n48\n49\n50\n51\n52\n",
        "output": "2\n"
      },
      {
        "input": "5 100 0\n50\n50\n50\n50\n50\n",
        "output": "10\n"
      }
    ],
    "code": "// =====================================================================\n//  fin65_pair — Pair\n// ---------------------------------------------------------------------\n//  Problem:\n//    N <= 2e5 sorted integers and two numbers G, T. Count pairs i < j with\n//        G - T <= X[i] + X[j] <= G + T.\n//\n//  Idea:\n//    Let f(lim) = number of pairs with sum <= lim (two pointers on the\n//    sorted array). Then the answer is\n//        f(G + T) - f(G - T - 1).\n//\n//  Complexity: O(N)\n// =====================================================================\n#include <bits/stdc++.h>\nusing namespace std;\n\nint n;\nvector<long long> x;\n\n// Number of pairs i < j with x[i] + x[j] <= limit\nlong long countPairsUpTo(long long limit) {\n    long long count = 0;\n    int j = n - 1;\n    for (int i = 0; i < n; i++) {\n        // Move j left until x[i] + x[j] fits\n        while (j > i && x[i] + x[j] > limit) j--;\n        if (j <= i) break;\n        count += j - i;   // x[i] pairs with every index in (i, j]\n    }\n    return count;\n}\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    long long g, t;\n    cin >> n >> g >> t;\n\n    x.resize(n);\n    for (auto &v : x) cin >> v;\n\n    cout << countPairsUpTo(g + t) - countPairsUpTo(g - t - 1) << \"\\n\";\n}\n"
  },
  {
    "id": "fin67_smallranges",
    "title": "Small ranges",
    "topic": "search",
    "limits": "1 s, 256 MB",
    "statement": "N ≤ 2e5 prices. Buy as many items as possible so the cheapest and most expensive differ by at most L.",
    "keyIdeas": [
      "Sort, then the widest sliding window with x[r] − x[l] ≤ L."
    ],
    "pitfalls": [],
    "complexity": "O(N log N)",
    "samples": [
      {
        "input": "10 5\n1\n6\n11\n10\n30\n14\n200\n20\n12\n15\n",
        "output": "5\n"
      },
      {
        "input": "10 4\n1\n6\n11\n10\n30\n14\n200\n20\n12\n15\n",
        "output": "4\n"
      },
      {
        "input": "10 20\n1\n6\n11\n10\n30\n14\n200\n20\n12\n15\n",
        "output": "8\n"
      }
    ],
    "code": "// =====================================================================\n//  fin67_smallranges — Small ranges\n// ---------------------------------------------------------------------\n//  Problem:\n//    N <= 2e5 prices. Buy as many items as possible so that the cheapest\n//    and the most expensive differ by at most L.\n//\n//  Idea:\n//    Sort, then sliding window: the largest window [l, r] with\n//    x[r] - x[l] <= L.\n//\n//  Complexity: O(N log N)\n// =====================================================================\n#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    int n;\n    long long maxDiff;\n    cin >> n >> maxDiff;\n\n    vector<long long> price(n);\n    for (auto &p : price) cin >> p;\n    sort(price.begin(), price.end());\n\n    int best = 0;\n    int left = 0;\n    for (int right = 0; right < n; right++) {\n        while (price[right] - price[left] > maxDiff) left++;   // shrink until valid\n        best = max(best, right - left + 1);\n    }\n\n    cout << best << \"\\n\";\n}\n"
  },
  {
    "id": "fin64_matchingitems",
    "title": "Matching items",
    "topic": "search",
    "limits": "1 s, 256 MB",
    "statement": "N ≤ 1e5 items with strictly increasing prices. Q ≤ 1e5 customers each buy item X with lottery number Y; the free item must cost at most P[X] + Y. Print the index of the most expensive free item.",
    "keyIdeas": [
      "upper_bound(P[X] + Y) gives the 1-based index directly."
    ],
    "pitfalls": [],
    "complexity": "O(Q log N)",
    "samples": [
      {
        "input": "6 3\n10 30 50 55 100 130\n1 40\n3 49\n5 10\n",
        "output": "3\n4\n5\n"
      }
    ],
    "code": "// =====================================================================\n//  fin64_matchingitems — Matching items\n// ---------------------------------------------------------------------\n//  Problem:\n//    N <= 1e5 items with strictly increasing prices. Q <= 1e5 customers\n//    each buy item X with lottery number Y; the free item must cost at most\n//    P[X] + Y. Print the (1-based) index of the most expensive free item.\n//\n//  Idea:\n//    Prices are sorted, so binary search: upper_bound(P[X] + Y) points just\n//    past the last valid item. Its 0-based position equals the 1-based\n//    index of the last valid item.\n//\n//  Complexity: O(Q log N)\n// =====================================================================\n#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    int n, queries;\n    cin >> n >> queries;\n\n    vector<long long> price(n);\n    for (auto &p : price) cin >> p;\n\n    while (queries--) {\n        int item;\n        long long bonus;\n        cin >> item >> bonus;\n\n        long long limit = price[item - 1] + bonus;\n        int answer = upper_bound(price.begin(), price.end(), limit) - price.begin();\n\n        cout << answer << \"\\n\";\n    }\n}\n"
  },
  {
    "id": "fin682_improvement",
    "title": "Significant Improvement",
    "topic": "search",
    "limits": "0.5 s, 256 MB",
    "statement": "N ≤ 2e5 exam scores in time order. A score x is '3x' if some later score is ≥ 3x; otherwise '2x' if some later score is ≥ 2x. Print both counts.",
    "keyIdeas": [
      "Scan from the right keeping the maximum of the later scores."
    ],
    "pitfalls": [
      "The 0.5 s limit needs fast input.",
      "Zeros count as 3x when any later score exists."
    ],
    "complexity": "O(N)",
    "samples": [
      {
        "input": "8\n10\n20\n15\n5\n17\n7\n9\n20\n",
        "output": "1 3\n"
      },
      {
        "input": "5\n10\n9\n8\n7\n6\n",
        "output": "0 0\n"
      },
      {
        "input": "5\n2\n3\n4\n5\n6\n",
        "output": "1 1\n"
      },
      {
        "input": "3\n0\n0\n0\n",
        "output": "2 0\n"
      }
    ],
    "code": "// =====================================================================\n//  fin682_improvement — Significant Improvement\n// ---------------------------------------------------------------------\n//  Problem:\n//    N <= 2e5 exam scores in time order. A score x is \"3x\" if some LATER\n//    score is >= 3x; otherwise it is \"2x\" if some later score is >= 2x.\n//    Print both counts.\n//\n//  Idea:\n//    Scan from the right, keeping the maximum of the scores seen so far\n//    (= the max over all later scores). Check 3x first, then 2x.\n//\n//  Complexity: O(N)\n// =====================================================================\n#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    int n;\n    cin >> n;\n    vector<long long> score(n);\n    for (auto &s : score) cin >> s;\n\n    long long maxLater = -1;   // max of scores to the right of i\n    int triple = 0, dbl = 0;\n\n    for (int i = n - 1; i >= 0; i--) {\n        if (maxLater >= 3 * score[i])      triple++;\n        else if (maxLater >= 2 * score[i]) dbl++;\n\n        maxLater = max(maxLater, score[i]);\n    }\n\n    cout << triple << \" \" << dbl << \"\\n\";\n}\n"
  },
  {
    "id": "fin62_nicepair",
    "title": "Nice pairs",
    "topic": "search",
    "limits": "1 s, 256 MB",
    "statement": "N ≤ 2e5 papers with weight Wi and colour 1–3; each (weight, colour) is unique. Count pairs of different colours whose weights sum to exactly L.",
    "keyIdeas": [
      "For each paper, partners = papers of weight L − W of any colour, minus its own colour if present. Halve the total."
    ],
    "pitfalls": [],
    "complexity": "O(N log N)",
    "samples": [
      {
        "input": "7 8\n5 1\n3 1\n5 2\n3 3\n4 1\n4 3\n8 3\n",
        "output": "4\n"
      }
    ],
    "code": "// =====================================================================\n//  fin62_nicepair — Nice pairs\n// ---------------------------------------------------------------------\n//  Problem:\n//    N <= 2e5 papers with weight W[i] and colour 1..3; each\n//    (weight, colour) combination is unique. Count pairs of DIFFERENT\n//    colours whose weights sum to exactly L.\n//\n//  Idea:\n//    For each paper, its partners are the papers of weight L - W[i]\n//    whose colour is different:\n//        (# papers with weight L - W[i]) - (1 if that weight exists in MY colour)\n//    Every pair gets counted from both sides, so divide by 2 at the end.\n//\n//  Complexity: O(N log N)\n// =====================================================================\n#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    int n;\n    long long target;\n    cin >> n >> target;\n\n    vector<long long> weight(n);\n    vector<int> colour(n);\n    unordered_map<long long, int> countByWeight;   // weight -> # papers (any colour)\n    set<pair<long long, int>> present;             // which (weight, colour) exist\n\n    for (int i = 0; i < n; i++) {\n        cin >> weight[i] >> colour[i];\n        countByWeight[weight[i]]++;\n        present.insert({weight[i], colour[i]});\n    }\n\n    long long pairs = 0;\n    for (int i = 0; i < n; i++) {\n        long long need = target - weight[i];\n        auto it = countByWeight.find(need);\n        if (it == countByWeight.end()) continue;\n\n        int sameColour = present.count({need, colour[i]}) ? 1 : 0;\n        pairs += it->second - sameColour;\n    }\n\n    cout << pairs / 2 << \"\\n\";   // each pair was counted twice\n}\n"
  },
  {
    "id": "fin66_food",
    "title": "Food",
    "topic": "search",
    "limits": "1 s, 256 MB",
    "statement": "N ≤ 1e5 orders of menu numbers ≤ 1e5. Print every most-ordered menu, in increasing order.",
    "keyIdeas": [
      "Frequency array, then one pass printing values whose count equals the maximum."
    ],
    "pitfalls": [],
    "complexity": "O(N)",
    "samples": [
      {
        "input": "5\n1\n2\n4\n3\n4\n",
        "output": "4\n"
      },
      {
        "input": "10\n10\n20\n10\n5\n2\n2\n9\n7\n6\n20\n",
        "output": "2 10 20\n"
      }
    ],
    "code": "// =====================================================================\n//  fin66_food — Food\n// ---------------------------------------------------------------------\n//  Problem:\n//    N <= 1e5 orders of menu numbers <= 1e5. Print every most-ordered\n//    menu, in increasing order.\n//\n//  Idea:\n//    Frequency array. Scanning menus 1..1e5 already gives increasing order.\n//\n//  Complexity: O(N + 1e5)\n// =====================================================================\n#include <bits/stdc++.h>\nusing namespace std;\n\nint freq[100005];\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    int n;\n    cin >> n;\n\n    int maxCount = 0;\n    for (int i = 0; i < n; i++) {\n        int menu;\n        cin >> menu;\n        maxCount = max(maxCount, ++freq[menu]);\n    }\n\n    bool first = true;\n    for (int menu = 1; menu <= 100000; menu++) {\n        if (freq[menu] == maxCount) {\n            if (!first) cout << \" \";\n            cout << menu;\n            first = false;\n        }\n    }\n    cout << \"\\n\";\n}\n"
  },
  {
    "id": "fin63_tripple",
    "title": "Tripple",
    "topic": "search",
    "limits": "1 s, 256 MB",
    "statement": "N ≤ 1e5 integers up to 1e9. Count the distinct values that appear at least 3 times.",
    "keyIdeas": [
      "Count with a map (or sort and count runs)."
    ],
    "pitfalls": [],
    "complexity": "O(N log N)",
    "samples": [
      {
        "input": "15\n1\n2\n5\n2\n3\n5\n1\n1\n1\n5\n6\n3\n2\n7\n10\n",
        "output": "3\n"
      },
      {
        "input": "6\n1\n1\n1\n1\n1\n1\n",
        "output": "1\n"
      }
    ],
    "code": "// =====================================================================\n//  fin63_tripple — Tripple\n// ---------------------------------------------------------------------\n//  Problem:\n//    N <= 1e5 integers up to 1e9. Count the distinct values that appear\n//    at least 3 times.\n//\n//  Idea:\n//    Values are too large for an array, so count them with a map.\n//\n//  Complexity: O(N log N)\n// =====================================================================\n#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    int n;\n    cin >> n;\n\n    map<int, int> freq;\n    for (int i = 0; i < n; i++) {\n        int x;\n        cin >> x;\n        freq[x]++;\n    }\n\n    int answer = 0;\n    for (auto &[value, count] : freq)\n        if (count >= 3) answer++;\n\n    cout << answer << \"\\n\";\n}\n"
  },
  {
    "id": "fin61_codes",
    "title": "Codes",
    "topic": "search",
    "limits": "1 s, 128 MB",
    "statement": "N ≤ 1e5 integers in [0, 20000]. Take every |a[i] − a[i+1]| and |a[i] − a[i+2]|, and print the most frequent value (the smallest on ties).",
    "keyIdeas": [
      "Count differences in an array of size 20001."
    ],
    "pitfalls": [],
    "complexity": "O(N)",
    "samples": [
      {
        "input": "6\n10\n5\n2\n100\n7\n0\n",
        "output": "5\n"
      }
    ],
    "code": "// =====================================================================\n//  fin61_codes — Codes\n// ---------------------------------------------------------------------\n//  Problem:\n//    N <= 1e5 integers in [0, 20000]. Look at every |a[i] - a[i+1]| and\n//    every |a[i] - a[i+2]|. Print the most frequent value\n//    (the smallest one on ties).\n//\n//  Idea:\n//    Differences are at most 20000, so just count them in an array.\n//\n//  Complexity: O(N)\n// =====================================================================\n#include <bits/stdc++.h>\nusing namespace std;\n\nint freq[20005];   // freq[d] = how many times difference d appeared\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    int n;\n    cin >> n;\n    vector<int> a(n);\n    for (auto &x : a) cin >> x;\n\n    for (int i = 0; i + 1 < n; i++) freq[abs(a[i] - a[i + 1])]++;   // distance 1\n    for (int i = 0; i + 2 < n; i++) freq[abs(a[i] - a[i + 2])]++;   // distance 2\n\n    // Strict \">\" keeps the smallest value on ties\n    int best = 0;\n    for (int d = 1; d <= 20000; d++)\n        if (freq[d] > freq[best]) best = d;\n\n    cout << best << \"\\n\";\n}\n"
  },
  {
    "id": "fin59_water",
    "title": "Water",
    "topic": "ds",
    "limits": "2 s, 128 MB",
    "statement": "N ≤ 1e5 bottles and M ≤ 1e5 people in line. Each person gets the bottle with the most water; you carry it (add its current amount to the total), then they drink up to D. Print the total carried mod 7919.",
    "keyIdeas": [
      "Max-heap: pop the top, add it, push back max(0, top − D)."
    ],
    "pitfalls": [
      "Take the mod after every addition.",
      "Amounts repeat, so std::set breaks; use priority_queue or multiset."
    ],
    "complexity": "O(M log N)",
    "samples": [
      {
        "input": "5 3\n10\n20\n15\n13\n10\n6\n50\n4\n",
        "output": "49\n"
      }
    ],
    "code": "// =====================================================================\n//  fin59_water — Water\n// ---------------------------------------------------------------------\n//  Problem:\n//    N <= 1e5 bottles, M <= 1e5 people in line. Each person takes the\n//    bottle with the most water: you carry it (add its current amount to\n//    the total), then they drink up to D. Print the total mod 7919.\n//\n//  Idea:\n//    Max-heap of bottle amounts (handles duplicates, unlike std::set).\n//    Pop the largest, add it, push back what is left after drinking.\n//\n//  Complexity: O(M log N)\n// =====================================================================\n#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    int bottles, people;\n    cin >> bottles >> people;\n\n    priority_queue<long long> heap;   // max-heap\n    for (int i = 0; i < bottles; i++) {\n        long long amount;\n        cin >> amount;\n        heap.push(amount);\n    }\n\n    long long total = 0;\n    while (people--) {\n        long long drink;\n        cin >> drink;\n\n        long long fullest = heap.top();\n        heap.pop();\n\n        total = (total + fullest) % 7919;\n        heap.push(max(0LL, fullest - drink));   // put back the remainder\n    }\n\n    cout << total << \"\\n\";\n}\n"
  },
  {
    "id": "fin_smartphone",
    "title": "Smart phone shop",
    "topic": "ds",
    "limits": "2 s, 128 MB",
    "statement": "N ≤ 1e5 phones (cpu, memory, screen, price), each property distinct. K ≤ 1e5 customers (X, Y) with X = 1 cpu, 2 memory, 3 screen: sell the phone with the smallest value of that property that is ≥ Y, remove it and print its price, or print 0.",
    "keyIdeas": [
      "Three std::set<pair<value, id>>: lower_bound finds the phone, then erase it from all three sets."
    ],
    "pitfalls": [],
    "complexity": "O(K log N)",
    "samples": [
      {
        "input": "3 4\n1200 1000 400 123\n1000 3000 3000 120\n500 3100 2000 700\n2 2500\n1 2000\n3 300\n1 1000\n",
        "output": "120\n0\n123\n0\n"
      }
    ],
    "code": "// =====================================================================\n//  fin_smartphone — Smart phone shop\n// ---------------------------------------------------------------------\n//  Problem:\n//    N <= 1e5 phones (cpu, memory, screen, price), each property value is\n//    distinct. K <= 1e5 customers (X, Y), X = 1 cpu / 2 memory / 3 screen:\n//    sell the phone with the SMALLEST value of that property that is >= Y,\n//    remove it, and print its price, or print 0 if none.\n//\n//  Idea:\n//    One ordered set per property holding (value, phoneId).\n//    lower_bound({Y, -1}) finds the phone. When it is sold, erase it from\n//    ALL three sets.\n//\n//  Complexity: O(K log N)\n// =====================================================================\n#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    int n, k;\n    cin >> n >> k;\n\n    // phone[i] = {cpu, memory, screen, price}\n    vector<array<long long, 4>> phone(n);\n    set<pair<long long, int>> byProperty[3];   // 0 = cpu, 1 = memory, 2 = screen\n\n    for (int i = 0; i < n; i++) {\n        for (int j = 0; j < 4; j++) cin >> phone[i][j];\n        for (int p = 0; p < 3; p++) byProperty[p].insert({phone[i][p], i});\n    }\n\n    while (k--) {\n        int prop;\n        long long want;\n        cin >> prop >> want;\n        prop--;   // 1..3  ->  0..2\n\n        auto it = byProperty[prop].lower_bound({want, -1});\n        if (it == byProperty[prop].end()) {\n            cout << \"0\\n\";\n            continue;\n        }\n\n        int id = it->second;\n        cout << phone[id][3] << \"\\n\";\n\n        // Phone is sold: remove it from every set\n        for (int p = 0; p < 3; p++) byProperty[p].erase({phone[id][p], id});\n    }\n}\n"
  },
  {
    "id": "fin59_ad",
    "title": "Buying Ads",
    "topic": "ds",
    "limits": "1 s, 32 MB",
    "statement": "N ≤ 1000 slots; slot i takes Ki ads at Mi baht each. L ≤ 1000 requests (s, t): buy the cheapest slot in [s, t] that still has room and print its price, or -1.",
    "keyIdeas": [
      "N × L = 1e6, so scan the range for every request."
    ],
    "pitfalls": [],
    "complexity": "O(N L)",
    "samples": [
      {
        "input": "3\n1 15\n2 10\n5 200\n6\n1 2\n2 3\n1 3\n2 3\n1 3\n1 2\n",
        "output": "10\n10\n15\n200\n200\n-1\n"
      }
    ],
    "code": "// =====================================================================\n//  fin59_ad — Buying Ads\n// ---------------------------------------------------------------------\n//  Problem:\n//    N <= 1000 ad slots; slot i can still take K[i] ads at price M[i].\n//    L <= 1000 requests (s, t): buy one ad in the cheapest slot in [s, t]\n//    that still has room and print its price, or -1 if none.\n//\n//  Idea:\n//    Limits are small, so for each request simply scan the range.\n//\n//  Complexity: O(N * L)\n// =====================================================================\n#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    int n;\n    cin >> n;\n\n    vector<int> capacity(n + 1), price(n + 1);   // 1-indexed slots\n    for (int i = 1; i <= n; i++)\n        cin >> capacity[i] >> price[i];\n\n    int requests;\n    cin >> requests;\n\n    while (requests--) {\n        int from, to;\n        cin >> from >> to;\n\n        // Find the cheapest slot in [from, to] that still has capacity\n        int best = -1;\n        for (int i = from; i <= to; i++) {\n            if (capacity[i] > 0 && (best == -1 || price[i] < price[best]))\n                best = i;\n        }\n\n        if (best == -1) {\n            cout << \"-1\\n\";\n        } else {\n            capacity[best]--;\n            cout << price[best] << \"\\n\";\n        }\n    }\n}\n"
  },
  {
    "id": "fin2_good",
    "title": "Good representative",
    "topic": "ds",
    "limits": "1 s, 32 MB",
    "statement": "An N × M table (≤ 20 × 20). A cell's average distortion is the mean of |x − y| over all other cells in its row and column. Print the value with the smallest average; ties go to the topmost row, then the leftmost column.",
    "keyIdeas": [
      "Every cell divides by N + M − 2, so compare sums and skip floating point.",
      "Use strict < while scanning row by row to keep the tie rule."
    ],
    "pitfalls": [],
    "complexity": "O(N M (N + M))",
    "samples": [
      {
        "input": "3 4\n8 7 43 12\n90 13 22 17\n99 12 14 16\n",
        "output": "12\n"
      }
    ],
    "code": "// =====================================================================\n//  fin2_good — Good representative\n// ---------------------------------------------------------------------\n//  Problem:\n//    An N x M table (N, M <= 20). A cell's \"average distortion\" is the\n//    mean of |x - y| over every other cell y in its row and its column.\n//    Print the value of the cell with the smallest average.\n//    Ties: topmost row first, then leftmost column.\n//\n//  Idea:\n//    Every cell divides by the same count (N + M - 2), so we can compare\n//    plain SUMS of |x - y| instead of averages, so no floating point needed.\n//    The table is tiny, so brute-force every cell.\n//\n//  Complexity: O(N * M * (N + M))\n// =====================================================================\n#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    int rows, cols;\n    cin >> rows >> cols;\n\n    vector<vector<long long>> grid(rows, vector<long long>(cols));\n    for (auto &row : grid)\n        for (auto &cell : row)\n            cin >> cell;\n\n    long long bestSum = LLONG_MAX;\n    long long answer = 0;\n\n    for (int i = 0; i < rows; i++) {\n        for (int j = 0; j < cols; j++) {\n            long long sum = 0;\n\n            // Other cells in the same row\n            for (int k = 0; k < cols; k++)\n                if (k != j) sum += llabs(grid[i][j] - grid[i][k]);\n\n            // Other cells in the same column\n            for (int k = 0; k < rows; k++)\n                if (k != i) sum += llabs(grid[i][j] - grid[k][j]);\n\n            // Strict \"<\" keeps the first (topmost, then leftmost) cell on ties\n            if (sum < bestSum) {\n                bestSum = sum;\n                answer = grid[i][j];\n            }\n        }\n    }\n\n    cout << answer << \"\\n\";\n}\n"
  },
  {
    "id": "fin_circle",
    "title": "Circle game",
    "topic": "ds",
    "limits": "1 s, 32 MB",
    "statement": "N ≤ 1000 scenes in a circle; clearing scene i costs Xi life, and you must clear a scene before moving past it. Start anywhere with H life. Maximise the number of scenes cleared.",
    "keyIdeas": [
      "Cleared scenes form one contiguous arc: for each start, extend clockwise while the sum stays ≤ H."
    ],
    "pitfalls": [],
    "complexity": "O(N²)",
    "samples": [
      {
        "input": "5 10\n5 4 3 2 7\n",
        "output": "3\n"
      },
      {
        "input": "5 10\n1 1 1 1 1\n",
        "output": "5\n"
      }
    ],
    "code": "// =====================================================================\n//  fin_circle — Circle game\n// ---------------------------------------------------------------------\n//  Problem:\n//    N <= 1000 scenes in a circle; clearing scene i costs X[i] life, and\n//    you must clear a scene before moving past it. Start anywhere with H\n//    life. Maximise the number of scenes cleared.\n//\n//  Idea:\n//    The cleared scenes always form one contiguous arc. N is small, so for\n//    every start just extend clockwise while life allows. (An arc going\n//    counter-clockwise from s is the same as a clockwise arc from another\n//    start, so clockwise alone covers everything.)\n//\n//  Complexity: O(N^2)\n// =====================================================================\n#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    int n;\n    long long life;\n    cin >> n >> life;\n\n    vector<long long> cost(n);\n    for (auto &c : cost) cin >> c;\n\n    int best = 0;\n    for (int start = 0; start < n; start++) {\n        long long used = 0;\n        int len = 0;\n        while (len < n && used + cost[(start + len) % n] <= life) {\n            used += cost[(start + len) % n];\n            len++;\n        }\n        best = max(best, len);\n    }\n\n    cout << best << \"\\n\";\n}\n"
  }
];
