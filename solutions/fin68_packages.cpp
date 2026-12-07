#include <bits/stdc++.h>
using namespace std;
// Unbounded knapsack, exact amount, minimise cost: dp[v] = min_i dp[v-B_i] + C_i. O(N*K) = 1e6.
int main(){
    int n,k; scanf("%d %d",&n,&k); vector<int> b(k),c(k); for(int i=0;i<k;i++) scanf("%d %d",&b[i],&c[i]);
    vector<long long> dp(n+1,LLONG_MAX/4); dp[0]=0;
    for(int v=1;v<=n;v++) for(int i=0;i<k;i++) if(b[i]<=v) dp[v]=min(dp[v],dp[v-b[i]]+c[i]);
    printf("%lld\n",dp[n]);
}
