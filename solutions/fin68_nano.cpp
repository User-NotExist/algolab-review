// =====================================================================
//  fin68_nano — Nano product
// ---------------------------------------------------------------------
//  Problem:
//    N <= 1e5 elements, M <= 2e5 processes; process i joins A[i] and B[i]
//    at cost C[i]. K is 1 or 2. Find the minimum cost so that exactly K
//    components remain (always possible).
//
//  Idea:
//    Kruskal: keep adding the cheapest edge that merges two components,
//    and stop as soon as exactly K components remain.
//
//  Complexity: O(M log M)
// =====================================================================
#include <bits/stdc++.h>
using namespace std;

// ---------- Disjoint Set Union ----------
vector<int> parent;

int find(int x) {
    if (parent[x] == x) return x;
    return parent[x] = find(parent[x]);
}
// ----------------------------------------

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n, m, k;
    cin >> n >> m >> k;

    // Each edge stored as {cost, a, b} so sort() orders by cost
    vector<array<int, 3>> edges(m);
    for (auto &e : edges)
        cin >> e[1] >> e[2] >> e[0];
    sort(edges.begin(), edges.end());

    parent.resize(n + 1);
    iota(parent.begin(), parent.end(), 0);

    long long cost = 0;
    int components = n;

    for (auto &e : edges) {
        if (components == k) break;

        int a = find(e[1]), b = find(e[2]);
        if (a != b) {
            parent[a] = b;
            cost += e[0];
            components--;
        }
    }

    cout << cost << "\n";
}
