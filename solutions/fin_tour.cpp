// =====================================================================
//  fin_tour — Tour buses
// ---------------------------------------------------------------------
//  Problem:
//    N <= 100 cities, M <= 1000 roads (C, D, H): a bus of height at most
//    H may use the road. K <= 100 questions (X, Y, Z): can a bus of height
//    Z travel from X to Y?
//
//  Idea:
//    Everything is small: one BFS per question using roads with H >= Z.
//
//  Complexity: O(K * (N + M))
// =====================================================================
#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n, m, k;
    cin >> n >> m >> k;

    // adj[u] = list of (neighbour, max bus height)
    vector<vector<pair<int, int>>> adj(n + 1);
    for (int i = 0; i < m; i++) {
        int c, d, h;
        cin >> c >> d >> h;
        adj[c].push_back({d, h});
        adj[d].push_back({c, h});
    }

    while (k--) {
        int start, target, busHeight;
        cin >> start >> target >> busHeight;

        vector<bool> visited(n + 1, false);
        queue<int> q;
        visited[start] = true;
        q.push(start);

        while (!q.empty()) {
            int u = q.front();
            q.pop();
            for (auto [v, h] : adj[u]) {
                if (h >= busHeight && !visited[v]) {
                    visited[v] = true;
                    q.push(v);
                }
            }
        }

        cout << (visited[target] ? "yes" : "no") << "\n";
    }
}
