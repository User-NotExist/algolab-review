#include <bits/stdc++.h>
using namespace std;
// Sort prices, sliding window: largest window with x[r]-x[l] <= L.
int main(){
    int n; long long L; scanf("%d %lld",&n,&L);
    vector<long long> x(n); for(auto &v:x) scanf("%lld",&v);
    sort(x.begin(),x.end());
    int best=0;
    for(int l=0,r=0;r<n;r++){ while(x[r]-x[l]>L) l++; best=max(best,r-l+1); }
    printf("%d\n",best);
}
