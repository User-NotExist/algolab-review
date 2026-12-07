// =====================================================================
//  fin2_good — Good representative
// ---------------------------------------------------------------------
//  Problem:
//    An N x M table (N, M <= 20). A cell's "average distortion" is the
//    mean of |x - y| over every other cell y in its row and its column.
//    Print the value of the cell with the smallest average.
//    Ties: topmost row first, then leftmost column.
//
//  Idea:
//    Every cell divides by the same count (N + M - 2), so we can compare
//    plain SUMS of |x - y| instead of averages, so no floating point needed.
//    The table is tiny, so brute-force every cell.
//
//  Complexity: O(N * M * (N + M))
// =====================================================================
#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int rows, cols;
    cin >> rows >> cols;

    vector<vector<long long>> grid(rows, vector<long long>(cols));
    for (auto &row : grid)
        for (auto &cell : row)
            cin >> cell;

    long long bestSum = LLONG_MAX;
    long long answer = 0;

    for (int i = 0; i < rows; i++) {
        for (int j = 0; j < cols; j++) {
            long long sum = 0;

            // Other cells in the same row
            for (int k = 0; k < cols; k++)
                if (k != j) sum += llabs(grid[i][j] - grid[i][k]);

            // Other cells in the same column
            for (int k = 0; k < rows; k++)
                if (k != i) sum += llabs(grid[i][j] - grid[k][j]);

            // Strict "<" keeps the first (topmost, then leftmost) cell on ties
            if (sum < bestSum) {
                bestSum = sum;
                answer = grid[i][j];
            }
        }
    }

    cout << answer << "\n";
}
