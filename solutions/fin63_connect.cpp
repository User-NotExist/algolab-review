#include <bits/stdc++.h>
using namespace std;
// Directed graph: edge u->v if suffix(L-1) of u == prefix(L-1) of v. Build O(N^2 L), BFS per query.
int main(){
    int L,n,t; cin>>L>>n>>t; vector<string> w(n); map<string,int> id;
    for(int i=0;i<n;i++){ cin>>w[i]; id[w[i]]=i; }
    vector<vector<int>> g(n);
    for(int u=0;u<n;u++) for(int v=0;v<n;v++) if(u!=v && w[u].substr(1)==w[v].substr(0,L-1)) g[u].push_back(v);
    while(t--){ string a,b; cin>>a>>b; int s=id[a],e=id[b];
        vector<bool> vis(n,false); queue<int> q; vis[s]=true; q.push(s);
        while(!q.empty()){ int u=q.front(); q.pop(); for(int v:g[u]) if(!vis[v]){vis[v]=true; q.push(v);} }
        cout<<(vis[e]?"yes":"no")<<"\n"; }
}
