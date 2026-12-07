#include <bits/stdc++.h>
using namespace std;
// Directed BFS per query: u->v allowed iff H[v]-H[u] <= P.
int main(){
    int n,m,q; scanf("%d %d %d",&n,&m,&q); vector<int> h(n+1); for(int i=1;i<=n;i++) scanf("%d",&h[i]);
    vector<vector<int>> g(n+1); for(int i=0;i<m;i++){int a,b; scanf("%d %d",&a,&b); g[a].push_back(b); g[b].push_back(a);}
    while(q--){ int s,t,p; scanf("%d %d %d",&s,&t,&p); vector<bool> vis(n+1,false); queue<int> qu; vis[s]=true; qu.push(s);
        while(!qu.empty()){int u=qu.front(); qu.pop(); for(int v:g[u]) if(!vis[v] && h[v]-h[u]<=p){vis[v]=true; qu.push(v);} }
        puts(vis[t]?"yes":"no"); }
}
