import type { Problem } from "./types";

// Generated from the scraped task PDFs and the tested C++ solutions.
export const problems: Problem[] = [
  {
    "id": "fin65_tunnel",
    "title": "Tunnels",
    "topic": "bfs",
    "limits": "1 s, 256 MB",
    "statement": "N ≤ 3000 intersections and M ≤ 30000 two-way tunnels (A, B, H). A car of height C may use a tunnel only if C ≤ H, and every tunnel costs 1 baht. Given S, T and C, print the lowest fee from S to T, or -1 if it is impossible.",
    "keyIdeas": [
      "BFS from S using only tunnels with H ≥ C; the BFS distance to T is the fee."
    ],
    "pitfalls": [],
    "complexity": "O(N + M)",
    "samples": [
      {
        "input": "5 7\n1 2 15\n3 2 3\n4 2 18\n3 4 30\n3 5 13\n4 1 8\n4 5 7\n1 5 7\n",
        "output": "2\n"
      },
      {
        "input": "5 7\n1 2 15\n3 2 3\n4 2 18\n3 4 30\n3 5 13\n4 1 8\n4 5 7\n1 5 10\n",
        "output": "4\n"
      },
      {
        "input": "5 7\n1 2 15\n3 2 3\n4 2 18\n3 4 30\n3 5 13\n4 1 8\n4 5 7\n1 5 15\n",
        "output": "-1\n"
      }
    ],
    "code": "#include <bits/stdc++.h>\nusing namespace std;\n// Unweighted shortest path: BFS using only tunnels with H >= C.\nint main(){\n    int n,m; scanf(\"%d %d\",&n,&m);\n    vector<vector<pair<int,int>>> g(n+1);\n    for(int i=0;i<m;i++){int a,b,h; scanf(\"%d %d %d\",&a,&b,&h); g[a].push_back({b,h}); g[b].push_back({a,h});}\n    int s,t,c; scanf(\"%d %d %d\",&s,&t,&c);\n    vector<int> d(n+1,-1); queue<int> q; d[s]=0; q.push(s);\n    while(!q.empty()){ int u=q.front(); q.pop();\n        for(auto [v,h]:g[u]) if(h>=c && d[v]<0){ d[v]=d[u]+1; q.push(v);} }\n    printf(\"%d\\n\",d[t]);\n}\n"
  },
  {
    "id": "fin59_sky",
    "title": "Over the cloud",
    "topic": "bfs",
    "limits": "1 s, 256 MB",
    "statement": "N ≤ 1e5 rooms with heights Hi and M ≤ 2e5 tunnels. You may walk A → B only if H[B] ≤ H[A] + L (going down is always fine). Input: N M L S T, the heights, then the tunnels. Print the minimum number of tunnels from S to T, or -1.",
    "keyIdeas": [
      "The rule depends on the direction of travel, so test it inside the BFS loop for each step u → v, not when reading edges."
    ],
    "pitfalls": [
      "Heights reach 1e9, so H[A] + L needs long long."
    ],
    "complexity": "O(N + M)",
    "samples": [
      {
        "input": "4 4 10 1 4\n10\n15\n20\n25\n1 4\n2 1\n3 2\n3 4\n",
        "output": "3\n"
      },
      {
        "input": "4 4 15 1 4\n10\n15\n20\n25\n1 4\n2 1\n3 2\n3 4\n",
        "output": "1\n"
      },
      {
        "input": "4 4 5 1 4\n10\n15\n20\n26\n1 4\n2 1\n3 2\n3 4\n",
        "output": "-1\n"
      }
    ],
    "code": "#include <bits/stdc++.h>\nusing namespace std;\n// Directed BFS: may go u->v only if H[v] <= H[u] + L.\nint main(){\n    int n,m; long long L; int s,t; scanf(\"%d %d %lld %d %d\",&n,&m,&L,&s,&t);\n    vector<long long> h(n+1); for(int i=1;i<=n;i++) scanf(\"%lld\",&h[i]);\n    vector<vector<int>> g(n+1);\n    for(int i=0;i<m;i++){int a,b; scanf(\"%d %d\",&a,&b); g[a].push_back(b); g[b].push_back(a);}\n    vector<int> d(n+1,-1); queue<int> q; d[s]=0; q.push(s);\n    while(!q.empty()){int u=q.front(); q.pop(); for(int v:g[u]) if(d[v]<0 && h[v]<=h[u]+L){d[v]=d[u]+1; q.push(v);} }\n    printf(\"%d\\n\",d[t]);\n}\n"
  },
  {
    "id": "fin64_buses",
    "title": "Buses",
    "topic": "bfs",
    "limits": "1 s, 256 MB",
    "statement": "N ≤ 3000 stations with heights, M ≤ 30000 two-way routes, Q ≤ 10 questions (S, T, P). A bus with power P can go i → j only if Hj − Hi ≤ P. Answer yes or no for each question.",
    "keyIdeas": [
      "Q is tiny, so run one directed BFS per question."
    ],
    "pitfalls": [],
    "complexity": "O(Q (N + M))",
    "samples": [
      {
        "input": "5 7 4\n20 1 3 7 13\n1 2\n2 4\n4 1\n3 2\n3 4\n3 5\n4 5\n1 5 6\n1 5 5\n2 1 14\n2 1 10\n",
        "output": "yes\nno\nyes\nno\n"
      }
    ],
    "code": "#include <bits/stdc++.h>\nusing namespace std;\n// Directed BFS per query: u->v allowed iff H[v]-H[u] <= P.\nint main(){\n    int n,m,q; scanf(\"%d %d %d\",&n,&m,&q); vector<int> h(n+1); for(int i=1;i<=n;i++) scanf(\"%d\",&h[i]);\n    vector<vector<int>> g(n+1); for(int i=0;i<m;i++){int a,b; scanf(\"%d %d\",&a,&b); g[a].push_back(b); g[b].push_back(a);}\n    while(q--){ int s,t,p; scanf(\"%d %d %d\",&s,&t,&p); vector<bool> vis(n+1,false); queue<int> qu; vis[s]=true; qu.push(s);\n        while(!qu.empty()){int u=qu.front(); qu.pop(); for(int v:g[u]) if(!vis[v] && h[v]-h[u]<=p){vis[v]=true; qu.push(v);} }\n        puts(vis[t]?\"yes\":\"no\"); }\n}\n"
  },
  {
    "id": "fin64_trains",
    "title": "Trains",
    "topic": "bfs",
    "limits": "1 s, 256 MB",
    "statement": "N ≤ 3000 stations, M ≤ 30000 routes (A, B, C) that need a ticket level of at least C. Q ≤ 10 passengers, each given as L S T (level first). Answer yes or no for each passenger.",
    "keyIdeas": [
      "BFS per passenger over routes with C ≤ L."
    ],
    "pitfalls": [
      "The query order is L S T, not S T L."
    ],
    "complexity": "O(Q (N + M))",
    "samples": [
      {
        "input": "5 7 4\n1 2 20\n1 4 1\n2 4 7\n2 3 3\n3 4 9\n5 3 2\n5 4 10\n10 2 1\n5 4 5\n3 2 5\n6 3 1\n",
        "output": "yes\nno\nyes\nno\n"
      }
    ],
    "code": "#include <bits/stdc++.h>\nusing namespace std;\n// BFS per passenger using routes with C <= L. Careful: query line is \"L S T\".\nint main(){\n    int n,m,q; scanf(\"%d %d %d\",&n,&m,&q); vector<vector<pair<int,int>>> g(n+1);\n    for(int i=0;i<m;i++){int a,b,c; scanf(\"%d %d %d\",&a,&b,&c); g[a].push_back({b,c}); g[b].push_back({a,c});}\n    while(q--){ int l,s,t; scanf(\"%d %d %d\",&l,&s,&t); vector<bool> vis(n+1,false); queue<int> qu; vis[s]=true; qu.push(s);\n        while(!qu.empty()){int u=qu.front(); qu.pop(); for(auto [v,c]:g[u]) if(!vis[v] && c<=l){vis[v]=true; qu.push(v);} }\n        puts(vis[t]?\"yes\":\"no\"); }\n}\n"
  },
  {
    "id": "fin_tour",
    "title": "Tour buses",
    "topic": "bfs",
    "limits": "1 s, 128 MB",
    "statement": "N ≤ 100 cities, M ≤ 1000 roads (C, D, H): a bus of height at most H may use the road. K ≤ 100 questions X Y Z: can a bus of height Z travel from X to Y?",
    "keyIdeas": [
      "The same pattern as Trains with the inequality flipped: use roads with H ≥ Z."
    ],
    "pitfalls": [],
    "complexity": "O(K (N + M))",
    "samples": [
      {
        "input": "4 4 8\n1 2 10\n2 3 15\n1 3 20\n3 4 17\n1 4 10\n3 1 10\n1 2 12\n4 2 16\n4 1 16\n3 1 20\n1 4 20\n4 2 20\n",
        "output": "yes\nyes\nyes\nno\nyes\nyes\nno\nno\n"
      }
    ],
    "code": "#include <bits/stdc++.h>\nusing namespace std;\n// Small: BFS per query using roads with H >= Z.\nint main(){\n    int n,m,k; scanf(\"%d %d %d\",&n,&m,&k); vector<vector<pair<int,int>>> g(n+1);\n    for(int i=0;i<m;i++){int c,d,h; scanf(\"%d %d %d\",&c,&d,&h); g[c].push_back({d,h}); g[d].push_back({c,h});}\n    while(k--){ int x,y,z; scanf(\"%d %d %d\",&x,&y,&z); vector<bool> vis(n+1,false); queue<int> q; vis[x]=true; q.push(x);\n        while(!q.empty()){int u=q.front(); q.pop(); for(auto [v,h]:g[u]) if(h>=z && !vis[v]){vis[v]=true; q.push(v);} }\n        puts(vis[y]?\"yes\":\"no\"); }\n}\n"
  },
  {
    "id": "fin62_delivery",
    "title": "Delivery Hub",
    "topic": "bfs",
    "limits": "1 s, 256 MB",
    "statement": "N ≤ 1e5 hubs, M ≤ 2e5 roads (A, B, C), each taking 1 unit of time; C = 1 is concrete, 0 is dirt. K ≤ 10 hubs are warehouses. The last line is T H: deliver to T; if H = 1 the product is heavy and may only travel on concrete roads. Print the minimum time, or -1.",
    "keyIdeas": [
      "Multi-source BFS: push every warehouse into the queue at distance 0.",
      "For heavy products, skip dirt roads."
    ],
    "pitfalls": [],
    "complexity": "O(N + M)",
    "samples": [
      {
        "input": "7 7 2\n1 6 0\n6 5 0\n2 1 1\n2 4 1\n4 5 1\n1 3 0\n7 3 0\n1 3\n5 0\n",
        "output": "2\n"
      },
      {
        "input": "7 7 2\n1 6 0\n6 5 0\n2 1 1\n2 4 1\n4 5 1\n1 3 0\n7 3 0\n1 3\n5 1\n",
        "output": "3\n"
      },
      {
        "input": "7 7 2\n1 6 0\n6 5 0\n2 1 1\n2 4 1\n4 5 1\n1 3 0\n7 3 0\n1 3\n7 1\n",
        "output": "-1\n"
      }
    ],
    "code": "#include <bits/stdc++.h>\nusing namespace std;\n// Multi-source BFS from all warehouses; heavy product -> ignore dirt roads.\nint main(){\n    int n,m,k; scanf(\"%d %d %d\",&n,&m,&k); vector<vector<pair<int,int>>> g(n+1);\n    for(int i=0;i<m;i++){int a,b,c; scanf(\"%d %d %d\",&a,&b,&c); g[a].push_back({b,c}); g[b].push_back({a,c});}\n    vector<int> d(n+1,-1); queue<int> q;\n    for(int i=0;i<k;i++){int w; scanf(\"%d\",&w); if(d[w]<0){d[w]=0; q.push(w);} }\n    int t,h; scanf(\"%d %d\",&t,&h);\n    while(!q.empty()){int u=q.front(); q.pop(); for(auto [v,c]:g[u]) if(d[v]<0 && (h==0||c==1)){d[v]=d[u]+1; q.push(v);} }\n    printf(\"%d\\n\",d[t]);\n}\n"
  },
  {
    "id": "fin63_connect",
    "title": "Connecting words",
    "topic": "bfs",
    "limits": "1 s, 256 MB",
    "statement": "N ≤ 1000 uppercase words of length L ≤ 10 and T ≤ 10 questions. Word w2 follows w1 if the first L−1 letters of w2 equal the last L−1 letters of w1. For each question (w1, w2), can a chain of words go from w1 to w2?",
    "keyIdeas": [
      "Build a directed graph in O(N² L), then BFS per question."
    ],
    "pitfalls": [],
    "complexity": "O(N² L)",
    "samples": [
      {
        "input": "5 10 4\nLOFFI\nHELLO\nLLOFF\nOFFIC\nELLOF\nGOODE\nFOODE\nOODEN\nGARDE\nARDEN\nHELLO OFFIC\nGOODE FOODE\nFOODE GARDE\nGARDE ARDEN\n",
        "output": "yes\nno\nno\nyes\n"
      }
    ],
    "code": "#include <bits/stdc++.h>\nusing namespace std;\n// Directed graph: edge u->v if suffix(L-1) of u == prefix(L-1) of v. Build O(N^2 L), BFS per query.\nint main(){\n    int L,n,t; cin>>L>>n>>t; vector<string> w(n); map<string,int> id;\n    for(int i=0;i<n;i++){ cin>>w[i]; id[w[i]]=i; }\n    vector<vector<int>> g(n);\n    for(int u=0;u<n;u++) for(int v=0;v<n;v++) if(u!=v && w[u].substr(1)==w[v].substr(0,L-1)) g[u].push_back(v);\n    while(t--){ string a,b; cin>>a>>b; int s=id[a],e=id[b];\n        vector<bool> vis(n,false); queue<int> q; vis[s]=true; q.push(s);\n        while(!q.empty()){ int u=q.front(); q.pop(); for(int v:g[u]) if(!vis[v]){vis[v]=true; q.push(v);} }\n        cout<<(vis[e]?\"yes\":\"no\")<<\"\\n\"; }\n}\n"
  },
  {
    "id": "fin61_roads",
    "title": "Roads",
    "topic": "dsu",
    "limits": "2 s, 256 MB",
    "statement": "N ≤ 1e5 cities, M ≤ 2e5 roads (X, Y, L) where L is a minimum speed limit. You never drive faster than S. Answer Q ≤ 1e5 questions A B with yes or no.",
    "keyIdeas": [
      "A road is usable iff L ≤ S. Union all usable roads once; each question is then one find()."
    ],
    "pitfalls": [
      "BFS per question is O(Q (N + M)), too slow for Q = 1e5."
    ],
    "complexity": "O((M + Q) α(N))",
    "samples": [
      {
        "input": "5 5 80 3\n1 3 0\n1 2 10\n3 2 150\n3 4 100\n4 5 10\n1 3\n2 4\n5 4\n",
        "output": "yes\nno\nyes\n"
      },
      {
        "input": "5 6 80 3\n1 3 0\n1 2 10\n3 2 150\n3 4 100\n4 5 10\n5 3 40\n1 3\n2 4\n5 4\n",
        "output": "yes\nyes\nyes\n"
      }
    ],
    "code": "#include <bits/stdc++.h>\nusing namespace std;\n// Road usable iff its minimum speed L <= S. Union all usable roads, answer each query with find().\nvector<int> p; int find(int x){ return p[x]==x?x:p[x]=find(p[x]); }\nint main(){\n    int n,m,s,q; scanf(\"%d %d %d %d\",&n,&m,&s,&q);\n    p.resize(n+1); iota(p.begin(),p.end(),0);\n    for(int i=0;i<m;i++){int x,y,l; scanf(\"%d %d %d\",&x,&y,&l); if(l<=s) p[find(x)]=find(y);}\n    while(q--){int a,b; scanf(\"%d %d\",&a,&b); puts(find(a)==find(b)?\"yes\":\"no\");}\n}\n"
  },
  {
    "id": "fin68_nano",
    "title": "Nano product",
    "topic": "dsu",
    "limits": "1 s, 128 MB",
    "statement": "N ≤ 1e5 elements and M ≤ 2e5 processes; process i joins Ai and Bi at cost Ci. K is 1 or 2. Find the minimum cost so that exactly K components remain. It is always possible.",
    "keyIdeas": [
      "Kruskal: sort by cost and merge, but stop as soon as the number of components equals K.",
      "K = 2 is the MST minus its most expensive edge."
    ],
    "pitfalls": [],
    "complexity": "O(M log M)",
    "samples": [
      {
        "input": "5 7 1\n1 2 1\n2 5 5\n3 4 9\n3 1 3\n2 3 2\n3 5 8\n4 5 4\n",
        "output": "12\n"
      },
      {
        "input": "5 7 2\n1 2 1\n2 5 5\n3 4 9\n3 1 3\n2 3 2\n3 5 8\n4 5 4\n",
        "output": "7\n"
      }
    ],
    "code": "#include <bits/stdc++.h>\nusing namespace std;\n// Kruskal: keep merging cheapest edges until exactly K components remain.\nvector<int> p;\nint find(int x){ return p[x]==x ? x : p[x]=find(p[x]); }\nint main(){\n    int n,m,k; scanf(\"%d %d %d\",&n,&m,&k);\n    vector<array<int,3>> e(m);\n    for(auto &x:e) scanf(\"%d %d %d\",&x[1],&x[2],&x[0]);   // store as {cost,a,b}\n    sort(e.begin(),e.end());\n    p.resize(n+1); iota(p.begin(),p.end(),0);\n    long long cost=0; int comps=n;\n    for(auto &x:e){\n        if(comps==k) break;\n        int a=find(x[1]), b=find(x[2]);\n        if(a!=b){ p[a]=b; cost+=x[0]; comps--; }\n    }\n    printf(\"%lld\\n\",cost);\n}\n"
  },
  {
    "id": "fin66_natpark",
    "title": "Camp sites",
    "topic": "dsu",
    "limits": "1 s, 256 MB",
    "statement": "N ≤ 1e5 camp sites and M ≤ 2e5 candidate roads (A, B, C). C = −1 means the road cuts through the forest; otherwise C is its cost. Build N−1 roads connecting every site, first minimising forest roads, then the total cost. Print both numbers.",
    "keyIdeas": [
      "Give forest roads weight 'infinity' so Kruskal takes them last; this minimises (forest count, cost) in that order."
    ],
    "pitfalls": [],
    "complexity": "O(M log M)",
    "samples": [
      {
        "input": "4 6\n1 2 1\n2 3 6\n3 4 5\n1 4 9\n1 3 2\n2 4 7\n",
        "output": "0 8\n"
      },
      {
        "input": "7 9\n1 2 10\n1 3 9\n2 4 13\n3 4 2\n3 2 -1\n5 4 -1\n5 7 7\n6 5 -1\n6 7 15\n",
        "output": "1 43\n"
      }
    ],
    "code": "#include <bits/stdc++.h>\nusing namespace std;\n// Kruskal where forest roads weigh \"infinity\": process normal roads by cost, then forest roads.\n// This minimises (#forest, cost) lexicographically.\nvector<int> p; int find(int x){ return p[x]==x?x:p[x]=find(p[x]); }\nint main(){\n    int n,m; scanf(\"%d %d\",&n,&m); vector<array<long long,3>> e(m);\n    for(auto &x:e){ long long a,b,c; scanf(\"%lld %lld %lld\",&a,&b,&c); x={c<0?(long long)1e18:c,a,b}; }\n    sort(e.begin(),e.end()); p.resize(n+1); iota(p.begin(),p.end(),0);\n    long long forest=0,cost=0;\n    for(auto &x:e){ int a=find(x[1]),b=find(x[2]); if(a==b) continue; p[a]=b;\n        if(x[0]==(long long)1e18) forest++; else cost+=x[0]; }\n    printf(\"%lld %lld\\n\",forest,cost);\n}\n"
  },
  {
    "id": "fin67_coffeecookies",
    "title": "Coffee and cookies",
    "topic": "dijkstra",
    "limits": "2 s, 256 MB",
    "statement": "N ≤ 1e5 intersections and M ≤ 2e5 weighted two-way streets. Each intersection has nothing (0), a coffee shop (1) or a cookie shop (2). Home is intersection 1. K = 1: fastest way to any coffee shop. K = 2: fastest way to get coffee and then a cookie.",
    "keyIdeas": [
      "K = 2: d1 = Dijkstra from home; dc = one Dijkstra started from all cookie shops at once. Answer = min over coffee shops c of d1[c] + dc[c]."
    ],
    "pitfalls": [
      "Walking through a cookie shop before getting coffee is allowed but does not count."
    ],
    "complexity": "O(M log N)",
    "samples": [
      {
        "input": "6 9 1\n0 0 1 1 2 2\n1 2 3\n1 3 5\n2 3 10\n2 5 1\n5 3 40\n3 6 15\n5 6 7\n5 4 3\n4 6 12\n",
        "output": "5\n"
      },
      {
        "input": "6 9 2\n0 0 1 1 2 2\n1 2 3\n1 3 5\n2 3 10\n2 5 1\n5 3 40\n3 6 15\n5 6 7\n5 4 3\n4 6 12\n",
        "output": "10\n"
      }
    ],
    "code": "#include <bits/stdc++.h>\nusing namespace std;\n// K=1: Dijkstra from home, min over coffee shops.\n// K=2: d1 = Dijkstra from home, dc = multi-source Dijkstra from ALL cookie shops;\n//      answer = min over coffee c of d1[c] + dc[c].\ntypedef long long ll; int n,m,k; vector<vector<pair<int,int>>> g;\nvector<ll> dijkstra(vector<int> src){\n    vector<ll> d(n+1,LLONG_MAX/4); priority_queue<pair<ll,int>,vector<pair<ll,int>>,greater<>> pq;\n    for(int s:src){ d[s]=0; pq.push({0,s}); }\n    while(!pq.empty()){ auto [du,u]=pq.top(); pq.pop(); if(du>d[u]) continue;\n        for(auto [v,w]:g[u]) if(du+w<d[v]){ d[v]=du+w; pq.push({d[v],v}); } }\n    return d;\n}\nint main(){\n    scanf(\"%d %d %d\",&n,&m,&k); vector<int> x(n+1); for(int i=1;i<=n;i++) scanf(\"%d\",&x[i]);\n    g.assign(n+1,{}); for(int i=0;i<m;i++){int a,b,w; scanf(\"%d %d %d\",&a,&b,&w); g[a].push_back({b,w}); g[b].push_back({a,w});}\n    vector<ll> d1=dijkstra({1}); vector<ll> dc(n+1,0);\n    if(k==2){ vector<int> ck; for(int i=1;i<=n;i++) if(x[i]==2) ck.push_back(i); dc=dijkstra(ck); }\n    ll ans=LLONG_MAX; for(int i=1;i<=n;i++) if(x[i]==1) ans=min(ans,d1[i]+dc[i]);\n    printf(\"%lld\\n\",ans);\n}\n"
  },
  {
    "id": "fin68_secret",
    "title": "Secret",
    "topic": "dp",
    "limits": "1 s, 128 MB",
    "statement": "A string S of length ≤ 500. Find the length of the longest string that appears twice as a subsequence of S, where matching characters of the two copies use different positions.",
    "keyIdeas": [
      "Longest repeated subsequence = LCS(S, S) where S[i] may not match itself (i ≠ j)."
    ],
    "pitfalls": [],
    "complexity": "O(n²)",
    "samples": [
      {
        "input": "khahebelllozowfmokorpr\n",
        "output": "8\n"
      },
      {
        "input": "aeddaedbcb\n",
        "output": "4\n"
      }
    ],
    "code": "#include <bits/stdc++.h>\nusing namespace std;\n// Longest Repeated Subsequence = LCS(S,S) but never match a character with itself (i != j).\nint dp[505][505];\nint main(){\n    char s[505]; scanf(\"%s\",s); int n=strlen(s);\n    for(int i=1;i<=n;i++) for(int j=1;j<=n;j++)\n        dp[i][j] = (s[i-1]==s[j-1] && i!=j) ? dp[i-1][j-1]+1 : max(dp[i-1][j],dp[i][j-1]);\n    printf(\"%d\\n\",dp[n][n]);\n}\n"
  },
  {
    "id": "fin_numbers",
    "title": "Amusing Staircase",
    "topic": "dp",
    "limits": "1 s, 32 MB",
    "statement": "N ≤ 1e5 steps with values in [−10000, 10000]. Start on the ground (step 0), climb 1 to 4 steps at a time without going back, and finish past step N. Some steps are mandatory. Maximise the money collected (it may be negative).",
    "keyIdeas": [
      "dp[i] = best total standing on step i; dp[0] = 0.",
      "dp[i] = a[i] + max dp[j] for i−4 ≤ j < i, stopping the scan once you pass a mandatory step.",
      "Finish from any j ≥ N−3 with no mandatory step after j."
    ],
    "pitfalls": [],
    "complexity": "O(N)",
    "samples": [
      {
        "input": "5\n-1 -1 -2 -1 -3\n0 0 0 0 0\n",
        "output": "-1\n"
      },
      {
        "input": "5\n1 2 3 4 5\n0 0 0 0 0\n",
        "output": "15\n"
      },
      {
        "input": "7\n-1 -10 -5 -5 -5 -5 -5\n0 1 0 0 0 0 0\n",
        "output": "-15\n"
      },
      {
        "input": "7\n-1 -10 -5 -5 -5 -5 -5\n1 1 1 1 1 1 1\n",
        "output": "-36\n"
      }
    ],
    "code": "#include <bits/stdc++.h>\nusing namespace std;\n// dp[i] = best money standing on step i (dp[0]=0 is the ground).\n// dp[i] = a[i] + max dp[j] for i-4 <= j < i, provided no mandatory step lies strictly between j and i.\n// Finish by jumping from j (N-3 <= j <= N) past step N, again skipping no mandatory step.\nconst long long NEG=LLONG_MIN/4;\nint main(){\n    int n; scanf(\"%d\",&n); vector<long long> a(n+1); vector<int> mand(n+2,0);\n    for(int i=1;i<=n;i++) scanf(\"%lld\",&a[i]);\n    for(int i=1;i<=n;i++) scanf(\"%d\",&mand[i]);\n    vector<long long> dp(n+1,NEG); dp[0]=0;\n    for(int i=1;i<=n;i++){\n        for(int j=i-1;j>=max(0,i-4);j--){ if(dp[j]>NEG) dp[i]=max(dp[i],dp[j]+a[i]); if(mand[j]) break; }\n    }\n    long long ans=NEG;\n    for(int j=n;j>=max(0,n-3);j--){ if(dp[j]>NEG) ans=max(ans,dp[j]); if(mand[j]) break; }\n    printf(\"%lld\\n\",ans);\n}\n"
  },
  {
    "id": "fin66_rock",
    "title": "Rock Paper Scissors",
    "topic": "dp",
    "limits": "1 s, 256 MB",
    "statement": "K actions (3 ≤ K ≤ 1000): action (i+1) mod K beats action i mod K. A win scores +1, a loss −1, anything else 0. You may not use the same action twice in a row. Given your opponent's N ≤ 1e5 plays, maximise your score.",
    "keyIdeas": [
      "dp over the last action; for 'max over b ≠ a' keep the best value, its action, and the second best."
    ],
    "pitfalls": [],
    "complexity": "O(N K)",
    "samples": [
      {
        "input": "7 3\n1 1 1 1 3 3 3\n",
        "output": "4\n"
      },
      {
        "input": "8 5\n1 2 3 4 4 3 2 1\n",
        "output": "7\n"
      }
    ],
    "code": "#include <bits/stdc++.h>\nusing namespace std;\n// dp over \"last action\". Keep the best and second-best (with a different action) of the previous\n// round, so \"max over b != a\" is O(1). Total O(N*K) <= 1e8 simple ops.\nint main(){\n    int n,k; scanf(\"%d %d\",&n,&k); vector<int> o(n); for(auto &x:o) scanf(\"%d\",&x);\n    auto score=[&](int a,int op){ if(a==op%k+1) return 1; if(op==a%k+1) return -1; return 0; };\n    long long b1=0,b2=0; int a1=0;          // before round 1: any action allowed\n    for(int i=0;i<n;i++){\n        long long n1=LLONG_MIN,n2=LLONG_MIN; int na=-1;\n        for(int a=1;a<=k;a++){\n            long long v=score(a,o[i]) + (a==a1? b2 : b1);\n            if(v>n1){ n2=n1; n1=v; na=a; } else if(v>n2) n2=v;\n        }\n        b1=n1; b2=n2; a1=na;\n    }\n    printf(\"%lld\\n\",b1);\n}\n"
  },
  {
    "id": "fin67_party",
    "title": "Party",
    "topic": "dp",
    "limits": "1 s, 256 MB",
    "statement": "N ≤ 2000 LEDs; LED i is at (i, Yi) with colour Ci. Choose LEDs left to right with heights all non-decreasing or all non-increasing, and consecutive chosen LEDs of different colours. Maximise the count.",
    "keyIdeas": [
      "O(N²) LIS DP, run once for ≤ and once for ≥, allowing j → i only if Cj ≠ Ci."
    ],
    "pitfalls": [],
    "complexity": "O(N²)",
    "samples": [
      {
        "input": "5\n10 1\n15 2\n6 3\n7 4\n6 5\n",
        "output": "3\n"
      },
      {
        "input": "6\n1 1\n3 2\n2 3\n5 2\n6 2\n8 5\n",
        "output": "4\n"
      }
    ],
    "code": "#include <bits/stdc++.h>\nusing namespace std;\n// O(N^2) LIS-style DP, twice (non-decreasing and non-increasing), with \"different colour\" on transitions.\nint main(){\n    int n; scanf(\"%d\",&n); vector<int> y(n),c(n); for(int i=0;i<n;i++) scanf(\"%d %d\",&y[i],&c[i]);\n    vector<int> up(n,1),dn(n,1); int best=0;\n    for(int i=0;i<n;i++){ for(int j=0;j<i;j++) if(c[j]!=c[i]){\n            if(y[j]<=y[i]) up[i]=max(up[i],up[j]+1);\n            if(y[j]>=y[i]) dn[i]=max(dn[i],dn[j]+1); }\n        best=max({best,up[i],dn[i]}); }\n    printf(\"%d\\n\",best);\n}\n"
  },
  {
    "id": "fin68_packages",
    "title": "Packages",
    "topic": "dp",
    "limits": "1 s, 128 MB",
    "statement": "N ≤ 10000 bottles and K ≤ 100 package types; type i holds exactly Bi bottles and costs Ci (B1 = 1). Packages are unlimited. Minimise the cost of sending exactly N bottles.",
    "keyIdeas": [
      "Unbounded knapsack: dp[v] = min over i of dp[v − Bi] + Ci."
    ],
    "pitfalls": [
      "Greedy (largest package first) gives 9 instead of 8 on sample 2."
    ],
    "complexity": "O(N K)",
    "samples": [
      {
        "input": "65 3\n1 1\n3 1\n6 1\n",
        "output": "13\n"
      },
      {
        "input": "24 3\n1 1\n6 2\n7 2\n",
        "output": "8\n"
      }
    ],
    "code": "#include <bits/stdc++.h>\nusing namespace std;\n// Unbounded knapsack, exact amount, minimise cost: dp[v] = min_i dp[v-B_i] + C_i. O(N*K) = 1e6.\nint main(){\n    int n,k; scanf(\"%d %d\",&n,&k); vector<int> b(k),c(k); for(int i=0;i<k;i++) scanf(\"%d %d\",&b[i],&c[i]);\n    vector<long long> dp(n+1,LLONG_MAX/4); dp[0]=0;\n    for(int v=1;v<=n;v++) for(int i=0;i<k;i++) if(b[i]<=v) dp[v]=min(dp[v],dp[v-b[i]]+c[i]);\n    printf(\"%lld\\n\",dp[n]);\n}\n"
  },
  {
    "id": "fin_bestprice",
    "title": "Best price",
    "topic": "dp",
    "limits": "1 s, 32 MB",
    "statement": "A W × L land (both ≤ 20) with a price on each unit cell. Find the cheapest rectangle with area at least A, or -1.",
    "keyIdeas": [
      "2D prefix sums give any rectangle sum in O(1); try all 20⁴ = 160,000 rectangles."
    ],
    "pitfalls": [],
    "complexity": "O(W² L²)",
    "samples": [
      {
        "input": "4 6 8\n10 50 3 10 40 30\n40 1 1 5 30 200\n50 1 5 1 100 50\n100 5 1 1 95 40\n",
        "output": "21\n"
      }
    ],
    "code": "#include <bits/stdc++.h>\nusing namespace std;\n// 2D prefix sums + try every rectangle (20^4 = 160k) with area >= A.\nlong long P[22][22];\nint main(){\n    int w,l,a; scanf(\"%d %d %d\",&w,&l,&a);\n    for(int i=1;i<=w;i++) for(int j=1;j<=l;j++){ long long x; scanf(\"%lld\",&x); P[i][j]=x+P[i-1][j]+P[i][j-1]-P[i-1][j-1]; }\n    long long best=-1;\n    for(int r1=1;r1<=w;r1++) for(int r2=r1;r2<=w;r2++) for(int c1=1;c1<=l;c1++) for(int c2=c1;c2<=l;c2++)\n        if((r2-r1+1)*(c2-c1+1)>=a){ long long s=P[r2][c2]-P[r1-1][c2]-P[r2][c1-1]+P[r1-1][c1-1];\n            if(best<0||s<best) best=s; }\n    printf(\"%lld\\n\",best);\n}\n"
  },
  {
    "id": "fin63_necklace",
    "title": "Precious necklace",
    "topic": "greedy",
    "limits": "1 s, 256 MB",
    "statement": "A necklace of N ≤ 1e8 gems and M ≤ 1e5 demands [ai, bi] (inclusive). Satisfy as many demands as possible without giving any gem twice.",
    "keyIdeas": [
      "Interval scheduling: sort by right end; take an interval if it starts after the last taken end."
    ],
    "pitfalls": [],
    "complexity": "O(M log M)",
    "samples": [
      {
        "input": "12 5\n2 5\n7 12\n3 4\n5 8\n5 6\n",
        "output": "3\n"
      },
      {
        "input": "100 3\n1 10\n2 11\n3 12\n",
        "output": "1\n"
      }
    ],
    "code": "#include <bits/stdc++.h>\nusing namespace std;\n// Activity selection: sort by right end, take an interval if it starts after the last taken end.\nint main(){\n    int n,m; scanf(\"%d %d\",&n,&m);\n    vector<pair<int,int>> v(m); for(auto &[b,a]:v) scanf(\"%d %d\",&a,&b); // stored (end,start)\n    sort(v.begin(),v.end());\n    int last=0, c=0;\n    for(auto [b,a]:v) if(a>last){ c++; last=b; }\n    printf(\"%d\\n\",c);\n}\n"
  },
  {
    "id": "fin61_fire",
    "title": "Fire stations",
    "topic": "greedy",
    "limits": "1 s, 128 MB",
    "statement": "N ≤ 1e5 garages at increasing positions Xi. A station at Y covers [Y − R, Y + R]. Find the minimum number of stations.",
    "keyIdeas": [
      "For the first uncovered garage at x, place a station at x + R; it covers up to x + 2R."
    ],
    "pitfalls": [
      "x + 2R reaches 3e9: use long long."
    ],
    "complexity": "O(N)",
    "samples": [
      {
        "input": "5 10\n10\n20\n25\n70\n90\n",
        "output": "2\n"
      }
    ],
    "code": "#include <bits/stdc++.h>\nusing namespace std;\n// Greedy: first uncovered garage at x -> put station at x+R, it covers everything up to x+2R.\nint main(){\n    int n; long long r; scanf(\"%d %lld\",&n,&r); int c=0; long long reach=LLONG_MIN;\n    for(int i=0;i<n;i++){ long long x; scanf(\"%lld\",&x); if(x>reach){ c++; reach=x+2*r; } }\n    printf(\"%d\\n\",c);\n}\n"
  },
  {
    "id": "fin64_fences",
    "title": "Beautiful fences",
    "topic": "greedy",
    "limits": "1 s, 256 MB",
    "statement": "N ≤ 1e5 sorted, non-overlapping houses [Si, Ti]. A fence at X covers [X, X + L], and every house must be completely covered by a single fence. Minimise the number of fences.",
    "keyIdeas": [
      "Start a fence exactly at S of the first house not yet fully covered; it covers every following house with T ≤ S + L."
    ],
    "pitfalls": [
      "A house only partly under a fence still needs its own fence."
    ],
    "complexity": "O(N)",
    "samples": [
      {
        "input": "3 10\n3 6\n8 10\n15 19\n",
        "output": "2\n"
      },
      {
        "input": "3 15\n3 6\n8 10\n15 19\n",
        "output": "2\n"
      },
      {
        "input": "4 10\n3 6\n8 10\n10 14\n18 22\n",
        "output": "3\n"
      }
    ],
    "code": "#include <bits/stdc++.h>\nusing namespace std;\n// Greedy: first house not yet completely covered -> place fence starting exactly at its S.\n// That fence completely covers every following house with T <= S + L.\nint main(){\n    int n; long long L; scanf(\"%d %lld\",&n,&L); int c=0; long long end=LLONG_MIN;\n    for(int i=0;i<n;i++){ long long s,t; scanf(\"%lld %lld\",&s,&t); if(t>end){ c++; end=s+L; } }\n    printf(\"%d\\n\",c);\n}\n"
  },
  {
    "id": "fin65_walk",
    "title": "Walk",
    "topic": "greedy",
    "limits": "1 s, 256 MB",
    "statement": "Drive from 0 to Z ≤ 1e5 past N ≤ 3000 gas stations; a full tank lasts D. If the car runs out at p and the next station is within E of p, you walk there, fetch gas, walk back and refill the car to full at p. Never go backwards. Minimise refill stops, or print -1.",
    "keyIdeas": [
      "Track the farthest full-tank position p. Next: the farthest station in (p, p+D], or p+D itself if a station lies in (p+D, p+D+E]. Done when Z ≤ p+D+E."
    ],
    "pitfalls": [],
    "complexity": "O(N log N)",
    "samples": [
      {
        "input": "3 100 48 15\n10 45 60\n",
        "output": "1\n"
      },
      {
        "input": "3 100 50 2\n10 45 60\n",
        "output": "2\n"
      },
      {
        "input": "3 100 20 80\n10 45 60\n",
        "output": "0\n"
      },
      {
        "input": "3 100 20 5\n10 45 60\n",
        "output": "-1\n"
      },
      {
        "input": "3 100 50 0\n10 45 60\n",
        "output": "2\n"
      }
    ],
    "code": "#include <bits/stdc++.h>\nusing namespace std;\n// Greedy on \"farthest full-tank position\" (a farther full tank is never worse).\n// From full tank at p the car reaches p+D. Options for the next refill:\n//   (a) drive into the farthest station s with p < s <= p+D   -> full tank at s\n//   (b) run out at p+D and walk to a station in (p+D, p+D+E]  -> full tank at p+D\n// Done when Z <= p+D+E.\nint main(){\n    int n; long long z,d,e; scanf(\"%d %lld %lld %lld\",&n,&z,&d,&e); vector<long long> x(n); for(auto &v:x) scanf(\"%lld\",&v);\n    long long p=0; int stops=0;\n    while(true){\n        if(z<=p+d+e){ printf(\"%d\\n\",stops); return 0; }\n        long long nxt=p;\n        int i=upper_bound(x.begin(),x.end(),p+d)-x.begin();      // first station beyond p+D\n        if(i>0 && x[i-1]>p) nxt=max(nxt,x[i-1]);                 // (a)\n        if(i<n && x[i]<=p+d+e) nxt=max(nxt,p+d);                 // (b)\n        if(nxt==p){ printf(\"-1\\n\"); return 0; }\n        p=nxt; stops++;\n    }\n}\n"
  },
  {
    "id": "fin62_coupons",
    "title": "Coupons",
    "topic": "greedy",
    "limits": "1 s, 256 MB",
    "statement": "N ≤ 1000 coupon values C1 = 1 < C2 < … < CN and a total W ≤ 1e9. Repeatedly give as many of the largest coupon not exceeding the remaining value as possible. Print how many of each type you give.",
    "keyIdeas": [
      "Simulate the stated rule from the largest coupon down."
    ],
    "pitfalls": [],
    "complexity": "O(N)",
    "samples": [
      {
        "input": "3 6\n1 3 4\n",
        "output": "2 0 1\n"
      },
      {
        "input": "4 87\n1 3 4 10\n",
        "output": "0 1 1 8\n"
      }
    ],
    "code": "#include <bits/stdc++.h>\nusing namespace std;\n// Simulate the stated greedy: from the largest coupon down, take W / C_i of each.\nint main(){\n    int n; long long w; scanf(\"%d %lld\",&n,&w); vector<long long> c(n),r(n);\n    for(auto &x:c) scanf(\"%lld\",&x);\n    for(int i=n-1;i>=0;i--){ r[i]=w/c[i]; w%=c[i]; }\n    for(int i=0;i<n;i++) printf(i?\" %lld\":\"%lld\",r[i]); printf(\"\\n\");\n}\n"
  },
  {
    "id": "fin_easylife",
    "title": "Easy life",
    "topic": "greedy",
    "limits": "1 s, 32 MB",
    "statement": "31 days and N ≤ 1000 job requests in order (A, B, H): work days A to B for H hours a day. Accept a job only if no day would then exceed 6 hours. Count the accepted jobs.",
    "keyIdeas": [
      "Simulate with an array of hours per day."
    ],
    "pitfalls": [],
    "complexity": "O(31 N)",
    "samples": [
      {
        "input": "5\n1 10 5\n10 15 3\n11 20 4\n5 15 2\n4 15 1\n",
        "output": "3\n"
      }
    ],
    "code": "#include <bits/stdc++.h>\nusing namespace std;\n// Simulate: hours[day]; accept a job only if every day in [A,B] stays <= 6.\nint main(){\n    int n; scanf(\"%d\",&n); int hrs[32]={0}, acc=0;\n    while(n--){ int a,b,h; scanf(\"%d %d %d\",&a,&b,&h); bool ok=true;\n        for(int d=a;d<=b;d++) if(hrs[d]+h>6) ok=false;\n        if(ok){ acc++; for(int d=a;d<=b;d++) hrs[d]+=h; } }\n    printf(\"%d\\n\",acc);\n}\n"
  },
  {
    "id": "fin64_banner2",
    "title": "Largest Banner 2",
    "topic": "search",
    "limits": "1 s, 256 MB",
    "statement": "N ≤ 1e5 poles with heights ≤ 1e5 and K ≤ 20. Choose poles a < b with |Ha − Hb| ≤ K and no pole strictly between them of height Ha or Hb. Maximise b − a, or print -1.",
    "keyIdeas": [
      "Fix the right pole b and try every height h in [Hb − K, Hb + K]. The only candidate is last[h], the last pole of that height before b.",
      "It is valid only if no pole of height Hb lies between: last[Hb] < a (or h = Hb)."
    ],
    "pitfalls": [
      "Pad the array so h − K and h + K never go out of range.",
      "Checking only equal heights is the banner 1 solution and scores partial points."
    ],
    "complexity": "O(N K)",
    "samples": [
      {
        "input": "10 3\n10\n1\n10\n3\n2\n2\n12\n7\n3\n9\n",
        "output": "7\n"
      },
      {
        "input": "4 1\n10\n20\n30\n40\n",
        "output": "-1\n"
      }
    ],
    "code": "#include <bits/stdc++.h>\nusing namespace std;\n// For each right pole b, try every height h in [Hb-K, Hb+K]: candidate a = last occurrence of h before b.\n// Valid iff no pole of height Hb lies strictly between a and b, i.e. last[Hb] < a (or h == Hb).\n// (No pole of height h between them is automatic because a is the LAST h.)  O(N*K).\nconst int OFF=25, MAXH=100000+2*OFF;\nint last_[MAXH];               // 0 = not seen yet; padded so h-K and h+K never go out of range\nint main(){\n    int n,k; scanf(\"%d %d\",&n,&k); int best=-1;\n    for(int b=1;b<=n;b++){ int hb; scanf(\"%d\",&hb); hb+=OFF;\n        for(int h=hb-k;h<=hb+k;h++){ int a=last_[h];\n            if(a && (h==hb || last_[hb]<a)) best=max(best,b-a); }\n        last_[hb]=b; }\n    printf(\"%d\\n\",best);\n}\n"
  },
  {
    "id": "fin64_banner",
    "title": "Largest banner",
    "topic": "search",
    "limits": "1 s, 256 MB",
    "statement": "N ≤ 1e5 poles with heights ≤ 1e9. Choose a < b with Ha = Hb and no pole of that height between them. Maximise b − a, or print -1.",
    "keyIdeas": [
      "Only consecutive equal heights qualify: remember the last index of each height (hash map)."
    ],
    "pitfalls": [],
    "complexity": "O(N)",
    "samples": [
      {
        "input": "10\n10\n1\n10\n3\n2\n2\n10\n7\n3\n9\n",
        "output": "5\n"
      },
      {
        "input": "4\n1\n2\n3\n4\n",
        "output": "-1\n"
      }
    ],
    "code": "#include <bits/stdc++.h>\nusing namespace std;\n// Only CONSECUTIVE occurrences of the same height are valid pairs -> remember last index per height.\nint main(){\n    int n; scanf(\"%d\",&n); unordered_map<int,int> last; int best=-1;\n    for(int i=1;i<=n;i++){ int h; scanf(\"%d\",&h);\n        auto it=last.find(h); if(it!=last.end()) best=max(best,i-it->second);\n        last[h]=i; }\n    printf(\"%d\\n\",best);\n}\n"
  },
  {
    "id": "fin65_pair",
    "title": "Pair",
    "topic": "search",
    "limits": "1 s, 256 MB",
    "statement": "N ≤ 2e5 sorted integers and two numbers G, T. Count pairs i < j with G − T ≤ Xi + Xj ≤ G + T.",
    "keyIdeas": [
      "f(X) = pairs with sum ≤ X using two pointers. Answer = f(G + T) − f(G − T − 1)."
    ],
    "pitfalls": [
      "Up to 2e10 pairs: use long long."
    ],
    "complexity": "O(N)",
    "samples": [
      {
        "input": "10 45 0\n10\n12\n15\n20\n21\n24\n24\n26\n29\n30\n",
        "output": "3\n"
      },
      {
        "input": "10 45 3\n10\n12\n15\n20\n21\n24\n24\n26\n29\n30\n",
        "output": "10\n"
      },
      {
        "input": "5 100 0\n48\n49\n50\n51\n52\n",
        "output": "2\n"
      },
      {
        "input": "5 100 0\n50\n50\n50\n50\n50\n",
        "output": "10\n"
      }
    ],
    "code": "#include <bits/stdc++.h>\nusing namespace std;\n// count(pairs with sum <= X) via two pointers on the sorted array; answer = f(G+T) - f(G-T-1)\nint n; vector<long long> x;\nlong long cnt(long long lim){\n    long long c=0; int j=n-1;\n    for(int i=0;i<n;i++){\n        while(j>i && x[i]+x[j]>lim) j--;\n        if(j<=i) break;\n        c += j-i;\n    }\n    return c;\n}\nint main(){\n    long long g,t; scanf(\"%d %lld %lld\",&n,&g,&t);\n    x.resize(n); for(auto &v:x) scanf(\"%lld\",&v);\n    printf(\"%lld\\n\", cnt(g+t)-cnt(g-t-1));\n}\n"
  },
  {
    "id": "fin67_smallranges",
    "title": "Small ranges",
    "topic": "search",
    "limits": "1 s, 256 MB",
    "statement": "N ≤ 2e5 prices. Buy as many items as possible so the cheapest and most expensive differ by at most L.",
    "keyIdeas": [
      "Sort, then the widest sliding window with x[r] − x[l] ≤ L."
    ],
    "pitfalls": [],
    "complexity": "O(N log N)",
    "samples": [
      {
        "input": "10 5\n1\n6\n11\n10\n30\n14\n200\n20\n12\n15\n",
        "output": "5\n"
      },
      {
        "input": "10 4\n1\n6\n11\n10\n30\n14\n200\n20\n12\n15\n",
        "output": "4\n"
      },
      {
        "input": "10 20\n1\n6\n11\n10\n30\n14\n200\n20\n12\n15\n",
        "output": "8\n"
      }
    ],
    "code": "#include <bits/stdc++.h>\nusing namespace std;\n// Sort prices, sliding window: largest window with x[r]-x[l] <= L.\nint main(){\n    int n; long long L; scanf(\"%d %lld\",&n,&L);\n    vector<long long> x(n); for(auto &v:x) scanf(\"%lld\",&v);\n    sort(x.begin(),x.end());\n    int best=0;\n    for(int l=0,r=0;r<n;r++){ while(x[r]-x[l]>L) l++; best=max(best,r-l+1); }\n    printf(\"%d\\n\",best);\n}\n"
  },
  {
    "id": "fin64_matchingitems",
    "title": "Matching items",
    "topic": "search",
    "limits": "1 s, 256 MB",
    "statement": "N ≤ 1e5 items with strictly increasing prices. Q ≤ 1e5 customers each buy item X with lottery number Y; the free item must cost at most P[X] + Y. Print the index of the most expensive free item.",
    "keyIdeas": [
      "upper_bound(P[X] + Y) gives the 1-based index directly."
    ],
    "pitfalls": [],
    "complexity": "O(Q log N)",
    "samples": [
      {
        "input": "6 3\n10 30 50 55 100 130\n1 40\n3 49\n5 10\n",
        "output": "3\n4\n5\n"
      }
    ],
    "code": "#include <bits/stdc++.h>\nusing namespace std;\n// Prices sorted: answer = index of the last price <= P[X]+Y  -> upper_bound - 1.\nint main(){\n    int n,q; scanf(\"%d %d\",&n,&q); vector<long long> p(n);\n    for(auto &v:p) scanf(\"%lld\",&v);\n    while(q--){ int x; long long y; scanf(\"%d %lld\",&x,&y);\n        printf(\"%d\\n\",(int)(upper_bound(p.begin(),p.end(),p[x-1]+y)-p.begin())); }\n}\n"
  },
  {
    "id": "fin682_improvement",
    "title": "Significant Improvement",
    "topic": "search",
    "limits": "0.5 s, 256 MB",
    "statement": "N ≤ 2e5 exam scores in time order. A score x is '3x' if some later score is ≥ 3x; otherwise '2x' if some later score is ≥ 2x. Print both counts.",
    "keyIdeas": [
      "Scan from the right keeping the maximum of the later scores."
    ],
    "pitfalls": [
      "The 0.5 s limit needs fast input.",
      "Zeros count as 3x when any later score exists."
    ],
    "complexity": "O(N)",
    "samples": [
      {
        "input": "8\n10\n20\n15\n5\n17\n7\n9\n20\n",
        "output": "1 3\n"
      },
      {
        "input": "5\n10\n9\n8\n7\n6\n",
        "output": "0 0\n"
      },
      {
        "input": "5\n2\n3\n4\n5\n6\n",
        "output": "1 1\n"
      },
      {
        "input": "3\n0\n0\n0\n",
        "output": "2 0\n"
      }
    ],
    "code": "#include <bits/stdc++.h>\nusing namespace std;\n// Scan from the right keeping max of LATER scores (j > i). 3x first, else 2x.\nint main(){\n    ios_base::sync_with_stdio(false); cin.tie(0);\n    int n; cin>>n; vector<long long> x(n); for(auto &v:x) cin>>v;\n    long long mx=-1; int a=0,b=0;\n    for(int i=n-1;i>=0;i--){ if(mx>=3*x[i]) a++; else if(mx>=2*x[i]) b++; mx=max(mx,x[i]); }\n    cout<<a<<\" \"<<b<<\"\\n\";\n}\n"
  },
  {
    "id": "fin62_nicepair",
    "title": "Nice pairs",
    "topic": "search",
    "limits": "1 s, 256 MB",
    "statement": "N ≤ 2e5 papers with weight Wi and colour 1–3; each (weight, colour) is unique. Count pairs of different colours whose weights sum to exactly L.",
    "keyIdeas": [
      "For each paper, partners = papers of weight L − W of any colour, minus its own colour if present. Halve the total."
    ],
    "pitfalls": [],
    "complexity": "O(N log N)",
    "samples": [
      {
        "input": "7 8\n5 1\n3 1\n5 2\n3 3\n4 1\n4 3\n8 3\n",
        "output": "4\n"
      }
    ],
    "code": "#include <bits/stdc++.h>\nusing namespace std;\n// For each paper, partners = papers with weight L-W of a DIFFERENT colour. Each pair counted twice.\nint main(){\n    int n; long long L; scanf(\"%d %lld\",&n,&L);\n    vector<long long> w(n); vector<int> c(n);\n    unordered_map<long long,int> byW;            // weight -> how many papers (any colour)\n    set<pair<long long,int>> wc;                 // (weight,colour) present\n    for(int i=0;i<n;i++){ scanf(\"%lld %d\",&w[i],&c[i]); byW[w[i]]++; wc.insert({w[i],c[i]}); }\n    long long ans=0;\n    for(int i=0;i<n;i++){ long long need=L-w[i]; auto it=byW.find(need); if(it==byW.end()) continue;\n        ans += it->second - (wc.count({need,c[i]})?1:0); }\n    printf(\"%lld\\n\",ans/2);\n}\n"
  },
  {
    "id": "fin66_food",
    "title": "Food",
    "topic": "search",
    "limits": "1 s, 256 MB",
    "statement": "N ≤ 1e5 orders of menu numbers ≤ 1e5. Print every most-ordered menu, in increasing order.",
    "keyIdeas": [
      "Frequency array, then one pass printing values whose count equals the maximum."
    ],
    "pitfalls": [],
    "complexity": "O(N)",
    "samples": [
      {
        "input": "5\n1\n2\n4\n3\n4\n",
        "output": "4\n"
      },
      {
        "input": "10\n10\n20\n10\n5\n2\n2\n9\n7\n6\n20\n",
        "output": "2 10 20\n"
      }
    ],
    "code": "#include <bits/stdc++.h>\nusing namespace std;\n// Frequency array, then print every value whose count equals the maximum (already in increasing order).\nint cnt[100005];\nint main(){\n    int n; scanf(\"%d\",&n); int best=0;\n    for(int i=0;i<n;i++){int a; scanf(\"%d\",&a); best=max(best,++cnt[a]);}\n    bool first=true;\n    for(int v=1;v<=100000;v++) if(cnt[v]==best){ printf(first?\"%d\":\" %d\",v); first=false; }\n    printf(\"\\n\");\n}\n"
  },
  {
    "id": "fin63_tripple",
    "title": "Tripple",
    "topic": "search",
    "limits": "1 s, 256 MB",
    "statement": "N ≤ 1e5 integers up to 1e9. Count the distinct values that appear at least 3 times.",
    "keyIdeas": [
      "Count with a map (or sort and count runs)."
    ],
    "pitfalls": [],
    "complexity": "O(N log N)",
    "samples": [
      {
        "input": "15\n1\n2\n5\n2\n3\n5\n1\n1\n1\n5\n6\n3\n2\n7\n10\n",
        "output": "3\n"
      },
      {
        "input": "6\n1\n1\n1\n1\n1\n1\n",
        "output": "1\n"
      }
    ],
    "code": "#include <bits/stdc++.h>\nusing namespace std;\n// Values up to 1e9 -> use a map (or sort) to count occurrences.\nint main(){\n    int n; scanf(\"%d\",&n); map<int,int> c;\n    for(int i=0;i<n;i++){int x; scanf(\"%d\",&x); c[x]++;}\n    int ans=0; for(auto &[k,v]:c) if(v>=3) ans++;\n    printf(\"%d\\n\",ans);\n}\n"
  },
  {
    "id": "fin61_codes",
    "title": "Codes",
    "topic": "search",
    "limits": "1 s, 128 MB",
    "statement": "N ≤ 1e5 integers in [0, 20000]. Take every |a[i] − a[i+1]| and |a[i] − a[i+2]|, and print the most frequent value (the smallest on ties).",
    "keyIdeas": [
      "Count differences in an array of size 20001."
    ],
    "pitfalls": [],
    "complexity": "O(N)",
    "samples": [
      {
        "input": "6\n10\n5\n2\n100\n7\n0\n",
        "output": "5\n"
      }
    ],
    "code": "#include <bits/stdc++.h>\nusing namespace std;\n// Count |a[i]-a[i+1]| and |a[i]-a[i+2]| in an array (values <= 20000); smallest most-frequent.\nint c[20005];\nint main(){\n    int n; scanf(\"%d\",&n); vector<int> a(n); for(auto &x:a) scanf(\"%d\",&x);\n    for(int i=0;i+1<n;i++) c[abs(a[i]-a[i+1])]++;\n    for(int i=0;i+2<n;i++) c[abs(a[i]-a[i+2])]++;\n    int best=0; for(int v=1;v<=20000;v++) if(c[v]>c[best]) best=v;\n    printf(\"%d\\n\",best);\n}\n"
  },
  {
    "id": "fin59_water",
    "title": "Water",
    "topic": "ds",
    "limits": "2 s, 128 MB",
    "statement": "N ≤ 1e5 bottles and M ≤ 1e5 people in line. Each person gets the bottle with the most water; you carry it (add its current amount to the total), then they drink up to D. Print the total carried mod 7919.",
    "keyIdeas": [
      "Max-heap: pop the top, add it, push back max(0, top − D)."
    ],
    "pitfalls": [
      "Take the mod after every addition.",
      "Amounts repeat, so std::set breaks; use priority_queue or multiset."
    ],
    "complexity": "O(M log N)",
    "samples": [
      {
        "input": "5 3\n10\n20\n15\n13\n10\n6\n50\n4\n",
        "output": "49\n"
      }
    ],
    "code": "#include <bits/stdc++.h>\nusing namespace std;\n// Max-heap (handles duplicates, unlike std::set). Carry the top, drink, push back the remainder.\nint main(){\n    int n,m; scanf(\"%d %d\",&n,&m); priority_queue<long long> pq;\n    for(int i=0;i<n;i++){long long x; scanf(\"%lld\",&x); pq.push(x);}\n    long long sol=0;\n    while(m--){ long long d; scanf(\"%lld\",&d); long long top=pq.top(); pq.pop();\n        sol=(sol+top)%7919; pq.push(max(0LL,top-d)); }\n    printf(\"%lld\\n\",sol);\n}\n"
  },
  {
    "id": "fin_smartphone",
    "title": "Smart phone shop",
    "topic": "ds",
    "limits": "2 s, 128 MB",
    "statement": "N ≤ 1e5 phones (cpu, memory, screen, price), each property distinct. K ≤ 1e5 customers (X, Y) with X = 1 cpu, 2 memory, 3 screen: sell the phone with the smallest value of that property that is ≥ Y, remove it and print its price, or print 0.",
    "keyIdeas": [
      "Three std::set<pair<value, id>>: lower_bound finds the phone, then erase it from all three sets."
    ],
    "pitfalls": [],
    "complexity": "O(K log N)",
    "samples": [
      {
        "input": "3 4\n1200 1000 400 123\n1000 3000 3000 120\n500 3100 2000 700\n2 2500\n1 2000\n3 300\n1 1000\n",
        "output": "120\n0\n123\n0\n"
      }
    ],
    "code": "#include <bits/stdc++.h>\nusing namespace std;\n// One ordered set per property holding (value, phone id). lower_bound(Y) finds the phone;\n// when sold, erase it from ALL three sets.\nint main(){\n    int n,k; scanf(\"%d %d\",&n,&k); vector<array<long long,4>> ph(n);\n    set<pair<long long,int>> st[3];\n    for(int i=0;i<n;i++){ for(int j=0;j<4;j++) scanf(\"%lld\",&ph[i][j]);\n        st[0].insert({ph[i][0],i}); st[1].insert({ph[i][1],i}); st[2].insert({ph[i][2],i}); }\n    // property X: 1 = cpu (C), 2 = memory (M), 3 = screen (S)\n    while(k--){ int x; long long y; scanf(\"%d %lld\",&x,&y); x--;\n        auto it=st[x].lower_bound({y,-1});\n        if(it==st[x].end()){ puts(\"0\"); continue; }\n        int id=it->second; printf(\"%lld\\n\",ph[id][3]);\n        for(int j=0;j<3;j++) st[j].erase({ph[id][j],id}); }\n}\n"
  },
  {
    "id": "fin59_ad",
    "title": "Buying Ads",
    "topic": "ds",
    "limits": "1 s, 32 MB",
    "statement": "N ≤ 1000 slots; slot i takes Ki ads at Mi baht each. L ≤ 1000 requests (s, t): buy the cheapest slot in [s, t] that still has room and print its price, or -1.",
    "keyIdeas": [
      "N × L = 1e6, so scan the range for every request."
    ],
    "pitfalls": [],
    "complexity": "O(N L)",
    "samples": [
      {
        "input": "3\n1 15\n2 10\n5 200\n6\n1 2\n2 3\n1 3\n2 3\n1 3\n1 2\n",
        "output": "10\n10\n15\n200\n200\n-1\n"
      }
    ],
    "code": "#include <bits/stdc++.h>\nusing namespace std;\n// N, L <= 1000: just scan the range for the cheapest slot with capacity left.\nint main(){\n    int n; scanf(\"%d\",&n); vector<int> k(n+1),m(n+1);\n    for(int i=1;i<=n;i++) scanf(\"%d %d\",&k[i],&m[i]);\n    int l; scanf(\"%d\",&l);\n    while(l--){ int s,t; scanf(\"%d %d\",&s,&t); int b=-1;\n        for(int i=s;i<=t;i++) if(k[i]>0 && (b<0 || m[i]<m[b])) b=i;\n        if(b<0) puts(\"-1\"); else { k[b]--; printf(\"%d\\n\",m[b]); } }\n}\n"
  },
  {
    "id": "fin2_good",
    "title": "Good representative",
    "topic": "ds",
    "limits": "1 s, 32 MB",
    "statement": "An N × M table (≤ 20 × 20). A cell's average distortion is the mean of |x − y| over all other cells in its row and column. Print the value with the smallest average; ties go to the topmost row, then the leftmost column.",
    "keyIdeas": [
      "Every cell divides by N + M − 2, so compare sums and skip floating point.",
      "Use strict < while scanning row by row to keep the tie rule."
    ],
    "pitfalls": [],
    "complexity": "O(N M (N + M))",
    "samples": [
      {
        "input": "3 4\n8 7 43 12\n90 13 22 17\n99 12 14 16\n",
        "output": "12\n"
      }
    ],
    "code": "#include <bits/stdc++.h>\nusing namespace std;\n// Brute force: every cell has the same denominator (N+M-2), so compare SUMS of |x-y| - no floats needed.\nint main(){\n    int n,m; scanf(\"%d %d\",&n,&m); vector<vector<long long>> a(n,vector<long long>(m));\n    for(auto &r:a) for(auto &x:r) scanf(\"%lld\",&x);\n    long long best=LLONG_MAX, ans=0;\n    for(int i=0;i<n;i++) for(int j=0;j<m;j++){ long long s=0;\n        for(int k=0;k<m;k++) if(k!=j) s+=llabs(a[i][j]-a[i][k]);\n        for(int k=0;k<n;k++) if(k!=i) s+=llabs(a[i][j]-a[k][j]);\n        if(s<best){best=s; ans=a[i][j];} }          // strict < keeps topmost, then leftmost\n    printf(\"%lld\\n\",ans);\n}\n"
  },
  {
    "id": "fin_circle",
    "title": "Circle game",
    "topic": "ds",
    "limits": "1 s, 32 MB",
    "statement": "N ≤ 1000 scenes in a circle; clearing scene i costs Xi life, and you must clear a scene before moving past it. Start anywhere with H life. Maximise the number of scenes cleared.",
    "keyIdeas": [
      "Cleared scenes form one contiguous arc: for each start, extend clockwise while the sum stays ≤ H."
    ],
    "pitfalls": [],
    "complexity": "O(N²)",
    "samples": [
      {
        "input": "5 10\n5 4 3 2 7\n",
        "output": "3\n"
      },
      {
        "input": "5 10\n1 1 1 1 1\n",
        "output": "5\n"
      }
    ],
    "code": "#include <bits/stdc++.h>\nusing namespace std;\n// Cleared scenes always form a contiguous arc. N <= 1000: for every start extend clockwise\n// (an arc going left from s is the same as a clockwise arc from another start).\nint main(){\n    int n; long long h; scanf(\"%d %lld\",&n,&h); vector<long long> x(n); for(auto &v:x) scanf(\"%lld\",&v);\n    int best=0;\n    for(int s=0;s<n;s++){ long long sum=0; int len=0;\n        while(len<n && sum+x[(s+len)%n]<=h){ sum+=x[(s+len)%n]; len++; }\n        best=max(best,len); }\n    printf(\"%d\\n\",best);\n}\n"
  }
];
