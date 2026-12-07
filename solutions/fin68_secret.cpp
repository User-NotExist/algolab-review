// =====================================================================
//  fin68_secret — Secret
// ---------------------------------------------------------------------
//  Problem:
//    A string S of length <= 500. Find the length of the longest string
//    that appears TWICE as a subsequence of S, where the two copies never
//    use the same position for the same character.
//
//  Idea (Longest Repeated Subsequence):
//    It is LCS(S, S), except a character may not be matched with itself,
//    so require i != j when matching.
//      dp[i][j] = dp[i-1][j-1] + 1               if S[i] == S[j] and i != j
//               = max(dp[i-1][j], dp[i][j-1])    otherwise
//
//  Complexity: O(n^2)
// =====================================================================
#include <bits/stdc++.h>
using namespace std;

int dp[505][505];

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    string s;
    cin >> s;
    int n = s.size();

    for (int i = 1; i <= n; i++) {
        for (int j = 1; j <= n; j++) {
            if (s[i - 1] == s[j - 1] && i != j)
                dp[i][j] = dp[i - 1][j - 1] + 1;
            else
                dp[i][j] = max(dp[i - 1][j], dp[i][j - 1]);
        }
    }

    cout << dp[n][n] << "\n";
}
