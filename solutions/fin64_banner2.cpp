#include <bits/stdc++.h>
using namespace std;
// For each right pole b, try every height h in [Hb-K, Hb+K]: candidate a = last occurrence of h before b.
// Valid iff no pole of height Hb lies strictly between a and b, i.e. last[Hb] < a (or h == Hb).
// (No pole of height h between them is automatic because a is the LAST h.)  O(N*K).
const int OFF=25, MAXH=100000+2*OFF;
int last_[MAXH];               // 0 = not seen yet; padded so h-K and h+K never go out of range
int main(){
    int n,k; scanf("%d %d",&n,&k); int best=-1;
    for(int b=1;b<=n;b++){ int hb; scanf("%d",&hb); hb+=OFF;
        for(int h=hb-k;h<=hb+k;h++){ int a=last_[h];
            if(a && (h==hb || last_[hb]<a)) best=max(best,b-a); }
        last_[hb]=b; }
    printf("%d\n",best);
}
