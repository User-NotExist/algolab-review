#include <bits/stdc++.h>
using namespace std;
// K=1: Dijkstra from home, min over coffee shops.
// K=2: d1 = Dijkstra from home, dc = multi-source Dijkstra from ALL cookie shops;
//      answer = min over coffee c of d1[c] + dc[c].
typedef long long ll; int n,m,k; vector<vector<pair<int,int>>> g;
vector<ll> dijkstra(vector<int> src){
    vector<ll> d(n+1,LLONG_MAX/4); priority_queue<pair<ll,int>,vector<pair<ll,int>>,greater<>> pq;
    for(int s:src){ d[s]=0; pq.push({0,s}); }
    while(!pq.empty()){ auto [du,u]=pq.top(); pq.pop(); if(du>d[u]) continue;
        for(auto [v,w]:g[u]) if(du+w<d[v]){ d[v]=du+w; pq.push({d[v],v}); } }
    return d;
}
int main(){
    scanf("%d %d %d",&n,&m,&k); vector<int> x(n+1); for(int i=1;i<=n;i++) scanf("%d",&x[i]);
    g.assign(n+1,{}); for(int i=0;i<m;i++){int a,b,w; scanf("%d %d %d",&a,&b,&w); g[a].push_back({b,w}); g[b].push_back({a,w});}
    vector<ll> d1=dijkstra({1}); vector<ll> dc(n+1,0);
    if(k==2){ vector<int> ck; for(int i=1;i<=n;i++) if(x[i]==2) ck.push_back(i); dc=dijkstra(ck); }
    ll ans=LLONG_MAX; for(int i=1;i<=n;i++) if(x[i]==1) ans=min(ans,d1[i]+dc[i]);
    printf("%lld\n",ans);
}
