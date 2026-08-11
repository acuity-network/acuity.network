set shell := ["bash", "-cu"]

default:
    just --list

# Install frontend tooling (Bootstrap, pulled in by the AdiDoks theme Sass)
install:
    pnpm install

# Build the site into docs/ (committed GitHub Pages deploy dir)
build:
    zola build -u "https://acuity.network/"

# Build drafts, future, and expired content too
build-all:
    zola build --drafts -u "https://acuity.network/"

# Serve locally with live reload
#
# Serve into `public/` (gitignored) instead of the committed `docs/` deploy
# dir: `zola serve` wipes its output directory on Ctrl+C, which would
# delete the GitHub Pages source if pointed at docs/.
serve:
    zola serve -u "/" -o public --force

# Serve including drafts, future, and expired content
serve-all:
    zola serve --drafts -u "/" -o public --force

# Check the site for errors without building
check:
    zola check

# Clean generated output
clean:
    rm -rf docs node_modules pnpm-lock.yaml

# Open the local dev server after starting it
open:
    zola serve --open -u "/" -o public --force
