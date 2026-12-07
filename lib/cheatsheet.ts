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
  { signal: "minimise bad edges first, then cost", use: "Kruskal, bad edges weight = INF", tasks: ["fin66_natpark"] },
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
  { signal: "pairs summing to L with a condition", use: "hash map of complements", tasks: ["fin62_nicepair"] },
  { signal: "two equal values with nothing equal in between", use: "last[value] array", tasks: ["fin64_banner", "fin64_banner2"] },
  { signal: "repeatedly take the largest", use: "priority_queue", tasks: ["fin59_water"] },
  { signal: "smallest value ≥ Y, then remove it", use: "std::set + lower_bound + erase", tasks: ["fin_smartphone"] },
  { signal: "N ≤ 1000, simple rule", use: "brute force O(N²)", tasks: ["fin59_ad", "fin_circle"] },
  { signal: "circular array", use: "index (s + i) % n, or double the array", tasks: ["fin_circle"] },
  { signal: "compare averages", use: "compare sums (same denominator)", tasks: ["fin2_good"] },
];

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
}`,
      },
      {
        id: "bfs",
        title: "BFS: filtered, directed rule, multi-source",
        note: "Put the edge rule in ok(). Pass several sources for 'from any warehouse'. d[v] = -1 means unreachable. Uses the globals n and g.",
        code: String.raw`// helper function (above main)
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
for (auto &x : e) {
    // twist 1: stop at K groups (K = 1 for a normal MST)
    if (d.comps == K) break;
    if (d.unite(x[1], x[2])) {
        cost += x[0];
    }
}

// maximum spanning tree -> sort(e.rbegin(), e.rend())

// twist 2: "minimise bad edges first, then cost" (fin66_natpark)
// store {bad, cost, u, v}: sort() puts every good edge (bad = 0) first.
// Do NOT give bad edges cost 1e18: ~9 of them overflow long long.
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
    ll n1 = LLONG_MIN, n2 = LLONG_MIN;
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
  "Check the input order on every line (fin64_trains reads L S T; fin59_sky reads N M L S T).",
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
