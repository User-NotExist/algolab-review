#include <bits/stdc++.h>
using namespace std;
// Max-heap (handles duplicates, unlike std::set). Carry the top, drink, push back the remainder.
int main(){
    int n,m; scanf("%d %d",&n,&m); priority_queue<long long> pq;
    for(int i=0;i<n;i++){long long x; scanf("%lld",&x); pq.push(x);}
    long long sol=0;
    while(m--){ long long d; scanf("%lld",&d); long long top=pq.top(); pq.pop();
        sol=(sol+top)%7919; pq.push(max(0LL,top-d)); }
    printf("%lld\n",sol);
}
