// =====================================================================
//  fin64_matchingitems — Matching items
// ---------------------------------------------------------------------
//  Problem:
//    N <= 1e5 items with strictly increasing prices. Q <= 1e5 customers
//    each buy item X with lottery number Y; the free item must cost at most
//    P[X] + Y. Print the (1-based) index of the most expensive free item.
//
//  Idea:
//    Prices are sorted, so binary search: upper_bound(P[X] + Y) points just
//    past the last valid item. Its 0-based position equals the 1-based
//    index of the last valid item.
//
//  Complexity: O(Q log N)
// =====================================================================
#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n, queries;
    cin >> n >> queries;

    vector<long long> price(n);
    for (auto &p : price) cin >> p;

    while (queries--) {
        int item;
        long long bonus;
        cin >> item >> bonus;

        long long limit = price[item - 1] + bonus;
        int answer = upper_bound(price.begin(), price.end(), limit) - price.begin();

        cout << answer << "\n";
    }
}
