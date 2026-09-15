from __future__ import annotations

import sys
import unittest
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "scripts"))

from run_pilot import execute  # noqa: E402


class PilotValidationTests(unittest.TestCase):
    def test_valid_sample_passes_and_answers_all_questions(self) -> None:
        result = execute(ROOT / "data" / "sample-valid.ttl", write_report_files=False)
        self.assertTrue(result["conforms"], result["validation_text"])
        self.assertEqual(5, len(result["query_results"]))
        self.assertGreaterEqual(
            len(result["query_results"]["01-approved-rules.rq"]), 1
        )
        self.assertGreaterEqual(
            len(result["query_results"]["02-source-lineage.rq"]), 1
        )
        self.assertGreaterEqual(len(result["query_results"]["03-hold-items.rq"]), 1)
        self.assertGreaterEqual(
            len(result["query_results"]["04-superseded-items.rq"]), 1
        )
        self.assertGreaterEqual(
            len(result["query_results"]["05-program-knowledge.rq"]), 1
        )

    def test_invalid_sample_is_held(self) -> None:
        result = execute(ROOT / "data" / "sample-invalid.ttl", write_report_files=False)
        self.assertFalse(result["conforms"])
        self.assertIn("Validation Report", result["validation_text"])
        self.assertIn("HOLD 상태에는 보류 이유가 필요합니다", result["validation_text"])


if __name__ == "__main__":
    unittest.main()

