// =====================================================================
//  fin66_rock — Rock Paper Scissors
// ---------------------------------------------------------------------
//  Problem:
//    K actions (3 <= K <= 1000): action (i+1) mod K beats action i mod K.
//    Win = +1, loss = -1, otherwise 0. You may NOT use the same action
//    twice in a row. Given the opponent's N <= 1e5 plays, maximise your
//    score.
//
//  Idea:
//    dp[i][a] = best score after round i if we played a in round i
//             = score(a, opp[i]) + max over b != a of dp[i-1][b].
//    "Max over b != a" in O(1): keep the best AND second-best value of the
//    previous round (second-best uses a different action). If a is the
//    action that gave the best, use the second-best; otherwise the best.
//
//  Complexity: O(N * K)   (<= 1e8 simple operations)
// =====================================================================
#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n, k;
    cin >> n >> k;

    vector<int> opp(n);
    for (auto &x : opp) cin >> x;

    // +1 if my action beats theirs, -1 if theirs beats mine, else 0
    auto score = [&](int mine, int theirs) {
        if (mine == theirs % k + 1) return 1;
        if (theirs == mine % k + 1) return -1;
        return 0;
    };

    // Previous round: best value, second-best value, and the action giving best.
    // Before round 1 every action is allowed (bestAction = 0 matches none).
    long long best = 0, second = 0;
    int bestAction = 0;

    for (int i = 0; i < n; i++) {
        long long newBest = LLONG_MIN, newSecond = LLONG_MIN;
        int newBestAction = -1;

        for (int a = 1; a <= k; a++) {
            long long prev = (a == bestAction) ? second : best;   // can't repeat action
            long long value = score(a, opp[i]) + prev;

            if (value > newBest) {
                newSecond = newBest;
                newBest = value;
                newBestAction = a;
            } else if (value > newSecond) {
                newSecond = value;
            }
        }

        best = newBest;
        second = newSecond;
        bestAction = newBestAction;
    }

    cout << best << "\n";
}
