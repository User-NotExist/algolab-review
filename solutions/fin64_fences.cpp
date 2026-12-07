// =====================================================================
//  fin64_fences — Beautiful fences
// ---------------------------------------------------------------------
//  Problem:
//    N <= 1e5 sorted, non-overlapping houses [S, T]. A fence placed at X
//    covers [X, X + L]; every house must be fully covered by ONE fence.
//    Minimise the number of fences.
//
//  Idea (greedy):
//    Take the first house that is not fully covered yet and start a new
//    fence exactly at its S. That fence fully covers every following house
//    whose T <= S + L.
//
//  Complexity: O(N)
// =====================================================================
#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    long long fenceLen;
    cin >> n >> fenceLen;

    int fences = 0;
    long long fenceEnd = LLONG_MIN;   // no fence yet

    for (int i = 0; i < n; i++) {
        long long s, t;
        cin >> s >> t;
        if (t > fenceEnd) {           // house sticks out: start a new fence here
            fences++;
            fenceEnd = s + fenceLen;
        }
    }

    cout << fences << "\n";
}
