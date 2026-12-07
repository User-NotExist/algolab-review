#include <bits/stdc++.h>
using namespace std;
// Greedy on "farthest full-tank position" (a farther full tank is never worse).
// From full tank at p the car reaches p+D. Options for the next refill:
//   (a) drive into the farthest station s with p < s <= p+D   -> full tank at s
//   (b) run out at p+D and walk to a station in (p+D, p+D+E]  -> full tank at p+D
// Done when Z <= p+D+E.
int main(){
    int n; long long z,d,e; scanf("%d %lld %lld %lld",&n,&z,&d,&e); vector<long long> x(n); for(auto &v:x) scanf("%lld",&v);
    long long p=0; int stops=0;
    while(true){
        if(z<=p+d+e){ printf("%d\n",stops); return 0; }
        long long nxt=p;
        int i=upper_bound(x.begin(),x.end(),p+d)-x.begin();      // first station beyond p+D
        if(i>0 && x[i-1]>p) nxt=max(nxt,x[i-1]);                 // (a)
        if(i<n && x[i]<=p+d+e) nxt=max(nxt,p+d);                 // (b)
        if(nxt==p){ printf("-1\n"); return 0; }
        p=nxt; stops++;
    }
}
