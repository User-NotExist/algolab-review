// =====================================================================
//  fin62_nicepair — Nice pairs
// ---------------------------------------------------------------------
//  Problem:
//    N <= 2e5 papers with weight W[i] and colour 1..3; each
//    (weight, colour) combination is unique. Count pairs of DIFFERENT
//    colours whose weights sum to exactly L.
//
//  Idea:
//    For each paper, its partners are the papers of weight L - W[i]
//    whose colour is different:
//        (# papers with weight L - W[i]) - (1 if that weight exists in MY colour)
//    Every pair gets counted from both sides, so divide by 2 at the end.
//
//  Complexity: O(N log N)
// =====================================================================
#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    long long target;
    cin >> n >> target;

    vector<long long> weight(n);
    vector<int> colour(n);
    unordered_map<long long, int> countByWeight;   // weight -> # papers (any colour)
    set<pair<long long, int>> present;             // which (weight, colour) exist

    for (int i = 0; i < n; i++) {
        cin >> weight[i] >> colour[i];
        countByWeight[weight[i]]++;
        present.insert({weight[i], colour[i]});
    }

    long long pairs = 0;
    for (int i = 0; i < n; i++) {
        long long need = target - weight[i];
        auto it = countByWeight.find(need);
        if (it == countByWeight.end()) continue;

        int sameColour = present.count({need, colour[i]}) ? 1 : 0;
        pairs += it->second - sameColour;
    }

    cout << pairs / 2 << "\n";   // each pair was counted twice
}
