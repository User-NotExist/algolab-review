#include <bits/stdc++.h>
using namespace std;
// Small: BFS per query using roads with H >= Z.
int main(){
    int n,m,k; scanf("%d %d %d",&n,&m,&k); vector<vector<pair<int,int>>> g(n+1);
    for(int i=0;i<m;i++){int c,d,h; scanf("%d %d %d",&c,&d,&h); g[c].push_back({d,h}); g[d].push_back({c,h});}
    while(k--){ int x,y,z; scanf("%d %d %d",&x,&y,&z); vector<bool> vis(n+1,false); queue<int> q; vis[x]=true; q.push(x);
        while(!q.empty()){int u=q.front(); q.pop(); for(auto [v,h]:g[u]) if(h>=z && !vis[v]){vis[v]=true; q.push(v);} }
        puts(vis[y]?"yes":"no"); }
}
