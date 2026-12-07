// =====================================================================
//  fin_smartphone — Smart phone shop
// ---------------------------------------------------------------------
//  Problem:
//    N <= 1e5 phones (cpu, memory, screen, price), each property value is
//    distinct. K <= 1e5 customers (X, Y), X = 1 cpu / 2 memory / 3 screen:
//    sell the phone with the SMALLEST value of that property that is >= Y,
//    remove it, and print its price, or print 0 if none.
//
//  Idea:
//    One ordered set per property holding (value, phoneId).
//    lower_bound({Y, -1}) finds the phone. When it is sold, erase it from
//    ALL three sets.
//
//  Complexity: O(K log N)
// =====================================================================
#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n, k;
    cin >> n >> k;

    // phone[i] = {cpu, memory, screen, price}
    vector<array<long long, 4>> phone(n);
    set<pair<long long, int>> byProperty[3];   // 0 = cpu, 1 = memory, 2 = screen

    for (int i = 0; i < n; i++) {
        for (int j = 0; j < 4; j++) cin >> phone[i][j];
        for (int p = 0; p < 3; p++) byProperty[p].insert({phone[i][p], i});
    }

    while (k--) {
        int prop;
        long long want;
        cin >> prop >> want;
        prop--;   // 1..3  ->  0..2

        auto it = byProperty[prop].lower_bound({want, -1});
        if (it == byProperty[prop].end()) {
            cout << "0\n";
            continue;
        }

        int id = it->second;
        cout << phone[id][3] << "\n";

        // Phone is sold: remove it from every set
        for (int p = 0; p < 3; p++) byProperty[p].erase({phone[id][p], id});
    }
}
