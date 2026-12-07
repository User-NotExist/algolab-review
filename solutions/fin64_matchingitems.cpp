#include <bits/stdc++.h>
using namespace std;
// Prices sorted: answer = index of the last price <= P[X]+Y  -> upper_bound - 1.
int main(){
    int n,q; scanf("%d %d",&n,&q); vector<long long> p(n);
    for(auto &v:p) scanf("%lld",&v);
    while(q--){ int x; long long y; scanf("%d %lld",&x,&y);
        printf("%d\n",(int)(upper_bound(p.begin(),p.end(),p[x-1]+y)-p.begin())); }
}
