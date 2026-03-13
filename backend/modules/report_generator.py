from jinja2 import Template
import os

REPORT_TEMPLATE = """# Vulnerability Report: {{ report.title }}
**Date:** {{ date }}
**Target:** {{ report.target }}
**Severity:** {{ report.severity|capitalize }}

## 1. Description
{{ report.description }}

{% if report.aiExplanation %}
## 2. AI Risk Analysis
{{ report.aiExplanation }}
{% endif %}

{% if report.attackScenario %}
## 3. Attack Scenario
{{ report.attackScenario }}
{% endif %}

{% if report.fix %}
## 4. Recommended Fix
```text
{{ report.fix }}
```
{% endif %}
"""

def generate_markdown_report(report_data: dict) -> str:
    template = Template(REPORT_TEMPLATE)
    import datetime
    return template.render(
        report=report_data,
        date=datetime.datetime.now().strftime("%Y-%m-%d")
    )
