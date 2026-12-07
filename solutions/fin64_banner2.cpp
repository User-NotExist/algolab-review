// =====================================================================
//  fin64_banner2 — Largest Banner 2
// ---------------------------------------------------------------------
//  Problem:
//    N <= 1e5 poles with heights <= 1e5, and K <= 20. Choose poles a < b
//    with |H[a] - H[b]| <= K and no pole strictly between them whose
//    height is H[a] or H[b]. Maximise b - a, or print -1.
//
//  Idea:
//    Fix the right pole b. Try every height h in [H[b] - K, H[b] + K];
//    the best left pole a for that h is the LAST pole of height h before b
//    (so automatically no pole of height h lies between them).
//    We still need no pole of height H[b] between a and b:
//        lastSeen[H[b]] < a      (or h == H[b], the same-height case).
//
//  Complexity: O(N * K)
// =====================================================================
#include <bits/stdc++.h>
using namespace std;

// Heights are shifted by OFFSET so that h - K and h + K never go out of range
const int OFFSET = 25;
const int MAXH = 100000 + 2 * OFFSET;

int lastSeen[MAXH];   // lastSeen[h] = last pole index with height h (0 = not seen)

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n, k;
    cin >> n >> k;

    int best = -1;
    for (int b = 1; b <= n; b++) {
        int hb;
        cin >> hb;
        hb += OFFSET;

        for (int h = hb - k; h <= hb + k; h++) {
            int a = lastSeen[h];
            if (a == 0) continue;   // no pole of height h yet

            bool noBlockingPole = (h == hb) || (lastSeen[hb] < a);
            if (noBlockingPole)
                best = max(best, b - a);
        }

        lastSeen[hb] = b;
    }

    cout << best << "\n";
}
