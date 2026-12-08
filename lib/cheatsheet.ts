export interface Pattern {
  signal: string;
  use: string;
  tasks: string[];
}

export const patterns: Pattern[] = [
  { signal: "min number of roads / tunnels / hops; every edge costs 1", use: "BFS distance", tasks: ["fin65_tunnel", "fin59_sky"] },
  { signal: "edge usable only if height / level / power fits", use: "BFS that skips bad edges", tasks: ["fin64_trains", "fin_tour"] },
  { signal: "rule depends on direction (going up costs, down is free)", use: "directed check inside BFS: h[v] ≤ h[u] + L", tasks: ["fin59_sky", "fin64_buses"] },
  { signal: "from ANY of several warehouses / sources", use: "multi-source BFS / Dijkstra", tasks: ["fin62_delivery"] },
  { signal: "Q ≤ 10 queries, N ≤ 3000", use: "BFS per query", tasks: ["fin64_buses", "fin63_connect"] },
  { signal: "Q up to 1e5 yes/no connectivity, one fixed rule", use: "Union-Find once, then find()", tasks: ["fin61_roads"] },
  { signal: "connect everything with minimum cost", use: "Kruskal MST", tasks: ["fin68_nano"] },
  { signal: "stop with exactly K groups", use: "Kruskal, stop when comps == K", tasks: ["fin68_nano"] },
  { signal: "minimise bad edges first, then cost", use: "Kruskal sorted by (bad, cost); count bad edges, never add them", tasks: ["fin66_natpark"] },
  { signal: "weighted roads, minimum time", use: "Dijkstra", tasks: ["fin67_coffeecookies"] },
  { signal: "visit an A-shop then a B-shop", use: "Dijkstra from start + multi-source from all B; min d1[a] + dB[a]", tasks: ["fin67_coffeecookies"] },
  { signal: "subsequence appearing twice", use: "LCS(S, S) with i ≠ j", tasks: ["fin68_secret"] },
  { signal: "climb 1..k steps, some steps mandatory", use: "jump DP, break at mandatory", tasks: ["fin_numbers"] },
  { signal: "cannot repeat the same choice twice in a row", use: "DP on last choice, keep best + second best", tasks: ["fin66_rock"] },
  { signal: "longest non-decreasing / non-increasing chain + extra rule", use: "O(N²) LIS DP", tasks: ["fin67_party"] },
  { signal: "exact amount, unlimited package types, min cost", use: "unbounded knapsack", tasks: ["fin68_packages"] },
  { signal: "cheapest / best rectangle in a small grid", use: "2D prefix sums + all rectangles", tasks: ["fin_bestprice"] },
  { signal: "max non-overlapping intervals", use: "sort by end, greedy", tasks: ["fin63_necklace"] },
  { signal: "cover points with radius-R stations / length-L fences", use: "greedy: start at first uncovered", tasks: ["fin61_fire", "fin64_fences"] },
  { signal: "gas stations, fewest stops", use: "greedy farthest reach (or O(N²) DP)", tasks: ["fin65_walk"] },
  { signal: "the statement spells out a greedy rule", use: "just simulate it", tasks: ["fin62_coupons", "fin_easylife"] },
  { signal: "count pairs with sum in a range", use: "sort + two pointers, f(hi) − f(lo − 1)", tasks: ["fin65_pair"] },
  { signal: "max items with max − min ≤ L", use: "sort + sliding window", tasks: ["fin67_smallranges"] },
  { signal: "most expensive item ≤ some value", use: "upper_bound − 1", tasks: ["fin64_matchingitems"] },
  { signal: "exists a LATER element ≥ …", use: "suffix max from the right", tasks: ["fin682_improvement"] },
  { signal: "most frequent / appears ≥ 3 times", use: "count array or map", tasks: ["fin66_food", "fin63_tripple"] },
  { signal: "most frequent difference / derived value in a small range", use: "count array indexed by the value, smallest on ties", tasks: ["fin61_codes"] },
  { signal: "pairs summing to L with a condition", use: "hash map of complements", tasks: ["fin62_nicepair"] },
  { signal: "two equal values with nothing equal in between", use: "last[value] array", tasks: ["fin64_banner", "fin64_banner2"] },
  { signal: "repeatedly take the largest", use: "priority_queue", tasks: ["fin59_water"] },
  { signal: "smallest value ≥ Y, then remove it", use: "std::set + lower_bound + erase", tasks: ["fin_smartphone"] },
  { signal: "N ≤ 1000, simple rule", use: "brute force O(N²)", tasks: ["fin59_ad", "fin_circle"] },
  { signal: "circular array", use: "index (s + i) % n, or double the array", tasks: ["fin_circle"] },
  { signal: "compare averages", use: "compare sums (same denominator)", tasks: ["fin2_good"] },
];

// Input order per task, in reading order ("·" = next line(s); "M × (A B C)" = M lines of A B C).
// Taken from the tested solutions. Shown under each task in the pattern finder.
export const inputFormats: Record<string, string> = {
  fin65_tunnel: "N M · M × (A B H) · S T C — nodes 1..N",
  fin59_sky: "N M L S T · N heights · M × (A B) — nodes 1..N",
  fin64_buses: "N M Q · N heights · M × (A B) · Q × (S T P) — nodes 1..N",
  fin64_trains: "N M Q · M × (A B C) · Q × (L S T), level FIRST — nodes 1..N",
  fin_tour: "N M K · M × (C D H) · K × (X Y Z) — nodes 1..N",
  fin62_delivery: "N M K · M × (A B C) · K warehouses · T H — nodes 1..N",
  fin63_connect: "L N T, length FIRST · N words · T × (w1 w2)",
  fin61_roads: "N M S Q · M × (X Y L) · Q × (A B) — nodes 1..N",
  fin68_nano: "N M K · M × (A B C) — nodes 1..N",
  fin66_natpark: "N M · M × (A B C), C = −1 is forest — nodes 1..N",
  fin67_coffeecookies: "N M K · N shop types (0/1/2) · M × (A B W) — home is node 1",
  fin68_secret: "one string S",
  fin_numbers: "N · N values · N mandatory flags (0/1) — steps 1..N",
  fin66_rock: "N K · N opponent plays (actions 1..K)",
  fin67_party: "N · N × (Y C) — LED i is at x = i",
  fin68_packages: "N K · K × (B C)",
  fin_bestprice: "R C A · R rows of C prices",
  fin63_necklace: "N M · M × (a b), inclusive — gems 1..N",
  fin61_fire: "N R · N sorted positions",
  fin64_fences: "N L · N × (S T), sorted",
  fin65_walk: "N Z D E · N station positions",
  fin62_coupons: "N W · N coupon values",
  fin_easylife: "N · N × (A B H) — days 1..31",
  fin64_banner2: "N K · N heights",
  fin64_banner: "N · N heights",
  fin65_pair: "N G T · N sorted values",
  fin67_smallranges: "N L · N prices",
  fin64_matchingitems: "N Q · N prices · Q × (X Y) — items 1..N, print a 1-based index",
  fin682_improvement: "N · N scores",
  fin62_nicepair: "N L · N × (W colour)",
  fin66_food: "N · N menu numbers",
  fin63_tripple: "N · N values",
  fin61_codes: "N · N values in [0, 20000]",
  fin59_water: "N M · N amounts · M drink amounts",
  fin_smartphone: "N K · N × (cpu mem screen price) · K × (X Y)",
  fin59_ad: "N · N × (K M) · L · L × (s t) — slots 1..N",
  fin2_good: "N M · N rows of M values",
  fin_circle: "N H · N costs",
};

