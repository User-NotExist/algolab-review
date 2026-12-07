#include <bits/stdc++.h>
using namespace std;
// Greedy: first uncovered garage at x -> put station at x+R, it covers everything up to x+2R.
int main(){
    int n; long long r; scanf("%d %lld",&n,&r); int c=0; long long reach=LLONG_MIN;
    for(int i=0;i<n;i++){ long long x; scanf("%lld",&x); if(x>reach){ c++; reach=x+2*r; } }
    printf("%d\n",c);
}
