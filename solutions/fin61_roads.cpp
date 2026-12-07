#include <bits/stdc++.h>
using namespace std;
// Road usable iff its minimum speed L <= S. Union all usable roads, answer each query with find().
vector<int> p; int find(int x){ return p[x]==x?x:p[x]=find(p[x]); }
int main(){
    int n,m,s,q; scanf("%d %d %d %d",&n,&m,&s,&q);
    p.resize(n+1); iota(p.begin(),p.end(),0);
    for(int i=0;i<m;i++){int x,y,l; scanf("%d %d %d",&x,&y,&l); if(l<=s) p[find(x)]=find(y);}
    while(q--){int a,b; scanf("%d %d",&a,&b); puts(find(a)==find(b)?"yes":"no");}
}
