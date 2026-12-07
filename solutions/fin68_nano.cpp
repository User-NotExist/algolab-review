#include <bits/stdc++.h>
using namespace std;
// Kruskal: keep merging cheapest edges until exactly K components remain.
vector<int> p;
int find(int x){ return p[x]==x ? x : p[x]=find(p[x]); }
int main(){
    int n,m,k; scanf("%d %d %d",&n,&m,&k);
    vector<array<int,3>> e(m);
    for(auto &x:e) scanf("%d %d %d",&x[1],&x[2],&x[0]);   // store as {cost,a,b}
    sort(e.begin(),e.end());
    p.resize(n+1); iota(p.begin(),p.end(),0);
    long long cost=0; int comps=n;
    for(auto &x:e){
        if(comps==k) break;
        int a=find(x[1]), b=find(x[2]);
        if(a!=b){ p[a]=b; cost+=x[0]; comps--; }
    }
    printf("%lld\n",cost);
}
