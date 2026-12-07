#include <bits/stdc++.h>
using namespace std;
// Unweighted shortest path: BFS using only tunnels with H >= C.
int main(){
    int n,m; scanf("%d %d",&n,&m);
    vector<vector<pair<int,int>>> g(n+1);
    for(int i=0;i<m;i++){int a,b,h; scanf("%d %d %d",&a,&b,&h); g[a].push_back({b,h}); g[b].push_back({a,h});}
    int s,t,c; scanf("%d %d %d",&s,&t,&c);
    vector<int> d(n+1,-1); queue<int> q; d[s]=0; q.push(s);
    while(!q.empty()){ int u=q.front(); q.pop();
        for(auto [v,h]:g[u]) if(h>=c && d[v]<0){ d[v]=d[u]+1; q.push(v);} }
    printf("%d\n",d[t]);
}
