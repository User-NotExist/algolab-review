// =====================================================================
//  fin63_connect — Connecting words
// ---------------------------------------------------------------------
//  Problem:
//    N <= 1000 uppercase words, all of length L <= 10, and T <= 10
//    questions. Word w2 may follow w1 if the first L-1 letters of w2
//    equal the last L-1 letters of w1. For each question (w1, w2):
//    can a chain of words go from w1 to w2?
//
//  Idea:
//    Build a DIRECTED graph: edge u -> v if suffix(u) == prefix(v).
//    Then run a BFS from w1 for each question.
//
//  Complexity: O(N^2 * L) to build, O(N^2) per BFS
// =====================================================================
#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int len, n, questions;
    cin >> len >> n >> questions;

    vector<string> word(n);
    map<string, int> indexOf;
    for (int i = 0; i < n; i++) {
        cin >> word[i];
        indexOf[word[i]] = i;
    }

    // Edge u -> v when the last (len-1) letters of u == first (len-1) letters of v
    vector<vector<int>> adj(n);
    for (int u = 0; u < n; u++) {
        string suffix = word[u].substr(1);
        for (int v = 0; v < n; v++)
            if (u != v && suffix == word[v].substr(0, len - 1))
                adj[u].push_back(v);
    }

    while (questions--) {
        string from, to;
        cin >> from >> to;
        int start = indexOf[from], target = indexOf[to];

        // BFS reachability
        vector<bool> visited(n, false);
        queue<int> q;
        visited[start] = true;
        q.push(start);
        while (!q.empty()) {
            int u = q.front();
            q.pop();
            for (int v : adj[u]) {
                if (!visited[v]) {
                    visited[v] = true;
                    q.push(v);
                }
            }
        }

        cout << (visited[target] ? "yes" : "no") << "\n";
    }
}
