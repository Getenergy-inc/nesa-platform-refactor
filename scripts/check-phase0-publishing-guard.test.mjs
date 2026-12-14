import test from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, mkdirSync, writeFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { createHash } from "node:crypto";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import {
  collectChangedFiles,
  PROTECTED_BASELINE,
  evaluateGuard,
  findProtectedChanges,
  isProtectedPagePath,
  validateApprovalRecord,
} from "./check-phase0-publishing-guard.mjs";

const FULL_REVISION = "a".repeat(40);

function approvedRecord() {
  return {
    status: "APPROVED",
    evidencePackVersion: "phase0-evidence-2026-11-13-v1",
    recoveryRevision: FULL_REVISION,
    independentSecuritySignOff: {
      reviewer: "Named Independent Reviewer",
      independenceConfirmed: true,
      evidenceReference: "restricted/phase0/security-sign-off.pdf",
      signedAtUtc: "2026-11-13T08:00:00Z",
    },
    writtenPhase0Approval: {
      approver: "Named Management Approver",
      exactMessage: "Phase 0 approved",
      evidenceReference: "restricted/phase0/management-approval.pdf",
      approvedAtUtc: "2026-11-13T08:05:00Z",
    },
  };
}

test("protects governance, judges and NRC page surfaces", () => {
  const protectedPaths = [
    "src/pages/GovernancePage.tsx",
    "src/pages/Judges.tsx",
    "src/pages/judges/JudgePanel.tsx",
    "src/pages/judges-arena/ArenaReview.tsx",
    "src/pages/nrc/NRCMembers.tsx",
    "src/components/governance/StageGate.tsx",
    "src/components/judges/MeetOurJudges.tsx",
    "src/features/iconJudges/IconJudgeGate.tsx",
  ];
  for (const filePath of protectedPaths) {
    assert.equal(isProtectedPagePath(filePath), true, filePath);
  }
  assert.deepEqual(findProtectedChanges(["src/App.tsx", ...protectedPaths]), protectedPaths.sort());
});

test("does not hold unrelated files or bypass the hold with no protected diff", () => {
  const result = evaluateGuard(["src/pages/About.tsx", "docs/phase0/security-findings.md"], null, "missing record");
  assert.deepEqual(result.protectedChanges, []);
  assert.deepEqual(result.errors, []);
});

test("fails closed when a protected diff has no readable approval record", () => {
  const result = evaluateGuard(["src/pages/GovernancePage.tsx"], null, "approval record missing");
  assert.deepEqual(result.errors, ["approval record missing"]);
});

test("accepts only a complete approval record for a protected diff", () => {
  const result = evaluateGuard(["src/pages/judges/JudgePanel.tsx"], approvedRecord());
  assert.deepEqual(result.errors, []);
});

test("keeps a BLOCKED status blocked even when approval-shaped fields are populated", () => {
  const record = approvedRecord();
  record.status = "BLOCKED";
  assert.ok(validateApprovalRecord(record).some((error) => error.includes("APPROVED")));
});

test("requires a named independent reviewer, independence confirmation, evidence and UTC time", () => {
  const record = approvedRecord();
  record.independentSecuritySignOff = {
    reviewer: "TBC",
    independenceConfirmed: false,
    evidenceReference: "PENDING",
    signedAtUtc: "13 November 2026",
  };
  const errors = validateApprovalRecord(record).join("\n");
  assert.match(errors, /reviewer must be named/);
  assert.match(errors, /independence must be explicitly confirmed/);
  assert.match(errors, /sign-off evidence reference/);
  assert.match(errors, /sign-off needs an ISO UTC timestamp/);
});

test("requires the exact written Phase 0 approval message and named approver", () => {
  const record = approvedRecord();
  record.writtenPhase0Approval.approver = "TBC";
  record.writtenPhase0Approval.exactMessage = "Phase 0 approved.";
  const errors = validateApprovalRecord(record).join("\n");
  assert.match(errors, /management approver must be named/);
  assert.match(errors, /must be exactly "Phase 0 approved"/);
});

test("requires the written approval evidence reference and UTC timestamp", () => {
  const record = approvedRecord();
  record.writtenPhase0Approval.evidenceReference = "";
  record.writtenPhase0Approval.approvedAtUtc = "2026-11-13T08:05:00+01:00";
  const errors = validateApprovalRecord(record).join("\n");
  assert.match(errors, /written Phase 0 approval evidence reference/);
  assert.match(errors, /approval needs an ISO UTC timestamp/);
});

test("requires a reviewed evidence-pack version and exact full recovery revision", () => {
  const record = approvedRecord();
  record.evidencePackVersion = "TBC";
  record.recoveryRevision = "main";
  const errors = validateApprovalRecord(record).join("\n");
  assert.match(errors, /evidence-pack version/);
  assert.match(errors, /full 40- or 64-character Git commit hash/);
});

