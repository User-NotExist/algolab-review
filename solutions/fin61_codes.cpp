// =====================================================================
//  fin61_codes — Codes
// ---------------------------------------------------------------------
//  Problem:
//    N <= 1e5 integers in [0, 20000]. Look at every |a[i] - a[i+1]| and
//    every |a[i] - a[i+2]|. Print the most frequent value
//    (the smallest one on ties).
//
//  Idea:
//    Differences are at most 20000, so just count them in an array.
//
//  Complexity: O(N)
// =====================================================================
#include <bits/stdc++.h>
using namespace std;

int freq[20005];   // freq[d] = how many times difference d appeared

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    cin >> n;
    vector<int> a(n);
    for (auto &x : a) cin >> x;

    for (int i = 0; i + 1 < n; i++) freq[abs(a[i] - a[i + 1])]++;   // distance 1
    for (int i = 0; i + 2 < n; i++) freq[abs(a[i] - a[i + 2])]++;   // distance 2

    // Strict ">" keeps the smallest value on ties
    int best = 0;
    for (int d = 1; d <= 20000; d++)
        if (freq[d] > freq[best]) best = d;

    cout << best << "\n";
}
