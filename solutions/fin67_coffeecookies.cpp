// =====================================================================
//  fin67_coffeecookies — Coffee and cookies
// ---------------------------------------------------------------------
//  Problem:
//    N <= 1e5 intersections, M <= 2e5 weighted two-way streets. Each
//    intersection has nothing (0), a coffee shop (1) or a cookie shop (2).
//    Home is intersection 1.
//      K = 1: fastest way to reach any coffee shop.
//      K = 2: fastest way to get coffee and THEN a cookie.
//
//  Idea:
//    K = 1: Dijkstra from home, take min over coffee shops.
//    K = 2: fromHome   = Dijkstra from home
//           toCookie   = multi-source Dijkstra from ALL cookie shops
//                        (graph is undirected, so dist to nearest cookie)
//           answer     = min over coffee shops c of fromHome[c] + toCookie[c]
//
//  Complexity: O(M log N)
// =====================================================================
#include <bits/stdc++.h>
using namespace std;

typedef long long ll;
const ll INF = LLONG_MAX / 4;

int n, m, k;
vector<vector<pair<int, int>>> adj;   // adj[u] = list of (v, weight)

// Dijkstra starting from every node in `sources` (all at distance 0)
vector<ll> dijkstra(const vector<int> &sources) {
    vector<ll> dist(n + 1, INF);
    priority_queue<pair<ll, int>, vector<pair<ll, int>>, greater<>> pq;   // min-heap

    for (int s : sources) {
        dist[s] = 0;
        pq.push({0, s});
    }

    while (!pq.empty()) {
        auto [d, u] = pq.top();
        pq.pop();
        if (d > dist[u]) continue;   // outdated entry

        for (auto [v, w] : adj[u]) {
            if (d + w < dist[v]) {
                dist[v] = d + w;
                pq.push({dist[v], v});
            }
        }
    }
    return dist;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    cin >> n >> m >> k;

    vector<int> shop(n + 1);   // 0 = nothing, 1 = coffee, 2 = cookie
    for (int i = 1; i <= n; i++) cin >> shop[i];

    adj.assign(n + 1, {});
    for (int i = 0; i < m; i++) {
        int a, b, w;
        cin >> a >> b >> w;
        adj[a].push_back({b, w});
        adj[b].push_back({a, w});
    }

    vector<ll> fromHome = dijkstra({1});
    vector<ll> toCookie(n + 1, 0);   // K = 1: no cookie needed, extra cost 0

    if (k == 2) {
        vector<int> cookieShops;
        for (int i = 1; i <= n; i++)
            if (shop[i] == 2) cookieShops.push_back(i);
        toCookie = dijkstra(cookieShops);
    }

    ll answer = LLONG_MAX;
    for (int i = 1; i <= n; i++)
        if (shop[i] == 1)
            answer = min(answer, fromHome[i] + toCookie[i]);

    cout << answer << "\n";
}
