async function fetchGithubActivity(username) {
  let response = await fetch(
    `https://api.github.com/users/${username}/events`,
    {
      headers: {
        "User-Agent": "node.js",
      },
    }
  );

  if (!response.ok) {
    if (response.status == 404) {
      throw new Error("User not found. Please enter a valid username.");
    } else {
      throw new Error(`Error: ${response.status} - ${response.statusText}`);
    }
  }

  return response.json();
}

const displayActions = (events) => {
    if (!events || events.length === 0) {
        console.log("No recent activity found.");
        return;
    }

    events.forEach((event) => {
        let action;
        switch(event.type) {
            case "PushEvent":
                let commitCounts = event.payload.commits.length;
                action = `Pushed ${commitCounts} commits to ${event.repo.name}`;
                break;
            case "IssuesEvent":
                action = `${event.payload.action.charAt(0).toUpperCase() + event.payload.action.slice(1)} an issue in ${event.repo.name}`;
                break;
            case "ForkEvent":
                action = `Forked ${event.repo.name}`;
                break;
            case "WatchEvent":
                action = `Started ${event.repo.name}`;
                break;
            case "CreateEvent":
                action = `Created ${event.payload.ref_type} in ${event.repo.name}`;
                break;
            default:
                action = `Performed ${event.type.replace("Event", "")} in ${Event.repo.name}`;
                break;
        }
        console.log(`${event.created_at}: ${action}`);
    })
}


let username = process.argv[2];

if (!username) {
  console.error("Please provide a Github username.");
  process.exit(1);
} else {
  fetchGithubActivity(username)
    .then((events) => {
        console.log(`Recent activity for ${username}:`);
        displayActions(events);
    })
    .catch((err) => {
        console.error(err.message);
        process.exit(1);
    });
}
