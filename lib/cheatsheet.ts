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
    intro: "About 1e8 simple operations fit in 1 second. int holds about 2.1e9; use long long for sums, products and pair counts.",
    templates: [
      {
        id: "skeleton",
        title: "Starting file",
        code: String.raw`#include <bits/stdc++.h>
using namespace std;

typedef long long ll;

// safe to add two of these without overflow
const ll INF = LLONG_MAX / 4;
const int MAXN = 200005;

// big arrays go GLOBAL (the stack is small)
int a[MAXN];

int main() {
    // fast cin/cout - do NOT mix with scanf/printf after this
    ios_base::sync_with_stdio(false);
    cin.tie(0);

    int n;
    cin >> n;
    for (int i = 1; i <= n; i++) {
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
        code: String.raw`int n, m;
// g[u] = list of {v, w}; nodes are 1..n
vector<vector<pair<int,int>>> g;

// in main:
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
        note: "Put the edge rule in ok(). Pass several sources for 'from any warehouse'. d[v] = -1 means unreachable.",
        code: String.raw`vector<int> bfs(vector<int> src, function<bool(int,int,int)> ok) {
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

// edge usable if w >= C
auto d1 = bfs({s}, [&](int u, int v, int w) {
    return w >= C;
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
        code: String.raw`int dr[] = {-1, 1, 0, 0};
int dc[] = {0, 0, -1, 1};

// inside the BFS loop, current cell (r, c):
for (int k = 0; k < 4; k++) {
    int nr = r + dr[k];
    int nc = c + dc[k];

    // outside the grid
    if (nr < 0 || nr >= R || nc < 0 || nc >= C) continue;
    // wall, or already visited
    if (grid[nr][nc] == '#' || dist[nr][nc] != -1) continue;

    dist[nr][nc] = dist[r][c] + 1;
    q.push({nr, nc});
}`,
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
        code: String.raw`// each edge stored as {cost, a, b} so sort() orders by cost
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

// twist 2: "minimise bad edges first"
//   -> give bad edges cost 1e18 so they sort last; count them separately
// maximum spanning tree
//   -> sort in descending order`,
      },
      {
        id: "dijkstra",
        title: "Dijkstra (multi-source ready)",
        code: String.raw`vector<ll> dijkstra(vector<int> src) {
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
vector<int> t;
for (int x : a) {
    auto it = upper_bound(t.begin(), t.end(), x);
    if (it == t.end()) t.push_back(x);
    else *it = x;
}
// answer: t.size()`,
      },
      {
        id: "lcs",
        title: "LCS (and the 'appears twice' trick)",
        code: String.raw`// dp[i][j] = LCS of s[0..i-1] and t[0..j-1]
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
        code: String.raw`// 0/1 knapsack (each item at most once): capacity loop goes DOWN
for (int i = 0; i < k; i++) {
    for (int c = W; c >= w[i]; c--) {
        dp[c] = max(dp[c], dp[c - w[i]] + v[i]);
    }
}

// unbounded, exact amount, MIN cost (fin68_packages): loop goes UP
vector<ll> dp(N + 1, INF);
dp[0] = 0;
for (int v = 1; v <= N; v++) {
    for (int i = 0; i < k; i++) {
        if (b[i] <= v && dp[v - b[i]] < INF) {
            dp[v] = min(dp[v], dp[v - b[i]] + c[i]);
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
        code: String.raw`// dp[i] = best total standing on step i; dp[0] = 0 (the ground)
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
        code: String.raw`ll best = a[0], cur = 0;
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
        code: String.raw`// 1D: sum of a[l..r] = P[r] - P[l-1]
for (int i = 1; i <= n; i++) {
    P[i] = P[i-1] + a[i];
}

// 2D build (1-based)
for (int i = 1; i <= R; i++) {
    for (int j = 1; j <= C; j++) {
        P[i][j] = a[i][j] + P[i-1][j] + P[i][j-1] - P[i-1][j-1];
    }
}

// any rectangle (r1,c1)-(r2,c2) in O(1)
ll rect = P[r2][c2]
        - P[r1-1][c2]
        - P[r2][c1-1]
        + P[r1-1][c1-1];`,
      },
      {
        id: "scan",
        title: "Scan tricks",
        code: String.raw`// "exists a LATER element >= k * x" (fin682_improvement):
// scan from the right, keeping the max of everything after i
ll mx = LLONG_MIN;
for (int i = n - 1; i >= 0; i--) {
    // ... use mx here (it holds the max of x[i+1..n-1]) ...
    mx = max(mx, x[i]);
}

// "two equal values with none in between" (fin64_banner):
// remember the last position of each value
// (use an array if values <= 1e6; pad it when indexing value +- K)
unordered_map<int,int> last;
for (int i = 1; i <= n; i++) {
    if (last.count(h[i])) {
        best = max(best, i - last[h[i]]);
    }
    last[h[i]] = i;
}

// circular array: use index (s + k) % n, or append a copy of the array`,
      },
    ],
  },
];

export const stl = [
  { need: "repeatedly take the largest", container: "priority_queue<ll>", calls: "push, top, pop · min-heap: priority_queue<T, vector<T>, greater<T>>" },
  { need: "smallest ≥ Y, then remove it", container: "set<pair<ll,int>>", calls: "lower_bound({Y, -1}), erase(it)" },
  { need: "sorted with duplicates", container: "multiset<ll>", calls: "insert · erase(find(x)) removes ONE copy" },
  { need: "count values up to 1e9", container: "map<int,int> / unordered_map", calls: "c[x]++, count(x)" },
  { need: "count values up to 1e6", container: "int cnt[1000005] (global)", calls: "cnt[x]++" },
  { need: "sort by a custom rule", container: "sort + lambda", calls: "sort(v.begin(), v.end(), [](auto &a, auto &b) { return a.second < b.second; })" },
  { need: "remove duplicates", container: "sort + unique", calls: "v.erase(unique(v.begin(), v.end()), v.end())" },
  { need: "fill / sum", container: "fill, iota, accumulate", calls: "accumulate(v.begin(), v.end(), 0LL) — note 0LL" },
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
