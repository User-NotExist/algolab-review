// =====================================================================
//  fin64_trains — Trains
// ---------------------------------------------------------------------
//  Problem:
//    N <= 3000 stations, M <= 30000 routes (A, B, C); a route needs a
//    ticket level of at least C. Q <= 10 passengers, each given as
//    "L S T" (level FIRST!). Answer yes / no for each passenger.
//
//  Idea:
//    One BFS per passenger, using only routes with C <= L.
//
//  Complexity: O(Q * (N + M))
// =====================================================================
#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n, m, passengers;
    cin >> n >> m >> passengers;

    // adj[u] = list of (neighbour, required level)
    vector<vector<pair<int, int>>> adj(n + 1);
    for (int i = 0; i < m; i++) {
        int a, b, need;
        cin >> a >> b >> need;
        adj[a].push_back({b, need});
        adj[b].push_back({a, need});
    }

    while (passengers--) {
        int level, start, target;
        cin >> level >> start >> target;   // careful: level comes first

        vector<bool> visited(n + 1, false);
        queue<int> q;
        visited[start] = true;
        q.push(start);

        while (!q.empty()) {
            int u = q.front();
            q.pop();
            for (auto [v, need] : adj[u]) {
                if (!visited[v] && need <= level) {
                    visited[v] = true;
                    q.push(v);
                }
            }
        }

        cout << (visited[target] ? "yes" : "no") << "\n";
    }
}
