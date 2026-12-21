const tools = [
  {name:'VirusTotal', category:'Scan', desc:'Files, URLs, domains & IPs', url:'https://www.virustotal.com/gui/home/search', query:true, icon:'VT', color:'#84b8ff'},
  {name:'urlscan.io', category:'Scan', desc:'Website behavior & requests', url:'https://urlscan.io/search/', query:true, icon:'US', color:'#ffc56d'},
  {name:'Hybrid Analysis', category:'Scan', desc:'Malware sandbox reports', url:'https://www.hybrid-analysis.com/', icon:'HA', color:'#ff887f'},
  {name:'ANY.RUN', category:'Scan', desc:'Interactive malware sandbox', url:'https://any.run/', icon:'AR', color:'#a8a0ff'},
  {name:'AbuseIPDB', category:'Reputation', desc:'IP abuse reports', url:'https://www.abuseipdb.com/check/', query:true, icon:'IP', color:'#ff9b73'},
  {name:'Cisco Talos', category:'Reputation', desc:'IP, domain & email reputation', url:'https://talosintelligence.com/reputation_center/', icon:'CT', color:'#8cd7bb'},
  {name:'Google Safe Browsing', category:'Reputation', desc:'Check unsafe web resources', url:'https://transparencyreport.google.com/safe-browsing/search', icon:'GS', color:'#91bdff'},
  {name:'MXToolbox', category:'Reputation', desc:'DNS, email & blacklist checks', url:'https://mxtoolbox.com/', icon:'MX', color:'#6fe2d0'},
  {name:'Have I Been Pwned', category:'Breach checks', desc:'Check your own email exposure', url:'https://haveibeenpwned.com/', icon:'HB', color:'#6fd1c0'},
  {name:'Intelligence X', category:'Breach checks', desc:'Search public intelligence sources', url:'https://intelx.io/', icon:'IX', color:'#e3b4ff'},
  {name:'Shodan', category:'Internet assets', desc:'Search internet-connected devices', url:'https://www.shodan.io/', icon:'SH', color:'#f0a477'},
  {name:'Censys', category:'Internet assets', desc:'Internet-wide asset search', url:'https://search.censys.io/', icon:'CY', color:'#92b9ff'},
  {name:'crt.sh', category:'Internet assets', desc:'Certificate transparency search', url:'https://crt.sh/?q=', query:true, icon:'CR', color:'#e1c878'},
  {name:'DNSDumpster', category:'Internet assets', desc:'DNS mapping & domain research', url:'https://dnsdumpster.com/', icon:'DD', color:'#98d990'},
  {name:'NVD', category:'Vulnerabilities', desc:'National Vulnerability Database', url:'https://nvd.nist.gov/vuln/search', query:true, icon:'NV', color:'#e8d479'},
  {name:'CVE.org', category:'Vulnerabilities', desc:'Official CVE records', url:'https://www.cve.org/CVERecord/SearchResults?query=', query:true, icon:'CV', color:'#ff967e'},
  {name:'Exploit-DB', category:'Vulnerabilities', desc:'Public exploit archive', url:'https://www.exploit-db.com/search?q=', query:true, icon:'ED', color:'#ff9d79'},
  {name:'MITRE ATT&CK', category:'Learn', desc:'Adversary tactics & techniques', url:'https://attack.mitre.org/', icon:'MA', color:'#d69aff'},
  {name:'CyberChef', category:'Learn', desc:'Decode, transform & analyze data', url:'https://gchq.github.io/CyberChef/', icon:'CC', color:'#92d886'},
  {name:'OWASP', category:'Learn', desc:'Application security guidance', url:'https://owasp.org/', icon:'OW', color:'#a8c3ff'}
];
const categories = ['All', 'Scan', 'Reputation', 'Breach checks', 'Internet assets', 'Vulnerabilities', 'Learn'];
const search = document.querySelector('#searchInput');
const grid = document.querySelector('#toolGrid');
const filters = document.querySelector('#filters');
let category = 'All';
let activeQuery = '';

function openTool(tool) {
  const query = search.value.trim();
  const url = tool.query && query ? tool.url + encodeURIComponent(query) : tool.url;
  window.open(url, '_blank', 'noopener');
}
function drawFilters() {
  filters.innerHTML = categories.map(c => `<button class="filter ${c === category ? 'active' : ''}" data-category="${c}">${c}</button>`).join('');
  filters.querySelectorAll('.filter').forEach(button => button.addEventListener('click', () => { category = button.dataset.category; render(); }));
}
function render() {
  const q = activeQuery.toLowerCase();
  const filtered = tools.filter(t => (category === 'All' || t.category === category) && (!q || `${t.name} ${t.category} ${t.desc}`.toLowerCase().includes(q)));
  document.querySelector('#sectionTitle').textContent = q ? 'Matching tools' : category === 'All' ? 'Popular tools' : category;
  document.querySelector('#toolCount').textContent = `${filtered.length} TOOLS`;
  document.querySelector('#emptyState').hidden = filtered.length > 0;
  grid.innerHTML = filtered.map(t => `<a class="tool" href="${t.url}" target="_blank" rel="noopener noreferrer" aria-label="Open ${t.name}"><span class="tool-icon" style="--icon-color:${t.color}">${t.icon}</span><span class="tool-copy"><span class="tool-name">${t.name}</span><span class="tool-desc">${t.desc}</span></span><span class="tool-arrow">↗</span></a>`).join('');
  grid.querySelectorAll('.tool').forEach((el, index) => el.addEventListener('click', event => { event.preventDefault(); openTool(filtered[index]); }));
  drawFilters();
}
search.addEventListener('input', () => { activeQuery = search.value; render(); });
search.addEventListener('keydown', event => {
  if (event.key === 'Enter') {
    const first = tools.find(t => (category === 'All' || t.category === category) && `${t.name} ${t.category} ${t.desc}`.toLowerCase().includes(activeQuery.toLowerCase()));
    if (first) openTool(first);
  }
});
document.querySelector('#themeButton').addEventListener('click', event => {
  document.body.classList.toggle('light');
  event.currentTarget.textContent = document.body.classList.contains('light') ? '☾' : '◐';
});
render();