export const limits = [
  { n: "20 (grid 20×20)", allowed: "O(N⁴), 2^N", example: "all rectangles, brute force" },
  { n: "500", allowed: "O(N²) – O(N³)", example: "LCS-style DP" },
  { n: "1,000 – 3,000", allowed: "O(N²), BFS per query (Q ≤ 10)", example: "LIS DP, brute-force scan" },
  { n: "1e5 – 2e5", allowed: "O(N log N)", example: "sort, set, heap, Dijkstra, DSU" },
  { n: "1e8 (positions only)", allowed: "never loop over it", example: "work with interval endpoints" },
];

export interface Template {
  id: string;
  title: string;
  note?: string;
  code: string;
}

export interface TemplateGroup {
  id: string;
  title: string;
  intro: string;
  templates: Template[];
}

export const templateGroups: TemplateGroup[] = [
  {
    id: "skeleton",
    title: "Submission skeleton",
    intro: "About 1e8 simple operations fit in 1 second. int holds about 2.1e9; use long long for sums, products and pair counts. Every template below assumes this file: n, m, g, a and INF are the globals declared here, and arrays are 0-based unless the template says otherwise.",
    templates: [
      {
        id: "skeleton",
        title: "Starting file",
        note: "Paste helper functions (bfs, dijkstra, DSU, …) between the globals and main(). Paste the 'in main' parts inside main().",
        code: String.raw`#include <bits/stdc++.h>
using namespace std;

typedef long long ll;

// safe to add two of these without overflow
const ll INF = LLONG_MAX / 4;

// globals: every template on this page uses these names
int n, m;
vector<vector<pair<int,int>>> g;   // graph: g[u] = list of {v, w}, nodes 1..n
vector<ll> a;                      // the input array, 0-based: a[0..n-1]

// vectors are fine anywhere; a big plain array (int dp[5000][5000])
// must be GLOBAL, because local variables live on the small stack

// ---- paste helper functions here ----

int main() {
    // fast cin/cout - do NOT mix with scanf/printf after this
    ios_base::sync_with_stdio(false);
    cin.tie(0);

    cin >> n;
    a.assign(n, 0);
    for (int i = 0; i < n; i++) {
        cin >> a[i];
    }

    // ... solve ...

    // use "\n", not endl (endl flushes = slow)
    cout << "\n";
}`,
      },
    ],
  },
  {
    id: "io",
    title: "Input and output",
    intro: "cin >> skips spaces AND newlines, so it does not matter whether numbers are on one line or many. Only getline cares about lines.",
    templates: [
      {
        id: "read-eof",
        title: "Read until the input ends (no count given)",
        code: String.raw`// cin >> x is false once there is nothing left to read
vector<ll> v;
ll x;
while (cin >> x) {
    v.push_back(x);
}

// pairs until end of input
int p, q;
while (cin >> p >> q) {
    // ... handle one pair ...
}`,
      },
      {
        id: "read-grid",
        title: "Read a character grid / a table of numbers",
        code: String.raw`// R rows of characters with no spaces, e.g. "#..#."
int R, C;
cin >> R >> C;
vector<string> grid(R);
for (auto &row : grid) {
    cin >> row;            // grid[r][c] is one char
}

// R x C numbers
vector<vector<ll>> t(R, vector<ll>(C));
for (int r = 0; r < R; r++) {
    for (int c = 0; c < C; c++) {
        cin >> t[r][c];
    }
}`,
      },
      {
        id: "read-lines",
        title: "Read words and whole lines",
        code: String.raw`// one word (stops at a space or newline)
string w;
cin >> w;

// a whole line, spaces included
cin >> n;
cin.ignore();              // eat the '\n' left after n - otherwise getline reads ""
string line;
getline(cin, line);

// split a line into numbers
stringstream ss(line);
vector<ll> nums;
ll y;
while (ss >> y) {
    nums.push_back(y);
}

// characters of a string
for (char ch : w) {
    int digit = ch - '0';      // '7' -> 7
    int letter = ch - 'A';     // 'C' -> 2 (uppercase)
}`,
      },
      {
        id: "print",
        title: "Printing",
        code: String.raw`// numbers on one line, separated by spaces
for (int i = 0; i < (int)v.size(); i++) {
    if (i > 0) cout << ' ';
    cout << v[i];
}
cout << "\n";

// one per line
for (ll x : v) {
    cout << x << "\n";
}

// yes / no (copy the exact spelling from the statement)
bool possible = true;
cout << (possible ? "yes" : "no") << "\n";

// decimals: always 2 digits after the point -> 3.14
double avg = 3.14159;
cout << fixed << setprecision(2) << avg << "\n";

// unreachable / impossible: print what the statement asks for
// (BFS gives -1 already; Dijkstra gives INF -> convert)
ll dist = INF;
cout << (dist >= INF ? -1 : dist) << "\n";`,
      },
    ],
  },
  {
    id: "graphs",
    title: "Graphs",
    intro: "Unweighted → BFS, weighted → Dijkstra, many 'connected?' queries → DSU, 'connect all cheaply' → Kruskal.",
    templates: [
      {
        id: "read-graph",
        title: "Read the graph",
        note: "n, m and g are the skeleton's globals. Nodes are 1..n, so g gets n + 1 slots.",
        code: String.raw`// in main:
cin >> n >> m;
g.assign(n + 1, {});
for (int i = 0; i < m; i++) {
    int a, b, w;
    cin >> a >> b >> w;
    g[a].push_back({b, w});
    // drop the next line if the road is one-way
    g[b].push_back({a, w});
}

// input has NO weight (just "a b")? store weight 0 so the
// bfs() below still works unchanged:
//     cin >> a >> b;
//     g[a].push_back({b, 0});
//     g[b].push_back({a, 0});`,
      },
      {
        id: "bfs",
        title: "BFS: filtered, directed rule, multi-source",
        note: "Put the edge rule in ok(). Pass several sources for 'from any warehouse'. d[v] = -1 means unreachable. Uses the globals n and g.",
        code: String.raw`// helper function (above main)
// function<...> accepts any lambda; slightly slower than a hand-written
// check, but irrelevant at N <= 2e5
vector<int> bfs(vector<int> src, function<bool(int,int,int)> ok) {
    vector<int> d(n + 1, -1);
    queue<int> q;
    for (int s : src) {
        if (d[s] < 0) {
            d[s] = 0;
            q.push(s);
        }
    }
    while (!q.empty()) {
        int u = q.front();
        q.pop();
        for (auto [v, w] : g[u]) {
            if (d[v] < 0 && ok(u, v, w)) {
                d[v] = d[u] + 1;
                q.push(v);
            }
        }
    }
    return d;
}

// ---- in main (s, minW, h, L, warehouses are your own variables) ----

// edge usable if w >= minW
auto d1 = bfs({s}, [&](int u, int v, int w) {
    return w >= minW;
});

// going up at most L (directed rule)
auto d2 = bfs({s}, [&](int u, int v, int w) {
    return h[v] <= h[u] + L;
});

// from any warehouse, every road allowed
auto d3 = bfs(warehouses, [](int u, int v, int w) {
    return true;
});`,
      },
      {
        id: "grid-bfs",
        title: "Grid BFS (4 directions)",
        note: "Cells are 0-based (r, c). dist[r][c] = -1 means unreachable.",
        code: String.raw`// globals
int R, C;
vector<string> grid;   // grid[r][c]; '#' = wall

int dr[] = {-1, 1, 0, 0};
int dc[] = {0, 0, -1, 1};

// helper function (above main)
vector<vector<int>> gridBfs(int sr, int sc) {
    vector<vector<int>> dist(R, vector<int>(C, -1));
    queue<pair<int,int>> q;
    dist[sr][sc] = 0;
    q.push({sr, sc});
    while (!q.empty()) {
        auto [r, c] = q.front();
        q.pop();
        for (int k = 0; k < 4; k++) {
            int nr = r + dr[k];
            int nc = c + dc[k];

            // outside the grid
            if (nr < 0 || nr >= R || nc < 0 || nc >= C) continue;
            // wall, or already visited
            if (grid[nr][nc] == '#' || dist[nr][nc] != -1) continue;

            dist[nr][nc] = dist[r][c] + 1;
            q.push({nr, nc});
        }
    }
    return dist;
}

// ---- in main ----
cin >> R >> C;
grid.resize(R);
for (auto &row : grid) {
    cin >> row;
}
auto dist = gridBfs(0, 0);`,
      },
      {
        id: "dsu",
        title: "Union-Find (DSU)",
        code: String.raw`struct DSU {
    vector<int> p, sz;
    int comps;

    DSU(int n) : p(n + 1), sz(n + 1, 1), comps(n) {
        iota(p.begin(), p.end(), 0);
    }

    int find(int x) {
        if (p[x] == x) return x;
        return p[x] = find(p[x]);
    }

    bool unite(int a, int b) {
        a = find(a);
        b = find(b);
        if (a == b) return false;
        if (sz[a] < sz[b]) swap(a, b);
        p[b] = a;
        sz[a] += sz[b];
        comps--;
        return true;
    }
};`,
      },
      {
        id: "kruskal",
        title: "Kruskal MST (+ the fin twists)",
        note: "Needs the DSU struct above main. K is your own variable.",
        code: String.raw`// ---- in main ----
// each edge stored as {cost, u, v} so sort() orders by cost
vector<array<ll,3>> e(m);
for (auto &x : e) {
    cin >> x[1] >> x[2] >> x[0];
}
sort(e.begin(), e.end());

DSU d(n);
ll cost = 0;
ll heaviest = 0;     // most expensive edge taken
int used = 0;        // edges taken (N - 1 for a full MST)
for (auto &x : e) {
    // twist 1: stop at K groups (K = 1 for a normal MST)
    if (d.comps == K) break;
    if (d.unite(x[1], x[2])) {
        cost += x[0];
        heaviest = max(heaviest, x[0]);
        used++;
    }
}

// graph not connected -> no spanning tree exists
if (d.comps > K) {
    cout << -1 << "\n";   // print what the statement asks for
}

// maximum spanning tree -> sort(e.rbegin(), e.rend())

// twist 2: "minimise bad edges first, then cost" (fin66_natpark)
// store {bad, cost, u, v}: sort() puts every good edge (bad = 0) first.
// Sorting by cost 1e18 for bad edges also works (the tested solution
// does it), but then COUNT them; adding ~9 of them overflows long long.
vector<array<ll,4>> e2(m);
for (auto &x : e2) {
    cin >> x[2] >> x[3] >> x[1] >> x[0];   // x[0] = 1 if bad, else 0
}
sort(e2.begin(), e2.end());

DSU d2(n);
ll badUsed = 0, cost2 = 0;
for (auto &x : e2) {
    if (d2.unite(x[2], x[3])) {
        badUsed += x[0];
        cost2 += x[1];
    }
}`,
      },
      {
        id: "mst-variants",
        title: "MST variants: forced edges, virtual node, K groups",
        note: "e is the sorted {cost, u, v} list from the Kruskal template. mustUse, P and K are your own variables.",
        code: String.raw`// 1) some roads MUST be used (already built, or the statement says so):
//    unite them first and pay for them, then run Kruskal as usual
vector<array<ll,3>> mustUse;   // {u, v, cost}
DSU dF(n);
ll costF = 0;
for (auto [u, v, c] : mustUse) {
    dF.unite(u, v);        // paid even if it closes a cycle
    costF += c;
}
for (auto &x : e) {
    if (dF.unite(x[1], x[2])) costF += x[0];
}
// already-built roads that are FREE: just give them cost 0

// 2) "build a power plant at node i for P[i], OR connect to a node
//    that has power": add a virtual node 0 joined to every i at P[i]
DSU dP(n);                 // DSU(n) already has slot 0
vector<array<ll,3>> eP = e;
for (int i = 1; i <= n; i++) {
    eP.push_back({P[i], 0, i});
}
sort(eP.begin(), eP.end());
ll costP = 0;
for (auto &x : eP) {
    if (dP.unite(x[1], x[2])) costP += x[0];
}
// node 0 is one extra node: everything is connected when dP.comps == 0
// (comps started at n, and n merges are needed for n + 1 nodes)

// 3) K groups with the cheapest total: run Kruskal and stop when
//    comps == K. Same as the MST minus its K - 1 most expensive edges.

// 4) is edge (u, v, c) in SOME MST? unite every edge with cost < c,
//    then: yes iff find(u) != find(v)`,
      },
      {
        id: "dsu-offline",
        title: "Q threshold queries with one DSU (offline)",
        note: "'Can A reach B using only roads with w ≤ lim?' with a different lim per query and Q up to 1e5. Needs the DSU struct.",
        code: String.raw`// edges {w, u, v} sorted by w; queries {lim, a, b, index} sorted by lim
vector<array<ll,3>> e(m);
for (auto &x : e) {
    cin >> x[1] >> x[2] >> x[0];
}
sort(e.begin(), e.end());

int Q;
cin >> Q;
vector<array<ll,4>> qs(Q);
for (int i = 0; i < Q; i++) {
    cin >> qs[i][1] >> qs[i][2] >> qs[i][0];   // a b lim: check the order!
    qs[i][3] = i;
}
sort(qs.begin(), qs.end());

DSU d(n);
vector<bool> ans(Q);
int k = 0;
for (auto &q : qs) {
    // add every edge that this (and every later) query allows
    while (k < m && e[k][0] <= q[0]) {
        d.unite(e[k][1], e[k][2]);
        k++;
    }
    ans[q[3]] = d.find(q[1]) == d.find(q[2]);
}
for (bool ok : ans) {
    cout << (ok ? "yes" : "no") << "\n";
}

// rule "w >= lim" (tall enough, strong enough): sort BOTH descending
// (sort(x.rbegin(), x.rend())) and use e[k][0] >= q[0]

// smallest possible "largest edge" on a path A -> B (minimax path):
// the w of the edge whose unite() first makes find(A) == find(B)`,
      },
      {
        id: "prim",
        title: "Prim O(N²): MST when every pair can be joined",
        note: "For N points where any two may be connected (cost from coordinates). Never stores the N² edges. Nodes 0-based; cost(u, v) is your own function.",
        code: String.raw`// cost(u, v): e.g. abs(x[u] - x[v]) + abs(y[u] - y[v])
vector<ll> best(n, INF);   // cheapest edge from v into the tree
vector<char> inTree(n, 0);
best[0] = 0;
ll total = 0;
for (int it = 0; it < n; it++) {
    // closest node not yet in the tree
    int u = -1;
    for (int v = 0; v < n; v++) {
        if (!inTree[v] && (u == -1 || best[v] < best[u])) u = v;
    }
    inTree[u] = 1;
    total += best[u];
    for (int v = 0; v < n; v++) {
        if (!inTree[v]) best[v] = min(best[v], cost(u, v));
    }
}
// Euclidean distance: keep best[] as double, or compare squared
// distances and add sqrt(best[u]) to a double total`,
      },
      {
        id: "dijkstra",
        title: "Dijkstra (multi-source ready)",
        note: "Uses the globals n, g and INF. d[v] == INF means unreachable.",
        code: String.raw`// helper function (above main)
vector<ll> dijkstra(vector<int> src) {
    vector<ll> d(n + 1, INF);
    priority_queue<pair<ll,int>,
                   vector<pair<ll,int>>,
                   greater<>> pq;
    for (int s : src) {
        d[s] = 0;
        pq.push({0, s});
    }
    while (!pq.empty()) {
        auto [du, u] = pq.top();
        pq.pop();
        // skip stale entries
        if (du > d[u]) continue;
        for (auto [v, w] : g[u]) {
            if (du + w < d[v]) {
                d[v] = du + w;
                pq.push({d[v], v});
            }
        }
    }
    return d;
}

// "go to an A, then a B" (undirected graph):
//   d1 = dijkstra({start});
//   dB = dijkstra(allB);
//   answer = min over A-nodes a of d1[a] + dB[a]`,
      },
    ],
  },
  {
    id: "dp",
    title: "Dynamic programming",
    intro: "Write the state as one sentence before coding. If greedy looks right, try to break it on a small case first.",
    templates: [
      {
        id: "lis",
        title: "LIS (longest increasing subsequence)",
        code: String.raw`// O(N^2) - use when there is an extra rule (colour, both directions)
// fin67_party
vector<int> up(n, 1);
for (int i = 0; i < n; i++) {
    for (int j = 0; j < i; j++) {
        if (a[j] <= a[i] /* && extra rule */) {
            up[i] = max(up[i], up[j] + 1);
        }
    }
}
// answer: max of up[]

// O(N log N) - length only
// upper_bound = non-decreasing, lower_bound = strictly increasing
vector<ll> t;
for (ll x : a) {
    auto it = upper_bound(t.begin(), t.end(), x);
    if (it == t.end()) t.push_back(x);
    else *it = x;
}
// answer: t.size()`,
      },
      {
        id: "lcs",
        title: "LCS (and the 'appears twice' trick)",
        note: "The strings are 0-based; dp is 1 bigger in each direction so row 0 and column 0 mean 'empty prefix'.",
        code: String.raw`// dp[i][j] = LCS of s[0..i-1] and t[0..j-1]
int A = s.size(), B = t.size();
vector<vector<int>> dp(A + 1, vector<int>(B + 1, 0));
for (int i = 1; i <= A; i++) {
    for (int j = 1; j <= B; j++) {
        if (s[i-1] == t[j-1]) {
            dp[i][j] = dp[i-1][j-1] + 1;
        } else {
            dp[i][j] = max(dp[i-1][j], dp[i][j-1]);
        }
    }
}

// longest subsequence appearing twice (fin68_secret):
//   use t = s, and only match when i != j`,
      },
      {
        id: "knapsack",
        title: "Knapsacks and coins",
        note: "k item types: w[i] / v[i] (or b[i] / c[i]) are 0-based vectors of size k. dp is indexed by amount 0..W.",
        code: String.raw`// 0/1 knapsack (each item at most once): capacity loop goes DOWN
vector<ll> dp(W + 1, 0);
for (int i = 0; i < k; i++) {
    for (int c = W; c >= w[i]; c--) {
        dp[c] = max(dp[c], dp[c - w[i]] + v[i]);
    }
}

// unbounded, exact amount, MIN cost (fin68_packages): loop goes UP
vector<ll> best(N + 1, INF);
best[0] = 0;
for (int amt = 1; amt <= N; amt++) {
    for (int i = 0; i < k; i++) {
        if (b[i] <= amt && best[amt - b[i]] < INF) {
            best[amt] = min(best[amt], best[amt - b[i]] + c[i]);
        }
    }
}

// number of ways to make S (order doesn't matter): coins in the OUTER loop
vector<ll> ways(S + 1, 0);
ways[0] = 1;
for (int x : coin) {
    for (int s = x; s <= S; s++) {
        ways[s] += ways[s - x];
    }
}

// subset sum reachable? (luggage): loop goes DOWN
vector<char> ok(S + 1, 0);
ok[0] = 1;
for (int x : a) {
    for (int s = S; s >= x; s--) {
        ok[s] |= ok[s - x];
    }
}`,
      },
      {
        id: "jump-dp",
        title: "Jump DP with blocking (fin_numbers)",
        note: "1-BASED: step 0 is the ground, steps are 1..n. Read a and mand with an empty slot 0, as shown.",
        code: String.raw`// read 1-based (slot 0 = the ground, value 0, not mandatory)
a.assign(n + 1, 0);
vector<char> mand(n + 1, 0);
for (int i = 1; i <= n; i++) {
    cin >> a[i];
}

// dp[i] = best total standing on step i; dp[0] = 0 (the ground)
// jumps of 1..4; mandatory steps cannot be jumped over
vector<ll> dp(n + 1, -INF);
dp[0] = 0;
for (int i = 1; i <= n; i++) {
    for (int j = i - 1; j >= max(0, i - 4); j--) {
        if (dp[j] > -INF) {
            dp[i] = max(dp[i], dp[j] + a[i]);
        }
        // cannot come from before a mandatory step
        if (mand[j]) break;
    }
}`,
      },
      {
        id: "best-second",
        title: "'Not the same choice twice in a row' in O(NK) (fin66_rock)",
        code: String.raw`// b1 = best value of the previous round, a1 = the choice that gave it
// b2 = best value using any OTHER choice
ll b1 = 0, b2 = 0;
int a1 = 0;
for (int i = 0; i < n; i++) {
    // -INF, not LLONG_MIN: adding gain() to LLONG_MIN would overflow
    ll n1 = -INF, n2 = -INF;
    int na = -1;
    for (int a = 1; a <= K; a++) {
        ll prev = (a == a1) ? b2 : b1;
        ll v = gain(a, i) + prev;
        if (v > n1) {
            n2 = n1;
            n1 = v;
            na = a;
        } else if (v > n2) {
            n2 = v;
        }
    }
    b1 = n1;
    b2 = n2;
    a1 = na;
}
// answer: b1`,
      },
      {
        id: "wis",
        title: "Weighted interval scheduling",
        code: String.raw`// each job stored as {end, start, weight} so sort() orders by end
vector<array<ll,3>> job(n);
for (auto &j : job) {
    cin >> j[1] >> j[0] >> j[2];
}
sort(job.begin(), job.end());

vector<ll> ends(n), dp(n + 1, 0);
for (int i = 0; i < n; i++) {
    ends[i] = job[i][0];
}

for (int i = 1; i <= n; i++) {
    ll start = job[i-1][1];
    ll weight = job[i-1][2];
    // p = number of earlier jobs ending <= start
    // (search start - 1 instead if touching is not allowed)
    int p = upper_bound(ends.begin(), ends.begin() + i - 1, start)
            - ends.begin();
    dp[i] = max(dp[i-1], weight + dp[p]);
}
// answer: dp[n]`,
      },
      {
        id: "kadane",
        title: "Max subarray (Kadane)",
        code: String.raw`// a is the skeleton's 0-based vector (n >= 1)
ll best = a[0], cur = 0;
for (ll x : a) {
    // extend the current run, or start fresh at x
    cur = max(x, cur + x);
    best = max(best, cur);
}`,
      },
    ],
  },
  {
    id: "greedy",
    title: "Greedy, sorting and searching",
    intro: "Most O(N log N) fin tasks are 'sort, then sweep once'. For covering, start the next piece at the leftmost uncovered thing.",
    templates: [
      {
        id: "interval",
        title: "Interval scheduling (max non-overlapping)",
        code: String.raw`// v = list of {start, end}; sort by END
sort(v.begin(), v.end(), [](auto &x, auto &y) {
    return x.second < y.second;
});

int cnt = 0;
ll last = LLONG_MIN;
for (auto [s, e] : v) {
    // use '>' when ends are inclusive, '>=' if touching is allowed
    if (s > last) {
        cnt++;
        last = e;
    }
}`,
      },
      {
        id: "cover",
        title: "Covering points / segments",
        code: String.raw`int cnt = 0;
ll reach = LLONG_MIN;

// stations of radius R over sorted points x[]
for (ll p : x) {
    if (p > reach) {
        cnt++;
        reach = p + 2 * R;
    }
}

// fences of length L; each house [s, t] must fit inside ONE fence
for (auto [s, t] : house) {
    if (t > reach) {
        cnt++;
        reach = s + L;
    }
}`,
      },
      {
        id: "two-pointers",
        title: "Two pointers: count pairs with sum ≤ X",
        code: String.raw`// number of pairs i < j with x[i] + x[j] <= lim (x sorted)
ll countLE(vector<ll> &x, ll lim) {
    ll c = 0;
    int j = x.size() - 1;
    for (int i = 0; i < (int)x.size(); i++) {
        while (j > i && x[i] + x[j] > lim) j--;
        if (j <= i) break;
        c += j - i;
    }
    return c;
}

// pairs with lo <= sum <= hi:
ll ans = countLE(x, hi) - countLE(x, lo - 1);`,
      },
      {
        id: "window",
        title: "Sliding window: max items with max − min ≤ L",
        code: String.raw`sort(x.begin(), x.end());
int best = 0;
for (int l = 0, r = 0; r < n; r++) {
    // shrink from the left until the window is valid
    while (x[r] - x[l] > L) l++;
    best = max(best, r - l + 1);
}`,
      },
      {
        id: "binary-search",
        title: "Binary search",
        code: String.raw`// on a sorted vector p (0-based)
// first index with p[i] >= v
int i1 = lower_bound(p.begin(), p.end(), v) - p.begin();
// first index with p[i] > v
int i2 = upper_bound(p.begin(), p.end(), v) - p.begin();

// last index with p[i] <= v : i2 - 1   (1-based answer = i2)
// how many times v appears  : i2 - i1

// binary search on the ANSWER (uva11413)
// find the smallest x where can(x) is true; can() must be monotone
ll lo = 0, hi = 2e18;
while (lo < hi) {
    ll mid = lo + (hi - lo) / 2;
    if (can(mid)) hi = mid;
    else lo = mid + 1;
}
// answer: lo`,
      },
      {
        id: "prefix",
        title: "Prefix sums",
        note: "Input is 0-based; P has one extra slot at the front (P[0] = 0) so no special case is needed for l = 0.",
        code: String.raw`// 1D: P[i] = a[0] + ... + a[i-1]
vector<ll> P(n + 1, 0);
for (int i = 0; i < n; i++) {
    P[i+1] = P[i] + a[i];
}
// sum of a[l..r] (inclusive) = P[r+1] - P[l]

// 2D: cell[r][c] is an R x C grid (0-based); Q is (R+1) x (C+1)
vector<vector<ll>> Q(R + 1, vector<ll>(C + 1, 0));
for (int i = 0; i < R; i++) {
    for (int j = 0; j < C; j++) {
        Q[i+1][j+1] = cell[i][j] + Q[i][j+1] + Q[i+1][j] - Q[i][j];
    }
}

// sum of rows r1..r2, columns c1..c2 (inclusive) in O(1)
ll rect = Q[r2+1][c2+1]
        - Q[r1][c2+1]
        - Q[r2+1][c1]
        + Q[r1][c1];`,
      },
      {
        id: "scan",
        title: "Scan tricks",
        code: String.raw`// "exists a LATER element >= k * x" (fin682_improvement):
// scan from the right, keeping the max of everything after i
ll mx = LLONG_MIN;
for (int i = n - 1; i >= 0; i--) {
    // ... use mx here (it holds the max of a[i+1..n-1]) ...
    mx = max(mx, a[i]);
}

// "two equal values with none in between" (fin64_banner):
// remember the last position of each value
// (use an array if values <= 1e6; pad it when indexing value +- K)
unordered_map<ll,int> last;
int best = 0;
for (int i = 0; i < n; i++) {
    if (last.count(a[i])) {
        best = max(best, i - last[a[i]]);
    }
    last[a[i]] = i;
}

// circular array: use index (s + k) % n, or append a copy of the array`,
      },
    ],
  },
];

