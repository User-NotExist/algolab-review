#include <bits/stdc++.h>
using namespace std;
// Greedy: first house not yet completely covered -> place fence starting exactly at its S.
// That fence completely covers every following house with T <= S + L.
int main(){
    int n; long long L; scanf("%d %lld",&n,&L); int c=0; long long end=LLONG_MIN;
    for(int i=0;i<n;i++){ long long s,t; scanf("%lld %lld",&s,&t); if(t>end){ c++; end=s+L; } }
    printf("%d\n",c);
}
