// =====================================================================
//  fin64_banner — Largest banner
// ---------------------------------------------------------------------
//  Problem:
//    N <= 1e5 poles with heights <= 1e9. Choose poles a < b with
//    H[a] == H[b] and no pole of that same height between them.
//    Maximise b - a, or print -1.
//
//  Idea:
//    "No same height in between" means a and b are CONSECUTIVE poles of
//    that height. Remember the last index seen for each height.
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

    unordered_map<int, int> lastSeen;   // height -> last index with that height
    int best = -1;

    for (int i = 1; i <= n; i++) {
        int h;
        cin >> h;

        auto it = lastSeen.find(h);
        if (it != lastSeen.end())
            best = max(best, i - it->second);

        lastSeen[h] = i;
    }

    cout << best << "\n";
}
