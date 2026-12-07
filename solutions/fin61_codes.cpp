#include <bits/stdc++.h>
using namespace std;
// Count |a[i]-a[i+1]| and |a[i]-a[i+2]| in an array (values <= 20000); smallest most-frequent.
int c[20005];
int main(){
    int n; scanf("%d",&n); vector<int> a(n); for(auto &x:a) scanf("%d",&x);
    for(int i=0;i+1<n;i++) c[abs(a[i]-a[i+1])]++;
    for(int i=0;i+2<n;i++) c[abs(a[i]-a[i+2])]++;
    int best=0; for(int v=1;v<=20000;v++) if(c[v]>c[best]) best=v;
    printf("%d\n",best);
}
