"""Owner decision 2026-11-28 (option A): RegRadar does not republish NBB or FSMA text.
Checks the engine helper and every stored document and entry.   python tests/test_ip_withhold.py"""
import json
import sys
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT))
from regwatch_sources.run import NO_TEXT, withhold, ptext  # noqa: E402

D = ROOT / "docs" / "data" / "sources"


class Withhold(unittest.TestCase):
    def test_helper_keeps_fingerprints_not_text(self):
        secs = [{"id": "s1", "heading": "Scope", "paras": [{"n": 1, "loc": "s1, para 1", "text": "Some protected sentence.", "topics": ["cdd"]}]}]
        out = withhold(secs)
        p = out[0]["paras"][0]
        self.assertNotIn("text", p)
        self.assertEqual(len(p["sha"]), 16)
        self.assertNotEqual(ptext(p), ptext(withhold([{"paras": [{"text": "Another sentence."}]}])[0]["paras"][0]))

    def test_no_stored_nbb_or_fsma_text(self):
        for f in (D / "docs").glob("*.json"):
            d = json.loads(f.read_text(encoding="utf-8"))
            if d.get("authority") not in NO_TEXT:
                continue
            self.assertTrue(d.get("text_withheld"), f.name)
            for s in d.get("sections", []):
                for p in s.get("paras", []):
                    self.assertNotIn("text", p, f.name)

    def test_no_nbb_or_fsma_summaries_in_entries(self):
        E = json.loads((D / "entries.json").read_text(encoding="utf-8"))["entries"]
        for e in E:
            if e.get("authority") in NO_TEXT:
                self.assertFalse(e.get("summary"), e["id"])


if __name__ == "__main__":
    unittest.main(verbosity=1)
