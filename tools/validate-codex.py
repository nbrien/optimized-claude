"""Validate optional Codex TOML examples (Python 3.11+ standard library)."""
from pathlib import Path
import tomllib

root = Path(__file__).resolve().parents[1]
folder = root / "examples/codex"
expected = {"optimized_code_explorer", "optimized_log_analyst", "optimized_test_analyst", "optimized_implementation_worker", "optimized_reviewer"}
found = set()
for file in (folder / "agents").glob("*.toml"):
    with file.open("rb") as handle:
        agent = tomllib.load(handle)
    assert set(agent) == {"name", "description", "developer_instructions"}, file
    assert agent["name"] == file.stem, file
    assert all(isinstance(value, str) and value.strip() for value in agent.values()), file
    found.add(agent["name"])
assert found == expected, found
with (folder / "config.toml").open("rb") as handle:
    config = tomllib.load(handle)
assert config == {"agents": {"max_concurrent_threads_per_session": 3}, "plugins": {"optimized-codex@optimized-claude": {"enabled": True}}}
print("Codex TOML examples validated; no permission overrides.")