function sourceFixture(t) {
  const cwd = mkdtempSync(path.join(tmpdir(), "phase0-guard-"));
  t.after(() => rmSync(cwd, { recursive: true, force: true }));
  mkdirSync(path.join(cwd, "src/pages"), { recursive: true });
  mkdirSync(path.join(cwd, "docs/phase0"), { recursive: true });
  const file = "src/pages/GovernancePage.tsx";
  writeFileSync(path.join(cwd, file), "existing protected content");
  writeFileSync(path.join(cwd, PROTECTED_BASELINE), JSON.stringify({
    version: 1,
    files: { [file]: createHash("sha256").update("existing protected content").digest("hex") },
  }));
  return { cwd, file };
}

test("source export with no Git history passes only when protected fingerprints match", (t) => {
  const { cwd } = sourceFixture(t);
  writeFileSync(path.join(cwd, "src/pages/About.tsx"), "unrelated change");
  assert.deepEqual(collectChangedFiles(cwd), []);
});

test("prebuild CLI in a source export allows unchanged pages and blocks changed protected pages", (t) => {
  const { cwd, file } = sourceFixture(t);
  const script = fileURLToPath(new URL("./check-phase0-publishing-guard.mjs", import.meta.url));
  const run = () => spawnSync(process.execPath, [script], { cwd, encoding: "utf8" });
  const unchanged = run();
  assert.equal(unchanged.status, 0, unchanged.stderr);
  assert.match(unchanged.stderr, /checking pinned protected-page fingerprints/);
  writeFileSync(path.join(cwd, file), "unapproved protected change");
  const changed = run();
  assert.equal(changed.status, 1);
  assert.match(changed.stderr, /BLOCKED protected governance\/judges page changes/);
});

test("unborn repository uses the snapshot rather than an invalid HEAD", (t) => {
  const { cwd, file } = sourceFixture(t);
  const unbornGit = (_command, args) => args[0] === "symbolic-ref"
    ? { status: 0, stdout: "main\n", stderr: "" }
    : { status: 128, stdout: "", stderr: "fatal: Needed a single revision" };
  assert.deepEqual(collectChangedFiles(cwd, null, unbornGit), []);
  writeFileSync(path.join(cwd, file), "changed protected content");
  assert.deepEqual(collectChangedFiles(cwd, null, unbornGit), [file]);
  assert.ok(evaluateGuard(collectChangedFiles(cwd, null, unbornGit), null).errors.length > 0);
});

test("snapshot detects protected additions, modifications and deletions", (t) => {
  const { cwd, file } = sourceFixture(t);
  writeFileSync(path.join(cwd, file), "changed content");
  writeFileSync(path.join(cwd, "src/pages/Judges.tsx"), "new protected file");
  assert.deepEqual(collectChangedFiles(cwd), [file, "src/pages/Judges.tsx"]);
  rmSync(path.join(cwd, file));
  assert.deepEqual(collectChangedFiles(cwd), [file, "src/pages/Judges.tsx"]);
});

test("missing or malformed snapshots fail closed without Git history", (t) => {
  const { cwd } = sourceFixture(t);
  writeFileSync(path.join(cwd, PROTECTED_BASELINE), '{"version":1,"files":{}}');
  assert.throws(() => collectChangedFiles(cwd), /Invalid protected-page snapshot/);
  rmSync(path.join(cwd, PROTECTED_BASELINE));
  assert.throws(() => collectChangedFiles(cwd), /ENOENT/);
});

test("an explicitly requested invalid Git base still fails closed", (t) => {
  const { cwd } = sourceFixture(t);
  assert.throws(() => collectChangedFiles(cwd, "missing-revision"), /Cannot establish changed files/);
});

test("single-commit checkout detects committed protected changes using the snapshot", (t) => {
  const { cwd, file } = sourceFixture(t);
  writeFileSync(path.join(cwd, file), "committed protected change");
  const singleCommitGit = (_command, args) => {
    if (args[0] === "symbolic-ref") return { status: 0, stdout: "main\n", stderr: "" };
    if (args[0] === "rev-parse" && ["HEAD^{commit}", "main^{commit}", "origin/main^{commit}"].includes(args[2])) {
      return { status: 0, stdout: `${FULL_REVISION}\n`, stderr: "" };
    }
    return { status: 128, stdout: "", stderr: "fatal: Needed a single revision" };
  };
  assert.deepEqual(collectChangedFiles(cwd, null, singleCommitGit), [file]);
});

test("available Git history still checks committed, staged, unstaged and untracked paths", () => {
  const git = (_command, args) => {
    if (args[0] === "symbolic-ref") return { status: 0, stdout: "main\n", stderr: "" };
    if (args[0] === "rev-parse") return { status: 0, stdout: `${FULL_REVISION}\n`, stderr: "" };
    const file = args[0] === "ls-files" ? "src/pages/nrc/New.tsx"
      : args.includes("--cached") ? "src/pages/Judges.tsx"
      : args.includes("HEAD^...HEAD") ? "src/pages/GovernancePage.tsx"
      : "src/pages/About.tsx";
    return { status: 0, stdout: `${file}\0`, stderr: "" };
  };
  assert.deepEqual(collectChangedFiles("unused", null, git), [
    "src/pages/About.tsx", "src/pages/GovernancePage.tsx", "src/pages/Judges.tsx", "src/pages/nrc/New.tsx",
  ]);
});
