// =====================================================================
//  fin61_fire — Fire stations
// ---------------------------------------------------------------------
//  Problem:
//    N <= 1e5 garages at increasing positions X[i]. A station placed at Y
//    covers [Y - R, Y + R]. Find the minimum number of stations.
//
//  Idea (greedy):
//    Take the first garage x that is not covered yet. Put a station as far
//    right as possible while still covering it: at x + R. That station
//    covers everything up to x + 2R.
//
//  Complexity: O(N)
// =====================================================================
#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    long long radius;
    cin >> n >> radius;

    int stations = 0;
    long long coveredUpTo = LLONG_MIN;   // nothing covered yet

    for (int i = 0; i < n; i++) {
        long long x;
        cin >> x;
        if (x > coveredUpTo) {               // garage not covered: add a station at x + R
            stations++;
            coveredUpTo = x + 2 * radius;
        }
    }

    cout << stations << "\n";
}
