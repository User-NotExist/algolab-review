// =====================================================================
//  fin63_necklace — Precious necklace
// ---------------------------------------------------------------------
//  Problem:
//    A necklace of N <= 1e8 gems and M <= 1e5 demands [a, b] (inclusive).
//    Satisfy as many demands as possible without giving any gem twice.
//
//  Idea (classic activity selection):
//    Sort demands by their RIGHT end. Take a demand if it starts after
//    the end of the last demand we took.
//
//  Complexity: O(M log M)
// =====================================================================
#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n, m;
    cin >> n >> m;

    // Stored as (end, start) so that sort() orders by end
    vector<pair<int, int>> demand(m);
    for (auto &[end, start] : demand)
        cin >> start >> end;

    sort(demand.begin(), demand.end());

    int lastEnd = 0, taken = 0;
    for (auto [end, start] : demand) {
        if (start > lastEnd) {   // no overlap with what we already gave away
            taken++;
            lastEnd = end;
        }
    }

    cout << taken << "\n";
}
