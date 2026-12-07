// =====================================================================
//  fin_numbers — Amusing Staircase
// ---------------------------------------------------------------------
//  Problem:
//    N <= 1e5 steps with values in [-10000, 10000]. Start on the ground
//    (step 0), climb 1 to 4 steps at a time (never back), and finish past
//    step N. Some steps are mandatory (must be stepped on).
//    Maximise the money collected (it may be negative).
//
//  Idea:
//    dp[i] = best money while standing on step i   (dp[0] = 0, the ground)
//    dp[i] = a[i] + max dp[j]  for i-4 <= j < i,
//            but we cannot jump OVER a mandatory step, so when walking j
//            downward from i-1 we stop after the first mandatory step.
//    Finish: jump from some j in [N-3, N] past step N, again without
//    skipping a mandatory step.
//
//  Complexity: O(N)
// =====================================================================
#include <bits/stdc++.h>
using namespace std;

const long long NEG = LLONG_MIN / 4;   // "unreachable"

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    cin >> n;

    vector<long long> money(n + 1);
    vector<int> mandatory(n + 2, 0);
    for (int i = 1; i <= n; i++) cin >> money[i];
    for (int i = 1; i <= n; i++) cin >> mandatory[i];

    vector<long long> dp(n + 1, NEG);
    dp[0] = 0;

    for (int i = 1; i <= n; i++) {
        for (int j = i - 1; j >= max(0, i - 4); j--) {
            if (dp[j] > NEG) dp[i] = max(dp[i], dp[j] + money[i]);
            if (mandatory[j]) break;   // can't jump from before a mandatory step
        }
    }

    // Final jump past step N (a jump of up to 4 from step N-3 .. N)
    long long answer = NEG;
    for (int j = n; j >= max(0, n - 3); j--) {
        if (dp[j] > NEG) answer = max(answer, dp[j]);
        if (mandatory[j]) break;
    }

    cout << answer << "\n";
}
