#!/usr/bin/env bash

set -e

bun run build
rsync -avhP --stats --del build/ jbrown@acuity.network:acuity.network
