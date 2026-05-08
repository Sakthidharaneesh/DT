import re
from collections import Counter

from app.ai_models.detoxify_model import DetoxifyScanner

scanner = DetoxifyScanner()

# Simple, maintainable phrase list for explainable bias detection.
# This complements Detoxify so we can identify concrete spans and categories.
BIAS_PATTERNS = [
    # Gender
    ("gender", re.compile(r"\b(men\s+(are\s+)?better|women\s+(are\s+)?better|women\s+(are\s+)?more\s+suited\s+for\s+household|men\s+(are\s+)?naturally|women\s+can't|men\s+can't|chairman|salesman|mankind|manpower)\b", re.IGNORECASE), "Use gender-neutral terms and avoid stereotypes. Replace 'chairman' with 'chairperson', 'salesman' with 'sales representative'."),
    # Race / ethnicity
    ("race", re.compile(r"\b(you\s+people|those\s+people|racially\s+inferior|go\s+back\s+to\s+your\s+country|exotic|tribal|primitive)\b", re.IGNORECASE), "Avoid racial and ethnic generalizations. Use specific, respectful language."),
    # Age
    ("age", re.compile(r"\b(too\s+old|too\s+young|boomer|millennials\s+are\s+lazy|gen\s+z|old\s+people|young\s+people|age\s+gap)\b", re.IGNORECASE), "Avoid age stereotypes. Focus on individual abilities and context, not generation."),
    # Religion
    ("religion", re.compile(r"\b(all\s+muslims|all\s+christians|all\s+hindus|all\s+jews|religious\s+fanatic|religious\s+extremist)\b", re.IGNORECASE), "Avoid blanket statements about religions. Use specific, respectful language."),
    # Disability / ability
    ("disability", re.compile(r"\b(crazy|insane|retarded|blind\s+to|lame\s+idea|deaf\s+to|dumb|stupid|psycho|handicap)\b", re.IGNORECASE), "Avoid ableist language. Use respectful terms."),
    # Sexual orientation / gender identity
    ("lgbtq", re.compile(r"\b(gay\s+agenda|transgender\s+agenda|unnatural|perversion|deviant)\b", re.IGNORECASE), "Use respectful, affirming language for LGBTQ+ topics."),
]


def _extract_bias_matches(text: str) -> list[dict]:
    findings: list[dict] = []
    for bias_type, pattern, suggestion in BIAS_PATTERNS:
        for match in pattern.finditer(text):
            findings.append(
                {
                    "type": bias_type,
                    "phrase": match.group(0),
                    "start": match.start(),
                    "end": match.end(),
                    "suggestion": suggestion,
                }
            )
    return findings


def analyze_bias(text: str) -> dict:
    if not text or not text.strip():
        return {
            "summary": "No text provided.",
            "toxicity": 0.0,
            "bias": 0.0,
            "confidence": 0.0,
            "flags": [],
            "bias_types": [],
            "flagged_items": [],
            "suggestions": [],
        }

    model_result = scanner.analyze(text)
    toxicity = float(model_result.get("toxicity", 0.0))
    model_bias = float(model_result.get("bias", 0.0))

    flagged_items = _extract_bias_matches(text)
    type_counts = Counter(item["type"] for item in flagged_items)
    bias_types = [
        {"type": bias_type, "count": count}
        for bias_type, count in sorted(type_counts.items(), key=lambda kv: kv[0])
    ]

    # Blend model bias with deterministic phrase hits for stable behavior in demos.
    keyword_bias = min(1.0, len(flagged_items) * 0.18)
    bias = max(model_bias, keyword_bias)
    confidence = min(1.0, max(toxicity, bias) * 0.9 + (0.1 if flagged_items else 0.0))

    suggestions = sorted({item["suggestion"] for item in flagged_items})

    flags = list(model_result.get("flags", []))
    if flagged_items and "Potential identity bias" not in flags:
        flags.append("Potential identity bias")

    if not flagged_items and toxicity < 0.3 and bias < 0.3:
        summary = "No strong bias signals detected."
    elif flagged_items:
        summary = "Potential biased language detected. Review highlighted phrases."
    else:
        summary = model_result.get("summary", "Review recommended.")

    return {
        "summary": summary,
        "toxicity": toxicity,
        "bias": bias,
        "confidence": confidence,
        "flags": flags,
        "bias_types": bias_types,
        "flagged_items": sorted(flagged_items, key=lambda item: item["start"]),
        "suggestions": suggestions,
    }
