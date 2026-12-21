#!/usr/bin/env python3
"""Website Maker 2.0 — quality / performance ESTIMATOR (complete-set piece).

Estimates transfer weight, request count and a rough quality score from
site facts (bytes, files, features, external assets). Every number out of
this tool is an ESTIMATE for planning, never a measured Lighthouse score.
Measure on a real device before quoting quality. No network, no secrets.
By Anonymous of Peace. Free forever.
"""
import argparse
import json
import sys


def estimate(total_bytes: int, files: int, features_on: int,
             external_assets: int = 0, has_accessible_txt: bool = True,
             acceptance_passed: int = 13, acceptance_total: int = 13) -> dict:
    # Rough gzip estimate for text assets (HTML/CSS/JS compress well).
    gzip_bytes = int(total_bytes * 0.30)
    # Slow-4G-ish planning figure: ~1.6 Mbps effective.
    transfer_seconds = round(gzip_bytes * 8 / 1_600_000, 2)
    score = 100
    reasons = []
    if gzip_bytes > 300_000:
        score -= 25; reasons.append("gzip weight over 300 KB")
    elif gzip_bytes > 150_000:
        score -= 12; reasons.append("gzip weight over 150 KB")
    elif gzip_bytes > 75_000:
        score -= 5; reasons.append("gzip weight over 75 KB")
    if external_assets:
        score -= min(20, external_assets * 4)
        reasons.append(f"{external_assets} external asset(s) add latency + failure modes")
    if files > 25:
        score -= 8; reasons.append("more than 25 files (request overhead)")
    if not has_accessible_txt:
        score -= 10; reasons.append("no accessible plain-text version")
    if acceptance_total and acceptance_passed < acceptance_total:
        score -= (acceptance_total - acceptance_passed) * 3
        reasons.append(f"acceptance {acceptance_passed}/{acceptance_total}")
    score = max(0, min(100, score))
    grade = ("A" if score >= 90 else "B" if score >= 80 else
             "C" if score >= 70 else "D" if score >= 60 else "F")
    return {
        "label": "ESTIMATE — not a measured score",
        "totalBytes": total_bytes,
        "estimatedGzipBytes": gzip_bytes,
        "requests": files + external_assets,
        "externalAssets": external_assets,
        "featuresOn": features_on,
        "estimatedTransferSecondsSlow4G": transfer_seconds,
        "estimatedScore": score,
        "estimatedGrade": grade,
        "deductions": reasons or ["none"],
        "targets": {
            "lighthousePerformance": "95+ TARGET",
            "lighthouseAccessibility": "100 TARGET",
            "lcp": "under 2.5s TARGET on mid-range phone",
        },
    }


def main(argv=None) -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--bytes", type=int, default=33512,
                        help="total site bytes (default: sample AI site)")
    parser.add_argument("--files", type=int, default=14)
    parser.add_argument("--features", type=int, default=10)
    parser.add_argument("--external", type=int, default=0)
    parser.add_argument("--acceptance-passed", type=int, default=13)
    parser.add_argument("--acceptance-total", type=int, default=13)
    args = parser.parse_args(argv)
    result = estimate(args.bytes, args.files, args.features, args.external,
                      True, args.acceptance_passed, args.acceptance_total)
    print(json.dumps(result, indent=2))
    return 0


if __name__ == "__main__":
    sys.exit(main())
