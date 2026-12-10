#!/usr/bin/env bash
# Export a sanitized zip of this project for sharing.
#
# Packs the working tree (tracked and untracked files that are not gitignored)
# so every current module is included, including work that is not committed yet.
# Build caches, dependency folders, and VCS metadata stay out because they are
# gitignored. Raw env files, private keys, and previous archives are omitted.
#
# Before the archive is finalized, credentials, secret-shaped tokens, sensitive
# env assignments, and contact PII are rewritten inside the zip only:
#   emails   test.user1@example.com, test.user2@example.com, ...
#   phones   +15550000001, +15550000002, ...  (area code 555 is not a live number)
# The working tree is not modified. If anything still looks real, the zip is deleted.
#
# Usage:
#   ./scripts/export-zip.sh [output-dir]
#   ./scripts/export-zip.sh --self-test
#   output-dir   where to write the zip (default: ./exports)

set -euo pipefail

REPO_ROOT="$(git rev-parse --show-toplevel)"
MODE="export"
if [[ "${1:-}" == "--self-test" ]]; then
  MODE="self-test"
fi

OUT_DIR="${1:-exports}"
PARTIAL=""
FILE_LIST="$(mktemp)"
trap 'rm -f "$FILE_LIST"' EXIT

if [[ "$MODE" == "export" ]]; then
  if [[ "$OUT_DIR" != /* ]]; then
    OUT_DIR="${REPO_ROOT}/${OUT_DIR}"
  fi
  mkdir -p "$OUT_DIR"
  PROJECT_NAME="$(basename "$REPO_ROOT")"
  TIMESTAMP="$(date +%Y%m%d-%H%M%S)"
  PARTIAL="${OUT_DIR}/${PROJECT_NAME}-${TIMESTAMP}.zip.partial"
  git -C "$REPO_ROOT" ls-files -z --cached --others --exclude-standard >"$FILE_LIST"
fi

python3 - "$MODE" "$REPO_ROOT" "$PARTIAL" "$FILE_LIST" <<'PY'
import os
import re
import sys
import zipfile

MODE = sys.argv[1]
REPO_ROOT = sys.argv[2]
PARTIAL = sys.argv[3]
FILE_LIST = sys.argv[4]

FILE_TLDS = {
    "png", "jpg", "jpeg", "gif", "svg", "webp", "ico", "js", "mjs", "cjs",
    "ts", "tsx", "jsx", "css", "map", "json", "woff", "woff2", "ttf", "eot",
    "md", "html", "xml", "yml", "yaml", "txt", "lock", "toml", "sh",
}
SAFE_EMAIL = re.compile(
    r"@(?:example\.(?:com|org|net)|example\.invalid)$",
    re.IGNORECASE,
)
EMAIL = re.compile(
    r"(?<![\w.+-])[A-Za-z0-9](?:[A-Za-z0-9._%+-]{0,62}[A-Za-z0-9])?"
    r"@[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?"
    r"(?:\.[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?)*"
    r"\.[A-Za-z]{2,24}(?![\w.-])"
)
PHONE = re.compile(
    r"(?<![\w])(?:"
    r"\+\d{1,3}[\s.-]*\(\d{3}\)[\s.-]*\d{3}[\s.-]*\d{4}"
    r"|\+\d{1,3}[\s.-]*\d{3}[\s.-]*\d{3}[\s.-]*\d{4}"
    r"|1[\s.-]*\(\d{3}\)[\s.-]*\d{3}[\s.-]*\d{4}"
    r"|1[\s.-]\d{3}[\s.-]\d{3}[\s.-]\d{4}"
    r"|\(\d{3}\)[\s.-]*\d{3}[\s.-]*\d{4}"
    r"|\b\d{3}[\s.-]\d{3}[\s.-]\d{4}\b"
    r"|\+\d{10,15}"
    r"|\+\d{1,3}(?:[\s-]\d{2,4}){2,4}"
    r")(?!\d)"
)
SSN = re.compile(r"(?<!\d)\d{3}-\d{2}-\d{4}(?!\d)")
EIN = re.compile(r"(?<!\d)\d{2}-\d{7}(?!\d)")
CARD = re.compile(r"(?<!\d)(?:\d{4}[ -]){3}\d{4}(?!\d)")
PRIVATE_KEY = re.compile(
    r"-----BEGIN (?:RSA |OPENSSH |EC |PGP )?PRIVATE KEY-----"
    r"[\s\S]*?"
    r"-----END (?:RSA |OPENSSH |EC |PGP )?PRIVATE KEY-----"
)
DB_URL = re.compile(
    r"\b((?:postgres(?:ql)?|mysql|mongodb(?:\+srv)?|redis|amqp)://[^:\s/]+)"
    r":([^@\s/]+)(@)",
    re.IGNORECASE,
)
SUPABASE_HOST = re.compile(
    r"https://(?!example\.)[a-z0-9-]+\.supabase\.co",
    re.IGNORECASE,
)
GOOGLE_CLIENT = re.compile(
    r"(?:[0-9]{6,}-[A-Za-z0-9_-]{6,}|[xX]{8,})\.apps\.googleusercontent\.com"
)
STRIPE = re.compile(r"\b((?:sk|pk|rk))_(live|test)_([A-Za-z0-9]{8,})\b")
WHSEC = re.compile(r"\bwhsec_([A-Za-z0-9]{8,})\b")
JWT = re.compile(r"\beyJ[A-Za-z0-9_-]{20,}\.[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}\b")
AWS = re.compile(r"\bAKIA[0-9A-Z]{16}\b")
GITHUB = re.compile(r"\b(?:ghp_|github_pat_|gho_|ghu_|ghs_|ghr_)[A-Za-z0-9_]{20,}\b")
SLACK = re.compile(r"\bxox[baprs]-[A-Za-z0-9-]{10,}\b")
SENDGRID = re.compile(r"\bSG\.(?!FAKE)[A-Za-z0-9_-]{20,}\b")
OPENAI = re.compile(r"\bsk-(?!FAKE)[A-Za-z0-9]{20,}\b")
RESEND = re.compile(r"\bre_(?!FAKE)[A-Za-z0-9]{20,}\b")
GOOGLE_API = re.compile(r"\bAIza[0-9A-Za-z\-_]{20,}\b")
SB_KEY = re.compile(r"\bsb_(?:secret|publishable)_[A-Za-z0-9_-]{10,}\b")
ENV_LINE = re.compile(
    r"^(\s*(?:export\s+)?)([A-Za-z_][A-Za-z0-9_]*)(\s*=\s*)(.*)$"
)
CREDENTIAL_EXACT = {
    "secret", "password", "passwd", "pass", "token", "api_key",
    "email_from", "email_server_user", "email_server_password",
    "auth_google_id", "auth_secret", "auth_resend_key", "database_url",
    "next_public_supabase_url",
}
CREDENTIAL_SUFFIXES = (
    "_publishable_key", "_private_key", "_secret_key", "_service_key",
    "_access_key", "_client_secret", "_anon_key", "_api_key", "_apikey",
    "_database_url", "_jwt_secret", "_password", "_passwd", "_secret",
    "_token", "_webhook", "_credential", "_service_role", "_dsn",
)
CANONICAL = {
    "FAKE_NOT_A_REAL_SECRET",
    "FAKE_NOT_A_REAL_PRIVATE_KEY",
    "whsec_FAKE_NOT_A_REAL",
    "pk_test_FAKE_NOT_A_REAL",
    "sk_test_FAKE_NOT_A_REAL",
    "rk_test_FAKE_NOT_A_REAL",
    "https://example.supabase.co",
    "fake-client.example.invalid",
    "fake.jwt.not-a-real-token",
    "sb_secret_FAKE",
    "xoxb-FAKE",
    "re_FAKE",
    "SG.FAKE",
    "sk-FAKE",
    "4000-0000-0000-0000",
    "900-00-0000",
    "00-0000000",
}
ENV_EXAMPLE_NAMES = {".env.example", ".env.sample", ".env.template"}
ARCHIVE_EXT = re.compile(r"\.(?:zip|tar|tgz|7z)$", re.IGNORECASE)
ROOT_SCREENSHOT = re.compile(r"^\d+\.(?:png|jpe?g|webp|gif)$", re.IGNORECASE)


def new_state():
    return {
        "emails": {},
        "phones": {},
        "counts": {
            "emails": 0,
            "phones": 0,
            "secrets": 0,
            "env": 0,
            "ssn": 0,
            "ein": 0,
            "cards": 0,
        },
    }


def normalize_rel(path):
    rel = path.replace("\\", "/")
    while rel.startswith("./"):
        rel = rel[2:]
    return rel.lstrip("/")


def is_omitted(path):
    rel = normalize_rel(path)
    name = rel.rsplit("/", 1)[-1]
    if rel == "exports" or rel.startswith("exports/"):
        return True
    if ARCHIVE_EXT.search(name):
        return True
    if "/" not in rel and ROOT_SCREENSHOT.fullmatch(name):
        return True
    if name in ENV_EXAMPLE_NAMES:
        return False
    if name in {".env", ".envrc", ".dev.vars"} or name.startswith(".env."):
        return True
    if name.endswith((".pem", ".p12", ".pfx")):
        return True
    if name in {"credentials.json", "id_rsa", "id_dsa", "id_ecdsa", "id_ed25519"}:
        return True
    if name.startswith("id_rsa"):
        return True
    if name == "credentials.json" or name.lower().startswith("serviceaccount"):
        return True
    return False


def is_safe_email(email):
    return bool(SAFE_EMAIL.search(email))


def is_fileish_email(email):
    return email.rsplit(".", 1)[-1].lower() in FILE_TLDS


def is_canonical(value):
    if value in CANONICAL:
        return True
    if re.fullmatch(r"test\.user\d+@example\.com", value, re.IGNORECASE):
        return True
    if re.fullmatch(r"\+1555000\d{4}", value):
        return True
    return False


def token_is_placeholder(value):
    if is_canonical(value):
        return True
    if re.search(r"FAKE|NOT_A_REAL|placeholder|your[-_]|example", value, re.IGNORECASE):
        return True
    compact = re.sub(r"[^A-Za-z0-9]", "", value.split("_")[-1])
    return bool(compact) and bool(re.fullmatch(r"[xX*]+", compact))


def is_credential_key(key):
    lowered = key.lower()
    if lowered in CREDENTIAL_EXACT:
        return True
    if lowered.endswith("_url") and "supabase" in lowered:
        return True
    return lowered.endswith(CREDENTIAL_SUFFIXES)


def is_reference(value):
    stripped = value.strip()
    if not stripped:
        return True
    if stripped.lower() in {"true", "false", "null", "none"}:
        return True
    if re.fullmatch(r"-?\d+(?:\.\d+)?", stripped):
        return True
    return stripped.startswith(("env(", "process.env", "${", "$"))


def assign_email(email, state):
    key = email.lower()
    mapping = state["emails"]
    if key not in mapping:
        mapping[key] = f"test.user{len(mapping) + 1}@example.com"
    return mapping[key]


def assign_phone(raw, state):
    if re.fullmatch(r"\+1555000\d{4}", raw):
        return raw
    mapping = state["phones"]
    if raw not in mapping:
        mapping[raw] = f"+1555000{len(mapping) + 1:04d}"
    return mapping[raw]


def bump(state, kind, replacement):
    state["counts"][kind] += 1
    return replacement


def parse_env_value(rest):
    rest = rest.strip()
    if not rest:
        return "", "", ""
    if rest[0] in "\"'":
        quote = rest[0]
        end = rest.find(quote, 1)
        if end == -1:
            return "", rest, ""
        return quote, rest[1:end], rest[end + 1 :]
    match = re.match(r"([^#]*?)(\s+#.*)?$", rest)
    return "", match.group(1).strip(), match.group(2) or ""


def fake_for_key(key, value, state):
    lowered = key.lower()
    if "webhook" in lowered:
        return "whsec_FAKE_NOT_A_REAL"
    if "publishable" in lowered:
        return "pk_test_FAKE_NOT_A_REAL"
    if "stripe" in lowered and ("secret" in lowered or lowered.endswith("_key")):
        return "sk_test_FAKE_NOT_A_REAL"
    if "supabase" in lowered and lowered.endswith("_url"):
        return "https://example.supabase.co"
    if "google_id" in lowered or "googleusercontent" in value:
        return "fake-client.example.invalid"
    if value.startswith("eyJ"):
        return "fake.jwt.not-a-real-token"
    if any(part in lowered for part in ("password", "passwd", "secret", "token", "credential")):
        return "FAKE_NOT_A_REAL_SECRET"
    if "email" in lowered or lowered.endswith("_from") or lowered.endswith("_user"):
        if "@" in value and not is_safe_email(value) and not is_fileish_email(value):
            return assign_email(value, state)
        if is_safe_email(value):
            return value
        return assign_email("mailbox." + lowered + "@" + "invalid.test", state)
    return "FAKE_NOT_A_REAL_SECRET"


def rewrite_env_line(line, state, env_file=False):
    match = ENV_LINE.match(line)
    if not match:
        return line
    prefix, key, eq, rest = match.group(1), match.group(2), match.group(3), match.group(4)
    # Source code uses assignments like `password = match.group(2)`.
    # Only env files, or SCREAMING_SNAKE keys in docs, are real settings.
    if not env_file and not re.fullmatch(r"[A-Z][A-Z0-9_]*", key):
        return line
    if not is_credential_key(key):
        return line
    quote, value, suffix = parse_env_value(rest)
    if is_reference(value) or is_canonical(value):
        return line
    new = fake_for_key(key, value, state)
    if new == value:
        return line
    state["counts"]["env"] += 1
    if quote:
        return f"{prefix}{key}{eq}{quote}{new}{quote}{suffix}"
    return f"{prefix}{key}{eq}{new}{suffix}"


def sanitize_env_lines(text, state, env_file=False):
    lines = text.splitlines(keepends=True)
    rewritten = []
    for line in lines:
        newline = ""
        body = line
        if body.endswith("\r\n"):
            body, newline = body[:-2], "\r\n"
        elif body.endswith("\n"):
            body, newline = body[:-1], "\n"
        rewritten.append(rewrite_env_line(body, state, env_file) + newline)
    return "".join(rewritten)


def sub_token(pattern, replacement, kind, state, text):
    def replacer(match):
        if token_is_placeholder(match.group(0)):
            return match.group(0)
        return bump(state, kind, replacement)

    return pattern.sub(replacer, text)


def sanitize(text, state, env_file=False):
    text = PRIVATE_KEY.sub(lambda _m: bump(state, "secrets", "FAKE_NOT_A_REAL_PRIVATE_KEY"), text)

    def db_replacer(match):
        password = match.group(2)
        if "FAKE" in password or password.lower() in {"password", "secret", "example"}:
            return match.group(0)
        state["counts"]["secrets"] += 1
        return match.group(1) + ":FAKE_NOT_A_REAL_SECRET" + match.group(3)

    text = DB_URL.sub(db_replacer, text)
    text = SUPABASE_HOST.sub(lambda _m: bump(state, "secrets", "https://example.supabase.co"), text)
    text = GOOGLE_CLIENT.sub(lambda _m: bump(state, "secrets", "fake-client.example.invalid"), text)

    def stripe_replacer(match):
        if token_is_placeholder(match.group(0)):
            return match.group(0)
        kind = match.group(1)
        state["counts"]["secrets"] += 1
        if kind == "pk":
            return "pk_test_FAKE_NOT_A_REAL"
        if kind == "rk":
            return "rk_test_FAKE_NOT_A_REAL"
        return "sk_test_FAKE_NOT_A_REAL"

    text = STRIPE.sub(stripe_replacer, text)
    text = sub_token(WHSEC, "whsec_FAKE_NOT_A_REAL", "secrets", state, text)
    text = sub_token(JWT, "fake.jwt.not-a-real-token", "secrets", state, text)
    text = sub_token(AWS, "AKIA_FAKE_NOT_REAL", "secrets", state, text)
    text = sub_token(GITHUB, "ghp_FAKE", "secrets", state, text)
    text = sub_token(SLACK, "xoxb-FAKE", "secrets", state, text)
    text = sub_token(SENDGRID, "SG.FAKE", "secrets", state, text)
    text = sub_token(OPENAI, "sk-FAKE", "secrets", state, text)
    text = sub_token(RESEND, "re_FAKE", "secrets", state, text)
    text = sub_token(GOOGLE_API, "AIzaFAKE", "secrets", state, text)
    text = sub_token(SB_KEY, "sb_secret_FAKE", "secrets", state, text)
    text = sanitize_env_lines(text, state, env_file)

    def email_replacer(match):
        email = match.group(0)
        if is_safe_email(email) or is_fileish_email(email):
            return email
        new = assign_email(email, state)
        if new != email:
            state["counts"]["emails"] += 1
        return new

    text = EMAIL.sub(email_replacer, text)

    def phone_replacer(match):
        raw = match.group(0)
        new = assign_phone(raw, state)
        if new != raw:
            state["counts"]["phones"] += 1
        return new

    text = PHONE.sub(phone_replacer, text)

    def ssn_replacer(match):
        if match.group(0) in {"900-00-0000", "000-00-0000"}:
            return match.group(0)
        return bump(state, "ssn", "900-00-0000")

    def ein_replacer(match):
        if match.group(0) == "00-0000000":
            return match.group(0)
        return bump(state, "ein", "00-0000000")

    def card_replacer(match):
        if match.group(0) == "4000-0000-0000-0000":
            return match.group(0)
        return bump(state, "cards", "4000-0000-0000-0000")

    text = SSN.sub(ssn_replacer, text)
    text = EIN.sub(ein_replacer, text)
    text = CARD.sub(card_replacer, text)
    return text


def problems(text):
    found = []
    if PRIVATE_KEY.search(text):
        found.append("private_key")
    for pattern, kind in (
        (STRIPE, "stripe"),
        (WHSEC, "webhook"),
        (JWT, "jwt"),
        (AWS, "aws"),
        (GITHUB, "github"),
        (SLACK, "slack"),
        (SENDGRID, "sendgrid"),
        (OPENAI, "openai"),
        (RESEND, "resend"),
        (GOOGLE_API, "google_api"),
        (SB_KEY, "supabase_key"),
        (SUPABASE_HOST, "supabase_url"),
        (GOOGLE_CLIENT, "google_client"),
    ):
        for match in pattern.finditer(text):
            if not token_is_placeholder(match.group(0)):
                found.append(kind)
                break
    if DB_URL.search(text):
        for match in DB_URL.finditer(text):
            if "FAKE" not in match.group(2) and match.group(2).lower() not in {"password", "secret", "example"}:
                found.append("database_url")
                break
    for match in EMAIL.finditer(text):
        email = match.group(0)
        if not is_safe_email(email) and not is_fileish_email(email):
            found.append("email")
            break
    if re.search(r"1-\+1555", text):
        found.append("phone")
    for match in PHONE.finditer(text):
        if not re.fullmatch(r"\+1555000\d{4}", match.group(0)):
            found.append("phone")
            break
    for match in SSN.finditer(text):
        if match.group(0) not in {"900-00-0000", "000-00-0000"}:
            found.append("ssn")
            break
    for match in EIN.finditer(text):
        if match.group(0) != "00-0000000":
            found.append("ein")
            break
    for match in CARD.finditer(text):
        if match.group(0) != "4000-0000-0000-0000":
            found.append("card")
            break
    return found


def run_self_test():
    assert is_omitted(".env.local")
    assert is_omitted(".env")
    assert is_omitted(".env.development")
    assert is_omitted("certs/app.pem")
    assert is_omitted("12711.png")
    assert is_omitted("exports/old.zip")
    assert not is_omitted(".env.example")
    assert not is_omitted(".env.sample")
    assert not is_omitted("lib/mail.ts")
    assert not is_omitted("public/default-avatar.png")
    assert not is_omitted("app/tax-simulator/page.tsx")
    assert not is_omitted("public/12711.png")

    live = "sk_live_" + ("a" * 24)
    test_key = "sk_test_" + ("b" * 24)
    webhook = "whsec_" + ("c" * 24)
    jwt = "eyJ" + ("a" * 20) + "." + ("b" * 12) + "." + ("c" * 12)
    addr = "person" + "@" + "gmail.com"
    other = "admin" + "@" + "email.com"
    phone = "+1 (415) " + "555-2671"
    pem = "-----BEGIN " + "PRIVATE KEY-----" + "\nABC\n" + "-----END " + "PRIVATE KEY-----"
    supabase = "https://" + ("x" * 4) + ".supabase.co"
    db = "postgres://app:" + "s3cret" + "@localhost:5432/db"
    ssn = "123-45-" + "6789"
    ein = "12-" + "3456789"
    card = "4242-" + "4242-" + "4242-" + "4242"
    combined = "\n".join([
        "STRIPE_SECRET_KEY=" + live,
        "STRIPE_WEBHOOK_SECRET=" + webhook,
        "TOKEN=" + jwt,
        'const from = "' + addr + '";',
        other + " " + other,
        phone,
        pem,
        "NEXT_PUBLIC_SUPABASE_URL=" + supabase,
        "EMAIL_FROM=your_from_email",
        "EMAIL_SERVER_HOST=smtp.gmail.com",
        "minimum_password_length = 6",
        'openai_api_key = "env(OPENAI_API_KEY)"',
        db,
        "SSN " + ssn,
        "EIN " + ein,
        card,
        "hero@2x.png",
        "test.user9@example.com",
        "+15550000099",
        "pk_test_" + ("d" * 20),
        test_key,
    ])
    state = new_state()
    out = sanitize(combined, state)
    assert live not in out
    assert test_key not in out
    assert webhook not in out
    assert jwt not in out
    assert addr not in out
    assert other not in out
    assert phone not in out
    assert "PRIVATE KEY-----" not in out
    assert "s3cret" not in out
    assert ssn not in out
    assert ein not in out
    assert card not in out
    assert "smtp.gmail.com" in out
    assert "minimum_password_length = 6" in out
    assert 'openai_api_key = "env(OPENAI_API_KEY)"' in out
    assert "hero@2x.png" in out
    assert "test.user9@example.com" in out
    assert "+15550000099" in out
    tollfree = "1-" + "888-" + "424-" + "0370"
    tollfree_out = sanitize("Talk to Sales: " + tollfree, new_state())
    assert tollfree not in tollfree_out
    assert "1-+" not in tollfree_out
    assert "+15550000001" in tollfree_out
    assert problems(tollfree_out) == []
    code = "        password = match.group(2)"
    assert sanitize(code, new_state()) == code
    assert "https://example.supabase.co" in out
    assert "sk_test_FAKE_NOT_A_REAL" in out
    assert "pk_test_FAKE_NOT_A_REAL" in out
    assert out.count("test.user1@example.com") >= 1
    assert problems(out) == [], problems(out)
    again = sanitize(out, new_state())
    assert again == out

    placeholder = sanitize("STRIPE_SECRET_KEY=sk_test_xxxxxxx\n", new_state())
    assert "xxxxxxx" not in placeholder
    assert "sk_test_FAKE_NOT_A_REAL" in placeholder
    assert problems(placeholder) == []
    print("self-test ok")


def is_env_file(path):
    name = path.rsplit("/", 1)[-1]
    return name in ENV_EXAMPLE_NAMES or name in {".env", ".envrc", ".dev.vars"} or name.startswith(".env.")


def decode_text(data):
    if b"\0" in data[:8192]:
        return None
    try:
        return data.decode("utf-8"), "utf-8"
    except UnicodeDecodeError:
        return data.decode("latin-1"), "latin-1"


def safe_arcname(path):
    rel = path.replace("\\", "/").lstrip("/")
    if rel.startswith("../") or "/../" in rel or rel == "..":
        raise SystemExit(f"Refusing export: unsafe path {path}")
    return rel


def build_export(repo, partial, file_list):
    with open(file_list, "rb") as handle:
        raw_paths = [item.decode("utf-8") for item in handle.read().split(b"\0") if item]
    existing = []
    for rel in sorted(set(raw_paths)):
        arc = safe_arcname(rel)
        full = os.path.join(repo, arc)
        if os.path.islink(full):
            target = os.path.realpath(full)
            root = os.path.realpath(repo)
            if not (target == root or target.startswith(root + os.sep)):
                continue
        if os.path.isfile(full):
            existing.append(arc)

    omitted = [path for path in existing if is_omitted(path)]
    included = [path for path in existing if not is_omitted(path)]
    state = new_state()
    hits = []
    try:
        with zipfile.ZipFile(partial, "w", compression=zipfile.ZIP_DEFLATED) as archive:
            for rel in included:
                full = os.path.join(repo, rel)
                data = open(full, "rb").read()
                decoded = decode_text(data)
                if decoded is None:
                    payload = data
                else:
                    text, encoding = decoded
                    cleaned = sanitize(text, state, is_env_file(rel))
                    payload = cleaned.encode(encoding)
                    for kind in problems(cleaned):
                        hits.append(f"{rel}: {kind}")
                info = zipfile.ZipInfo(rel)
                info.compress_type = zipfile.ZIP_DEFLATED
                mode = 0o100755 if rel.endswith(".sh") else 0o100644
                info.external_attr = mode << 16
                archive.writestr(info, payload)
            names = set(archive.namelist())
        if names != set(included):
            missing = sorted(set(included) - names)
            raise SystemExit("Refusing export: modules missing from zip: " + ", ".join(missing[:20]))
        if hits:
            print("Refusing export: real-looking data remains after sanitizing.", file=sys.stderr)
            for hit in hits[:50]:
                print(f"  {hit}", file=sys.stderr)
            os.remove(partial)
            sys.exit(1)
        final = partial[:-8] if partial.endswith(".partial") else partial
        os.replace(partial, final)
    except BaseException:
        if partial and os.path.exists(partial):
            os.remove(partial)
        raise

    counts = state["counts"]
    total = sum(counts.values())
    print(
        "Sanitized {total} values "
        "({emails} emails, {phones} phones, {secrets} secrets, {env} env assignments, "
        "{ssn} ssn, {ein} ein, {cards} cards).".format(total=total, **counts)
    )
    print(f"Included {len(included)} files. No project module was dropped.")
    if omitted:
        print(f"Omitted {len(omitted)} non-module paths:")
        for path in omitted:
            print(f"  {path}")
    else:
        print("Omitted 0 non-module paths.")
    tops = ", ".join(sorted({path.split('/')[0] for path in included}))
    print(f"Top-level entries: {tops}")
    print(f"Created: {final}")


if MODE == "self-test":
    run_self_test()
else:
    build_export(REPO_ROOT, PARTIAL, FILE_LIST)
PY
