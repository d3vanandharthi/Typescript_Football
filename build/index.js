"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const fs_1 = __importDefault(require("fs"));
const matches = fs_1.default
    .readFileSync("football.csv", {
    encoding: "utf-8",
})
    .split("\n")
    .map((row) => {
    return row.split(",");
});
//number of time man united has won game
//matches data stricyture
//date, Hometeam, AwayTeam,homeGoal, awayGoal, H/A(winner)/ Coach
var MatchResults;
(function (MatchResults) {
    MatchResults["HomeWin"] = "H";
    MatchResults["AwayWin"] = "A";
    MatchResults["Draw"] = "D";
})(MatchResults || (MatchResults = {}));
let manUnitedWin = 0;
for (let match of matches) {
    if (match[1] == "Man United" && match[5] == MatchResults.HomeWin) {
        manUnitedWin++;
    }
    else if (match[2] == "Man United" && match[5] == MatchResults.AwayWin) {
        manUnitedWin++;
    }
}
console.log(`mancherster united WOn ${manUnitedWin}`);