export const stl = [
  { need: "repeatedly take the largest", container: "priority_queue<ll>", calls: "push, top, pop · min-heap: priority_queue<T, vector<T>, greater<T>>" },
  { need: "smallest ≥ Y, then remove it", container: "set<pair<ll,int>>", calls: "auto it = s.lower_bound({Y, INT_MIN}); if (it != s.end()) s.erase(it);" },
  { need: "sorted with duplicates", container: "multiset<ll>", calls: "insert · erase(find(x)) removes ONE copy" },
  { need: "count values up to 1e9", container: "map<int,int> / unordered_map", calls: "c[x]++, count(x)" },
  { need: "count values up to 1e6", container: "int cnt[1000005] (global)", calls: "cnt[x]++" },
  { need: "sort by a custom rule", container: "sort + lambda", calls: "sort(v.begin(), v.end(), [](auto &a, auto &b) { return a.second < b.second; })" },
  { need: "remove duplicates", container: "sort + unique", calls: "v.erase(unique(v.begin(), v.end()), v.end())" },
  { need: "fill / sum", container: "fill, iota, accumulate", calls: "accumulate(v.begin(), v.end(), 0LL) — note 0LL" },
];

export const syntax = [
  { see: "typedef long long ll;", means: "ll is a short name for the 64-bit integer (up to about 9.2e18)." },
  { see: "0LL, 1LL << 40", means: "LL makes the literal 64-bit. Plain 0 is an int." },
  { see: "vector<int> d(n + 1, -1);", means: "n + 1 slots, every one set to -1." },
  { see: "vector<vector<ll>> dp(R, vector<ll>(C, 0));", means: "R × C 2D table filled with 0." },
  { see: "for (int x : v)", means: "loop over the values of v (x is a copy)." },
  { see: "for (auto &x : v)", means: "& = x IS the element, so changing x changes v (and no copy is made)." },
  { see: "auto [v, w] = p;  /  for (auto [v, w] : g[u])", means: "unpack a pair / array into two names (C++17)." },
  { see: "p.first, p.second", means: "the two halves of a pair, if you do not unpack it." },
  { see: "[&](int u, int v) { return ...; }", means: "a lambda: a small function written inline. [&] lets it read and change variables around it; [] sees nothing outside." },
  { see: "function<bool(int,int,int)> ok", means: "a parameter that accepts any function taking three ints and returning bool, e.g. a lambda." },
  { see: "v.begin(), v.end()", means: "iterators: 'positions' at the first element and one PAST the last. Most algorithms take this pair." },
  { see: "*it", means: "the value at iterator it. Never do this when it == v.end()." },
  { see: "it - v.begin()", means: "turn a vector iterator into an index." },
  { see: "priority_queue<T, vector<T>, greater<T>>", means: "a MIN-heap. The plain priority_queue<T> is a MAX-heap." },
  { see: "array<ll,3> x;  x[0]", means: "fixed-size array that can be sorted, compared and stored in a vector. sort() compares x[0] first, then x[1], …" },
  { see: "struct DSU { ... };  DSU d(n);", means: "a small class; DSU(int n) : ... is the constructor that runs on DSU d(n)." },
  { see: "(cond) ? x : y", means: "x if cond is true, otherwise y." },
];

