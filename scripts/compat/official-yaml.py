"""Isolated official YAML extractor. Requires PyYAML 6 with its C parser.

The Node caller supplies only bounded UTF-8 data on stdin and a fixed feed ID.
No constructors, alias expansion, tag handlers, network or filesystem output.
"""
import json
import re
import sys

import yaml
from yaml.events import AliasEvent, CollectionEndEvent, CollectionStartEvent, NodeEvent, ScalarEvent
from yaml.nodes import MappingNode, ScalarNode

INPUT_LIMIT = 8_000_000
ROW_LIMIT = 30_000
EVENT_LIMIT = 1_200_000
DUCK = {
    "Unknown": "unknown", "DoesntBoot": "nothing", "CrashesInIntro": "intro",
    "CrashesInGame": "in-game", "GraphicalAudioIssues": "playable-with-issues",
    "NoIssues": "no-issues",
}
PCSX2 = dict(enumerate(("unknown", "nothing", "intro", "menu", "in-game", "playable", "perfect")))
SERIAL = re.compile(r"[A-Za-z0-9][A-Za-z0-9_-]{2,31}", re.ASCII)
CONTROL = re.compile(r"[\x00-\x1f\x7f]")


def mapping(node):
    if not isinstance(node, MappingNode):
        raise ValueError("expected mapping")
    result = {}
    for key, value in node.value:
        if not isinstance(key, ScalarNode) or key.value in result:
            raise ValueError("invalid or duplicate key")
        result[key.value] = value
    return result


def scalar(node, limit):
    if not isinstance(node, ScalarNode):
        raise ValueError("expected scalar")
    value = node.value.strip()
    if not value or len(value) > limit or CONTROL.search(value):
        raise ValueError("invalid scalar")
    return value


def extract(project, text):
    depth = 0
    field, expect_key = None, True
    selected = {"name", "compatibility", "compat"}
    # The actual PCSX2 database reuses gsHWFixes and other ignored setting
    # nodes. Allow notation there, but not in the retained identity or grade.
    # compose() builds a graph and invokes no constructors; below we never
    # traverse ignored value subgraphs, so aliases cannot expand recursively.
    for index, event in enumerate(yaml.parse(text, Loader=yaml.CBaseLoader)):
        if index >= EVENT_LIMIT:
            raise ValueError("event limit")
        in_ignored_value = depth >= 2 and field is not None and field not in selected and not (depth == 2 and expect_key)
        if isinstance(event, NodeEvent) and getattr(event, "tag", None) is not None:
            raise ValueError("unsupported explicit YAML tag")
        if (isinstance(event, AliasEvent) or getattr(event, "anchor", None) is not None) and not in_ignored_value:
            raise ValueError("unsupported YAML reference in evidence")
        if depth == 2 and isinstance(event, NodeEvent):
            if expect_key:
                if not isinstance(event, ScalarEvent):
                    raise ValueError("invalid field key")
                field, expect_key = event.value, False
            else:
                expect_key = True
        if depth == 2 and isinstance(event, CollectionEndEvent):
            field, expect_key = None, True
        if isinstance(event, CollectionStartEvent):
            depth += 1
        if isinstance(event, CollectionEndEvent):
            depth -= 1
        if depth > 24:
            raise ValueError("nesting limit")

    root = mapping(yaml.compose(text, Loader=yaml.CBaseLoader))
    if not 0 < len(root) <= ROW_LIMIT:
        raise ValueError("row limit")
    result, seen = [], {}
    for serial, node in root.items():
        if not SERIAL.fullmatch(serial):
            raise ValueError("invalid serial")
        entry = mapping(node)
        title = scalar(entry.get("name"), 300)
        build = None
        if project == "duckstation":
            fields = mapping(entry["compatibility"]) if "compatibility" in entry else {}
            state = DUCK[scalar(fields["rating"], 40)] if "rating" in fields else "unknown"
            if "versionTested" in fields:
                build = scalar(fields["versionTested"], 120)
        else:
            token = scalar(entry["compat"], 1) if "compat" in entry else "0"
            if token not in "0123456":
                raise ValueError("invalid PCSX2 compatibility grade")
            state = PCSX2[int(token)]
        row = {"serial": serial, "title": title, "compatibility": state, "build": build}
        folded = serial.upper()
        if folded in seen:
            position = seen[folded]
            earlier = result[position]
            if earlier is None:
                raise ValueError("repeated ambiguous serial")
            # DuckStation currently carries two case variants for this one
            # Norwegian title, with the same title apart from an apostrophe.
            # Neither has a rating. Omit this ambiguous serial only; any other
            # duplicate or a newly rated conflict still fails the candidate.
            if (project != "duckstation" or {serial, earlier["serial"]} != {"SCEs-03880", "SCES-03880"}
                or state != "unknown" or earlier["compatibility"] != "unknown" or build is not None
                or earlier["build"] is not None or title.replace("'", "") != earlier["title"].replace("'", "")):
                raise ValueError("ambiguous case-equivalent serial")
            result[position] = None
        else:
            seen[folded] = len(result)
            result.append(row)
    result = [row for row in result if row is not None]
    if not any(row["compatibility"] != "unknown" for row in result):
        raise ValueError("no recognizable compatibility ratings")
    return result


if __name__ == "__main__":
    try:
        if yaml.__version__ != "6.0.3" or not yaml.__with_libyaml__:
            raise ValueError("requires pinned PyYAML with libyaml")
        if len(sys.argv) != 2 or sys.argv[1] not in ("duckstation", "pcsx2"):
            raise ValueError("unknown feed")
        raw = sys.stdin.buffer.read(INPUT_LIMIT + 1)
        if not 0 < len(raw) <= INPUT_LIMIT:
            raise ValueError("byte limit")
        print(json.dumps(extract(sys.argv[1], raw.decode("utf-8")), ensure_ascii=False, separators=(",", ":")))
    except (ValueError, KeyError, yaml.YAMLError):
        sys.exit(2)
