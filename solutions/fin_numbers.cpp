#include <bits/stdc++.h>
using namespace std;
// dp[i] = best money standing on step i (dp[0]=0 is the ground).
// dp[i] = a[i] + max dp[j] for i-4 <= j < i, provided no mandatory step lies strictly between j and i.
// Finish by jumping from j (N-3 <= j <= N) past step N, again skipping no mandatory step.
const long long NEG=LLONG_MIN/4;
int main(){
    int n; scanf("%d",&n); vector<long long> a(n+1); vector<int> mand(n+2,0);
    for(int i=1;i<=n;i++) scanf("%lld",&a[i]);
    for(int i=1;i<=n;i++) scanf("%d",&mand[i]);
    vector<long long> dp(n+1,NEG); dp[0]=0;
    for(int i=1;i<=n;i++){
        for(int j=i-1;j>=max(0,i-4);j--){ if(dp[j]>NEG) dp[i]=max(dp[i],dp[j]+a[i]); if(mand[j]) break; }
    }
    long long ans=NEG;
    for(int j=n;j>=max(0,n-3);j--){ if(dp[j]>NEG) ans=max(ans,dp[j]); if(mand[j]) break; }
    printf("%lld\n",ans);
}
