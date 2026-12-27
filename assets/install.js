const base = "https://ab-pro-dev.github.io/geezkey-apt",
  key = "8207760C4828529510B48C4044760CFA6F2C2E0A";
const start = '(\nset -eu\ncd "$(mktemp -d)"\n';
const apt =
  start +
  "curl -fsSLo geezkey.gpg " +
  base +
  '/apt/geezkey.gpg\necho "1bad8f86e152568c478627d5dfe5d7a11a28951c14d2bf428ddf13021110d6fb  geezkey.gpg" | sha256sum -c -\nsudo install -Dm644 geezkey.gpg /etc/apt/keyrings/geezkey.gpg\necho "deb [signed-by=/etc/apt/keyrings/geezkey.gpg] ' +
  base +
  '/apt/ ./" | sudo tee /etc/apt/sources.list.d/geezkey.list\nsudo apt update\nsudo apt install geezkey\n)';
const common =
  start +
  "curl -fsSLo geezkey.asc " +
  base +
  '/geezkey.asc\necho "9f1c97fe0cc690f276f710035d51af4e01fce7d870b830e629201cdd1d772b07  geezkey.asc" | sha256sum -c -\n';
const fedora =
  common +
  "sudo install -Dm644 geezkey.asc /etc/pki/rpm-gpg/geezkey.asc\ncurl -fsSLo geezkey.repo " +
  base +
  '/geezkey.repo\necho "b08986485ad871cd052d1e70fba53835b597ba8cda96121a9097e499fbab7a6f  geezkey.repo" | sha256sum -c -\nsudo install -Dm644 geezkey.repo /etc/yum.repos.d/geezkey.repo\nsudo dnf install geezkey\n)';
const arch =
  common +
  "sudo pacman-key --add geezkey.asc\nsudo pacman-key --lsign-key " +
  key +
  '\nif ! grep -Fxq "[geezkey]" /etc/pacman.conf; then\n  printf "\\n[geezkey]\\nSigLevel = Required DatabaseRequired\\nServer = ' +
  base +
  '/arch/\\n" | sudo tee -a /etc/pacman.conf\nfi\nsudo pacman -Syu geezkey\n)';
const options = [
  [
    "Ubuntu · Debian · Kali",
    apt,
    "Install curl and ca-certificates first if needed. After setup, use sudo apt install geezkey.",
  ],
  ["Fedora", fedora, "Confirm the key fingerprint for both repository metadata and package signatures."],
  [
    "Arch · CachyOS",
    arch,
    "This runs a full system upgrade. Review pacman’s changes before confirming. CachyOS uses the Arch package.",
  ],
];

const choices = document.getElementById("choices");
const commands = document.getElementById("commands");
const copy = document.getElementById("copy");
const statusText = document.getElementById("status");
let reset;

function select(index) {
  const [, code, note] = options[index];
  commands.textContent = code;
  document.getElementById("note").textContent = note;
  statusText.textContent = "";
  [...choices.children].forEach((button, i) => button.setAttribute("aria-pressed", i === index));
}

options.forEach(([label], i) => {
  const button = document.createElement("button");
  button.textContent = label;
  button.addEventListener("click", () => select(i));
  choices.append(button);
});
select(0);

copy.addEventListener("click", async () => {
  clearTimeout(reset);
  const text = commands.textContent;
  try {
    await navigator.clipboard.writeText(text);
    if (text === commands.textContent) statusText.textContent = "Copied";
  } catch {
    window.getSelection().selectAllChildren(commands);
    statusText.textContent = "Text selected. Use your device’s copy command.";
  }
  reset = setTimeout(() => (statusText.textContent = ""), 4000);
});
