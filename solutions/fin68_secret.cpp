#include <bits/stdc++.h>
using namespace std;
// Longest Repeated Subsequence = LCS(S,S) but never match a character with itself (i != j).
int dp[505][505];
int main(){
    char s[505]; scanf("%s",s); int n=strlen(s);
    for(int i=1;i<=n;i++) for(int j=1;j<=n;j++)
        dp[i][j] = (s[i-1]==s[j-1] && i!=j) ? dp[i-1][j-1]+1 : max(dp[i-1][j],dp[i][j-1]);
    printf("%d\n",dp[n][n]);
}
