#include <bits/stdc++.h>
using namespace std;
// count(pairs with sum <= X) via two pointers on the sorted array; answer = f(G+T) - f(G-T-1)
int n; vector<long long> x;
long long cnt(long long lim){
    long long c=0; int j=n-1;
    for(int i=0;i<n;i++){
        while(j>i && x[i]+x[j]>lim) j--;
        if(j<=i) break;
        c += j-i;
    }
    return c;
}
int main(){
    long long g,t; scanf("%d %lld %lld",&n,&g,&t);
    x.resize(n); for(auto &v:x) scanf("%lld",&v);
    printf("%lld\n", cnt(g+t)-cnt(g-t-1));
}
