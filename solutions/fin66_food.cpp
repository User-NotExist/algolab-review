// =====================================================================
//  fin66_food — Food
// ---------------------------------------------------------------------
//  Problem:
//    N <= 1e5 orders of menu numbers <= 1e5. Print every most-ordered
//    menu, in increasing order.
//
//  Idea:
//    Frequency array. Scanning menus 1..1e5 already gives increasing order.
//
//  Complexity: O(N + 1e5)
// =====================================================================
#include <bits/stdc++.h>
using namespace std;

int freq[100005];

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    cin >> n;

    int maxCount = 0;
    for (int i = 0; i < n; i++) {
        int menu;
        cin >> menu;
        maxCount = max(maxCount, ++freq[menu]);
    }

    bool first = true;
    for (int menu = 1; menu <= 100000; menu++) {
        if (freq[menu] == maxCount) {
            if (!first) cout << " ";
            cout << menu;
            first = false;
        }
    }
    cout << "\n";
}
