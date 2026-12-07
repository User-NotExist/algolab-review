// =====================================================================
//  fin59_water — Water
// ---------------------------------------------------------------------
//  Problem:
//    N <= 1e5 bottles, M <= 1e5 people in line. Each person takes the
//    bottle with the most water: you carry it (add its current amount to
//    the total), then they drink up to D. Print the total mod 7919.
//
//  Idea:
//    Max-heap of bottle amounts (handles duplicates, unlike std::set).
//    Pop the largest, add it, push back what is left after drinking.
//
//  Complexity: O(M log N)
// =====================================================================
#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int bottles, people;
    cin >> bottles >> people;

    priority_queue<long long> heap;   // max-heap
    for (int i = 0; i < bottles; i++) {
        long long amount;
        cin >> amount;
        heap.push(amount);
    }

    long long total = 0;
    while (people--) {
        long long drink;
        cin >> drink;

        long long fullest = heap.top();
        heap.pop();

        total = (total + fullest) % 7919;
        heap.push(max(0LL, fullest - drink));   // put back the remainder
    }

    cout << total << "\n";
}
