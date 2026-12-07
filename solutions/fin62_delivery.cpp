// =====================================================================
//  fin62_delivery — Delivery Hub
// ---------------------------------------------------------------------
//  Problem:
//    N <= 1e5 hubs, M <= 2e5 roads (A, B, C), each takes 1 time unit.
//    C = 1 means concrete, C = 0 means dirt. K <= 10 hubs are warehouses.
//    Last line "T H": deliver to T; if H = 1 the product is heavy and may
//    only use concrete roads. Print the minimum time, or -1.
//
//  Idea:
//    Multi-source BFS: start the BFS from ALL warehouses at once
//    (all at distance 0). If heavy, skip dirt roads.
//
//  Complexity: O(N + M)
// =====================================================================
#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n, m, k;
    cin >> n >> m >> k;

    // adj[u] = list of (neighbour, isConcrete)
    vector<vector<pair<int, int>>> adj(n + 1);
    for (int i = 0; i < m; i++) {
        int a, b, concrete;
        cin >> a >> b >> concrete;
        adj[a].push_back({b, concrete});
        adj[b].push_back({a, concrete});
    }

    // Every warehouse is a BFS source with distance 0
    vector<int> dist(n + 1, -1);
    queue<int> q;
    for (int i = 0; i < k; i++) {
        int w;
        cin >> w;
        if (dist[w] == -1) {
            dist[w] = 0;
            q.push(w);
        }
    }

    int target, heavy;
    cin >> target >> heavy;

    while (!q.empty()) {
        int u = q.front();
        q.pop();
        for (auto [v, concrete] : adj[u]) {
            bool allowed = (heavy == 0 || concrete == 1);
            if (dist[v] == -1 && allowed) {
                dist[v] = dist[u] + 1;
                q.push(v);
            }
        }
    }

    cout << dist[target] << "\n";
}
