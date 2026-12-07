#include <bits/stdc++.h>
using namespace std;
// Activity selection: sort by right end, take an interval if it starts after the last taken end.
int main(){
    int n,m; scanf("%d %d",&n,&m);
    vector<pair<int,int>> v(m); for(auto &[b,a]:v) scanf("%d %d",&a,&b); // stored (end,start)
    sort(v.begin(),v.end());
    int last=0, c=0;
    for(auto [b,a]:v) if(a>last){ c++; last=b; }
    printf("%d\n",c);
}
