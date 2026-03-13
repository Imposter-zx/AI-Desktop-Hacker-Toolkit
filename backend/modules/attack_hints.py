from typing import Dict, Any, List

ATTACK_SURFACE_MAP = {
    "WordPress": {
        "severity": "high",
        "description": "WordPress is highly targeted due to its massive plugin ecosystem.",
        "endpoints": ["/wp-login.php", "/xmlrpc.php", "/wp-content/uploads/"],
        "cves": ["CVE-2019-8942", "CVE-2020-25213"],
        "hints": [
            "Run WPScan to enumerate vulnerable plugins/themes.",
            "Test xmlrpc.php for pingback SSRF and brute-force amplification.",
            "Check for exposed wp-config.php backups."
        ],
        "payloads": ["/wp-json/wp/v2/users"]
    },
    "Joomla": {
        "severity": "medium",
        "description": "Joomla components frequently suffer from SQLi and RCE.",
        "endpoints": ["/administrator/"],
        "cves": ["CVE-2015-8562"],
        "hints": [
            "Check exposed /administrator/index.php panel.",
            "Enumerate installed components looking for unpatched modules."
        ],
        "payloads": []
    },
    "PHP": {
        "severity": "medium",
        "description": "PHP environments often have loose type juggling or unsafe deserialization.",
        "endpoints": [],
        "cves": [],
        "hints": [
            "Test for PHP type juggling in authentication logic (e.g., md5(array) == null).",
            "Look for exposed phpinfo() pages (/info.php, /phpinfo.php).",
            "Test file uploads for incomplete extension blocking (.php5, .phtml)."
        ],
        "payloads": ["?file=php://filter/convert.base64-encode/resource=index.php"]
    }
}

def generate_hints(technologies: List[Dict[str, str]]) -> List[Dict[str, Any]]:
    hints = []
    for tech in technologies:
        name = tech.get("name")
        if name in ATTACK_SURFACE_MAP:
            mapping = ATTACK_SURFACE_MAP[name]
            hints.append({
                "tech": name,
                "severity": mapping["severity"],
                "description": mapping["description"],
                "endpoints": mapping["endpoints"],
                "cves": mapping["cves"],
                "hints": mapping["hints"],
                "payloads": mapping["payloads"]
            })
    return hints
