#include <bits/stdc++.h>
using namespace std;
// Values up to 1e9 -> use a map (or sort) to count occurrences.
int main(){
    int n; scanf("%d",&n); map<int,int> c;
    for(int i=0;i<n;i++){int x; scanf("%d",&x); c[x]++;}
    int ans=0; for(auto &[k,v]:c) if(v>=3) ans++;
    printf("%d\n",ans);
}
