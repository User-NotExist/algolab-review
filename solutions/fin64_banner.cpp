#include <bits/stdc++.h>
using namespace std;
// Only CONSECUTIVE occurrences of the same height are valid pairs -> remember last index per height.
int main(){
    int n; scanf("%d",&n); unordered_map<int,int> last; int best=-1;
    for(int i=1;i<=n;i++){ int h; scanf("%d",&h);
        auto it=last.find(h); if(it!=last.end()) best=max(best,i-it->second);
        last[h]=i; }
    printf("%d\n",best);
}
