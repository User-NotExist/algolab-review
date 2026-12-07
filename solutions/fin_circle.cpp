// =====================================================================
//  fin_circle — Circle game
// ---------------------------------------------------------------------
//  Problem:
//    N <= 1000 scenes in a circle; clearing scene i costs X[i] life, and
//    you must clear a scene before moving past it. Start anywhere with H
//    life. Maximise the number of scenes cleared.
//
//  Idea:
//    The cleared scenes always form one contiguous arc. N is small, so for
//    every start just extend clockwise while life allows. (An arc going
//    counter-clockwise from s is the same as a clockwise arc from another
//    start, so clockwise alone covers everything.)
//
//  Complexity: O(N^2)
// =====================================================================
#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    long long life;
    cin >> n >> life;

    vector<long long> cost(n);
    for (auto &c : cost) cin >> c;

    int best = 0;
    for (int start = 0; start < n; start++) {
        long long used = 0;
        int len = 0;
        while (len < n && used + cost[(start + len) % n] <= life) {
            used += cost[(start + len) % n];
            len++;
        }
        best = max(best, len);
    }

    cout << best << "\n";
}
