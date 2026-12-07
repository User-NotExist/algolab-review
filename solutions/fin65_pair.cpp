// =====================================================================
//  fin65_pair — Pair
// ---------------------------------------------------------------------
//  Problem:
//    N <= 2e5 sorted integers and two numbers G, T. Count pairs i < j with
//        G - T <= X[i] + X[j] <= G + T.
//
//  Idea:
//    Let f(lim) = number of pairs with sum <= lim (two pointers on the
//    sorted array). Then the answer is
//        f(G + T) - f(G - T - 1).
//
//  Complexity: O(N)
// =====================================================================
#include <bits/stdc++.h>
using namespace std;

int n;
vector<long long> x;

// Number of pairs i < j with x[i] + x[j] <= limit
long long countPairsUpTo(long long limit) {
    long long count = 0;
    int j = n - 1;
    for (int i = 0; i < n; i++) {
        // Move j left until x[i] + x[j] fits
        while (j > i && x[i] + x[j] > limit) j--;
        if (j <= i) break;
        count += j - i;   // x[i] pairs with every index in (i, j]
    }
    return count;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    long long g, t;
    cin >> n >> g >> t;

    x.resize(n);
    for (auto &v : x) cin >> v;

    cout << countPairsUpTo(g + t) - countPairsUpTo(g - t - 1) << "\n";
}
