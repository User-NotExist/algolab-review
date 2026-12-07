#include <bits/stdc++.h>
using namespace std;
// dp over "last action". Keep the best and second-best (with a different action) of the previous
// round, so "max over b != a" is O(1). Total O(N*K) <= 1e8 simple ops.
int main(){
    int n,k; scanf("%d %d",&n,&k); vector<int> o(n); for(auto &x:o) scanf("%d",&x);
    auto score=[&](int a,int op){ if(a==op%k+1) return 1; if(op==a%k+1) return -1; return 0; };
    long long b1=0,b2=0; int a1=0;          // before round 1: any action allowed
    for(int i=0;i<n;i++){
        long long n1=LLONG_MIN,n2=LLONG_MIN; int na=-1;
        for(int a=1;a<=k;a++){
            long long v=score(a,o[i]) + (a==a1? b2 : b1);
            if(v>n1){ n2=n1; n1=v; na=a; } else if(v>n2) n2=v;
        }
        b1=n1; b2=n2; a1=na;
    }
    printf("%lld\n",b1);
}
