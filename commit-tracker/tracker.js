console.log("commit tracker started")
const today = {
    date:"2026-12-05",
    commits:3, //just change to 3??
    stack:"backend"

}
if (today.stack === "backend") {
    console.log("I am such a cool backend dev")
} 
else {
    console.log("Nahh go level up bruh")
}
console.log(today)

const days =[
   {title:"Friday" ,date:"2026-12-04", commits: 2, stack:"frontend"},
   {title:"Saturday" ,date:"2026-12-05", commits: 1, stack:"backend"},
   {title:"Sunday" ,date:"2026-12-06", commits: 3, stack:"frontend"}
]
console.log (days)
console.log(days[1])
console.log(days[2].commits)


function getTotalCommit(list){
    let totalCommits = 0

for (i = 0 ; i<list.length ; i++){
    totalCommits += list[i].commits
}
return totalCommits
}
console.log(getTotalCommit(days))

const nextWeek = [
    {title:"Monday" ,date:"2026-12-07", commits: 2, stack:"frontend"},
    {title:"Tuesday" ,date:"2026-12-08", commits: 1, stack:"backend"},
]

console.log(getTotalCommit(nextWeek))

const nextWeek2 = [
    {title:"Wednesday", date:"2026-12-09", commit:5, stack:"backend"},
    {title:"Thursday ",date:"2026-12-10", commit:3, stack:"frontend"},
    {title:"Friday", date:"2026-12-11", commit:2, stack:"backend"},
    {title:"Saturday", date:"2026-12-12", commit:4, stack:"frontend"},
]

function getTotalCommitForWeeks(weeks){
   let totalWeekCommit = 0
   for (i=0 ; i < weeks.length ; i++) {
    totalWeekCommit += weeks[i].commit
   }
   return totalWeekCommit
}