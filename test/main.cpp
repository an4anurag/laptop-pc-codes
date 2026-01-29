// calendars = [
//     [(9, 10), (12, 13), (16, 18)],        # Employee 1
//     [(10, 11), (12.5, 14), (16, 17)],     # Employee 2
//     [(9.5, 10.5), (13, 14), (15, 15.5)]   # Employee 3
// ]

//  [(9, 10), (12, 13), (16, 18)],        # Employee 1
//     [(10, 11), (12.5, 14), (16, 17)],     # Employee 2
//     [(9.5, 10.5), (13, 14), (15, 15.5)]

 
// start_of_day = 9
// end_of_day = 18
// duration = 1
 
// [(11, 12), (14, 15), (15.5, 16)]


#include <bits/stdc++.h>
using namespace std;

vector<pair> intervalCheck(vector<pair> temp){
    int n = temp.size();
    vector<pair> ans;
    if(!n) return ans;

    int mn = temp[0].first, mx = temp[0].second;

    for(int i=1; i<n; i++){
        if(temp[i].first < mx){
            mx = max(mx, temp[i].second);
        }
        else{
            ans.push_back({mn, mx});
            mn = temp[i].first;
            mx = temp[i].second;
        }
    }
    ans.push_back({mn, mx});
    return ans;
}

vector<pair<int, int>> solve(vector<vector<pair<int, int>>>& cln){
    vector<pair> temp;
    int n = cln.size();
    for(int i=0; i<n; i++){
        for(auto it: cln[i]){
            temp.push_back(it);
        }
    }

    sort(temp.begin(), temp.end(), [](auto a, auto b){
        if(a[0] == b[0]) return a[1] < b[1];
        return a[0] < b[0];
    });

    vector<pair> rans = intervalCheck(temp);
    int m = rans.size();
    vector<pair> ans;

    if(!m) return ans;

    int aifirst = 9, aisecond = 0;
    aisecond = rans[0].first;
    if(aifirst != aisecond){
        ans.push_back({aifirst, aisecond});
        aifirst = rans[0].second;
    }

    for(int i=1; i<m; i++){
        ans.push_back({aifirst, rans[0].first});
        aifirst = rans[i].second;
    }

    if(aifirst != 18){
        ans.push_back({aifirst, 18});
    }

    return ans;



}


int main() {
    vector<vector<pair<int, int>>> calendars = {{{9, 10}, {12, 13}, {16, 18}}, {{10, 11}, {12.5, 14}, {16, 17}}, {{9.5, 10.5}, {13, 14}, {15, 15.5}}};
    vector<pair<int, int>> ans = solve(calendars);
    for(auto it: ans){
        cout<<it.first<<" "<<it.second<<"\n";
    }
    cout << "Try programiz.pro";

    return 0;
}