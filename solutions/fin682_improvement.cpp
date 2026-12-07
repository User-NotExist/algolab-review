#include <bits/stdc++.h>
using namespace std;
// Scan from the right keeping max of LATER scores (j > i). 3x first, else 2x.
int main(){
    ios_base::sync_with_stdio(false); cin.tie(0);
    int n; cin>>n; vector<long long> x(n); for(auto &v:x) cin>>v;
    long long mx=-1; int a=0,b=0;
    for(int i=n-1;i>=0;i--){ if(mx>=3*x[i]) a++; else if(mx>=2*x[i]) b++; mx=max(mx,x[i]); }
    cout<<a<<" "<<b<<"\n";
}
