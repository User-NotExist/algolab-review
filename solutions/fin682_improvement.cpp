// =====================================================================
//  fin682_improvement — Significant Improvement
// ---------------------------------------------------------------------
//  Problem:
//    N <= 2e5 exam scores in time order. A score x is "3x" if some LATER
//    score is >= 3x; otherwise it is "2x" if some later score is >= 2x.
//    Print both counts.
//
//  Idea:
//    Scan from the right, keeping the maximum of the scores seen so far
//    (= the max over all later scores). Check 3x first, then 2x.
//
//  Complexity: O(N)
// =====================================================================
#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    cin >> n;
    vector<long long> score(n);
    for (auto &s : score) cin >> s;

    long long maxLater = -1;   // max of scores to the right of i
    int triple = 0, dbl = 0;

    for (int i = n - 1; i >= 0; i--) {
        if (maxLater >= 3 * score[i])      triple++;
        else if (maxLater >= 2 * score[i]) dbl++;

        maxLater = max(maxLater, score[i]);
    }

    cout << triple << " " << dbl << "\n";
}
