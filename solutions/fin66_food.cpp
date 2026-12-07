#include <bits/stdc++.h>
using namespace std;
// Frequency array, then print every value whose count equals the maximum (already in increasing order).
int cnt[100005];
int main(){
    int n; scanf("%d",&n); int best=0;
    for(int i=0;i<n;i++){int a; scanf("%d",&a); best=max(best,++cnt[a]);}
    bool first=true;
    for(int v=1;v<=100000;v++) if(cnt[v]==best){ printf(first?"%d":" %d",v); first=false; }
    printf("\n");
}
