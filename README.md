# GeezKey for Linux

[Install GeezKey 1.4.0](https://ab-pro-dev.github.io/geezkey-apt/) · [Report an issue](https://github.com/ab-pro-dev/geezkey-apt/issues/new?template=typing.md)

GeezKey is an Amharic keyboard for Linux desktops using IBus. It requires
Python 3.11+, GTK 4.6+, Libadwaita 1.4+ and IBus.

| Distribution | Signed repository | Install after setup |
| --- | --- | --- |
| Ubuntu, Debian, Kali | APT | `sudo apt install geezkey` |
| Fedora | DNF | `sudo dnf install geezkey` |
| Arch Linux and CachyOS | pacman | `sudo pacman -Syu geezkey` |

Use the [installation page](https://ab-pro-dev.github.io/geezkey-apt/) to
select your distribution and add its repository. On rolling distributions,
update your system before installation. Avoid mixing an older GLib with a
newer GTK release.

## One-time setup

Install `curl` and `ca-certificates` first if needed. Run this block in a
terminal to verify the public key and add the repository. The key fingerprint
is `8207 760C 4828 5295 10B4 8C40 4476 0CFA 6F2C 2E0A`.

```sh
(
  set -eu
  tmp=$(mktemp -d)
  cd "$tmp"
  curl -fsSLo geezkey.gpg https://ab-pro-dev.github.io/geezkey-apt/apt/geezkey.gpg
  echo '1bad8f86e152568c478627d5dfe5d7a11a28951c14d2bf428ddf13021110d6fb  geezkey.gpg' | sha256sum -c -
  sudo install -Dm644 geezkey.gpg /etc/apt/keyrings/geezkey.gpg
  echo 'deb [signed-by=/etc/apt/keyrings/geezkey.gpg] https://ab-pro-dev.github.io/geezkey-apt/apt/ ./' | sudo tee /etc/apt/sources.list.d/geezkey.list
  sudo apt update
)
```

## Install

```sh
sudo apt install geezkey
```

Sign out and back in. On GNOME, add **GeezKey (Amharic)** under **Settings
→ Keyboard → Input Sources**. With standalone IBus, run `ibus-setup` and
add it under **Input Method**. Switch inputs and type `selam` followed by
a space. You should see **ሰላም**. Run `geezkey --diagnose` for help.

Future packages published here will be available through normal APT
updates. To remove the app, run `sudo apt remove geezkey`. To stop using
this repository, remove `/etc/apt/sources.list.d/geezkey.list` and
`/etc/apt/keyrings/geezkey.gpg`, then run `sudo apt update`.
