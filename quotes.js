// Practice bank. Text is base64 so you do not spoil the answers by looking. UTF-8, plain A-Z letters only.
globalThis.QUOTE_BANK = [
 {
  "id": "morse-007",
  "use": "morse",
  "letters": 23,
  "b64": "RXZlbiBnaWFudHMgc3R1YiB0aGVpciB0b2VzLg=="
 },
 {
  "id": "checker-027",
  "use": "checker",
  "letters": 48,
  "b64": "VGhlIGNvZGUgY29tcGlsZWQgYXQgbWlkbmlnaHQgYW5kIG5vYm9keSBkYXJlZCB0byB0b3VjaCBpdC4="
 },
 {
  "id": "xeno-030",
  "use": "xeno",
  "letters": 54,
  "b64": "VW4gbWFwYSB2aWVqbyBzaXJ2ZSBwb2NvIGN1YW5kbyBsYXMgY2FsbGVzIGhhbiBjYW1iaWFkbyBkZSBub21icmUu",
  "translation_b64": "QW4gb2xkIG1hcCBpcyBvZiBsaXR0bGUgdXNlIHdoZW4gdGhlIHN0cmVldHMgaGF2ZSBjaGFuZ2VkIG5hbWVzLg=="
 },
 {
  "id": "aristo-052",
  "use": "aristo",
  "letters": 69,
  "b64": "VGhlIHRvcnRvaXNlIGRpZCBub3Qgd2luIHRoZSByYWNlIGJ5IGJlaW5nIHNsb3csIGJ1dCBieSBkZWNsaW5pbmcgdG8gc3RvcCBmb3IgYXBwbGF1c2Uu"
 },
 {
  "id": "morse-016",
  "use": "morse",
  "letters": 27,
  "b64": "Qm9sZCBndWVzc2VzIG5lZWQgY2FyZWZ1bCB0ZXN0cy4="
 },
 {
  "id": "aristo-099",
  "use": "aristo",
  "letters": 74,
  "b64": "Q291cmFnZSBvZnRlbiBsb29rcyBsaWtlIGEgcXVpY2sgZGVjaXNpb24sIGJ1dCBpdCB3YXMgdXN1YWxseSByZWhlYXJzZWQgZm9yIHNldmVyYWwgeWVhcnMu"
 },
 {
  "id": "aristo-001",
  "use": "aristo",
  "letters": 64,
  "b64": "QSBsb2NrZWQgZG9vciB0ZWFjaGVzIHBhdGllbmNlIG9ubHkgdG8gdGhlIHBlcnNvbiB3aG8gaGFzIGFscmVhZHkgbG9zdCB0aGUga2V5Lg=="
 },
 {
  "id": "aristo-069",
  "use": "aristo",
  "letters": 69,
  "b64": "V2hhdCB3ZSBjYWxsIGluc3RpbmN0IGlzIG9mdGVuIGp1c3QgaG9tZXdvcmsgZG9uZSBzbyBsb25nIGFnbyB0aGF0IHdlIGZvcmdvdCBkb2luZyBpdC4="
 },
 {
  "id": "aristo-041",
  "use": "aristo",
  "letters": 73,
  "b64": "VGhlIGNvbWV0IHNwZW5kcyBjZW50dXJpZXMgaW4gdGhlIGRhcmsgZm9yIGEgZmV3IGJyaWdodCB3ZWVrcywgYW5kIGl0IG5ldmVyIG9uY2UgY29tcGxhaW5zLg=="
 },
 {
  "id": "aristo-005",
  "use": "aristo",
  "letters": 71,
  "b64": "Tm9ib2R5IHJlbWVtYmVycyB0aGUgYnJpZGdlIHRoYXQgaGVsZCwgeWV0IGV2ZXJ5b25lIGtub3dzIHRoZSBuYW1lIG9mIHRoZSBvbmUgdGhhdCBmZWxsLg=="
 },
 {
  "id": "aristo-084",
  "use": "aristo",
  "letters": 67,
  "b64": "Tm90aGluZyBleHBvc2VzIGEgd2VhayBkZXNpZ24gZmFzdGVyIHRoYW4gYSBib3JlZCB0ZWVuYWdlciB3aXRoIGEgZnJlZSBhZnRlcm5vb24u"
 },
 {
  "id": "aristo-083",
  "use": "aristo",
  "letters": 72,
  "b64": "R29vZCBsdWNrIGNoYXJtcyB3b3JrIGJlc3QgaW4gdGhlIHBvY2tldHMgb2YgdGhvc2Ugd2hvIGFsc28gcmVhZCB0aGUgaW5zdHJ1Y3Rpb24gbWFudWFsLg=="
 },
 {
  "id": "checker-013",
  "use": "checker",
  "letters": 49,
  "b64": "VGh1bmRlciBnZXRzIHRoZSBhdHRlbnRpb24gd2hpbGUgdGhlIHJhaW4gZG9lcyBhbGwgdGhlIHdvcmsu"
 },
 {
  "id": "xeno-037",
  "use": "xeno",
  "letters": 54,
  "b64": "VW5hIG1lbnRpcmEgY29ycmUgcmFwaWRvLCBwZXJvIHNpZW1wcmUgb2x2aWRhIGF0YXJzZSBsb3MgemFwYXRvcy4=",
  "translation_b64": "QSBsaWUgcnVucyBmYXN0LCBidXQgaXQgYWx3YXlzIGZvcmdldHMgdG8gdGllIGl0cyBzaG9lcy4="
 },
 {
  "id": "aristo-054",
  "use": "aristo",
  "letters": 72,
  "b64": "QSBjaGVzcyBwbGF5ZXIgZmVhcnMgdGhlIHF1aWV0IG1vdmUgZmFyIG1vcmUgdGhhbiB0aGUgcXVlZW4gdGh1bmRlcmluZyBhY3Jvc3MgdGhlIGJvYXJkLg=="
 },
 {
  "id": "aristo-017",
  "use": "aristo",
  "letters": 71,
  "b64": "QmV3YXJlIG9mIGFueSBtYWNoaW5lIHRoYXQgd29ya3Mgb24gdGhlIGZpcnN0IHRyeSwgZm9yIGl0IGlzIHNhdmluZyBpdHMgdHJvdWJsZSBmb3IgbGF0ZXIu"
 },
 {
  "id": "aristo-009",
  "use": "aristo",
  "letters": 66,
  "b64": "Q3VyaW9zaXR5IGlzIGEgZG9nIHRoYXQgbmV2ZXIgcXVpdGUgbGVhcm5zIHdoaWNoIHJhYmJpdCBob2xlcyBhcmUgd29ydGggZGlnZ2luZy4="
 },
 {
  "id": "morse-019",
  "use": "morse",
  "letters": 25,
  "b64": "QSBjYWxtIGNhcHRhaW4gYm9yZXMgdGhlIHN0b3JtLg=="
 },
 {
  "id": "xeno-021",
  "use": "xeno",
  "letters": 52,
  "b64": "UGFyYSBoYWNlciBwYW4gaGFjZW4gZmFsdGEgaGFyaW5hLCBhZ3VhLCBjYWxvciB5IG11Y2hhIHBhY2llbmNpYS4=",
  "translation_b64": "VG8gbWFrZSBicmVhZCB5b3UgbmVlZCBmbG91ciwgd2F0ZXIsIGhlYXQgYW5kIGEgbG90IG9mIHBhdGllbmNlLg=="
 },
 {
  "id": "morse-010",
  "use": "morse",
  "letters": 28,
  "b64": "U2ltcGxlIHRvb2xzIHJhcmVseSBuZWVkIHVwZGF0ZXMu"
 },
 {
  "id": "checker-007",
  "use": "checker",
  "letters": 42,
  "b64": "RXZlcnkgYmxhbmsgcGFnZSBpcyBhIGRhcmUgd3JpdHRlbiBpbiBpbnZpc2libGUgaW5rLg=="
 },
 {
  "id": "aristo-062",
  "use": "aristo",
  "letters": 70,
  "b64": "QSBqb2tlIGV4cGxhaW5lZCBpcyBhIGZyb2cgZGlzc2VjdGVkLCBleGNlcHQgdGhhdCB0aGUgZnJvZyBoYWQgYSBjaGFuY2Ugb2YgYmVpbmcgdXNlZnVsLg=="
 },
 {
  "id": "aristo-063",
  "use": "aristo",
  "letters": 76,
  "b64": "VGhlIHBlcnNvbiB3aG8gY2FycmllcyB0aGUgbGFudGVybiBzZWVzIHRoZSBwYXRoIGxlYXN0IGNsZWFybHksIGZvciB0aGUgZ2xhcmUgaXMgdGhlaXJzIGFsb25lLg=="
 },
 {
  "id": "aristo-085",
  "use": "aristo",
  "letters": 68,
  "b64": "VGhlIG9yYW5nZSB0cmVlIGRvZXMgbm90IGVudnkgdGhlIG9haywgdGhvdWdoIGJvdGggaGF2ZSBvcGluaW9ucyBhYm91dCB0aGUgZ2FyZGVuZXIu"
 },
 {
  "id": "xeno-019",
  "use": "xeno",
  "letters": 61,
  "b64": "VW5hIHByZWd1bnRhIHNpbmNlcmEgdmFsZSBtYXMgcXVlIGRpZXogcmVzcHVlc3RhcyBhcHJlbmRpZGFzIGRlIG1lbW9yaWEu",
  "translation_b64": "QSBzaW5jZXJlIHF1ZXN0aW9uIGlzIHdvcnRoIG1vcmUgdGhhbiB0ZW4gbWVtb3JpemVkIGFuc3dlcnMu"
 },
 {
  "id": "aristo-015",
  "use": "aristo",
  "letters": 67,
  "b64": "TW9zdCBhcmd1bWVudHMgZW5kIHdoZW4gc29tZWJvZHkgZ2V0cyBodW5ncnksIHdoaWNoIGlzIGEgZmluZSByZWFzb24gdG8gc2VydmUgc291cC4="
 },
 {
  "id": "aristo-094",
  "use": "aristo",
  "letters": 75,
  "b64": "VGhlIGRlc2VydCBpcyBuZXZlciBlbXB0eSwgaXQgc2ltcGx5IHdhaXRzIHRvIGludHJvZHVjZSBpdHNlbGYgdW50aWwgYWZ0ZXIgdGhlIHN1biBnb2VzIGRvd24u"
 },
 {
  "id": "xeno-034",
  "use": "xeno",
  "letters": 49,
  "b64": "TGEgcGFjaWVuY2lhIGVzIHVuIGZ1ZWdvIGxlbnRvIHF1ZSBjb2NpbmEgbGFzIG1lam9yZXMgaWRlYXMu",
  "translation_b64": "UGF0aWVuY2UgaXMgYSBzbG93IGZpcmUgdGhhdCBjb29rcyB0aGUgYmVzdCBpZGVhcy4="
 },
 {
  "id": "xeno-022",
  "use": "xeno",
  "letters": 50,
  "b64": "RWwgbWFyIGRldnVlbHZlIGxhcyBib3RlbGxhcywgcGVybyBudW5jYSBjb250ZXN0YSBsYXMgY2FydGFzLg==",
  "translation_b64": "VGhlIHNlYSByZXR1cm5zIHRoZSBib3R0bGVzLCBidXQgaXQgbmV2ZXIgYW5zd2VycyB0aGUgbGV0dGVycy4="
 },
 {
  "id": "checker-004",
  "use": "checker",
  "letters": 51,
  "b64": "Tm8gY2FuZGxlIGV2ZXIgbG9zdCBpdHMgZmxhbWUgYnkgaGVscGluZyBhbm90aGVyIGJlZ2luIHRvIGJ1cm4u"
 },
 {
  "id": "aristo-058",
  "use": "aristo",
  "letters": 70,
  "b64": "VGhlIHJpdmVyIHdvbiBpdHMgYXJndW1lbnQgd2l0aCB0aGUgbW91bnRhaW4gYnkgcmVwZWF0aW5nIGl0c2VsZiBmb3IgYSBtaWxsaW9uIHllYXJzLg=="
 },
 {
  "id": "xeno-040",
  "use": "xeno",
  "letters": 56,
  "b64": "TGFzIG1lam9yZXMgY29udmVyc2FjaW9uZXMgZW1waWV6YW4gY3VhbmRvIHNlIGFwYWdhIGVsIHRlbGV2aXNvci4=",
  "translation_b64": "VGhlIGJlc3QgY29udmVyc2F0aW9ucyBiZWdpbiB3aGVuIHRoZSB0ZWxldmlzaW9uIGlzIHR1cm5lZCBvZmYu"
 },
 {
  "id": "checker-014",
  "use": "checker",
  "letters": 41,
  "b64": "S2VlcCB5b3VyIHByb21pc2VzIHNtYWxsIGVub3VnaCB0byBmaXQgaW4gYSBwb2NrZXQu"
 },
 {
  "id": "checker-028",
  "use": "checker",
  "letters": 49,
  "b64": "QSB6ZWJyYSBkb2VzIG5vdCBhcG9sb2dpemUgZm9yIGJlaW5nIHRoZSB3cm9uZyBraW5kIG9mIGhvcnNlLg=="
 },
 {
  "id": "xeno-036",
  "use": "xeno",
  "letters": 58,
  "b64": "TmFkaWUgbmFjZSBzYWJpZW5kbyBuYWRhciwgcGVybyB0b2RvcyBzYWJlbW9zIGN1YW5kbyBlbCBhZ3VhIGVzdGEgZnJpYS4=",
  "translation_b64": "Tm9ib2R5IGlzIGJvcm4ga25vd2luZyBob3cgdG8gc3dpbSwgYnV0IHdlIGFsbCBrbm93IHdoZW4gdGhlIHdhdGVyIGlzIGNvbGQu"
 },
 {
  "id": "morse-015",
  "use": "morse",
  "letters": 26,
  "b64": "RXZlcnkgZm9zc2lsIHdhcyBvbmNlIGluIGEgaHVycnku"
 },
 {
  "id": "xeno-038",
  "use": "xeno",
  "letters": 55,
  "b64": "RWwgZnV0dXJvIGVzIHVuYSBjYXJ0YSBxdWUgZXNjcmliaW1vcyBjb24gbGEgbWFubyBxdWUgdGVuZW1vcyBsaWJyZS4=",
  "translation_b64": "VGhlIGZ1dHVyZSBpcyBhIGxldHRlciB0aGF0IHdlIHdyaXRlIHdpdGggdGhlIGhhbmQgd2UgaGF2ZSBmcmVlLg=="
 },
 {
  "id": "aristo-019",
  "use": "aristo",
  "letters": 61,
  "b64": "QW4gZXhwZXJ0IGlzIHNvbWVvbmUgd2hvIGhhcyBydW4gb3V0IG9mIG5ldyB3YXlzIHRvIG1ha2UgdGhlIHNhbWUgb2xkIG1pc3Rha2Uu"
 },
 {
  "id": "aristo-034",
  "use": "aristo",
  "letters": 70,
  "b64": "THVjayB2aXNpdHMgZXZlcnlvbmUgZXZlbnR1YWxseSwgYnV0IGl0IHByZWZlcnMgYSBob3VzZSB3aGVyZSB0aGUgbGlnaHRzIGFyZSBzdGlsbCBvbi4="
 },
 {
  "id": "xeno-039",
  "use": "xeno",
  "letters": 55,
  "b64": "Q3VhbmRvIGVsIGNhbWlubyBwYXJlY2UgbXV5IGxhcmdvLCBtaXJhIHRvZG8gbG8gcXVlIGhhcyBkZWphZG8gYXRyYXMu",
  "translation_b64": "V2hlbiB0aGUgcm9hZCBzZWVtcyB2ZXJ5IGxvbmcsIGxvb2sgYXQgZXZlcnl0aGluZyB5b3UgaGF2ZSBsZWZ0IGJlaGluZC4="
 },
 {
  "id": "aristo-065",
  "use": "aristo",
  "letters": 69,
  "b64": "SG9wZSBpcyBhIGZpbmUgYnJlYWtmYXN0LCBhIHF1ZXN0aW9uYWJsZSBsdW5jaCwgYW5kIG5vIGtpbmQgb2Ygc3VwcGVyIGZvciBncm93biBwZW9wbGUu"
 },
 {
  "id": "aristo-073",
  "use": "aristo",
  "letters": 72,
  "b64": "VGhlIHNwaWRlciByZWJ1aWxkcyBlYWNoIGV2ZW5pbmcgd2l0aG91dCBvbmNlIHdyaXRpbmcgYSBwb2VtIGFib3V0IGl0cyBvd24gcmVzaWxpZW5jZS4="
 },
 {
  "id": "checker-001",
  "use": "checker",
  "letters": 51,
  "b64": "QSBib3Jyb3dlZCBsYWRkZXIgc3RpbGwgcmVhY2hlcyB0aGUgc2FtZSB3aW5kb3cgYXMgb25lIHlvdSBvd24u"
 },
 {
  "id": "morse-030",
  "use": "morse",
  "letters": 30,
  "b64": "QmVnaW4gd2l0aCB0aGUgcGllY2UgdGhhdCBzY2FyZXMgeW91Lg=="
 },
 {
  "id": "aristo-032",
  "use": "aristo",
  "letters": 67,
  "b64": "U21hbGwgbGVha3MgYXJlIG1vcmUgaG9uZXN0IHRoYW4gYmlnIGZsb29kcywgc2luY2UgdGhleSBhdCBsZWFzdCBnaXZlIHlvdSBhIHdhcm5pbmcu"
 },
 {
  "id": "aristo-035",
  "use": "aristo",
  "letters": 73,
  "b64": "WW91IHdpbGwga25vdyB0aGUgam9iIGlzIGZpbmlzaGVkIHdoZW4gbm9ib2R5IGNhbiB0aGluayBvZiBhbnl0aGluZyBjbGV2ZXIgdG8gc2F5IGFib3V0IGl0Lg=="
 },
 {
  "id": "morse-002",
  "use": "morse",
  "letters": 26,
  "b64": "U2xvdyByaXZlcnMgc3RpbGwgcmVhY2ggdGhlIHNlYS4="
 },
 {
  "id": "xeno-003",
  "use": "xeno",
  "letters": 57,
  "b64": "VW5hIGNhc2EgbGxlbmEgZGUgbGlicm9zIG51bmNhIGVzdGEgdmFjaWEsIGF1bnF1ZSBubyB2aXZhIG5hZGllIGVuIGVsbGEu",
  "translation_b64": "QSBob3VzZSBmdWxsIG9mIGJvb2tzIGlzIG5ldmVyIGVtcHR5LCBldmVuIGlmIG5vIG9uZSBsaXZlcyBpbiBpdC4="
 },
 {
  "id": "checker-024",
  "use": "checker",
  "letters": 46,
  "b64": "Rml4IHRoZSBoaW5nZSB0b2RheSBvciByZXBsYWNlIHRoZSBlbnRpcmUgZG9vciBieSB3aW50ZXIu"
 },
 {
  "id": "aristo-044",
  "use": "aristo",
  "letters": 68,
  "b64": "VGhlIGxvdWRlc3Qgd2hlZWwgZ2V0cyB0aGUgZ3JlYXNlLCBidXQgdGhlIHF1aWV0IG9uZSBnZXRzIHRvIGtlZXAgYWxsIG9mIGl0cyBiZWFyaW5ncy4="
 },
 {
  "id": "aristo-039",
  "use": "aristo",
  "letters": 76,
  "b64": "U25vdyBtYWtlcyBldmVyeSBuZWlnaGJvcmhvb2QgbG9vayBlcXVhbGx5IHJpY2ggdW50aWwgdGhlIGZpcnN0IG1vcm5pbmcgc29tZWJvZHkgc2hvdmVscy4="
 },
 {
  "id": "aristo-092",
  "use": "aristo",
  "letters": 70,
  "b64": "RXZlcnkgaW52ZW50aW9uIGJlZ2lucyBhcyBhbiBpbmNvbnZlbmllbmNlIHRoYXQgaGFwcGVuZWQgdG8gYW5ub3kgdGhlIHJpZ2h0IHBlcnNvbi4="
 },
 {
  "id": "aristo-048",
  "use": "aristo",
  "letters": 68,
  "b64": "R3JlYXQgdGVhbXMgYXJlIGJ1aWx0IHRoZSB3YXkgY2FtcGZpcmVzIGFyZSwgd2l0aCBzbWFsbCBzdGlja3MgZmlyc3QgYW5kIGEgbG90IG9mIGFpci4="
 },
 {
  "id": "xeno-018",
  "use": "xeno",
  "letters": 59,
  "b64": "TGFzIGVzdHJlbGxhcyBubyBicmlsbGFuIHBhcmEgbm9zb3Ryb3MsIHBlcm8gcG9kZW1vcyBhcHJvdmVjaGFyIGxhIGx1ei4=",
  "translation_b64": "VGhlIHN0YXJzIGRvIG5vdCBzaGluZSBmb3IgdXMsIGJ1dCB3ZSBjYW4gbWFrZSB1c2Ugb2YgdGhlIGxpZ2h0Lg=="
 },
 {
  "id": "morse-006",
  "use": "morse",
  "letters": 23,
  "b64": "RHJ5IHNvY2tzIGFyZSB3b3J0aCBhIGRldG91ci4="
 },
 {
  "id": "checker-018",
  "use": "checker",
  "letters": 48,
  "b64": "VGhlIG1hcCB3YXMgcmlnaHQgYW5kIHdlIHdlcmUgc2ltcGx5IGhvbGRpbmcgaXQgdXBzaWRlIGRvd24u"
 },
 {
  "id": "morse-022",
  "use": "morse",
  "letters": 27,
  "b64": "TWVhc3VyZSB0aGUgZG9vciBiZWZvcmUgdGhlIHNvZmEu"
 },
 {
  "id": "morse-012",
  "use": "morse",
  "letters": 26,
  "b64": "QnV5IHRoZSBnb29kIHRhcGUgdGhlIGZpcnN0IHRpbWUu"
 },
 {
  "id": "xeno-020",
  "use": "xeno",
  "letters": 60,
  "b64": "RWwgYXJib2wgbWFzIGFsdG8gZGVsIGJvc3F1ZSB0YW1iaWVuIGZ1ZSB1bmEgc2VtaWxsYSBwZXJkaWRhIGVuIGVsIHZpZW50by4=",
  "translation_b64": "VGhlIHRhbGxlc3QgdHJlZSBpbiB0aGUgZm9yZXN0IHdhcyBhbHNvIGEgc2VlZCBsb3N0IGluIHRoZSB3aW5kLg=="
 },
 {
  "id": "aristo-014",
  "use": "aristo",
  "letters": 63,
  "b64": "QSBtZWFzdXJlbWVudCB3aXRob3V0IGFuIGVycm9yIGJhciBpcyBqdXN0IGEgcnVtb3Igd2VhcmluZyBhIGxhYm9yYXRvcnkgY29hdC4="
 },
 {
  "id": "aristo-029",
  "use": "aristo",
  "letters": 68,
  "b64": "RHVzdCBpcyB0aGUgb25seSB2aXNpdG9yIHRoYXQgYXJyaXZlcyB3aXRob3V0IGNhbGxpbmcgYW5kIGxlYXZlcyBvbmx5IHdoZW4gY2hhc2VkLg=="
 },
 {
  "id": "xeno-017",
  "use": "xeno",
  "letters": 48,
  "b64": "UXVpZW4gdGllbmUgdW4gcGVycm8geSB1bmEgdmVudGFuYSBudW5jYSBwYXNhIGxhIHRhcmRlIHNvbG8u",
  "translation_b64": "V2hvZXZlciBoYXMgYSBkb2cgYW5kIGEgd2luZG93IG5ldmVyIHNwZW5kcyB0aGUgYWZ0ZXJub29uIGFsb25lLg=="
 },
 {
  "id": "aristo-086",
  "use": "aristo",
  "letters": 69,
  "b64": "WW91IGNhbm5vdCB1bnJpbmcgYSBiZWxsLCBidXQgeW91IG1heSBjZXJ0YWlubHkgc3RvcCBoYW5kaW5nIG91dCBoYW1tZXJzIHRvIHRoZSBjcm93ZC4="
 },
 {
  "id": "morse-025",
  "use": "morse",
  "letters": 28,
  "b64": "VGhlIHF1aXogd2FzIGtpbmRlciB0aGFuIGV4cGVjdGVkLg=="
 },
 {
  "id": "aristo-066",
  "use": "aristo",
  "letters": 72,
  "b64": "RXZlbiB0aGUgdGFsbGVzdCBjcmFuZSBiZWdpbnMgdGhlIG1vcm5pbmcgYnkgY2hlY2tpbmcgdGhhdCBpdHMgZmVldCBhcmUgb24gc29saWQgZ3JvdW5kLg=="
 },
 {
  "id": "xeno-014",
  "use": "xeno",
  "letters": 57,
  "b64": "TGEgdmVyZGFkIGxsZWdhIHRhcmRlIGEgbGEgZmllc3RhLCBwZXJvIHNpZW1wcmUgc2UgcXVlZGEgaGFzdGEgZWwgZmluYWwu",
  "translation_b64": "VGhlIHRydXRoIGFycml2ZXMgbGF0ZSB0byB0aGUgcGFydHksIGJ1dCBpdCBhbHdheXMgc3RheXMgdW50aWwgdGhlIGVuZC4="
 },
 {
  "id": "aristo-022",
  "use": "aristo",
  "letters": 65,
  "b64": "RG8gbm90IGp1ZGdlIGEgZ2FyZGVuIGluIHdpbnRlciBvciBhIG11c2ljaWFuIGluIHRoZSBmaXJzdCB3ZWVrIG9mIHZpb2xpbiBsZXNzb25zLg=="
 },
 {
  "id": "aristo-097",
  "use": "aristo",
  "letters": 69,
  "b64": "VGhlIGJha2VyIHdha2VzIGF0IHRocmVlIHNvIHRoYXQgdGhlIHJlc3Qgb2YgdGhlIHZpbGxhZ2UgbWF5IGJlbGlldmUgaW4gZWFzeSBtb3JuaW5ncy4="
 },
 {
  "id": "aristo-095",
  "use": "aristo",
  "letters": 67,
  "b64": "QSBkdWxsIGtuaWZlIGlzIG1vcmUgZGFuZ2Vyb3VzIHRoYW4gYSBzaGFycCBvbmUsIGFuZCB0aGUgc2FtZSBpcyB0cnVlIG9mIGEgZHVsbCBleGN1c2Uu"
 },
 {
  "id": "aristo-047",
  "use": "aristo",
  "letters": 62,
  "b64": "VGhlIHRyb3VibGUgd2l0aCBhIHBlcmZlY3QgZXhjdXNlIGlzIHRoYXQgeW91IHdpbGwgYmUgdGVtcHRlZCB0byB1c2UgaXQgdHdpY2Uu"
 },
 {
  "id": "morse-024",
  "use": "morse",
  "letters": 24,
  "b64": "TG9vc2Ugc2NyZXdzIHRyYXZlbCBpbiBwYWlycy4="
 },
 {
  "id": "xeno-004",
  "use": "xeno",
  "letters": 55,
  "b64": "RWwgdGllbXBvIG5vIGN1cmEgdG9kYXMgbGFzIGhlcmlkYXMsIHBlcm8gbm9zIGRhIGFsZ28gbWVqb3IgcXVlIGhhY2VyLg==",
  "translation_b64": "VGltZSBkb2VzIG5vdCBoZWFsIGFsbCB3b3VuZHMsIGJ1dCBpdCBnaXZlcyB1cyBzb21ldGhpbmcgYmV0dGVyIHRvIGRvLg=="
 },
 {
  "id": "xeno-024",
  "use": "xeno",
  "letters": 54,
  "b64": "TGEgc3VlcnRlIHZpc2l0YSBhIHF1aWVuIGRlamEgbGEgcHVlcnRhIGFiaWVydGEgeSBlbCBjYWZlIGNhbGllbnRlLg==",
  "translation_b64": "THVjayB2aXNpdHMgd2hvZXZlciBsZWF2ZXMgdGhlIGRvb3Igb3BlbiBhbmQgdGhlIGNvZmZlZSBob3Qu"
 },
 {
  "id": "aristo-049",
  "use": "aristo",
  "letters": 66,
  "b64": "QW4gdW1icmVsbGEgbGVmdCBhdCBob21lIGhhcyBjYXVzZWQgbW9yZSByYWluIHRoYW4gYWxsIHRoZSBjbG91ZHMgaW4gdGhlIHByb3ZpbmNlLg=="
 },
 {
  "id": "aristo-033",
  "use": "aristo",
  "letters": 73,
  "b64": "TXkgZ3JhbmRmYXRoZXIgZml4ZWQgcmFkaW9zIGJ5IGxpc3RlbmluZyB0byB0aGVtIGNvbXBsYWluIHVudGlsIHRoZXkgcmFuIG91dCBvZiBleGN1c2VzLg=="
 },
 {
  "id": "checker-029",
  "use": "checker",
  "letters": 46,
  "b64": "TGlzdGVuIHRvIHRoZSBlbmdpbmUgYW5kIGl0IHdpbGwgY29uZmVzcyBiZWZvcmUgaXQgcXVpdHMu"
 },
 {
  "id": "checker-015",
  "use": "checker",
  "letters": 47,
  "b64": "VGhlIG9sZCBicmlkZ2UgaHVtcyB3aGVuZXZlciBhIGhlYXZ5IHRydWNrIHBhc3NlcyBvdmVyIGl0Lg=="
 },
 {
  "id": "xeno-035",
  "use": "xeno",
  "letters": 57,
  "b64": "RWwgdmllbnRvIG11ZXZlIGxhcyBob2phcywgcGVybyBsYXMgcmFpY2VzIGRlY2lkZW4gc2kgZWwgYXJib2wgc2UgcXVlZGEu",
  "translation_b64": "VGhlIHdpbmQgbW92ZXMgdGhlIGxlYXZlcywgYnV0IHRoZSByb290cyBkZWNpZGUgd2hldGhlciB0aGUgdHJlZSBzdGF5cy4="
 },
 {
  "id": "aristo-025",
  "use": "aristo",
  "letters": 65,
  "b64": "SGFsZiBvZiB3aXNkb20gaXMgbm90aWNpbmcgdGhlIHdldCBwYWludCBzaWduLCBhbmQgdGhlIG90aGVyIGhhbGYgaXMgbm90IGNoZWNraW5nLg=="
 },
 {
  "id": "checker-005",
  "use": "checker",
  "letters": 44,
  "b64": "VGhlIHdpbmQgc2lnbnMgaXRzIG5hbWUgb24gd2F0ZXIgYW5kIG5ldmVyIGtlZXBzIGEgY29weS4="
 },
 {
  "id": "aristo-010",
  "use": "aristo",
  "letters": 67,
  "b64": "Qm9ycm93ZWQgY29uZmlkZW5jZSB3b3JrcyB3ZWxsIGVub3VnaCB1bnRpbCBzb21lb25lIGFza3MgeW91IGEgc2Vjb25kIHF1ZXN0aW9uLg=="
 },
 {
  "id": "morse-021",
  "use": "morse",
  "letters": 25,
  "b64": "T2xkIGJvb3RzIGtub3cgdGhlIGJlc3QgdHJhaWxzLg=="
 },
 {
  "id": "aristo-053",
  "use": "aristo",
  "letters": 72,
  "b64": "V2hvZXZlciBpbnZlbnRlZCB0aGUgcG9ja2V0IHVuZGVyc3Rvb2QgdGhhdCBmcmVlZG9tIGlzIG1vc3RseSBhIG1hdHRlciBvZiBlbXB0eSBoYW5kcy4="
 },
 {
  "id": "aristo-020",
  "use": "aristo",
  "letters": 66,
  "b64": "VGhlIHZpZXcgZnJvbSB0aGUgc3VtbWl0IGlzIG1vc3RseSBjbG91ZHMsIHNvIGxlYXJuIHRvIGVuam95IGxvb2tpbmcgYXQgeW91ciBib290cy4="
 },
 {
  "id": "xeno-023",
  "use": "xeno",
  "letters": 47,
  "b64": "VG9kb3MgcXVpZXJlbiBsYSBjb3JvbmEsIHBlcm8gbmFkaWUgcHJlZ3VudGEgY3VhbnRvIHBlc2Eu",
  "translation_b64": "RXZlcnlvbmUgd2FudHMgdGhlIGNyb3duLCBidXQgbm9ib2R5IGFza3MgaG93IG11Y2ggaXQgd2VpZ2hzLg=="
 },
 {
  "id": "checker-010",
  "use": "checker",
  "letters": 49,
  "b64": "UGxhbnQgdGhlIHRyZWUgZXZlbiBpZiB0aGUgc2hhZGUgd2lsbCBiZWxvbmcgdG8gc29tZW9uZSBlbHNlLg=="
 },
 {
  "id": "aristo-089",
  "use": "aristo",
  "letters": 72,
  "b64": "U2lsZW5jZSBpbiBhIG1lZXRpbmcgbWVhbnMgYWdyZWVtZW50LCBjb25mdXNpb24sIG9yIHRoYXQgZXZlcnlib2R5IGlzIHRoaW5raW5nIG9mIGx1bmNoLg=="
 },
 {
  "id": "aristo-003",
  "use": "aristo",
  "letters": 68,
  "b64": "VGhlIHF1aWV0ZXN0IHBlcnNvbiBpbiB0aGUgd29ya3Nob3AgdXN1YWxseSBrbm93cyB3aGljaCBtYWNoaW5lIGlzIGFib3V0IHRvIGJyZWFrLg=="
 },
 {
  "id": "checker-012",
  "use": "checker",
  "letters": 42,
  "b64": "Q291bnQgdGhlIGV4aXRzIGJlZm9yZSB5b3UgY29tcGxpbWVudCB0aGUgY2VpbGluZy4="
 },
 {
  "id": "xeno-016",
  "use": "xeno",
  "letters": 50,
  "b64": "RWwgc2lsZW5jaW8gZGUgdW4gc2FiaW8gcGVzYSBtYXMgcXVlIGxvcyBncml0b3MgZGUgY2llbiB0b250b3Mu",
  "translation_b64": "VGhlIHNpbGVuY2Ugb2YgYSB3aXNlIHBlcnNvbiB3ZWlnaHMgbW9yZSB0aGFuIHRoZSBzaG91dHMgb2YgYSBodW5kcmVkIGZvb2xzLg=="
 },
 {
  "id": "aristo-037",
  "use": "aristo",
  "letters": 70,
  "b64": "RmFpbHVyZSBpcyBhbiBleHBlbnNpdmUgdHV0b3IsIHNvIHlvdSBtYXkgYXMgd2VsbCBzdGF5IGF3YWtlIHRocm91Z2ggdGhlIGVudGlyZSBsZXNzb24u"
 },
 {
  "id": "aristo-011",
  "use": "aristo",
  "letters": 66,
  "b64": "V2hlbiB0d28gY2xvY2tzIGRpc2FncmVlLCB0aGUgaG9uZXN0IGFuc3dlciBpcyB0aGF0IHlvdSBkbyBub3Qga25vdyB3aGF0IHRpbWUgaXQgaXMu"
 },
 {
  "id": "aristo-090",
  "use": "aristo",
  "letters": 72,
  "b64": "VGhlIHN0cm9uZ2VzdCByb3BlIGluIHRoZSBzaGVkIHdhcyBvbmNlIGEgcGlsZSBvZiB3ZWFrIHRocmVhZHMgdGhhdCBhZ3JlZWQgb24gYSBkaXJlY3Rpb24u"
 },
 {
  "id": "checker-020",
  "use": "checker",
  "letters": 47,
  "b64": "QSBxdWlldCBoYXJib3IgbWFrZXMgZm9yIHNhZmUgYm9hdHMgYW5kIHZlcnkgZHVsbCBzYWlsb3JzLg=="
 },
 {
  "id": "xeno-031",
  "use": "xeno",
  "letters": 48,
  "b64": "RWwgaW52aWVybm8gZXMgbGFyZ28gcGFyYSBxdWllbiBubyBndWFyZGEgbWFkZXJhIGVuIHZlcmFuby4=",
  "translation_b64": "V2ludGVyIGlzIGxvbmcgZm9yIHdob2V2ZXIgZG9lcyBub3Qgc3RvcmUgd29vZCBpbiBzdW1tZXIu"
 },
 {
  "id": "aristo-004",
  "use": "aristo",
  "letters": 62,
  "b64": "WW91IGNhbiBzaGFycGVuIGEgcGVuY2lsIGZvcmV2ZXIgYW5kIHN0aWxsIGhhdmUgbm90aGluZyB3cml0dGVuIG9uIHRoZSBwYWdlLg=="
 },
 {
  "id": "aristo-059",
  "use": "aristo",
  "letters": 70,
  "b64": "SWYgeW91IG11c3QgYnVybiBhIGJyaWRnZSwgYXQgbGVhc3QgYmUgY2VydGFpbiB0aGF0IHlvdSBhcmUgc3RhbmRpbmcgb24gdGhlIGNvcnJlY3Qgc2lkZS4="
 },
 {
  "id": "morse-020",
  "use": "morse",
  "letters": 25,
  "b64": "UGFjayBzbmFja3MgYW5kIGV4cGVjdCBkZWxheXMu"
 },
 {
  "id": "morse-027",
  "use": "morse",
  "letters": 26,
  "b64": "TmFtZSB5b3VyIGZpbGVzIGxpa2UgeW91IG1lYW4gaXQu"
 },
 {
  "id": "xeno-012",
  "use": "xeno",
  "letters": 55,
  "b64": "VW4gYnVlbiBhbWlnbyBlc2N1Y2hhIGxhIG1pc21hIGhpc3RvcmlhIHRyZXMgdmVjZXMgeSBzZSByaWUgZW4gdG9kYXMu",
  "translation_b64": "QSBnb29kIGZyaWVuZCBsaXN0ZW5zIHRvIHRoZSBzYW1lIHN0b3J5IHRocmVlIHRpbWVzIGFuZCBsYXVnaHMgZXZlcnkgdGltZS4="
 },
 {
  "id": "xeno-027",
  "use": "xeno",
  "letters": 53,
  "b64": "RWwgcmVsb2ogZGUgbWkgYWJ1ZWxvIG5vIGZ1bmNpb25hLCBwZXJvIHRvZGF2aWEgY3VlbnRhIGhpc3Rvcmlhcy4=",
  "translation_b64": "TXkgZ3JhbmRmYXRoZXIncyBjbG9jayBkb2VzIG5vdCB3b3JrLCBidXQgaXQgc3RpbGwgdGVsbHMgc3Rvcmllcy4="
 },
 {
  "id": "aristo-031",
  "use": "aristo",
  "letters": 70,
  "b64": "VGhlIGtpdGUgYmVsaWV2ZXMgaXQgaXMgZmlnaHRpbmcgdGhlIHN0cmluZywgYW5kIHRoYXQgYmVsaWVmIGlzIHdoYXQga2VlcHMgaXQgaW4gdGhlIGFpci4="
 },
 {
  "id": "xeno-006",
  "use": "xeno",
  "letters": 47,
  "b64": "Tm8gaGF5IHB1ZW50ZSB0YW4gbGFyZ28gcXVlIG5vIGVtcGllY2UgY29uIHVuYSBzb2xhIHBpZWRyYS4=",
  "translation_b64": "VGhlcmUgaXMgbm8gYnJpZGdlIHNvIGxvbmcgdGhhdCBpdCBkb2VzIG5vdCBiZWdpbiB3aXRoIGEgc2luZ2xlIHN0b25lLg=="
 },
 {
  "id": "morse-023",
  "use": "morse",
  "letters": 29,
  "b64": "U3RhcnMgYXJlIHBhdGllbnQgd2l0aCB0ZWxlc2NvcGVzLg=="
 },
 {
  "id": "aristo-098",
  "use": "aristo",
  "letters": 72,
  "b64": "SWYgdGhlIHB1enpsZSBoYXMgYSBtaXNzaW5nIHBpZWNlLCBjaGVjayBiZW5lYXRoIHRoZSBwZXJzb24gd2hvIGlzIHRyeWluZyBoYXJkZXN0IHRvIGhlbHAu"
 },
 {
  "id": "morse-029",
  "use": "morse",
  "letters": 26,
  "b64": "SG9uZXN0IG1hcHMgYWRtaXQgdGhlaXIgYmxhbmtzLg=="
 },
 {
  "id": "aristo-030",
  "use": "aristo",
  "letters": 70,
  "b64": "QSBsaWJyYXJ5IGFmdGVyIGNsb3NpbmcgdGltZSBpcyBhIGNyb3dkIG9mIHBlb3BsZSB3YWl0aW5nIHBvbGl0ZWx5IHRvIGJlIGludGVycnVwdGVkLg=="
 },
 {
  "id": "aristo-091",
  "use": "aristo",
  "letters": 73,
  "b64": "RXhwZXJpZW5jZSBpcyB3aGF0IHJlbWFpbnMgYWZ0ZXIgeW91IGhhdmUgcGFpZCBmb3IgdGhlIGxlc3NvbiBhbmQgbWlzcGxhY2VkIHRoZSByZWNlaXB0Lg=="
 },
 {
  "id": "aristo-008",
  "use": "aristo",
  "letters": 62,
  "b64": "VGhlIGZpcnN0IGRyYWZ0IGlzIGEgcm91Z2ggYmxvY2sgb2Ygc3RvbmUsIGFuZCB0aGUgZXJhc2VyIGlzIGEgdmVyeSBzbG93IGNoaXNlbC4="
 },
 {
  "id": "checker-008",
  "use": "checker",
  "letters": 48,
  "b64": "VGhlIGJlc3QgcGFydCBvZiBhbnkgdm95YWdlIGlzIHRoZSB1bnBsYW5uZWQgc3RvcCBmb3IgYnJlYWQu"
 },
 {
  "id": "aristo-013",
  "use": "aristo",
  "letters": 62,
  "b64": "R2l2ZSBhIHRpcmVkIHBlcnNvbiBhIGNoYWlyIGJlZm9yZSB5b3UgZ2l2ZSB0aGVtIGFuIG9waW5pb24gYWJvdXQgdGhlaXIgd29yay4="
 },
 {
  "id": "morse-014",
  "use": "morse",
  "letters": 26,
  "b64": "UmVhZCB0aGUgbGFiZWwgYW5kIHRoZW4gdGhlIHJvb20u"
 },
 {
  "id": "checker-026",
  "use": "checker",
  "letters": 43,
  "b64": "U29tZW9uZSBoYXMgdG8gYmUgdGhlIGZpcnN0IHRvIGNsYXAgYW5kIGl0IG1pZ2h0IGJlIHlvdS4="
 },
 {
  "id": "morse-005",
  "use": "morse",
  "letters": 25,
  "b64": "TGVhdmUgcm9vbSBpbiB0aGUgcGxhbiBmb3IgcmFpbi4="
 },
 {
  "id": "checker-025",
  "use": "checker",
  "letters": 45,
  "b64": "WW91ciBzaGFkb3cgaXMgdGFsbGVzdCB3aGVuIHRoZSBkYXkgaXMgYWxtb3N0IGZpbmlzaGVkLg=="
 },
 {
  "id": "morse-013",
  "use": "morse",
  "letters": 28,
  "b64": "RnJvc3QgcGFpbnRzIHdpdGhvdXQgYW55IGJydXNoZXMu"
 },
 {
  "id": "aristo-076",
  "use": "aristo",
  "letters": 69,
  "b64": "VGhlcmUgaXMgbm8gc3VjaCB0aGluZyBhcyBhIHNpbGVudCBhbGFybSwgb25seSBhIHNsZWVwZXIgd2l0aCBleHRyYW9yZGluYXJ5IGFtYml0aW9uLg=="
 },
 {
  "id": "xeno-008",
  "use": "xeno",
  "letters": 57,
  "b64": "RWwgbWllZG8gZXMgdW5hIHB1ZXJ0YSBxdWUgcGFyZWNlIGNlcnJhZGEgaGFzdGEgcXVlIGFsZ3VpZW4gbGEgZW1wdWphLg==",
  "translation_b64": "RmVhciBpcyBhIGRvb3IgdGhhdCBzZWVtcyBjbG9zZWQgdW50aWwgc29tZW9uZSBwdXNoZXMgaXQu"
 },
 {
  "id": "aristo-056",
  "use": "aristo",
  "letters": 69,
  "b64": "QmVlcyBob2xkIG5vIG1lZXRpbmdzIGFib3V0IGhvbmV5LCB3aGljaCBtYXkgZXhwbGFpbiB3aHkgdGhlcmUgaXMgYWx3YXlzIHNvIG11Y2ggb2YgaXQu"
 },
 {
  "id": "xeno-009",
  "use": "xeno",
  "letters": 53,
  "b64": "Q2FkYSBub2NoZSBsYSBsdW5hIHRyYWJhamEgc29sYSB5IG51bmNhIHBpZGUgdW4gYXVtZW50byBkZSBzdWVsZG8u",
  "translation_b64": "RXZlcnkgbmlnaHQgdGhlIG1vb24gd29ya3MgYWxvbmUgYW5kIG5ldmVyIGFza3MgZm9yIGEgcmFpc2Uu"
 },
 {
  "id": "xeno-033",
  "use": "xeno",
  "letters": 57,
  "b64": "UXVpZW4gcGxhbnRhIGZsb3JlcyBlbiBlbCBkZXNpZXJ0byBjb25vY2UgZWwgdmFsb3IgZGUgdW5hIGdvdGEgZGUgYWd1YS4=",
  "translation_b64": "V2hvZXZlciBwbGFudHMgZmxvd2VycyBpbiB0aGUgZGVzZXJ0IGtub3dzIHRoZSB2YWx1ZSBvZiBhIGRyb3Agb2Ygd2F0ZXIu"
 },
 {
  "id": "aristo-036",
  "use": "aristo",
  "letters": 73,
  "b64": "VGhlIGZveCBwcmFpc2VzIHRoZSBvcGVuIGdhdGUsIGFuZCB0aGUgZmFybWVyIHNob3VsZCB3b25kZXIgd2h5IGl0IGtub3dzIGFib3V0IGdhdGVzIGF0IGFsbC4="
 },
 {
  "id": "xeno-026",
  "use": "xeno",
  "letters": 50,
  "b64": "TG9zIGVycm9yZXMgZGUgYXllciBzb24gbG9zIG1lam9yZXMgbWFlc3Ryb3MgcXVlIHRlbmVtb3MgaG95Lg==",
  "translation_b64": "VGhlIG1pc3Rha2VzIG9mIHllc3RlcmRheSBhcmUgdGhlIGJlc3QgdGVhY2hlcnMgd2UgaGF2ZSB0b2RheS4="
 },
 {
  "id": "aristo-081",
  "use": "aristo",
  "letters": 71,
  "b64": "QSBzcGFyZSBrZXkgaGlkZGVuIHRvbyBjbGV2ZXJseSBwcm90ZWN0cyB0aGUgaG91c2UgZnJvbSBldmVyeW9uZSwgaW5jbHVkaW5nIGl0cyBvd25lci4="
 },
 {
  "id": "aristo-082",
  "use": "aristo",
  "letters": 69,
  "b64": "VGhlIHVuaXZlcnNlIGhhcyBubyBvYmxpZ2F0aW9uIHRvIGJlIHNpbXBsZSwgYnV0IGl0IGRvZXMgc2VlbSB0byBlbmpveSBkcm9wcGluZyBoaW50cy4="
 },
 {
  "id": "aristo-026",
  "use": "aristo",
  "letters": 65,
  "b64": "Vm9sY2Fub2VzIGFyZSBwcm9vZiB0aGF0IGV2ZW4gdGhlIGdyb3VuZCBiZW5lYXRoIHVzIGhhcyBhIGxpbWl0IHRvIGl0cyBwYXRpZW5jZS4="
 },
 {
  "id": "checker-017",
  "use": "checker",
  "letters": 50,
  "b64": "R29vZCBzb3VwIGZvcmdpdmVzIGFsbW9zdCBldmVyeSBtaXN0YWtlIGV4Y2VwdCBpbXBhdGllbmNlLg=="
 },
 {
  "id": "morse-018",
  "use": "morse",
  "letters": 26,
  "b64": "RG8gbm90IGZlZWQgdGhlIHJ1bW9yIGFmdGVyIGRhcmsu"
 },
 {
  "id": "xeno-032",
  "use": "xeno",
  "letters": 53,
  "b64": "SGF5IGRpYXMgcXVlIHBhcmVjZW4gcGVyZGlkb3MgeSBsdWVnbyBzb24gbG9zIHF1ZSBtYXMgcmVjb3JkYW1vcy4=",
  "translation_b64": "VGhlcmUgYXJlIGRheXMgdGhhdCBzZWVtIGxvc3QgYW5kIGxhdGVyIGFyZSB0aGUgb25lcyB3ZSByZW1lbWJlciBtb3N0Lg=="
 },
 {
  "id": "aristo-051",
  "use": "aristo",
  "letters": 75,
  "b64": "R3Jhdml0eSBpcyB0aGUgbW9zdCByZWxpYWJsZSBjb3dvcmtlciwgbmV2ZXIgbGF0ZSBhbmQgYWx3YXlzIHdpbGxpbmcgdG8gcG9pbnQgb3V0IGEgbWlzdGFrZS4="
 },
 {
  "id": "aristo-038",
  "use": "aristo",
  "letters": 68,
  "b64": "QSBjb21wYXNzIGNhbm5vdCB0ZWxsIHlvdSB3aGVyZSB0byBnbywgb25seSBob3cgYmFkbHkgeW91IGhhdmUgYmVlbiBmb29saW5nIHlvdXJzZWxmLg=="
 },
 {
  "id": "aristo-088",
  "use": "aristo",
  "letters": 70,
  "b64": "VGhlIHBlbmd1aW4gbG9va3MgZm9vbGlzaCBvbiBsYW5kIGJlY2F1c2Ugd2Uga2VlcCBmb3JnZXR0aW5nIHRvIGp1ZGdlIGl0IGluIHRoZSB3YXRlci4="
 },
 {
  "id": "checker-021",
  "use": "checker",
  "letters": 51,
  "b64": "QnJpbmcgZXh0cmEgYmF0dGVyaWVzIGJlY2F1c2UgZGFya25lc3MgbmV2ZXIgY2FuY2VscyBwbGFucy4="
 },
 {
  "id": "morse-003",
  "use": "morse",
  "letters": 27,
  "b64": "Q2hlY2sgdGhlIGZ1c2UgYmVmb3JlIHRoZSB0aGVvcnku"
 },
 {
  "id": "morse-028",
  "use": "morse",
  "letters": 27,
  "b64": "RHVja3MgbG9vayBjYWxtIGZyb20gYWJvdmUgd2F0ZXIu"
 },
 {
  "id": "checker-019",
  "use": "checker",
  "letters": 53,
  "b64": "SmF6eiBpcyB3aGF0IGhhcHBlbnMgd2hlbiBhIG1pc3Rha2UgaXMgcmVwZWF0ZWQgd2l0aCBjb25maWRlbmNlLg=="
 },
 {
  "id": "morse-009",
  "use": "morse",
  "letters": 29,
  "b64": "SHVuZ3J5IGp1ZGdlcyBnaXZlIGxvbmcgc2VudGVuY2VzLg=="
 },
 {
  "id": "aristo-021",
  "use": "aristo",
  "letters": 68,
  "b64": "QSBnb29kIHF1ZXN0aW9uIGNhbiB0cmF2ZWwgZnVydGhlciB0aGFuIGFuIGFuc3dlciwgYmVjYXVzZSBpdCBwYWNrcyBzbyBtdWNoIGxpZ2h0ZXIu"
 },
 {
  "id": "aristo-012",
  "use": "aristo",
  "letters": 65,
  "b64": "VGhlIG9jZWFuIGRvZXMgbm90IGh1cnJ5LCBidXQgaXQgaGFzIG1vdmVkIG1vcmUgcm9jayB0aGFuIGV2ZXJ5IGVuZ2luZSBldmVyIGJ1aWx0Lg=="
 },
 {
  "id": "xeno-015",
  "use": "xeno",
  "letters": 50,
  "b64": "Tm8gc2UgcHVlZGUgbGVlciBlbCBsaWJybyBkZSBsYSB2aWRhIHNpIHNvbG8gbWlyYW1vcyBsYSBwb3J0YWRhLg==",
  "translation_b64": "T25lIGNhbm5vdCByZWFkIHRoZSBib29rIG9mIGxpZmUgaWYgd2Ugb25seSBsb29rIGF0IHRoZSBjb3Zlci4="
 },
 {
  "id": "aristo-079",
  "use": "aristo",
  "letters": 70,
  "b64": "QW55IHJvYWQgbG9va3Mgc2hvcnQgb24gcGFwZXIsIHdoaWNoIGlzIHdoeSBwYXBlciBpcyBzbyBwb3B1bGFyIHdpdGggcGVvcGxlIHdobyBzaXQgZG93bi4="
 },
 {
  "id": "aristo-060",
  "use": "aristo",
  "letters": 74,
  "b64": "RXZlcnkgb2xkIGhvdXNlIGhhcyBvbmUgc3RlcCB0aGF0IGNyZWFrcywgYW5kIGV2ZXJ5IGZhbWlseSBrbm93cyBleGFjdGx5IHdoZXJlIHRvIHB1dCBhIGZvb3Qu"
 },
 {
  "id": "aristo-042",
  "use": "aristo",
  "letters": 72,
  "b64": "SXQgdGFrZXMgbmluZSBtaW51dGVzIHRvIGJvaWwgYW4gZWdnIHByb3Blcmx5IGFuZCBhYm91dCBhIGRlY2FkZSB0byBzdG9wIHdhdGNoaW5nIHRoZSBwb3Qu"
 },
 {
  "id": "checker-016",
  "use": "checker",
  "letters": 36,
  "b64": "TmV2ZXIgcmFjZSBhIGdvYXQgdXAgYSBoaWxsIHRoYXQgaXQgY2FsbHMgaG9tZS4="
 },
 {
  "id": "checker-011",
  "use": "checker",
  "letters": 46,
  "b64": "QSBicm9rZW4gY2xvY2sgZGVzZXJ2ZXMgbGVzcyBjcmVkaXQgdGhhbiBwZW9wbGUgZ2l2ZSBpdC4="
 },
 {
  "id": "aristo-074",
  "use": "aristo",
  "letters": 67,
  "b64": "QmVmb3JlIHlvdSBibGFtZSB0aGUgZmlzaCwgY29uc2lkZXIgaG93IGxvbmcgaXQgaGFzIGJlZW4gc2luY2UgeW91IGNoYW5nZWQgdGhlIGJhaXQu"
 },
 {
  "id": "checker-009",
  "use": "checker",
  "letters": 45,
  "b64": "TWFjaGluZXMgb2JleSB3aGF0IHlvdSB0eXBlZCBhbmQgaWdub3JlIHdoYXQgeW91IG1lYW50Lg=="
 },
 {
  "id": "checker-006",
  "use": "checker",
  "letters": 47,
  "b64": "UXVpY2sgaGFuZHMgYXJlIHVzZWZ1bCBidXQgc3RlYWR5IGhhbmRzIGFyZSBpbnZpdGVkIGJhY2su"
 },
 {
  "id": "xeno-013",
  "use": "xeno",
  "letters": 55,
  "b64": "RWwgcmlvIG5vIGRpc2N1dGUgY29uIGxhcyByb2Nhcywgc2ltcGxlbWVudGUgZW5jdWVudHJhIG90cm8gY2FtaW5vLg==",
  "translation_b64": "VGhlIHJpdmVyIGRvZXMgbm90IGFyZ3VlIHdpdGggdGhlIHJvY2tzLCBpdCBzaW1wbHkgZmluZHMgYW5vdGhlciB3YXku"
 },
 {
  "id": "morse-001",
  "use": "morse",
  "letters": 32,
  "b64": "VHJ1c3QgdGhlIGJvbHQgeW91IHRpZ2h0ZW5lZCB5b3Vyc2VsZi4="
 },
 {
  "id": "xeno-011",
  "use": "xeno",
  "letters": 53,
  "b64": "TGEgbWVtb3JpYSBndWFyZGEgbGFzIGNhbmNpb25lcyBxdWUgZWwgY29yYXpvbiBubyBxdWlzbyBvbHZpZGFyLg==",
  "translation_b64": "TWVtb3J5IGtlZXBzIHRoZSBzb25ncyB0aGF0IHRoZSBoZWFydCBkaWQgbm90IHdhbnQgdG8gZm9yZ2V0Lg=="
 },
 {
  "id": "morse-017",
  "use": "morse",
  "letters": 25,
  "b64": "VGhlIGNhdCBhcHByb3ZlZCBvZiB0aGUgbmV3IGJveC4="
 },
 {
  "id": "xeno-010",
  "use": "xeno",
  "letters": 56,
  "b64": "U2kgcXVpZXJlcyBsbGVnYXIgbGVqb3MsIGFwcmVuZGUgYSBkZXNjYW5zYXIgYW50ZXMgZGUgZXN0YXIgY2Fuc2Fkby4=",
  "translation_b64": "SWYgeW91IHdhbnQgdG8gZ28gZmFyLCBsZWFybiB0byByZXN0IGJlZm9yZSB5b3UgYXJlIHRpcmVkLg=="
 },
 {
  "id": "aristo-002",
  "use": "aristo",
  "letters": 65,
  "b64": "RXZlcnkgc2hvcnRjdXQgSSBldmVyIHRvb2sgY2FtZSB3aXRoIGEgbG9uZ2VyIHdhbGsgaG9tZSBhbmQgYSB3b3JzZSBzdG9yeSB0byB0ZWxsLg=="
 },
 {
  "id": "aristo-077",
  "use": "aristo",
  "letters": 69,
  "b64": "UGFpbnQgY292ZXJzIGEgY3JhY2sgZm9yIG9uZSBzZWFzb24sIGFuZCB0aGVuIHRoZSBjcmFjayByZXR1cm5zIHdpdGggc2V2ZXJhbCBjb3VzaW5zLg=="
 },
 {
  "id": "xeno-029",
  "use": "xeno",
  "letters": 49,
  "b64": "TGEgbXVzaWNhIGxsZW5hIGxvcyBlc3BhY2lvcyBxdWUgbGFzIHBhbGFicmFzIGRlamFuIHZhY2lvcy4=",
  "translation_b64": "TXVzaWMgZmlsbHMgdGhlIHNwYWNlcyB0aGF0IHdvcmRzIGxlYXZlIGVtcHR5Lg=="
 },
 {
  "id": "xeno-007",
  "use": "xeno",
  "letters": 64,
  "b64": "TG9zIHByb2JsZW1hcyBzb24gY29tbyBsb3MgZ2F0b3MsIHNpZW1wcmUgdnVlbHZlbiBjdWFuZG8gaGF5IGNvbWlkYSBlbiBsYSBtZXNhLg==",
  "translation_b64": "UHJvYmxlbXMgYXJlIGxpa2UgY2F0cywgdGhleSBhbHdheXMgY29tZSBiYWNrIHdoZW4gdGhlcmUgaXMgZm9vZCBvbiB0aGUgdGFibGUu"
 },
 {
  "id": "aristo-072",
  "use": "aristo",
  "letters": 72,
  "b64": "TW91bnRhaW5zIGxvb2sgc21vb3RoIGZyb20gYW4gYWlycGxhbmUsIGFzIGRvIG1vc3Qgb2YgdGhlIHByb2JsZW1zIHRoYXQgYmVsb25nIHRvIG90aGVycy4="
 },
 {
  "id": "checker-022",
  "use": "checker",
  "letters": 42,
  "b64": "VGhlIGp1ZGdlIG9mIGEgZ29vZCBjaGFpciBpcyBhIGxvbmcgYW5kIGJvcmluZyBzcGVlY2gu"
 },
 {
  "id": "xeno-002",
  "use": "xeno",
  "letters": 54,
  "b64": "RWwgcXVlIGJ1c2NhIGxhIGxsYXZlIGVuIGxhIG9zY3VyaWRhZCBkZWJlIGVuY2VuZGVyIHByaW1lcm8gbGEgbHV6Lg==",
  "translation_b64": "V2hvZXZlciBsb29rcyBmb3IgdGhlIGtleSBpbiB0aGUgZGFyayBtdXN0IGZpcnN0IHR1cm4gb24gdGhlIGxpZ2h0Lg=="
 },
 {
  "id": "aristo-046",
  "use": "aristo",
  "letters": 67,
  "b64": "R2xhc3MgcmVtZW1iZXJzIGV2ZXJ5IGJsb3cgaXQgaGFzIHRha2VuIGFuZCByZXZlYWxzIHRoZSB0b3RhbCBvbmx5IGF0IHRoZSB2ZXJ5IGVuZC4="
 },
 {
  "id": "aristo-064",
  "use": "aristo",
  "letters": 70,
  "b64": "S2VlcCBhIGZyaWVuZCB3aG8gd2lsbCB0ZWxsIHlvdSBhYm91dCB0aGUgc3BpbmFjaCBpbiB5b3VyIHRlZXRoIGJlZm9yZSB0aGUgcGhvdG9ncmFwaC4="
 },
 {
  "id": "checker-030",
  "use": "checker",
  "letters": 49,
  "b64": "VGhlIHNob3J0ZXN0IHBlbmNpbCBpbiB0aGUgYm94IGhhcyBkb25lIG1vc3Qgb2YgdGhlIHRoaW5raW5nLg=="
 },
 {
  "id": "aristo-100",
  "use": "aristo",
  "letters": 73,
  "b64": "VGhlIGxhc3QgdGVuIHBlcmNlbnQgb2YgdGhlIHByb2plY3QgY29udGFpbnMgdGhlIG90aGVyIGhhbGYgb2YgdGhlIHdvcmsgYW5kIGFsbCB0aGUgc2NyZXdzLg=="
 },
 {
  "id": "aristo-087",
  "use": "aristo",
  "letters": 73,
  "b64": "QSBjcm93ZGVkIGNhbGVuZGFyIGlzIG9mdGVuIGEgdmVyeSBlbGFib3JhdGUgd2F5IG9mIGhpZGluZyBmcm9tIG9uZSBpbXBvcnRhbnQgcGhvbmUgY2FsbC4="
 },
 {
  "id": "morse-026",
  "use": "morse",
  "letters": 25,
  "b64": "U2xlZXAgaXMgYSB0b29sIHNvIGtlZXAgaXQgc2hhcnAu"
 },
 {
  "id": "aristo-023",
  "use": "aristo",
  "letters": 64,
  "b64": "VGhlIG1vb24ga2VlcHMgbm8gZGlhcnksIHlldCBldmVyeSBjcmF0ZXIgaXMgYW4gZW50cnkgYWJvdXQgYSB2ZXJ5IGJhZCBhZnRlcm5vb24u"
 },
 {
  "id": "aristo-096",
  "use": "aristo",
  "letters": 71,
  "b64": "V2hhbGVzIHNpbmcgYWNyb3NzIGVudGlyZSBvY2VhbnMsIHdoaWxlIHdlIHN0cnVnZ2xlIHRvIGFuc3dlciBhIG1lc3NhZ2UgZnJvbSBuZXh0IGRvb3Iu"
 },
 {
  "id": "xeno-001",
  "use": "xeno",
  "letters": 60,
  "b64": "TGEgbGx1dmlhIG5vIHByZWd1bnRhIHF1aWVuIHRpZW5lIHBhcmFndWFzIGFudGVzIGRlIGNhZXIgc29icmUgbGEgY2l1ZGFkLg==",
  "translation_b64": "VGhlIHJhaW4gZG9lcyBub3QgYXNrIHdobyBoYXMgYW4gdW1icmVsbGEgYmVmb3JlIGZhbGxpbmcgb24gdGhlIGNpdHku"
 },
 {
  "id": "xeno-028",
  "use": "xeno",
  "letters": 43,
  "b64": "Tm8gZGlnYXMgcXVlIGVsIHBvem8gZXN0YSBzZWNvIHNpIG5vIGhhcyBiYWphZG8gZWwgY3Viby4=",
  "translation_b64": "RG8gbm90IHNheSB0aGF0IHRoZSB3ZWxsIGlzIGRyeSBpZiB5b3UgaGF2ZSBub3QgbG93ZXJlZCB0aGUgYnVja2V0Lg=="
 },
 {
  "id": "aristo-080",
  "use": "aristo",
  "letters": 71,
  "b64": "V2UgbmFtZSBzdG9ybXMgc28gdGhhdCB3ZSBtYXkgYmxhbWUgc29tZWJvZHksIGFuZCB0aGVuIHdlIGFjdCBzdXJwcmlzZWQgd2hlbiB0aGV5IHJldHVybi4="
 },
 {
  "id": "aristo-043",
  "use": "aristo",
  "letters": 67,
  "b64": "VGVhY2ggYSBjaGlsZCB0byBhc2sgd2h5LCBhbmQgeW91IHdpbGwgc3BlbmQgdGhlIG5leHQgdGVuIHllYXJzIHdpc2hpbmcgeW91IGtuZXcgbW9yZS4="
 },
 {
  "id": "aristo-050",
  "use": "aristo",
  "letters": 65,
  "b64": "QmVuZWF0aCBldmVyeSB0aWR5IGRlc2sgdGhlcmUgaXMgYSBkcmF3ZXIgdGhhdCB3b3VsZCBwcmVmZXIgbm90IHRvIGJlIGRpc2N1c3NlZC4="
 },
 {
  "id": "aristo-070",
  "use": "aristo",
  "letters": 73,
  "b64": "VGhlIGNoZWFwZXN0IHBhcnQgb2YgYW55IHJvY2tldCBpcyB0aGUgY2hlY2tsaXN0LCBhbmQgaXQgaXMgYWxzbyB0aGUgaGFyZGVzdCBvbmUgdG8gcmVwbGFjZS4="
 },
 {
  "id": "aristo-067",
  "use": "aristo",
  "letters": 69,
  "b64": "VGhlIG9yY2hlc3RyYSBzb3VuZHMgZHJlYWRmdWwgd2hpbGUgdHVuaW5nLCB5ZXQgbm8gb25lIGFza3MgdGhlIHBsYXllcnMgdG8gcXVpdCB0aGVuLg=="
 },
 {
  "id": "xeno-005",
  "use": "xeno",
  "letters": 62,
  "b64": "UXVpZW4gY2FtaW5hIGRlc3BhY2lvIGNvbm9jZSBtZWpvciBsYXMgcGllZHJhcyBkZWwgY2FtaW5vIHF1ZSBxdWllbiBjb3JyZS4=",
  "translation_b64": "V2hvZXZlciB3YWxrcyBzbG93bHkga25vd3MgdGhlIHN0b25lcyBvZiB0aGUgcm9hZCBiZXR0ZXIgdGhhbiB3aG9ldmVyIHJ1bnMu"
 },
 {
  "id": "aristo-007",
  "use": "aristo",
  "letters": 65,
  "b64": "QSBtYXAgZHJhd24gZnJvbSBtZW1vcnkgc2F5cyBtb3JlIGFib3V0IHRoZSB0cmF2ZWxlciB0aGFuIGl0IGRvZXMgYWJvdXQgdGhlIHJvYWQu"
 },
 {
  "id": "aristo-055",
  "use": "aristo",
  "letters": 69,
  "b64": "VGltZSBzcGVudCBjaG9vc2luZyB0aGUgcGVyZmVjdCB0b29sIGNvdWxkIGhhdmUgZmluaXNoZWQgdGhlIGpvYiB3aXRoIHRoZSB3cm9uZyBvbmUu"
 },
 {
  "id": "aristo-068",
  "use": "aristo",
  "letters": 72,
  "b64": "QXNrIGEgc3RyYW5nZXIgZm9yIGRpcmVjdGlvbnMgYW5kIHlvdSB3aWxsIGxlYXJuIHRoZSB3YXksIHBsdXMgd2hlcmUgdGhlIGJha2VyeSB1c2VkIHRvIGJlLg=="
 },
 {
  "id": "aristo-028",
  "use": "aristo",
  "letters": 65,
  "b64": "VGhlIGJlc3QgYXBvbG9neSBJIGV2ZXIgcmVjZWl2ZWQgd2FzIGEgcmVwYWlyZWQgZmVuY2UgYW5kIG5vIHNwZWVjaCB3aGF0c29ldmVyLg=="
 },
 {
  "id": "aristo-045",
  "use": "aristo",
  "letters": 68,
  "b64": "QSBkZWFkbGluZSBpcyBhIHdhbGwgdGhhdCB3YWxrcyB0b3dhcmQgeW91LCBzbyB5b3UgaGFkIGJldHRlciBzdGFydCBidWlsZGluZyB0aGUgZG9vci4="
 },
 {
  "id": "aristo-071",
  "use": "aristo",
  "letters": 72,
  "b64": "QSBzdHViYm9ybiBrbm90IHJlc3BlY3RzIHBhdGllbnQgZmluZ2VycyBhbmQgbGF1Z2hzIGF0IGFueW9uZSB3aG8gYXJyaXZlcyB3aXRoIG11c2NsZS4="
 },
 {
  "id": "aristo-093",
  "use": "aristo",
  "letters": 64,
  "b64": "RG8geW91ciBzdW1zIGluIGluayBpZiB5b3UgbGlrZSwgYnV0IGtlZXAgYSBzZW5zZSBvZiBodW1vciBhYm91dCB3aGF0IGhhcHBlbnMgbmV4dC4="
 },
 {
  "id": "morse-008",
  "use": "morse",
  "letters": 26,
  "b64": "V2FrZSB1cCBiZWZvcmUgeW91ciBwcm9ibGVtcyBkby4="
 },
 {
  "id": "morse-004",
  "use": "morse",
  "letters": 23,
  "b64": "VGhlIG93bCBrZWVwcyB2ZXJ5IG9kZCBob3Vycy4="
 },
 {
  "id": "aristo-057",
  "use": "aristo",
  "letters": 69,
  "b64": "U3VjY2VzcyBpcyBhIHBvb3IgdGVhY2hlciBiZWNhdXNlIGl0IG5ldmVyIGJvdGhlcnMgdG8gbWFyayBhbnkgb2YgeW91ciB3cm9uZyBhbnN3ZXJzLg=="
 },
 {
  "id": "aristo-016",
  "use": "aristo",
  "letters": 71,
  "b64": "VGhlIHNxdWlycmVsIHdobyBidXJpZXMgYSB0aG91c2FuZCBhY29ybnMgYW5kIGZvcmdldHMgaGFsZiBoYXMgcGxhbnRlZCBhIHNtYWxsIGZvcmVzdC4="
 },
 {
  "id": "aristo-075",
  "use": "aristo",
  "letters": 69,
  "b64": "TGlnaHRob3VzZXMgZG8gbm90IGNoYXNlIGFmdGVyIHNoaXBzLCBhbmQgeWV0IHNvbWVob3cgdGhleSByZXNjdWUgcXVpdGUgYSBmZXcgb2YgdGhlbS4="
 },
 {
  "id": "morse-011",
  "use": "morse",
  "letters": 28,
  "b64": "VGhlIGVjaG8gYWx3YXlzIGdldHMgdGhlIGxhc3Qgd29yZC4="
 },
 {
  "id": "checker-003",
  "use": "checker",
  "letters": 53,
  "b64": "UGFjayBsaWdodCBhbmQgY2FycnkgYSBxdWVzdGlvbiBpbnN0ZWFkIG9mIGEgc2Vjb25kIHBhaXIgb2Ygc2hvZXMu"
 },
 {
  "id": "aristo-006",
  "use": "aristo",
  "letters": 66,
  "b64": "SWYgeW91ciBwbGFuIG5lZWRzIHBlcmZlY3Qgd2VhdGhlciwgd2hhdCB5b3UgcmVhbGx5IGhhdmUgaXMgYSB3aXNoIHdpdGggYSBzY2hlZHVsZS4="
 },
 {
  "id": "aristo-018",
  "use": "aristo",
  "letters": 73,
  "b64": "UnVzdCBuZXZlciBzbGVlcHMgbGF0ZSwgbmV2ZXIgdGFrZXMgYSBob2xpZGF5LCBhbmQgbmV2ZXIgZm9yZ2V0cyB3aGVyZSB5b3UgbGVmdCB0aGUgc2hvdmVsLg=="
 },
 {
  "id": "aristo-024",
  "use": "aristo",
  "letters": 69,
  "b64": "UHJhY3RpY2UgaXMgdGhlIGFydCBvZiBiZWluZyBlbWJhcnJhc3NlZCBpbiBwcml2YXRlIHNvIHRoYXQgeW91IG1heSBiZSBjYWxtIGluIHB1YmxpYy4="
 },
 {
  "id": "aristo-040",
  "use": "aristo",
  "letters": 66,
  "b64": "TmV2ZXIgdHJ1c3QgYSByZWNpcGUgd2l0aCBubyBzdGFpbnMgb24gaXQsIG9yIGEgY29vayB3aG8gY2xhaW1zIHRvIGhhdmUgZm9sbG93ZWQgb25lLg=="
 },
 {
  "id": "checker-023",
  "use": "checker",
  "letters": 41,
  "b64": "SWNlIGlzIG9ubHkgd2F0ZXIgdGhhdCBoYXMgZmluYWxseSBtYWRlIHVwIGl0cyBtaW5kLg=="
 },
 {
  "id": "checker-002",
  "use": "checker",
  "letters": 50,
  "b64": "VGhlIHB1enpsZSB3YXMgZWFzeSBvbmNlIHdlIHN0b3BwZWQgbG9va2luZyBmb3IgdGhlIGhhcmQgcGFydC4="
 },
 {
  "id": "xeno-025",
  "use": "xeno",
  "letters": 57,
  "b64": "QXByZW5kZXIgdW5hIGxlbmd1YSBudWV2YSBlcyBkZXNjdWJyaXIgb3RyYSB2ZW50YW5hIGVuIGxhIG1pc21hIGNhc2Eu",
  "translation_b64": "TGVhcm5pbmcgYSBuZXcgbGFuZ3VhZ2UgaXMgZGlzY292ZXJpbmcgYW5vdGhlciB3aW5kb3cgaW4gdGhlIHNhbWUgaG91c2Uu"
 },
 {
  "id": "aristo-027",
  "use": "aristo",
  "letters": 69,
  "b64": "QW55IGZvb2wgY2FuIGFkZCBhbm90aGVyIGdlYXIsIGJ1dCBpdCB0YWtlcyByZWFsIG5lcnZlIHRvIHJlbW92ZSBvbmUgYW5kIHRydXN0IHRoZSByZXN0Lg=="
 },
 {
  "id": "aristo-078",
  "use": "aristo",
  "letters": 70,
  "b64": "VGhlIGp1cnkgaW4geW91ciBvd24gaGVhZCBoYXMgbmV2ZXIgb25jZSB0YWtlbiBhIGx1bmNoIGJyZWFrIG9yIGxpc3RlbmVkIHRvIHRoZSBkZWZlbnNlLg=="
 },
 {
  "id": "aristo-061",
  "use": "aristo",
  "letters": 72,
  "b64": "U2NpZW5jZSBtb3ZlcyBmb3J3YXJkIGVhY2ggdGltZSBzb21lYm9keSBmcm93bnMgYXQgYSBudW1iZXIgYW5kIHJlZnVzZXMgdG8gcm91bmQgaXQgb2ZmLg=="
 }
];
globalThis.KEYWORDS = ["ROBOTICS", "PLANET", "GLACIER", "VOLCANO", "HARVEST", "LANTERN", "COMPASS", "THUNDER", "ORCHARD", "PYRAMID", "JOURNEY", "WHISPER", "KINGDOM", "FACTORY", "MONSOON", "BLANKET", "CRYSTAL", "DOLPHIN", "EMERALD", "GRAVITY", "HORIZON", "ISLAND", "JIGSAW", "KEYBOARD", "LIBRARY", "MAGNET", "NEUTRON", "OCTOPUS", "PENDULUM", "QUARTZ", "RAINBOW", "SATELLITE", "TELESCOPE", "UMBRELLA", "VELOCITY", "WIZARD", "ZEPHYR", "ALGORITHM", "BICYCLE", "CHIMNEY", "DIAMOND", "ECLIPSE", "FALCON", "GARDEN", "HELIUM", "MARBLE", "NOTEBOOK", "OXYGEN", "PARACHUTE", "SUBMARINE"];
globalThis.FIVE_LETTER_KEYWORDS = ["BLACK", "WHITE", "CRANE", "STORM", "FLINT", "GHOST", "PLUMB", "QUICK", "BRAVE", "CHALK", "DWARF", "EQUIP", "FROST", "GRAPE", "HOUSE", "KNIFE", "LEMON", "MONTH", "NIGHT", "OCEAN", "PIANO", "ROUND", "SHARK", "TIGER", "UNCLE", "VOICE", "WALTZ", "YACHT", "ZEBRA", "BREAD", "CLOUD", "DREAM", "FLAME", "GLOVE", "HEART", "LIGHT", "MUSIC", "NORTH", "PLANT", "SUGAR", "TRUCK", "VIDEO", "WATER", "YOUNG", "BRICK", "SNAKE", "THORN", "WHEAT", "CHIME", "PORCH"];
