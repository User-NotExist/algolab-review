// =====================================================================
//  fin59_ad — Buying Ads
// ---------------------------------------------------------------------
//  Problem:
//    N <= 1000 ad slots; slot i can still take K[i] ads at price M[i].
//    L <= 1000 requests (s, t): buy one ad in the cheapest slot in [s, t]
//    that still has room and print its price, or -1 if none.
//
//  Idea:
//    Limits are small, so for each request simply scan the range.
//
//  Complexity: O(N * L)
// =====================================================================
#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    cin >> n;

    vector<int> capacity(n + 1), price(n + 1);   // 1-indexed slots
    for (int i = 1; i <= n; i++)
        cin >> capacity[i] >> price[i];

    int requests;
    cin >> requests;

    while (requests--) {
        int from, to;
        cin >> from >> to;

        // Find the cheapest slot in [from, to] that still has capacity
        int best = -1;
        for (int i = from; i <= to; i++) {
            if (capacity[i] > 0 && (best == -1 || price[i] < price[best]))
                best = i;
        }

        if (best == -1) {
            cout << "-1\n";
        } else {
            capacity[best]--;
            cout << price[best] << "\n";
        }
    }
}
