#include <bits/stdc++.h>
using namespace std;
// 2D prefix sums + try every rectangle (20^4 = 160k) with area >= A.
long long P[22][22];
int main(){
    int w,l,a; scanf("%d %d %d",&w,&l,&a);
    for(int i=1;i<=w;i++) for(int j=1;j<=l;j++){ long long x; scanf("%lld",&x); P[i][j]=x+P[i-1][j]+P[i][j-1]-P[i-1][j-1]; }
    long long best=-1;
    for(int r1=1;r1<=w;r1++) for(int r2=r1;r2<=w;r2++) for(int c1=1;c1<=l;c1++) for(int c2=c1;c2<=l;c2++)
        if((r2-r1+1)*(c2-c1+1)>=a){ long long s=P[r2][c2]-P[r1-1][c2]-P[r2][c1-1]+P[r1-1][c1-1];
            if(best<0||s<best) best=s; }
    printf("%lld\n",best);
}
