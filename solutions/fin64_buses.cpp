// =====================================================================
//  fin64_buses — Buses
// ---------------------------------------------------------------------
//  Problem:
//    N <= 3000 stations with heights, M <= 30000 two-way routes,
//    Q <= 10 questions (S, T, P). A bus of power P can go i -> j only if
//    H[j] - H[i] <= P. Answer yes / no for each question.
//
//  Idea:
//    Q is tiny: run one BFS per question, checking the rule for each
//    directed step u -> v.
//
//  Complexity: O(Q * (N + M))
// =====================================================================
#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n, m, questions;
    cin >> n >> m >> questions;

    vector<int> height(n + 1);
    for (int i = 1; i <= n; i++) cin >> height[i];

    vector<vector<int>> adj(n + 1);
    for (int i = 0; i < m; i++) {
        int a, b;
        cin >> a >> b;
        adj[a].push_back(b);
        adj[b].push_back(a);
    }

    while (questions--) {
        int start, target, power;
        cin >> start >> target >> power;

        vector<bool> visited(n + 1, false);
        queue<int> q;
        visited[start] = true;
        q.push(start);

        while (!q.empty()) {
            int u = q.front();
            q.pop();
            for (int v : adj[u]) {
                bool canClimb = height[v] - height[u] <= power;
                if (!visited[v] && canClimb) {
                    visited[v] = true;
                    q.push(v);
                }
            }
        }

        cout << (visited[target] ? "yes" : "no") << "\n";
    }
}
