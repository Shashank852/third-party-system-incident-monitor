from backend.classifier import classify_incident

def test_classifier():
    test_cases = [
        ("Major Outage in US-East-1", "We are investigating a major outage", ("incident", "ongoing")),
        ("Scheduled Maintenance", "Planned upgrade for database", ("maintenance", "ongoing")),
        ("Service Restored", "The issue has been resolved", ("unknown", "resolved")),
        ("API Disruption Resolved", "Everything is fixed now", ("incident", "resolved")),
        ("New Feature Launch", "We are happy to announce...", ("unknown", "ongoing")),
    ]
    
    for title, desc, expected in test_cases:
        result = classify_incident(title, desc)
        assert result == expected, f"Failed for {title}: expected {expected}, got {result}"
        print(f"Passed: {title} -> {result}")

if __name__ == "__main__":
    try:
        test_classifier()
        print("\nAll classifier tests passed!")
    except Exception as e:
        print(f"\nVerification failed: {e}")
