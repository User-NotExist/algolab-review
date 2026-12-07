// =====================================================================
//  fin65_tunnel — Tunnels
// ---------------------------------------------------------------------
//  Problem:
//    N <= 3000 intersections, M <= 30000 two-way tunnels (A, B, H).
//    A car of height C may use a tunnel only if C <= H; each tunnel costs
//    1 baht. Print the cheapest fee from S to T, or -1.
//
//  Idea:
//    Unweighted shortest path = BFS, using only tunnels with H >= C.
//
//  Complexity: O(N + M)
// =====================================================================
#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n, m;
    cin >> n >> m;

    // adj[u] = list of (neighbour, tunnel height)
    vector<vector<pair<int, int>>> adj(n + 1);
    for (int i = 0; i < m; i++) {
        int a, b, h;
        cin >> a >> b >> h;
        adj[a].push_back({b, h});
        adj[b].push_back({a, h});
    }

    int start, target, carHeight;
    cin >> start >> target >> carHeight;

    vector<int> dist(n + 1, -1);
    queue<int> q;
    dist[start] = 0;
    q.push(start);

    while (!q.empty()) {
        int u = q.front();
        q.pop();
        for (auto [v, h] : adj[u]) {
            if (h >= carHeight && dist[v] == -1) {
                dist[v] = dist[u] + 1;
                q.push(v);
            }
        }
    }

    cout << dist[target] << "\n";
}
