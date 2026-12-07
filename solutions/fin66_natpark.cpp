#include <bits/stdc++.h>
using namespace std;
// Kruskal where forest roads weigh "infinity": process normal roads by cost, then forest roads.
// This minimises (#forest, cost) lexicographically.
vector<int> p; int find(int x){ return p[x]==x?x:p[x]=find(p[x]); }
int main(){
    int n,m; scanf("%d %d",&n,&m); vector<array<long long,3>> e(m);
    for(auto &x:e){ long long a,b,c; scanf("%lld %lld %lld",&a,&b,&c); x={c<0?(long long)1e18:c,a,b}; }
    sort(e.begin(),e.end()); p.resize(n+1); iota(p.begin(),p.end(),0);
    long long forest=0,cost=0;
    for(auto &x:e){ int a=find(x[1]),b=find(x[2]); if(a==b) continue; p[a]=b;
        if(x[0]==(long long)1e18) forest++; else cost+=x[0]; }
    printf("%lld %lld\n",forest,cost);
}
