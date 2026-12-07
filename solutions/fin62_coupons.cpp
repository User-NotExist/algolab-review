#include <bits/stdc++.h>
using namespace std;
// Simulate the stated greedy: from the largest coupon down, take W / C_i of each.
int main(){
    int n; long long w; scanf("%d %lld",&n,&w); vector<long long> c(n),r(n);
    for(auto &x:c) scanf("%lld",&x);
    for(int i=n-1;i>=0;i--){ r[i]=w/c[i]; w%=c[i]; }
    for(int i=0;i<n;i++) printf(i?" %lld":"%lld",r[i]); printf("\n");
}
