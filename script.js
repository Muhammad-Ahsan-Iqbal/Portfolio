// Typing Effect
const text = "Cybersecurity Enthusiast | Pentesting | SOC";
let i = 0;

function type() {
  if (i < text.length) {
    document.getElementById("typing").innerHTML += text.charAt(i);
    i++;
    setTimeout(type, 50);
  }
}
type();

// Dark Mode Toggle
function toggleTheme() {
  document.body.classList.toggle("light");
}

// Terminal
function runCommand(e) {
  if (e.key === "Enter") {
    const input = e.target.value;
    const output = document.getElementById("output");

    let response = "";

    if (input === "whoami") response = "Muhammad Ahsan Iqbal";
    else if (input === "skills") response = "pentesting | soc | c++ | bash";
    else if (input === "projects") response = "port scanner, sniffer, automation";
    else response = "command not found";

    output.innerHTML += `<p>> ${input}</p><p>${response}</p>`;
    e.target.value = "";
  }
}
