#include <bits/stdc++.h>
using namespace std;
// Simulate: hours[day]; accept a job only if every day in [A,B] stays <= 6.
int main(){
    int n; scanf("%d",&n); int hrs[32]={0}, acc=0;
    while(n--){ int a,b,h; scanf("%d %d %d",&a,&b,&h); bool ok=true;
        for(int d=a;d<=b;d++) if(hrs[d]+h>6) ok=false;
        if(ok){ acc++; for(int d=a;d<=b;d++) hrs[d]+=h; } }
    printf("%d\n",acc);
}
