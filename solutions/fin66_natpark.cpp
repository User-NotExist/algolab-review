// =====================================================================
//  fin66_natpark — Camp sites
// ---------------------------------------------------------------------
//  Problem:
//    N <= 1e5 camp sites, M <= 2e5 candidate roads (A, B, C). C = -1 means
//    the road cuts through the forest; otherwise C is its cost. Build N-1
//    roads connecting all sites, minimising FIRST the number of forest
//    roads, THEN the total cost. Print both numbers.
//
//  Idea:
//    Kruskal's MST where forest roads weigh "infinity": all normal roads
//    are tried (cheapest first) before any forest road. This minimises
//    (#forest, cost) in that order.
//
//  Complexity: O(M log M)
// =====================================================================
#include <bits/stdc++.h>
using namespace std;

const long long FOREST = (long long)1e18;   // "infinite" weight for forest roads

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

    int n, m;
    cin >> n >> m;

    // Each edge stored as {weight, a, b} so sort() orders by weight
    vector<array<long long, 3>> edges(m);
    for (auto &e : edges) {
        long long a, b, c;
        cin >> a >> b >> c;
        e = {c < 0 ? FOREST : c, a, b};
    }
    sort(edges.begin(), edges.end());

    parent.resize(n + 1);
    iota(parent.begin(), parent.end(), 0);

    long long forestRoads = 0, totalCost = 0;
    for (auto &e : edges) {
        int a = find(e[1]), b = find(e[2]);
        if (a == b) continue;   // already connected
        parent[a] = b;

        if (e[0] == FOREST) forestRoads++;
        else                totalCost += e[0];
    }

    cout << forestRoads << " " << totalCost << "\n";
}
