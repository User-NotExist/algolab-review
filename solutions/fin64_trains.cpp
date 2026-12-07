#include <bits/stdc++.h>
using namespace std;
// BFS per passenger using routes with C <= L. Careful: query line is "L S T".
int main(){
    int n,m,q; scanf("%d %d %d",&n,&m,&q); vector<vector<pair<int,int>>> g(n+1);
    for(int i=0;i<m;i++){int a,b,c; scanf("%d %d %d",&a,&b,&c); g[a].push_back({b,c}); g[b].push_back({a,c});}
    while(q--){ int l,s,t; scanf("%d %d %d",&l,&s,&t); vector<bool> vis(n+1,false); queue<int> qu; vis[s]=true; qu.push(s);
        while(!qu.empty()){int u=qu.front(); qu.pop(); for(auto [v,c]:g[u]) if(!vis[v] && c<=l){vis[v]=true; qu.push(v);} }
        puts(vis[t]?"yes":"no"); }
}