export const cppTraps = [
  { trap: "min(x, y) / max(x, y) where one is ll and the other int does NOT compile ('no matching function').", fix: "min<ll>(x, y), or make both ll." },
  { trap: "a * b with two ints overflows BEFORE it is stored in the ll.", fix: "ll r = (ll)a * b;" },
  { trap: "std::lower_bound(s.begin(), s.end(), x) on a set or map is O(N).", fix: "s.lower_bound(x) (the member function) is O(log N)." },
  { trap: "*it when it == s.end() crashes or returns garbage.", fix: "Check if (it != s.end()) first. For 'largest ≤ x' also check it != s.begin() before --it." },
  { trap: "v.size() is unsigned: v.size() - 1 on an empty vector is about 1.8e19, and i < v.size() - 1 loops forever.", fix: "(int)v.size() - 1." },
  { trap: "m[x] on a map INSERTS x with value 0 if it is missing.", fix: "Use m.count(x) or m.find(x) to only check." },
  { trap: "memset(d, 5, sizeof d) does not fill with 5 (it sets every BYTE).", fix: "memset only for 0 and -1; otherwise fill(d, d + n, 5) or vector<int> d(n, 5)." },
  { trap: "getline right after cin >> n reads an empty line.", fix: "cin.ignore() (or cin >> ws) before getline." },
  { trap: "Several test cases: globals keep last test's data.", fix: "g.assign(n + 1, {}), d.assign(...), cnt reset at the start of every test." },
  { trap: "int dp[5000][5000] inside main crashes (stack overflow) before printing anything.", fix: "Make it global, or use vector." },
  { trap: "Mixing 0-based and 1-based arrays gives off-by-one answers with no error.", fix: "Write the range next to each array: // a[0..n-1], nodes 1..n." },
  { trap: "-7 % 3 is -1 in C++, not 2.", fix: "((x % M) + M) % M for a non-negative result." },
];

