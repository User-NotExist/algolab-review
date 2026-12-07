// =====================================================================
//  fin62_coupons — Coupons
// ---------------------------------------------------------------------
//  Problem:
//    N <= 1000 coupon values C[1] = 1 < C[2] < ... < C[N] and a total
//    W <= 1e9. Repeatedly give as many of the largest coupon that fits as
//    possible. Print how many of each coupon type you give.
//
//  Idea:
//    Just simulate the greedy, from the largest coupon down:
//      count[i] = W / C[i],  then  W = W % C[i].
//
//  Complexity: O(N)
// =====================================================================
#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    long long remaining;
    cin >> n >> remaining;

    vector<long long> value(n), count(n);
    for (auto &v : value) cin >> v;

    for (int i = n - 1; i >= 0; i--) {   // largest coupon first
        count[i] = remaining / value[i];
        remaining %= value[i];
    }

    for (int i = 0; i < n; i++) {
        if (i) cout << " ";
        cout << count[i];
    }
    cout << "\n";
}
