#include <bits/stdc++.h>
using namespace std;
// O(N^2) LIS-style DP, twice (non-decreasing and non-increasing), with "different colour" on transitions.
int main(){
    int n; scanf("%d",&n); vector<int> y(n),c(n); for(int i=0;i<n;i++) scanf("%d %d",&y[i],&c[i]);
    vector<int> up(n,1),dn(n,1); int best=0;
    for(int i=0;i<n;i++){ for(int j=0;j<i;j++) if(c[j]!=c[i]){
            if(y[j]<=y[i]) up[i]=max(up[i],up[j]+1);
            if(y[j]>=y[i]) dn[i]=max(dn[i],dn[j]+1); }
        best=max({best,up[i],dn[i]}); }
    printf("%d\n",best);
}
