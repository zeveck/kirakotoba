"""Adds one line to the cost log, one writer at a time."""
import json,fcntl
def add(**k):
    with open('.gamegen/costs.jsonl','a') as f:
        fcntl.flock(f,fcntl.LOCK_EX); f.write(json.dumps(k)+'\n'); f.flush()
