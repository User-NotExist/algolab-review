// =====================================================================
//  fin59_sky — Over the cloud
// ---------------------------------------------------------------------
//  Problem:
//    N <= 1e5 rooms with heights H[i], M <= 2e5 two-way tunnels.
//    You may walk A -> B only if H[B] <= H[A] + L (going down is free).
//    Print the minimum number of tunnels from S to T, or -1.
//
//  Idea:
//    Plain BFS, but the rule depends on the DIRECTION of travel, so check
//    it inside the BFS loop for each step u -> v (not when reading edges).
//
//  Pitfall: heights reach 1e9, so H[u] + L needs long long.
//
//  Complexity: O(N + M)
// =====================================================================
#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n, m, start, target;
    long long maxClimb;
    cin >> n >> m >> maxClimb >> start >> target;

    vector<long long> height(n + 1);
    for (int i = 1; i <= n; i++)
        cin >> height[i];

    vector<vector<int>> adj(n + 1);
    for (int i = 0; i < m; i++) {
        int a, b;
        cin >> a >> b;
        adj[a].push_back(b);
        adj[b].push_back(a);
    }

    // BFS: dist = -1 means "not visited yet"
    vector<int> dist(n + 1, -1);
    queue<int> q;
    dist[start] = 0;
    q.push(start);

    while (!q.empty()) {
        int u = q.front();
        q.pop();
        for (int v : adj[u]) {
            bool canWalk = height[v] <= height[u] + maxClimb;
            if (dist[v] == -1 && canWalk) {
                dist[v] = dist[u] + 1;
                q.push(v);
            }
        }
    }

    cout << dist[target] << "\n";
}
