#include <bits/stdc++.h>
using namespace std;
// Cleared scenes always form a contiguous arc. N <= 1000: for every start extend clockwise
// (an arc going left from s is the same as a clockwise arc from another start).
int main(){
    int n; long long h; scanf("%d %lld",&n,&h); vector<long long> x(n); for(auto &v:x) scanf("%lld",&v);
    int best=0;
    for(int s=0;s<n;s++){ long long sum=0; int len=0;
        while(len<n && sum+x[(s+len)%n]<=h){ sum+=x[(s+len)%n]; len++; }
        best=max(best,len); }
    printf("%d\n",best);
}
