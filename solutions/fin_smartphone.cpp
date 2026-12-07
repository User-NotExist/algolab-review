#include <bits/stdc++.h>
using namespace std;
// One ordered set per property holding (value, phone id). lower_bound(Y) finds the phone;
// when sold, erase it from ALL three sets.
int main(){
    int n,k; scanf("%d %d",&n,&k); vector<array<long long,4>> ph(n);
    set<pair<long long,int>> st[3];
    for(int i=0;i<n;i++){ for(int j=0;j<4;j++) scanf("%lld",&ph[i][j]);
        st[0].insert({ph[i][0],i}); st[1].insert({ph[i][1],i}); st[2].insert({ph[i][2],i}); }
    // property X: 1 = cpu (C), 2 = memory (M), 3 = screen (S)
    while(k--){ int x; long long y; scanf("%d %lld",&x,&y); x--;
        auto it=st[x].lower_bound({y,-1});
        if(it==st[x].end()){ puts("0"); continue; }
        int id=it->second; printf("%lld\n",ph[id][3]);
        for(int j=0;j<3;j++) st[j].erase({ph[id][j],id}); }
}
