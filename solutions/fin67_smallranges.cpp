// =====================================================================
//  fin67_smallranges — Small ranges
// ---------------------------------------------------------------------
//  Problem:
//    N <= 2e5 prices. Buy as many items as possible so that the cheapest
//    and the most expensive differ by at most L.
//
//  Idea:
//    Sort, then sliding window: the largest window [l, r] with
//    x[r] - x[l] <= L.
//
//  Complexity: O(N log N)
// =====================================================================
#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    long long maxDiff;
    cin >> n >> maxDiff;

    vector<long long> price(n);
    for (auto &p : price) cin >> p;
    sort(price.begin(), price.end());

    int best = 0;
    int left = 0;
    for (int right = 0; right < n; right++) {
        while (price[right] - price[left] > maxDiff) left++;   // shrink until valid
        best = max(best, right - left + 1);
    }

    cout << best << "\n";
}
