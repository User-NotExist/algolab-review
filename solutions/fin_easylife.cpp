// =====================================================================
//  fin_easylife — Easy life
// ---------------------------------------------------------------------
//  Problem:
//    31 days and N <= 1000 job requests in order (A, B, H): work days A..B
//    for H hours a day. Accept a job only if no day would then exceed
//    6 hours. Count the accepted jobs.
//
//  Idea:
//    Direct simulation: keep hours[day], check the range, then add.
//
//  Complexity: O(31 * N)
// =====================================================================
#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    cin >> n;

    int hours[32] = {0};   // hours[d] = hours already booked on day d
    int accepted = 0;

    while (n--) {
        int from, to, h;
        cin >> from >> to >> h;

        bool fits = true;
        for (int d = from; d <= to; d++)
            if (hours[d] + h > 6) fits = false;

        if (fits) {
            accepted++;
            for (int d = from; d <= to; d++) hours[d] += h;
        }
    }

    cout << accepted << "\n";
}
