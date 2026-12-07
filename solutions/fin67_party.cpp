// =====================================================================
//  fin67_party — Party
// ---------------------------------------------------------------------
//  Problem:
//    N <= 2000 LEDs; LED i is at (i, Y[i]) with colour C[i]. Choose LEDs
//    left to right whose heights are all non-decreasing OR all
//    non-increasing, with consecutive chosen LEDs of different colours.
//    Maximise the count.
//
//  Idea:
//    O(N^2) LIS-style DP, done twice:
//      up[i]   = longest non-decreasing chain ending at i
//      down[i] = longest non-increasing chain ending at i
//    A transition j -> i is only allowed if C[j] != C[i].
//
//  Complexity: O(N^2)
// =====================================================================
#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    cin >> n;

    vector<int> y(n), colour(n);
    for (int i = 0; i < n; i++) cin >> y[i] >> colour[i];

    vector<int> up(n, 1), down(n, 1);
    int best = 0;

    for (int i = 0; i < n; i++) {
        for (int j = 0; j < i; j++) {
            if (colour[j] == colour[i]) continue;   // neighbours must differ in colour

            if (y[j] <= y[i]) up[i]   = max(up[i],   up[j] + 1);
            if (y[j] >= y[i]) down[i] = max(down[i], down[j] + 1);
        }
        best = max({best, up[i], down[i]});
    }

    cout << best << "\n";
}
