#include <bits/stdc++.h>
using namespace std;
// Multi-source BFS from all warehouses; heavy product -> ignore dirt roads.
int main(){
    int n,m,k; scanf("%d %d %d",&n,&m,&k); vector<vector<pair<int,int>>> g(n+1);
    for(int i=0;i<m;i++){int a,b,c; scanf("%d %d %d",&a,&b,&c); g[a].push_back({b,c}); g[b].push_back({a,c});}
    vector<int> d(n+1,-1); queue<int> q;
    for(int i=0;i<k;i++){int w; scanf("%d",&w); if(d[w]<0){d[w]=0; q.push(w);} }
    int t,h; scanf("%d %d",&t,&h);
    while(!q.empty()){int u=q.front(); q.pop(); for(auto [v,c]:g[u]) if(d[v]<0 && (h==0||c==1)){d[v]=d[u]+1; q.push(v);} }
    printf("%d\n",d[t]);
}
