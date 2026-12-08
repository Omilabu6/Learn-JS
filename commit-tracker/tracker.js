console.log("commit tracker started")

const today = {
  date: "2026-12-05",
  commits: 3,
  stack: "backend"
}

console.log(today)

const days = [
  { title: "Friday", date: "2026-12-04", commits: 2, stack: "frontend" },
  { title: "Saturday", date: "2026-12-05", commits: 1, stack: "backend" },
  { title: "Sunday", date: "2026-12-06", commits: 3, stack: "frontend" }
]

const nextWeek = [
  { title: "Monday", date: "2026-12-07", commits: 2, stack: "frontend" },
  { title: "Tuesday", date: "2026-12-08", commits: 1, stack: "backend" }
]

// adds up every day's commits
function getTotalCommits(list) {
  let total = 0
  for (let i = 0; i < list.length; i++) {
    total += list[i].commits
  }
  return total
}

// adds up only the days that match the stack you pass in
function getCommitsByStack(list, stack) {
  let total = 0
  for (let i = 0; i < list.length; i++) {
    if (list[i].stack === stack) {
      total += list[i].commits
    }
  }
  return total
}

console.log(getTotalCommits(days))                  // 6
console.log(getCommitsByStack(days, "frontend"))    // 5
console.log(getCommitsByStack(days, "backend"))     // 1
console.log(getCommitsByStack(nextWeek, "backend")) // 1