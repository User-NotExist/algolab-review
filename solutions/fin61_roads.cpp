// =====================================================================
//  fin61_roads — Roads
// ---------------------------------------------------------------------
//  Problem:
//    N <= 1e5 cities, M <= 2e5 roads (X, Y, L) where L is the road's
//    MINIMUM speed. You never drive faster than S. Answer Q <= 1e5
//    questions "can I get from A to B?" with yes / no.
//
//  Idea:
//    A road is usable iff L <= S. The usable roads never change, so union
//    them all once with DSU (union-find), then each query is two find()s.
//
//  Complexity: O((M + Q) * alpha(N))
// =====================================================================
#include <bits/stdc++.h>
using namespace std;

// ---------- Disjoint Set Union ----------
vector<int> parent;

int find(int x) {
    if (parent[x] == x) return x;
    return parent[x] = find(parent[x]);   // path compression
}
// ----------------------------------------

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n, m, mySpeed, queries;
    cin >> n >> m >> mySpeed >> queries;

    parent.resize(n + 1);
    iota(parent.begin(), parent.end(), 0);   // each city is its own set

    for (int i = 0; i < m; i++) {
        int x, y, minSpeed;
        cin >> x >> y >> minSpeed;
        if (minSpeed <= mySpeed)
            parent[find(x)] = find(y);       // usable road: merge the two sets
    }

    while (queries--) {
        int a, b;
        cin >> a >> b;
        cout << (find(a) == find(b) ? "yes" : "no") << "\n";
    }
}