export const pitfalls = [
  "long long for anything that can pass 2.1e9: sums, pair counts, x + 2R, d[u] + w.",
  "accumulate(…, 0) sums in int; write 0LL.",
  "Check the input order on every line (fin64_trains reads L S T; fin63_connect reads L before N). The pattern finder lists the order for every past task.",
  "Height and power rules make two-way roads one-way inside BFS.",
  "Q up to 1e5 queries means precompute (DSU or one BFS), not a search per query.",
  "Arrays indexed by value ± K need padding (fin64_banner2).",
  "Duplicates: std::set drops them; use multiset or priority_queue (fin59_water).",
  "Take the modulo after every addition (fin59_water, mod 7919).",
  "Compare averages by comparing sums when the denominators are equal (fin2_good).",
  "Read the tie rule (smallest value, topmost row, leftmost column) and use strict < or ≤ to match it.",
  "Print the impossible case exactly: -1, no, or 0.",
  "Big arrays global; fast I/O; \"\\n\" not endl.",
  "Test every example in the PDF before submitting.",
];

export const references = [
  { label: "cppreference — algorithm library", href: "https://en.cppreference.com/w/cpp/algorithm" },
  { label: "cp-algorithms (DSU, Dijkstra, MST, LIS, binary search)", href: "https://cp-algorithms.com/" },
  { label: "Google without AI (from the grader announcement)", href: "https://www.google.com/search?udm=14&q=" },
];

