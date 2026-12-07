// =====================================================================
//  fin63_tripple — Tripple
// ---------------------------------------------------------------------
//  Problem:
//    N <= 1e5 integers up to 1e9. Count the distinct values that appear
//    at least 3 times.
//
//  Idea:
//    Values are too large for an array, so count them with a map.
//
//  Complexity: O(N log N)
// =====================================================================
#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    cin >> n;

    map<int, int> freq;
    for (int i = 0; i < n; i++) {
        int x;
        cin >> x;
        freq[x]++;
    }

    int answer = 0;
    for (auto &[value, count] : freq)
        if (count >= 3) answer++;

    cout << answer << "\n";
}
