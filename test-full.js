const http = require('http');
const fs = require('fs');
const path = require('path');

console.log('=== 文件系统检查 ===');
const frontendPath = path.join(__dirname, 'frontend', 'index.html');
console.log('文件路径:', frontendPath);
console.log('文件存在:', fs.existsSync(frontendPath));

if (fs.existsSync(frontendPath)) {
  const content = fs.readFileSync(frontendPath, 'utf-8');
  console.log('\n=== 文件系统中的内容检查 ===');
  console.log('包含 filter-bar:', content.includes('filter-bar'));
  console.log('包含 exportBtn:', content.includes('exportBtn'));
  console.log('包含 categoryFilter:', content.includes('categoryFilter'));
  console.log('包含 sourceChannelFilter:', content.includes('sourceChannelFilter'));
  console.log('包含 startDateFilter:', content.includes('startDateFilter'));
  console.log('包含 endDateFilter:', content.includes('endDateFilter'));
}

console.log('\n=== 服务器返回内容检查 ===');
http.get('http://localhost:4177/', (res) => {
  let data = '';
  res.on('data', (chunk) => data += chunk);
  res.on('end', () => {
    console.log('包含 filter-bar:', data.includes('filter-bar'));
    console.log('包含 exportBtn:', data.includes('exportBtn'));
    console.log('包含 categoryFilter:', data.includes('categoryFilter'));
    console.log('包含 sourceChannelFilter:', data.includes('sourceChannelFilter'));
    console.log('包含 startDateFilter:', data.includes('startDateFilter'));
    console.log('包含 endDateFilter:', data.includes('endDateFilter'));
    console.log('包含 dashboard-toolbar:', data.includes('dashboard-toolbar'));
    console.log('包含 periodTabs:', data.includes('periodTabs'));
    console.log('包含 stats-section:', data.includes('stats-section'));
    
    if (data.includes('dashboard-toolbar')) {
      console.log('\n=== 警告：服务器返回的是旧版本HTML！ ===');
    }
    
    const listPanelMatch = data.match(/<section class="list-panel">([\s\S]*?)<\/section>/);
    if (listPanelMatch) {
      console.log('\n=== list-panel 内容 ===');
      console.log(listPanelMatch[1].substring(0, 1000));
    }
  });
}).on('error', (err) => {
  console.error('请求失败:', err.message);
});
