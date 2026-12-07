// =====================================================================
//  fin68_packages — Packages
// ---------------------------------------------------------------------
//  Problem:
//    N <= 10000 bottles and K <= 100 package types; type i holds exactly
//    B[i] bottles and costs C[i] (B[1] = 1). Unlimited packages.
//    Minimise the cost of sending EXACTLY N bottles.
//
//  Idea (unbounded knapsack, minimise cost):
//    dp[v] = cheapest way to send exactly v bottles
//    dp[0] = 0
//    dp[v] = min over i with B[i] <= v of  dp[v - B[i]] + C[i]
//
//  Complexity: O(N * K)
// =====================================================================
#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n, k;
    cin >> n >> k;

    vector<int> size(k), cost(k);
    for (int i = 0; i < k; i++) cin >> size[i] >> cost[i];

    vector<long long> dp(n + 1, LLONG_MAX / 4);
    dp[0] = 0;

    for (int v = 1; v <= n; v++)
        for (int i = 0; i < k; i++)
            if (size[i] <= v)
                dp[v] = min(dp[v], dp[v - size[i]] + cost[i]);

    cout << dp[n] << "\n";
}
