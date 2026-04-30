set shell := ["bash", "-cu"]

default:
	just --list

build:
	zola build

serve:
	zola serve

deploy:
	zola build
	rsync -avhP --stats --del public/ acuity.network:acuity.network

clean:
	rm -rf public

check:
	just build

fmt:
	just --list

init:
	cd themes/adidoks && bun install
