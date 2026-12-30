from gemini_service import analyze_scam

sample_message = """
URGENT! Your bank account is blocked.
Verify your OTP immediately to restore access.
"""

result = analyze_scam(
    content=sample_message,
    scan_type="SMS message"
)

print("\nFraud Shield AI - Gemini Analysis")
print("--------------------------------")
print(result)