export interface ConceptPart {
  heading: string;
  items: string[];
  ordered?: boolean;
}

export interface Concept {
  id: string;
  title: string;
  /** What the technique is, in plain words. */
  idea: string;
  parts: ConceptPart[];
  /** Why it gives the right answer, if that is not obvious. */
  why?: string;
  complexity: string;
  /** Template ids (t-…) or section ids (stl, traps) to link to. */
  templates: string[];
  tasks: string[];
}

export const concepts: Concept[] = [
  {
    id: "bfs",
    title: "BFS (graph reachability, fewest edges)",
    idea: "BFS explores the graph in layers: first every node one edge from the start, then every node two edges away, and so on. The first time it reaches a node is along a path with the fewest edges, so when every edge costs the same, BFS gives shortest distances.",
    parts: [
      {
        heading: "How it works",
        ordered: true,
        items: [
          "Set d[v] = -1 for every node (unvisited), d[s] = 0, and push s into a queue.",
          "Pop u. For each neighbour v with d[v] == -1 that the rule allows, set d[v] = d[u] + 1 and push v.",
          "Mark a node when you PUSH it, not when you pop it, so every node enters the queue once.",
          "When the queue is empty, d[t] is the answer; -1 means unreachable.",
        ],
      },
      {
        heading: "Variants in the fin tasks",
        items: [
          "Filtered edges: skip roads that break the rule (car height, train level, bus power). fin65_tunnel, fin64_trains, fin_tour.",
          "Direction-dependent rule: a two-way road can be usable only one way (going up costs, going down is free). Check the rule for the step u → v inside the loop, not when reading the edge. fin59_sky, fin64_buses.",
          "Multi-source: push every start at distance 0; d[v] becomes the distance to the NEAREST source. fin62_delivery.",
          "Implicit graph: you build the edges yourself (words that differ in one letter, grid cells). fin63_connect.",
          "Yes/no reachability only: a visited[] array is enough.",
          "Several queries: one BFS per query is fine only if Q × (N + M) stays under about 1e8. Otherwise precompute with DSU.",
        ],
      },
      {
        heading: "Spot it when the statement says",
        items: [
          "\"minimum number of roads / moves / tunnels / transfers\"",
          "\"is it possible to get from S to T\"",
          "every move costs the same (or costs nothing, and only reachability matters)",
          "a grid with walls and 4-direction moves",
        ],
      },
      {
        heading: "Common mistakes",
        items: [
          "Edges with different weights: BFS is wrong, use Dijkstra.",
          "Marking visited on pop: nodes enter the queue many times and the program gets too slow.",
          "Not resetting d[] (or visited[]) between queries.",
          "Applying a direction-dependent rule when reading edges, which wrongly blocks the road in both directions.",
        ],
      },
    ],
    complexity: "O(N + M) per BFS.",
    templates: ["read-graph", "bfs", "grid-bfs"],
    tasks: ["fin65_tunnel", "fin59_sky", "fin64_buses", "fin64_trains", "fin_tour", "fin62_delivery", "fin63_connect"],
  },
  {
    id: "dsu",
    title: "Union-Find (DSU)",
    idea: "Union-Find keeps the nodes split into groups (connected components). Every group has one representative, its root. find(x) returns the root of x's group; unite(a, b) merges two groups. With path compression and union by size, both are practically O(1).",
    parts: [
      {
        heading: "How it works",
        ordered: true,
        items: [
          "Start with p[x] = x: every node is its own group.",
          "find(x) follows parents up to the root and then points every node on the way straight at the root (path compression).",
          "unite(a, b) finds both roots; if they differ, hang the smaller group under the larger one and decrease comps. It returns false when a and b were already together.",
          "a and b are connected exactly when find(a) == find(b). The group size is sz[find(x)].",
        ],
      },
      {
        heading: "Use it for",
        items: [
          "Many 'are A and B connected?' questions under ONE fixed rule: unite all usable edges once, then each question is two find() calls. fin61_roads.",
          "A different limit per question: sort edges and questions by the limit and add edges as the limit grows (offline threshold queries).",
          "Counting groups (comps), finding the largest group, detecting a cycle in an undirected graph (unite returns false).",
          "Kruskal's MST.",
          "Edges that get REMOVED over time: DSU cannot split groups, so process the events backwards and add the edges instead.",
        ],
      },
      {
        heading: "Common mistakes",
        items: [
          "Writing p[a] = b instead of uniting the roots: p[find(a)] = find(b). Use the struct's unite().",
          "Comparing p[a] == p[b] instead of find(a) == find(b).",
          "Expecting distances: DSU only answers connected yes/no. For 'how many roads', use BFS.",
        ],
      },
    ],
    complexity: "Almost O(1) per find or unite; O(M) to add all edges.",
    templates: ["dsu", "dsu-offline"],
    tasks: ["fin61_roads"],
  },
  {
    id: "mst",
    title: "Minimum spanning tree (Kruskal, Prim)",
    idea: "A spanning tree is a set of N − 1 edges that connects all N nodes without a cycle. The minimum spanning tree (MST) is the spanning tree with the smallest total cost. Kruskal builds it greedily: go through the edges from cheapest to most expensive and take an edge whenever it joins two different groups.",
    parts: [
      {
        heading: "Kruskal step by step",
        ordered: true,
        items: [
          "Store each edge as {cost, u, v} so sort() orders by cost, and sort.",
          "Make a DSU over the nodes.",
          "For each edge in order: if unite(u, v) succeeds, take it and add its cost. If it fails, u and v are already connected and the edge would close a cycle, so skip it.",
          "Stop after N − 1 taken edges, or as soon as comps == K when the task wants K groups.",
          "If comps > 1 at the end, the graph is not connected and no spanning tree exists: print what the statement says (-1, impossible, …).",
        ],
      },
      {
        heading: "Prim (the other algorithm)",
        items: [
          "Grow one tree from node 0. Every step adds the cheapest edge from the tree to a node outside it.",
          "The O(N²) version needs no edge list, which makes it the right choice when every pair of N points can be joined (cost from coordinates): N² edges would be too many to store and sort once N is in the thousands.",
          "With a heap it is O(M log N), the same speed as Kruskal; on an ordinary edge list, just use Kruskal.",
        ],
      },
      {
        heading: "Facts worth knowing",
        items: [
          "An MST has exactly N − 1 edges. A forest of K trees covering all N nodes has N − K edges.",
          "With all costs different the MST is unique. With ties there can be several MSTs, but they all have the same total.",
          "Cheapest way to leave K groups = Kruskal stopped at comps == K = the MST minus its K − 1 most expensive edges. fin68_nano (K = 2).",
          "The MST also minimises the largest edge (minimum bottleneck). The path between A and B inside the MST is the path whose most expensive edge is as small as possible (minimax path).",
          "Maximum spanning tree: sort descending, same code. Its paths maximise the weakest edge (maximin), e.g. the widest route for the biggest truck.",
          "Several priorities ('fewest forest roads, then cheapest'): sort by a tuple {priority 1, priority 2}. Kruskal only needs an order, so it stays correct. fin66_natpark.",
          "Negative costs are fine: Kruskal only compares costs.",
          "Adding the same constant to every cost does not change which edges the MST takes (only the total).",
        ],
      },
      {
        heading: "Variants and what to change",
        items: [
          "Some roads must be used / already exist → unite them first (and pay for them), then run Kruskal. Free existing roads → cost 0.",
          "'Build a plant at node i for P[i], or connect to a node that has one' → virtual node 0 with an edge 0–i of cost P[i]; MST over N + 1 nodes.",
          "Exactly K groups / K clusters → stop when comps == K.",
          "Every pair of points can be joined → Prim O(N²) (Kruskal is fine while N² / 2 edges fit, roughly N ≤ 2000).",
          "Is edge (u, v, c) in some MST? → unite every edge cheaper than c; yes iff u and v are still in different groups.",
          "Q questions 'connected using only edges with w ≤ lim?' → offline: sort the questions by lim and add edges as lim grows.",
        ],
      },
      {
        heading: "Spot it when the statement says",
        items: [
          "\"connect all cities / sites / computers with minimum total cost\"",
          "\"build N − 1 roads so every pair is connected\"",
          "\"split into K groups\", \"exactly K components remain\"",
          "\"minimise the largest edge used\" (bottleneck)",
        ],
      },
      {
        heading: "Common mistakes",
        items: [
          "Confusing MST with shortest path. The MST minimises the TOTAL cost of the whole network; the cheapest route from A to B is Dijkstra, and the MST path between them can be much longer.",
          "Forgetting the disconnected case (comps > 1 at the end).",
          "Summing the cost in int: N − 1 edges of up to 1e9 overflow.",
          "Reading the edge into the wrong slot: x[0] must be the cost, because sort() compares x[0] first.",
          "Adding a huge 'infinite' weight to the total: count those edges separately instead.",
          "Directed graphs: Kruskal and Prim only work on undirected graphs.",
        ],
      },
    ],
    why: "Cut property: split the nodes into any two sides; the cheapest edge crossing the split belongs to some MST. When Kruskal takes an edge, every cheaper edge has already been looked at, so this edge is the cheapest one leaving its group and is always safe to take. Cycle property: the most expensive edge on a cycle is never needed. That is exactly the edge Kruskal skips when unite() fails.",
    complexity: "Kruskal O(M log M) for the sort; the DSU part is about O(M). Prim without a heap: O(N²).",
    templates: ["kruskal", "mst-variants", "dsu-offline", "prim"],
    tasks: ["fin68_nano", "fin66_natpark"],
  },
  {
    id: "dijkstra",
    title: "Dijkstra (weighted shortest paths)",
    idea: "Shortest paths when roads have different non-negative lengths. Always expand the unfinished node with the smallest known distance. Its distance is then final, because every other route to it passes through a node that is already at least as far away.",
    parts: [
      {
        heading: "How it works",
        ordered: true,
        items: [
          "d[v] = INF for every node, d[s] = 0, push {0, s} into a MIN-heap.",
          "Pop {du, u}. If du > d[u], this entry is stale (u was improved after it was pushed): skip it.",
          "Relax every edge u → v with weight w: if du + w < d[v], set d[v] = du + w and push {d[v], v}.",
          "When the heap is empty, d[] holds every shortest distance; INF means unreachable.",
        ],
      },
      {
        heading: "Variants",
        items: [
          "Multi-source: push every source at 0 → distance to the nearest source. fin67_coffeecookies uses it for 'all cookie shops'.",
          "'Go to some A, then to B': d1 from the start and dB from B (or all Bs at once); answer = min over A-nodes a of d1[a] + dB[a]. On a directed graph run the second one on the REVERSED graph.",
          "Path must pass through X: d_s[X] + d_X[t].",
          "Forbidden roads: skip them in the relax loop, like filtered BFS.",
          "Extra state (a coupon used or not, fuel left): make the nodes pairs (node, state), d[u][k].",
          "Print the path: store par[v] = u when relaxing and walk back from t.",
        ],
      },
      {
        heading: "Spot it when the statement says",
        items: ["\"minimum time / cost / distance\" with roads of different lengths", "\"shortest route\" with weights"],
      },
      {
        heading: "Common mistakes",
        items: [
          "Using the default priority_queue: it is a MAX-heap. Use greater<>.",
          "Negative weights: Dijkstra gives wrong answers.",
          "Distances in int: they overflow once paths are long.",
          "No stale check: correct but can be too slow.",
          "Printing INF instead of -1 for unreachable nodes.",
        ],
      },
    ],
    complexity: "O((N + M) log N).",
    templates: ["dijkstra"],
    tasks: ["fin67_coffeecookies"],
  },
  {
    id: "dp",
    title: "Dynamic programming",
    idea: "Split the problem into smaller sub-problems that repeat, store each answer once in a table, and build bigger answers from smaller ones. It works when the best result for a state depends only on a few numbers you can use as an index, not on how you got there.",
    parts: [
      {
        heading: "Five questions to answer before coding",
        ordered: true,
        items: [
          "State: one sentence, e.g. 'dp[i] = best total when standing on step i'.",
          "Transition: what was the LAST decision, and which smaller states does it come from?",
          "Base case: dp[0], the empty prefix, amount 0, …",
          "Order: fill the table so every state you read is already computed.",
          "Answer: which cell (dp[n], the max over all i, dp[A][B], …)?",
        ],
      },
      {
        heading: "Families in the fin tasks",
        items: [
          "Jump / staircase: dp[i] = a[i] + max dp[j] over the allowed j. fin_numbers.",
          "The last choice matters ('not the same twice in a row'): dp over (round, last choice); keep the best and second best to make it O(NK). fin66_rock.",
          "LIS: dp[i] = longest chain ending at i. The O(N²) version allows extra rules. fin67_party.",
          "LCS: dp[i][j] over prefixes of two strings. The 'appears twice' trick compares the string with itself and forbids i == j. fin68_secret.",
          "Knapsack: dp[amount]. 0/1 knapsack loops the capacity DOWN, unbounded knapsack loops UP. fin68_packages.",
          "Prefix sums: precompute so a range or rectangle sum costs O(1). fin_bestprice.",
          "Weighted interval scheduling: sort by end; dp[i] = max(skip job i, its weight + dp[last compatible job]).",
        ],
      },
      {
        heading: "Spot it when the statement says",
        items: [
          "\"maximum / minimum total\" where one choice limits the next ones",
          "\"number of ways\" (often modulo something)",
          "greedy breaks on a small hand-made example",
          "N up to a few thousand with O(N²) allowed",
        ],
      },
      {
        heading: "Common mistakes",
        items: [
          "Unreachable states left at 0 and then used. Start them at -INF (max) or INF (min) and skip them.",
          "Wrong loop direction in knapsack (0/1 vs unbounded).",
          "Off-by-one between the 0-based input and a 1-based dp table.",
          "Forgetting the modulo after every addition when counting ways.",
        ],
      },
    ],
    complexity: "Number of states × cost of one transition.",
    templates: ["jump-dp", "best-second", "lis", "lcs", "knapsack", "wis", "kadane", "prefix"],
    tasks: ["fin_numbers", "fin66_rock", "fin67_party", "fin68_secret", "fin68_packages", "fin_bestprice"],
  },
  {
    id: "greedy",
    title: "Greedy and simulation",
    idea: "Make the locally best choice at each step and never undo it. Greedy is only correct when you can argue that some optimal answer makes the same first choice. If you cannot, look for a small counter-example and switch to DP.",
    parts: [
      {
        heading: "How to use it",
        ordered: true,
        items: [
          "Sort by the right key (end time, position, size).",
          "Sweep once, keeping a tiny state (the last end taken, how far is covered, the current reach).",
          "Check the exchange argument: replacing the optimal answer's first choice with yours does not make it worse.",
        ],
      },
      {
        heading: "Rules that are proven correct",
        items: [
          "Most non-overlapping intervals → sort by END, take an interval if it starts after the last taken end. fin63_necklace.",
          "Cover points with stations of radius R → at the first uncovered point x, place a station at x + R (covers up to x + 2R). fin61_fire.",
          "Cover houses with fixed-length fences → start the fence at the first house not fully covered. fin64_fences.",
          "Fewest refuelling stops → drive as far as possible before stopping. fin65_walk.",
          "The statement spells out the rule → simulate it exactly. fin62_coupons, fin_easylife.",
        ],
      },
      {
        heading: "Spot it when the statement says",
        items: [
          "\"minimum number of stations / fences / stops / groups\"",
          "\"maximum number of non-overlapping …\"",
          "positions already sorted and N up to 1e5",
        ],
      },
      {
        heading: "Common mistakes",
        items: [
          "Sorting intervals by START for 'most non-overlapping': that is wrong, sort by end.",
          "Greedy on packages or coins of arbitrary sizes: largest-first gives 9 instead of 8 on fin68_packages sample 2. Use DP.",
          "Inclusive vs exclusive ends (> vs >=).",
          "x + 2R overflowing int.",
        ],
      },
    ],
    complexity: "O(N log N) for the sort + O(N) sweep.",
    templates: ["interval", "cover"],
    tasks: ["fin63_necklace", "fin61_fire", "fin64_fences", "fin65_walk", "fin62_coupons", "fin_easylife"],
  },
  {
    id: "search",
    title: "Sorting, two pointers, binary search, counting",
    idea: "Most 'check every pair' ideas (O(N²)) become O(N log N) after sorting: in sorted order each element's partner only moves one way, so a second pointer or a binary search finds it. When the values are small, counting them in an array replaces comparing them.",
    parts: [
      {
        heading: "Tools",
        items: [
          "Two pointers: pairs with sum ≤ X. As i grows, the largest valid j can only shrink. Sum in [lo, hi] = f(hi) − f(lo − 1). fin65_pair.",
          "Sliding window: the longest block where a condition holds that stays true when the block shrinks. fin67_smallranges.",
          "lower_bound / upper_bound: the first element ≥ v / > v in a sorted array. 'Largest ≤ v' is upper_bound − 1. fin64_matchingitems.",
          "Binary search on the answer: when can(x) is false…false then true…true, find the first true in O(log range) calls to can().",
          "Counting: values up to 1e6 → an array; bigger values → a map, or sort and count runs. fin66_food, fin63_tripple, fin61_codes.",
          "Complement lookup: pairs summing to L → look up count[L − x]. fin62_nicepair.",
          "Last-seen array: 'the nearest equal value to the left'. fin64_banner, fin64_banner2.",
          "Suffix max: 'some LATER element satisfies …'. fin682_improvement.",
        ],
      },
      {
        heading: "Spot it when the statement says",
        items: [
          "\"how many pairs\" with N up to 1e5",
          "\"the most expensive item that costs at most Y\"",
          "\"most frequent value\"",
          "\"the largest group where max − min ≤ L\"",
        ],
      },
      {
        heading: "Common mistakes",
        items: [
          "Pair counts in int: N² / 2 is about 2e10.",
          "Counting a pair twice, or pairing an element with itself.",
          "lower_bound vs upper_bound off by one; returning a 0-based index when the statement wants 1-based.",
          "Binary search: hi too small, or a can() that is not monotone.",
          "m[x] on a map inserts x; use count() to only check.",
        ],
      },
    ],
    complexity: "O(N log N) for the sort, then O(N) or O(log N) per query.",
    templates: ["two-pointers", "window", "binary-search", "scan", "prefix"],
    tasks: ["fin65_pair", "fin67_smallranges", "fin64_matchingitems", "fin682_improvement", "fin66_food", "fin63_tripple", "fin61_codes", "fin62_nicepair", "fin64_banner", "fin64_banner2"],
  },
  {
    id: "ds",
    title: "Heaps, sets and brute force",
    idea: "Pick the container by the question you ask over and over: 'the largest right now' → heap; 'the smallest one ≥ Y, then remove it' → set; 'how many of x' → map or array. And when the limits are small, the simple double loop is the intended solution.",
    parts: [
      {
        heading: "Containers",
        items: [
          "priority_queue: push / top / pop in O(log N). A max-heap by default; a min-heap needs greater<>. fin59_water: take the largest, push back what is left.",
          "set / multiset: kept sorted; lower_bound, erase in O(log N). set drops duplicates, so use multiset or set<pair<value, id>>. fin_smartphone.",
          "map: sorted keys, O(log N). unordered_map: O(1) on average.",
        ],
      },
      {
        heading: "Brute force and small tricks",
        items: [
          "Check the limits table first: N × L = 1e6 (fin59_ad), N ≤ 1000 with O(N²) (fin_circle) and a 20 × 20 grid (fin_bestprice) are all meant to be brute-forced.",
          "Avoid floating point: compare sums when the denominators are equal, or cross-multiply. fin2_good.",
          "Circular arrays: index (i + k) % n, or append a copy of the array. fin_circle.",
        ],
      },
      {
        heading: "Common mistakes",
        items: [
          "std::set with repeated values: the copies disappear. fin59_water needs a heap or multiset.",
          "ms.erase(x) on a multiset removes ALL copies; use ms.erase(ms.find(x)).",
          "*it when it == end().",
          "std::lower_bound(s.begin(), s.end(), x) on a set is O(N); use s.lower_bound(x).",
          "Forgetting the modulo after every addition (fin59_water).",
        ],
      },
    ],
    complexity: "O(log N) per heap / set operation; brute force as the limits allow.",
    templates: ["stl", "traps"],
    tasks: ["fin59_water", "fin_smartphone", "fin59_ad", "fin2_good", "fin_circle"],
  },
];
