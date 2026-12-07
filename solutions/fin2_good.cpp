#include <bits/stdc++.h>
using namespace std;
// Brute force: every cell has the same denominator (N+M-2), so compare SUMS of |x-y| - no floats needed.
int main(){
    int n,m; scanf("%d %d",&n,&m); vector<vector<long long>> a(n,vector<long long>(m));
    for(auto &r:a) for(auto &x:r) scanf("%lld",&x);
    long long best=LLONG_MAX, ans=0;
    for(int i=0;i<n;i++) for(int j=0;j<m;j++){ long long s=0;
        for(int k=0;k<m;k++) if(k!=j) s+=llabs(a[i][j]-a[i][k]);
        for(int k=0;k<n;k++) if(k!=i) s+=llabs(a[i][j]-a[k][j]);
        if(s<best){best=s; ans=a[i][j];} }          // strict < keeps topmost, then leftmost
    printf("%lld\n",ans);
}
