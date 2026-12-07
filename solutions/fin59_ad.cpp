#include <bits/stdc++.h>
using namespace std;
// N, L <= 1000: just scan the range for the cheapest slot with capacity left.
int main(){
    int n; scanf("%d",&n); vector<int> k(n+1),m(n+1);
    for(int i=1;i<=n;i++) scanf("%d %d",&k[i],&m[i]);
    int l; scanf("%d",&l);
    while(l--){ int s,t; scanf("%d %d",&s,&t); int b=-1;
        for(int i=s;i<=t;i++) if(k[i]>0 && (b<0 || m[i]<m[b])) b=i;
        if(b<0) puts("-1"); else { k[b]--; printf("%d\n",m[b]); } }
}
