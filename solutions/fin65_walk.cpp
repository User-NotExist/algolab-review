// =====================================================================
//  fin65_walk — Walk
// ---------------------------------------------------------------------
//  Problem:
//    Drive from 0 to Z <= 1e5 past N <= 3000 gas stations; a full tank
//    lasts distance D. If the car runs out at p and the next station is
//    within E of p, you walk there, fetch gas, walk back and refill the car
//    to full at p. Never go backwards. Minimise refill stops, or print -1.
//
//  Idea (greedy on "farthest position with a full tank"):
//    A full tank farther along is never worse. With a full tank at p the
//    car reaches p + D. Options for the next refill:
//      (a) drive into the farthest station s with p < s <= p + D
//          -> full tank at s
//      (b) run out at p + D and walk to a station in (p + D, p + D + E]
//          -> full tank at p + D
//    Take whichever gives the farther full tank.
//    We are done once Z <= p + D + E.
//
//  Complexity: O(N log N)
// =====================================================================
#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    long long goal, tank, walk;
    cin >> n >> goal >> tank >> walk;

    vector<long long> station(n);
    for (auto &s : station) cin >> s;

    long long pos = 0;   // where we currently have a full tank
    int stops = 0;

    while (true) {
        // Can reach the goal from here (driving, then walking if needed)
        if (goal <= pos + tank + walk) {
            cout << stops << "\n";
            return 0;
        }

        long long next = pos;
        // i = first station beyond pos + tank
        int i = upper_bound(station.begin(), station.end(), pos + tank) - station.begin();

        // (a) farthest station we can drive into
        if (i > 0 && station[i - 1] > pos)
            next = max(next, station[i - 1]);

        // (b) run out at pos + tank, a station is within walking distance
        if (i < n && station[i] <= pos + tank + walk)
            next = max(next, pos + tank);

        if (next == pos) {   // stuck
            cout << "-1\n";
            return 0;
        }

        pos = next;
        stops++;
    }
}
