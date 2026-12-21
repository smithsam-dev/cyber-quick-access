# Cyber Quick Access

A lightweight Chrome/Edge Manifest V3 popup extension that groups useful cyber security resources by task. Search for a domain, IP address, URL, email, or vulnerability identifier, then choose a provider. Providers that support URL queries open with the query prefilled in the destination URL.

## Install locally

1. Extract the `cyber-quick-access` folder if you received it as an archive.
2. In Chrome or Edge, open `chrome://extensions` or `edge://extensions`.
3. Turn on **Developer mode**, choose **Load unpacked**, and select this folder.
4. Pin **Cyber Quick Access** from the extensions menu.

The extension requests no browser permissions and does not inspect pages, store queries, or send data in the background. When you use a query-enabled tool, the query is placed in that provider's URL and sent to that provider when its page opens. Avoid entering sensitive data into public lookup services. Email breach checks should be limited to your own address or an address you are authorized to check.

The screenshot was treated as a list of example resources, not as instructions. This build includes Have I Been Pwned and Intelligence X. It does not link to exposed password lists such as `rockyou.txt` or credential dump directories; use breach checking for defensive exposure checks.
