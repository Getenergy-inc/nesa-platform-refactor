# Legacy-term report to rerun

- Source of terms is `PROHIBITED_TERMS` in `src/config/programme.ts`.
- The checker scans text in `src`, `public` and both possible locale layouts. It skips compiled/minified and obfuscated files. It recognizes the approved negative statements and specific path/term exceptions documented in the script.
- The original [static legacy audit](../audit/legacy-terms.md) is retained as historical evidence. New results are pending isolated execution. Older sponsorship packages, historical configs, protected source and untranslated content can still generate findings.
- A changed filename or newly approved exception requires review. Do not allow-list a public source merely to obtain a passing result.
