// =====================================================================
//  fin_bestprice — Best price
// ---------------------------------------------------------------------
//  Problem:
//    A W x L piece of land (both <= 20) with a price on each unit cell.
//    Find the cheapest rectangle with area at least A, or -1.
//
//  Idea:
//    2D prefix sums give any rectangle's sum in O(1). The grid is tiny,
//    so try every rectangle (20^4 = 160,000 of them).
//
//    prefix[i][j] = sum of cells (1..i, 1..j)
//    sum(r1..r2, c1..c2) = P[r2][c2] - P[r1-1][c2] - P[r2][c1-1] + P[r1-1][c1-1]
//
//  Complexity: O(W^2 * L^2)
// =====================================================================
#include <bits/stdc++.h>
using namespace std;

long long prefix[22][22];

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int rows, cols, minArea;
    cin >> rows >> cols >> minArea;

    for (int i = 1; i <= rows; i++) {
        for (int j = 1; j <= cols; j++) {
            long long x;
            cin >> x;
            prefix[i][j] = x + prefix[i - 1][j] + prefix[i][j - 1] - prefix[i - 1][j - 1];
        }
    }

    long long best = -1;
    for (int r1 = 1; r1 <= rows; r1++)
    for (int r2 = r1; r2 <= rows; r2++)
    for (int c1 = 1; c1 <= cols; c1++)
    for (int c2 = c1; c2 <= cols; c2++) {
        int area = (r2 - r1 + 1) * (c2 - c1 + 1);
        if (area < minArea) continue;

        long long sum = prefix[r2][c2] - prefix[r1 - 1][c2]
                      - prefix[r2][c1 - 1] + prefix[r1 - 1][c1 - 1];
        if (best < 0 || sum < best) best = sum;
    }

    cout << best << "\n";
}
