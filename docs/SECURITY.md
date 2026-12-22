# Security notes

VP has no backend. Source files are processed in the current browser tab and are not transmitted by the application. Password inputs are not logged, persisted or sent to a service. The protect/unlock operations are blocked because the included PDF engine does not implement standard PDF encryption/decryption. Never interpret the presence of a password field as proof that the resulting file is encrypted.

The app cannot guarantee secure erasure of browser memory. Resetting a workflow drops application references, but browser/runtime memory reclamation is controlled by the browser. Generated download URLs are revoked shortly after download is initiated.
