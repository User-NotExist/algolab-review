#include <bits/stdc++.h>
using namespace std;
// Directed BFS: may go u->v only if H[v] <= H[u] + L.
int main(){
    int n,m; long long L; int s,t; scanf("%d %d %lld %d %d",&n,&m,&L,&s,&t);
    vector<long long> h(n+1); for(int i=1;i<=n;i++) scanf("%lld",&h[i]);
    vector<vector<int>> g(n+1);
    for(int i=0;i<m;i++){int a,b; scanf("%d %d",&a,&b); g[a].push_back(b); g[b].push_back(a);}
    vector<int> d(n+1,-1); queue<int> q; d[s]=0; q.push(s);
    while(!q.empty()){int u=q.front(); q.pop(); for(int v:g[u]) if(d[v]<0 && h[v]<=h[u]+L){d[v]=d[u]+1; q.push(v);} }
    printf("%d\n",d[t]);
}
