function generateMessage(type) {
  let message = "";

  switch (type) {
    case "calm":
      message = "You've survived 100% of your worst days so far. You're incredibly resilient";
      break;
    case "motivation":
      message = "Never let yesterday use up too much of today.";
      break;
    case "study":
      message = "I see how hard you're trying, and I'm really proud of you for that";
      break;
    default:
      message = "Choose a supportive message type.";
  }

  console.log("AI Output:", message);
}

// Example calls
generateMessage("calm");
generateMessage("motivation");
generateMessage("study");