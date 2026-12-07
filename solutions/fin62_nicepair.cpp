#include <bits/stdc++.h>
using namespace std;
// For each paper, partners = papers with weight L-W of a DIFFERENT colour. Each pair counted twice.
int main(){
    int n; long long L; scanf("%d %lld",&n,&L);
    vector<long long> w(n); vector<int> c(n);
    unordered_map<long long,int> byW;            // weight -> how many papers (any colour)
    set<pair<long long,int>> wc;                 // (weight,colour) present
    for(int i=0;i<n;i++){ scanf("%lld %d",&w[i],&c[i]); byW[w[i]]++; wc.insert({w[i],c[i]}); }
    long long ans=0;
    for(int i=0;i<n;i++){ long long need=L-w[i]; auto it=byW.find(need); if(it==byW.end()) continue;
        ans += it->second - (wc.count({need,c[i]})?1:0); }
    printf("%lld\n",ans/2);
}
